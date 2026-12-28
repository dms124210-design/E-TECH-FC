const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = path.join(__dirname, 'public');
// VERCEL FIX: /var/task is read-only, only /tmp is writable
const BASE = process.env.VERCEL ? '/tmp' : __dirname;
const DATA = path.join(BASE, 'data');
const UP = path.join(BASE, 'uploads');
const STORE = path.join(DATA, 'store.json');
try { fs.mkdirSync(DATA, { recursive: true }); } catch (e) {}
try { fs.mkdirSync(UP, { recursive: true }); } catch (e) {}

let store = { autoreply: { text: {}, image: {}, sticker: {}, voice: {}, scope: {} }, callset: { video: { set: false }, voice: { set: false } }, thumbs: {} };
try {
  const raw = JSON.parse(fs.readFileSync(STORE, 'utf8') || '{}');
  if (raw && typeof raw === 'object') store = Object.assign(store, raw);
  if (!store.autoreply) store.autoreply = { text: {}, image: {}, sticker: {}, voice: {}, scope: {} };
  for (const k of ['text', 'image', 'sticker', 'voice', 'scope']) if (!store.autoreply[k]) store.autoreply[k] = {};
  if (!store.callset) store.callset = { video: { set: false }, voice: { set: false } };
  if (!store.thumbs) store.thumbs = {};
} catch (e) {}
function saveStore() { try { fs.mkdirSync(DATA, { recursive: true }); fs.writeFileSync(STORE, JSON.stringify(store)); } catch (e) {} }

const MIME = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.map': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.opus': 'audio/ogg', '.m4a': 'audio/mp4', '.wav': 'audio/wav',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8'
};

function isFile(f) { try { return fs.statSync(f).isFile(); } catch (e) { return false; } }
function extOf(name, def) { const m = /\.[A-Za-z0-9]{1,6}$/.exec(String(name || '')); return m ? m[0].toLowerCase() : def; }
function inside(base, p) { const r = path.resolve(base, p); return r === base || r.indexOf(base + path.sep) === 0 ? r : null; }

function json(res, code, obj) {
  const b = Buffer.from(JSON.stringify(obj));
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': b.length, 'Cache-Control': 'no-store' });
  res.end(b);
}
function sendFile(res, file) {
  const ext = path.extname(file).toLowerCase();
  const st = fs.statSync(file);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
}
function readBody(req, limit) {
  return new Promise(function (ok, no) {
    const chunks = []; let len = 0;
    req.on('data', function (c) { len += c.length; if (len > limit) { no(new Error('too large')); req.destroy(); return; } chunks.push(c); });
    req.on('end', function () { ok(Buffer.concat(chunks)); });
    req.on('error', no);
  });
}
function parseMultipart(buf, ct) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(ct || '');
  if (!m) return null;
  const boundary = Buffer.from('--' + (m[1] || m[2]).trim());
  const out = { fields: {}, files: {} };
  let pos = buf.indexOf(boundary);
  while (pos !== -1) {
    let start = pos + boundary.length;
    if (buf.slice(start, start + 2).toString() === '--') break;
    if (buf[start] === 13 && buf[start + 1] === 10) start += 2;
    const next = buf.indexOf(boundary, start);
    let part = buf.slice(start, next === -1 ? buf.length : next);
    if (part.length >= 2 && part[part.length - 2] === 13 && part[part.length - 1] === 10) part = part.slice(0, part.length - 2);
    const hEnd = part.indexOf(Buffer.from('\r\n\r\n'));
    if (hEnd !== -1) {
      const head = part.slice(0, hEnd).toString();
      const body = part.slice(hEnd + 4);
      const nm = /name="([^"]*)"/.exec(head), fn = /filename="([^"]*)"/.exec(head), mt = /Content-Type:\s*([^\r\n]+)/i.exec(head);
      if (nm) {
        if (fn) out.files[nm[1]] = { filename: fn[1], type: mt ? mt[1].trim() : 'application/octet-stream', data: body };
        else out.fields[nm[1]] = body.toString('utf8');
      }
    }
    pos = next;
  }
  return out;
}

