// Keeps the app usable with no connection. Essays are saved by the app itself, in the cache named "essays".
const SHELL = 'shell-2bd7280744'; const FILES = ["./","index.html","app.js","app.css","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('shell-') && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json')) return;
  e.respondWith((async () => { const hit = await caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }); return hit || fetch(e.request); })());
});
