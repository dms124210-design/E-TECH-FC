import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { db, mutate, kvGet, kvSet, uploadsDir } from './store';
import {
  currentUser,
  normalizeNumber,
  createUser,
  verifyPassword,
  startSession,
  endSession,
  publicUser,
} from './auth';
import { requestPairingCode, startQrSession, getPairStatus } from './pairing';
import { seedAdmin } from './auth';

export type ActionCtx = { user: any | null; request?: Request };
type Handler = (args: any[], ctx: ActionCtx) => Promise<any>;

/* ------------------------------------------------------------------ helpers */

const argAt = (args: any[], i: number) => (args && i < args.length ? args[i] : undefined);
const asObj = (v: any): any => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const num = normalizeNumber;

function signedOut() {
  return { success: false, error: 'Not signed in' };
}

function fail(error: string, extra: Record<string, any> = {}) {
  return { success: false, error, ...extra };
}

function priceOf(): Record<string, number> {
  return {
    massReaction: 10,
    massVote: 5,
    fullDp: 10,
    channelUnban: 10,
    autoReact: 5,
  };
}

function coinsOf(d: any, userId: string): number {
  return (d.users[userId]?.coins || 0) as number;
}

/** Deduct coins, write the ledger. Returns false when the balance is too low. */
function charge(d: any, userId: string, amount: number, reason: string): boolean {
  const u = d.users[userId];
  if (!u) return false;
  if ((u.coins || 0) < amount) return false;
  u.coins = (u.coins || 0) - amount;
  (d.ledgers[userId] = d.ledgers[userId] || []).push({ amount: -amount, reason, at: Date.now() });
  return true;
}

function grant(d: any, userId: string, amount: number, reason: string): number {
  const u = d.users[userId];
  u.coins = (u.coins || 0) + amount;
  (d.ledgers[userId] = d.ledgers[userId] || []).push({ amount, reason, at: Date.now() });
  return u.coins;
}

async function verifyTurnstile(token: any): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const t = String(token || '');
  if (!secret) {
    // No secret configured -> dev mode: accept any non-empty token
    return process.env.ALLOW_DEV_TURNSTILE === '0' ? false : t.length > 0;
  }
  if (!t) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: t }),
    });
    const data: any = await res.json();
    return !!data?.success;
  } catch {
    return false;
  }
}

const CHANNEL_RE = /channel\/([A-Za-z0-9_-]+)\/(\d+)/i;

async function resolveChannel(link: string) {
  const m = CHANNEL_RE.exec(String(link || ''));
  if (!m) return null;
  const [, id, post] = m;
  const out: any = {
    link: `https://whatsapp.com/channel/${id}/${post}`,
    channelId: id,
    postId: post,
    jid: `${id}@newsletter`,
    name: '',
    followers: null,
    description: '',
  };
  try {
    const res = await fetch(`https://www.whatsapp.com/channel/${id}`, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; ETECHOFC/1.0)' },
      cache: 'no-store',
    });
    if (res.ok) {
      const html = await res.text();
      const pick = (re: RegExp) => (html.match(re) || [])[1] || '';
      out.name = decodeHtml(pick(/<meta property="og:title" content="([^"]*)"/i) || pick(/<title[^>]*>([^<]*)</i));
      out.description = decodeHtml(pick(/<meta property="og:description" content="([^"]*)"/i));
      const foll = html.match(/([\d.,]+\s*[KMB]?)\s*(?:followers|subscribers)/i);
      out.followers = foll ? foll[1].trim() : null;
    }
  } catch {
    /* network blocked -> return what we parsed from the link */
  }
  return out;
}

