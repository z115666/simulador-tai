/* Aplica el tema guardado antes de pintar la página (evita el destello claro/oscuro). */
(function () {
  try {
    var t = localStorage.getItem('tai_theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    var fs = JSON.parse(localStorage.getItem('tai_cfg') || '{}').fs;
    if (typeof fs === 'number' && fs) document.documentElement.style.setProperty('--fs-read', (1.0625 + fs * 0.0625) + 'rem');
  } catch (e) { /* almacenamiento no disponible */ }
})();