async function handleApi(req, res, pathname, q) {
  const method = req.method || 'GET';
  if (pathname === '/api/auth/session' && method === 'GET') return json(res, 200, {});
  if (pathname === '/api/auth/signin') return json(res, 200, {});

  if (pathname === '/api/autoreply') {
    if (method === 'GET') {
      if (q.current === '1' || q.current === 'true') {
        const k = String(q.keyword || '').toLowerCase(), t = String(q.type || 'image');
        const rec = (store.autoreply[t] || {})[k];
        const f = rec && rec.file ? inside(UP, rec.file) : null;
        if (f && isFile(f)) return sendFile(res, f);
        return json(res, 404, { success: false, error: 'No file stored for this keyword' });
      }
      return json(res, 200, { success: true, data: store.autoreply });
    }
    if (method === 'POST') {
      const raw = await readBody(req, 30 * 1024 * 1024);
      const ct = req.headers['content-type'] || '';
      let f = { fields: {}, files: {} };
      if (/multipart\/form-data/i.test(ct)) f = parseMultipart(raw, ct) || f;
      else if (/json/i.test(ct)) { try { f.fields = JSON.parse(raw.toString() || '{}'); } catch (e) {} }
      const type = String(f.fields.type || 'text');
      if (!store.autoreply[type]) store.autoreply[type] = {};
      let kws = [];
      try { kws = JSON.parse(f.fields.keywords || '[]'); } catch (e) { kws = f.fields.keywords ? [f.fields.keywords] : []; }
      kws = (Array.isArray(kws) ? kws : [kws]).map(function (x) { return String(x).trim().toLowerCase(); }).filter(Boolean);
      const oldKw = String(f.fields.oldKeyword || '').toLowerCase();
      if (f.fields.delete === 'true') {
        kws.concat(oldKw ? [oldKw] : []).forEach(function (k) { delete store.autoreply[type][k]; });
        saveStore();
        return json(res, 200, { success: true });
      }
      if (!kws.length && oldKw) kws = [oldKw];
      const rec = { text: f.fields.text || '', scope: f.fields.scope || 'all', updatedAt: Date.now() };
      const file = f.files.file;
      if (file && file.data && file.data.length) {
        const dir = path.join(UP, 'autoreply'); fs.mkdirSync(dir, { recursive: true });
        const rel = 'autoreply/' + (kws[0] || ('r' + Date.now())).replace(/[^a-z0-9_-]/g, '_') + extOf(file.filename, '.bin');
        fs.writeFileSync(path.join(UP, rel), file.data);
        rec.file = rel;
      }
      kws.forEach(function (k) { store.autoreply[type][k] = rec; });
      if (oldKw && oldKw !== kws[0] && store.autoreply[type][oldKw]) delete store.autoreply[type][oldKw];
      saveStore();
      return json(res, 200, { success: true, data: rec });
    }
  }

  if (pathname === '/api/call-set') {
    if (method === 'GET') return json(res, 200, { success: true, video: store.callset.video, voice: store.callset.voice });
    if (method === 'POST') {
      const raw = await readBody(req, 60 * 1024 * 1024);
      const f = parseMultipart(raw, req.headers['content-type'] || '') || { fields: {}, files: {} };
      const kind = String(f.fields.kind || 'video') === 'voice' ? 'voice' : 'video';
      if (!f.files.file) return json(res, 400, { success: false, error: 'No file uploaded' });
      const dir = path.join(UP, 'callset'); fs.mkdirSync(dir, { recursive: true });
      const rel = 'callset/' + kind + extOf(f.files.file.filename, '.bin');
      fs.writeFileSync(path.join(UP, rel), f.files.file.data);
      const rec = { set: true, bytes: f.files.file.data.length, updatedAt: Date.now(), name: f.files.file.filename || kind, type: f.files.file.type || 'application/octet-stream', origBytes: Number(f.fields.origBytes) || undefined, file: rel };
      store.callset[kind] = rec; saveStore();
      return json(res, 200, Object.assign({ success: true }, rec));
    }
    if (method === 'DELETE') {
      const kind = String(q.kind || '') === 'voice' ? 'voice' : 'video';
      store.callset[kind] = { set: false }; saveStore();
      return json(res, 200, { success: true });
    }
  }

  if (pathname === '/api/bot/upload-thumb' && method === 'POST') {
    const raw = await readBody(req, 10 * 1024 * 1024);
    const f = parseMultipart(raw, req.headers['content-type'] || '') || { fields: {}, files: {} };
    const key = String(f.fields.key || '').replace(/[^A-Za-z0-9_-]/g, '_');
    if (!key || !f.files.file) return json(res, 400, { success: false, error: 'Missing key or file' });
    const dir = path.join(UP, 'thumbs'); fs.mkdirSync(dir, { recursive: true });
    const rel = 'thumbs/' + key + extOf(f.files.file.filename, '.webp');
    fs.writeFileSync(path.join(UP, rel), f.files.file.data);
    store.thumbs[key] = rel; saveStore();
    return json(res, 200, { success: true, url: '/api/bot/thumb?key=' + encodeURIComponent(key) + '&v=' + Date.now() });
  }
  if (pathname === '/api/bot/thumb' && method === 'GET') {
    const rel = store.thumbs[String(q.key || '')];
    const fp = rel ? inside(UP, rel) : null;
    if (fp && isFile(fp)) return sendFile(res, fp);
    return json(res, 404, { success: false, error: 'No thumb stored for this key' });
  }
  return json(res, 404, { success: false, error: 'Endpoint not available in this build', path: pathname });
}

const server = http.createServer(async function (req, res) {
  let pathname;
  try { pathname = decodeURIComponent(url.parse(req.url).pathname || '/'); } catch (e) { pathname = '/'; }
  if (pathname.indexOf('\0') !== -1) { res.writeHead(400, { 'Content-Type': 'text/plain' }); return res.end('Bad request'); }
  const q = url.parse(req.url, true).query || {};
  if (pathname.indexOf('/api/') === 0) {
    try { return await handleApi(req, res, pathname, q); }
    catch (e) { return json(res, 500, { success: false, error: String(e && e.message || e) }); }
  }
  let file = inside(ROOT, path.normalize(pathname).replace(/^(\/|\\)+/, ''));
  if (!file) { res.writeHead(403, { 'Content-Type': 'text/plain' }); return res.end('Forbidden'); }
  if (pathname.slice(-1) === '/') file = path.join(file, 'index.html');
  const hit = [file, file + '.html', path.join(file, 'index.html')].find(isFile);
  if (!hit) {
    const nf = path.join(ROOT, '404.html');
    if (isFile(nf)) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }); return fs.createReadStream(nf).pipe(res); }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('404 Not Found');
  }
  const ext = path.extname(hit).toLowerCase();
  const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' };
  if (pathname.indexOf('/_next/static/') === 0) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  else if (ext === '.html') headers['Cache-Control'] = 'no-cache';
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(hit).pipe(res);
});

if (!process.env.VERCEL) {
  server.listen(PORT, HOST, function () {
    console.log('running -> http://localhost:' + PORT + ' (serving ' + ROOT + ')');
  });
}
module.exports = server;