function decodeHtml(s: string): string {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

/* ------------------------------------------------------------------ handlers */

export const handlers: Record<string, Handler> = {
  /* ---- auth / account ---------------------------------------------------- */

  async loginToDashboard(args) {
    const number = num(argAt(args, 0));
    const password = String(argAt(args, 1) ?? '');
    if (!number || !password) return fail('Enter your bot number and password.');
    const d = db();
    const user = d.users['u_' + number];
    if (!user) return fail('Bot not found. Create a bot first.');
    if (!verifyPassword(password, user.passwordHash)) return fail('Incorrect password.');
    await startSession(user.id);
    return { success: true, user: publicUser(user) };
  },

  async logoutUser() {
    await endSession();
    return { success: true };
  },

  async getHeaderUser(_args, ctx) {
    if (!ctx.user) return { success: false, signedIn: false, user: null };
    return { success: true, signedIn: true, user: publicUser(ctx.user) };
  },

  async getBotData(_args, ctx) {
    if (!ctx.user) return signedOut();
    const d = db();
    const bot = d.bots[ctx.user.botNumber] || d.bots[ctx.user.number] || null;
    return {
      success: true,
      botNumber: ctx.user.botNumber || ctx.user.number,
      coins: ctx.user.coins || 0,
      settings: bot?.settings || {},
      bot: bot ? { number: bot.number, name: bot.name, status: bot.status } : null,
    };
  },

  async updateBotSettings(args, ctx) {
    if (!ctx.user) return signedOut();
    const patch = asObj(argAt(args, 0));
    const out = mutate((d) => {
      const key = ctx.user.botNumber || ctx.user.number;
      d.bots[key] = d.bots[key] || { number: key, name: ctx.user.name, status: 'active', settings: {}, ownerId: ctx.user.id, createdAt: Date.now() };
      d.bots[key].settings = { ...(d.bots[key].settings || {}), ...patch };
      return d.bots[key].settings;
    });
    return { success: true, settings: out };
  },

  async getUserProfileData(_args, ctx) {
    if (!ctx.user) return signedOut();
    const d = db();
    const bot = d.bots[ctx.user.botNumber] || null;
    return {
      success: true,
      profile: {
        ...publicUser(ctx.user),
        createdAt: ctx.user.createdAt,
        bot,
        ledger: (d.ledgers[ctx.user.id] || []).slice(-20).reverse(),
      },
    };
  },

  /* ---- coins ------------------------------------------------------------- */

  async rewardBotActivation(_args, ctx) {
    if (!ctx.user) return { success: true, rewarded: false };
    const amount = Number(process.env.ACTIVATION_REWARD || 10);
    const key = 'activation:' + ctx.user.id;
    if (kvGet(key, null)) return { success: true, rewarded: false, coins: ctx.user.coins || 0 };
    const d = db();
    if (!d.bots[ctx.user.botNumber || ctx.user.number]) return { success: true, rewarded: false };
    kvSet(key, { at: Date.now() });
    const coins = mutate((x) => grant(x, ctx.user.id, amount, 'Bot activation reward'));
    return { success: true, rewarded: true, coins };
  },

  async fetchMyStatus(_args, ctx) {
    if (!ctx.user) return { success: false, error: 'Not signed in' };
    const until = Number(kvGet('cooldown:' + ctx.user.id, 0) || 0);
    return {
      success: true,
      coins: ctx.user.coins || 0,
      cooldownRemaining: Math.max(0, Math.ceil((until - Date.now()) / 1000)),
    };
  },

  /* ---- pairing ----------------------------------------------------------- */

  async generatePairingCode(args) {
    return requestPairingCode(String(argAt(args, 0) ?? ''));
  },

  async generateQrCode() {
    return startQrSession();
  },

  async getQrStatus(args) {
    return getPairStatus(String(argAt(args, 0) ?? ''));
  },

  /* ---- channel tools ----------------------------------------------------- */

  async fetchChannelDetails(args) {
    const link = String(argAt(args, 0) ?? '');
    if (!CHANNEL_RE.test(link)) return fail('Paste the specific POST link (it ends with /123), not the channel link.');
    const data = await resolveChannel(link);
    if (!data) return fail('Invalid Channel Link');
    return { success: true, data };
  },

  async deployMassReaction(args, ctx) {
    if (!ctx.user) return signedOut();
    const link = String(argAt(args, 0) ?? '');
    const emojis = Array.isArray(argAt(args, 1)) ? argAt(args, 1) : [];
    const token = argAt(args, 2);
    if (!CHANNEL_RE.test(link) && !/^https?:\/\//i.test(link)) return fail('Invalid post link.');
    if (!emojis.length) return fail('Select at least 1 emoji.');
    if (!(await verifyTurnstile(token))) return fail('Please complete the verification first.');
    const cd = Number(kvGet('cooldown:' + ctx.user.id, 0) || 0);
    if (cd > Date.now()) return fail('Cooldown active. Try again shortly.', { cooldownRemaining: Math.ceil((cd - Date.now()) / 1000) });
    const cost = priceOf().massReaction;
    const res = mutate((d) => {
      if (!charge(d, ctx.user.id, cost, 'Mass reaction')) return null;
      d.kv['cooldown:' + ctx.user.id] = Date.now() + 5 * 60 * 1000;
      (d.unbans = d.unbans || []).push({ type: 'massReaction', link, emojis, by: ctx.user.id, at: Date.now(), status: 'queued' });
      return coinsOf(d, ctx.user.id);
    });
    if (res === null) return fail('Not enough coins.');
    return { success: true, coins: res, queued: true };
  },

  async submitMassVote(args, ctx) {
    if (!ctx.user) return signedOut();
    const link = String(argAt(args, 0) ?? '');
    const option = argAt(args, 1);
    const token = argAt(args, 2);
    if (!/^https?:\/\//i.test(link)) return fail('Invalid post link.');
    if (option === undefined || option === null || option === '') return fail('Choose an option.');
    if (!(await verifyTurnstile(token))) return fail('Please complete the verification first.');
    const cost = priceOf().massVote;
    const res = mutate((d) => {
      if (!charge(d, ctx.user.id, cost, 'Mass vote')) return null;
      d.unbans.push({ type: 'massVote', link, option, by: ctx.user.id, at: Date.now(), status: 'queued' });
      return coinsOf(d, ctx.user.id);
    });
    if (res === null) return fail('Not enough coins.');
    return { success: true, coins: res, queued: true };
  },

  async getMyChannelBlocks(_args, ctx) {
    if (!ctx.user) return signedOut();
    return { success: true, blocks: db().blocks[ctx.user.id] || [] };
  },

  async blockChannelLink(args, ctx) {
    if (!ctx.user) return signedOut();
    const link = String(argAt(args, 0) ?? '');
    if (!link) return fail('Missing channel link.');
    const list = mutate((d) => {
      d.blocks[ctx.user.id] = d.blocks[ctx.user.id] || [];
      if (!d.blocks[ctx.user.id].some((b: any) => b.link === link)) d.blocks[ctx.user.id].push({ link, at: Date.now() });
      return d.blocks[ctx.user.id];
    });
    return { success: true, blocks: list };
  },

  async getUnbanInfo(_args, ctx) {
    if (!ctx.user) return signedOut();
    return {
      success: true,
      info: {
        price: priceOf().channelUnban,
        coins: ctx.user.coins || 0,
        note: 'Channel unban requests are reviewed manually. One request per channel per 24h.',
      },
    };
  },

  async searchChannelUnban(args, ctx) {
    if (!ctx.user) return signedOut();
    const q = String(argAt(args, 0) ?? '').trim().toLowerCase();
    if (!q) return fail('Enter a channel link or ID.');
    const data = await resolveChannel(q);
    const results = data
      ? [data]
      : db()
          .unbans.filter((u: any) => String(u.link || '').toLowerCase().includes(q))
          .slice(0, 10);
    return { success: true, results };
  },

  /* ---- auto react -------------------------------------------------------- */

  async resolveAutoReactChannel(args) {
    const link = String(argAt(args, 0) ?? '');
    const data = await resolveChannel(link);
    if (!data) return fail('Invalid channel link.');
    return { success: true, channel: data };
  },

  async saveAutoReactChannel(args, ctx) {
    if (!ctx.user) return signedOut();
    const input = asObj(argAt(args, 0));
    const link = String(input.link || input.url || '');
    if (!link) return fail('Missing channel link.');
    const key = ctx.user.botNumber || ctx.user.number;
    const record = mutate((d) => {
      const prev = d.autoreact[key] || {};
      d.autoreact[key] = {
        ...prev,
        ...input,
        link,
        jid: input.jid || prev.jid || '',
        name: input.name || prev.name || '',
        updatedAt: Date.now(),
      };
      return d.autoreact[key];
    });
    return { success: true, channel: record };
  },

  async removeAutoReactChannel(_args, ctx) {
    if (!ctx.user) return signedOut();
    const key = ctx.user.botNumber || ctx.user.number;
    mutate((d) => {
      delete d.autoreact[key];
    });
    return { success: true };
  },

  async getSreactSettings(_args, ctx) {
    if (!ctx.user) return signedOut();
    const key = ctx.user.botNumber || ctx.user.number;
    const s = db().sreact[key] || { on: false, scope: 'all', emojis: [] };
    return { success: true, ...s, settings: s };
  },

  async updateSreactSettings(args, ctx) {
    if (!ctx.user) return signedOut();
    const patch = asObj(argAt(args, 0));
    const key = ctx.user.botNumber || ctx.user.number;
    const s = mutate((d) => {
      const prev = d.sreact[key] || { on: false, scope: 'all', emojis: [] };
      d.sreact[key] = { ...prev, ...patch, updatedAt: Date.now() };
      return d.sreact[key];
    });
    return { success: true, ...s, settings: s };
  },

  async resetSreactSettings(_args, ctx) {
    if (!ctx.user) return signedOut();
    const key = ctx.user.botNumber || ctx.user.number;
    const s = mutate((d) => {
      d.sreact[key] = { on: false, scope: 'all', emojis: [], updatedAt: Date.now() };
      return d.sreact[key];
    });
    return { success: true, ...s, settings: s };
  },

  /* ---- feedback ---------------------------------------------------------- */

  async listFeedbackAction(args) {
    const opts = asObj(argAt(args, 0));
    const limit = Math.min(Number(opts.limit || 50), 200);
    const list = (db().feedback || []).slice().sort((a: any, b: any) => Number(!!b.pinned) - Number(!!a.pinned) || b.at - a.at);
    return { success: true, feedback: list.slice(0, limit) };
  },

  async postFeedbackAction(args, ctx) {
    const text = String(argAt(args, 0) ?? asObj(argAt(args, 0)).text ?? '').trim();
    const rating = Number(argAt(args, 1) ?? asObj(argAt(args, 0)).rating ?? 0) || 0;
    if (!text) return fail('Write something first.');
    if (text.length > 2000) return fail('Feedback is too long.');
    const item = mutate((d) => {
      const f = {
        id: crypto.randomBytes(8).toString('hex'),
        text,
        rating,
        at: Date.now(),
        authorId: ctx.user?.id || null,
        author: ctx.user?.name || 'Guest',
        likes: 0,
        likedBy: [],
        reactions: {},
        replies: [],
        pinned: false,
      };
      d.feedback.unshift(f);
      return f;
    });
    return { success: true, feedback: item };
  },

  async deleteFeedbackAction(args, ctx) {
    const id = String(argAt(args, 0) ?? '');
    const item = (db().feedback || []).find((f: any) => f.id === id);
    if (!item) return fail('Feedback not found.');
    if (!ctx.user || (item.authorId !== ctx.user.id && !ctx.user.isAdmin)) return fail('Not allowed.');
    mutate((d) => {
      d.feedback = d.feedback.filter((f: any) => f.id !== id);
    });
    return { success: true };
  },

  async reactFeedbackAction(args, ctx) {
    const id = String(argAt(args, 0) ?? '');
    const emoji = String(argAt(args, 1) ?? '👍');
    const who = ctx.user?.id || 'guest';
    const out = mutate((d) => {
      const f = d.feedback.find((x: any) => x.id === id);
      if (!f) return null;
      f.reactions = f.reactions || {};
      f.reactions[emoji] = f.reactions[emoji] || [];
      const i = f.reactions[emoji].indexOf(who);
      if (i >= 0) f.reactions[emoji].splice(i, 1);
      else f.reactions[emoji].push(who);
      return f.reactions;
    });
    if (!out) return fail('Feedback not found.');
    return { success: true, reactions: out };
  },

  async replyFeedbackAction(args, ctx) {
    const id = String(argAt(args, 0) ?? '');
    const text = String(argAt(args, 1) ?? '').trim();
    if (!text) return fail('Write a reply first.');
    const out = mutate((d) => {
      const f = d.feedback.find((x: any) => x.id === id);
      if (!f) return null;
      const reply = {
        id: crypto.randomBytes(6).toString('hex'),
        text,
        at: Date.now(),
        authorId: ctx.user?.id || null,
        author: ctx.user?.name || 'Guest',
        likes: 0,
        likedBy: [],
      };
      f.replies = f.replies || [];
      f.replies.push(reply);
      return reply;
    });
    if (!out) return fail('Feedback not found.');
    return { success: true, reply: out };
  },

  async deleteReplyAction(args, ctx) {
    const fbId = String(argAt(args, 0) ?? '');
    const replyId = String(argAt(args, 1) ?? '');
    const f = (db().feedback || []).find((x: any) => x.id === fbId);
    const reply = f?.replies?.find((r: any) => r.id === replyId);
    if (!f || !reply) return fail('Reply not found.');
    if (!ctx.user || (reply.authorId !== ctx.user.id && !ctx.user.isAdmin)) return fail('Not allowed.');
    mutate((d) => {
      const item = d.feedback.find((x: any) => x.id === fbId);
      item.replies = item.replies.filter((r: any) => r.id !== replyId);
    });
    return { success: true };
  },

  async likeReplyAction(args, ctx) {
    const fbId = String(argAt(args, 0) ?? '');
    const replyId = String(argAt(args, 1) ?? '');
    const who = ctx.user?.id || 'guest';
    const out = mutate((d) => {
      const f = d.feedback.find((x: any) => x.id === fbId);
      const r = f?.replies?.find((y: any) => y.id === replyId);
      if (!r) return null;
      r.likedBy = r.likedBy || [];
      const i = r.likedBy.indexOf(who);
      if (i >= 0) r.likedBy.splice(i, 1);
      else r.likedBy.push(who);
      r.likes = r.likedBy.length;
      return r;
    });
    if (!out) return fail('Reply not found.');
    return { success: true, likes: out.likes };
  },

  async togglePinAction(args, ctx) {
    const id = String(argAt(args, 0) ?? '');
    if (!ctx.user) return signedOut();
    const out = mutate((d) => {
      const f = d.feedback.find((x: any) => x.id === id);
      if (!f) return null;
      f.pinned = !f.pinned;
      return f.pinned;
    });
    if (out === null) return fail('Feedback not found.');
    return { success: true, pinned: out };
  },

  /* ---- ads / analysis / api page ----------------------------------------- */

  async getActiveManualAd() {
    const ads = (db().ads || []).filter((a: any) => a.active && a.kind === 'manual');
    return { success: true, ad: ads[0] || null };
  },

  async getAdsForViewer() {
    const ads = (db().ads || []).filter((a: any) => a.active);
    return { success: true, ads };
  },

  async getPublicHomeAds() {
    const ads = (db().ads || []).filter((a: any) => a.active && a.home !== false);
    return { success: true, ads };
  },

  async fetchActiveBotsCount() {
    const d = db();
    const active = Object.values(d.bots).filter((b: any) => b.status === 'active').length;
    return { success: true, count: active, total: Object.keys(d.bots).length };
  },

  async fetchAnalysisData() {
    const d = db();
    const bots = Object.values(d.bots) as any[];
    const active = bots.filter((b) => b.status === 'active').length;
    const days: any[] = [];
    for (let i = 29; i >= 0; i--) {
      const day = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const created = bots.filter((b) => new Date(b.createdAt || Date.now()).toISOString().slice(0, 10) === day).length;
      days.push({ day, active: Math.max(0, active - Math.round(i / 6)), created });
    }
    return { success: true, data: { activeBots: active, totalBots: bots.length, days } };
  },

  async getTurnstileSiteKey() {
    return { success: true, siteKey: process.env.TURNSTILE_SITE_KEY || '' };
  },

  async getApiPageData(_args, ctx) {
    const p = priceOf();
    return {
      success: true,
      data: {
        coins: ctx.user?.coins || 0,
        signedIn: !!ctx.user,
        apis: [
          { id: 'massReaction', name: 'Mass Reaction', price: p.massReaction },
          { id: 'massVote', name: 'Mass Vote', price: p.massVote },
          { id: 'fullDp', name: 'Full Size DP', price: p.fullDp },
          { id: 'channelUnban', name: 'Channel Unban', price: p.channelUnban },
        ],
      },
    };
  },

  async runFullDpApi(args, ctx) {
    if (!ctx.user) return signedOut();
    const input = asObj(argAt(args, 0));
    const cost = priceOf().fullDp;
    const out = mutate((d) => {
      if (!charge(d, ctx.user.id, cost, 'Full DP API')) return null;
      return coinsOf(d, ctx.user.id);
    });
    if (out === null) return fail('Not enough coins.');
    return { success: true, coins: out, request: { ...input, at: Date.now(), status: 'queued' } };
  },

  /* ---- full DP ----------------------------------------------------------- */

  async warmFullDpService() {
    const t = Date.now();
    return { success: true, online: true, ms: Date.now() - t };
  },

  async requestFullDpPairCode(args) {
    const r: any = await requestPairingCode(String(argAt(args, 0) ?? ''));
    return r;
  },

  async uploadFullDpPhoto(args) {
    const input = argAt(args, 0);
    let data: Buffer | null = null;
    let type = 'image/webp';
    if (typeof input === 'string' && /^data:image\//.test(input)) {
      const m = /^data:(image\/[a-z0-9.+-]+);base64,(.*)$/i.exec(input);
      if (m) {
        type = m[1];
        data = Buffer.from(m[2], 'base64');
      }
    } else if (input instanceof ArrayBuffer) {
      data = Buffer.from(input);
    } else if (input && typeof input === 'object' && typeof (input as any).data === 'string') {
      data = Buffer.from((input as any).data, 'base64');
      type = (input as any).type || type;
    }
    if (!data || !data.length) return fail('No photo uploaded.');
    if (data.length > 5 * 1024 * 1024) return fail('Photo must be under 5 MB.');
    const name = 'dp-' + crypto.randomBytes(6).toString('hex') + (type.includes('png') ? '.png' : '.webp');
    fs.writeFileSync(path.join(uploadsDir(), name), data);
    return { success: true, url: '/api/media/' + name, bytes: data.length, type };
  },
};

/* ------------------------------------------------------------------ registry */

export async function callAction(name: string, args: any[]): Promise<any> {
  try {
    seedAdmin();
  } catch {
    /* seeding is best effort */
  }
  const fn = handlers[name];
  if (!fn) return { success: false, error: `Unknown action: ${name}` };
  let user: any = null;
  try {
    user = await currentUser();
  } catch {
    user = null;
  }
  try {
    return await fn(Array.isArray(args) ? args : [args], { user });
  } catch (e: any) {
    console.error('[action]', name, e);
    return { success: false, error: String(e?.message || e) };
  }
}
