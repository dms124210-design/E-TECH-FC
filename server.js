'use strict';
/* =====================================================================
   E TECH OFC — plain web app backend (Express)
   - serves public/index.html + static files
   - all APIs: /api/auth /api/users /api/announcement /api/chat /api/gifts
               /api/pair /api/admin /api/autoreply /api/call-set /api/feedback
   - storage: Turso (@libsql/client) when TURSO_DATABASE_URL is set,
              otherwise a local file under /tmp (never writes into the app dir)
   - module.exports = app  (Vercel) ; app.listen only when run directly (Render/VPS)
   ===================================================================== */
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createClient } = require('@libsql/client');
const pairBridge = require('./pair-bridge');
const QRCode = require('qrcode');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || process.env.AUTH_SECRET || 'etech-ofc-change-this-secret';
const TURSO_URL = process.env.TURSO_DATABASE_URL || '';
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN || '';
const PUBLIC_DIR = path.join(__dirname, 'public');
const INDEX_FILE = path.join(PUBLIC_DIR, 'index.html');

app.disable('x-powered-by');

/* ------------------------------------------------------------------ CORS */
const ALLOWED = (process.env.CORS_ORIGIN || '*').split(',').map((s) => s.trim()).filter(Boolean);
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || ALLOWED.includes('*') || ALLOWED.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: '6mb' }));
app.use(express.urlencoded({ extended: true, limit: '6mb' }));

/* ------------------------------------------------------------- database */
let _client = null;
let _ready = null;

function client() {
  if (_client) return _client;
  if (TURSO_URL) {
    _client = createClient({ url: TURSO_URL, authToken: TURSO_TOKEN || undefined });
  } else {
    // local/dev fallback: file database in /tmp (the app directory may be read-only)
    const dir = process.env.LOCAL_DB_DIR || '/tmp/etech-ofc';
    try {
      require('fs').mkdirSync(dir, { recursive: true });
    } catch (e) {
      /* ignore */
    }
    _client = createClient({ url: 'file:' + path.join(dir, 'etech.db') });
  }
  return _client;
}

