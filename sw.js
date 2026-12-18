// Grelle: lets the app open even with no signal. Data itself syncs with Google Sheets.
const CACHE = 'grelle-v26.12.18-1315';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './fonts/bricolage.woff2', './fonts/figtree-400.woff2', './fonts/figtree-500.woff2', './fonts/figtree-600.woff2', './fonts/figtree-700.woff2', './fonts/figtree-800.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // never touch Google Sheets calls
  // Fonts never change: serve the saved copy
  if (u.pathname.indexOf('/fonts/') >= 0) { e.respondWith(caches.match(e.request).then(m => m || fetch(e.request))); return; }
  // Everything else: newest from the network, but if the signal is weak (no answer in 3 s) open the saved copy
  const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match(e.request).then(m => m || caches.match('./index.html'));
    const t = setTimeout(() => fallback().then(m => { if (m && !done) { done = true; resolve(m); } }), 3000);
    net.then(r => { if (!done) { done = true; clearTimeout(t); resolve(r); } })
       .catch(() => fallback().then(m => { if (!done) { done = true; clearTimeout(t); resolve(m || Response.error()); } }));
  }));
});
