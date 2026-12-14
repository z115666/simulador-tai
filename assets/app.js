/* TAI Campus · app de estudio y simulacros para la oposición TAI (C1) de la AGE.
   Vanilla JS sin dependencias, 100 % local (localStorage), offline (PWA) y apta para GitHub Pages.
   Datos: data/programa.js · temario/data_blq*.js · data/bank.js · examenes_json/catalogo_oficiales.js */
(() => {
  'use strict';

  /* =========================================================== Utilidades */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\//i.test(u) ? u : '');
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const pad = (n) => String(n).padStart(2, '0');
  const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const DAY = 86400000, MIN = 60000;
  const L = 'ABCD';
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  const fmtDate = (ts) => new Date(ts).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtDur = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const h = (s / 3600) | 0, m = ((s % 3600) / 60) | 0, x = s % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(x); };

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h14"/><path d="M8 7h8M8 11h6"/>',
    test: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
    cards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
    print: '<path d="M6 9V3h12v6M6 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    down: '<path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/>', up: '<path d="M12 21V9m0 0-5 5m5-5 5 5M4 3h16"/>',
    play: '<path d="M7 4v16l13-8z"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8 0 4 3 7 7 7z"/>',
    check: '<path d="M5 12l5 5 9-10"/>', alert: '<path d="M12 3 2 21h20zM12 10v5M12 18h.01"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    note: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* =========================================================== Almacenamiento */
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('tai_' + k)); return v ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('tai_' + k, JSON.stringify(v)); } catch (e) { toast('No se pudo guardar el progreso (almacenamiento lleno o bloqueado).'); } },
    del(k) { try { localStorage.removeItem('tai_' + k); } catch (e) { /* nada */ } }
  };

  /* =========================================================== Datos */
  const PRG = window.TAI_PROGRAMA;
  const BLQS = ['I', 'II', 'III', 'IV'];
  const TEMAS = PRG.temas.map((x) => ({ ...x, key: x.b + '-' + x.t }));
  const TMAP = Object.fromEntries(TEMAS.map((x) => [x.key, x]));
  const TEMARIO = {};
  for (const b of BLQS) for (const x of (window.TAI_TEMARIO && window.TAI_TEMARIO[b]) || []) TEMARIO[x.b + '-' + x.t] = x;
  for (const [k, arr] of Object.entries(window.TAI_TARJETAS || {})) if (TEMARIO[k] && Array.isArray(arr)) TEMARIO[k] = { ...TEMARIO[k], flashcards: (TEMARIO[k].flashcards || []).concat(arr) };
  const BANK = window.TAI_BANK || { preguntas: [], supuestos: [] };
  const OF = window.TAI_OFICIALES || { examenes: [], supuestos: [] };
  const EXAMS = (OF.examenes || []).slice().sort((a, b) => String(b.anio).localeCompare(String(a.anio)) || a.id.localeCompare(b.id));
  const SUPS = (OF.supuestos || []).concat(BANK.supuestos || []);
  const SMAP = Object.fromEntries(SUPS.map((s) => [s.id, s]));

  const Q = [];
  const QMAP = {};
  const addQ = (q) => { if (!q || typeof q.q !== 'string' || !Array.isArray(q.o) || !Number.isInteger(q.c)) return; Q.push(q); QMAP[q.id] = q; };
  (BANK.preguntas || []).forEach((p) => addQ({ ...p, origen: 'propia', src: 'Banco propio' }));
  const turnoOf = (id) => (/_PI_/.test(id) ? 'PI' : 'LI');
  EXAMS.forEach((e) => { e.turno = turnoOf(e.id); e.preguntas.forEach((p, i) => addQ({ ...p, id: `OF-${e.id}-${i}`, origen: 'oficial', turno: e.turno, src: e.titulo, anio: e.anio, exam: e.id, idx: i, reserva: !!p.reserva })); });
  SUPS.forEach((s) => s.preguntas.forEach((p, i) => addQ({ ...p, id: p.id || `${s.id}-${i}`, b: p.b || s.b, t: p.t, origen: s.id.startsWith('OF-') ? 'oficial' : 'propia', turno: s.id.startsWith('OF-') ? turnoOf(s.id) : undefined, src: s.titulo, anio: s.anio, sup: s.id, reserva: !!p.reserva })));
  // Preguntas repetidas entre ingreso libre (LI) y promoción interna (PI): mismo enunciado y misma respuesta.
  // Se cuentan una sola vez y se usa la versión de LI; la de PI queda enlazada con dupOf.
  const dupKey = (q) => norm(q.q).replace(/[^a-z0-9]+/g, ' ').trim() + '|' + norm(q.o[q.c]).replace(/[^a-z0-9]+/g, ' ').trim();
  (function dedupe() {
    const seen = {};
    for (const q of Q) if (q.origen === 'oficial' && q.turno === 'LI') { const k = dupKey(q); if (!seen[k]) seen[k] = q.id; }
    for (const q of Q) if (q.origen === 'oficial' && q.turno === 'PI') { const k = dupKey(q); if (seen[k]) q.dupOf = seen[k]; else seen[k] = q.id; }
  })();
  const uniq = (q) => !q.dupOf;
  const DUPS = Q.filter((q) => q.dupOf).length;
  const byTema = {};
  for (const q of Q) if (q.b && q.t && uniq(q)) (byTema[q.b + '-' + q.t] = byTema[q.b + '-' + q.t] || []).push(q);
  const inapCount = Object.fromEntries(TEMAS.map((x) => [x.key, (byTema[x.key] || []).filter((q) => q.origen === 'oficial').length]));
  const turnoTag = (t) => (t === 'PI' ? '<span class="tag pi" title="Promoción interna · 50 preguntas · −1/4">PI</span>' : t === 'LI' ? '<span class="tag li" title="Ingreso libre · 80 preguntas · −1/3">LI</span>' : '');
  const sortedCounts = Object.values(inapCount).sort((a, b) => a - b);
  const q1 = sortedCounts[Math.floor(sortedCounts.length / 3)], q2 = sortedCounts[Math.floor((2 * sortedCounts.length) / 3)];
  const pesoLabel = (k) => { const n = inapCount[k] || 0; return n > q2 ? { t: 'Frecuencia alta', c: 'brand' } : n > q1 ? { t: 'Frecuencia media', c: 'warn' } : { t: 'Frecuencia baja', c: '' }; };

  /* =========================================================== Estado */
  const S = {
    stats: LS.get('stats', {}), fallos: LS.get('fallos', {}), srs: LS.get('srs', {}), hist: LS.get('hist', []),
    streak: LS.get('streak', { days: 0, last: '' }), check: LS.get('temario_check', {}), notas: LS.get('notas', {}),
    fc: LS.get('fc', {}), fcCustom: LS.get('fc_custom', []), act: LS.get('act', {}), extra: LS.get('extra', []),
    cfg: Object.assign({ examDate: '', goal: 30, newPerDay: 20, fs: 0, inapCards: true, last: '', turno: 'all', nlm: null }, LS.get('cfg', {}))
  };
  // Cuadernos de NotebookLM (editables en Ajustes). Solo se aceptan direcciones https de notebooklm.google.com.
  const NLM_DEFAULT = [
    { n: 'Temario completo (bloques I-IV)', u: 'https://notebooklm.google.com/notebook/e4db027d-7b3c-4f5e-be12-3445f3c884ee' },
    { n: 'Supuestos prácticos INAP', u: 'https://notebooklm.google.com/notebook/50214aa6-5e95-4936-b822-d76b7640c15d' }
  ];
  const nlmOk = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && x.hostname === 'notebooklm.google.com'; } catch (e) { return false; } };
  const nlmList = () => (Array.isArray(S.cfg.nlm) ? S.cfg.nlm.filter((x) => x && nlmOk(x.u)) : NLM_DEFAULT);
  const KEYS = { stats: 'stats', fallos: 'fallos', srs: 'srs', hist: 'hist', streak: 'streak', check: 'temario_check', notas: 'notas', fc: 'fc', fcCustom: 'fc_custom', act: 'act', extra: 'extra', cfg: 'cfg' };
  const save = (...ks) => ks.forEach((k) => LS.set(KEYS[k], S[k]));

  // Migración v1 (Bloque II de 4 temas) → v2 (programa oficial de 34 temas)
  (function migrate() {
    if (LS.get('schema', 1) >= 2) return;
    const map = { 'II-2': 'II-3', 'II-3': 'II-4', 'II-4': 'II-6' };
    const remap = (o) => { const n = {}; for (const [k, v] of Object.entries(o || {})) n[map[k] || k] = v; return n; };
    S.stats = remap(S.stats); S.check = remap(S.check); S.notas = remap(S.notas);
    save('stats', 'check', 'notas'); LS.set('schema', 2);
  })();
  // Migración v2 → v3: la reconversión de 2026-12 recuperó preguntas oficiales que faltaban
  // (2025 modelo A n.º 59, su Supuesto II n.º 15 y 2019 Supuesto I n.º 5); las posteriores cambian de índice.
  (function migrate3() {
    if (LS.get('schema', 1) >= 3) return;
    const rules = [['OF-TAI_LI_2025_modeloA-', 58], ['OF-TAI_LI_2025_modeloA-IV-', 14], ['OF-TAI_LI_2019_modeloUnico-III-', 4]];
    const fix = (id) => { for (const [p, from] of rules) { const m = id.match(new RegExp('^(Q:)?' + p.replace(/[-]/g, '\\-') + '(\\d+)$')); if (m && +m[2] >= from) return (m[1] || '') + p + (+m[2] + 1); } return id; };
    const remap = (o) => { const n = {}; for (const [k, v] of Object.entries(o || {})) n[fix(k)] = v; return n; };
    S.fallos = remap(S.fallos); S.srs = remap(S.srs); S.fc = remap(S.fc);
    save('fallos', 'srs', 'fc'); LS.set('schema', 3);
  })();

  // Exámenes importados por el usuario
  (S.extra || []).forEach((x) => (x.preguntas || []).forEach((p, i) => addQ({ ...p, id: `${x.id}-${i}`, origen: 'importada', src: x.titulo })));

  function bumpStreak() {
    const t = dayStr();
    if (S.streak.last === t) return;
    const y = dayStr(new Date(Date.now() - DAY));
    S.streak = { days: S.streak.last === y ? (S.streak.days || 0) + 1 : 1, last: t };
    save('streak');
  }
  function logAct(kind, n = 1) {
    const d = dayStr(); const a = S.act[d] || {}; a[kind] = (a[kind] || 0) + n; S.act[d] = a;
    const keys = Object.keys(S.act).sort(); if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete S.act[k]);
    save('act'); bumpStreak();
  }
  function record(q, ok) {
    const k = q.b && q.t ? q.b + '-' + q.t : null;
    if (k) { const s = S.stats[k] || { n: 0, ok: 0, last: [] }; s.last = (s.last || []).concat(ok ? 1 : 0).slice(-30); s.n = s.last.length; s.ok = s.last.reduce((a, b) => a + b, 0); S.stats[k] = s; }
    if (!ok) { S.fallos[q.id] = 0; S.srs[q.id] = { iv: 1, due: Date.now() + DAY }; }
    else {
      if (S.fallos[q.id] !== undefined) { S.fallos[q.id]++; if (S.fallos[q.id] >= 2) delete S.fallos[q.id]; }
      const p = S.srs[q.id]; const iv = p ? (p.iv === 1 ? 3 : p.iv === 3 ? 7 : p.iv === 7 ? 15 : 30) : 7;
      S.srs[q.id] = { iv, due: Date.now() + iv * DAY };
    }
    logAct('q');
  }
  const dueIds = () => { const now = Date.now(); const s = new Set(Object.keys(S.fallos)); for (const [id, v] of Object.entries(S.srs)) if (v && v.due && v.due <= now) s.add(id); return [...s].filter((id) => QMAP[id]); };
  const mastery = (k) => { const s = S.stats[k]; if (!s || !s.n) return null; return Math.round((s.ok / s.n) * 100); };
  const mLevel = (pc) => (pc == null ? 0 : pc < 60 ? 1 : pc < 80 ? 2 : 3);
  const status = (k) => { const pc = mastery(k); if (pc != null && (S.stats[k].n >= 8) && pc >= 80) return { c: 'good', t: 'Dominado' }; if (pc != null) return { c: pc < 60 ? 'bad' : 'mid', t: pc + ' % en tests' }; if (S.check[k]) return { c: 'read', t: 'Estudiado' }; return { c: '', t: 'Sin empezar' }; };

  /* =========================================================== Tarjetas (flashcards) */
  function cardsFor(key, withInap = S.cfg.inapCards) {
    const out = [];
    const tm = TEMARIO[key];
    (tm && tm.flashcards || []).forEach((c) => out.push({ id: `T:${key}:${hash(c.f)}`, key, f: c.f, b: c.b, src: 'Temario' }));
    S.fcCustom.filter((c) => c.key === key).forEach((c) => out.push({ id: `C:${c.id}`, key, f: c.f, b: c.b, src: 'Mis tarjetas', custom: c.id }));
    if (withInap) (byTema[key] || []).filter((q) => q.origen === 'oficial' && !q.sup).forEach((q) => out.push({ id: `Q:${q.id}`, key, q, src: q.src }));
    return out;
  }
  const allCards = (keys = TEMAS.map((t) => t.key)) => keys.flatMap((k) => cardsFor(k));
  const fcDue = (c, now = Date.now()) => { const s = S.fc[c.id]; return s && s.due <= now; };
  const fcNew = (c) => !S.fc[c.id];
  const newToday = () => (S.act[dayStr()] || {}).nc || 0;
  function fcSchedule(id, r) {
    const s = S.fc[id] || { ef: 2.5, iv: 0, reps: 0, lapses: 0 };
    const isNew = !S.fc[id];
    let iv;
    if (r === 1) { s.reps = 0; s.lapses += isNew ? 0 : 1; s.ef = Math.max(1.3, s.ef - 0.2); iv = 0; }
    else if (r === 2) { iv = s.reps === 0 ? 1 : Math.max(1, Math.round(s.iv * 1.2)); s.ef = Math.max(1.3, s.ef - 0.15); s.reps++; }
    else if (r === 3) { iv = s.reps === 0 ? 1 : s.reps === 1 ? 3 : Math.round(s.iv * s.ef); s.reps++; }
    else { iv = s.reps === 0 ? 4 : Math.round(s.iv * s.ef * 1.3); s.ef += 0.15; s.reps++; }
    s.iv = iv; s.due = iv === 0 ? Date.now() + 10 * MIN : Date.now() + iv * DAY;
    S.fc[id] = s; if (isNew) logAct('nc'); logAct('c'); save('fc');
    return s;
  }
  const previewIv = (id, r) => {
    const s = S.fc[id] || { ef: 2.5, iv: 0, reps: 0 };
    if (r === 1) return '10 min';
    const iv = r === 2 ? (s.reps === 0 ? 1 : Math.max(1, Math.round(s.iv * 1.2))) : r === 3 ? (s.reps === 0 ? 1 : s.reps === 1 ? 3 : Math.round(s.iv * s.ef)) : (s.reps === 0 ? 4 : Math.round(s.iv * s.ef * 1.3));
    return iv < 30 ? plural(iv, 'día', 'días') : iv < 365 ? Math.round(iv / 30) + ' mes' + (Math.round(iv / 30) > 1 ? 'es' : '') : (iv / 365).toFixed(1) + ' años';
  };

  /* =========================================================== UI básica */
  let toastTimer = null;
  function toast(msg, action) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button type="button">${esc(action.label)}</button>` : ''}`;
    t.hidden = false;
    if (action) t.querySelector('button').onclick = () => { t.hidden = true; action.fn(); };
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, action ? 9000 : 3800);
  }
  function confirmDlg(text, ok = 'Aceptar', cancel = 'Cancelar') {
    return new Promise((res) => {
      const d = $('#dlg');
      $('#dlgText').textContent = text; $('#dlgOk').textContent = ok; $('#dlgCancel').textContent = cancel; $('#dlgCancel').hidden = !cancel;
      const done = (v) => { d.close(); res(v); };
      $('#dlgOk').onclick = () => done(true); $('#dlgCancel').onclick = () => done(false);
      d.oncancel = (e) => { e.preventDefault(); done(false); };
      if (typeof d.showModal === 'function') d.showModal(); else res(window.confirm(text));
    });
  }
  const alertDlg = (text) => confirmDlg(text, 'Entendido', '');

  function openSheet(title, html, onMount) {
    closeSheet();
    const back = document.createElement('div');
    back.className = 'sheet-back'; back.id = 'sheet';
    back.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-head"><button class="iconbtn" type="button" data-close aria-label="Cerrar">${ico('x')}</button><strong style="flex:1">${esc(title)}</strong></div><div class="sheet-body">${html}</div></div>`;
    document.body.appendChild(back);
    back.addEventListener('click', (e) => { if (e.target === back || e.target.closest('[data-close]')) closeSheet(); });
    back.querySelector('[data-close]').focus();
    onMount && onMount(back);
  }
  function closeSheet() { const s = $('#sheet'); if (s) s.remove(); }

  function applyTheme(t) {
    if (t === 'light' || t === 'dark') { document.documentElement.dataset.theme = t; try { localStorage.setItem('tai_theme', t); } catch (e) { /* */ } }
    const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    $$('[data-theme-toggle]').forEach((b) => { b.innerHTML = cur === 'dark' ? `${ico('sun')}<span class="lbl">Modo claro</span>` : `${ico('moon')}<span class="lbl">Modo oscuro</span>`; b.setAttribute('aria-label', cur === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); });
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = cur === 'dark' ? '#1b1b1c' : '#ffffff';
  }
  const toggleTheme = () => { const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); applyTheme(cur === 'dark' ? 'light' : 'dark'); };
  function setFs(delta) {
    S.cfg.fs = Math.max(-1, Math.min(4, (S.cfg.fs || 0) + delta)); save('cfg');
    document.documentElement.style.setProperty('--fs-read', (1.0625 + S.cfg.fs * 0.0625) + 'rem');
  }

  const temaName = (k) => (TMAP[k] ? `${TMAP[k].b}.${TMAP[k].t} · ${TMAP[k].tit}` : k);
  const blqPill = (b) => `<span class="blq-pill blq-${esc(b)}">${esc(b)}</span>`;

  /* =========================================================== Router */
  const view = () => $('#view');
  function nav(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function setCurrent(section) {
    $$('[data-nav]').forEach((a) => { if (a.dataset.nav === section) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const due = dueIds().length + allCards().filter((c) => fcDue(c)).length;
    $$('[data-due-badge]').forEach((el) => { el.textContent = due > 99 ? '99+' : String(due); el.hidden = !due; });
  }
  function route() {
    const h = decodeURIComponent(location.hash || '');
    // Compatibilidad con enlaces de la versión anterior
    let m = h.match(/^#tema=([IV]+-\d{1,2})$/); if (m) { history.replaceState(null, '', '#/tests'); route(); startTema(m[1]); return; }
    m = h.match(/^#sup=([A-Za-z0-9_\-]+)$/); if (m) { history.replaceState(null, '', '#/tests'); route(); startSupuesto(m[1]); return; }
    const parts = h.replace(/^#\/?/, '').split('/').filter(Boolean);
    const sec = parts[0] || 'inicio';
    closeSheet();
    let title = 'Inicio';
    if (sec === 'temario' && parts[1] && TMAP[parts[1]]) { setCurrent('temario'); vReader(parts[1]); title = temaName(parts[1]); }
    else if (sec === 'temario') { setCurrent('temario'); vTemario(); title = 'Temario'; }
    else if (sec === 'tests') { setCurrent('tests'); vTests(); title = 'Tests y simulacros'; }
    else if (sec === 'tarjetas') { setCurrent('tarjetas'); vCards(parts[1]); title = 'Tarjetas'; }
    else if (sec === 'progreso') { setCurrent('progreso'); vProgress(); title = 'Progreso'; }
    else if (sec === 'ajustes') { setCurrent('progreso'); vSettings(); title = 'Ajustes'; }
    else { setCurrent('inicio'); vHome(); }
    document.title = `${title} · TAI Campus`;
    if (!h.includes('#sec-')) window.scrollTo(0, 0);
    const h1 = view().querySelector('h1'); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  }

  /* =========================================================== Vista: Inicio */
  function examCountdown() {
    if (!S.cfg.examDate) return null;
    const d = new Date(S.cfg.examDate + 'T09:00:00'); const days = Math.ceil((d - Date.now()) / DAY);
    return { days, date: d };
  }
  function recommendations() {
    const last = S.cfg.last && TMAP[S.cfg.last] ? S.cfg.last : null;
    const nextUnread = TEMAS.find((x) => !S.check[x.key]);
    const weak = TEMAS.map((x) => ({ k: x.key, pc: mastery(x.key), n: (S.stats[x.key] || {}).n || 0 }))
      .filter((x) => x.pc != null && x.n >= 4 && x.pc < 80)
      .sort((a, b) => (1 - b.pc / 100) * (inapCount[b.k] + 1) - (1 - a.pc / 100) * (inapCount[a.k] + 1)).slice(0, 3);
    return { last, nextUnread: nextUnread && nextUnread.key, weak };
  }
  function vHome() {
    const cd = examCountdown();
    const read = TEMAS.filter((x) => S.check[x.key]).length;
    const dq = dueIds().length;
    const cards = allCards(); const dc = cards.filter((c) => fcDue(c)).length; const nc = Math.min(cards.filter(fcNew).length, Math.max(0, S.cfg.newPerDay - newToday()));
    const today = S.act[dayStr()] || {}; const answered = today.q || 0; const goalPc = Math.min(100, Math.round((answered / Math.max(1, S.cfg.goal)) * 100));
    const rec = recommendations();
    const sims = S.hist.filter((h) => h.tipo === 'sim' || h.tipo === 'oficial');
    const best = sims.length ? Math.max(...sims.map((h) => h.nota)) : null;
    const tot = Object.values(S.stats).reduce((a, s) => a + s.n, 0), ok = Object.values(S.stats).reduce((a, s) => a + s.ok, 0);
    const unread = TEMAS.length - read;
    const perWeek = cd && cd.days > 7 ? Math.ceil(unread / (cd.days / 7)) : null;
    const cont = rec.last && !S.check[rec.last] ? rec.last : rec.nextUnread;
    const hour = new Date().getHours();
    const saludo = hour < 13 ? 'Buenos días' : hour < 21 ? 'Buenas tardes' : 'Buenas noches';

    view().innerHTML = `
      <header class="page-head">
        <p class="eyebrow">TAI · C1 · Ingreso libre · ${esc(PRG.boe)}</p>
        <h1>${saludo}. Hoy toca avanzar.</h1>
        <p>Tu academia en el bolsillo: lee el tema, fíjalo con tarjetas y compruébalo con preguntas reales del INAP.</p>
      </header>
      <div class="hero">
        <section class="card pad-lg" aria-labelledby="hoyTit">
          <div class="row between"><h2 id="hoyTit">Plan de hoy</h2><span class="tag">${ico('flame', 'sm')} Racha: ${plural(S.streak.last === dayStr() || S.streak.last === dayStr(new Date(Date.now() - DAY)) ? S.streak.days || 0 : 0, 'día', 'días')}</span></div>
          <div class="today-list" style="margin-top:12px">
            ${cont ? `<a class="today-item" href="#/temario/${cont}"><span class="ic">${ico('book')}</span><span class="grow"><b>${S.cfg.last === cont ? 'Continuar leyendo' : 'Siguiente tema'}</b><span class="small muted">${esc(temaName(cont))}</span></span>${ico('right')}</a>` : `<div class="today-item"><span class="ic">${ico('check')}</span><span class="grow"><b>Has estudiado los ${TEMAS.length} temas</b><span class="small muted">Ahora toca repasar y hacer simulacros.</span></span></div>`}
            <a class="today-item" href="#/tarjetas/hoy"><span class="ic">${ico('cards')}</span><span class="grow"><b>Tarjetas: ${dc} pendientes${nc ? ` + ${nc} nuevas` : ''}</b><span class="small muted">Repetición espaciada (5-10 min)</span></span>${ico('right')}</a>
            <button class="today-item" type="button" data-act="repaso"><span class="ic">${ico('repeat')}</span><span class="grow"><b>Repaso de preguntas: ${dq}</b><span class="small muted">${dq ? 'Fallos y repasos programados para hoy' : 'Al día. Haz un test para alimentar el repaso'}</span></span>${ico('right')}</button>
            ${rec.weak.length ? `<button class="today-item" type="button" data-act="tema" data-k="${rec.weak[0].k}"><span class="ic">${ico('target')}</span><span class="grow"><b>Refuerza: ${esc(temaName(rec.weak[0].k))}</b><span class="small muted">${rec.weak[0].pc} % de acierto y frecuencia INAP ${inapCount[rec.weak[0].k]} preguntas</span></span>${ico('right')}</button>` : ''}
          </div>
        </section>
        <aside class="stack">
          <section class="card">
            ${cd ? `<p class="eyebrow">Cuenta atrás al examen</p><div class="countdown"><b class="num">${cd.days > 0 ? cd.days : 0}</b> <span class="muted">${cd.days === 1 ? 'día' : 'días'} · ${esc(cd.date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}</span></div>${perWeek ? `<p class="small" style="margin:10px 0 0">Para leer todo a tiempo: <b>${plural(perWeek, 'tema', 'temas')} por semana</b> (${unread} pendientes).</p>` : ''}`
              : `<p class="eyebrow">Fecha del examen</p><p class="small">Aún no hay fecha publicada. Cuando el BOE la publique, fíjala para calcular tu ritmo de estudio.</p><a class="btn secondary sm" href="#/ajustes">${ico('cal', 'sm')} Fijar fecha</a>`}
          </section>
          <section class="card row" style="flex-wrap:nowrap;gap:16px">
            <div class="ring" style="--p:${goalPc}" role="img" aria-label="Objetivo diario: ${answered} de ${S.cfg.goal} preguntas"><span>${goalPc}%</span></div>
            <div><b>Objetivo diario</b><p class="small muted" style="margin:2px 0 8px">${answered} de ${S.cfg.goal} preguntas respondidas hoy</p><button class="btn sm" type="button" data-act="quick">${ico('play', 'sm')} Test rápido de 20</button></div>
          </section>
        </aside>
      </div>
      ${planHTML()}
      <div class="section-title"><h2>Tu avance</h2><a class="small" href="#/progreso">Ver progreso detallado</a></div>
      <div class="grid c4">
        <div class="card kpi"><b>${read}/${TEMAS.length}</b><span>temas estudiados</span><div class="progress" style="margin-top:8px"><i style="width:${Math.round((read / TEMAS.length) * 100)}%"></i></div></div>
        <div class="card kpi"><b>${tot ? Math.round((ok / tot) * 100) + ' %' : '—'}</b><span>acierto en tests (${tot} resp.)</span></div>
        <div class="card kpi"><b>${best != null ? best.toFixed(1) : '—'}</b><span>mejor simulacro / 100</span></div>
        <div class="card kpi"><b>${Q.filter((q) => q.origen === 'oficial').length}</b><span>preguntas oficiales INAP disponibles</span></div>
      </div>
      <div class="section-title"><h2>Mapa de dominio por tema</h2></div>
      <div class="card">${masteryGrid()}</div>
      <div class="section-title"><h2>Atajos</h2></div>
      <div class="grid c3">
        <a class="card card-link" href="#/tests"><p class="eyebrow">Simulacro real</p><h3>80 preguntas + supuesto · 120 min</h3><p class="small muted" style="margin:0">Con penalización −1/3 y nota por partes, como el día del examen.</p></a>
        <a class="card card-link" href="#/temario"><p class="eyebrow">Temario</p><h3>${TEMAS.length} temas del Anexo V</h3><p class="small muted" style="margin:0">Resúmenes, trampas del tribunal, normativa e impresión en PDF.</p></a>
        <a class="card card-link" href="#/tarjetas"><p class="eyebrow">Memoria a largo plazo</p><h3>Tarjetas con repetición espaciada</h3><p class="small muted" style="margin:0">Plazos, artículos y conceptos que el tribunal repite.</p></a>
      </div>
      <p class="tiny muted" style="margin-top:24px">Programa: ${esc(PRG.convocatoria)}. Preguntas oficiales: cuestionarios y plantillas definitivas publicados por el INAP. Las preguntas propias están marcadas como tales.</p>`;
  }
  const temaWords = (k) => (TEMARIO[k] ? JSON.stringify(TEMARIO[k]).split(/\s+/).length : 0);
  function planHTML() {
    const rank = TEMAS.slice().sort((a, b) => inapCount[b.key] - inapCount[a.key]);
    const pend = rank.filter((x) => !S.check[x.key]);
    const show = (pend.length ? pend : rank).slice(0, 8);
    const done = TEMAS.length - pend.length;
    return `<div class="section-title"><h2>Empieza hoy: tu plan por rentabilidad</h2><span class="small muted">${done}/${TEMAS.length} temas estudiados</span></div>
      <section class="card plan" aria-label="Plan de estudio ordenado por frecuencia en examen">
        <p class="small muted" style="margin-top:0">Ordenado por las preguntas oficiales de 2018 a 2025 (sin repetidas). Cada día: 1 tema, su test y tus tarjetas. Al marcarlo como estudiado sale de la lista.</p>
        <ol class="plan-list">${show.map((x) => { const w = temaWords(x.key); const amp = w >= 2700; const pc = mastery(x.key); return `<li><span class="grow"><b>${x.b}.${x.t} · ${esc(x.tit)}</b><span class="small muted">${inapCount[x.key]} preguntas oficiales · ${amp ? 'manual ampliado' : 'resumen (en ampliación)'}${pc != null ? ` · ${pc} % de acierto` : ''}</span></span><span class="tag ${amp ? 'ok' : 'warn'}">${amp ? 'Listo' : 'Resumen'}</span><button class="btn sm" type="button" data-act="plan" data-k="${x.key}">Estudiar</button></li>`; }).join('')}</ol>
      </section>`;
  }
  function masteryGrid() {
    return BLQS.map((b) => `<div style="margin-bottom:14px"><p class="label" style="margin-bottom:6px">${blqPill(b)} ${esc(PRG.bloques[b].nombre)}</p><div class="mastery">${TEMAS.filter((x) => x.b === b).map((x) => { const pc = mastery(x.key); return `<a class="m${mLevel(pc)}" href="#/temario/${x.key}" title="${esc(temaName(x.key))}: ${pc == null ? 'sin datos' : pc + ' %'}" aria-label="${esc(temaName(x.key))}: ${pc == null ? 'sin datos de test' : pc + ' por ciento de acierto'}">${x.b}.${x.t}</a>`; }).join('')}</div></div>`).join('') +
      `<div class="legend"><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>Sin datos</span><span><i style="background:var(--ko-soft)"></i>&lt; 60 %</span><span><i style="background:var(--warn-soft)"></i>60-79 %</span><span><i style="background:var(--ok-soft)"></i>≥ 80 %</span></div>`;
  }

  /* =========================================================== Vista: Temario */
  let temFilter = 'ALL';
  function vTemario() {
    const read = TEMAS.filter((x) => S.check[x.key]).length;
    view().innerHTML = `
      <header class="page-head">
        <p class="eyebrow">Anexo V · ${esc(PRG.boe)}</p>
        <h1>Temario</h1>
        <p>Los ${TEMAS.length} temas del programa oficial (I: 9 · II: 6 · III: 9 · IV: 10). Has estudiado ${read}. La frecuencia indica cuántas preguntas de ese tema han caído en los exámenes INAP 2018-2025.</p>
      </header>
      <div class="card" style="margin-bottom:16px">
        <label class="field"><span>Buscar en todo el temario</span>
          <input type="search" id="tSearch" placeholder="Ej.: art. 116, RAID 5, Round Robin, Cl@ve…" autocomplete="off" enterkeyhint="search">
        </label>
        <div id="tResults" aria-live="polite"></div>
      </div>
      <div class="row between" style="margin-bottom:12px">
        <div class="chips" role="group" aria-label="Filtrar por bloque">
          ${['ALL', ...BLQS].map((b) => `<button class="chip" type="button" data-blq="${b}" aria-pressed="${temFilter === b}">${b === 'ALL' ? 'Todos' : 'Bloque ' + b}</button>`).join('')}
        </div>
        <div class="row">
          <button class="btn secondary sm" type="button" data-print="${temFilter}">${ico('print', 'sm')} Imprimir ${temFilter === 'ALL' ? 'todo' : 'bloque ' + temFilter}</button>
        </div>
      </div>
      <div class="stack" id="temList">
        ${BLQS.filter((b) => temFilter === 'ALL' || temFilter === b).map((b) => `
          <section aria-labelledby="bh-${b}">
            <h2 id="bh-${b}" class="row" style="margin:18px 0 10px">${blqPill(b)} ${esc(PRG.bloques[b].nombre)}</h2>
            <div class="list">
              ${TEMAS.filter((x) => x.b === b).map((x) => { const st = status(x.key); const pl = pesoLabel(x.key); const nq = (byTema[x.key] || []).length; return `
                <a class="list-item" href="#/temario/${x.key}">
                  <span class="dot ${st.c}" aria-hidden="true"></span>
                  <span class="grow"><span class="title">${x.b}.${x.t} · ${esc(x.tit)}</span><br><span class="small muted">${esc(st.t)} · ${nq} preguntas · ${cardsFor(x.key, false).length} tarjetas</span></span>
                  <span class="tag ${pl.c}" title="${inapCount[x.key]} preguntas oficiales INAP">${esc(pl.t)}</span>
                </a>`; }).join('')}
            </div>
          </section>`).join('')}
      </div>`;
    const inp = $('#tSearch');
    let tmr; inp.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => searchTemario(inp.value), 160); });
  }
  let SEARCH_IDX = null;
  function textOfTema(k) {
    const x = TEMARIO[k]; if (!x) return [];
    const out = [{ h: 'Resumen', t: x.resumen || '' }];
    (x.secciones || []).forEach((s, i) => {
      const parts = [].concat(s.p || []);
      if (s.tabla) parts.push(...s.tabla.rows.map((r) => r.join(' · ')));
      if (s.lista) parts.push(...s.lista);
      out.push({ h: s.h, t: parts.join(' \n'), i });
    });
    if (x.clave) out.push({ h: 'Ideas clave', t: x.clave.join(' \n') });
    if (x.trampas) out.push({ h: 'Trampas del tribunal', t: x.trampas.join(' \n') });
    if (x.flashcards) out.push({ h: 'Tarjetas', t: x.flashcards.map((c) => c.f + ' → ' + c.b).join(' \n') });
    return out;
  }
  function searchTemario(qs) {
    const box = $('#tResults'); const q = norm(qs.trim());
    if (q.length < 3) { box.innerHTML = ''; return; }
    if (!SEARCH_IDX) SEARCH_IDX = TEMAS.flatMap((x) => [{ k: x.key, h: 'Título', t: x.tit + ' · ' + x.enun }].concat(textOfTema(x.key).map((s) => ({ k: x.key, ...s }))));
    const terms = q.split(/\s+/).filter(Boolean);
    const hits = [];
    for (const s of SEARCH_IDX) {
      const n = norm(s.t); if (!terms.every((w) => n.includes(w))) continue;
      const pos = n.indexOf(terms[0]); const from = Math.max(0, pos - 70);
      let snip = s.t.slice(from, from + 220);
      hits.push({ ...s, snip: (from ? '…' : '') + snip + (from + 220 < s.t.length ? '…' : '') });
      if (hits.length >= 30) break;
    }
    const mark = (txt) => {
      const n = norm(txt); if (n.length !== txt.length) return esc(txt);
      const rs = []; for (const w of terms) { let i = n.indexOf(w); while (i >= 0) { rs.push([i, i + w.length]); i = n.indexOf(w, i + w.length); } }
      rs.sort((a, b) => a[0] - b[0]); let out = '', pos = 0;
      for (const [a, b] of rs) { if (a < pos) continue; out += esc(txt.slice(pos, a)) + '<mark>' + esc(txt.slice(a, b)) + '</mark>'; pos = b; }
      return out + esc(txt.slice(pos));
    };
    box.innerHTML = hits.length ? `<p class="small muted" style="margin:12px 0 6px">${hits.length >= 30 ? 'Más de 30' : hits.length} resultados</p><div class="card flat" style="padding:0;overflow:hidden">${hits.map((h) => `<a class="search-hit" href="#/temario/${h.k}${h.i != null ? '/sec-' + h.i : ''}"><span class="small"><b>${esc(temaName(h.k))}</b> · ${esc(h.h)}</span><br><span class="small muted">${mark(h.snip)}</span></a>`).join('')}</div>` : `<p class="small muted" style="margin-top:10px">Sin resultados para «${esc(qs)}».</p>`;
  }

  function articleHTML(k, { print = false } = {}) {
    const x = TEMARIO[k]; const tp = TMAP[k];
    if (!x) return `<article class="article"><h1>${esc(temaName(k))}</h1><p class="muted">Contenido en preparación.</p></article>`;
    const paras = (p) => [].concat(p || []).map((t) => `<p>${esc(t)}</p>`).join('');
    return `<article class="article blq-${tp.b}">
      <p class="eyebrow">${blqPill(tp.b)} Bloque ${tp.b} · Tema ${tp.t}</p>
      <h1>${esc(x.tit || tp.tit)}</h1>
      <div class="prose">
        <p class="lead">${esc(x.resumen || '')}</p>
        <div class="official"><b>Epígrafe oficial (resumen):</b> ${esc(tp.enun)} <span class="tiny muted">· Texto íntegro en el ${esc(PRG.boe)}.</span></div>
        ${x.clave && x.clave.length ? `<aside class="callout key" id="sec-clave"><h2>${ico('target')} Ideas clave para el examen</h2><ul>${x.clave.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
        ${x.normas && x.normas.length ? `<p class="label" style="margin-top:16px">Normativa y referencias</p><div class="normas">${x.normas.map((n) => safeUrl(n.url) ? `<a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">${esc(n.nombre)} ${print ? '' : ico('ext', 'sm')}</a>` : `<span>${esc(n.nombre)}</span>`).join('')}</div>` : ''}
        ${(x.secciones || []).map((s, i) => `<section id="sec-${i}"><h2>${esc(s.h)}</h2>${paras(s.p)}
          ${s.tabla ? `<div class="table-wrap"><table><thead><tr>${s.tabla.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.tabla.rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row" style="background:transparent;font-weight:700;color:var(--ink)">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
          ${s.lista ? `<ul>${s.lista.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}</section>`).join('')}
        ${x.trampas && x.trampas.length ? `<aside class="callout trap" id="sec-trampas"><h2>${ico('alert')} Trampas habituales del tribunal</h2><ul>${x.trampas.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
      </div>
    </article>`;
  }

  /* ---------- Modos de lectura: temario completo, chuleta y preguntas de examen */
  let rMode = 'full', rTurno = 'all';
  function chuletaHTML(k, { print = false } = {}) {
    const x = TEMARIO[k] || {}; const tp = TMAP[k];
    const tabs = (x.secciones || []).filter((s) => s.tabla).slice(0, print ? 3 : 2);
    return `<article class="article chuleta blq-${tp.b}">
      <p class="eyebrow">${blqPill(tp.b)} Chuleta · Tema ${tp.b}.${tp.t} · ${inapCount[k]} preguntas oficiales 2018-2025</p>
      <h1>${esc(x.tit || tp.tit)}</h1>
      <div class="prose">
        ${x.clave && x.clave.length ? `<aside class="callout key"><h2>${ico('target')} Lo que tienes que saber el día del examen</h2><ul>${x.clave.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
        ${tabs.map((s) => `<h2>${esc(s.h.replace(/^\d+\.\s*/, ''))}</h2><div class="table-wrap"><table><thead><tr>${s.tabla.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.tabla.rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
        ${x.trampas && x.trampas.length ? `<aside class="callout trap"><h2>${ico('alert')} Trampas del tribunal</h2><ul>${x.trampas.slice(0, 12).map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
        ${x.flashcards && x.flashcards.length ? `<h2>Preguntas rápidas</h2><dl class="qa">${x.flashcards.map((c) => `<dt>${esc(c.f)}</dt><dd>${esc(c.b)}</dd>`).join('')}</dl>` : ''}
      </div>
    </article>`;
  }
  function temaOficiales(k, turno = 'all') {
    // Incluye las repetidas de PI para poder filtrarlas por convocatoria
    return Q.filter((q) => q.origen === 'oficial' && q.b + '-' + q.t === k && (turno === 'all' ? uniq(q) : q.turno === turno));
  }
  function examQsHTML(k, { print = false } = {}) {
    const tp = TMAP[k]; const all = temaOficiales(k, 'all');
    const qs = temaOficiales(k, print ? 'all' : rTurno);
    const nLI = temaOficiales(k, 'LI').length, nPI = temaOficiales(k, 'PI').length;
    const pi = new Set(Q.filter((q) => q.dupOf).map((q) => q.dupOf));
    return `<article class="article blq-${tp.b}">
      <p class="eyebrow">${blqPill(tp.b)} Preguntas de examen · Tema ${tp.b}.${tp.t}</p>
      <h1>${all.length} preguntas oficiales de este tema</h1>
      ${print ? '' : `<div class="chips" role="group" aria-label="Filtrar por convocatoria" style="margin:8px 0 16px">${[['all', `Todas sin repetir (${all.length})`], ['LI', `Ingreso libre (${nLI})`], ['PI', `Promoción interna (${nPI})`]].map(([v, l]) => `<button class="chip" type="button" data-rturno="${v}" aria-pressed="${rTurno === v}">${l}</button>`).join('')}</div>`}
      <ol class="exq">${qs.map((q) => `<li><div class="qmeta">${turnoTag(q.turno)}<span>${esc(q.src)}${q.sup ? ' · supuesto' : ''}</span>${pi.has(q.id) ? '<span class="tag">También en PI</span>' : ''}</div>
        <p class="qtext">${esc(q.q)}</p>
        <ol class="opts-ro" type="A">${q.o.map((o, j) => `<li class="${j === q.c ? 'ok' : ''}">${esc(o)}${j === q.c ? ' <b>✓</b>' : ''}</li>`).join('')}</ol>
        ${q.e ? `<p class="small muted">${esc(q.e)}</p>` : ''}</li>`).join('') || '<p class="empty">No hay preguntas oficiales de esta convocatoria en este tema.</p>'}</ol>
    </article>`;
  }
  const temaFallos = (k) => Q.filter((q) => q.b + '-' + q.t === k && S.fallos[q.id] !== undefined);
  function nlmPanel(k) {
    const list = nlmList(); const nf = temaFallos(k).length;
    return `<section class="card nlm" style="margin-top:16px" aria-labelledby="nlmTit">
      <h2 id="nlmTit">Estudia este tema con NotebookLM</h2>
      <p class="small muted">1) Sube el tema como fuente a tu cuaderno (solo la primera vez). 2) Pulsa una acción: copio la orden y abro el cuaderno; pégala en el chat o en «Personalizar» del resumen en audio.</p>
      ${list.length ? `<label class="field"><span>Cuaderno</span><select data-nlm-sel>${list.map((n, i) => `<option value="${i}" ${(S.cfg.nlmSel || 0) === i ? 'selected' : ''}>${esc(n.n)}</option>`).join('')}</select></label>` : `<p class="small">No tienes cuadernos guardados. <a href="#/ajustes">Añádelos en Ajustes</a>.</p>`}
      <div class="row" style="margin-bottom:10px">
        <button class="btn secondary sm" type="button" data-nlm="src" data-k="${k}">${ico('down', 'sm')} Descargar tema como fuente (.md)</button>
        <button class="btn secondary sm" type="button" data-nlm="copy" data-k="${k}">Copiar el texto del tema</button>
      </div>
      <div class="nlm-acts">
        <button class="btn sm" type="button" data-nlm="audio" data-k="${k}">${ico('play', 'sm')} Resumen en audio</button>
        <button class="btn sm" type="button" data-nlm="test" data-k="${k}">${ico('test', 'sm')} Test tipo INAP</button>
        <button class="btn sm" type="button" data-nlm="cards" data-k="${k}">${ico('cards', 'sm')} Tarjetas</button>
        <button class="btn sm" type="button" data-nlm="guia" data-k="${k}">${ico('list', 'sm')} Guía y mapa mental</button>
        <button class="btn sm" type="button" data-nlm="fallos" data-k="${k}" ${nf ? '' : 'disabled'}>${ico('repeat', 'sm')} Explícame mis ${nf} fallos</button>
      </div>
    </section>`;
  }

  function vReader(k, secId) {
    const tp = TMAP[k]; const x = TEMARIO[k];
    S.cfg.last = k; save('cfg');
    const idx = TEMAS.findIndex((t) => t.key === k); const prev = TEMAS[idx - 1], next = TEMAS[idx + 1];
    const qs = byTema[k] || []; const qof = qs.filter((q) => q.origen === 'oficial');
    const cards = cardsFor(k); const pc = mastery(k); const nf = temaFallos(k).length;
    const sec = (location.hash.match(/\/sec-(\w+)/) || [])[1];
    if (sec) rMode = 'full';
    const body = rMode === 'chuleta' ? chuletaHTML(k) : rMode === 'exam' ? examQsHTML(k) : articleHTML(k);
    const tab = (v, l) => `<button type="button" role="tab" class="seg" data-rmode="${v}" aria-controls="rBody" aria-selected="${rMode === v}">${l}</button>`;
    view().innerHTML = `
      <nav class="reader-tools" aria-label="Herramientas de lectura">
        <a class="btn ghost sm" href="#/temario">${ico('left', 'sm')} Temario</a>
        <div class="row">
          <div class="fs-ctl" role="group" aria-label="Tamaño de letra"><button type="button" data-fs="-1" aria-label="Reducir letra">A−</button><button type="button" data-fs="1" aria-label="Aumentar letra">A+</button></div>
          <button class="btn secondary sm" type="button" data-printmenu="${k}">${ico('print', 'sm')} Imprimir / PDF</button>
        </div>
      </nav>
      <div class="segs" role="tablist" aria-label="Modo de estudio">${tab('full', 'Temario completo')}${tab('chuleta', 'Chuleta')}${tab('exam', `Preguntas de examen (${qof.length})`)}</div>
      <div class="reader">
        <div>
          <div id="rBody" role="tabpanel">${body}</div>
          <section class="card" style="margin-top:16px" aria-labelledby="practTit">
            <h2 id="practTit">Practica este tema</h2>
            <p class="small muted">${pc != null ? `Tu acierto actual: <b>${pc} %</b> en las últimas ${S.stats[k].n} respuestas. ` : ''}${qs.length} preguntas sin repetir (${qof.length} oficiales INAP 2018-2025) y ${cards.length} tarjetas.</p>
            <div class="row">
              <button class="btn" type="button" data-act="tema" data-k="${k}" ${qs.length ? '' : 'disabled'}>${ico('test', 'sm')} Test del tema</button>
              <button class="btn secondary" type="button" data-act="temafallos" data-k="${k}" ${nf ? '' : 'disabled'}>${ico('repeat', 'sm')} Solo mis fallos (${nf})</button>
              <a class="btn secondary" href="#/tarjetas/${k}">${ico('cards', 'sm')} Tarjetas (${cards.length})</a>
              <label class="check" style="margin-left:auto"><input type="checkbox" data-chk="${k}" ${S.check[k] ? 'checked' : ''}> Marcar como estudiado</label>
            </div>
          </section>
          ${nlmPanel(k)}
          <section class="card" style="margin-top:16px">
            <label class="field"><span>${ico('note', 'sm').replace('class="ico', 'style="display:inline;vertical-align:-3px" class="ico')} Mis apuntes de este tema (se guardan solos en este dispositivo)</span>
              <textarea data-note="${k}" placeholder="Artículos que fallas, reglas mnemotécnicas, dudas para repasar…">${esc(S.notas[k] || '')}</textarea></label>
          </section>
          <nav class="reader-foot" aria-label="Temas anterior y siguiente">
            ${prev ? `<a class="btn secondary" href="#/temario/${prev.key}">${ico('left', 'sm')} ${prev.b}.${prev.t}</a>` : '<span></span>'}
            ${next ? `<a class="btn secondary" href="#/temario/${next.key}">${next.b}.${next.t} ${ico('right', 'sm')}</a>` : ''}
          </nav>
        </div>
        <aside class="reader-toc" aria-label="Índice del tema">
          <div class="card flat" style="margin-bottom:16px;padding:14px"><p class="label" style="margin:0 0 4px">Tu dominio del tema</p><p style="margin:0;font-size:1.6rem;font-weight:800">${pc != null ? pc + ' %' : '—'}</p><p class="small muted" style="margin:4px 0 8px">${pc != null ? `En tus últimas ${S.stats[k].n} respuestas.` : 'Haz el test del tema para medirlo.'}${nf ? ` Tienes ${plural(nf, 'fallo pendiente', 'fallos pendientes')}.` : ''}</p>${nf ? `<button class="btn sm" type="button" data-act="temafallos" data-k="${k}">Test con tus fallos</button>` : ''}</div>
          ${rMode === 'full' ? `<p class="label">En este tema</p>
          ${x && x.clave ? `<a href="#/temario/${k}/sec-clave" data-goto="sec-clave">Ideas clave</a>` : ''}
          ${(x && x.secciones || []).map((s, i) => `<a href="#/temario/${k}/sec-${i}" data-goto="sec-${i}">${esc(s.h)}</a>`).join('')}
          ${x && x.trampas ? `<a href="#/temario/${k}/sec-trampas" data-goto="sec-trampas">Trampas del tribunal</a>` : ''}` : ''}
          <div class="card flat" style="margin-top:16px;padding:14px"><p class="small" style="margin:0 0 8px"><b>${esc(pesoLabel(k).t)}</b></p><p class="small muted" style="margin:0">${inapCount[k]} preguntas oficiales INAP de este tema en 2018-2025 (sin repetidas).</p></div>
        </aside>
      </div>`;
    if (sec) setTimeout(() => { const el = document.getElementById('sec-' + sec); el && el.scrollIntoView({ block: 'start' }); }, 30);
  }

  function printMenu(k) {
    openSheet('Imprimir o guardar en PDF', `<p class="small muted">Se abre el diálogo de impresión del navegador. Para obtener un PDF elige «Guardar como PDF» como impresora (en el móvil: Compartir → Imprimir → pellizcar la vista previa → Guardar).</p>
      <div class="stack">
        <button class="btn" type="button" data-print="${k}">${ico('book', 'sm')} Tema completo</button>
        <button class="btn secondary" type="button" data-print="chuleta:${k}">${ico('target', 'sm')} Chuleta (resumen para repasar)</button>
        <button class="btn secondary" type="button" data-print="exam:${k}">${ico('test', 'sm')} Preguntas oficiales con solución</button>
        <button class="btn secondary" type="button" data-print="pack:${k}">${ico('print', 'sm')} Todo: tema + chuleta + preguntas</button>
      </div>`);
  }
  function printTemas(scope) {
    closeSheet();
    const [kind, k1] = scope.includes(':') ? scope.split(':') : ['tema', scope];
    const keys = k1 === 'ALL' ? TEMAS.map((t) => t.key) : BLQS.includes(k1) ? TEMAS.filter((t) => t.b === k1).map((t) => t.key) : [k1];
    if (!keys.every((k) => TMAP[k])) return;
    const one = (k) => kind === 'chuleta' ? chuletaHTML(k, { print: true }) : kind === 'exam' ? examQsHTML(k, { print: true }) : kind === 'pack' ? articleHTML(k, { print: true }) + chuletaHTML(k, { print: true }) + examQsHTML(k, { print: true }) : articleHTML(k, { print: true });
    const pa = $('#printArea');
    pa.innerHTML = `${keys.length > 1 ? `<article class="article"><h1>Temario TAI (C1) · ${k1 === 'ALL' ? 'completo' : 'Bloque ' + esc(k1)}</h1><p>${esc(PRG.convocatoria)}</p><ol>${keys.map((k) => `<li>${esc(temaName(k))}</li>`).join('')}</ol><p class="small">Impreso el ${new Date().toLocaleDateString('es-ES')}.</p></article>` : ''}${keys.map(one).join('')}<p class="tiny print-foot">TAI Campus · ${esc(temaName(keys[0]))}${keys.length > 1 ? '…' : ''} · ${new Date().toLocaleDateString('es-ES')} · Contrasta la normativa con el BOE consolidado.</p>`;
    setTimeout(() => window.print(), 60);
  }
  window.addEventListener('afterprint', () => { const pa = $('#printArea'); if (pa) pa.innerHTML = ''; });


  /* =========================================================== NotebookLM
     No tiene API pública para cuentas personales ni permite incrustarse: la app prepara la fuente y la orden,
     las copia al portapapeles y abre tu cuaderno en una pestaña nueva. */
  function copyText(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).then(() => true, () => fallbackCopy(txt));
    return Promise.resolve(fallbackCopy(txt));
  }
  function fallbackCopy(txt) {
    const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); return ok;
  }
  function download(name, txt, type = 'text/markdown') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: type + ';charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function temaMarkdown(k) {
    const x = TEMARIO[k] || {}; const tp = TMAP[k]; const out = [];
    out.push(`# Tema ${tp.b}.${tp.t}. ${x.tit || tp.tit}`, '', `Oposición TAI (C1) de la AGE · Epígrafe oficial: ${tp.enun}`, '', x.resumen || '');
    if (x.clave) out.push('', '## Ideas clave', ...x.clave.map((t) => '- ' + t));
    (x.secciones || []).forEach((sc) => {
      out.push('', '## ' + sc.h); [].concat(sc.p || []).forEach((t) => out.push('', t));
      if (sc.tabla) { out.push('', '| ' + sc.tabla.cols.join(' | ') + ' |', '|' + sc.tabla.cols.map(() => ' --- |').join('')); sc.tabla.rows.forEach((r) => out.push('| ' + r.map((c) => String(c).replace(/\|/g, '/')).join(' | ') + ' |')); }
      if (sc.lista) out.push('', ...sc.lista.map((t) => '- ' + t));
    });
    if (x.trampas) out.push('', '## Trampas del tribunal', ...x.trampas.map((t) => '- ' + t));
    if (x.flashcards) out.push('', '## Preguntas rápidas', ...x.flashcards.map((c) => `- ${c.f} → ${c.b}`));
    if (x.normas) out.push('', '## Normativa', ...x.normas.map((n) => `- ${n.nombre}${n.url ? ' (' + n.url + ')' : ''}`));
    const qs = temaOficiales(k, 'all');
    if (qs.length) { out.push('', `## Preguntas oficiales INAP 2018-2025 de este tema (${qs.length})`); qs.forEach((q, i) => out.push('', `${i + 1}. [${q.src}] ${q.q}`, ...q.o.map((o, j) => `   ${L[j]}) ${o}`), `   Respuesta correcta: ${L[q.c]}`, ...(q.e ? ['   Explicación: ' + q.e] : []))); }
    return out.join('\n');
  }
  function nlmPrompt(kind, k, extra) {
    const x = (k && TEMARIO[k]) || {}; const nm = k ? `del tema ${temaName(k)}` : 'de mis fallos';
    const base = 'Responde en español de España. Usa solo las fuentes del cuaderno y cita la norma o el artículo cuando corresponda.';
    if (kind === 'audio') return `Resumen en audio ${nm} para la oposición TAI (C1) de la AGE, como una clase de academia centrada en lo que pregunta el tribunal del INAP. Céntrate en: ${(x.clave || []).join(' / ')}. Menciona las trampas habituales: ${(x.trampas || []).slice(0, 6).join(' / ')}. ${base}`;
    if (kind === 'test') return `Hazme un test de 15 preguntas ${nm} al estilo del INAP para la oposición TAI: 4 opciones, una sola correcta, penalización de −1/3. Pregúntame de una en una, espera mi respuesta, corrígeme explicando por qué es correcta y por qué fallan las demás, y al final dame la nota y lo que debo repasar. ${base}`;
    if (kind === 'cards') return `Genera 30 tarjetas de estudio ${nm} (pregunta corta → respuesta corta) con los datos que más pregunta el tribunal: plazos, artículos, órganos, cifras, siglas, comandos y diferencias entre conceptos parecidos. ${base}`;
    if (kind === 'guia') return `Elabora una guía de estudio ${nm}: un mapa mental en esquema jerárquico, un cuadro comparativo de los conceptos que se confunden, las 10 cosas que más pregunta el tribunal y 5 reglas mnemotécnicas. ${base}`;
    if (kind === 'fallos') return `He fallado estas preguntas de la oposición TAI${k ? ` (${temaName(k)})` : ''}. Para cada una explícame por qué la respuesta correcta lo es, por qué las otras opciones son incorrectas y qué regla debo recordar. Al final hazme 5 preguntas nuevas parecidas para comprobar que lo he entendido. ${base}\n\n${extra}`;
    return '';
  }
  const fallosText = (qs) => qs.slice(0, 25).map((q, i) => `${i + 1}. ${q.q}\n${q.o.map((o, j) => `   ${L[j]}) ${o}`).join('\n')}\n   Correcta: ${L[q.c]}`).join('\n\n');
  function nlmOpen(prompt, okMsg) {
    const list = nlmList(); const sel = $('[data-nlm-sel]'); const n = list[sel ? +sel.value : (S.cfg.nlmSel || 0)] || list[0];
    const copied = prompt ? copyText(prompt) : Promise.resolve(true);
    if (n) window.open(n.u, '_blank', 'noopener,noreferrer');
    copied.then((ok) => { if (ok) toast(okMsg || 'Orden copiada. Pégala en NotebookLM.'); else openSheet('Copia esta orden en NotebookLM', `<textarea readonly style="min-height:240px">${esc(prompt)}</textarea>`); });
    if (!n) toast('Añade tu cuaderno de NotebookLM en Ajustes.');
  }
  function nlmAction(kind, k) {
    if (kind === 'src') { const tp = TMAP[k]; download(`TAI_tema_${tp.b}_${tp.t}.md`, temaMarkdown(k)); toast('Tema descargado: súbelo a NotebookLM como fuente (Añadir fuente → Subir).'); return; }
    if (kind === 'copy') { copyText(temaMarkdown(k)).then((ok) => toast(ok ? 'Tema copiado: en NotebookLM, Añadir fuente → Texto copiado.' : 'No se pudo copiar; usa «Descargar tema».')); return; }
    if (kind === 'fallos') { nlmOpen(nlmPrompt('fallos', k, fallosText(temaFallos(k))), 'Tus fallos y la orden están copiados. Pégalos en el chat de NotebookLM.'); return; }
    nlmOpen(nlmPrompt(kind, k), kind === 'audio' ? 'Orden copiada. En NotebookLM: Resumen en audio → Personalizar → pégala.' : 'Orden copiada. Pégala en el chat de NotebookLM.');
  }

  /* =========================================================== Vista: Tests */
  let exFilter = 'all';
  const bestFor = (e) => { const h = S.hist.filter((x) => (x.tipo === 'oficial' || x.tipo === 'oficial1') && String(x.tit || '').startsWith(e.titulo + ' ·')); return h.length ? Math.max(...h.map((x) => x.nota / 10)) : null; };
  let bld = { blqs: ['I', 'II', 'III', 'IV'], tema: '', origin: 'all', n: 20, mode: 'study', sups: false };
  function vTests() {
    const dq = dueIds().length;
    const ofs = SUPS.filter((s) => s.id.startsWith('OF-'));
    view().innerHTML = `
      <header class="page-head">
        <p class="eyebrow">Ejercicio único · 120 minutos</p>
        <h1>Tests y simulacros</h1>
        <p>${esc(PRG.examen.notas)}</p>
      </header>
      <div class="grid c2">
        <section class="card pad-lg" aria-labelledby="simTit">
          <p class="eyebrow">Recomendado cada semana</p>
          <h2 id="simTit">Simulacro completo</h2>
          <p class="small muted">80 preguntas repartidas como en los últimos exámenes (I: ${PRG.reparto.I} · II: ${PRG.reparto.II} · III: ${PRG.reparto.III} · IV: ${PRG.reparto.IV}) + un supuesto práctico oficial de 20 preguntas. Nota sobre 100 con mínimo de 25 por parte.</p>
          <fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="label" style="margin-bottom:6px">Supuesto de la 2.ª parte</legend>
            <div class="chips"><label class="chip"><input type="radio" name="simSup" value="IV" checked> Sistemas (II + IV)</label><label class="chip"><input type="radio" name="simSup" value="III"> Desarrollo (II + III)</label></div></fieldset>
          <button class="btn" type="button" data-act="sim">${ico('clock', 'sm')} Empezar simulacro de 120 min</button>
        </section>
        <section class="card pad-lg" aria-labelledby="repTit">
          <p class="eyebrow">Repetición espaciada</p>
          <h2 id="repTit">Repaso inteligente</h2>
          <p class="small muted">${dq ? `Tienes <b>${dq}</b> preguntas pendientes: tus fallos y las que tocan repasar hoy (intervalos de 1, 3, 7, 15 y 30 días).` : 'No tienes repasos pendientes hoy. Cada pregunta que respondas entra en tu calendario de repaso.'}</p>
          <button class="btn ${dq ? '' : 'secondary'}" type="button" data-act="repaso" ${dq ? '' : 'disabled'}>${ico('repeat', 'sm')} Repasar ${dq ? Math.min(dq, 30) : ''} preguntas</button>
        </section>
      </div>

      <div class="section-title"><h2>Test a medida</h2></div>
      <section class="card pad-lg" aria-label="Configurador de test">
        <div class="grid c2">
          <div class="field"><span class="label">Bloques</span><div class="chips" role="group" aria-label="Bloques">${BLQS.map((b) => `<button type="button" class="chip" data-bb="${b}" aria-pressed="${bld.blqs.includes(b)}">Bloque ${b}</button>`).join('')}</div></div>
          <label class="field"><span>Tema concreto (opcional)</span><select id="bTema"><option value="">Todos los temas de los bloques elegidos</option>${BLQS.map((b) => `<optgroup label="Bloque ${b}">${TEMAS.filter((x) => x.b === b).map((x) => `<option value="${x.key}" ${bld.tema === x.key ? 'selected' : ''}>${x.b}.${x.t} ${esc(x.tit)} (${(byTema[x.key] || []).length})</option>`).join('')}</optgroup>`).join('')}</select></label>
          <label class="field"><span>Origen de las preguntas</span><select id="bOrigin">
            <option value="all">Todas (oficiales INAP + propias)</option><option value="of">Solo oficiales INAP 2018-2025</option><option value="own">Solo banco propio</option><option value="new">Solo las que nunca he respondido</option><option value="due">Solo fallos y repasos pendientes</option></select></label>
          <label class="field"><span>Convocatorias</span><select id="bTurno"><option value="all">Ingreso libre + promoción interna (sin repetidas)</option><option value="LI">Solo ingreso libre</option></select></label>
          <label class="field"><span>Número de preguntas</span><select id="bN">${[10, 20, 40, 60, 80].map((n) => `<option ${bld.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <label class="field"><span>Modo</span><select id="bMode"><option value="study">Estudio: corrección y explicación al momento</option><option value="exam">Examen: cronómetro y penalización −1/3 al final</option></select></label>
          <label class="check"><input type="checkbox" id="bSups" ${bld.sups ? 'checked' : ''}> Incluir preguntas de supuestos prácticos</label>
        </div>
        <p class="small muted" style="margin:4px 0 0">Sin repetidas: ${DUPS} preguntas de promoción interna son idénticas a otras de ingreso libre; se cuentan una sola vez con la versión de ingreso libre. La elección de convocatorias se aplica también al simulacro y al test rápido.</p>
        <div class="row" style="margin-top:8px"><button class="btn" type="button" data-act="build">${ico('play', 'sm')} Generar test</button><span class="small muted" id="bAvail" aria-live="polite"></span></div>
      </section>

      <div class="section-title"><h2>Exámenes oficiales INAP 2018-2025</h2><span class="small muted">Plantillas definitivas · ingreso libre y promoción interna</span></div>
      <div class="chips" role="group" aria-label="Filtrar exámenes por convocatoria" style="margin-bottom:12px">
        ${[['all', `Todos (${EXAMS.length})`], ['LI', `Ingreso libre · 80 preguntas · −1/3 (${EXAMS.filter((e) => e.turno === 'LI').length})`], ['PI', `Promoción interna · 50 preguntas · −1/4 (${EXAMS.filter((e) => e.turno === 'PI').length})`]].map(([v, l]) => `<button class="chip" type="button" data-exf="${v}" aria-pressed="${exFilter === v}">${l}</button>`).join('')}
      </div>
      <div class="list" id="exList">
        ${EXAMS.filter((e) => exFilter === 'all' || e.turno === exFilter).map((e) => { const main = e.preguntas.filter((p) => !p.reserva).length; const best = bestFor(e); return `
          <div class="list-item" style="flex-wrap:wrap">
            <span class="grow"><span class="title">${turnoTag(e.turno)} ${esc(e.titulo)}</span><br><span class="small muted">${main} preguntas + ${e.preguntas.length - main} de reserva · penalización −1/${Math.round(1 / (e.pen || 1 / 3))} · supuestos de Desarrollo y Sistemas${e.nota ? ` · ${esc(e.nota)}` : ''} · ${best != null ? `<b>tu mejor nota: ${best.toFixed(1).replace('.', ',')}</b>` : 'sin intentos'}</span></span>
            <div class="row">
              <label class="sr-only" for="sup-${esc(e.id)}">Supuesto</label>
              <select id="sup-${esc(e.id)}" style="width:auto;min-height:36px;padding:4px 8px"><option value="IV">Supuesto Sistemas</option><option value="III">Supuesto Desarrollo</option></select>
              <button class="btn sm" type="button" data-act="oficial" data-id="${esc(e.id)}">Examen completo</button>
              <button class="btn secondary sm" type="button" data-act="oficial1" data-id="${esc(e.id)}">Solo 1.ª parte</button>
            </div>
          </div>`; }).join('')}
      </div>

      <div class="section-title"><h2>Supuestos prácticos</h2><span class="small muted">${ofs.length} oficiales + ${SUPS.length - ofs.length} de elaboración propia</span></div>
      <div class="list">
        ${SUPS.map((s) => `<div class="list-item" style="flex-wrap:wrap">${blqPill(s.b)}<span class="grow"><span class="title">${esc(s.titulo)}</span><br><span class="small muted">${s.preguntas.length} preguntas · ${s.id.startsWith('OF-') ? 'oficial INAP' : 'elaboración propia'}</span></span><div class="row"><button class="btn ghost sm" type="button" data-act="supread" data-id="${esc(s.id)}">${ico('eye', 'sm')} Leer enunciado</button><button class="btn sm" type="button" data-act="sup" data-id="${esc(s.id)}">Practicar (${s.min || Math.round((s.n || 20) * 1.5)} min)</button></div></div>`).join('')}
      </div>

      <details class="card" style="margin-top:24px"><summary>Importar un examen propio en formato JSON</summary>
        <p class="small muted">Formato: {"titulo":"Mi examen","preguntas":[{"q":"…","o":["…","…","…","…"],"c":0,"b":"IV","t":7,"e":"explicación opcional"}]}. Se guarda solo en este dispositivo.</p>
        <textarea id="impTxt" spellcheck="false" style="font-family:var(--mono);font-size:.85rem"></textarea>
        <div class="row" style="margin-top:8px"><button class="btn secondary" type="button" data-act="import">Importar</button>${S.extra.length ? `<span class="small muted">Importados: ${S.extra.map((x) => esc(x.titulo)).join(', ')}</span>` : ''}</div>
      </details>`;
    $('#bOrigin').value = bld.origin; $('#bMode').value = bld.mode; $('#bTurno').value = S.cfg.turno === 'LI' ? 'LI' : 'all';
    $('#bTurno').addEventListener('change', () => { S.cfg.turno = $('#bTurno').value; save('cfg'); });
    const upd = () => { bld.tema = $('#bTema').value; bld.origin = $('#bOrigin').value; bld.n = +$('#bN').value; bld.mode = $('#bMode').value; bld.sups = $('#bSups').checked; $('#bAvail').textContent = `${buildPool().length} preguntas disponibles con estos filtros`; };
    ['#bTema', '#bOrigin', '#bN', '#bMode', '#bSups', '#bTurno'].forEach((s) => $(s).addEventListener('change', upd)); upd();
  }
  function buildPool() {
    const due = bld.origin === 'due' ? new Set(dueIds()) : null;
    return Q.filter((q) => {
      if (q.dupOf) return false;
      if (S.cfg.turno === 'LI' && q.turno === 'PI') return false;
      if (!bld.sups && q.sup) return false;
      if (bld.tema) { if (q.b + '-' + q.t !== bld.tema) return false; }
      else if (!bld.blqs.includes(q.b)) return false;
      if (bld.origin === 'of' && q.origen !== 'oficial') return false;
      if (bld.origin === 'own' && q.origen === 'oficial') return false;
      if (bld.origin === 'new' && S.srs[q.id]) return false;
      if (due && !due.has(q.id)) return false;
      return true;
    });
  }

  /* =========================================================== Motor de examen */
  let EX = null, tick = null, saveTmr = null;
  const partSet = (qs, parte, target) => {
    // Las preguntas de reserva solo puntúan para cubrir las anuladas (hasta el número objetivo)
    const main = qs.filter((q) => !q.reserva), res = qs.filter((q) => q.reserva);
    const need = Math.max(0, target - main.length);
    return main.map((q) => ({ ...q, parte, scored: true })).concat(res.map((q, i) => ({ ...q, parte, scored: i < need })));
  };
  const supQs = (s) => partSet(s.preguntas.map((p, i) => QMAP[p.id || `${s.id}-${i}`]).filter(Boolean), 2, s.n || 20);
  const supImgs = (s) => (s.img || []).length ? `<p class="small muted" style="margin:12px 0 0">Figuras del enunciado original:</p>${s.img.map((im) => `<figure class="sup-fig"><img src="${esc(im.src)}" alt="${esc(im.alt || '')}"><figcaption class="tiny muted">${esc(im.alt || '')}</figcaption></figure>`).join('')}` : '';
  function launch({ tipo, tit, qs, secs = 0, inst = false, sups = [], pen = 1 / 3 }) {
    if (!qs.length) { alertDlg('No hay preguntas disponibles con esa selección.'); return; }
    EX = { tipo, tit, pen, qs, ans: Array(qs.length).fill(null), flag: Array(qs.length).fill(false), doubt: Array(qs.length).fill(false), struck: qs.map(() => [false, false, false, false]), i: 0, inst, end: secs ? Date.now() + secs * 1000 : 0, secs, started: Date.now(), sups, shown: Array(qs.length).fill(false) };
    openExam();
  }
  function persistNow() { clearTimeout(saveTmr); if (EX) LS.set('session', { ...EX, qs: EX.qs.map((q) => ({ id: q.id, parte: q.parte, scored: q.scored, ot: q.o })), saved: Date.now() }); }
  function persistExam() { clearTimeout(saveTmr); saveTmr = setTimeout(persistNow, 250); }
  function restoreExam(d) {
    const qs = d.qs.map((x) => QMAP[x.id] ? { ...QMAP[x.id], parte: x.parte, scored: x.scored } : null);
    if (qs.some((q) => !q)) { LS.del('session'); return false; }
    // Si el banco cambió el orden de las opciones, se reubican las respuestas por su texto; si no se puede, la pregunta queda en blanco.
    const ans = d.ans.slice(), struck = (d.struck || qs.map(() => [false, false, false, false])).map((r) => r.slice());
    qs.forEach((q, k) => {
      const ot = d.qs[k].ot;
      if (ot && ot.join('\u241f') === q.o.join('\u241f')) return;
      if (!ot && q.origen !== 'propia') return;
      const map = (i) => (ot && i !== null && i !== undefined ? q.o.indexOf(ot[i]) : -1);
      if (ans[k] !== null) { const n = map(ans[k]); ans[k] = n >= 0 ? n : null; }
      const prev = struck[k] || []; struck[k] = q.o.map(() => false); prev.forEach((v, i) => { const n = map(i); if (v && n >= 0) struck[k][n] = true; });
    });
    const paused = Date.now() - d.saved;
    EX = { ...d, ans, struck, qs, end: d.end ? d.end + paused : 0 }; delete EX.saved;
    openExam(); return true;
  }
  function openExam() {
    closeSheet();
    const el = $('#exam'); el.hidden = false; document.body.style.overflow = 'hidden';
    el.innerHTML = `
      <header class="exam-top"><div class="exam-top-in">
        <button class="iconbtn" type="button" data-ex="quit" aria-label="Salir del test">${ico('x')}</button>
        <div style="flex:1;min-width:0"><div class="exam-title" id="exTit">${esc(EX.tit)}</div><div class="exam-sub" id="exSub"></div></div>
        <span class="timer" id="exTimer" role="timer" aria-live="off">${ico('clock', 'sm')}<span></span></span>
        <button class="btn sm" type="button" data-ex="finish">${EX.inst ? 'Terminar' : 'Entregar'}</button>
      </div><div class="exam-bar"><i id="exBar" style="width:0"></i></div></header>
      <div class="exam-grid">
        <main><div id="exCtx" class="ctxbox"></div><div class="qcard" id="exQ" aria-live="polite"></div>
          <div class="exam-actions" id="exAct"></div></main>
        <aside class="qside card" aria-label="Mapa de preguntas"><div class="row between"><b>Mapa</b><span class="small muted" id="exMapStats"></span></div><div class="qmap" id="exMap" style="margin-top:10px"></div>
          <div class="qmap-legend"><span>Azul: respondida · Punto ámbar: marcada · Borde discontinuo: dudosa</span><span>Teclado: A-D o 1-4 responder · ← → navegar · M marcar</span></div></aside>
      </div>
      <nav class="exam-dock" aria-label="Navegación del test"><button class="btn secondary" type="button" data-ex="prev">${ico('left', 'sm')} Anterior</button><button class="btn secondary" type="button" data-ex="map">${ico('list', 'sm')} Mapa</button><button class="btn" type="button" data-ex="next">Siguiente ${ico('right', 'sm')}</button></nav>`;
    clearInterval(tick);
    const tEl = $('#exTimer span');
    const upd = () => {
      if (!EX) return;
      if (EX.end) { const r = EX.end - Date.now(); tEl.textContent = fmtDur(Math.max(0, r)); $('#exTimer').classList.toggle('low', r < 5 * MIN); if (r <= 0) { clearInterval(tick); finishExam(true); } else if (Math.abs(r - 5 * MIN) < 600) toast('Quedan 5 minutos.'); }
      else tEl.textContent = fmtDur(Date.now() - EX.started);
    };
    upd(); tick = setInterval(upd, 1000);
    drawQ();
  }
  function drawQ() {
    const q = EX.qs[EX.i], a = EX.ans[EX.i], shown = EX.inst && a !== null;
    const done = EX.ans.filter((x) => x !== null).length;
    $('#exSub').textContent = `Pregunta ${EX.i + 1} de ${EX.qs.length} · ${done} respondidas`;
    $('#exBar').style.width = (done / EX.qs.length) * 100 + '%';
    $('#exMapStats').textContent = `${done}/${EX.qs.length}`;
    const sup = q.sup ? SMAP[q.sup] : null;
    const prevSup = EX.i > 0 ? EX.qs[EX.i - 1].sup : null;
    $('#exCtx').innerHTML = sup ? `<details ${prevSup !== q.sup || EX.qs.length <= 25 ? 'open' : ''}><summary>Enunciado del supuesto: ${esc(sup.titulo)}</summary><div class="card" style="white-space:pre-line">${esc(sup.contexto)}</div>${supImgs(sup)}</details>` : '';
    const meta = [q.parte ? (q.parte === 1 ? '1.ª parte' : '2.ª parte · supuesto') : '', q.b && q.t ? `Tema ${q.b}.${q.t}` : q.b ? `Bloque ${q.b}` : '', q.origen === 'oficial' ? esc(q.src) : q.origen === 'propia' ? 'Pregunta propia' : esc(q.src || ''), q.reserva ? (q.scored ? 'Reserva (puntúa)' : 'Reserva (no puntúa)') : ''].filter(Boolean);
    $('#exQ').innerHTML = `
      <div class="qmeta">${q.b ? blqPill(q.b) : ''}${meta.map((m) => `<span>${m}</span>`).join('<span aria-hidden="true">·</span>')}${EX.flag[EX.i] ? `<span class="tag warn">${ico('flag', 'sm')} Marcada</span>` : ''}</div>
      <h2 class="qtext" id="qText">${esc(q.q)}</h2>
      ${q.leg_aviso ? `<div class="notice warn small" style="margin-bottom:12px">${esc(q.leg_aviso)}</div>` : ''}
      <div class="opts" role="group" aria-labelledby="qText">
        ${q.o.map((o, k) => { const st = EX.struck[EX.i][k]; let cls = 'opt'; if (shown && k === q.c) cls += ' correct'; else if (shown && k === a) cls += ' wrong'; if (st && !shown) cls += ' struck'; return `<div class="opt-row"><button class="${cls}" type="button" data-opt="${k}" aria-pressed="${!shown && a === k}" ${shown ? 'disabled' : ''}><span class="letter">${L[k]}</span><span class="txt">${esc(o)}</span></button>${!shown ? `<button class="strike" type="button" data-strike="${k}" aria-pressed="${st}" aria-label="Tachar opción ${L[k]}" title="Tachar para descartar">${ico('x', 'sm')}</button>` : ''}</div>`; }).join('')}
      </div>
      ${shown ? `<div class="feedback ${a === q.c ? 'ok' : 'ko'}" role="status"><b>${a === q.c ? '¡Correcta!' : `Incorrecta. La respuesta es la ${L[q.c]}.`}</b>${esc(q.e || '')}${q.b && q.t ? `<div style="margin-top:8px"><button class="btn ghost sm" type="button" data-ex="tema" data-k="${q.b}-${q.t}">${ico('book', 'sm')} Repasar el tema ${q.b}.${q.t} sin salir</button></div>` : ''}</div>` : ''}`;
    $('#exAct').innerHTML = `
      <button class="btn secondary" type="button" data-ex="prev" ${EX.i === 0 ? 'disabled' : ''}>${ico('left', 'sm')} Anterior</button>
      <button class="btn secondary" type="button" data-ex="flag" aria-pressed="${EX.flag[EX.i]}">${ico('flag', 'sm')} ${EX.flag[EX.i] ? 'Desmarcar' : 'Marcar'}</button>
      ${!EX.inst ? `<button class="btn secondary" type="button" data-ex="doubt" aria-pressed="${EX.doubt[EX.i]}">${EX.doubt[EX.i] ? 'Quitar dudosa' : 'Dudosa'}</button><button class="btn secondary" type="button" data-ex="blank" ${a === null ? 'disabled' : ''}>Dejar en blanco</button>` : ''}
      <span class="sp"></span>
      <button class="btn" type="button" data-ex="next">${EX.i === EX.qs.length - 1 ? (EX.inst ? 'Terminar' : 'Revisar y entregar') : 'Siguiente'} ${ico('right', 'sm')}</button>`;
    $('#exMap').innerHTML = EX.qs.map((it, k) => { const ak = EX.ans[k]; let c = ''; if (ak !== null) c = EX.inst ? (ak === it.c ? 'ok' : 'ko') : 'ans'; return `<button type="button" class="${c}${k === EX.i ? ' cur' : ''}${EX.flag[k] ? ' flag' : ''}${EX.doubt[k] ? ' doubt' : ''}${it.reserva ? ' res' : ''}" data-go="${k}" aria-label="Pregunta ${k + 1}${ak !== null ? ', respondida' : ''}${EX.flag[k] ? ', marcada' : ''}"${k === EX.i ? ' aria-current="step"' : ''}>${k + 1}</button>`; }).join('');
    persistExam();
  }
  function examGo(i) { if (!EX) return; EX.i = Math.max(0, Math.min(EX.qs.length - 1, i)); drawQ(); $('#exam').scrollTo({ top: 0 }); }
  function answer(k) {
    if (!EX) return; const q = EX.qs[EX.i];
    if (EX.inst) { if (EX.ans[EX.i] !== null) return; EX.ans[EX.i] = k; record(q, k === q.c); save('stats', 'fallos', 'srs'); }
    else EX.ans[EX.i] = EX.ans[EX.i] === k ? null : k;
    drawQ();
  }
  async function finishExam(auto = false) {
    if (!EX) return;
    if (!auto && !EX.inst) {
      const b = EX.ans.filter((x) => x === null).length, f = EX.flag.filter(Boolean).length;
      if (!(await confirmDlg(`${b ? `Te quedan ${plural(b, 'pregunta', 'preguntas')} en blanco. ` : ''}${f ? `Tienes ${plural(f, 'marcada', 'marcadas')} para revisar. ` : ''}¿Entregar el examen?`, 'Entregar', 'Seguir'))) return;
    }
    clearInterval(tick);
    const ex = EX; EX = null; LS.del('session');
    if (!ex.inst) { ex.qs.forEach((q, k) => { if (ex.ans[k] !== null) record(q, ex.ans[k] === q.c); }); save('stats', 'fallos', 'srs'); }
    showResults(ex, auto);
  }
  function score(ex, filter) {
    const idx = ex.qs.map((_, k) => k).filter((k) => filter(ex.qs[k]));
    const A = idx.filter((k) => ex.ans[k] === ex.qs[k].c).length, E = idx.filter((k) => ex.ans[k] !== null && ex.ans[k] !== ex.qs[k].c).length;
    const n = idx.length, B = n - A - E, net = A - E * (ex.pen || 1 / 3);
    return { n, A, E, B, net, n50: n ? Math.max(0, (net / n) * 50) : 0, n10: n ? Math.max(0, (net / n) * 10) : 0 };
  }
  function showResults(ex, auto) {
    const el = $('#exam');
    const elapsed = Date.now() - ex.started;
    const scored = (q) => q.scored !== false;
    const hasP2 = ex.qs.some((q) => q.parte === 2), hasP1 = ex.qs.some((q) => q.parte === 1);
    let head = '';
    let notaHist = null;
    if (hasP1 && hasP2) {
      const p1 = score(ex, (q) => q.parte === 1 && scored(q)), p2 = score(ex, (q) => q.parte === 2 && scored(q)), tot = p1.n50 + p2.n50;
      const ok1 = p1.n50 >= 25, ok2 = p2.n50 >= 25;
      notaHist = { nota: tot, p1: p1.n50, p2: p2.n50 };
      head = `<div class="notice ${ok1 && ok2 ? 'ok' : 'ko'}" style="margin-bottom:16px"><b>${ok1 && ok2 ? 'Superarías las dos partes (≥ 25/50 en cada una).' : `No alcanzarías el mínimo en ${!ok1 && !ok2 ? 'ninguna de las dos partes' : !ok1 ? 'la primera parte' : 'la segunda parte'}.`}</b> El aprobado con plaza depende además de la nota de corte que resulte del proceso.</div>
        <div class="grid c3">
          <div class="card kpi"><span>Nota total</span><b>${tot.toFixed(2)} <small class="muted" style="font-size:1rem">/ 100</small></b><span>Tiempo: ${fmtDur(elapsed)}</span></div>
          <div class="card kpi"><span>1.ª parte · cuestionario</span><b style="color:${ok1 ? 'var(--ok)' : 'var(--ko)'}">${p1.n50.toFixed(2)} / 50</b><span>${p1.A} aciertos · ${p1.E} fallos · ${p1.B} en blanco · neto ${p1.net.toFixed(2)}</span></div>
          <div class="card kpi"><span>2.ª parte · supuesto</span><b style="color:${ok2 ? 'var(--ok)' : 'var(--ko)'}">${p2.n50.toFixed(2)} / 50</b><span>${p2.A} aciertos · ${p2.E} fallos · ${p2.B} en blanco · neto ${p2.net.toFixed(2)}</span></div>
        </div>`;
    } else {
      const p = score(ex, scored);
      const big = hasP2 || ex.tipo === 'oficial1' ? `${p.n50.toFixed(2)} <small class="muted" style="font-size:1rem">/ 50</small>` : `${p.n10.toFixed(2)} <small class="muted" style="font-size:1rem">/ 10</small>`;
      if (ex.tipo === 'oficial1' || ex.tipo === 'sup') notaHist = { nota: p.n50 * 2, parcial: ex.tipo };
      head = `<div class="grid c3">
        <div class="card kpi"><span>Nota${ex.inst ? '' : ` (con −1/${Math.round(1 / (ex.pen || 1 / 3))})`}</span><b>${big}</b><span>${p.A} aciertos · ${p.E} fallos · ${p.B} en blanco</span></div>
        <div class="card kpi"><span>Porcentaje de acierto</span><b>${p.n ? Math.round((p.A / p.n) * 100) : 0} %</b><span>Neto: ${p.net.toFixed(2)} de ${p.n}</span></div>
        <div class="card kpi"><span>Tiempo</span><b>${fmtDur(elapsed)}</b><span>${(elapsed / 1000 / Math.max(1, ex.qs.length)).toFixed(0)} s por pregunta</span></div></div>`;
    }
    if (notaHist && !ex.inst) { S.hist.push({ tipo: ex.tipo, tit: ex.tit, fecha: Date.now(), ...notaHist }); S.hist = S.hist.slice(-100); save('hist'); }
    const dIdx = ex.qs.map((_, k) => k).filter((k) => ex.doubt[k] && ex.ans[k] !== null);
    const dA = dIdx.filter((k) => ex.ans[k] === ex.qs[k].c).length, dE = dIdx.length - dA, dNet = dA - dE * (ex.pen || 1 / 3);
    const temaRows = TEMAS.map((t) => { const s = score(ex, (q) => q.b === t.b && String(q.t) === String(t.t)); return s.n ? { t, s } : null; }).filter(Boolean).sort((a, b) => a.s.A / a.s.n - b.s.A / b.s.n);
    const failed = ex.qs.filter((q, k) => ex.ans[k] !== null && ex.ans[k] !== q.c);
    el.innerHTML = `
      <header class="exam-top"><div class="exam-top-in"><button class="iconbtn" type="button" data-ex="close" aria-label="Cerrar resultados">${ico('x')}</button><div style="flex:1"><div class="exam-title">Resultados</div><div class="exam-sub">${esc(ex.tit)}</div></div></div></header>
      <div class="main" style="max-width:1100px;padding-bottom:48px">
        <h1>${auto ? 'Tiempo agotado. ' : ''}Resultados del test</h1>
        ${head}
        ${dIdx.length ? `<div class="notice ${dNet >= 0 ? 'ok' : 'warn'}" style="margin-top:16px"><b>Estrategia en dudosas:</b> arriesgaste en ${dIdx.length} (${dA} aciertos, ${dE} fallos): balance neto ${dNet >= 0 ? '+' : ''}${dNet.toFixed(2)} puntos. ${dNet >= 0 ? 'Tu criterio para arriesgar está sumando.' : 'Arriesga solo si descartas al menos dos opciones.'}</div>` : ''}
        ${temaRows.length ? `<h2 style="margin-top:24px">Rendimiento por tema</h2><div class="table-wrap"><table><thead><tr><th>Tema</th><th class="num">Preg.</th><th class="num">Aciertos</th><th class="num">Fallos</th><th class="num">%</th><th></th></tr></thead><tbody>${temaRows.map(({ t, s }) => { const pc = Math.round((s.A / s.n) * 100); return `<tr><td>${blqPill(t.b)} ${t.b}.${t.t} ${esc(t.tit)}</td><td class="num">${s.n}</td><td class="num">${s.A}</td><td class="num">${s.E}</td><td class="num"><b style="color:${pc < 60 ? 'var(--ko)' : pc < 80 ? 'var(--warn)' : 'var(--ok)'}">${pc}</b></td><td><a href="#/temario/${t.key}" data-ex="close">Repasar</a></td></tr>`; }).join('')}</tbody></table></div>` : ''}
        <div class="row" style="margin:20px 0">
          <button class="btn" type="button" data-ex="close">Volver</button>
          ${failed.length ? `<button class="btn secondary" type="button" data-ex="retry">${ico('repeat', 'sm')} Repetir mis ${failed.length} fallos</button><button class="btn secondary" type="button" data-ex="nlm">${ico('ext', 'sm')} Explicar mis fallos con NotebookLM</button>` : ''}
        </div>
        <h2>Revisión pregunta a pregunta</h2>
        <div class="chips" role="group" aria-label="Filtrar revisión" style="margin-bottom:12px">
          ${[['all', 'Todas', ex.qs.length], ['ko', 'Fallos', failed.length], ['blank', 'En blanco', ex.ans.filter((x) => x === null).length], ['doubt', 'Dudosas', ex.doubt.filter(Boolean).length], ['flag', 'Marcadas', ex.flag.filter(Boolean).length]].map(([v, l, n], i) => `<button class="chip" type="button" data-rf="${v}" aria-pressed="${i === 0}">${l} (${n})</button>`).join('')}
        </div>
        <div id="revList" class="stack"></div>
      </div>`;
    el.scrollTo({ top: 0 });
    const drawRev = (f) => {
      const items = ex.qs.map((q, k) => ({ q, k, a: ex.ans[k] })).filter(({ q, k, a }) => f === 'ko' ? a !== null && a !== q.c : f === 'blank' ? a === null : f === 'doubt' ? ex.doubt[k] : f === 'flag' ? ex.flag[k] : true);
      $('#revList').innerHTML = items.length ? items.map(({ q, k, a }) => `<article class="qcard"><div class="qmeta"><b>#${k + 1}</b>${q.b ? blqPill(q.b) : ''}${q.b && q.t ? `<span>Tema ${q.b}.${q.t}</span>` : ''}<span>${a === null ? 'En blanco' : a === q.c ? '<span class="tag ok">Acierto</span>' : '<span class="tag ko">Fallo</span>'}</span>${q.scored === false ? '<span class="tag">Reserva sin puntuar</span>' : ''}</div><h3 class="qtext" style="font-size:1rem">${esc(q.q)}</h3><div class="opts">${q.o.map((o, j) => `<div class="opt ${j === q.c ? 'correct' : a === j ? 'wrong' : ''}" style="cursor:default"><span class="letter">${L[j]}</span><span>${esc(o)}</span></div>`).join('')}</div>${q.e ? `<div class="feedback ok" style="background:var(--surface-2);border-color:var(--line-2)">${esc(q.e)}</div>` : ''}</article>`).join('') : '<p class="empty">No hay preguntas en este filtro.</p>';
    };
    drawRev('all');
    el.onclick = (e) => {
      const rf = e.target.closest('[data-rf]'); if (rf) { $$('[data-rf]', el).forEach((c) => c.setAttribute('aria-pressed', c === rf)); drawRev(rf.dataset.rf); return; }
      const b = e.target.closest('[data-ex]'); if (!b) return;
      if (b.dataset.ex === 'close') { closeExam(); if (b.tagName !== 'A') route(); }
      if (b.dataset.ex === 'nlm') nlmOpen(nlmPrompt('fallos', null, fallosText(failed)), 'Tus fallos y la orden están copiados. Pégalos en el chat de NotebookLM.');
      if (b.dataset.ex === 'retry') launch({ tipo: 'retry', tit: 'Repetición de fallos', qs: shuffle(failed.map((q) => ({ ...q, parte: undefined, scored: true }))), inst: true });
    };
  }
  function closeExam() { clearInterval(tick); const el = $('#exam'); el.hidden = true; el.innerHTML = ''; el.onclick = null; document.body.style.overflow = ''; }

  // Lanzadores
  function startSim(supB) {
    const pool = Q.filter((q) => !q.sup && q.b && uniq(q) && !(S.cfg.turno === 'LI' && q.turno === 'PI'));
    const used = new Set(); let qs = [];
    for (const b of BLQS) { const take = shuffle(pool.filter((q) => q.b === b)).slice(0, PRG.reparto[b]); take.forEach((q) => used.add(q.id)); qs = qs.concat(take); }
    if (qs.length < 80) qs = qs.concat(shuffle(pool.filter((q) => !used.has(q.id))).slice(0, 80 - qs.length));
    qs = shuffle(qs).slice(0, 80).map((q) => ({ ...q, parte: 1, scored: true, reserva: false }));
    const cand = SUPS.filter((s) => s.b === supB && (s.n || 20) === 20 && s.preguntas.length >= 20);
    const s = shuffle(cand)[0];
    launch({ tipo: 'sim', tit: `Simulacro completo · supuesto ${supB === 'IV' ? 'Sistemas' : 'Desarrollo'}`, qs: qs.concat(supQs(s)), secs: PRG.examen.minutos * 60, sups: [s.id] });
  }
  function startOficial(id, supB, onlyP1) {
    const e = EXAMS.find((x) => x.id === id); if (!e) return;
    const p1 = partSet(e.preguntas.map((_, i) => QMAP[`OF-${e.id}-${i}`]).filter(Boolean), 1, e.n1 || 80);
    if (onlyP1) { launch({ tipo: 'oficial1', tit: `${e.titulo} · 1.ª parte`, pen: e.pen || 1 / 3, qs: p1, secs: (e.min1 || Math.round((e.n1 || 80) * 90 / 80)) * 60 }); return; }
    const s = SMAP[`OF-${e.id}-${supB}`] || SUPS.find((x) => x.b === supB && (x.n || 20) === 20);
    launch({ tipo: 'oficial', tit: `${e.titulo} · examen completo`, pen: e.pen || 1 / 3, qs: p1.concat(s ? supQs(s) : []), secs: (e.minTotal || (e.min1 && s && s.min ? e.min1 + s.min : PRG.examen.minutos)) * 60, sups: s ? [s.id] : [] });
  }
  function startSupuesto(id) { const s = SMAP[id] || SUPS[0]; if (!s) return; launch({ tipo: 'sup', tit: s.titulo, pen: s.pen || 1 / 3, qs: supQs(s), secs: (s.min || Math.round((s.n || 20) * 1.5)) * 60, sups: [s.id] }); }
  function startTema(k) { const qs = shuffle((byTema[k] || []).map((q) => ({ ...q, parte: undefined, scored: true }))); launch({ tipo: 'tema', tit: `Test · ${temaName(k)}`, qs, inst: true }); }
  function startRepaso() { const ids = new Set(dueIds()); const qs = shuffle(Q.filter((q) => ids.has(q.id))).slice(0, 30).map((q) => ({ ...q, parte: undefined, scored: true })); launch({ tipo: 'repaso', tit: 'Repaso inteligente', qs, inst: true }); }
  function startQuick() { const ids = new Set(dueIds()); const due = shuffle(Q.filter((q) => ids.has(q.id) && !q.sup)).slice(0, 8); const rest = shuffle(Q.filter((q) => !q.sup && uniq(q) && !(S.cfg.turno === 'LI' && q.turno === 'PI') && !ids.has(q.id) && q.origen === 'oficial')).slice(0, 20 - due.length); launch({ tipo: 'quick', tit: 'Test rápido', qs: shuffle(due.concat(rest)).map((q) => ({ ...q, parte: undefined, scored: true })), inst: true }); }
  function startBuild() {
    if (!bld.blqs.length && !bld.tema) { alertDlg('Elige al menos un bloque.'); return; }
    const qs = shuffle(buildPool()).slice(0, bld.n).map((q) => ({ ...q, parte: undefined, scored: true }));
    const inst = bld.mode === 'study';
    launch({ tipo: 'custom', tit: `Test a medida · ${bld.tema ? temaName(bld.tema) : 'Bloques ' + bld.blqs.join(', ')}`, qs, inst, secs: inst ? 0 : Math.round(qs.length * 72) });
  }

  /* =========================================================== Vista: Tarjetas */
  let FS = null;
  function vCards(scope) {
    if (scope) { startCards(scope); return; }
    const now = Date.now();
    const rows = TEMAS.map((x) => { const cs = cardsFor(x.key); return { x, n: cs.length, due: cs.filter((c) => fcDue(c, now)).length, nw: cs.filter(fcNew).length }; });
    const totDue = rows.reduce((a, r) => a + r.due, 0), totNew = rows.reduce((a, r) => a + r.nw, 0), tot = rows.reduce((a, r) => a + r.n, 0);
    const room = Math.max(0, S.cfg.newPerDay - newToday());
    view().innerHTML = `
      <header class="page-head"><p class="eyebrow">Repetición espaciada (algoritmo tipo SM-2)</p><h1>Tarjetas</h1>
        <p>Cada tarjeta vuelve justo antes de que la olvides. Puntúa con sinceridad: «Otra vez» la repite en 10 minutos; «Fácil» la aleja semanas.</p></header>
      <div class="grid c2">
        <section class="card pad-lg"><h2>Sesión de hoy</h2><p class="small muted">${totDue} pendientes de repaso · ${Math.min(room, totNew)} nuevas (límite diario ${S.cfg.newPerDay}) · ${tot} tarjetas en total.</p>
          <button class="btn" type="button" data-act="cards" data-scope="hoy" ${totDue + Math.min(room, totNew) ? '' : 'disabled'}>${ico('play', 'sm')} Empezar sesión</button></section>
        <section class="card pad-lg"><h2>Fuentes</h2>
          <label class="check"><input type="checkbox" id="inapCards" ${S.cfg.inapCards ? 'checked' : ''}> Incluir las preguntas oficiales INAP como tarjetas</label>
          <p class="small muted" style="margin:0">Además de las tarjetas del temario y las tuyas. Puedes crear tarjetas propias desde cada tema.</p></section>
      </div>
      <div class="section-title"><h2>Mazos por tema</h2></div>
      ${BLQS.map((b) => `<h3 class="row" style="margin:18px 0 8px">${blqPill(b)} ${esc(PRG.bloques[b].nombre)}</h3><div class="list">${rows.filter((r) => r.x.b === b).map((r) => `
        <div class="list-item deck-row"><span class="dot ${r.due ? 'bad' : r.nw === r.n ? '' : 'good'}" aria-hidden="true"></span>
          <span><span class="title">${r.x.b}.${r.x.t} · ${esc(r.x.tit)}</span><br><span class="small muted">${r.due} pendientes · ${r.nw} nuevas · ${r.n} total</span></span>
          <span class="row"><button class="btn ghost sm" type="button" data-act="newcard" data-k="${r.x.key}" aria-label="Crear tarjeta en ${esc(r.x.tit)}">${ico('plus', 'sm')}</button><button class="btn secondary sm" type="button" data-act="cards" data-scope="${r.x.key}" ${r.n ? '' : 'disabled'}>Estudiar</button></span></div>`).join('')}</div>`).join('')}`;
    $('#inapCards').addEventListener('change', (e) => { S.cfg.inapCards = e.target.checked; save('cfg'); vCards(); });
  }
  function startCards(scope) {
    const now = Date.now();
    let pool = scope === 'hoy' ? allCards() : cardsFor(scope);
    if (!pool.length && scope !== 'hoy') { history.replaceState(null, '', '#/tarjetas'); vCards(); return; }
    const due = shuffle(pool.filter((c) => fcDue(c, now)));
    const room = Math.max(0, S.cfg.newPerDay - newToday());
    const nw = pool.filter(fcNew); const ordered = scope === 'hoy' ? nw.slice(0, room) : nw.slice(0, Math.max(room, 10));
    let queue = due.concat(ordered);
    if (!queue.length && scope !== 'hoy') queue = shuffle(pool).slice(0, 20); // repaso libre si está al día
    FS = { scope, queue, i: 0, flipped: false, done: 0, again: 0 };
    drawCard();
  }
  function cardFace(c) {
    if (c.q) return { front: `${c.q.q}\n\n${c.q.o.map((o, i) => `${L[i]}) ${o}`).join('\n')}`, back: `Respuesta: ${L[c.q.c]}) ${c.q.o[c.q.c]}${c.q.e ? '\n\n' + c.q.e : ''}` };
    return { front: c.f, back: c.b };
  }
  function drawCard() {
    const c = FS.queue[FS.i];
    const scopeName = FS.scope === 'hoy' ? 'Sesión de hoy' : temaName(FS.scope);
    if (!c) {
      view().innerHTML = `<div class="fc-stage"><p class="eyebrow">${esc(scopeName)}</p><h1 tabindex="-1">${FS.done ? '¡Sesión completada!' : 'Nada pendiente ahora mismo'}</h1><p>${FS.done ? plural(FS.done, 'tarjeta repasada', 'tarjetas repasadas') + '. Vuelve mañana: la repetición espaciada funciona por constancia, no por atracón.' : 'Estás al día con tus tarjetas. Puedes estudiar un mazo concreto o crear tarjetas propias.'}</p><div class="row"><a class="btn" href="#/tarjetas">Volver a los mazos</a><a class="btn secondary" href="#/inicio">Ir al inicio</a></div></div>`;
      $('h1', view()).focus(); return;
    }
    const f = cardFace(c);
    view().innerHTML = `
      <div class="fc-stage">
        <div class="row between" style="margin-bottom:12px"><a class="btn ghost sm" href="#/tarjetas">${ico('left', 'sm')} Mazos</a><span class="small muted num">${FS.i + 1} / ${FS.queue.length}</span></div>
        <div class="progress brand" style="margin-bottom:16px"><i style="width:${(FS.i / FS.queue.length) * 100}%"></i></div>
        <h1 class="sr-only">Tarjeta ${FS.i + 1} de ${FS.queue.length}</h1>
        <button class="fc-card" type="button" id="fcCard" aria-expanded="${FS.flipped}" aria-describedby="fcHint">
          <span class="face-label">${esc(temaName(c.key))} · ${esc(c.src)}${fcNew(c) ? ' · nueva' : ''}</span>
          <span class="front">${esc(f.front)}</span>
          ${FS.flipped ? `<span class="back" aria-live="polite">${esc(f.back)}</span>` : ''}
          <span class="hint" id="fcHint">${FS.flipped ? '¿Qué tal la recordabas?' : 'Piensa la respuesta y pulsa (o barra espaciadora) para darle la vuelta'}</span>
        </button>
        ${FS.flipped ? `<div class="rate" role="group" aria-label="Puntúa tu recuerdo">
          ${[[1, 'Otra vez'], [2, 'Difícil'], [3, 'Bien'], [4, 'Fácil']].map(([r, l]) => `<button type="button" class="r${r}" data-rate="${r}"><span>${l}</span><small>${previewIv(c.id, r)}</small></button>`).join('')}
        </div><p class="tiny muted" style="text-align:center;margin-top:8px">Atajos: 1 · 2 · 3 · 4</p>` : ''}
        ${c.custom ? `<p style="text-align:center;margin-top:12px"><button class="btn ghost sm" type="button" data-act="delcard" data-id="${esc(c.custom)}">Eliminar esta tarjeta propia</button></p>` : ''}
      </div>`;
    $('#fcCard').focus();
  }
  function rateCard(r) {
    const c = FS.queue[FS.i]; if (!c || !FS.flipped) return;
    fcSchedule(c.id, r); FS.done++;
    if (r === 1) FS.queue.push(c);
    FS.i++; FS.flipped = false; drawCard();
  }
  function newCardDlg(k) {
    openSheet(`Nueva tarjeta · ${temaName(k)}`, `<form id="ncForm" class="stack"><label class="field"><span>Anverso (pregunta)</span><textarea id="ncF" required maxlength="600" style="min-height:90px"></textarea></label><label class="field"><span>Reverso (respuesta)</span><textarea id="ncB" required maxlength="1200" style="min-height:120px"></textarea></label><div class="row"><button class="btn" type="submit">Guardar tarjeta</button></div></form>`, (root) => {
      $('#ncF', root).focus();
      $('#ncForm', root).addEventListener('submit', (e) => { e.preventDefault(); const f = $('#ncF', root).value.trim(), b = $('#ncB', root).value.trim(); if (!f || !b) return; S.fcCustom.push({ id: Date.now().toString(36), key: k, f, b }); save('fcCustom'); closeSheet(); toast('Tarjeta creada.'); if (location.hash.startsWith('#/tarjetas')) vCards(); });
    });
  }

  /* =========================================================== Vista: Progreso */
  function vProgress() {
    const sims = S.hist.filter((h) => h.tipo === 'sim' || h.tipo === 'oficial');
    const tot = Object.values(S.stats).reduce((a, s) => a + s.n, 0), ok = Object.values(S.stats).reduce((a, s) => a + s.ok, 0);
    const blq = BLQS.map((b) => { const ks = TEMAS.filter((x) => x.b === b).map((x) => x.key); const n = ks.reduce((a, k) => a + ((S.stats[k] || {}).n || 0), 0), o = ks.reduce((a, k) => a + ((S.stats[k] || {}).ok || 0), 0); const rd = ks.filter((k) => S.check[k]).length; return { b, n, pc: n ? Math.round((o / n) * 100) : null, rd, t: ks.length }; });
    const cardsSeen = Object.keys(S.fc).length;
    view().innerHTML = `
      <header class="page-head"><p class="eyebrow">Todo se guarda en este dispositivo</p><h1>Progreso</h1><p>Exporta una copia de seguridad para pasar tu progreso del ordenador al móvil (o al revés).</p></header>
      <div class="grid c4">
        <div class="card kpi"><b>${tot ? Math.round((ok / tot) * 100) + ' %' : '—'}</b><span>acierto global (últimas 30 por tema)</span></div>
        <div class="card kpi"><b>${sims.length}</b><span>simulacros y exámenes completos</span></div>
        <div class="card kpi"><b>${cardsSeen}</b><span>tarjetas en repaso</span></div>
        <div class="card kpi"><b>${S.streak.days || 0}</b><span>días de racha</span></div>
      </div>
      <div class="section-title"><h2>Evolución en simulacros</h2></div>
      <div class="card">${simChart(sims)}</div>
      <div class="section-title"><h2>Por bloque</h2></div>
      <div class="grid c4">${blq.map((x) => `<div class="card"><p class="label">${blqPill(x.b)} ${esc(PRG.bloques[x.b].corto)}</p><div class="kpi"><b>${x.pc != null ? x.pc + ' %' : '—'}</b><span>${x.n} respuestas · ${x.rd}/${x.t} temas estudiados</span></div><div class="progress" style="margin-top:8px"><i style="width:${x.pc || 0}%;background:${x.pc == null ? 'var(--surface-3)' : x.pc < 60 ? 'var(--ko)' : x.pc < 80 ? 'var(--warn)' : 'var(--ok)'}"></i></div></div>`).join('')}</div>
      <div class="section-title"><h2>Dominio por tema</h2></div>
      <div class="card">${masteryGrid()}</div>
      <div class="section-title"><h2>Actividad (últimas 17 semanas)</h2></div>
      <div class="card">${heatmap()}</div>
      ${S.hist.length ? `<div class="section-title"><h2>Historial</h2></div><div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Prueba</th><th class="num">Nota</th></tr></thead><tbody>${S.hist.slice().reverse().slice(0, 30).map((h) => `<tr><td class="nowrap">${fmtDate(h.fecha)}</td><td>${esc(h.tit || h.tipo)}</td><td class="num"><b>${(h.nota || 0).toFixed(2)}</b>${h.p1 != null ? ` <span class="small muted">(${h.p1.toFixed(1)} + ${h.p2.toFixed(1)})</span>` : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="section-title"><h2>Copia de seguridad y ajustes</h2></div>
      <div class="card row">
        <button class="btn secondary" type="button" data-act="export">${ico('down', 'sm')} Exportar progreso</button>
        <button class="btn secondary" type="button" data-act="importprog">${ico('up', 'sm')} Restaurar copia</button>
        <a class="btn secondary" href="#/ajustes">${ico('cal', 'sm')} Ajustes y fecha del examen</a>
        <button class="btn ghost" type="button" data-act="reset" style="margin-left:auto">Borrar estadísticas</button>
        <input type="file" id="progFile" accept="application/json,.json" hidden>
      </div>`;
  }
  function simChart(sims) {
    if (!sims.length) return '<p class="empty">Completa tu primer simulacro o examen oficial para ver tu evolución.</p>';
    const pts = sims.slice(-20), W = 720, H = 220, px = 36, py = 22;
    const x = (i) => pts.length === 1 ? W / 2 : px + (i / (pts.length - 1)) * (W - px * 2), y = (v) => H - py - (Math.max(0, Math.min(100, v)) / 100) * (H - py * 2);
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Notas de los últimos ${pts.length} simulacros sobre 100">
      ${[0, 25, 50, 75, 100].map((v) => `<line class="grid-l" x1="${px}" x2="${W - px}" y1="${y(v)}" y2="${y(v)}"/><text x="4" y="${y(v) + 4}">${v}</text>`).join('')}
      <line class="cut" x1="${px}" x2="${W - px}" y1="${y(50)}" y2="${y(50)}"/><text x="${W - px - 150}" y="${y(50) - 6}" style="fill:var(--ok)">mínimo 25 + 25</text>
      <polyline class="ln" points="${pts.map((h, i) => `${x(i).toFixed(1)},${y(h.nota).toFixed(1)}`).join(' ')}"/>
      ${pts.map((h, i) => `<circle class="pt" cx="${x(i).toFixed(1)}" cy="${y(h.nota).toFixed(1)}" r="4.5"><title>${fmtDate(h.fecha)}: ${h.nota.toFixed(2)}</title></circle>`).join('')}
    </svg>`;
  }
  function heatmap() {
    const days = 17 * 7; const end = new Date(); const start = new Date(end.getTime() - (days - 1) * DAY);
    const offset = (start.getDay() + 6) % 7; const cells = [];
    for (let i = 0; i < offset; i++) cells.push('<i style="visibility:hidden"></i>');
    for (let i = 0; i < days; i++) { const d = new Date(start.getTime() + i * DAY); const a = S.act[dayStr(d)] || {}; const n = (a.q || 0) + (a.c || 0); const lv = n === 0 ? '' : n < 10 ? 'h1' : n < 30 ? 'h2' : n < 60 ? 'h3' : 'h4'; cells.push(`<i class="${lv}" title="${d.toLocaleDateString('es-ES')}: ${n} actividades"></i>`); }
    return `<div class="heat" role="img" aria-label="Mapa de actividad diaria">${cells.join('')}</div><p class="tiny muted" style="margin:8px 0 0">Cada casilla es un día (preguntas + tarjetas). Más verde = más práctica.</p>`;
  }
  function vSettings() {
    const list = nlmList();
    view().innerHTML = `
      <header class="page-head"><a class="btn ghost sm" href="#/progreso">${ico('left', 'sm')} Progreso</a><h1 style="margin-top:10px">Ajustes</h1></header>
      <div class="stack" style="max-width:680px">
      <form class="card pad-lg stack" id="cfgForm">
        <label class="field"><span>Fecha del examen (cuando la publique el BOE)</span><input type="date" id="cfgDate" value="${esc(S.cfg.examDate)}"></label>
        <label class="field"><span>Objetivo diario de preguntas</span><input type="number" id="cfgGoal" min="5" max="300" step="5" value="${S.cfg.goal}"></label>
        <label class="field"><span>Tarjetas nuevas por día</span><input type="number" id="cfgNew" min="0" max="200" step="5" value="${S.cfg.newPerDay}"></label>
        <label class="field"><span>Preguntas oficiales en simulacros y tests</span><select id="cfgTurno"><option value="all">Ingreso libre + promoción interna (sin repetidas)</option><option value="LI">Solo ingreso libre</option></select></label>
        <div class="row"><button class="btn" type="submit">Guardar</button><button class="btn secondary" type="button" data-theme-toggle></button></div>
      </form>
      <section class="card" aria-labelledby="fsTit"><h2 id="fsTit">Tamaño de letra del temario</h2>
        <div class="row"><div class="fs-ctl" role="group" aria-label="Tamaño de letra"><button type="button" data-fs="-1" aria-label="Reducir letra">A−</button><button type="button" data-fs="1" aria-label="Aumentar letra">A+</button></div><b id="fsVal">${Math.round((1.0625 + S.cfg.fs * 0.0625) / 1.0625 * 100)} %</b></div>
        <p class="small muted" style="margin-bottom:0">Se recuerda al volver a abrir la app.</p></section>
      <section class="card" aria-labelledby="offTit"><h2 id="offTit">Sin conexión</h2><p class="small" id="offState" aria-live="polite">Comprobando…</p></section>
      <section class="card" aria-labelledby="nlmSetTit"><h2 id="nlmSetTit">Mis cuadernos de NotebookLM</h2>
        <p class="small muted">Se abren en una pestaña nueva con tu cuenta de Google. Pega la dirección del cuaderno tal como aparece en el navegador (https://notebooklm.google.com/notebook/…).</p>
        <div class="stack" id="nlmRows">${list.map((n, i) => `<div class="row nlm-row"><a class="grow" href="${esc(n.u)}" target="_blank" rel="noopener noreferrer">${esc(n.n)} ${ico('ext', 'sm')}</a><button class="btn ghost sm" type="button" data-nlmdel="${i}" aria-label="Quitar ${esc(n.n)}">${ico('x', 'sm')}</button></div>`).join('') || '<p class="small">Sin cuadernos.</p>'}</div>
        <form class="stack" id="nlmForm" style="margin-top:12px"><label class="field"><span>Nombre</span><input id="nlmName" maxlength="80" placeholder="Ej.: Bloque III · Desarrollo"></label><label class="field"><span>Dirección del cuaderno</span><input id="nlmUrl" type="url" inputmode="url" placeholder="https://notebooklm.google.com/notebook/…"></label><div class="row"><button class="btn secondary" type="submit">${ico('plus', 'sm')} Añadir cuaderno</button></div></form>
        <p class="label" style="margin-top:16px">Fuentes actualizadas para tus cuadernos</p>
        <div class="row">${BLQS.map((b) => `<button class="btn secondary sm" type="button" data-nlmblq="${b}">${ico('down', 'sm')} Bloque ${b} (.md)</button>`).join('')}</div>
        <p class="small muted" style="margin-bottom:0">Cada archivo incluye el temario vigente del bloque y sus preguntas oficiales con solución. Súbelos como fuente y elimina las versiones antiguas.</p></section>
      <section class="card"><h2>Sobre los datos</h2><p class="small">${esc(PRG.convocatoria)}.</p><p class="small muted">Las preguntas oficiales proceden de los cuestionarios y plantillas definitivas del INAP (2018-2025), de ingreso libre y de promoción interna. Algunas preguntas antiguas pueden estar afectadas por cambios normativos posteriores: se señalan con un aviso. Contrasta siempre con el texto consolidado del BOE.</p><p class="small"><a href="${esc(PRG.boeUrl)}" target="_blank" rel="noopener noreferrer">Ver la convocatoria en el BOE</a></p></section>
      </div>`;
    applyTheme();
    $('#cfgTurno').value = S.cfg.turno === 'LI' ? 'LI' : 'all';
    $('#cfgForm').addEventListener('submit', (e) => { e.preventDefault(); S.cfg.examDate = $('#cfgDate').value; S.cfg.goal = Math.max(5, +$('#cfgGoal').value || 30); S.cfg.newPerDay = Math.max(0, +$('#cfgNew').value || 0); S.cfg.turno = $('#cfgTurno').value; save('cfg'); toast('Ajustes guardados.'); nav('#/inicio'); });
    $('#nlmForm').addEventListener('submit', (e) => {
      e.preventDefault(); const u = $('#nlmUrl').value.trim(); const n = $('#nlmName').value.trim() || 'Cuaderno';
      if (!nlmOk(u)) { alertDlg('La dirección debe empezar por https://notebooklm.google.com/'); return; }
      S.cfg.nlm = nlmList().concat({ n: n.slice(0, 80), u }); save('cfg'); vSettings(); toast('Cuaderno añadido.');
    });
    offlineState();
  }
  async function offlineState() {
    const el = $('#offState'); if (!el) return;
    try {
      if (!('caches' in window)) { el.textContent = 'Este navegador no permite el modo sin conexión.'; return; }
      const keys = await caches.keys(); const k = keys.filter((x) => x.startsWith('tai-campus')).sort().pop();
      if (!k) { el.textContent = 'Aún no se ha descargado. Abre la app con conexión una vez y vuelve a esta pantalla.'; return; }
      const reqs = await (await caches.open(k)).keys(); const imgs = reqs.filter((r) => /\/assets\/img\/supuestos\/.+\.png$/.test(r.url)).length;
      const core = reqs.some((r) => /temario\/data_blq4\.js$/.test(r.url)) && reqs.some((r) => /catalogo_oficiales\.js$/.test(r.url));
      el.innerHTML = `${core ? `${ico('check', 'sm')} <b>Listo para estudiar sin conexión.</b>` : 'Descarga incompleta.'} Temario, exámenes y ${imgs} diagramas de supuestos guardados en este dispositivo (versión ${esc(k.replace('tai-campus-', ''))}).`;
    } catch (e) { el.textContent = 'No se pudo comprobar el modo sin conexión.'; }
  }

  /* =========================================================== Copias de seguridad */
  function exportProg() {
    const data = { app: 'tai-campus', version: 4, fecha: new Date().toISOString(), stats: S.stats, fallos: S.fallos, srs: S.srs, hist: S.hist, streak: S.streak, temario_check: S.check, notas: S.notas, fc: S.fc, fc_custom: S.fcCustom, act: S.act, extra: S.extra, cfg: S.cfg };
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = `progreso_tai_${dayStr()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Copia exportada. Guárdala en la nube o pásala a tu otro dispositivo.');
  }
  function importProg(file) {
    const r = new FileReader();
    r.onload = async () => {
      try {
        const d = JSON.parse(r.result); if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('formato');
        if (!(await confirmDlg('Restaurar sustituirá el progreso de este dispositivo por el de la copia. ¿Continuar?', 'Restaurar'))) return;
        const obj = (v) => v && typeof v === 'object' && !Array.isArray(v);
        if (obj(d.stats)) S.stats = d.stats; if (obj(d.fallos)) S.fallos = d.fallos; if (obj(d.srs)) S.srs = d.srs; if (Array.isArray(d.hist)) S.hist = d.hist;
        if (obj(d.streak)) S.streak = d.streak; if (obj(d.temario_check)) S.check = d.temario_check; if (obj(d.notas)) S.notas = d.notas;
        if (obj(d.fc)) S.fc = d.fc; if (Array.isArray(d.fc_custom)) S.fcCustom = d.fc_custom; if (obj(d.act)) S.act = d.act; if (Array.isArray(d.extra)) S.extra = d.extra; if (obj(d.cfg)) S.cfg = Object.assign(S.cfg, d.cfg);
        if (!d.version || d.version < 3) LS.set('schema', 1); // copia antigua: se migra el Bloque II
        else if (d.version < 4) LS.set('schema', 2); // copia anterior a la reconversión de exámenes
        save(...Object.keys(KEYS)); toast('Progreso restaurado.'); setTimeout(() => location.reload(), 600);
      } catch (e) { alertDlg('El archivo no es una copia de progreso válida.'); }
    };
    r.readAsText(file);
  }
  function importExam() {
    try {
      const d = JSON.parse($('#impTxt').value);
      if (!d || typeof d.titulo !== 'string' || !Array.isArray(d.preguntas) || !d.preguntas.length) throw 0;
      const clean = d.preguntas.map((p) => { if (!p || typeof p.q !== 'string' || !Array.isArray(p.o) || p.o.length < 2 || p.o.length > 4 || !Number.isInteger(p.c) || p.c < 0 || p.c >= p.o.length) throw 0; const b = BLQS.includes(p.b) ? p.b : ''; const t = b && TMAP[b + '-' + p.t] ? Number(p.t) : null; return { q: p.q.slice(0, 2000), o: p.o.map((x) => String(x).slice(0, 600)), c: p.c, b, t, e: p.e ? String(p.e).slice(0, 2000) : '' }; });
      const x = { id: 'X' + Date.now(), titulo: d.titulo.slice(0, 120), preguntas: clean }; S.extra.push(x); save('extra');
      clean.forEach((p, i) => addQ({ ...p, id: `${x.id}-${i}`, origen: 'importada', src: x.titulo }));
      toast(`Importadas ${clean.length} preguntas.`); vTests();
    } catch (e) { alertDlg('JSON no válido. Revisa el formato de ejemplo.'); }
  }

  /* =========================================================== Eventos globales */
  document.addEventListener('click', async (e) => {
    const t = e.target;
    const tt = t.closest('[data-theme-toggle]'); if (tt) { toggleTheme(); return; }
    // Examen
    if (EX && t.closest('#exam')) {
      const o = t.closest('[data-opt]'); if (o) { answer(+o.dataset.opt); return; }
      const sk = t.closest('[data-strike]'); if (sk) { const k = +sk.dataset.strike; EX.struck[EX.i][k] = !EX.struck[EX.i][k]; drawQ(); return; }
      const g = t.closest('[data-go]'); if (g) { examGo(+g.dataset.go); closeSheet(); return; }
      const b = t.closest('[data-ex]');
      if (b) {
        const a = b.dataset.ex;
        if (a === 'next') { if (EX.i < EX.qs.length - 1) examGo(EX.i + 1); else finishExam(); }
        else if (a === 'prev') examGo(EX.i - 1);
        else if (a === 'flag') { EX.flag[EX.i] = !EX.flag[EX.i]; drawQ(); }
        else if (a === 'doubt') { EX.doubt[EX.i] = !EX.doubt[EX.i]; drawQ(); }
        else if (a === 'blank') { EX.ans[EX.i] = null; drawQ(); }
        else if (a === 'finish') finishExam();
        else if (a === 'tema') openSheet(temaName(b.dataset.k), articleHTML(b.dataset.k));
        else if (a === 'map') openSheet('Mapa de preguntas', `<div class="qmap" style="max-height:none">${$('#exMap').innerHTML}</div><p class="small muted" style="margin-top:12px">Azul: respondida · Punto ámbar: marcada · Borde discontinuo: dudosa</p>`, (root) => root.addEventListener('click', (ev) => { const gg = ev.target.closest('[data-go]'); if (gg) { examGo(+gg.dataset.go); closeSheet(); } }));
        else if (a === 'quit') { if (await confirmDlg(EX.inst ? '¿Salir del test? Tus respuestas ya cuentan en tus estadísticas.' : '¿Salir sin entregar? Se perderá este intento.', 'Salir', 'Seguir')) { EX = null; LS.del('session'); closeExam(); route(); } }
        return;
      }
    }
    const fs = t.closest('[data-fs]'); if (fs) { setFs(+fs.dataset.fs); const fv = $('#fsVal'); if (fv) fv.textContent = Math.round((1.0625 + S.cfg.fs * 0.0625) / 1.0625 * 100) + ' %'; return; }
    const nd = t.closest('[data-nlmdel]'); if (nd) { const l = nlmList().slice(); const [rm0] = l.splice(+nd.dataset.nlmdel, 1); if (rm0 && await confirmDlg(`¿Quitar «${rm0.n}» de tus cuadernos?`, 'Quitar')) { S.cfg.nlm = l; S.cfg.nlmSel = 0; save('cfg'); vSettings(); } return; }
    const nbq = t.closest('[data-nlmblq]'); if (nbq) { const b = nbq.dataset.nlmblq; download(`TAI_Bloque_${b}_${dayStr()}.md`, `# Temario TAI (C1) · Bloque ${b}. ${PRG.bloques[b].nombre}\n\nVersión del ${new Date().toLocaleDateString('es-ES')}.\n\n` + TEMAS.filter((x) => x.b === b).map((x) => temaMarkdown(x.key)).join('\n\n---\n\n')); toast(`Bloque ${b} descargado.`); return; }
    const pr = t.closest('[data-print]'); if (pr) { printTemas(pr.dataset.print); return; }
    const pm = t.closest('[data-printmenu]'); if (pm) { printMenu(pm.dataset.printmenu); return; }
    const rm = t.closest('[data-rmode]'); if (rm) { rMode = rm.dataset.rmode; const k = (location.hash.match(/temario\/([IV]+-\d+)/) || [])[1]; if (k) { if (location.hash.includes('/sec-')) history.replaceState(null, '', '#/temario/' + k); vReader(k); const b = $(`[data-rmode="${rMode}"]`); b && b.focus(); } return; }
    const rt2 = t.closest('[data-rturno]'); if (rt2) { rTurno = rt2.dataset.rturno; const k = (location.hash.match(/temario\/([IV]+-\d+)/) || [])[1]; if (k) $('#rBody').innerHTML = examQsHTML(k); return; }
    const nl = t.closest('[data-nlm]'); if (nl) { nlmAction(nl.dataset.nlm, nl.dataset.k); return; }
    const nlo = t.closest('[data-nlm-open]'); if (nlo) { const n = nlmList()[+nlo.dataset.nlmOpen]; if (n) window.open(n.u, '_blank', 'noopener,noreferrer'); return; }
    const xf = t.closest('[data-exf]'); if (xf) { exFilter = xf.dataset.exf; vTests(); return; }
    const bq = t.closest('[data-blq]'); if (bq) { temFilter = bq.dataset.blq; vTemario(); return; }
    const bb = t.closest('[data-bb]'); if (bb) { const b = bb.dataset.bb; bld.blqs = bld.blqs.includes(b) ? bld.blqs.filter((x) => x !== b) : bld.blqs.concat(b).sort((x, y) => BLQS.indexOf(x) - BLQS.indexOf(y)); bb.setAttribute('aria-pressed', bld.blqs.includes(b)); $('#bAvail').textContent = `${buildPool().length} preguntas disponibles con estos filtros`; return; }
    const gt = t.closest('[data-goto]'); if (gt) { e.preventDefault(); const el = document.getElementById(gt.dataset.goto); if (el) { el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', gt.getAttribute('href')); } return; }
    if (FS && t.closest('#fcCard')) { FS.flipped = !FS.flipped; drawCard(); return; }
    const rt = t.closest('[data-rate]'); if (rt) { rateCard(+rt.dataset.rate); return; }
    const ac = t.closest('[data-act]'); if (!ac) return;
    const a = ac.dataset.act;
    if (a === 'sim') startSim(($('input[name="simSup"]:checked') || {}).value || 'IV');
    else if (a === 'oficial' || a === 'oficial1') startOficial(ac.dataset.id, ($('#sup-' + CSS.escape(ac.dataset.id)) || {}).value || 'IV', a === 'oficial1');
    else if (a === 'sup') startSupuesto(ac.dataset.id);
    else if (a === 'supread') { const s = SMAP[ac.dataset.id]; openSheet(s.titulo, `<div class="card" style="white-space:pre-line">${esc(s.contexto)}</div>${supImgs(s)}<div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="sup" data-id="${esc(s.id)}">Practicar este supuesto</button></div><details style="margin-top:12px"><summary>Ver las ${s.preguntas.length} preguntas con solución</summary><ol class="small" style="padding-left:1.3em">${s.preguntas.map((q) => `<li style="margin:10px 0">${q.reserva ? '<span class="tiny muted">Reserva · </span>' : ''}${esc(q.q)}<br><b style="color:var(--ok)">${L[q.c]}) ${esc(q.o[q.c])}</b>${q.e ? `<br><span class="muted">${esc(q.e)}</span>` : ''}</li>`).join('')}</ol></details>`); }
    else if (a === 'tema') startTema(ac.dataset.k);
    else if (a === 'temafallos') { const qs = shuffle(temaFallos(ac.dataset.k)).slice(0, 30).map((q) => ({ ...q, parte: undefined, scored: true })); launch({ tipo: 'repaso', tit: `Mis fallos · ${temaName(ac.dataset.k)}`, qs, inst: true }); }
    else if (a === 'plan') { rMode = 'full'; nav('#/temario/' + ac.dataset.k); }
    else if (a === 'repaso') startRepaso();
    else if (a === 'quick') startQuick();
    else if (a === 'build') startBuild();
    else if (a === 'import') importExam();
    else if (a === 'cards') nav('#/tarjetas/' + ac.dataset.scope);
    else if (a === 'newcard') newCardDlg(ac.dataset.k);
    else if (a === 'delcard') { if (await confirmDlg('¿Eliminar esta tarjeta propia?', 'Eliminar')) { S.fcCustom = S.fcCustom.filter((c) => c.id !== ac.dataset.id); save('fcCustom'); FS.queue.splice(FS.i, 1); drawCard(); } }
    else if (a === 'export') exportProg();
    else if (a === 'importprog') { const f = $('#progFile'); f.onchange = () => { if (f.files[0]) importProg(f.files[0]); f.value = ''; }; f.click(); }
    else if (a === 'reset') { if (await confirmDlg('Se borrarán estadísticas, fallos, repasos, historial y progreso de tarjetas. Tus apuntes, temas marcados y tarjetas propias se conservan. ¿Continuar?', 'Borrar')) { S.stats = {}; S.fallos = {}; S.srs = {}; S.hist = []; S.fc = {}; S.act = {}; S.streak = { days: 0, last: '' }; save('stats', 'fallos', 'srs', 'hist', 'fc', 'act', 'streak'); toast('Estadísticas borradas.'); vProgress(); } }
  });
  document.addEventListener('change', (e) => {
    const ns = e.target.closest('[data-nlm-sel]'); if (ns) { S.cfg.nlmSel = +ns.value; save('cfg'); return; }
    const c = e.target.closest('[data-chk]'); if (c) { const k = c.dataset.chk; if (c.checked) S.check[k] = Date.now(); else delete S.check[k]; save('check'); toast(c.checked ? 'Tema marcado como estudiado.' : 'Marca retirada.'); }
  });
  let noteTmr; document.addEventListener('input', (e) => { const n = e.target.closest('[data-note]'); if (n) { clearTimeout(noteTmr); noteTmr = setTimeout(() => { const v = n.value; if (v.trim()) S.notas[n.dataset.note] = v; else delete S.notas[n.dataset.note]; save('notas'); }, 400); } });
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
    if ($('#dlg').open) return;
    if (e.key === 'Escape' && $('#sheet')) { closeSheet(); return; }
    if (EX && !$('#exam').hidden && !$('#sheet')) {
      const k = 'abcd'.indexOf(e.key.toLowerCase()); const n = '1234'.indexOf(e.key);
      if (k >= 0 || n >= 0) { const i = k >= 0 ? k : n; if (i < EX.qs[EX.i].o.length) { e.preventDefault(); answer(i); } }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (EX.i < EX.qs.length - 1) examGo(EX.i + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); examGo(EX.i - 1); }
      else if (e.key.toLowerCase() === 'm') { EX.flag[EX.i] = !EX.flag[EX.i]; drawQ(); }
      return;
    }
    if (FS && location.hash.startsWith('#/tarjetas/') && $('#fcCard')) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); FS.flipped = !FS.flipped; drawCard(); }
      else if (FS.flipped && '1234'.includes(e.key)) { e.preventDefault(); rateCard(+e.key); }
    }
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', (e) => { if (EX) { persistNow(); if (!EX.inst) { e.preventDefault(); e.returnValue = ''; } } });
  window.addEventListener('pagehide', persistNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') persistNow(); });

  /* =========================================================== PWA */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      const ask = (w) => toast('Hay una versión nueva de la app.', { label: 'Actualizar', fn: () => w.postMessage('skipWaiting') });
      if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
      reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w); }); });
    }).catch(() => { /* sin SW */ });
    let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }

  /* =========================================================== Arranque */
  applyTheme();
  setFs(0);
  route();
  const pending = LS.get('session', null);
  if (pending && pending.qs && pending.qs.length) {
    confirmDlg(`Tienes un test sin terminar: «${pending.tit}» (${pending.ans.filter((x) => x !== null).length}/${pending.qs.length} respondidas). ¿Quieres continuarlo?`, 'Continuar', 'Descartar').then((y) => { if (y) restoreExam(pending); else LS.del('session'); });
  }
  window.TAI_APP = { version: '2026.12.14', Q, TEMAS, cardsFor }; // depuración y QA
})();
