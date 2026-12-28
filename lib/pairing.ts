import crypto from 'node:crypto';
import { db, mutate } from './store';

/**
 * WhatsApp pairing.
 *
 * Two modes:
 *   - "baileys": real WhatsApp multi-device pairing through @whiskeysockets/baileys.
 *     Install it with `npm i @whiskeysockets/baileys`; the package is optional so the
 *     app still boots without it.
 *   - "demo":    no WhatsApp connection. A pairing code / QR payload is generated and
 *     the session goes to "waiting"; it is only marked connected when the tester calls
 *     `confirmPairSession()` from the admin tool. Useful to exercise the UI offline.
 *
 * `PAIRING_MODE` env overrides the choice.
 */
const sessions = new Map<string, any>();

export function pairingMode(): 'baileys' | 'demo' {
  const m = (process.env.PAIRING_MODE || '').toLowerCase();
  if (m === 'demo') return 'demo';
  return 'baileys';
}

async function loadBaileys(): Promise<any | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const mod: any = await import(/* webpackIgnore: true */ '@whiskeysockets/baileys' as string);
    return mod?.default ?? mod;
  } catch {
    return null;
  }
}

export function normalizeNumber(n: any): string {
  return String(n ?? '').replace(/\D/g, '');
}

function makePairCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = () => alphabet[Math.floor(Math.random() * alphabet.length)];
  const part = () => pick() + pick() + pick() + pick();
  return `${part()}-${part()}`;
}

const PAIR_TTL = 5 * 60 * 1000; // pairing codes live 5 minutes

type PairRecord = {
  sessionId: string;
  number: string;
  code: string;
  status: 'connecting' | 'waiting' | 'connected' | 'expired' | 'error';
  qr: string | null;
  mode: string;
  createdAt: number;
  expiresAt: number;
  error?: string;
  sock?: any;
};

function publicPair(p: PairRecord) {
  return {
    sessionId: p.sessionId,
    code: p.code,
    status: p.status,
    qr: p.qr,
    mode: p.mode,
    expiresAt: p.expiresAt,
  };
}

/** Generate a pairing code (8 characters, XXXX-XXXX) for a phone number. */
export async function requestPairingCode(number: string) {
  const num = normalizeNumber(number);
  if (!/^\d{7,15}$/.test(num)) {
    return { success: false, error: 'Enter your number with the country code, e.g. 254726476468' };
  }
  const mode = pairingMode();
  const sessionId = crypto.randomBytes(12).toString('hex');
  const rec: PairRecord = {
    sessionId,
    number: num,
    code: makePairCode(),
    status: 'waiting',
    qr: null,
    mode,
    createdAt: Date.now(),
    expiresAt: Date.now() + PAIR_TTL,
  };

  if (mode === 'baileys') {
    const B = await loadBaileys();
    if (B) {
      try {
        const { state, saveCreds } = await B.useMultiFileAuthState(
          (process.env.DATA_DIR || './data') + '/baileys/' + num,
        );
        const sock = B.default
          ? B.default({ auth: state, printQRInTerminal: false, browser: ['E TECH OFC', 'Chrome', '1.0'] })
          : B.makeWASocket({ auth: state, printQRInTerminal: false, browser: ['E TECH OFC', 'Chrome', '1.0'] });
        sock.ev.on('creds.update', saveCreds);
        if (!state.creds.registered) {
          const code = await sock.requestPairingCode(num);
          rec.code = String(code);
        }
        sock.ev.on('connection.update', (u: any) => {
          if (u.connection === 'open') rec.status = 'connected';
          if (u.connection === 'close') rec.status = rec.status === 'connected' ? 'connected' : 'error';
          if (u.qr) rec.qr = u.qr;
        });
        rec.sock = sock;
      } catch (e: any) {
        rec.error = String(e?.message || e);
        rec.status = 'error';
      }
    } else {
      rec.mode = 'demo';
    }
  }

  mutate((d) => {
    d.pairs[sessionId] = publicPair(rec);
  });
  sessions.set(sessionId, rec);
  return { success: true, code: rec.code, sessionId, mode: rec.mode };
}

/** Start a QR-code session. */
export async function startQrSession() {
  const sessionId = crypto.randomBytes(12).toString('hex');
  const rec: PairRecord = {
    sessionId,
    number: '',
    code: '',
    status: 'connecting',
    qr: null,
    mode: pairingMode(),
    createdAt: Date.now(),
    expiresAt: Date.now() + PAIR_TTL,
  };
  const B = pairingMode() === 'baileys' ? await loadBaileys() : null;
  if (B) {
    try {
      const { state, saveCreds } = await B.useMultiFileAuthState(
        (process.env.DATA_DIR || './data') + '/baileys/qr-' + sessionId,
      );
      const sock = (B.default || B.makeWASocket)({ auth: state, printQRInTerminal: false });
      sock.ev.on('creds.update', saveCreds);
      sock.ev.on('connection.update', (u: any) => {
        if (u.qr) {
          rec.qr = u.qr;
          rec.status = 'waiting';
        }
        if (u.connection === 'open') rec.status = 'connected';
        if (u.connection === 'close' && rec.status !== 'connected') rec.status = 'error';
      });
      rec.sock = sock;
    } catch (e: any) {
      rec.status = 'error';
      rec.error = String(e?.message || e);
    }
  } else {
    // Demo: emit a stable pseudo-QR payload so the UI has something to render
    rec.qr = '2@' + Buffer.from('ETECH:' + sessionId).toString('base64') + ',3@demo';
    rec.status = 'waiting';
    rec.mode = 'demo';
  }
  sessions.set(sessionId, rec);
  mutate((d) => {
    d.pairs[sessionId] = publicPair(rec);
  });
  return { success: true, sessionId, qr: rec.qr, mode: rec.mode };
}

/** Poll a pairing/QR session. */
export async function getPairStatus(sessionId: string) {
  const rec: PairRecord | undefined = sessions.get(sessionId) || db().pairs[sessionId];
  if (!rec) return { success: false, error: 'Pairing session not found', expired: true };
  if (rec.status !== 'connected' && Date.now() > rec.expiresAt) {
    rec.status = 'expired';
  }
  return {
    success: true,
    status: rec.status,
    qr: rec.qr || null,
    expired: rec.status === 'expired',
    error: rec.error,
  };
}

/** Test hook (demo mode only): mark a session connected. */
export async function confirmPairSession(sessionId: string) {
  const rec = sessions.get(sessionId) as PairRecord | undefined;
  if (!rec) return { success: false, error: 'Pairing session not found' };
  if (rec.mode !== 'demo') return { success: false, error: 'Only demo sessions can be confirmed manually' };
  rec.status = 'connected';
  mutate((d) => {
    if (d.pairs[sessionId]) d.pairs[sessionId].status = 'connected';
  });
  return { success: true };
}

export async function closePairSession(sessionId: string) {
  const rec = sessions.get(sessionId) as PairRecord | undefined;
  try {
    if (rec?.sock?.end) await rec.sock.end();
  } catch {
    /* ignore */
  }
  sessions.delete(sessionId);
  mutate((d) => {
    delete d.pairs[sessionId];
  });
  return { success: true };
}
