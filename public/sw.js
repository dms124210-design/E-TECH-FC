// Network-only service worker. The previous fetch handler called
// respondWith(fetch(...).catch(() => caches.match(...))) but nothing
// was ever cached, so a transient network failure on refresh turned
// into a hard error / blank content instead of the browser's normal
// retry+cache behaviour. This worker now never intercepts requests;
// it only activates immediately and clears any stale caches.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
