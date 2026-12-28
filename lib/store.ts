import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Tiny JSON-file database.
 *
 * Every collection used by the app lives in one object stored in
 * <DATA_DIR>/db.json.  Uploads go to <DATA_DIR>/uploads.
 *
 * On a read-only host (Vercel) DATA_DIR defaults to /tmp/etech-data; point
 * DATA_DIR at a mounted volume (Render disk, Koyeb volume, Fly volume) to keep
 * the data across restarts.
 */
export function dataDir(): string {
  if (process.env.DATA_DIR) return path.resolve(process.env.DATA_DIR);
  if (process.env.VERCEL) return '/tmp/etech-data';
  return path.join(process.cwd(), 'data');
}

export function dbFile(): string {
  return path.join(dataDir(), 'db.json');
}

export function uploadsDir(): string {
  const d = path.join(dataDir(), 'uploads');
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
  return d;
}

const EMPTY: any = {
  users: {},        // id -> User { id, number, name, passwordHash, coins, botNumber, isAdmin, createdAt }
  bots: {},         // botNumber -> Bot { number, name, status, settings, createdAt, ownerId }
  sessions: {},     // session id -> { userId, createdAt, expiresAt }
  pairs: {},        // pairing session id -> { number, code, status, qr, createdAt, expiresAt, rewarded, mode }
  feedback: [],     // Feedback[]
  ads: [],          // Ad[]
  autoreply: { text: {}, image: {}, sticker: {}, voice: {}, scope: {} },
  callset: { video: { set: false }, voice: { set: false } },
  thumbs: {},       // key -> relative upload path
  sreact: {},       // botNumber -> SReactSettings
  autoreact: {},    // botNumber -> AutoReactChannel
  blocks: {},       // userKey -> [{ link, at }]
  unbans: [],       // [{ channel, number, status, at }]
  ledgers: {},      // userId -> Tx[]
  kv: {},           // generic key/value (cooldowns, counters, ...)
  counters: { botsTotal: 0, botsActive: 0 },
};

let cache: any = null;

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

export function db(): any {
  if (cache) return cache;
  try {
    const raw = fs.readFileSync(dbFile(), 'utf8');
    cache = JSON.parse(raw || '{}');
  } catch {
    cache = clone(EMPTY);
  }
  for (const k of Object.keys(EMPTY)) {
    if (cache[k] === undefined) cache[k] = clone(EMPTY[k]);
  }
  return cache;
}

export function resetCache() {
  cache = null;
}

export function save(): void {
  const dir = dataDir();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dbFile(), JSON.stringify(db(), null, 2));
}

/** Read-modify-write helper: `mutate(d => { ...; return x })`. */
export function mutate<T>(fn: (d: any) => T): T {
  const d = db();
  const out = fn(d);
  save();
  return out;
}

export function kvGet<T = any>(key: string, fallback: T | null = null): T | null {
  const v = db().kv[key];
  return v === undefined ? fallback : (v as T);
}

export function kvSet(key: string, value: any): void {
  mutate((d) => {
    d.kv[key] = value;
  });
}

export function newId(bytes = 16): string {
  return crypto.randomBytes(bytes).toString('hex');
}
