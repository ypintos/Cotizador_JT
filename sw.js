const CACHE = 'cotizador-jt-v1';
const ASSETS = [
  '/Cotizador_JT/',
  '/Cotizador_JT/index.html',
  '/Cotizador_JT/manifest.json',
  '/Cotizador_JT/icons/icon-192.png',
  '/Cotizador_JT/icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
