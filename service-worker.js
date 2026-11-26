// Netzwerk zuerst, Cache nur als Offline-Reserve: Änderungen im Repo kommen so
// beim nächsten Öffnen mit Internet automatisch auf dem Handy an.
const CACHE = 'nightly-reset-v2';
const ASSETS = ['./', './manifest.webmanifest', './img/header.webp', './img/poster.webp', './img/icon-192.png', './img/icon-512.png', './img/icon-180.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await cache.match('./'));
      if (hit) return hit;
      throw err;
    }
  })());
});
