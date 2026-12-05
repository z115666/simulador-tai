const CACHE = 'tai-sim-v2026-12-05-pro';
const ASSETS = [
  './',
  './index.html',
  './temario.html',
  './manifest.json',
  './icon.svg',
  './examenes_json/catalogo_oficiales.js',
  './temario/data_blq1.js',
  './temario/data_blq2.js',
  './temario/data_blq3.js',
  './temario/data_blq4.js',
  './bank.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
