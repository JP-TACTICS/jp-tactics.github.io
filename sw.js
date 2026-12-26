/* JP-TACTICS service worker — caches only the app shell. It never touches localStorage / IndexedDB (your data). */
const VERSION = 'c7d85c580f';
const CACHE = 'jp-tactics-' + VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('jp-tactics-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;                       // CDN (pdf.js / OCR) goes straight to network
  if (req.mode === 'navigate') {                                   // open app: try fresh copy for 3s, else cached copy (works offline)
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 3000);
        const res = await fetch(req, { signal: ctl.signal }); clearTimeout(t);
        if (res && res.ok) { cache.put('./index.html', res.clone()); return res; }
      } catch (_) {}
      return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
    })());
    return;
  }
  e.respondWith((async () => {                                     // icons / manifest: cache first
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { const res = await fetch(req); if (res && res.ok) cache.put(req, res.clone()); return res; } catch (_) { return Response.error(); }
  })());
});
