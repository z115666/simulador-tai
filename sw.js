/* Service worker de TAI Campus.
   HTML: red primero (siempre la última versión si hay conexión). Resto: caché primero con revalidación.
   Al publicar una versión nueva, cambia VERSION. */
const VERSION = 'tai-campus-2026-12-29f';
const ASSETS = [
  './', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png',
  './assets/app.css', './assets/app.js', './assets/estudio.js', './assets/progreso.js', './assets/theme.js',
  './data/programa.js', './data/verificacion.js', './data/importancia.js', './data/tarjetas.js', './data/bank.js', './examenes_json/catalogo_oficiales.js',
  './temario/data_blq1.js', './temario/data_blq2.js', './temario/data_blq3.js', './temario/data_blq4.js',
  './assets/img/supuestos/TAI_LI_2018_III_modelo_ER.png', './assets/img/supuestos/TAI_LI_2019_III_diagrama_clases.png', './assets/img/supuestos/TAI_LI_2023_III_diagrama_clases.png', './assets/img/supuestos/TAI_LI_2023_IV_modelo_A.png', './assets/img/supuestos/TAI_LI_2023_IV_modelo_B.png', './assets/img/supuestos/TAI_LI_2024A_III_modelo_datos.png', './assets/img/supuestos/TAI_LI_2025A_III_modelo_datos.png', './assets/img/supuestos/TAI_PI_2018_III_modelo_ER.png'
];

self.addEventListener('install', (e) => {
  // cache: 'reload' evita que la caché HTTP del navegador (GitHub Pages: 10 min) cuele ficheros antiguos en la versión nueva
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put('./index.html', copy)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => {
    const net = fetch(req, { cache: 'no-cache' }).then((res) => { if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
