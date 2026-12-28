import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db, mutate, newId } from './store';

export const COOKIE = 'etech_session';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function hashPassword(pw: string): string {
  const salt = process.env.AUTH_SECRET || 'etech-ofc-salt';
  return crypto.scryptSync(String(pw), salt, 32).toString('hex');
}

export function verifyPassword(pw: string, hash: string): boolean {
  const a = Buffer.from(hashPassword(pw), 'hex');
  const b = Buffer.from(String(hash || ''), 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function normalizeNumber(n: any): string {
  return String(n ?? '').replace(/\D/g, '');
}

/** Look up the logged-in user from the session cookie. Returns null if signed out. */
export async function currentUser(): Promise<any | null> {
  let sid: string | undefined;
  try {
    const jar = await cookies();
    sid = jar.get(COOKIE)?.value;
  } catch {
    return null;
  }
  if (!sid) return null;
  const d = db();
  const s = d.sessions[sid];
  if (!s) return null;
  if (s.expiresAt && Date.now() > s.expiresAt) {
    mutate((x) => {
      delete x.sessions[sid as string];
    });
    return null;
  }
  const u = d.users[s.userId];
  return u ? { ...u, sessionId: sid } : null;
}

export async function requireUser(): Promise<any> {
  const u = await currentUser();
  if (!u) throw new Error('Not signed in');
  return u;
}

/** Create a session and set the cookie (works in Server Actions & Route Handlers). */
export async function startSession(userId: string): Promise<string> {
  const sid = newId(24);
  mutate((d) => {
    d.sessions[sid] = { userId, createdAt: Date.now(), expiresAt: Date.now() + MAX_AGE * 1000 };
  });
  const jar = await cookies();
  jar.set(COOKIE, sid, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  });
  return sid;
}

export async function endSession(): Promise<void> {
  let sid: string | undefined;
  try {
    const jar = await cookies();
    sid = jar.get(COOKIE)?.value;
    jar.set(COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  } catch {
    /* ignore */
  }
  if (sid) {
    mutate((d) => {
      delete d.sessions[sid as string];
    });
  }
}

export function publicUser(u: any) {
  if (!u) return null;
  return {
    id: u.id,
    number: u.number,
    name: u.name,
    coins: u.coins || 0,
    botNumber: u.botNumber || u.number,
    isAdmin: !!u.isAdmin,
  };
}

/** Create (or return) a user + bot record by number. Used on signup and seeding. */
export function createUser(number: string, password: string, name?: string): any {
  const num = normalizeNumber(number);
  const id = 'u_' + num;
  return mutate((d) => {
    if (d.users[id]) return d.users[id];
    const user = {
      id,
      number: num,
      name: name || 'User ' + num.slice(-4),
      passwordHash: hashPassword(password),
      coins: 0,
      botNumber: num,
      isAdmin: false,
      createdAt: Date.now(),
    };
    d.users[id] = user;
    d.bots[num] = {
      number: num,
      name: user.name,
      status: 'active',
      settings: {},
      ownerId: id,
      createdAt: Date.now(),
    };
    d.counters.botsTotal = (d.counters.botsTotal || 0) + 1;
    d.counters.botsActive = (d.counters.botsActive || 0) + 1;
    return user;
  });
}

/** Seed the admin account from env on first boot (idempotent). */
export function seedAdmin(): void {
  const num = normalizeNumber(process.env.ADMIN_NUMBER || '254726476468');
  const pw = process.env.ADMIN_PASSWORD || 'change-me';
  const d = db();
  const id = 'u_' + num;
  if (d.users[id]) return;
  const user = createUser(num, pw, 'E TECH Admin');
  mutate((x) => {
    x.users[id].isAdmin = true;
    x.users[id].coins = x.users[id].coins || 0;
  });
}
