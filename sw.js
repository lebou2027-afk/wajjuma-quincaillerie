const CACHE = 'wajjuma-v1';
const FILES = [
  '/wajjuma-quincaillerie/',
  '/wajjuma-quincaillerie/index.html',
  '/wajjuma-quincaillerie/manifest.json',
  '/wajjuma-quincaillerie/icon-192.png',
  '/wajjuma-quincaillerie/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
