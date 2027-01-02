'use strict';

const config = require('./config');
let nextServerIndex = 0;

function serverUrls() {
  const urls = Array.isArray(config.botServerUrls) && config.botServerUrls.length
    ? config.botServerUrls
    : (config.botServerUrl ? [config.botServerUrl] : []);
  const clean = [...new Set(urls.map((v) => String(v || '').trim().replace(/\/+$/, '')).filter(Boolean))];
  if (!clean.length || clean.some((url) => /YOUR-BOT-SERVER/i.test(url))) {
    const error = new Error('Add at least one real bot server URL in config.js.');
    error.status = 503;
    throw error;
  }
  return clean;
}

async function request(path, options, preferredServer) {
  const urls = serverUrls();
  const preferred = String(preferredServer || '').replace(/\/+$/, '');
  if (preferred && urls.includes(preferred)) {
    const index = urls.indexOf(preferred);
    urls.splice(index, 1);
    urls.unshift(preferred);
  }
  // Rotate the first-choice server for each new request, then fail over to
  // the remaining servers if a server is unreachable or returns a 5xx error.
  const start = nextServerIndex % urls.length;
  nextServerIndex = (nextServerIndex + 1) % urls.length;
  let lastError;

  for (let offset = 0; offset < urls.length; offset += 1) {
    const base = urls[(start + offset) % urls.length];
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Math.max(5000, Number(config.requestTimeoutMs) || 35000));
    try {
      const response = await fetch(base + path, {
        method: options && options.method || 'GET',
        headers: Object.assign({ Accept: 'application/json', 'x-pair-bridge-key': config.pairBridgeKey }, options && options.headers || {}),
        body: options && options.body ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success !== false) return Object.assign({ server: base }, data);

      const error = new Error(data.error || `Bot server request failed (${response.status}).`);
      error.status = response.status;
      lastError = error;
      // Retry another configured server when this server is busy/rate-limited.
      // Invalid input/authentication errors should be returned immediately.
      if (response.status < 500 && ![408, 425, 429].includes(response.status)) throw error;
    } catch (error) {
      if (error.status && error.status < 500) throw error;
      lastError = error.name === 'AbortError'
        ? Object.assign(new Error(`Bot server timed out: ${base}`), { status: 504 })
        : error;
    } finally {
      clearTimeout(timer);
    }
  }

  const unavailable = new Error(lastError && lastError.message
    ? `All configured bot servers failed. Last error: ${lastError.message}`
    : 'All configured bot servers are unavailable. Check their URLs and deployments in config.js.');
  unavailable.status = lastError && lastError.status || 503;
  throw unavailable;
}

module.exports = {
  createPair: (number) => request('/api/pair', { method: 'POST', body: { number } }),
  createQr: (deviceId) => request('/api/qr?deviceId=' + encodeURIComponent(deviceId)),
  pairStatus: (number, serverUrl) => request('/api/status?numbers=' + encodeURIComponent(number), null, serverUrl),
  qrStatus: (deviceId, serverUrl) => request('/api/qr-status?deviceId=' + encodeURIComponent(deviceId), null, serverUrl),
  health: () => request('/api/health'),
};