async function q(sql, args = []) {
  const res = await client().execute({ sql, args });
  const cols = res.columns || [];
  return (res.rows || []).map((row) => {
    const o = {};
    cols.forEach((c, i) => (o[c] = row[i]));
    return o;
  });
}
async function one(sql, args = []) {
  const rows = await q(sql, args);
  return rows[0] || null;
}
async function run(sql, args = []) {
  const res = await client().execute({ sql, args });
  return { changes: Number(res.rowsAffected || 0), lastId: Number(res.lastInsertRowid || 0) };
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    phone TEXT UNIQUE,
    email TEXT,
    oauth_provider TEXT,
    oauth_id TEXT,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    coins INTEGER NOT NULL DEFAULT 0,
    banned INTEGER NOT NULL DEFAULT 0,
    paired_bot TEXT,
    bot_status TEXT NOT NULL DEFAULT 'offline',
    settings TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL,
    last_seen TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    pinned INTEGER NOT NULL DEFAULT 0,
    author TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    username TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS gifts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL DEFAULT '🎁',
    price INTEGER NOT NULL DEFAULT 10,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS gift_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gift_id INTEGER,
    gift_name TEXT,
    emoji TEXT,
    from_user INTEGER,
    from_name TEXT,
    to_user INTEGER,
    to_name TEXT,
    message TEXT,
    amount INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS slots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    region TEXT DEFAULT 'global',
    capacity INTEGER NOT NULL DEFAULT 10,
    used INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS pairs (
    id TEXT PRIMARY KEY,
    number TEXT NOT NULL,
    code TEXT,
    qr TEXT,
    status TEXT NOT NULL DEFAULT 'waiting',
    mode TEXT NOT NULL DEFAULT 'demo',
    user_id INTEGER,
    server_url TEXT,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS autoreply (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    keyword TEXT NOT NULL,
    reply TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'text',
    scope TEXT NOT NULL DEFAULT 'all',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS callset (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL DEFAULT 'video',
    name TEXT,
    type TEXT,
    size INTEGER DEFAULT 0,
    data TEXT,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    name TEXT,
    rating INTEGER DEFAULT 5,
    text TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS presence (
    user_id INTEGER PRIMARY KEY,
    at TEXT NOT NULL
  )`,
];

const DEFAULT_SETTINGS = {
  siteName: 'E TECH OFC',
  tagline: 'WhatsApp automation, bot hosting & APIs',
  maintenance: 'false',
  registrationOpen: 'true',
  chatEnabled: 'true',
  giftsEnabled: 'true',
  activationReward: '10',
  supportWhatsapp: '254726476468',
};

async function seed() {
  for (const sql of SCHEMA) await run(sql);
  for (const sql of [
    'ALTER TABLE users ADD COLUMN email TEXT',
    'ALTER TABLE users ADD COLUMN oauth_provider TEXT',
    'ALTER TABLE users ADD COLUMN oauth_id TEXT',
    'ALTER TABLE pairs ADD COLUMN server_url TEXT',
  ]) { try { await run(sql); } catch (e) { /* column already exists */ } }

  const admin = await one("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
  if (!admin) {
    const phone = (process.env.ADMIN_PHONE || '254726476468').replace(/\D/g, '');
    const password = process.env.ADMIN_PASSWORD || 'change-me';
    const username = process.env.ADMIN_USERNAME || 'E TECH Admin';
    const existing = await one('SELECT id FROM users WHERE phone = ?', [phone]);
    const hash = bcrypt.hashSync(password, 10);
    const now = new Date().toISOString();
    if (existing) {
      await run("UPDATE users SET role='admin', password=? WHERE id=?", [hash, existing.id]);
    } else {
      await run(
        "INSERT INTO users (username, phone, password, role, coins, created_at) VALUES (?,?,?,'admin',0,?)",
        [username, phone, hash, now],
      );
    }
  }

  const giftCount = await one('SELECT COUNT(*) AS c FROM gifts');
  if (!giftCount || Number(giftCount.c) === 0) {
    const now = new Date().toISOString();
    const defaults = [
      ['Rose', '🌹', 5],
      ['Coffee', '☕', 10],
      ['Heart', '💖', 20],
      ['Crown', '👑', 50],
      ['Rocket', '🚀', 100],
    ];
    for (const [name, emoji, price] of defaults) {
      await run('INSERT INTO gifts (name, emoji, price, active, created_at) VALUES (?,?,?,1,?)', [name, emoji, price, now]);
    }
  }

  const slotCount = await one('SELECT COUNT(*) AS c FROM slots');
  if (!slotCount || Number(slotCount.c) === 0) {
    const now = new Date().toISOString();
    for (const [name, region, capacity] of [['Free Slot A', 'global', 25], ['Free Slot B', 'africa', 25], ['Premium Slot', 'global', 10]]) {
      await run('INSERT INTO slots (name, region, capacity, used, active, created_at) VALUES (?,?,?,0,1,?)', [name, region, capacity, now]);
    }
  }

  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
    const row = await one('SELECT key FROM settings WHERE key = ?', [k]);
    if (!row) await run('INSERT INTO settings (key, value) VALUES (?,?)', [k, v]);
  }

  const annCount = await one('SELECT COUNT(*) AS c FROM announcements');
  if (!annCount || Number(annCount.c) === 0) {
    await run('INSERT INTO announcements (title, body, pinned, author, created_at) VALUES (?,?,?,?,?)', [
      'Welcome to E TECH OFC',
      'Create a bot, pair your WhatsApp number and manage everything from your dashboard. Community chat and gifts are live too.',
      1,
      'E TECH OFC',
      new Date().toISOString(),
    ]);
  }
}

function ready() {
  if (!_ready) _ready = seed().catch((e) => { _ready = null; throw e; });
  return _ready;
}

/* ---------------------------------------------------------------- helpers */
const nowIso = () => new Date().toISOString();
const digits = (s) => String(s || '').replace(/\D/g, '');
const str = (v, max = 500) => String(v == null ? '' : v).trim().slice(0, max);
const bool = (v) => v === true || v === 1 || v === '1' || v === 'true' || v === 'on' || v === 'yes';

function signToken(u) {
  return jwt.sign({ id: u.id, role: u.role }, JWT_SECRET, { expiresIn: '30d' });
}

function publicUser(u) {
  if (!u) return null;
  let settings = {};
  try {
    settings = JSON.parse(u.settings || '{}') || {};
  } catch (e) {
    settings = {};
  }
  return {
    id: u.id,
    username: u.username,
    phone: u.phone,
    role: u.role,
    coins: Number(u.coins || 0),
    banned: !!u.banned,
    pairedBot: u.paired_bot || null,
    botStatus: u.bot_status || 'offline',
    settings,
    createdAt: u.created_at,
    lastSeen: u.last_seen,
  };
}

async function currentUser(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7).trim() : '';
  if (!token) return null;
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const u = await one('SELECT * FROM users WHERE id = ?', [payload.id]);
    return u || null;
  } catch (e) {
    return null;
  }
}

async function attachUser(req, _res, next) {
  try {
    await ready();
    req.user = await currentUser(req);
    if (req.user) {
      run('UPDATE users SET last_seen = ? WHERE id = ?', [nowIso(), req.user.id]).catch(() => {});
      run('INSERT INTO presence (user_id, at) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET at = excluded.at', [req.user.id, nowIso()]).catch(() => {});
    }
  } catch (e) {
    req.user = null;
  }
  next();
}

const needAuth = (req, res, next) => {
  if (!req.user) return res.status(401).json({ success: false, error: 'Please sign in first.' });
  if (req.user.banned) return res.status(403).json({ success: false, error: 'Your account has been suspended.' });
  return next();
};
const needAdmin = (req, res, next) => {
  if (!req.user) return res.status(401).json({ success: false, error: 'Please sign in first.' });
  if (req.user.role !== 'admin') return res.status(403).json({ success: false, error: 'Admin access only.' });
  return next();
};

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function ok(res, data) {
  return res.json(Object.assign({ success: true }, data || {}));
}
function bad(res, code, error) {
  return res.status(code).json({ success: false, error });
}

async function getSettings() {
  const rows = await q('SELECT key, value FROM settings');
  const out = Object.assign({}, DEFAULT_SETTINGS);
  rows.forEach((r) => (out[r.key] = r.value));
  return out;
}

/* ------------------------------------------------------------------ /api */
app.use('/api', attachUser, async (_req, res, next) => {
  try {
    await ready();
    next();
  } catch (e) {
    next(e);
  }
});

app.get('/api/health', wrap(async (_req, res) => ok(res, { status: 'ok', time: nowIso(), storage: TURSO_URL ? 'turso' : 'local-file' })));

/* ------------------------------------------------------------- /api/auth */

/* --------------------------------------------------------- OAuth sign-in */
function adminEmails() {
  return String(process.env.ADMIN_EMAILS || 'affiliateguru547@gmail.com,kingredbot73@gmail.com').split(',').map((v) => v.trim().toLowerCase()).filter(Boolean);
}
function oauthState(provider) { return jwt.sign({ provider, nonce: crypto.randomBytes(18).toString('hex') }, JWT_SECRET, { expiresIn: '10m' }); }
function oauthCallbackUrl(provider) { return (process.env.APP_URL || '').replace(/\/$/, '') + '/api/auth/' + provider + '/callback'; }
function oauthConfigured(provider) {
  return provider === 'github' ? !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET && process.env.APP_URL) : !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.APP_URL);
}
function oauthStart(provider, res) {
  if (!oauthConfigured(provider)) return res.status(503).send('Sign-in provider is not configured. Set the OAuth client ID, client secret and APP_URL environment variables.');
  const state = oauthState(provider);
  const redirect = oauthCallbackUrl(provider);
  const url = provider === 'github'
    ? 'https://github.com/login/oauth/authorize?' + new URLSearchParams({ client_id: process.env.GITHUB_CLIENT_ID, redirect_uri: redirect, scope: 'read:user user:email', state }).toString()
    : 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID, redirect_uri: redirect, response_type: 'code', scope: 'openid email profile', state, access_type: 'online' }).toString();
  res.redirect(url);
}
async function oauthFinish(provider, req, res) {
  try {
    if (!oauthConfigured(provider) || !req.query.code || !req.query.state) throw new Error('OAuth configuration or authorization code is missing.');
    const state = jwt.verify(String(req.query.state), JWT_SECRET);
    if (state.provider !== provider) throw new Error('Invalid sign-in state.');
    const redirect = oauthCallbackUrl(provider);
    let profile;
    if (provider === 'github') {
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code: req.query.code, redirect_uri: redirect }) });
      const tokenData = await tokenRes.json();
      if (!tokenData.access_token) throw new Error('GitHub did not approve the sign-in.');
      const headers = { Authorization: 'Bearer ' + tokenData.access_token, Accept: 'application/vnd.github+json', 'User-Agent': 'E-TECH-OFC' };
      const userRes = await fetch('https://api.github.com/user', { headers });
      const gh = await userRes.json();
      const emailRes = await fetch('https://api.github.com/user/emails', { headers });
      const emails = await emailRes.json();
      const primary = Array.isArray(emails) ? emails.find((e) => e.primary && e.verified) : null;
      profile = { id: String(gh.id), username: String(gh.login || gh.name || 'GitHub user').slice(0,40), email: primary ? primary.email : (gh.email || '') };
    } else {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ code: req.query.code, client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET, redirect_uri: redirect, grant_type: 'authorization_code' }) });
      const tokenData = await tokenRes.json();
      if (!tokenData.access_token) throw new Error('Google did not approve the sign-in.');
      const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: { Authorization: 'Bearer ' + tokenData.access_token } });
      const g = await userRes.json();
      if (!g.email_verified) throw new Error('Use a verified Google email address.');
      profile = { id: String(g.sub), username: String(g.name || g.email.split('@')[0]).slice(0,40), email: String(g.email || '') };
    }
    if (!profile.email) throw new Error('The provider did not return a verified email address.');
    const email = profile.email.toLowerCase();
    let user = await one('SELECT * FROM users WHERE lower(email) = lower(?)', [email]);
    if (!user) {
      const role = adminEmails().includes(email) ? 'admin' : 'user';
      const randomPassword = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 10);
      const created = await run('INSERT INTO users (username, phone, email, oauth_provider, oauth_id, password, role, coins, created_at) VALUES (?,NULL,?,?,?,?,?,?,?)', [profile.username, email, provider, profile.id, randomPassword, role, 0, nowIso()]);
      user = await one('SELECT * FROM users WHERE id = ?', [created.lastId]);
    } else {
      const role = adminEmails().includes(email) ? 'admin' : user.role;
      await run('UPDATE users SET oauth_provider = ?, oauth_id = ?, role = ? WHERE id = ?', [provider, profile.id, role, user.id]);
      user = await one('SELECT * FROM users WHERE id = ?', [user.id]);
    }
    const token = signToken(user);
    return res.redirect('/#/dashboard?oauth=' + encodeURIComponent(token));
  } catch (err) {
    return res.redirect('/#/dashboard?oauth_error=' + encodeURIComponent(err.message || 'Sign-in failed'));
  }
}
app.get('/api/auth/google', (req, res) => oauthStart('google', res));
app.get('/api/auth/github', (req, res) => oauthStart('github', res));
app.get('/api/auth/google/callback', (req, res) => oauthFinish('google', req, res));
app.get('/api/auth/github/callback', (req, res) => oauthFinish('github', req, res));

app.post('/api/auth/register', wrap(async (req, res) => {
  const settings = await getSettings();
  if (settings.registrationOpen === 'false') return bad(res, 403, 'Registration is closed right now.');
  const username = str(req.body.username || req.body.name, 40);
  const phone = digits(req.body.phone || req.body.number);
  const password = String(req.body.password || '');
  if (username.length < 3) return bad(res, 400, 'Username must be at least 3 characters.');
  if (phone.length < 7 || phone.length > 15) return bad(res, 400, 'Enter a valid phone number with country code.');
  if (password.length < 6) return bad(res, 400, 'Password must be at least 6 characters.');
  const exists = await one('SELECT id FROM users WHERE phone = ?', [phone]);
  if (exists) return bad(res, 409, 'An account with this number already exists.');
  const hash = bcrypt.hashSync(password, 10);
  const reward = Number(settings.activationReward || 10);
  const r = await run('INSERT INTO users (username, phone, password, role, coins, created_at) VALUES (?,?,?,?,?,?)', [
    username, phone, hash, 'user', reward, nowIso(),
  ]);
  const user = await one('SELECT * FROM users WHERE id = ?', [r.lastId]);
  return ok(res, { token: signToken(user), user: publicUser(user) });
}));

app.post('/api/auth/login', wrap(async (req, res) => {
  const login = str(req.body.phone || req.body.username || req.body.number, 60);
  const password = String(req.body.password || '');
  if (!login || !password) return bad(res, 400, 'Enter your phone number and password.');
  const phone = digits(login);
  const user = (await one('SELECT * FROM users WHERE phone = ?', [phone])) || (await one('SELECT * FROM users WHERE lower(username) = lower(?)', [login]));
  if (!user) return bad(res, 404, 'Account not found. Create one first.');
  if (user.banned) return bad(res, 403, 'Your account has been suspended.');
  if (!bcrypt.compareSync(password, user.password)) return bad(res, 401, 'Incorrect password.');
  await run('UPDATE users SET last_seen = ? WHERE id = ?', [nowIso(), user.id]);
  return ok(res, { token: signToken(user), user: publicUser(user) });
}));

app.get('/api/auth/me', wrap(async (req, res) => {
  if (!req.user) return ok(res, { user: null });
  return ok(res, { user: publicUser(req.user) });
}));

app.post('/api/auth/logout', (req, res) => ok(res, {}));

/* ------------------------------------------------------------ /api/users */
app.get('/api/users/me', wrap(async (req, res) => {
  if (!req.user) return ok(res, { user: null });
  const pairs = await q('SELECT * FROM pairs WHERE user_id = ? ORDER BY created_at DESC LIMIT 5', [req.user.id]);
  const giftsSent = await one('SELECT COUNT(*) AS c FROM gift_events WHERE from_user = ?', [req.user.id]);
  const giftsGot = await one('SELECT COUNT(*) AS c FROM gift_events WHERE to_user = ?', [req.user.id]);
  const rank = await one('SELECT COUNT(*) AS c FROM users WHERE coins > ?', [Number(req.user.coins || 0)]);
  return ok(res, {
    user: publicUser(req.user),
    pairs,
    stats: {
      giftsSent: Number(giftsSent.c || 0),
      giftsReceived: Number(giftsGot.c || 0),
      rank: Number(rank.c || 0) + 1,
    },
  });
}));

app.put('/api/users/me', wrap(async (req, res) => {
  if (!req.user) return bad(res, 401, 'Please sign in first.');
  const username = str(req.body.username, 40);
  if (username && username.length < 3) return bad(res, 400, 'Username must be at least 3 characters.');
  let settings = {};
  try {
    settings = JSON.parse(req.user.settings || '{}') || {};
  } catch (e) {
    settings = {};
  }
  if (req.body.settings && typeof req.body.settings === 'object') settings = Object.assign(settings, req.body.settings);
  await run('UPDATE users SET username = ?, settings = ? WHERE id = ?', [username || req.user.username, JSON.stringify(settings), req.user.id]);
  const fresh = await one('SELECT * FROM users WHERE id = ?', [req.user.id]);
  return ok(res, { user: publicUser(fresh) });
}));

app.get('/api/users/stats', wrap(async (_req, res) => {
  const total = await one('SELECT COUNT(*) AS c FROM users');
  const online = await one("SELECT COUNT(*) AS c FROM users WHERE bot_status = 'online'");
  const paired = await one('SELECT COUNT(*) AS c FROM users WHERE paired_bot IS NOT NULL');
  const gifts = await one('SELECT COUNT(*) AS c FROM gift_events');
  return ok(res, { totalUsers: Number(total.c || 0), onlineBots: Number(online.c || 0), pairedBots: Number(paired.c || 0), giftsSent: Number(gifts.c || 0) });
}));

app.get('/api/users', needAdmin, wrap(async (req, res) => {
  const search = str(req.query.q, 60);
  const rows = search
    ? await q('SELECT * FROM users WHERE username LIKE ? OR phone LIKE ? ORDER BY id DESC LIMIT 200', [`%${search}%`, `%${search}%`])
    : await q('SELECT * FROM users ORDER BY id DESC LIMIT 200');
  return ok(res, { users: rows.map(publicUser) });
}));

app.get('/api/admin/users', needAdmin, wrap(async (req, res) => {
  const search = str(req.query.q, 60);
  const rows = search
    ? await q('SELECT * FROM users WHERE username LIKE ? OR phone LIKE ? ORDER BY id DESC LIMIT 200', [`%${search}%`, `%${search}%`])
    : await q('SELECT * FROM users ORDER BY id DESC LIMIT 200');
  return ok(res, { users: rows.map(publicUser) });
}));

/* ----------------------------------------------------- /api/announcement */
app.get('/api/announcement', wrap(async (_req, res) => {
  const rows = await q('SELECT * FROM announcements ORDER BY pinned DESC, id DESC LIMIT 50');
  return ok(res, { announcements: rows });
}));

app.post('/api/announcement', needAdmin, wrap(async (req, res) => {
  const title = str(req.body.title, 120);
  const body = str(req.body.body, 4000);
  if (!title || !body) return bad(res, 400, 'Title and message are required.');
  const r = await run('INSERT INTO announcements (title, body, pinned, author, created_at) VALUES (?,?,?,?,?)', [
    title, body, bool(req.body.pinned) ? 1 : 0, req.user.username, nowIso(),
  ]);
  return ok(res, { announcement: await one('SELECT * FROM announcements WHERE id = ?', [r.lastId]) });
}));

app.put('/api/announcement/:id', needAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const a = await one('SELECT * FROM announcements WHERE id = ?', [id]);
  if (!a) return bad(res, 404, 'Announcement not found.');
  await run('UPDATE announcements SET title = ?, body = ?, pinned = ? WHERE id = ?', [
    str(req.body.title, 120) || a.title, str(req.body.body, 4000) || a.body, req.body.pinned === undefined ? a.pinned : bool(req.body.pinned) ? 1 : 0, id,
  ]);
  return ok(res, { announcement: await one('SELECT * FROM announcements WHERE id = ?', [id]) });
}));

app.delete('/api/announcement/:id', needAdmin, wrap(async (req, res) => {
  await run('DELETE FROM announcements WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

/* ------------------------------------------------------------- /api/chat */
app.get('/api/chat', wrap(async (req, res) => {
  const limit = Math.min(Number(req.query.limit || 60), 200);
  const rows = await q('SELECT * FROM (SELECT * FROM chat_messages ORDER BY id DESC LIMIT ?) ORDER BY id ASC', [limit]);
  return ok(res, { messages: rows });
}));

app.post('/api/chat', needAuth, wrap(async (req, res) => {
  const settings = await getSettings();
  if (settings.chatEnabled === 'false') return bad(res, 403, 'Community chat is disabled by the admin.');
  const text = str(req.body.text, 600);
  if (!text) return bad(res, 400, 'Write a message first.');
  const last = await one('SELECT created_at FROM chat_messages WHERE user_id = ? ORDER BY id DESC LIMIT 1', [req.user.id]);
  if (last && Date.now() - new Date(last.created_at).getTime() < 1500) return bad(res, 429, 'Slow down a little 🙂');
  const r = await run('INSERT INTO chat_messages (user_id, username, text, created_at) VALUES (?,?,?,?)', [req.user.id, req.user.username, text, nowIso()]);
  return ok(res, { message: await one('SELECT * FROM chat_messages WHERE id = ?', [r.lastId]) });
}));

app.delete('/api/chat/:id', needAuth, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const m = await one('SELECT * FROM chat_messages WHERE id = ?', [id]);
  if (!m) return bad(res, 404, 'Message not found.');
  if (m.user_id !== req.user.id && req.user.role !== 'admin') return bad(res, 403, 'You can only delete your own messages.');
  await run('DELETE FROM chat_messages WHERE id = ?', [id]);
  return ok(res, {});
}));

/* ------------------------------------------------------------ /api/gifts */
app.get('/api/gifts', wrap(async (_req, res) => {
  const gifts = await q('SELECT * FROM gifts WHERE active = 1 ORDER BY price ASC');
  const recent = await q('SELECT * FROM gift_events ORDER BY id DESC LIMIT 12');
  return ok(res, { gifts, recent });
}));

app.get('/api/gifts/leaderboard', wrap(async (_req, res) => {
  const sent = await q('SELECT from_user AS user_id, from_name AS username, COUNT(*) AS count, SUM(amount) AS total FROM gift_events GROUP BY from_user, from_name ORDER BY total DESC LIMIT 20');
  const received = await q('SELECT to_user AS user_id, to_name AS username, COUNT(*) AS count, SUM(amount) AS total FROM gift_events WHERE to_user IS NOT NULL GROUP BY to_user, to_name ORDER BY total DESC LIMIT 20');
  const richest = await q('SELECT id AS user_id, username, coins FROM users ORDER BY coins DESC LIMIT 20');
  return ok(res, { sent, received, richest });
}));

app.post('/api/gifts/send', needAuth, wrap(async (req, res) => {
  const settings = await getSettings();
  if (settings.giftsEnabled === 'false') return bad(res, 403, 'Gifts are disabled by the admin.');
  const gift = await one('SELECT * FROM gifts WHERE id = ? AND active = 1', [Number(req.body.giftId)]);
  if (!gift) return bad(res, 404, 'Gift not found.');
  const price = Number(gift.price || 0);
  if (Number(req.user.coins || 0) < price) return bad(res, 400, 'Not enough coins. You need ' + price + ' coins.');
  let target = null;
  if (req.body.toUserId) target = await one('SELECT * FROM users WHERE id = ?', [Number(req.body.toUserId)]);
  else if (req.body.toPhone) target = await one('SELECT * FROM users WHERE phone = ?', [digits(req.body.toPhone)]);
  if (!target) return bad(res, 404, 'Recipient not found.');
  if (target.id === req.user.id) return bad(res, 400, 'You cannot send a gift to yourself.');
  const message = str(req.body.message, 200);
  await run('UPDATE users SET coins = coins - ? WHERE id = ?', [price, req.user.id]);
  await run('UPDATE users SET coins = coins + ? WHERE id = ?', [price, target.id]);
  const r = await run('INSERT INTO gift_events (gift_id, gift_name, emoji, from_user, from_name, to_user, to_name, message, amount, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)', [
    gift.id, gift.name, gift.emoji, req.user.id, req.user.username, target.id, target.username, message, price, nowIso(),
  ]);
  return ok(res, { event: await one('SELECT * FROM gift_events WHERE id = ?', [r.lastId]), coins: Number(req.user.coins || 0) - price });
}));

/* ------------------------------------------------------------- /api/pair */
app.post('/api/pair/start', wrap(async (req, res) => {
  const number = digits(req.body.number || req.body.phone);
  if (number.length < 7 || number.length > 15) return bad(res, 400, 'Enter your number with the country code, e.g. 254726476468');
  // Ask the separately deployed Baileys bot server for a real WhatsApp code.
  const remote = await pairBridge.createPair(number);
  const code = remote.displayCode || remote.pairingCode || remote.code || remote.kingCode;
  if (!code) return bad(res, 502, 'Bot server did not return a pairing code.');
  const id = crypto.randomBytes(12).toString('hex');
  const now = Date.now();
  await run('INSERT INTO pairs (id, number, code, qr, status, mode, user_id, server_url, created_at, expires_at) VALUES (?,?,?,?,?,?,?,?,?,?)', [
    id, number, String(code), null, 'waiting', 'live', req.user ? req.user.id : null, remote.server || null,
    new Date(now).toISOString(), new Date(now + 5 * 60 * 1000).toISOString(),
  ]);
  if (req.user) await run("UPDATE users SET paired_bot = ?, bot_status = 'pairing' WHERE id = ?", [number, req.user.id]);
  return ok(res, { sessionId: id, code: String(code), number, status: 'waiting', expiresAt: new Date(now + 5 * 60 * 1000).toISOString(), mode: 'live', server: 'bot-server' });
}));

app.post('/api/pair/qr', wrap(async (req, res) => {
  // The deviceId is also the local session ID, allowing status polling on either deployment.
  const id = crypto.randomBytes(12).toString('hex');
  const remote = await pairBridge.createQr(id);
  if (!remote.qr && !remote.qrImage) return bad(res, 502, 'Bot server did not return a QR code.');
  // Some bot deployments return only the raw QR value. Convert it to a real
  // scannable image on the app server so the browser never displays payload text.
  const qrImage = remote.qrImage || (remote.qr
    ? await QRCode.toDataURL(remote.qr, { errorCorrectionLevel: 'M', margin: 2, width: 320 })
    : '');
  const now = Date.now();
  await run('INSERT INTO pairs (id, number, code, qr, status, mode, user_id, server_url, created_at, expires_at) VALUES (?,?,?,?,?,?,?,?,?,?)', [
    id, '', null, remote.qr || remote.qrImage, remote.state === 'online' ? 'connected' : 'waiting', 'live', req.user ? req.user.id : null, remote.server || null,
    new Date(now).toISOString(), new Date(now + 5 * 60 * 1000).toISOString(),
  ]);
  return ok(res, { sessionId: id, qrImage, status: remote.state || 'waiting', expiresAt: new Date(now + 5 * 60 * 1000).toISOString(), mode: 'live', server: remote.server || 'bot-server' });
}));

app.get('/api/pair/status/:id', wrap(async (req, res) => {
  const p = await one('SELECT * FROM pairs WHERE id = ?', [req.params.id]);
  if (!p) return bad(res, 404, 'Pairing session not found.');
  if (p.status === 'waiting' && Date.now() > new Date(p.expires_at).getTime()) {
    await run("UPDATE pairs SET status = 'expired' WHERE id = ?", [p.id]);
    p.status = 'expired';
  }
  if (p.status === 'waiting' && p.mode === 'live') {
    let remote;
    if (p.number) {
      remote = await pairBridge.pairStatus(p.number, p.server_url);
      const bot = remote.bots && remote.bots[p.number];
      if (bot && bot.connected) p.status = 'connected';
    } else {
      remote = await pairBridge.qrStatus(p.id, p.server_url);
      if (remote.connected || remote.state === 'online') p.status = 'connected';
    }
    if (p.status === 'connected') {
      await run("UPDATE pairs SET status = 'connected' WHERE id = ?", [p.id]);
      if (p.user_id) await run("UPDATE users SET bot_status = 'online', paired_bot = ? WHERE id = ?", [p.number || (remote && remote.number) || 'QR session', p.user_id]);
    }
  }
  return ok(res, { session: p, status: p.status });
}));

app.get('/api/pair/history', wrap(async (req, res) => {
  if (!req.user) return ok(res, { pairs: [] });
  const pairs = await q('SELECT * FROM pairs WHERE user_id = ? ORDER BY created_at DESC LIMIT 20', [req.user.id]);
  return ok(res, { pairs });
}));

/* -------------------------------------------------------- /api/autoreply */
app.get('/api/autoreply', wrap(async (_req, res) => {
  const rows = await q('SELECT * FROM autoreply ORDER BY id DESC LIMIT 200');
  return ok(res, { rules: rows });
}));

app.post('/api/autoreply', needAuth, wrap(async (req, res) => {
  const keyword = str(req.body.keyword, 80).toLowerCase();
  const reply = str(req.body.reply, 1000);
  if (!keyword || !reply) return bad(res, 400, 'Keyword and reply are required.');
  const r = await run('INSERT INTO autoreply (keyword, reply, type, scope, created_at) VALUES (?,?,?,?,?)', [
    keyword, reply, str(req.body.type, 20) || 'text', str(req.body.scope, 20) || 'all', nowIso(),
  ]);
  return ok(res, { rule: await one('SELECT * FROM autoreply WHERE id = ?', [r.lastId]) });
}));

app.delete('/api/autoreply/:id', needAuth, wrap(async (req, res) => {
  const row = await one('SELECT * FROM autoreply WHERE id = ?', [Number(req.params.id)]);
  if (!row) return bad(res, 404, 'Rule not found.');
  await run('DELETE FROM autoreply WHERE id = ?', [row.id]);
  return ok(res, {});
}));

/* --------------------------------------------------------- /api/call-set */
app.get('/api/call-set', wrap(async (_req, res) => {
  const rows = await q('SELECT id, kind, name, type, size, updated_at FROM callset ORDER BY id DESC LIMIT 20');
  return ok(res, { items: rows });
}));

app.post('/api/call-set', needAuth, wrap(async (req, res) => {
  const kind = req.body.kind === 'voice' ? 'voice' : 'video';
  const name = str(req.body.name, 120) || kind;
  const type = str(req.body.type, 60) || 'application/octet-stream';
  const data = typeof req.body.data === 'string' ? req.body.data.slice(0, 4 * 1024 * 1024) : '';
  const size = Number(req.body.size || (data ? Math.round((data.length * 3) / 4) : 0));
  const r = await run('INSERT INTO callset (kind, name, type, size, data, updated_at) VALUES (?,?,?,?,?,?)', [kind, name, type, size, data, nowIso()]);
  return ok(res, { item: { id: r.lastId, kind, name, type, size, updated_at: nowIso() } });
}));

app.delete('/api/call-set/:id', needAuth, wrap(async (req, res) => {
  await run('DELETE FROM callset WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

/* ---------------------------------------------------------- /api/feedback */
app.get('/api/feedback', wrap(async (_req, res) => {
  const rows = await q('SELECT * FROM feedback ORDER BY id DESC LIMIT 100');
  return ok(res, { feedback: rows });
}));

app.post('/api/feedback', wrap(async (req, res) => {
  const text = str(req.body.text, 1000);
  if (!text) return bad(res, 400, 'Write your feedback first.');
  const rating = Math.max(1, Math.min(5, Number(req.body.rating || 5)));
  const r = await run('INSERT INTO feedback (user_id, name, rating, text, created_at) VALUES (?,?,?,?,?)', [
    req.user ? req.user.id : null, req.user ? req.user.username : str(req.body.name, 40) || 'Guest', rating, text, nowIso(),
  ]);
  return ok(res, { feedback: await one('SELECT * FROM feedback WHERE id = ?', [r.lastId]) });
}));

/* ------------------------------------------------------------ /api/admin */
app.get('/api/admin/owner', needAdmin, wrap(async (_req, res) => ok(res, {
  phone: process.env.ADMIN_PHONE || '254726476468',
  emails: adminEmails(),
  githubUsername: process.env.GITHUB_USERNAME || 'dms124210-design',
})));

app.get('/api/admin/stats', needAdmin, wrap(async (_req, res) => {
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const dayAgo = new Date(Date.now() - 864e5).toISOString();
  const users = await one('SELECT COUNT(*) AS c FROM users');
  const newUsers = await one('SELECT COUNT(*) AS c FROM users WHERE created_at > ?', [weekAgo]);
  const activeUsers = await one('SELECT COUNT(*) AS c FROM users WHERE last_seen > ?', [dayAgo]);
  const online = await one('SELECT COUNT(*) AS c FROM users WHERE bot_status = ?', ['online']);
  const paired = await one('SELECT COUNT(*) AS c FROM users WHERE paired_bot IS NOT NULL');
  const ann = await one('SELECT COUNT(*) AS c FROM announcements');
  const chats = await one('SELECT COUNT(*) AS c FROM chat_messages');
  const gifts = await one('SELECT COUNT(*) AS c FROM gift_events');
  const slots = await one('SELECT COUNT(*) AS c FROM slots');
  const rules = await one('SELECT COUNT(*) AS c FROM autoreply');
  return ok(res, {
    stats: {
      users: Number(users.c || 0), newUsers: Number(newUsers.c || 0), activeUsers: Number(activeUsers.c || 0),
      onlineBots: Number(online.c || 0), pairedBots: Number(paired.c || 0), announcements: Number(ann.c || 0),
      chats: Number(chats.c || 0), gifts: Number(gifts.c || 0), slots: Number(slots.c || 0), autoreply: Number(rules.c || 0),
    },
  });
}));

app.put('/api/admin/users/:id', needAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const u = await one('SELECT * FROM users WHERE id = ?', [id]);
  if (!u) return bad(res, 404, 'User not found.');
  const username = str(req.body.username, 40) || u.username;
  const role = req.body.role === 'admin' || req.body.role === 'user' ? req.body.role : u.role;
  const coins = req.body.coins !== undefined ? Math.max(0, Number(req.body.coins) || 0) : u.coins;
  const banned = req.body.banned !== undefined ? (bool(req.body.banned) ? 1 : 0) : u.banned;
  await run('UPDATE users SET username = ?, role = ?, coins = ?, banned = ? WHERE id = ?', [username, role, coins, banned, id]);
  return ok(res, { user: publicUser(await one('SELECT * FROM users WHERE id = ?', [id])) });
}));

app.delete('/api/admin/users/:id', needAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) return bad(res, 400, 'You cannot delete your own admin account.');
  await run('DELETE FROM users WHERE id = ?', [id]);
  return ok(res, {});
}));

app.get('/api/admin/slots', needAdmin, wrap(async (_req, res) => ok(res, { slots: await q('SELECT * FROM slots ORDER BY id ASC') })));
app.post('/api/admin/slots', needAdmin, wrap(async (req, res) => {
  const name = str(req.body.name, 60);
  if (!name) return bad(res, 400, 'Slot name is required.');
  const r = await run('INSERT INTO slots (name, region, capacity, used, active, created_at) VALUES (?,?,?,?,?,?)', [
    name, str(req.body.region, 30) || 'global', Math.max(1, Number(req.body.capacity) || 10), Math.max(0, Number(req.body.used) || 0), bool(req.body.active) || req.body.active === undefined ? 1 : 0, nowIso(),
  ]);
  return ok(res, { slot: await one('SELECT * FROM slots WHERE id = ?', [r.lastId]) });
}));
app.put('/api/admin/slots/:id', needAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const s = await one('SELECT * FROM slots WHERE id = ?', [id]);
  if (!s) return bad(res, 404, 'Slot not found.');
  await run('UPDATE slots SET name = ?, region = ?, capacity = ?, used = ?, active = ? WHERE id = ?', [
    str(req.body.name, 60) || s.name, str(req.body.region, 30) || s.region,
    req.body.capacity !== undefined ? Math.max(1, Number(req.body.capacity) || 1) : s.capacity,
    req.body.used !== undefined ? Math.max(0, Number(req.body.used) || 0) : s.used,
    req.body.active !== undefined ? (bool(req.body.active) ? 1 : 0) : s.active, id,
  ]);
  return ok(res, { slot: await one('SELECT * FROM slots WHERE id = ?', [id]) });
}));
app.delete('/api/admin/slots/:id', needAdmin, wrap(async (req, res) => {
  await run('DELETE FROM slots WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

app.get('/api/admin/gifts', needAdmin, wrap(async (_req, res) => ok(res, {
  gifts: await q('SELECT * FROM gifts ORDER BY price ASC'),
  events: await q('SELECT * FROM gift_events ORDER BY id DESC LIMIT 50'),
})));
app.post('/api/admin/gifts', needAdmin, wrap(async (req, res) => {
  const name = str(req.body.name, 40);
  if (!name) return bad(res, 400, 'Gift name is required.');
  const r = await run('INSERT INTO gifts (name, emoji, price, active, created_at) VALUES (?,?,?,?,?)', [
    name, str(req.body.emoji, 8) || '🎁', Math.max(0, Number(req.body.price) || 10), req.body.active === undefined || bool(req.body.active) ? 1 : 0, nowIso(),
  ]);
  return ok(res, { gift: await one('SELECT * FROM gifts WHERE id = ?', [r.lastId]) });
}));
app.put('/api/admin/gifts/:id', needAdmin, wrap(async (req, res) => {
  const id = Number(req.params.id);
  const g = await one('SELECT * FROM gifts WHERE id = ?', [id]);
  if (!g) return bad(res, 404, 'Gift not found.');
  await run('UPDATE gifts SET name = ?, emoji = ?, price = ?, active = ? WHERE id = ?', [
    str(req.body.name, 40) || g.name, str(req.body.emoji, 8) || g.emoji,
    req.body.price !== undefined ? Math.max(0, Number(req.body.price) || 0) : g.price,
    req.body.active !== undefined ? (bool(req.body.active) ? 1 : 0) : g.active, id,
  ]);
  return ok(res, { gift: await one('SELECT * FROM gifts WHERE id = ?', [id]) });
}));
app.delete('/api/admin/gifts/:id', needAdmin, wrap(async (req, res) => {
  await run('DELETE FROM gifts WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

app.get('/api/admin/chat', needAdmin, wrap(async (_req, res) => ok(res, { messages: await q('SELECT * FROM chat_messages ORDER BY id DESC LIMIT 200') })));
app.delete('/api/admin/chat/:id', needAdmin, wrap(async (req, res) => {
  await run('DELETE FROM chat_messages WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

app.get('/api/admin/settings', needAdmin, wrap(async (_req, res) => ok(res, { settings: await getSettings() })));
app.put('/api/admin/settings', needAdmin, wrap(async (req, res) => {
  const allowed = Object.keys(DEFAULT_SETTINGS);
  const body = req.body || {};
  for (const k of allowed) {
    if (body[k] === undefined) continue;
    const v = typeof body[k] === 'boolean' ? String(body[k]) : str(body[k], 200);
    const exists = await one('SELECT key FROM settings WHERE key = ?', [k]);
    if (exists) await run('UPDATE settings SET value = ? WHERE key = ?', [v, k]);
    else await run('INSERT INTO settings (key, value) VALUES (?,?)', [k, v]);
  }
  return ok(res, { settings: await getSettings() });
}));

app.get('/api/admin/feedback', needAdmin, wrap(async (_req, res) => ok(res, { feedback: await q('SELECT * FROM feedback ORDER BY id DESC LIMIT 100') })));
app.delete('/api/admin/feedback/:id', needAdmin, wrap(async (req, res) => {
  await run('DELETE FROM feedback WHERE id = ?', [Number(req.params.id)]);
  return ok(res, {});
}));

app.get('/api/admin/pairs', needAdmin, wrap(async (_req, res) => ok(res, { pairs: await q('SELECT * FROM pairs ORDER BY created_at DESC LIMIT 100') })));

/* -------------------------------------------------------- 404 + errors */
app.use('/api', (req, res) => res.status(404).json({ success: false, error: 'API route not found: ' + req.method + ' ' + req.originalUrl }));

app.use((err, _req, res, _next) => {
  console.error('[api error]', err && err.message ? err.message : err);
  if (res.headersSent) return;
  res.status(500).json({ success: false, error: (err && err.message) || 'Server error' });
});

/* ------------------------------------------------- static + SPA fallback */
app.use(
  express.static(PUBLIC_DIR, {
    index: 'index.html',
    etag: true,
    setHeaders(res, filePath) {
      if (/sw\.js$/.test(filePath)) res.setHeader('Cache-Control', 'no-cache');
      if (/manifest\.json$/.test(filePath)) res.setHeader('Cache-Control', 'no-cache');
    },
  }),
);

app.get('/', (_req, res) => res.sendFile(INDEX_FILE));

// every other GET (pretty URLs like /bot, /dashboard, /admin) -> the SPA
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(INDEX_FILE);
});

if (require.main === module) {
  ready()
    .then(() => {
      app.listen(PORT, '0.0.0.0', () => {
        console.log('E TECH OFC web app running on http://localhost:' + PORT);
        console.log('storage:', TURSO_URL ? 'Turso (' + TURSO_URL.replace(/\/\/.*@/, '//***@') + ')' : 'local file (/tmp/etech-ofc/etech.db)');
      });
    })
    .catch((e) => {
      console.error('Failed to start:', e);
      process.exit(1);
    });
}

module.exports = app;
module.exports.ready = ready;
module.exports.app = app;
