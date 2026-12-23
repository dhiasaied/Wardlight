// Filled in by vite.config.js during the build.
const NAME = 'wardlight-__VERSION__';
const FILES = ['__FILES__'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('wardlight-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Pages: the newest version when online, the saved one when not.
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('/', { ignoreVary: true }))); return; }
  e.respondWith(caches.match(e.request, { ignoreVary: true, ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
