'use strict';

// Add as many separately deployed bot server URLs as you need.
// Keep URLs here (server-side only); do not put this file in /public.
// Example: ['https://bot-one.example.com', 'https://bot-two.example.com']
const botServerUrls = [
  'https://kingmd-v4-2-production.up.railway.app',
  'https://kingmd-v4-production-1e87d594.up.railway.app',
  // Add more separately deployed bot servers below:
  // 'https://your-third-bot-server.up.railway.app',
];

// Optional environment override: BOT_SERVER_URLS="https://one,https://two"
const envUrls = String(process.env.BOT_SERVER_URLS || process.env.BOT_SERVER_URL || '')
  .split(',').map((url) => url.trim()).filter(Boolean);
const configuredUrls = envUrls.length ? envUrls : botServerUrls;
const uniqueUrls = [...new Set(configuredUrls.map((url) => String(url).trim().replace(/\/+$/, '')).filter(Boolean))];

module.exports = {
  botServerUrls: uniqueUrls,
  // Backward-compatible single URL property for any existing code using it.
  botServerUrl: uniqueUrls[0] || '',
  pairBridgeKey: process.env.PAIR_BRIDGE_KEY || 'xuAR_z5HdEeQWdwgItBQMa8FNMVNMpHJ_S0OUZeG2rnhO5ckpsuxf3pdCyo51G5t',
  requestTimeoutMs: Number(process.env.PAIR_REQUEST_TIMEOUT_MS || 35000),
};
