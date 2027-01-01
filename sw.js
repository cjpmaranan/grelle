// Grelle: lets the app open even with no signal. Data itself syncs with Google Sheets.
const CACHE = 'grelle-v27.01.01-0900';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './badge-96.png', './apple-touch-icon.png',
  './fonts/bricolage.woff2', './fonts/figtree-400.woff2', './fonts/figtree-500.woff2', './fonts/figtree-600.woff2', './fonts/figtree-700.woff2', './fonts/figtree-800.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('grelle-') === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // never touch Google Sheets calls
  // Fonts never change: serve the saved copy
  if (u.pathname.indexOf('/fonts/') >= 0) { e.respondWith(caches.match(e.request).then(m => m || fetch(e.request))); return; }
  // Everything else: newest from the network, but if the signal is weak (no answer in 1.2 s) open the saved copy
  const net = fetch(e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match(e.request).then(m => m || caches.match('./index.html'));
    const t = setTimeout(() => fallback().then(m => { if (m && !done) { done = true; resolve(m); } }), 1200);
    net.then(r => { if (!done) { done = true; clearTimeout(t); resolve(r); } })
       .catch(() => fallback().then(m => { if (!done) { done = true; clearTimeout(t); resolve(m || Response.error()); } }));
  }));
});

// Phone notifications: shown even when Grelle is closed
const tell = msg => self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { ws.forEach(w => { if (w.url.indexOf(self.registration.scope) === 0) w.postMessage(msg); }); });
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'Grelle', { body: d.body || 'You have something coming up.', tag: d.tag || 'grelle', renotify: true, icon: './icon-192.png', badge: './badge-96.png', data: { go: d.go || 'today' } })
    .then(() => tell({ type: 'push-arrived', tag: d.tag })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const go = (e.notification.data || {}).go || 'today';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.filter(x => x.url.indexOf(self.registration.scope) === 0)[0];
    if (w) { w.postMessage({ type: 'push-open', go: go }); return w.focus(); }
    return self.clients.openWindow(self.registration.scope + '#go=' + go);
  }));
});
