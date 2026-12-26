// Service Worker — App-Shell cache-first für vollständige Offline-Nutzung.
const CACHE = 'tourenzeit-v10';
const ASSETS = [
  '.', 'index.html', 'css/styles.css',
  'js/engine.mjs', 'js/ui.mjs', 'js/gpx.mjs', 'js/storage.mjs', 'js/sw-register.mjs',
  'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      // Alles oder nichts: Fehlt eine Datei (Funkloch), bleibt die alte Version samt
      // Cache aktiv. Am HTTP-Cache vorbei, damit keine alten und neuen Dateien gemischt werden.
      .then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) =>
      cached ||
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => cached)
    )
  );
});
