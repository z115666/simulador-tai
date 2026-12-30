/* TAI Campus · app de estudio y simulacros para la oposición TAI (C1) de la AGE.
   Vanilla JS sin dependencias, 100 % local (localStorage), offline (PWA) y apta para GitHub Pages.
   Datos: data/programa.js · temario/data_blq*.js · data/bank.js · examenes_json/catalogo_oficiales.js */
(() => {
  'use strict';

  /* =========================================================== Utilidades */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Texto de un tema: resalta los avisos «(preguntado…)», que señalan lo que ya ha caído en un examen oficial
  const escT = (s) => esc(s).replace(/\(([^()]*\bpreguntad[oa]s?\b[^()]*)\)/gi, '<span class="preg">$1</span>');
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\//i.test(u) ? u : '');
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const pad = (n) => String(n).padStart(2, '0');
  const dayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const DAY = 86400000, MIN = 60000;
  // Los repasos vencen por día natural: lo que toca hoy está disponible desde primera hora, no 24 h exactas después.
  const endToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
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
    mapa: '<rect x="2" y="9" width="7" height="6" rx="1.5"/><rect x="15" y="3" width="7" height="5" rx="1.5"/><rect x="15" y="16" width="7" height="5" rx="1.5"/><path d="M9 12h3M12 5.5v13M12 5.5h3M12 18.5h3"/>', hueco: '<path d="M4 7h16M4 12h4M16 12h4M4 17h16"/><rect x="9.5" y="9.8" width="5" height="4.4" rx="1"/>',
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

  const PRO = window.TAI_PROGRESO || null; // copias: validar y combinar
  const EST = window.TAI_ESTUDIO || null; // métodos de estudio: huecos, recuerdo libre y mapa

  /* =========================================================== Estado */
  const S = {
    stats: LS.get('stats', {}), fallos: LS.get('fallos', {}), srs: LS.get('srs', {}), hist: LS.get('hist', []),
    streak: LS.get('streak', { days: 0, last: '' }), check: LS.get('temario_check', {}), notas: LS.get('notas', {}),
    fc: LS.get('fc', {}), fcCustom: LS.get('fc_custom', []), act: LS.get('act', {}), extra: LS.get('extra', []), rec: LS.get('recuerdo', {}),
    cfg: Object.assign({ examDate: '', goal: 30, newPerDay: 20, fs: 0, inapCards: true, last: '', turno: 'all', nlm: null, sup: 'IV', tt: {}, pos: {} }, LS.get('cfg', {}))
  };
  // Cuadernos de NotebookLM (editables en Ajustes). Solo se aceptan direcciones https de notebooklm.google.com.
  const NLM_DEFAULT = [
    { n: 'Temario completo (bloques I-IV)', u: 'https://notebook.google.com/notebook/e4db027d-7b3c-4f5e-be12-3445f3c884ee' },
    { n: 'Supuestos prácticos INAP', u: 'https://notebook.google.com/notebook/50214aa6-5e95-4936-b822-d76b7640c15d' }
  ];
  const nlmOk = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && (x.hostname === 'notebooklm.google.com' || x.hostname === 'notebook.google.com'); } catch (e) { return false; } };
  const nlmList = () => (Array.isArray(S.cfg.nlm) ? S.cfg.nlm.filter((x) => x && nlmOk(x.u)) : NLM_DEFAULT);
  const KEYS = { stats: 'stats', fallos: 'fallos', srs: 'srs', hist: 'hist', streak: 'streak', check: 'temario_check', notas: 'notas', fc: 'fc', fcCustom: 'fc_custom', act: 'act', extra: 'extra', rec: 'recuerdo', cfg: 'cfg' };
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

  const rachaHoy = () => (S.streak.last === dayStr() || S.streak.last === dayStr(new Date(Date.now() - DAY)) ? S.streak.days || 0 : 0);
  function bumpStreak() {
    const t = dayStr();
    if (S.streak.last === t) return;
    const y = dayStr(new Date(Date.now() - DAY));
    S.streak = { days: S.streak.last === y ? (S.streak.days || 0) + 1 : 1, last: t };
    save('streak');
  }
  // Identificador aleatorio de este dispositivo: solo sirve para sumar sin duplicar al combinar copias. No viaja a ningún servidor.
  const DISP = (() => { let d = LS.get('disp', ''); if (!/^d[a-z0-9]{4,20}$/.test(d)) { d = 'd' + Array.from(crypto.getRandomValues(new Uint8Array(10)), (x) => (x % 36).toString(36)).join(''); LS.set('disp', d); } return d; })();
  function logAct(kind, n = 1) {
    const d = dayStr(); const a = S.act[d] || {}; a[kind] = (a[kind] || 0) + n; S.act[d] = a;
    const mio = ((a._ = a._ || {})[DISP] = a._[DISP] || {}); mio[kind] = (mio[kind] || 0) + n;
    const keys = Object.keys(S.act).sort(); if (keys.length > 400) keys.slice(0, keys.length - 400).forEach((k) => delete S.act[k]);
    save('act'); bumpStreak(); pedirPersistencia();
  }
  // Pide al navegador que no borre el progreso cuando le falte espacio.
  let persPedida = false;
  function pedirPersistencia() { if (persPedida || !navigator.storage || !navigator.storage.persist) return; persPedida = true; navigator.storage.persist().catch(() => { /* opcional */ }); }
  // Aviso de copia: con 3 días de actividad o más, si la última copia tiene más de 7 días. «Más tarde» lo calla 3 días.
  const tocaCopia = () => Object.keys(S.act).length >= 3 && Date.now() - (S.cfg.copia || 0) > 7 * DAY && Date.now() > (S.cfg.copiaNo || 0);
  const copiaHTML = () => (tocaCopia() ? `<div class="notice info row" id="copiaAviso" style="margin-bottom:16px"><span class="grow small"><b>Guarda una copia de tu progreso.</b> ${S.cfg.copia ? `La última es del ${fmtDate(S.cfg.copia)}.` : 'Solo está en este dispositivo.'}</span><button class="btn sm" type="button" data-act="export">${ico('down', 'sm')} Guardar copia</button><button class="btn ghost sm" type="button" data-act="copiano">Más tarde</button></div>` : '');
  function record(q, ok) {
    const k = q.b && q.t ? q.b + '-' + q.t : null;
    if (k) { const s = S.stats[k] || { n: 0, ok: 0, last: [] }; const ts = (s.last || []).map((_, i, l) => (s.ts || [])[i - l.length + (s.ts || []).length] || 0); s.ts = ts.concat(Math.max(Date.now(), (ts[ts.length - 1] || 0) + 1)).slice(-30); s.last = (s.last || []).concat(ok ? 1 : 0).slice(-30); s.n = s.last.length; s.ok = s.last.reduce((a, b) => a + b, 0); S.stats[k] = s; }
    if (!ok) { S.fallos[q.id] = 0; S.srs[q.id] = { iv: 1, due: Date.now() + DAY }; }
    else {
      // Solo se avanza de intervalo si tocaba repasarla: repetirla el mismo día no demuestra que la recuerdes a largo plazo.
      const p = S.srs[q.id]; const toca = !p || !p.due || p.due <= endToday();
      if (S.fallos[q.id] !== undefined) { if (toca && S.fallos[q.id] >= 1) delete S.fallos[q.id]; else S.fallos[q.id] = 1; }
      if (toca) { const iv = p ? (p.iv === 1 ? 3 : p.iv === 3 ? 7 : p.iv === 7 ? 15 : 30) : 7; S.srs[q.id] = { iv, due: Date.now() + iv * DAY }; }
    }
    logAct('q');
  }
  // Pendientes de hoy: primero los fallos aún sin corregir y después lo que vence, empezando por lo más atrasado.
  const dueIds = () => {
    const lim = endToday(); const s = new Set(Object.keys(S.fallos).filter((id) => !S.fallos[id] || !S.srs[id]));
    Object.entries(S.srs).filter(([, v]) => v && v.due && v.due <= lim).sort((a, b) => a[1].due - b[1].due).forEach(([id]) => s.add(id));
    return [...s].filter((id) => QMAP[id]);
  };
  const mastery = (k) => { const s = S.stats[k]; if (!s || !s.n) return null; return Math.round((s.ok / s.n) * 100); };
  const mLevel = (pc) => (pc == null ? 0 : pc < 60 ? 1 : pc < 80 ? 2 : 3);
  const status = (k) => { const pc = mastery(k); if (pc != null && (S.stats[k].n >= 8) && pc >= 80) return { c: 'good', t: 'Dominado' }; if (pc != null) return { c: pc < 60 ? 'bad' : 'mid', t: pc + ' % en tests' }; if (S.check[k]) return { c: 'read', t: 'Estudiado' }; return { c: '', t: 'Sin empezar' }; };

  /* =========================================================== Tarjetas (flashcards) */
  // Huecos del tema (se calculan una vez). Solo pasan a las tarjetas los que se han fallado alguna vez.
  const HUECOS = {};
  const huecosDe = (k) => HUECOS[k] || (HUECOS[k] = EST ? EST.huecos(k, TEMARIO[k]) : []);
  function cardsFor(key, withInap = S.cfg.inapCards) {
    const out = [];
    const tm = TEMARIO[key];
    (tm && tm.flashcards || []).forEach((c) => out.push({ id: `T:${key}:${hash(c.f)}`, key, f: c.f, b: c.b, src: 'Temario' }));
    S.fcCustom.filter((c) => c.key === key).forEach((c) => out.push({ id: `C:${c.id}`, key, f: c.f, b: c.b, src: 'Mis tarjetas', custom: c.id }));
    if (EST) huecosDe(key).forEach((h) => { if (S.fc[h.id]) out.push({ id: h.id, key, f: `${h.antes}_____${h.despues}`, b: h.r, src: 'Hueco fallado' }); });
    if (withInap) (byTema[key] || []).filter((q) => q.origen === 'oficial' && !q.sup).forEach((q) => out.push({ id: `Q:${q.id}`, key, q, src: q.src }));
    return out;
  }
  const allCards = (keys = TEMAS.map((t) => t.key)) => keys.flatMap((k) => cardsFor(k));
  const fcDue = (c, now = Date.now()) => { const s = S.fc[c.id]; return s && s.due <= (s.iv >= 1 ? endToday() : now); };
  const fcNew = (c) => !S.fc[c.id];
  // Tarjetas nuevas de la sesión diaria: solo de temas que ya has abierto; antes el que tienes en curso y después los estudiados.
  const abierto = (k) => !!(S.check[k] || (S.cfg.lastRead || {})[k]);
  const nuevasHoy = (cards) => { const o = (c) => (c.key === S.cfg.last ? 0 : S.check[c.key] ? 1 : 2); return cards.filter((c) => fcNew(c) && abierto(c.key)).sort((x, y) => o(x) - o(y)); };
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
      d.oncancel = (e) => { e.preventDefault(); done(null); }; // null = cerrado con Escape, sin elegir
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
    closeSheet(); if (TTS && !(sec === 'temario' && parts[1] === TTS.k)) ttsStop();
    let title = 'Inicio';
    if (sec === 'temario' && parts[1] && TMAP[parts[1]]) { setCurrent('temario'); vReader(parts[1]); title = temaName(parts[1]); }
    else if (sec === 'temario') { setCurrent('temario'); vTemario(); title = 'Temario'; }
    else if (EST && ['huecos', 'recuerdo', 'mapa'].includes(sec) && TMAP[parts[1]]) { setCurrent('temario'); ({ huecos: vHuecos, recuerdo: vRecuerdo, mapa: vMapa })[sec](parts[1], parts[2]); title = `${MET[sec].t} · ${temaName(parts[1])}`; }
    else if (sec === 'semana') { setCurrent('progreso'); vSemana(); title = 'Informe semanal'; }
    else if (sec === 'tests') { setCurrent('tests'); vTests(); title = 'Tests y simulacros'; }
    else if (sec === 'tarjetas') { setCurrent('tarjetas'); vCards(parts[1]); title = 'Tarjetas'; }
    else if (sec === 'progreso') { setCurrent('progreso'); vProgress(); title = 'Progreso'; }
    else if (sec === 'ajustes') { setCurrent('progreso'); vSettings(); title = 'Ajustes'; }
    else if (sec === 'plan') { setCurrent('plan'); vPlan(); title = 'Mi plan'; }
    else if (sec === 'metodo') { setCurrent('plan'); vMetodo(); title = 'Método de examen'; }
    else { setCurrent('inicio'); vHome(); }
    document.title = `${title} · TAI Campus`;
    const nt = $('#needT'); if (nt) { const up = () => { $('#needOut').innerHTML = needText(+nt.value); }; nt.addEventListener('input', () => { S.cfg.target = +nt.value; up(); }); nt.addEventListener('change', () => save('cfg')); up(); }
    if (!h.includes('#sec-')) window.scrollTo(0, 0);
    const h1 = view().querySelector('h1'); if (h1) { h1.tabIndex = -1; if (!view().contains(document.activeElement)) h1.focus({ preventScroll: true }); }
  }

  /* =========================================================== Vista: Inicio */
  function examCountdown() {
    if (!S.cfg.examDate) return null;
    const d = new Date(S.cfg.examDate + 'T09:00:00'); const days = Math.ceil((d - Date.now()) / DAY);
    return { days, date: d };
  }
  function recommendations() {
    const last = S.cfg.last && TMAP[S.cfg.last] ? S.cfg.last : null;
    const nextUnread = TMAP[planOrder()[0]];
    const weak = TEMAS.map((x) => ({ k: x.key, pc: mastery(x.key), n: (S.stats[x.key] || {}).n || 0 }))
      .filter((x) => x.pc != null && x.n >= 4 && x.pc < 80)
      .sort((a, b) => (1 - b.pc / 100) * (puntosTema(b.k) + 0.5) - (1 - a.pc / 100) * (puntosTema(a.k) + 0.5)).slice(0, 3);
    return { last, nextUnread: nextUnread && nextUnread.key, weak };
  }
  function vHome() {
    const cd = examCountdown();
    const read = TEMAS.filter((x) => S.check[x.key]).length;
    const dq = dueIds().length;
    const cards = allCards(); const dc = cards.filter((c) => fcDue(c)).length; const nc = Math.min(nuevasHoy(cards).length, Math.max(0, S.cfg.newPerDay - newToday()));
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
      ${nextStepHTML()}
      ${copiaHTML()}
      ${S.hist.some((h) => h.d1 != null) ? `<section class="card" style="margin-bottom:16px" aria-labelledby="chTit"><h2 id="chTit">¿Tengo opciones de plaza?</h2>${chancesHTML()}</section>` : ''}
      <div class="hero">
        <section class="card pad-lg" aria-labelledby="hoyTit">
          <div class="row between"><h2 id="hoyTit">Plan de hoy</h2><span class="tag">${ico('flame', 'sm')} Racha: ${plural(rachaHoy(), 'día', 'días')}</span></div>
          <div class="today-list" style="margin-top:12px">
            ${cont ? `<a class="today-item" href="#/temario/${cont}"><span class="ic">${ico('book')}</span><span class="grow"><b>${S.cfg.last === cont ? 'Continuar leyendo' : 'Siguiente tema'}</b><span class="small muted">${esc(temaName(cont))}</span></span>${ico('right')}</a>` : `<div class="today-item"><span class="ic">${ico('check')}</span><span class="grow"><b>Has estudiado los ${TEMAS.length} temas</b><span class="small muted">Ahora toca repasar y hacer simulacros.</span></span></div>`}
            <a class="today-item" href="#/tarjetas/hoy"><span class="ic">${ico('cards')}</span><span class="grow"><b>Tarjetas: ${dc} pendientes${nc ? ` + ${nc} nuevas` : ''}</b><span class="small muted">Repetición espaciada (5-10 min)</span></span>${ico('right')}</a>
            <button class="today-item" type="button" data-act="repaso"><span class="ic">${ico('repeat')}</span><span class="grow"><b>Repaso de preguntas: ${dq}</b><span class="small muted">${dq ? 'Fallos y repasos programados para hoy' : 'Al día. Haz un test para alimentar el repaso'}</span></span>${ico('right')}</button>
            ${rec.weak.length ? `<button class="today-item" type="button" data-act="tema" data-k="${rec.weak[0].k}"><span class="ic">${ico('target')}</span><span class="grow"><b>Refuerza: ${esc(temaName(rec.weak[0].k))}</b><span class="small muted">${rec.weak[0].pc} % de acierto · ${ptsTxt(rec.weak[0].k)}</span></span>${ico('right')}</button>` : ''}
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
    const pend = planOrder().map((k) => TMAP[k]);
    const show = (pend.length ? pend : rank).slice(0, 8);
    const done = TEMAS.length - pend.length;
    return `<div class="section-title"><h2>Empieza hoy: tu plan por rentabilidad</h2><span class="small muted">${done}/${TEMAS.length} temas estudiados</span></div>
      <section class="card plan" aria-label="Plan de estudio ordenado por frecuencia en examen">
        <p class="small muted" style="margin-top:0">Ordenado por las preguntas oficiales de 2018 a 2025 (sin repetidas)${PL.diag ? ' y tu diagnóstico' : ''}, intercalando normativa y temas técnicos. Al aprobar el test del tema (70 %) sale de la lista. <a href="#/plan">Ver el calendario completo</a>.</p>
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

  const VERIF = window.TAI_VERIF || {};
  /* Preguntas oficiales por apartado (recuento automático y orientativo): sirve para saber dónde insistir */
  const APA = window.TAI_APARTADOS || {};
  const APQ = {}; // pregunta → apartado
  for (const [ex, l] of Object.entries(APA.listas || {})) if (Array.isArray(l)) l.forEach((i, n) => { if (i >= 0) APQ[`${ex}-${n}`] = i; });
  Object.assign(APQ, APA.ids || {});
  const apartadoDe = (q) => { const i = APQ[q.id]; const x = q.b && q.t && TEMARIO[q.b + '-' + q.t]; return Number.isInteger(i) && x && x.secciones && x.secciones[i] ? i : null; };
  const IMP = {}; // tema → { apartado: { of, n } }
  for (const q of Q) if (uniq(q)) { const i = apartadoDe(q); if (i == null) continue; const t = IMP[q.b + '-' + q.t] = IMP[q.b + '-' + q.t] || {}; const a = t[i] = t[i] || { of: 0, n: 0 }; a.n++; if (q.origen === 'oficial') a.of++; }
  const impDe = (k, i) => ((IMP[k] || {})[i] || {}).of || 0;
  const apartadoQs = (k, i) => (byTema[k] || []).filter((q) => apartadoDe(q) === i);
  // Fallos pendientes por apartado de un tema: { apartado: n }
  const fallosApartado = (k) => { const r = {}; for (const id of Object.keys(S.fallos)) { const q = QMAP[id]; if (!q || q.b + '-' + q.t !== k) continue; const i = apartadoDe(q); if (i != null) r[i] = (r[i] || 0) + 1; } return r; };
  const practicaHTML = (k, i, nf) => { const a = (IMP[k] || {})[i]; return a ? `<p class="sec-prac"><button class="btn ghost sm" type="button" data-act="apartado" data-k="${k}" data-i="${i}">${ico('test', 'sm')} Practicar este apartado (${a.n})</button>${nf ? `<span class="small sec-ko">${plural(nf, 'fallo pendiente', 'fallos pendientes')}</span>` : ''}</p>` : ''; };
  const estrella = (k, i, cls) => { const n = impDe(k, i); return n ? ` <span class="${cls}" title="Preguntas oficiales de este apartado en 2018-2025 (orientativo)">★ ${n}<span class="sr-only"> preguntas oficiales</span></span>` : ''; };
  function verifHTML(k) {
    const v = VERIF[k];
    if (v && v.n === 'parcial') return `<p class="verif"><b>Contrastado en parte el ${esc(v.f)}.</b> ${esc(v.d)}</p>`;
    return v ? `<p class="verif ok"><b>✓ Contrastado el ${esc(v.f)}.</b> ${esc(v.d)}</p>` : '<p class="verif"><b>Pendiente de verificar.</b> Contrasta plazos, artículos y cifras con la fuente oficial.</p>';
  }
  function articleHTML(k, { print = false, practica = false } = {}) {
    const x = TEMARIO[k]; const tp = TMAP[k];
    if (!x) return `<article class="article"><h1>${esc(temaName(k))}</h1><p class="muted">Contenido en preparación.</p></article>`;
    const paras = (p) => [].concat(p || []).map((t) => `<p>${escT(t)}</p>`).join('');
    const kos = practica ? fallosApartado(k) : {};
    return `<article class="article blq-${tp.b}">
      <p class="eyebrow">${blqPill(tp.b)} Bloque ${tp.b} · Tema ${tp.t}</p>
      <h1>${esc(x.tit || tp.tit)}</h1>
      <div class="prose">
        <p class="lead">${esc(x.resumen || '')}</p>
        <div class="official"><b>Epígrafe oficial (resumen):</b> ${esc(tp.enun)} <span class="tiny muted">· Texto íntegro en el ${esc(PRG.boe)}.</span></div>
        ${verifHTML(k)}
        ${x.clave && x.clave.length ? `<aside class="callout key" id="sec-clave"><h2>${ico('target')} Ideas clave para el examen</h2><ul>${x.clave.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
        ${x.normas && x.normas.length ? `<p class="label" style="margin-top:16px">Normativa y referencias</p><div class="normas">${x.normas.map((n) => safeUrl(n.url) ? `<a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">${esc(n.nombre)} ${print ? '' : ico('ext', 'sm')}</a>` : `<span>${esc(n.nombre)}</span>`).join('')}</div>` : ''}
        ${(x.secciones || []).map((s, i) => `<section id="sec-${i}"><h2>${esc(s.h)}${estrella(k, i, 'imp')}</h2>${paras(s.p)}
          ${s.tabla ? `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr>${s.tabla.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.tabla.rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row" style="background:transparent;font-weight:700;color:var(--ink)">${escT(c)}</th>` : `<td>${escT(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
          ${s.lista ? `<ul>${s.lista.map((li) => `<li>${escT(li)}</li>`).join('')}</ul>` : ''}${practica ? practicaHTML(k, i, kos[i]) : ''}</section>`).join('')}
        ${x.trampas && x.trampas.length ? `<aside class="callout trap" id="sec-trampas"><h2>${ico('alert')} Trampas habituales del tribunal</h2><ul>${x.trampas.map((t) => `<li>${escT(t)}</li>`).join('')}</ul></aside>` : ''}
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
        ${tabs.map((s) => `<h2>${esc(s.h.replace(/^\d+\.\s*/, ''))}</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr>${s.tabla.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.tabla.rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
        ${x.trampas && x.trampas.length ? `<aside class="callout trap"><h2>${ico('alert')} Trampas del tribunal</h2><ul>${x.trampas.slice(0, 12).map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>` : ''}
        ${x.flashcards && x.flashcards.length ? `<h2>Preguntas rápidas</h2><dl class="qa">${x.flashcards.map((c) => `<dt>${esc(c.f)}</dt><dd>${esc(c.b)}</dd>`).join('')}</dl>` : ''}
      </div>
    </article>`;
  }
  /* ---------- Impresión formato academia: maqueta propia, independiente del tema claro/oscuro.
     Todo el texto pasa por esc(); las tablas se pueden partir entre páginas sin cortar filas. */
  function printTemaHTML(k, { chuleta = false } = {}) {
    const x = TEMARIO[k]; const tp = TMAP[k];
    if (!x) return `<article class="pt"><h1>${esc(temaName(k))}</h1><p>Contenido en preparación.</p></article>`;
    // «Concepto: explicación» -> concepto en negrita (solo si el prefijo es corto y no es una frase)
    const lead = (t) => { const s = String(t); const m = /^([^:]{2,70}?):\s+([\s\S]+)$/.exec(s); return m && !/;\s|[.?!]\s+[A-ZÁÉÍÓÚÑ¿«][a-záéíóúñ]/.test(m[1]) ? `<b>${escT(m[1])}:</b> ${escT(m[2])}` : escT(s); };
    const secs = x.secciones || [];
    const head = (h, i) => { const m = /^(\d+)\.\s*([\s\S]*)$/.exec(String(h)); return m ? [m[1], m[2]] : [String(i + 1), String(h)]; };
    const table = (tb) => `<table class="pt-tab"><thead><tr>${tb.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row">${escT(c)}</th>` : `<td>${escT(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const ul = (arr, cls = '') => `<ul class="pt-list ${cls}">${arr.map((li) => `<li>${lead(li)}</li>`).join('')}</ul>`;
    const nInap = inapCount[k] || 0;
    const date = new Date().toLocaleDateString('es-ES');
    const kind = chuleta ? 'Repaso' : 'Tema'; const ver = VERIF[k];
    const body = chuleta ? '' : secs.map((s, i) => { const [n, t] = head(s.h, i); return `<section class="pt-sec"><h2><span class="pt-n">${esc(n)}</span><span>${esc(t)}${estrella(k, i, 'pt-imp')}</span></h2>${[].concat(s.p || []).map((p) => `<p>${escT(p)}</p>`).join('')}${s.tabla ? table(s.tabla) : ''}${s.lista ? ul(s.lista) : ''}</section>`; }).join('');
    return `<article class="pt blq-${tp.b}">
      <header class="pt-head">
        <p class="pt-band"><span>Oposición TAI · C1 · AGE</span><span>${esc(kind)} · Bloque ${tp.b}</span></p>
        <div class="pt-title"><span class="pt-code">${tp.b}.${tp.t}</span><h1>${esc(x.tit || tp.tit)}</h1></div>
        <p class="pt-meta">Bloque ${tp.b} · ${esc(PRG.bloques[tp.b].nombre)} · ${nInap} preguntas oficiales INAP 2018-2025 · ${esc(pesoLabel(k).t)}</p>
      </header>
      <p class="pt-epi"><b>Epígrafe oficial:</b> ${esc(tp.enun)} <span class="pt-muted">(${esc(PRG.boe)})</span></p>
      ${!chuleta && secs.length ? `<nav class="pt-toc"><p class="pt-lbl">Índice del tema</p><ol>${secs.map((s, i) => { const [n, t] = head(s.h, i); return `<li><span>${esc(n)}.</span> ${esc(t)}${estrella(k, i, 'pt-imp')}</li>`; }).join('')}${x.trampas && x.trampas.length ? '<li><span>⚠</span> Trampas del tribunal</li>' : ''}${x.flashcards && x.flashcards.length ? '<li><span>✓</span> Autoevaluación</li>' : ''}</ol>${IMP[k] ? '<p class="pt-leg">★ n: preguntas oficiales de 2018-2025 sobre ese apartado (recuento orientativo). Empieza por los números más altos. Sin ★ no ha caído en esos años, pero está en el programa y puede caer.</p>' : ''}</nav>` : ''}
      ${x.clave && x.clave.length ? `<section class="pt-box pt-key"><h2>${chuleta ? 'Lo que tienes que saber el día del examen' : 'Ideas clave para el examen'}</h2><ol>${x.clave.map((t) => `<li>${lead(t)}</li>`).join('')}</ol></section>` : ''}
${!chuleta && x.normas && x.normas.length ? `<p class="pt-norm"><b>Normas y referencias:</b> ${x.normas.map((n) => esc(n.nombre)).join(' · ')}.</p>` : ''}
      ${body}
      ${x.trampas && x.trampas.length ? `<section class="pt-box pt-trap"><h2>⚠ Trampas habituales del tribunal</h2><ol>${x.trampas.map((t) => `<li>${lead(t)}</li>`).join('')}</ol></section>` : ''}
      ${x.flashcards && x.flashcards.length ? `<section class="pt-sec pt-auto"><h2><span class="pt-n">✓</span>Autoevaluación: tapa la columna derecha y respóndete</h2><table class="pt-tab pt-fc"><thead><tr><th scope="col">N.º</th><th scope="col">Pregunta</th><th scope="col">Respuesta</th></tr></thead><tbody>${x.flashcards.map((c, i) => `<tr><td>${i + 1}</td><th scope="row">${esc(c.f)}</th><td>${esc(c.b)}</td></tr>`).join('')}</tbody></table></section>` : ''}
      ${!chuleta && S.notas[k] ? `<section class="pt-box pt-notes"><h2>Mis apuntes</h2><p>${esc(S.notas[k])}</p></section>` : ''}
      <p class="pt-foot">TAI Campus · Tema ${tp.b}.${tp.t} · Impreso el ${date}${ver ? ` · Contenido revisado el ${esc(ver.f)}${ver.n === 'ok' ? '' : ' (en la app se indica qué datos faltan por contrastar)'}` : ''}.</p>
    </article>`;
  }
  // Ficha de última hora: una sola cara. El contenido completo sigue en el tema y en el repaso; aquí solo cabe lo esencial.
  function printFichaHTML(k) {
    const x = TEMARIO[k]; const tp = TMAP[k]; if (!x) return printTemaHTML(k);
    const cabe = (arr, largo, max) => { let n = 0; const o = []; for (const c of arr) { const l = largo(c); if (n + l > max) continue; n += l; o.push(c); } return o; };
    const clave = cabe(x.clave || [], (t) => t.length + 40, 2300); const tr = cabe(x.trampas || [], (t) => t.length + 40, 1500);
    const libre = Math.max(700, 4600 - clave.reduce((a, t) => a + t.length + 40, 0) - tr.reduce((a, t) => a + t.length + 40, 0));
    const fc = cabe((x.flashcards || []).slice().sort((a, b) => (a.f.length + a.b.length) - (b.f.length + b.b.length)), (c) => c.f.length + c.b.length + 45, libre);
    const top = Object.entries(IMP[k] || {}).filter(([i]) => (x.secciones || [])[i]).sort((a, b) => b[1].of - a[1].of).slice(0, 4).filter((e) => e[1].of);
    const li = (a) => a.map((t) => `<li>${esc(t)}</li>`).join('');
    return `<article class="pt pt-ficha blq-${tp.b}">
      <header class="pt-head"><p class="pt-band"><span>Ficha de última hora · una cara</span><span>Bloque ${tp.b}</span></p><div class="pt-title"><span class="pt-code">${tp.b}.${tp.t}</span><h1>${esc(tp.corto || x.tit || tp.tit)}</h1></div></header>
      ${top.length ? `<p class="fi-top"><b>Lo más preguntado:</b> ${top.map(([i, v]) => `${esc(x.secciones[i].h.replace(/^\d+\.\s*/, ''))} ★ ${v.of}`).join(' · ')}</p>` : ''}
      <div class="fi-cols"><h2>Ideas clave</h2><ul>${li(clave)}</ul><h2>Trampas</h2><ul>${li(tr)}</ul><h2>Datos rápidos</h2><ul>${fc.map((c) => `<li><b>${esc(c.f)}</b> ${esc(c.b)}</li>`).join('')}</ul></div>
      <section class="fi-mis"><h2>Mis fallos en este tema</h2><i></i><i></i><i></i><i></i></section>
      <p class="pt-foot">TAI Campus · ${tp.b}.${tp.t} · Es una selección: el contenido completo está en el tema.</p>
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
  function printExamQsHTML(k) {
    const tp = TMAP[k]; const qs = temaOficiales(k, 'all');
    const pi = new Set(Q.filter((q) => q.dupOf).map((q) => q.dupOf));
    const L = 'ABCDEFGH'; const date = new Date().toLocaleDateString('es-ES');
    const nLI = qs.filter((q) => q.turno === 'LI').length, nPI = qs.length - nLI;
    return `<article class="pt pq blq-${tp.b}">
      <header class="pt-head">
        <p class="pt-band"><span>Oposición TAI · C1 · AGE</span><span>Preguntas oficiales · Bloque ${tp.b}</span></p>
        <div class="pt-title"><span class="pt-code">${tp.b}.${tp.t}</span><h1>${esc(TEMARIO[k] && TEMARIO[k].tit || tp.tit)}</h1></div>
        <p class="pt-meta">${qs.length} preguntas oficiales INAP 2018-2025 sin repetir · ${nLI} de ingreso libre · ${nPI} de promoción interna</p>
      </header>
      <p class="pt-epi"><b>Cómo usarlo:</b> rodea tu respuesta y pasa a la siguiente. Al terminar, corrige con las soluciones de las últimas páginas y marca ☐ las que hayas fallado: son las que debes repetir.</p>
      ${qs.length ? `<ol class="pq-list">${qs.map((q, i) => `<li class="pq-q"><p class="pq-meta"><span class="pq-n">${i + 1}</span><span class="pq-tag">${esc(q.turno || '')}</span>${esc(q.src)}${q.sup ? ' · supuesto práctico' : ''}${pi.has(q.id) ? ' · también en PI' : ''}<span class="pq-fallo">Fallo ☐</span></p>
        <p class="pq-text">${esc(q.q)}</p>
        <ol class="pq-opts">${q.o.map((o, j) => `<li><b>${L[j]})</b> ${esc(o)}</li>`).join('')}</ol></li>`).join('')}</ol>
      <section class="pq-sols"><h2>Soluciones y explicaciones · Tema ${tp.b}.${tp.t}</h2>
        <p class="pq-clave">${qs.map((q, i) => `<span><b>${i + 1}</b> ${L[q.c] || '—'}</span>`).join('')}</p>
        ${qs.map((q, i) => `<p class="pq-sol"><b>${i + 1}. ${L[q.c] || '—'}) ${esc(q.o[q.c] || '')}</b> ${q.e ? esc(q.e) : ''}</p>`).join('')}</section>` : '<p>No hay preguntas oficiales de este tema.</p>'}
      <p class="pt-foot">TAI Campus · Tema ${tp.b}.${tp.t} · Preguntas oficiales INAP · Impreso el ${date}</p>
    </article>`;
  }
  // Petición de audio sin claves: abre una incidencia rellena en GitHub con TU sesión. Solo se atienden las del propietario del repositorio.
  const REPO = 'z115666/simulador-tai';
  function pedirAudio(sel, v) {
    const ok = /^(?:(?:I|II|III|IV)|(?:I|II|III|IV)-(?:10|[1-9]))$/.test(sel); if (!ok) return;
    const w = AUDIO_VARS[v] ? v : 'clase';
    const u = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(`[audio] ${sel} ${w}`)}&body=${encodeURIComponent('Petición de audio desde TAI Campus. Pulsa «Create» para enviarla; no hace falta escribir nada.')}`;
    window.open(u, '_blank', 'noopener,noreferrer');
  }
  /* ---------- Avisar de un error en una pregunta: incidencia rellenada en GitHub; la envía el usuario con su sesión. */
  const ERR = { respuesta: 'La respuesta marcada no es correcta', enunciado: 'El enunciado o las opciones están mal', explicacion: 'La explicación está mal o no se entiende', caducada: 'Ha quedado desactualizada', tema: 'No es de este tema' };
  const errBtn = (q) => (q && QMAP[q.id] && q.origen !== 'importada' ? `<button class="btn ghost sm" type="button" data-errq="${esc(q.id)}">${ico('flag', 'sm')} Avisar de un error</button>` : '');
  function avisaError(id) {
    const q = QMAP[id]; if (!q) return;
    openSheet('Avisar de un error', `<p class="small">${esc(q.q.length > 220 ? q.q.slice(0, 218) + '…' : q.q)}</p>
      <label class="field"><span>¿Qué falla?</span><select id="errT">${Object.entries(ERR).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
      <label class="field" style="margin-top:12px"><span>Detalle (opcional)</span><textarea id="errX" maxlength="500" style="min-height:90px" placeholder="Por ejemplo: según el art. 30, el plazo es de 10 días"></textarea></label>
      <div class="notice warn small" style="margin-top:12px"><b>Es público.</b> El aviso se publica en GitHub con tu usuario. No escribas datos personales.</div>
      <div class="row" style="margin-top:14px"><button class="btn" type="button" data-errgo="${esc(id)}">${ico('ext', 'sm')} Abrir el aviso en GitHub</button></div>
      <p class="small muted" style="margin-top:12px">Se abre ya escrito: pulsa «Create» para enviarlo. La pregunta se revisa en la siguiente sesión de temas.</p>`);
  }
  function enviaError(id) {
    const q = QMAP[id]; const t = $('#errT').value; if (!q || !ERR[t]) return; const x = $('#errX').value.trim().slice(0, 500);
    const cuerpo = `**Pregunta:** \`${id}\`\n**Tema:** ${q.b && q.t ? `${q.b}.${q.t}` : 'sin clasificar'}\n**Motivo:** ${ERR[t]}\n${x ? `**Detalle:** ${x}\n` : ''}\n> ${q.q.replace(/\s+/g, ' ').slice(0, 400)}\n\nRespuesta marcada: ${L[q.c]}) ${q.o[q.c].slice(0, 200)}`;
    window.open(`https://github.com/${REPO}/issues/new?title=${encodeURIComponent(`[pregunta] ${id} · ${t}`)}&body=${encodeURIComponent(cuerpo)}`, '_blank', 'noopener,noreferrer'); closeSheet();
  }
  function audioPedido(k) {
    const tp = TMAP[k];
    openSheet('Pedir el audio', `<p>Deja la petición en cola para que Claude genere el audio en tu cuaderno de NotebookLM.</p>
      <label class="field"><span>Contenido</span><select id="pedSel"><option value="${k}">Solo el tema ${tp.b}.${tp.t}</option><option value="${tp.b}">Bloque ${tp.b} completo</option></select></label>
      <label class="field"><span>Tipo de audio</span><select id="pedVar">${Object.entries(AUDIO_VARS).map(([v, o]) => `<option value="${v}">${o.t}</option>`).join('')}</select></label>
      <div class="row" style="margin-top:14px"><button class="btn" type="button" data-pedir>${ico('ext', 'sm')} Enviar petición</button></div>
      <p class="small muted" style="margin-top:12px">Se abre GitHub con la petición escrita: pulsa «Create» y ya está. No se guarda ninguna clave en esta web. Después pídele a Claude «haz los audios pendientes», con el ordenador encendido y la app de Claude abierta.</p>`);
  }
  const temaFallos = (k) => Q.filter((q) => q.b + '-' + q.t === k && S.fallos[q.id] !== undefined);
  function nlmPanel(k) {
    const list = nlmList(); const nf = temaFallos(k).length;
    return `<section class="card nlm" style="margin-top:16px" aria-labelledby="nlmTit">
      <h2 id="nlmTit">Estudia este tema con NotebookLM</h2>
      <p class="small muted">Elige qué quieres y te guío en 3 pasos: el tema en tu cuaderno, la orden copiada y dónde pegarla.${(PL.nlmSrc || {})[k] ? ' Este tema ya está en tu cuaderno.' : ''}</p>
      ${list.length ? `<label class="field"><span>Cuaderno</span><select data-nlm-sel>${list.map((n, i) => `<option value="${i}" ${(S.cfg.nlmSel || 0) === i ? 'selected' : ''}>${esc(n.n)}</option>`).join('')}</select></label>` : `<p class="small">No tienes cuadernos guardados. <a href="#/ajustes">Añádelos en Ajustes</a>.</p>`}
      <div class="row" style="margin-bottom:10px">
        <button class="btn secondary sm" type="button" data-nlm="src" data-k="${k}">${ico('down', 'sm')} Descargar tema como fuente (.md)</button>
        <button class="btn secondary sm" type="button" data-nlm="copy" data-k="${k}">Copiar el texto del tema</button>
      </div>
      <div class="nlm-acts">
        <button class="btn sm" type="button" data-pedaudio="${k}">${ico('play', 'sm')} Pedir audio</button>
        <button class="btn sm" type="button" data-nlm="audio" data-k="${k}">${ico('play', 'sm')} Hacer el audio yo</button>
        <button class="btn sm" type="button" data-nlm="test" data-k="${k}">${ico('test', 'sm')} Test tipo INAP</button>
        <button class="btn sm" type="button" data-nlm="cards" data-k="${k}">${ico('cards', 'sm')} Tarjetas</button>
        <button class="btn sm" type="button" data-nlm="guia" data-k="${k}">${ico('list', 'sm')} Guía y mapa mental</button>
        <button class="btn sm" type="button" data-nlm="fallos" data-k="${k}" ${nf ? '' : 'disabled'}>${ico('repeat', 'sm')} Explícame mis ${nf} fallos</button>
      </div>
    </section>`;
  }

  function vReader(k, secId) {
    const tp = TMAP[k]; const x = TEMARIO[k];
    S.cfg.last = k; if (rMode === 'full') { S.cfg.lastRead = Object.assign({}, S.cfg.lastRead, { [k]: Date.now() }); } save('cfg');
    const idx = TEMAS.findIndex((t) => t.key === k); const prev = TEMAS[idx - 1], next = TEMAS[idx + 1];
    const qs = byTema[k] || []; const qof = qs.filter((q) => q.origen === 'oficial');
    const cards = cardsFor(k); const pc = mastery(k); const nf = temaFallos(k).length;
    const sec = (location.hash.match(/\/sec-(\w+)/) || [])[1];
    if (sec) rMode = 'full';
    const body = rMode === 'chuleta' ? chuletaHTML(k) : rMode === 'exam' ? examQsHTML(k) : articleHTML(k, { practica: true });
    const kos = fallosApartado(k);
    const tab = (v, l) => `<button type="button" role="tab" class="seg" data-rmode="${v}" aria-controls="rBody" aria-selected="${rMode === v}">${l}</button>`;
    const toc = x ? `${x.clave ? `<a href="#/temario/${k}/sec-clave" data-goto="sec-clave">Ideas clave</a>` : ''}
          ${(x.secciones || []).map((s, i) => `<a href="#/temario/${k}/sec-${i}" data-goto="sec-${i}">${esc(s.h)}${estrella(k, i, 'toc-imp')}${kos[i] ? ` <span class="toc-ko" title="Fallos pendientes">${kos[i]}<span class="sr-only"> fallos pendientes</span></span>` : ''}</a>`).join('')}
          ${x.trampas ? `<a href="#/temario/${k}/sec-trampas" data-goto="sec-trampas">Trampas del tribunal</a>` : ''}` : '';
    const pos = rMode === 'full' && !sec ? (S.cfg.pos || {})[k] : null; const seguir = pos != null && x && x.secciones && x.secciones[pos];
    view().innerHTML = `
      <nav class="reader-tools" aria-label="Herramientas de lectura">
        <a class="btn ghost sm" href="#/temario">${ico('left', 'sm')} Temario</a>
        <div class="row">
          <div class="fs-ctl" role="group" aria-label="Tamaño de letra"><button type="button" data-fs="-1" aria-label="Reducir letra">A−</button><button type="button" data-fs="1" aria-label="Aumentar letra">A+</button></div>
          <button class="btn secondary sm" type="button" data-printmenu="${k}">${ico('print', 'sm')} Imprimir / PDF</button>
        </div>
      </nav>
      <div class="segs" role="tablist" aria-label="Modo de estudio">${tab('full', 'Temario completo')}${tab('chuleta', 'Chuleta')}${tab('exam', `Preguntas de examen (${qof.length})`)}</div>
      <div class="row tts" id="ttsBox" data-k="${k}" style="margin:-6px 0 14px"></div>
      ${rMode === 'chuleta' && PL.rev[k] ? `<div class="notice info" style="margin-bottom:14px"><b>Repaso espaciado:</b> ${PL.rev[k].due <= endToday() ? 'toca repasar esta chuleta hoy.' : 'próximo repaso el ' + fmtDate(PL.rev[k].due) + '.'} <button class="btn sm" type="button" data-revdone="${k}" style="margin-left:8px">${ico('check', 'sm')} He repasado la chuleta</button></div>` : ''}
      <div class="reader">
        <div>
          ${seguir ? `<p class="seguir"><a class="btn secondary" href="#/temario/${k}/sec-${pos}" data-goto="sec-${pos}">${ico('right', 'sm')} Seguir por: ${esc(seguir.h)}</a></p>` : ''}
          ${rMode === 'full' && toc ? `<details class="toc-m"><summary>Índice del tema (${(x.secciones || []).length} apartados)</summary><nav aria-label="Índice del tema">${toc}</nav></details>` : ''}
          <div id="rBody" role="tabpanel" data-k="${k}" data-modo="${rMode}">${body}</div>
          ${metodosHTML(k)}
          <section class="card" style="margin-top:16px" aria-labelledby="practTit">
            <h2 id="practTit">${S.check[k] ? 'Practica este tema' : '¿Has terminado de leer? Comprueba lo que sabes'}</h2>
            ${S.check[k] ? '' : `<p class="small" style="margin:0 0 8px">Haz el test del tema, en tandas de 20 que empiezan por tus fallos y las que no has visto: con un <b>70 % o más</b> se marca como estudiado, entra en el repaso espaciado (7, 21 y 45 días) y pasas al siguiente del plan.</p>`}
            <p class="small muted">${pc != null ? `Tu acierto actual: <b>${pc} %</b> en las últimas ${S.stats[k].n} respuestas. ` : ''}${qs.length} preguntas sin repetir (${qof.length} oficiales INAP 2018-2025) y ${cards.length} tarjetas.</p>
            <div class="row">
              <button class="btn" type="button" data-act="tema" data-k="${k}" ${qs.length ? '' : 'disabled'}>${ico('test', 'sm')} Test del tema (${Math.min(TANDA, qs.length)})</button>
              ${qs.length > TANDA ? `<button class="btn ghost" type="button" data-act="tematodas" data-k="${k}">Todas (${qs.length})</button>` : ''}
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
          ${toc}` : ''}
          <div class="card flat" style="margin-top:16px;padding:14px"><p class="small" style="margin:0 0 8px"><b>${esc(pesoLabel(k).t)}</b></p><p class="small muted" style="margin:0">${inapCount[k]} preguntas oficiales INAP de este tema en 2018-2025 (sin repetidas).</p></div>
        </aside>
      </div>`;
    drawTts();
    if (sec) setTimeout(() => { const el = document.getElementById('sec-' + sec); el && el.scrollIntoView({ block: 'start' }); }, 30);
  }

  // Recuerda por qué apartado vas en cada tema. Se guarda solo en este dispositivo.
  let posT = 0;
  window.addEventListener('scroll', () => {
    clearTimeout(posT); posT = setTimeout(() => {
      const rb = $('#rBody'); if (!rb || rb.dataset.modo !== 'full' || !TMAP[rb.dataset.k]) return;
      const ss = $$('section[id^="sec-"]', rb); let i = -1; ss.forEach((el, n) => { if (el.getBoundingClientRect().top < innerHeight * 0.4) i = n; });
      if (i < 1) return; const k = rb.dataset.k; const pos = Object.assign({}, S.cfg.pos);
      if (i === ss.length - 1 && ss[i].getBoundingClientRect().bottom < innerHeight) delete pos[k]; else pos[k] = i;
      if (pos[k] !== (S.cfg.pos || {})[k]) { S.cfg.pos = pos; save('cfg'); }
    }, 400);
  }, { passive: true });

  function printMenu(k) {
    openSheet('Imprimir o guardar en PDF', `<p class="small muted">Se abre el diálogo de impresión del navegador. Para obtener un PDF elige «Guardar como PDF» como impresora (en el móvil: Compartir → Imprimir → pellizcar la vista previa → Guardar).</p>
      <div class="stack">
        <button class="btn" type="button" data-print="${k}">${ico('book', 'sm')} Tema para estudiar</button>
        <button class="btn secondary" type="button" data-print="chuleta:${k}">${ico('target', 'sm')} Repaso: ideas clave, trampas y autoevaluación</button>
        <button class="btn secondary" type="button" data-print="ficha:${k}">${ico('note', 'sm')} Ficha de última hora, en una cara</button>
        ${EST ? `<button class="btn secondary" type="button" data-print="mapa:${k}">${ico('mapa', 'sm')} Mapa mental</button>` : ''}
        <button class="btn secondary" type="button" data-print="exam:${k}">${ico('test', 'sm')} Preguntas oficiales, con las soluciones aparte</button>
        <button class="btn secondary" type="button" data-print="pack:${k}">${ico('print', 'sm')} Todo junto: tema y preguntas oficiales</button>
        <label class="check"><input type="checkbox" id="pMargen" ${S.cfg.margen ? 'checked' : ''}> Dejar un margen ancho para anotar en el tema (usa más papel)</label>
      </div>`);
    $('#pMargen').addEventListener('change', (e) => { S.cfg.margen = e.target.checked; save('cfg'); });
  }
  function printTemas(scope) {
    closeSheet();
    const [kind, k1] = scope.includes(':') ? scope.split(':') : ['tema', scope];
    const keys = k1 === 'ALL' ? TEMAS.map((t) => t.key) : BLQS.includes(k1) ? TEMAS.filter((t) => t.b === k1).map((t) => t.key) : [k1];
    if (!keys.every((k) => TMAP[k])) return;
    const one = (k) => kind === 'ficha' ? printFichaHTML(k) : kind === 'chuleta' ? printTemaHTML(k, { chuleta: true }) : kind === 'exam' ? printExamQsHTML(k) : kind === 'mapa' ? printMapaHTML(k) : kind === 'pack' ? printTemaHTML(k) + printExamQsHTML(k) : printTemaHTML(k);
    const pa = $('#printArea'); pa.classList.toggle('con-margen', !!S.cfg.margen && (kind === 'tema' || kind === 'pack'));
    pa.innerHTML = `${keys.length > 1 ? `<article class="pt pt-cover"><p class="pt-band"><span>Oposición TAI · C1 · AGE</span><span>${esc(PRG.boe)}</span></p><h1>Temario TAI · ${k1 === 'ALL' ? 'completo' : 'Bloque ' + esc(k1)}</h1><p class="pt-meta">${esc(PRG.convocatoria)}</p><ol class="pt-cover-list">${keys.map((k) => `<li><b>${esc(TMAP[k].b + '.' + TMAP[k].t)}</b> ${esc(TMAP[k].tit)}</li>`).join('')}</ol><p class="pt-foot">Impreso el ${new Date().toLocaleDateString('es-ES')}.</p></article>` : ''}${keys.map(one).join('')}`;
    setTimeout(() => window.print(), 60);
  }
  window.addEventListener('afterprint', () => { const pa = $('#printArea'); if (pa) pa.innerHTML = ''; });



  /* =========================================================== Métodos de estudio: huecos, recuerdo libre y mapa mental */
  const MET = {
    huecos: { t: 'Completar huecos', ic: 'hueco', s: 'Escribe el plazo, el artículo, el puerto o el término que falta.' },
    recuerdo: { t: 'Recuerdo libre', ic: 'note', s: 'Escribe lo que recuerdas de un apartado y compáralo.' },
    mapa: { t: 'Mapa mental', ic: 'mapa', s: 'El tema de un vistazo: despliega solo lo que necesites.' }
  };
  function metodosHTML(k) {
    if (!EST || !TEMARIO[k]) return '';
    const nh = huecosDe(k).length;
    return `<section class="card" style="margin-top:16px" aria-labelledby="metTit"><h2 id="metTit">Fija el tema</h2>
      <div class="met-grid">${Object.entries(MET).filter(([m]) => m !== 'huecos' || nh).map(([m, o]) => `<a class="met" href="#/${m}/${k}"><span class="met-ic">${ico(o.ic)}</span><span><b>${o.t}${m === 'huecos' ? ` (${nh})` : ''}</b><span class="small muted">${o.s}</span></span></a>`).join('')}</div></section>`;
  }
  const metHead = (k, m, extra = '') => `<div class="row between" style="margin-bottom:12px"><a class="btn ghost sm" href="#/temario/${k}">${ico('left', 'sm')} Volver al tema</a>${extra}</div><p class="eyebrow">${MET[m].t} · ${esc(temaName(k))}</p>`;
  const verTema = (k, sec) => (sec != null ? `<a class="btn ghost sm" href="#/temario/${k}/sec-${sec}">${ico('book', 'sm')} Ver en el tema</a>` : '');

  /* ---------- Completar huecos */
  let HS = null;
  const PESO = { plazo: 5, mayoria: 5, puerto: 5, cifra: 4, termino: 3, articulo: 3, norma: 2 };
  function vHuecos(k, solo) {
    const all = huecosDe(k);
    if (!all.length) { view().innerHTML = `<div class="fc-stage">${metHead(k, 'huecos')}<h1>Este tema no tiene huecos</h1><p>Prueba el recuerdo libre o las tarjetas.</p></div>`; return; }
    let cola = HS && HS.k === k && solo === 'fallos' ? HS.mal.slice() : null;
    if (!cola || !cola.length) {
      if (solo) history.replaceState(null, '', '#/huecos/' + k);
      // primero lo fallado que ya toca; después, al azar dando más peso a plazos, mayorías, puertos y cifras
      const due = shuffle(all.filter((h) => S.fc[h.id] && S.fc[h.id].due <= endToday()));
      const resto = all.filter((h) => !S.fc[h.id]).map((h) => ({ h, o: Math.pow(Math.random(), 1 / PESO[h.tipo]) })).sort((a, b) => b.o - a.o).map((x) => x.h);
      cola = due.concat(resto).slice(0, 10);
      if (!cola.length) cola = shuffle(all).slice(0, 10);
    }
    HS = { k, cola, i: 0, ok: 0, mal: [], fase: 'pide', resp: '', pista: false };
    drawHueco();
  }
  function drawHueco() {
    const { k, cola, i } = HS; const h = cola[i];
    if (!h) {
      const n = cola.length;
      view().innerHTML = `<div class="fc-stage">${metHead(k, 'huecos')}<h1 tabindex="-1">${HS.ok} de ${n} huecos bien</h1>
        <p>${HS.mal.length ? `Los ${HS.mal.length === 1 ? 'que has fallado vuelve' : 'fallados vuelven'} mañana en tus tarjetas, con la repetición espaciada.` : 'Pleno. Vuelve otro día: salen huecos distintos.'}</p>
        ${HS.mal.length ? `<ul class="card met-lista">${HS.mal.map((x) => `<li>${esc(x.antes)}<b>${esc(x.r)}</b>${esc(x.despues)}</li>`).join('')}</ul>` : ''}
        <div class="row" style="margin-top:14px">${SESS ? '<button class="btn" type="button" data-sess="next">Siguiente paso</button>' : `<button class="btn" type="button" data-met="h-otros">Otros 10 huecos</button>`}${HS.mal.length ? '<button class="btn secondary" type="button" data-met="h-fallos">Repetir los fallados</button>' : ''}<a class="btn ghost" href="#/temario/${k}">Volver al tema</a></div></div>`;
      $('h1', view()).focus(); return;
    }
    const r = HS.fase === 'ver'; const bien = HS.bien;
    const pista = HS.pista && !r ? `<p class="small" style="margin:8px 0 0">Pista: empieza por «${esc(h.r[0])}» y tiene ${plural(h.r.length, 'carácter', 'caracteres')}.</p>` : '';
    view().innerHTML = `<div class="fc-stage">${metHead(k, 'huecos', `<span class="small muted num">${i + 1} / ${cola.length}</span>`)}
      <div class="progress brand" style="margin-bottom:16px"><i style="width:${(i / cola.length) * 100}%"></i></div>
      <h1 class="sr-only">Hueco ${i + 1} de ${cola.length}</h1>
      <div class="card pad-lg">
        <p class="hueco-txt" id="hTxt">${esc(h.antes)}<span class="hueco ${r ? (bien ? 'ok' : 'ko') : ''}">${r ? esc(h.r) : '<span aria-label="hueco">?</span>'}</span>${esc(h.despues)}</p>
        <form id="hForm" autocomplete="off"><label class="field"><span>Escribe ${/^(mayoría|cifra)$/.test(h.etiqueta) ? 'la' : 'el'} ${esc(h.etiqueta)}</span>
          <input id="hIn" type="text" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${r ? 'next' : 'done'}" aria-describedby="hTxt" value="${esc(HS.resp)}" ${r ? 'readonly' : ''}></label>
          ${pista}
          ${r ? `<div class="feedback ${bien ? 'ok' : 'ko'}" role="status"><b>${bien ? (HS.errata ? '¡Bien! Revisa cómo se escribe.' : '¡Bien!') : 'No.'} Es «${esc(h.r)}»</b>${bien ? '' : 'Volverá mañana en tus tarjetas.'}</div>` : ''}
          <div class="row" style="margin-top:14px">${r ? `<button class="btn" type="submit" id="hSig">${i === cola.length - 1 ? 'Ver resultado' : 'Siguiente'} ${ico('right', 'sm')}</button>${bien ? '' : '<button class="btn secondary" type="button" data-met="h-valia">Mi respuesta valía</button>'}${verTema(k, h.sec)}` : `<button class="btn" type="submit">Comprobar</button><button class="btn secondary" type="button" data-met="h-nose">No lo sé</button>${HS.pista ? '' : '<button class="btn ghost" type="button" data-met="h-pista">Pista</button>'}`}</div>
        </form></div></div>`;
    $('#hForm').addEventListener('submit', (e) => { e.preventDefault(); if (HS.fase === 'ver') huecoSig(); else if ($('#hIn').value.trim()) huecoVer($('#hIn').value); });
    if (r) $('#hSig').focus(); else { const el = $('#hIn'); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }
  function huecoVer(resp) {
    const g = EST.corrige(resp, HS.cola[HS.i]); HS.resp = resp; HS.bien = g.ok; HS.errata = !!g.errata; HS.fase = 'ver'; HS.antes = S.fc[HS.cola[HS.i].id] ? { ...S.fc[HS.cola[HS.i].id] } : null;
    anotaHueco(g.ok); logAct('h'); drawHueco();
  }
  // Los fallos entran en las tarjetas con repetición espaciada; un acierto solo avanza las que ya estaban y tocaban hoy.
  function anotaHueco(ok) {
    const id = HS.cola[HS.i].id; const p = S.fc[id];
    if (!ok) { S.fc[id] = { ef: Math.max(1.3, (p ? p.ef : 2.5) - 0.2), iv: 1, reps: 0, lapses: (p ? p.lapses || 0 : 0) + 1, due: Date.now() + DAY }; HS.mal.push(HS.cola[HS.i]); }
    else { HS.ok++; if (p && p.due <= endToday()) { const iv = p.reps ? Math.round(p.iv * p.ef) : 3; S.fc[id] = { ...p, iv, reps: (p.reps || 0) + 1, due: Date.now() + iv * DAY }; } }
    save('fc');
  }
  function huecoSig() { HS.i++; HS.fase = 'pide'; HS.resp = ''; HS.pista = false; drawHueco(); }

  /* ---------- Recuerdo libre */
  let RL = null;
  const recId = (k, s) => `${k}|${EST.hash(s.h.replace(/^\d+\.\s*/, ''))}`;
  const recSecs = (k) => ((TEMARIO[k] || {}).secciones || []).map((s, i) => ({ s, i, id: recId(k, s), t: s.h.replace(/^\d+\.\s*/, '') })).filter((x) => !/^cómo lo pregunta/i.test(x.t) && EST.puntos(x.s).length);
  function vRecuerdo(k, sec) {
    const L2 = recSecs(k);
    const el = sec != null ? L2.find((x) => String(x.i) === String(sec)) : null;
    if (el) { const b = LS.get('rec_borrador', null); RL = { k, ...el, puntos: EST.puntos(el.s), fase: 'escribe', txt: b && b.id === el.id ? String(b.txt) : '' }; drawRec(); return; }
    // sin apartado: se propone el que nunca se ha hecho o el que peor se recordó
    const orden = L2.slice().sort((a, b) => ((S.rec[a.id] || {}).pc ?? -1) - ((S.rec[b.id] || {}).pc ?? -1) || a.i - b.i);
    const sug = orden[0]; RL = null;
    view().innerHTML = `<div class="fc-stage">${metHead(k, 'recuerdo')}<h1>¿Qué apartado recuerdas?</h1>
      <p>Escribe todo lo que recuerdes sin mirar y compáralo después. Cuesta más que releer, y por eso se queda.</p>
      ${sug ? `<a class="btn" href="#/recuerdo/${k}/${sug.i}">${ico('play', 'sm')} Empezar por «${esc(sug.t.length > 48 ? sug.t.slice(0, 46) + '…' : sug.t)}»</a>` : ''}
      <div class="list" style="margin-top:16px">${L2.map((x) => { const r = S.rec[x.id]; return `<a class="list-item" href="#/recuerdo/${k}/${x.i}"><span class="dot ${r ? (r.pc >= 80 ? 'good' : r.pc >= 50 ? 'mid' : 'bad') : ''}" aria-hidden="true"></span><span class="grow"><span class="title">${esc(x.t)}</span><br><span class="small muted">${r ? `Recordaste el ${r.pc} % · ${fmtDate(r.f)}` : 'Sin hacer'}</span></span></a>`; }).join('')}</div></div>`;
  }
  function drawRec() {
    const { k } = RL;
    if (RL.fase === 'escribe') {
      view().innerHTML = `<div class="fc-stage">${metHead(k, 'recuerdo')}<h1>${esc(RL.t)}</h1>
        <label class="field"><span>Escribe lo que recuerdes, sin mirar el tema</span><textarea id="recTxt" class="rec-txt" maxlength="6000" placeholder="Ideas sueltas, cifras, artículos, siglas… El orden da igual.">${esc(RL.txt)}</textarea></label>
        <div class="row" style="margin-top:14px"><button class="btn" type="button" data-met="r-ver">Comparar con el tema</button><a class="btn ghost" href="#/recuerdo/${k}">Elegir otro apartado</a></div></div>`;
      const ta = $('#recTxt'); ta.focus(); ta.addEventListener('input', () => { RL.txt = ta.value; LS.set('rec_borrador', { id: RL.id, txt: ta.value }); });
      return;
    }
    const n = RL.puntos.length;
    view().innerHTML = `<div class="fc-stage rec-ancho">${metHead(k, 'recuerdo')}<h1 tabindex="-1">${esc(RL.t)}</h1>
      <div class="rec-dos"><section class="card" aria-labelledby="recA"><h2 id="recA">Lo que has escrito</h2><p class="rec-mio">${RL.txt.trim() ? esc(RL.txt) : '<span class="muted">Nada esta vez.</span>'}</p></section>
      <section class="card" aria-labelledby="recB"><h2 id="recB">Lo que dice el tema</h2><p class="small muted">Deja marcado lo que sí has recordado. La app te sugiere, tú decides.</p>
        <ul class="rec-puntos">${RL.puntos.map((p, i) => `<li><label><input type="checkbox" data-recp="${i}" ${RL.sel[i] ? 'checked' : ''}><span>${esc(p)}</span></label></li>`).join('')}</ul></section></div>
      <div class="card row between" style="margin-top:16px"><p style="margin:0" aria-live="polite" id="recPc"></p><div class="row"><button class="btn" type="button" data-met="r-guardar">Guardar resultado</button>${verTema(k, RL.i)}</div></div></div>`;
    const upd = () => { const m = RL.sel.filter(Boolean).length; $('#recPc').innerHTML = `Has recordado <b>${m} de ${n}</b> (${Math.round((m / n) * 100)} %)`; };
    $$('[data-recp]').forEach((c) => c.addEventListener('change', () => { RL.sel[+c.dataset.recp] = c.checked; upd(); })); upd(); $('h1', view()).focus();
  }

  /* ---------- Mapa mental */
  let MAPA = null;
  function vMapa(k) {
    const ramas = EST.mapa(TEMARIO[k]) || []; MAPA = k; let id = 0;
    const nodo = (n, nivel) => {
      const hijos = n.h && n.h.length; const abre = hijos || n.x; const cid = `mm-${id++}`;
      const caja = abre ? `<button type="button" class="mm-n" aria-expanded="false" aria-controls="${cid}" data-met="m-nodo"><span>${esc(n.t)}</span></button>` : `<span class="mm-n">${esc(n.t)}</span>`;
      const dentro = hijos ? `<ul id="${cid}" hidden>${n.h.map((c) => (c.x && nivel >= 2 ? `<li><p class="mm-x"><b>${esc(c.t)}:</b> ${esc(c.x)}</p></li>` : nodo(c, nivel + 1))).join('')}</ul>` : n.x ? `<p class="mm-x" id="${cid}" hidden>${esc(n.x)}</p>` : '';
      return `<li class="mm-l${nivel}">${caja}${dentro}</li>`;
    };
    view().innerHTML = `${metHead(k, 'mapa')}<h1>${esc(TEMARIO[k].tit || TMAP[k].tit)}</h1>
      <div class="row" style="margin:12px 0"><button class="btn secondary sm" type="button" data-met="m-ramas">Desplegar los apartados</button><button class="btn secondary sm" type="button" data-met="m-cerrar">Plegar todo</button><button class="btn secondary sm" type="button" data-print="mapa:${k}">${ico('print', 'sm')} Imprimir</button><span class="small muted">Pulsa una rama para abrirla.</span></div>
      <nav class="mm blq-${TMAP[k].b}" id="mm" aria-label="Mapa mental del tema"><ul>${ramas.map((r, i) => nodo(r, 1).replace('<li class="mm-l1"', `<li class="mm-l1 mm-c${i % 6}"`)).join('')}</ul></nav>`;
  }
  const mmAbre = (b, v) => { if (!b || !b.hasAttribute('aria-expanded')) return; b.setAttribute('aria-expanded', v); const c = document.getElementById(b.getAttribute('aria-controls')); if (c) c.hidden = !v; };
  // Flechas: arriba y abajo recorren lo visible; derecha abre; izquierda cierra o sube a la rama.
  function mapaTecla(e) {
    const b = e.target.closest && e.target.closest('#mm button.mm-n'); if (!b || e.ctrlKey || e.metaKey || e.altKey) return false;
    const vis = $$('#mm button.mm-n').filter((x) => x.offsetParent !== null); const i = vis.indexOf(b); const ab = b.getAttribute('aria-expanded') === 'true'; let f = null;
    if (e.key === 'ArrowDown') f = vis[i + 1]; else if (e.key === 'ArrowUp') f = vis[i - 1]; else if (e.key === 'Home') f = vis[0]; else if (e.key === 'End') f = vis[vis.length - 1];
    else if (e.key === 'ArrowRight') { if (ab) f = $('button.mm-n', b.nextElementSibling); else mmAbre(b, true); }
    else if (e.key === 'ArrowLeft') { if (ab) mmAbre(b, false); else { const ul = b.parentElement.parentElement; f = ul && ul.previousElementSibling && ul.previousElementSibling.matches('button.mm-n') ? ul.previousElementSibling : null; } }
    else return false;
    e.preventDefault(); if (f) f.focus(); return true;
  }
  function printMapaHTML(k) {
    const x = TEMARIO[k]; const tp = TMAP[k]; if (!EST || !x) return '';
    // En papel: concepto y dato breve. Fuera las frases cortadas y los ejercicios, que ocupan y no ayudan a memorizar.
    const corto = (n) => { const d = n.h.length ? n.h.map((c) => c.x).join(' · ') : n.x; return d && d.length <= 60 ? ` <span class="pm-d">${esc(d)}</span>` : ''; };
    const ramas = EST.mapa(x).filter((r) => !/ejercicio|resuelt|^cómo lo pregunta/i.test(r.t)).map((r) => { const h = r.h.filter((n) => !n.t.endsWith('…')); return { ...r, h: h.length ? h : r.h }; });
    return `<article class="pt pm blq-${tp.b}"><header class="pt-head"><p class="pt-band"><span>Oposición TAI · C1 · AGE</span><span>Mapa mental · Bloque ${tp.b}</span></p>
      <div class="pt-title"><span class="pt-code">${tp.b}.${tp.t}</span><h1>${esc(x.tit || tp.tit)}</h1></div></header>
      <div class="pm-ramas">${ramas.map((r) => `<section class="pm-r"><h2>${esc(r.t)}</h2><ul>${r.h.map((n) => `<li><b>${esc(n.t)}</b>${corto(n)}</li>`).join('')}</ul></section>`).join('')}</div>
      <p class="pt-foot">TAI Campus · Tema ${tp.b}.${tp.t} · Mapa mental · Impreso el ${new Date().toLocaleDateString('es-ES')}</p></article>`;
  }
  function metAccion(b) {
    const a = b.dataset.met;
    if (a === 'h-nose' && HS) huecoVer('');
    else if (a === 'h-pista' && HS) { HS.resp = $('#hIn').value; HS.pista = true; drawHueco(); }
    else if (a === 'h-valia' && HS) { const id = HS.cola[HS.i].id; if (HS.antes) S.fc[id] = HS.antes; else delete S.fc[id]; HS.mal.pop(); HS.bien = true; HS.errata = false; anotaHueco(true); drawHueco(); }
    else if (a === 'h-otros' && HS) vHuecos(HS.k);
    else if (a === 'h-fallos' && HS) vHuecos(HS.k, 'fallos');
    else if (a === 'r-ver' && RL) { RL.txt = $('#recTxt').value; RL.sel = RL.puntos.map((p) => EST.mencionado(RL.txt, p)); RL.fase = 'compara'; drawRec(); window.scrollTo(0, 0); }
    else if (a === 'r-guardar' && RL) {
      const pc = Math.round((RL.sel.filter(Boolean).length / RL.puntos.length) * 100); const p = S.rec[RL.id];
      S.rec[RL.id] = { pc, f: Date.now(), n: (p ? p.n || 0 : 0) + 1 }; save('rec'); LS.del('rec_borrador'); logAct('r');
      toast(pc >= 80 ? `${pc} % recordado. Apartado dominado.` : `${pc} % recordado. Vuelve a este apartado en unos días.`); nav('#/recuerdo/' + RL.k);
    }
    else if (a === 'm-nodo') mmAbre(b, b.getAttribute('aria-expanded') !== 'true');
    else if (a === 'm-ramas') $$('#mm > ul > li > button').forEach((x) => mmAbre(x, true));
    else if (a === 'm-cerrar') $$('#mm button.mm-n').forEach((x) => mmAbre(x, false));
  }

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
  // Órdenes de audio pensadas para escuchar sin pantalla (metro, coche): conversación entre dos presentadores.
  const AUDIO_VARS = {
    clase: { t: 'Clase completa (15-25 min)', fmt: 'formato «Análisis en profundidad» (o el predeterminado) y duración «Más largo»' },
    expres: { t: 'Repaso exprés (5-8 min)', fmt: 'formato «Breve» y duración «Más corto»' },
    trampas: { t: 'Trampas y simulacro oral (10-15 min)', fmt: 'formato «Debate» (o el predeterminado)' }
  };
  function audioPrompt(k, v) {
    const tn = k ? `el tema ${TMAP[k].b}.${TMAP[k].t} (${TMAP[k].tit})` : 'los temas de mi pack semanal y mis fallos';
    const common = `Idioma: español de España. Usa solo las fuentes seleccionadas. Es para escuchar en el metro o en el coche, sin mirar la pantalla: no hagas referencia a tablas, imágenes ni «como se ve aquí»; convierte las tablas en comparaciones habladas («A frente a B»). Di en voz alta números, plazos, porcentajes y artículos («artículo 103 de la Constitución»), y la primera vez que salga una sigla di qué significa. Tono de profesor de academia cercano, sin relleno ni introducciones largas.`;
    if (v === 'expres') return `Conversación breve entre dos presentadores para repasar ${tn} de la oposición TAI (C1, AGE) justo antes de un examen. ${common}
Estructura: 1) el tema en tres frases; 2) solo las «Ideas clave» con sus cifras exactas; 3) las tres trampas más peligrosas de «Trampas del tribunal»; 4) cierre con 5 preguntas rápidas tipo examen: uno pregunta, pausa breve y el otro responde.`;
    if (v === 'trampas') return `Conversación entre dos presentadores sobre ${tn} de la oposición TAI (C1, AGE) en formato de simulacro oral. ${common}
Estructura: 1) uno de ellos plantea, una a una, todas las «Trampas del tribunal» como si fueran preguntas de examen con su opción incorrecta típica; el otro explica por qué es incorrecta y cuál es la buena, citando la norma o el dato; 2) después, 10 preguntas tipo INAP del tema: se lee la pregunta con sus cuatro opciones, se hace una pausa breve para pensar y se da la respuesta razonada; 3) cierre con las 3 ideas que no se pueden olvidar.`;
    return `Conversación entre dos presentadores que explican ${tn} de la oposición TAI (C1, AGE), como una clase de academia, centrada en lo que pregunta el tribunal del INAP. ${common}
Estructura: 1) mapa del tema en tres frases y por qué cae en el examen; 2) recorrido por los apartados en orden, con un ejemplo cotidiano de cada concepto difícil; 3) detente en todas las «Ideas clave» y en todas las «Trampas del tribunal»: uno plantea la trampa como pregunta y el otro la resuelve; 4) propón 2 o 3 reglas mnemotécnicas; 5) resumen final en un minuto y 5 preguntas rápidas tipo examen con pausa breve antes de cada respuesta.`;
  }
  function nlmPrompt(kind, k, extra) {
    const x = (k && TEMARIO[k]) || {}; const nm = k ? `del tema ${temaName(k)}` : 'de mis fallos';
    const base = 'Responde en español de España. Usa solo las fuentes del cuaderno y cita la norma o el artículo cuando corresponda.';
    if (kind === 'audio') return audioPrompt(k, S.cfg.audioVar || 'clase');
    if (kind === 'test') return `Hazme un test de 15 preguntas ${nm} al estilo del INAP para la oposición TAI: 4 opciones, una sola correcta, penalización de −1/3. Pregúntame de una en una, espera mi respuesta, corrígeme explicando por qué es correcta y por qué fallan las demás, y al final dame la nota y lo que debo repasar. ${base}`;
    if (kind === 'cards') return `Genera 30 tarjetas de estudio ${nm} (pregunta corta → respuesta corta) con los datos que más pregunta el tribunal: plazos, artículos, órganos, cifras, siglas, comandos y diferencias entre conceptos parecidos. ${base}`;
    if (kind === 'guia') return `Elabora una guía de estudio ${nm}: un mapa mental en esquema jerárquico, un cuadro comparativo de los conceptos que se confunden, las 10 cosas que más pregunta el tribunal y 5 reglas mnemotécnicas. ${base}`;
    if (kind === 'fallos') return `He fallado estas preguntas de la oposición TAI${k ? ` (${temaName(k)})` : ''}. Para cada una explícame por qué la respuesta correcta lo es, por qué las otras opciones son incorrectas y qué regla debo recordar. Al final hazme 5 preguntas nuevas parecidas para comprobar que lo he entendido. ${base}\n\n${extra}`;
    return '';
  }
  const fallosText = (qs) => qs.slice(0, 25).map((q, i) => `${i + 1}. ${q.q}\n${q.o.map((o, j) => `   ${L[j]}) ${o}`).join('\n')}\n   Correcta: ${L[q.c]}`).join('\n\n');
  // Asistente en 3 pasos: 1) fuente del tema en el cuaderno, 2) copiar la orden (gesto propio, fiable también en Safari/iPad), 3) abrir el cuaderno y dónde pegarla.
  const NLM_GUIDE = {
    audio: { t: 'Resumen en audio', where: ['En el cuaderno, abre el panel <b>Studio</b> (a la derecha; en el móvil, pestaña Studio).', 'En <b>Resumen de audio</b> pulsa el lápiz o <b>Personalizar</b>.', 'Pega la orden en el cuadro de instrucciones, elige idioma <b>Español</b> y, si te deja, <span data-audiofmt>' + AUDIO_VARS.clase.fmt + '</span>. Pulsa <b>Generar</b>.', 'Tarda unos minutos. Descárgalo o escúchalo en la app NotebookLM del móvil, que permite oírlo con la pantalla bloqueada y en segundo plano.'] },
    test: { t: 'Test tipo INAP', where: ['Pega la orden en el <b>chat</b> del cuaderno (cuadro inferior) y envíala.', 'Responde de una en una: te corrige y al final te da la nota.'] },
    cards: { t: 'Tarjetas', where: ['Pega la orden en el <b>chat</b> del cuaderno y envíala.', 'Si tu cuaderno tiene <b>Tarjetas</b> en Studio, también puedes pulsar su lápiz y pegarla allí.'] },
    guia: { t: 'Guía y mapa mental', where: ['Pega la orden en el <b>chat</b> del cuaderno y envíala.', 'Para el mapa visual, usa también <b>Mapa mental</b> en Studio.'] },
    fallos: { t: 'Explicar mis fallos', where: ['Pega la orden (ya incluye tus preguntas falladas) en el <b>chat</b> del cuaderno y envíala.'] }
  };
  function nlmGuide(kind, k, prompt) {
    const g = NLM_GUIDE[kind]; const list = nlmList(); const up = k && (PL.nlmSrc || {})[k];
    const step = (n, h, body) => `<li class="nlm-step"><span class="nlm-n" aria-hidden="true">${n}</span><div class="grow"><h3>${h}</h3>${body}</div></li>`;
    const s1 = !k ? '' : step(1, 'El tema tiene que estar en tu cuaderno', up ? `<p class="small">${ico('check', 'sm')} Marcado como subido. <button class="btn ghost sm" type="button" data-nlmsrc="${k}" data-v="0">Cambiar</button></p>` : `<p class="small">Solo la primera vez: descárgalo y en NotebookLM pulsa <b>Añadir fuente → Subir</b> (o cópialo y usa <b>Texto copiado</b>). Para que el resultado sea solo de este tema, deja marcada únicamente su fuente en la lista de Fuentes.</p>
        <div class="row"><button class="btn secondary sm" type="button" data-nlm="src" data-k="${k}">${ico('down', 'sm')} Descargar tema (.md)</button><button class="btn secondary sm" type="button" data-nlm="copy" data-k="${k}">Copiar texto del tema</button><button class="btn ghost sm" type="button" data-nlmsrc="${k}" data-v="1">${ico('check', 'sm')} Ya lo he subido</button></div>`);
    const n0 = k ? 2 : 1;
    const vsel = kind === 'audio' ? `<label class="field" style="margin:0 0 8px"><span>Tipo de audio</span><select data-nlmvar>${Object.entries(AUDIO_VARS).map(([v, o]) => `<option value="${v}" ${(S.cfg.audioVar || 'clase') === v ? 'selected' : ''}>${o.t}</option>`).join('')}</select></label>` : '';
    const s2 = step(n0, 'Copia la orden', `${vsel}<textarea readonly class="nlm-prompt" id="nlmPrompt" aria-label="Orden para NotebookLM">${esc(prompt)}</textarea><div class="row"><button class="btn" type="button" data-nlmcopy>${ico('check', 'sm')} Copiar orden</button><span class="small" id="nlmCopied" aria-live="polite"></span></div>`);
    const s3 = step(n0 + 1, 'Abre tu cuaderno y pégala', `${list.length ? `<div class="row"><select data-nlm-sel aria-label="Cuaderno" style="width:auto">${list.map((x, i) => `<option value="${i}" ${(S.cfg.nlmSel || 0) === i ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select><a class="btn" id="nlmGo" href="${esc((list[S.cfg.nlmSel || 0] || list[0]).u)}" target="_blank" rel="noopener noreferrer">${ico('ext', 'sm')} Abrir NotebookLM</a></div>` : '<p class="small"><a href="#/ajustes">Añade tu cuaderno en Ajustes</a>.</p>'}<ol class="small nlm-where">${g.where.map((w) => `<li>${w}</li>`).join('')}</ol>`);
    const alt = kind === 'audio' && k ? `<div class="notice info small" style="margin-top:12px"><b>¿Lo quieres ya?</b> Escucha el tema al momento con la voz del dispositivo (sin conexión): <button class="btn secondary sm" type="button" data-nlmtts="${k}">${ico('play', 'sm')} Escuchar ahora</button></div>` : '';
    openSheet(`NotebookLM · ${g.t}`, `<ol class="nlm-steps">${s1}${s2}${s3}</ol>${alt}`);
    const af = $('#sheet [data-audiofmt]'); if (af) af.textContent = AUDIO_VARS[S.cfg.audioVar || 'clase'].fmt;
  }
  function nlmOpen(prompt) { nlmGuide('fallos', null, prompt); }
  function nlmAction(kind, k) {
    if (kind === 'src') { const tp = TMAP[k]; download(`TAI_tema_${tp.b}_${tp.t}.md`, temaMarkdown(k)); toast('Tema descargado: en NotebookLM, Añadir fuente → Subir.'); return; }
    if (kind === 'copy') { copyText(temaMarkdown(k)).then((ok) => toast(ok ? 'Tema copiado: en NotebookLM, Añadir fuente → Texto copiado.' : 'No se pudo copiar; usa «Descargar tema».')); return; }
    if (kind === 'fallos') { nlmGuide('fallos', k, nlmPrompt('fallos', k, fallosText(temaFallos(k)))); return; }
    nlmGuide(kind, k, nlmPrompt(kind, k));
  }

  /* =========================================================== Notas de corte (ingreso libre, sistema general)
     Fuente principal: notas informativas de la Comisión Permanente de Selección (INAP). */
  const CORTES = [
    { conv: 'OEP 2025 (+ plazas 2023-2024) · examen 23-5-2026', p1: 24, p2: 9.67, n1: 80, n2: 20, nota: 'Mínimo por parte; el de la 1.ª parte coincide con el 30 % de la puntuación máxima. Publicado por el INAP el 29-10-2026.', pass: (a, b) => a >= 24 && b >= 9.67 },
    { conv: 'OEP 2023-2024 · examen 14-12-2024', total: 48, nota: 'Mínimo del ejercicio sobre 160 (la 2.ª parte valía 4 puntos por pregunta). Coincide con el mínimo del 30 %, lo que indica que no se llegó a cubrir el cupo de 1.712 aprobados.', pass: (a, b) => a + 4 * b >= 48 },
    { conv: 'OEP 2020-2022', total: 48, nota: 'Mínimo del ejercicio (partes 1 y 2), mismo sistema que 2023-2024.', pass: (a, b) => a + 4 * b >= 48 },
    { conv: 'OEP 2019', p1: 25, p2: 8, nota: 'Mínimo por parte.', pass: (a, b) => a >= 25 && b >= 8 }
  ];
  const CORTE = CORTES[0];
  // Fórmula de transformación del INAP: en la nota de corte M se obtiene E/2; por debajo, proporcional; por encima, tramo lineal hasta E en N.
  const transf = (d, M, N, E = 50) => Math.max(0, d < M ? (E / 2) * (d / M) : (E / 2) * (1 + (d - M) / (N - M)));
  // ¿Tengo opciones de plaza? Estimación orientativa con tus últimos simulacros reales (80 + 20, −1/3).
  function chancesHTML() {
    const sims = S.hist.filter((h) => h.d1 != null && h.d2 != null).slice(-3);
    const calc = `<div class="calc" id="needCalc"><label class="field" style="margin:0"><span>Calificación objetivo (sobre 100)</span><input type="range" id="needT" min="50" max="100" step="5" value="${S.cfg.target || 70}" aria-describedby="needOut"></label><p class="small" id="needOut" aria-live="polite"></p></div>`;
    if (!sims.length) return `<p class="small">Haz un simulacro completo o un examen oficial completo de ingreso libre y te diré con qué convocatorias habrías aprobado.</p>${calc}`;
    const a = sims.reduce((x, h) => x + h.d1, 0) / sims.length, b = sims.reduce((x, h) => x + h.d2, 0) / sims.length;
    const nPass = CORTES.filter((c) => c.pass(a, b)).length; const cal = transf(a, CORTE.p1, CORTE.n1) + transf(b, CORTE.p2, CORTE.n2);
    const mg = Math.min(a - CORTE.p1, (b - CORTE.p2) * 4);
    const lvl = nPass === CORTES.length && mg >= 12 ? ['ok', 'Muy altas'] : nPass === CORTES.length ? ['ok', 'Altas'] : nPass >= 2 ? ['warn', 'Posibles'] : ['ko', 'Todavía bajas'];
    return `<div class="notice ${lvl[0]}"><b>Opciones de plaza: ${lvl[1]}.</b> Con tu media de los últimos ${plural(sims.length, 'simulacro', 'simulacros')} (${a.toFixed(1).replace('.', ',')} netos en el cuestionario y ${b.toFixed(1).replace('.', ',')} en el supuesto) sacarías <b>${cal.toFixed(1).replace('.', ',')}/100</b> con la fórmula de 2026 y habrías aprobado en <b>${nPass} de ${CORTES.length}</b> convocatorias recientes.</div>
      <p class="tiny muted">Estimación orientativa. En las dos últimas convocatorias el corte coincidió con el mínimo del 30 % de la puntuación, señal de que había más plazas que aspirantes por encima. Puede cambiar con menos plazas o más competencia: apunta siempre a superar el corte con margen.</p>${calc}`;
  }
  function needText(t) {
    const half = t / 2; const d1 = half <= 25 ? CORTE.p1 * half / 25 : CORTE.p1 + (half / 25 - 1) * (CORTE.n1 - CORTE.p1); const d2 = half <= 25 ? CORTE.p2 * half / 25 : CORTE.p2 + (half / 25 - 1) * (CORTE.n2 - CORTE.p2);
    const ac = (d, n) => { for (let A = 0; A <= n; A++) { const E = Math.round((n - A) * 0.5); if (A - E / 3 >= d - 1e-9) return `${A} aciertos y ${E} fallos`; } return `${n} aciertos`; };
    return `Para <b>${t}/100</b> (${String(half).replace('.', ',')}/50 en cada parte, con los cortes de 2026) necesitas unos <b>${d1.toFixed(1).replace('.', ',')} netos de 80</b> en el cuestionario (p. ej., ${ac(d1, 80)}) y <b>${d2.toFixed(1).replace('.', ',')} netos de 20</b> en el supuesto (p. ej., ${ac(d2, 20)}).`;
  }
  const cortesHTML = () => `<div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th scope="col">Convocatoria (ingreso libre)</th><th scope="col" class="num">1.ª parte</th><th scope="col" class="num">2.ª parte</th><th scope="col">Observaciones</th></tr></thead><tbody>${CORTES.map((c) => `<tr><th scope="row">${esc(c.conv)}</th><td class="num">${c.p1 != null ? String(c.p1).replace('.', ',') + (c.n1 ? ` / ${c.n1}` : '') : '—'}</td><td class="num">${c.p2 != null ? String(c.p2).replace('.', ',') + (c.n2 ? ` / ${c.n2}` : '') : '—'}</td><td class="small">${c.total != null ? `Mínimo conjunto: ${c.total}. ` : ''}${esc(c.nota)}</td></tr>`).join('')}</tbody></table></div>
    <p class="tiny muted">Puntuación directa = aciertos − errores/3. En la última convocatoria, sacar justo la nota de corte en una parte equivale a 25 sobre 50 en esa parte. Promoción interna (OEP 2023-2024): 29,40 de puntuación directa mínima. Comprueba siempre la nota informativa oficial del INAP de tu convocatoria.</p>`;

  /* =========================================================== Plan de estudio, siguiente paso y sesión guiada */
  const PL = Object.assign({ diag: null, rev: {}, perDay: 1, hour: '19:00', tags: {} }, LS.get('plan', {}));
  const savePlan = () => LS.set('plan', PL);
  const REV_IV = [7, 21, 45];
  const TAGS = { nosabia: 'No lo sabía', confusion: 'Lo confundí', despiste: 'Despiste', trampa: 'Trampa del tribunal' };
  const TAG_TIP = {
    nosabia: 'Te falta contenido: lee el apartado del tema y crea una tarjeta con el dato.',
    confusion: 'Confundes conceptos parecidos: usa la chuleta y las tablas comparativas, y pide a NotebookLM un cuadro de diferencias.',
    despiste: 'Lo sabías: lee la pregunta entera, subraya NO, EXCEPTO, INCORRECTA, y revisa antes de pasar.',
    trampa: 'Caes en la trampa del tribunal: repasa el bloque «Trampas habituales» de cada tema antes de los tests.'
  };
  // Prioridad de un tema: puntos que da en el examen × debilidad (diagnóstico o acierto real).
  // Puntos esperados de cada tema (sobre 100) con los exámenes de ingreso libre de estructura actual: 50 el cuestionario y 50 el supuesto.
  // Sistemas es el supuesto por defecto. Quien tuviera guardado «aún no lo sé» sin haberlo elegido pasa también a Sistemas.
  if (!S.cfg.sup && !S.cfg.supV) S.cfg.sup = 'IV';
  const EX_ACTUAL = ['TAI_LI_2023_modeloUnico', 'TAI_LI_2024_modeloA', 'TAI_LI_2025_modeloA', 'TAI_LI_2025_extraordinario'];
  const SUPN = { '': 'aún no lo sé', IV: 'Sistemas (II + IV)', III: 'Desarrollo (II + III)' };
  const PUNTOS = (() => {
    const o = Object.fromEntries(TEMAS.map((x) => [x.key, { P: 0, III: 0, IV: 0 }]));
    const n = { P: 0, III: 0, IV: 0 }; const cuota = [];
    const suma = (parte, qs) => { if (!qs.length) return; n[parte]++; qs.forEach((q) => cuota.push([parte, `${q.b}-${q.t}`, 50 / qs.length])); };
    EX_ACTUAL.forEach((id) => {
      const e = EXAMS.find((x) => x.id === id); if (e) suma('P', e.preguntas);
      ['III', 'IV'].forEach((b) => { const x = SMAP[`OF-${id}-${b}`]; if (x) suma(b, x.preguntas.map((q) => ({ b: q.b || x.b, t: q.t }))); });
    });
    cuota.forEach(([parte, k, v]) => { if (o[k]) o[k][parte] += v / n[parte]; });
    return o;
  })();
  const puntosTema = (k) => { const x = PUNTOS[k]; return x.P + (S.cfg.sup === 'III' || S.cfg.sup === 'IV' ? x[S.cfg.sup] : (x.III + x.IV) / 2); };
  const ptsTxt = (k) => { const v = puntosTema(k); return `≈ ${v.toFixed(1).replace('.', ',')} de 100 puntos`; };
  function temaPriority(k) {
    const b = TMAP[k].b; const pc = mastery(k);
    let weak = 1;
    if (pc != null && (S.stats[k].n || 0) >= 6) weak = 0.4 + (100 - pc) / 100;
    else if (PL.diag && PL.diag.blq && PL.diag.blq[b] != null) weak = 0.5 + (100 - PL.diag.blq[b]) / 100;
    return (puntosTema(k) + 0.5) * weak;
  }
  // Orden de primera vuelta: por prioridad, intercalando Bloque I (normativa) con bloques técnicos.
  function planOrder() {
    const pend = TEMAS.filter((x) => !S.check[x.key]).map((x) => x.key).sort((a, b) => temaPriority(b) - temaPriority(a));
    const leg = pend.filter((k) => TMAP[k].b === 'I'), tec = pend.filter((k) => TMAP[k].b !== 'I');
    const out = []; let i = 0;
    while (leg.length || tec.length) { const pickLeg = leg.length && (!tec.length || i % 3 === 1); out.push(pickLeg ? leg.shift() : tec.shift()); i++; }
    return out;
  }
  // Calendario: vuelta 1 (lectura), vuelta 2 (repaso) y vuelta 3 (simulacros), repartidas hasta la fecha del examen.
  function planCalendar() {
    const order = planOrder(); const today = new Date(); today.setHours(0, 0, 0, 0);
    const cd = examCountdown(); const days = cd && cd.days > 0 ? cd.days : null;
    let perDay = PL.perDay || 1;
    if (days) { const v1 = Math.floor(days * 0.5); if (v1 > 0 && order.length / perDay > v1) perDay = Math.ceil(order.length / v1); }
    const out = []; let d = 0;
    for (let i = 0; i < order.length; i += perDay) { out.push({ date: new Date(today.getTime() + d * DAY), fase: 1, temas: order.slice(i, i + perDay) }); d++; }
    const v1end = d;
    if (days) {
      const v2days = Math.max(1, Math.floor(days * 0.3)); const all = TEMAS.map((x) => x.key).sort((a, b) => temaPriority(b) - temaPriority(a));
      const per2 = Math.max(1, Math.ceil(all.length / v2days));
      for (let i = 0, j = 0; i < all.length; i += per2, j++) out.push({ date: new Date(today.getTime() + (v1end + j) * DAY), fase: 2, temas: all.slice(i, i + per2) });
      const s3 = v1end + Math.ceil(all.length / per2);
      for (let j = s3; j < days; j += 2) out.push({ date: new Date(today.getTime() + j * DAY), fase: 3, temas: [] });
    }
    return { order, items: out, perDay, days };
  }
  const revDue = () => Object.entries(PL.rev).filter(([k, r]) => TMAP[k] && r && r.due <= endToday()).map(([k]) => k);
  function markStudied(k) {
    if (!S.check[k]) { S.check[k] = Date.now(); save('check'); }
    if (!PL.rev[k]) { PL.rev[k] = { n: 0, due: Date.now() + REV_IV[0] * DAY }; savePlan(); }
  }
  function revDone(k) {
    const r = PL.rev[k] || { n: 0 }; const n = Math.min(REV_IV.length - 1, (r.n || 0) + 1);
    PL.rev[k] = { n, due: Date.now() + REV_IV[n] * DAY * (r.n >= REV_IV.length - 1 ? 2 : 1) }; savePlan();
  }
  const lastSim = () => { const s = S.hist.filter((h) => h.tipo === 'sim' || h.tipo === 'oficial'); return s.length ? s[s.length - 1].fecha : 0; };
  // Tema con test hecho y no superado: el más reciente. Se termina antes de abrir otro.
  const temaAMedias = () => Object.entries(S.cfg.tt || {}).filter(([k, x]) => TMAP[k] && x && !S.check[k]).sort((a, b) => b[1].f - a[1].f).map(([k]) => k)[0] || null;
  // El paso más rentable ahora mismo, en orden fijo.
  function nextStep() {
    const anyTest = Object.values(S.stats).some((s) => s.n);
    if (!PL.diag && !anyTest) return { ic: 'target', t: 'Haz el test de diagnóstico', s: '60 preguntas oficiales (15 por bloque), 60 minutos y sin penalización. Ordena tu plan según lo que ya sabes.', act: 'diag', btn: 'Empezar diagnóstico' };
    const dq = dueIds().length;
    if (dq >= 15) return { ic: 'repeat', t: `Repasa tus fallos (${dq})`, s: 'Lo que más nota da ahora: consolidar lo que ya has fallado.', act: 'repaso', btn: 'Repasar' };
    const rd = revDue();
    if (rd.length) return { ic: 'book', t: `Repasa la chuleta de ${TMAP[rd[0]].b}.${TMAP[rd[0]].t}`, s: `${temaName(rd[0])}. Toca su repaso espaciado (${REV_IV[(PL.rev[rd[0]].n || 0)]} días).`, act: 'chuleta', k: rd[0], btn: 'Repasar chuleta' };
    const read = TEMAS.filter((x) => S.check[x.key]).length;
    if (read >= 3 && Date.now() - lastSim() > 7 * DAY) return { ic: 'clock', t: 'Toca el simulacro semanal', s: '80 preguntas + supuesto, 120 minutos y penalización real. Mide tu evolución.', act: 'goSim', btn: 'Ir al simulacro' };
    const med = temaAMedias();
    if (med) {
      const it = failItems(temaFallos(med), 1)[0];
      return { ic: 'target', t: `Termina el tema ${TMAP[med].b}.${TMAP[med].t}`, s: `${temaName(med)}. Último test: ${S.cfg.tt[med].pc} %. ${it && it.i != null ? 'Relee el apartado que más has fallado y repite el test.' : 'Repasa la chuleta y repite el test.'}`, act: 'tema', k: med, btn: 'Repetir el test', href: it && it.i != null ? failHref(it) : '', hrefT: it && it.i != null ? TEMARIO[med].secciones[it.i].h : '' };
    }
    const order = planOrder(); const k = order[0];
    if (k) {
      if (S.cfg.last === k && S.cfg.lastRead && S.cfg.lastRead[k] && !(S.cfg.tt || {})[k]) return { ic: 'test', t: `Haz el test de ${TMAP[k].b}.${TMAP[k].t}`, s: `${temaName(k)}. Con un 70 % o más se marca como estudiado y pasas al siguiente.`, act: 'tema', k, btn: 'Hacer el test' };
      return { ic: 'book', t: `Estudia el tema ${TMAP[k].b}.${TMAP[k].t}`, s: `${temaName(k)} · ${ptsTxt(k)}. El siguiente de tu plan.`, act: 'plan', k, btn: 'Estudiar ahora' };
    }
    const dc = allCards().filter((c) => fcDue(c)).length;
    if (dc) return { ic: 'cards', t: `Tarjetas pendientes (${dc})`, s: 'Mantén la memoria a largo plazo.', act: 'goCards', btn: 'Repasar tarjetas' };
    return { ic: 'clock', t: 'Haz un simulacro completo', s: 'Has completado la primera vuelta: ahora toca entrenar el examen.', act: 'goSim', btn: 'Ir al simulacro' };
  }
  function nextStepHTML() {
    const n = nextStep();
    return `<section class="card pad-lg next-step" aria-labelledby="nsTit">
      <p class="eyebrow">Tu siguiente paso</p>
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:14px"><span class="ns-ic">${ico(n.ic)}</span><div class="grow"><h2 id="nsTit" style="margin:0 0 4px">${esc(n.t)}</h2><p class="small muted" style="margin:0">${esc(n.s)}</p></div></div>
      <div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="${n.act}"${n.k ? ` data-k="${n.k}"` : ''}>${ico('play', 'sm')} ${esc(n.btn)}</button>${n.href ? `<a class="btn secondary" href="${n.href}">${ico('book', 'sm')} Releer: ${esc(n.hrefT.replace(/^\d+\.\s*/, ''))}</a>` : ''}${SESS ? '' : `<button class="btn secondary" type="button" data-act="sess">${ico('clock', 'sm')} Sesión guiada de 45 min</button>`}<a class="btn ghost" href="#/plan">${ico('cal', 'sm')} Mi plan</a></div>
    </section>`;
  }

  /* ---------- Sesión guiada de 45 minutos: lectura 20, test 10, tarjetas 10, repaso 5 */
  const SESS_STEPS = [{ id: 'leer', t: 'Lectura del tema', m: 15 }, ...(EST ? [{ id: 'recuerdo', t: 'Recuerdo libre', m: 5 }, { id: 'huecos', t: 'Completar huecos', m: 5 }] : []), { id: 'test', t: 'Test del tema', m: 10 }, { id: 'cards', t: 'Tarjetas del día', m: 5 }, { id: 'rep', t: 'Repaso de fallos', m: 5 }];
  let SESS = LS.get('sesion', null); if (SESS && (Date.now() - SESS.start > 3 * 3600 * 1000 || SESS.n !== SESS_STEPS.length || !TMAP[SESS.k])) { SESS = null; LS.del('sesion'); }
  let sessTick = null;
  function sessStart() { const k = temaAMedias() || planOrder()[0] || S.cfg.last || TEMAS[0].key; SESS = { k, i: 0, n: SESS_STEPS.length, start: Date.now(), stepStart: Date.now() }; LS.set('sesion', SESS); sessRun(); }
  function sessRun() {
    if (!SESS) return; const st = SESS_STEPS[SESS.i]; drawSessBar();
    if (st.id === 'leer') { rMode = 'full'; nav('#/temario/' + SESS.k); }
    else if (st.id === 'recuerdo' || st.id === 'huecos') nav(`#/${st.id}/${SESS.k}`);
    else if (st.id === 'test') { const qs = tandaTema(SESS.k, 10).map((q) => ({ ...q, parte: undefined, scored: true })); if (qs.length) launch({ tipo: 'tema', k: SESS.k, tit: `Sesión · test de ${TMAP[SESS.k].b}.${TMAP[SESS.k].t}`, qs, inst: true }); else sessNext(); }
    else if (st.id === 'cards') nav('#/tarjetas/hoy');
    else if (st.id === 'rep') { if (dueIds().length) startRepaso(); else sessNext(); }
  }
  function sessNext() { if (!SESS) return; SESS.i++; SESS.stepStart = Date.now(); if (SESS.i >= SESS_STEPS.length) { sessEnd(true); return; } LS.set('sesion', SESS); if (EX) { EX = null; LS.del('session'); } if (!$('#exam').hidden) closeExam(); sessRun(); }
  function sessEnd(done) { SESS = null; LS.del('sesion'); clearInterval(sessTick); const b = $('#sessBar'); if (b) b.remove(); document.body.classList.remove('has-sess'); if (done) { logAct('s'); toast('¡Sesión completada! Buen trabajo.'); nav('#/inicio'); } }
  function drawSessBar() {
    let b = $('#sessBar'); if (!SESS) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'sessBar'; b.className = 'sess-bar'; document.body.classList.add('has-sess'); b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Sesión guiada'); document.body.appendChild(b); }
    const st = SESS_STEPS[SESS.i];
    b.innerHTML = `<span class="small"><b>Sesión ${SESS.i + 1}/${SESS_STEPS.length} · ${esc(st.t)}</b> <span id="sessLeft"></span></span><span class="sp"></span><button class="btn sm" type="button" data-sess="next">${SESS.i === SESS_STEPS.length - 1 ? 'Terminar' : 'Siguiente paso'}</button><button class="iconbtn" type="button" data-sess="stop" aria-label="Terminar la sesión">${ico('x', 'sm')}</button>`;
    clearInterval(sessTick);
    const upd = () => { if (!SESS) return; const left = SESS.stepStart + st.m * MIN - Date.now(); const el = $('#sessLeft'); if (el) el.textContent = left > 0 ? `· quedan ${fmtDur(left)}` : '· tiempo cumplido'; if (left <= 0 && !SESS.warned) { SESS.warned = SESS.i; toast(`Tiempo de «${st.t}» cumplido.`, { label: 'Siguiente', fn: sessNext }); } };
    upd(); sessTick = setInterval(upd, 1000);
  }

  /* ---------- Test de diagnóstico */
  function startDiag() {
    const pool = Q.filter((q) => q.origen === 'oficial' && !q.sup && !q.reserva && uniq(q) && q.b);
    const qs = shuffle(BLQS.flatMap((b) => shuffle(pool.filter((q) => q.b === b)).slice(0, 15))).map((q) => ({ ...q, parte: undefined, scored: true }));
    launch({ tipo: 'diag', tit: 'Test de diagnóstico', qs, secs: 60 * 60, pen: 0 });
  }
  // Prueba para elegir supuesto: 10 preguntas oficiales de Sistemas y 10 de Desarrollo, de los exámenes de 2023 a 2025.
  function startElige() {
    const de = (b) => shuffle(EX_ACTUAL.flatMap((id) => { const x = SMAP[`OF-${id}-${b}`]; return x ? supQs(x) : []; })).sort((x, y) => (S.srs[x.id] ? 1 : 0) - (S.srs[y.id] ? 1 : 0)).slice(0, 10).map((q) => ({ ...q, parte: undefined, scored: true, rama: b }));
    launch({ tipo: 'elige', tit: '¿Sistemas o Desarrollo?', qs: shuffle(de('IV').concat(de('III'))), secs: 30 * 60 });
  }
  function eligeResult(ex) {
    const x = Object.fromEntries(['IV', 'III'].map((b) => [b, score(ex, (q) => q.rama === b)])); const d = x.IV.net - x.III.net;
    const t = Math.abs(d) < 2 ? 'Empate técnico: elige el que tengas más cerca de tu trabajo.' : `Hoy vas mejor en ${d > 0 ? 'Sistemas' : 'Desarrollo'}.`;
    return `<div class="card" style="margin-top:16px"><h2>${t}</h2><div class="grid c2">${['IV', 'III'].map((b) => `<div class="kpi"><span>${blqPill(b)} ${SUPN[b]}</span><b>${x[b].net.toFixed(2).replace('.', ',')} <small class="muted" style="font-size:1rem">/ 10</small></b><span>${x[b].A} aciertos · ${x[b].E} fallos · ${x[b].B} en blanco</span></div>`).join('')}</div>
      <p class="small muted">Son solo 10 preguntas de cada uno: es una pista, no una sentencia. Lo que elijas ordena tu plan y se puede cambiar cuando quieras.</p>
      <div class="row">${['IV', 'III'].map((b) => `<button class="btn ${(d >= 0) === (b === 'IV') ? '' : 'secondary'}" type="button" data-act="elegir" data-b="${b}">Preparar ${b === 'IV' ? 'Sistemas' : 'Desarrollo'}</button>`).join('')}</div></div>`;
  }
  function diagResult(ex) {
    const blq = {}; BLQS.forEach((b) => { const idx = ex.qs.map((q, i) => i).filter((i) => ex.qs[i].b === b); const ok = idx.filter((i) => ex.ans[i] === ex.qs[i].c).length; blq[b] = idx.length ? Math.round((ok / idx.length) * 100) : null; });
    PL.diag = { date: Date.now(), blq }; savePlan();
    return `<div class="card" style="margin-top:16px"><h2>Tu diagnóstico</h2><div class="grid c4">${BLQS.map((b) => `<div class="kpi"><span>${blqPill(b)} ${esc(PRG.bloques[b].corto)}</span><b>${blq[b]} %</b></div>`).join('')}</div><p class="small muted">Tu plan ya está reordenado: primero los temas que más puntos dan de los bloques donde has sacado menos.</p><a class="btn" href="#/plan" data-ex="close">${ico('cal', 'sm')} Ver mi plan</a></div>`;
  }

  /* ---------- Del fallo al apartado del tema que lo explica */
  const STOP = new Set('cual cuales sobre segun entre donde cuando desde hasta para porque tiene tienen puede pueden siguiente siguientes indique senale correcta incorrecta respuesta afirmacion ninguna todas anteriores dicho dicha cuanto cuantos establece articulo'.split(' '));
  const kw = (t) => [...new Set(norm(t).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter((w) => w.length >= 5 && !STOP.has(w)))];
  function bestSection(k, q) {
    const ap = apartadoDe(q); if (ap != null) return ap;
    const x = TEMARIO[k]; if (!x || !x.secciones) return null;
    const words = kw(q.q + ' ' + q.o[q.c]); let best = null, bs = 0;
    x.secciones.forEach((s, i) => { const txt = norm([].concat(s.p || [], s.lista || [], s.tabla ? s.tabla.rows.flat() : []).join(' ')); const sc = words.reduce((a, w) => a + (txt.includes(w) ? 1 : 0), 0); if (sc > bs) { bs = sc; best = i; } });
    return bs >= 2 ? best : null;
  }
  function failItems(failed, max = 8) {
    const m = new Map();
    failed.forEach((q) => { if (!q.b || !q.t) return; const k = q.b + '-' + q.t; if (!TMAP[k]) return; const i = bestSection(k, q); const key = k + '|' + i; const it = m.get(key) || { k, i, n: 0 }; it.n++; m.set(key, it); });
    return [...m.values()].sort((a, b) => b.n - a.n || (b.i != null ? impDe(b.k, b.i) : 0) - (a.i != null ? impDe(a.k, a.i) : 0)).slice(0, max);
  }
  const failTit = (it) => `${TMAP[it.k].b}.${TMAP[it.k].t} · ${it.i != null ? TEMARIO[it.k].secciones[it.i].h : 'Tema completo'}`;
  const failHref = (it) => `#/temario/${it.k}${it.i != null ? '/sec-' + it.i : ''}`;
  function failLinks(failed) {
    const arr = failItems(failed); if (!arr.length) return '';
    return `<div class="card" style="margin-top:16px"><h2>Repasa justo lo que has fallado</h2><ul class="fail-links">${arr.map((it) => `<li><a href="${failHref(it)}" data-ex="close">${esc(failTit(it))}</a> <span class="small muted">(${plural(it.n, 'fallo', 'fallos')})</span></li>`).join('')}</ul></div>`;
  }
  function apartadosFlojosHTML() {
    const arr = failItems(Object.keys(S.fallos).map((id) => QMAP[id]).filter(Boolean));
    if (!arr.length) return '<p class="empty">Aún no hay fallos pendientes. Cuando falles preguntas, aquí verás en qué apartados se concentran.</p>';
    return `<p class="small muted" style="margin:0 0 10px">Dónde se concentran tus fallos pendientes. Lee el apartado y practícalo; un fallo sale de aquí cuando lo aciertas en dos repasos.</p><ul class="flojos">${arr.map((it) => `<li><a href="${failHref(it)}">${esc(failTit(it))}</a><span class="small sec-ko">${plural(it.n, 'fallo', 'fallos')}</span>${it.i != null ? `<button class="btn ghost sm" type="button" data-act="apartado" data-k="${it.k}" data-i="${it.i}">${ico('test', 'sm')} Practicar</button>` : ''}</li>`).join('')}</ul>`;
  }
  const tagChips = (id) => `<div class="tagrow" role="group" aria-label="¿Por qué la fallaste?"><span class="tiny muted">¿Por qué?</span>${Object.entries(TAGS).map(([v, l]) => `<button type="button" class="chip sm" data-tagq="${esc(id)}" data-tag="${v}" aria-pressed="${PL.tags[id] === v}">${l}</button>`).join('')}</div>`;
  function tagSummaryHTML() {
    const c = {}; Object.values(PL.tags).forEach((v) => { if (TAGS[v]) c[v] = (c[v] || 0) + 1; });
    const tot = Object.values(c).reduce((a, b) => a + b, 0);
    if (!tot) return '<p class="empty">Cuando falles una pregunta, indica por qué (no lo sabía, confusión, despiste o trampa). Aquí verás tu punto débil y cómo atacarlo.</p>';
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0];
    return `<div class="grid c4">${Object.keys(TAGS).map((v) => `<div class="kpi"><b>${c[v] || 0}</b><span>${TAGS[v]} (${Math.round(((c[v] || 0) / tot) * 100)} %)</span></div>`).join('')}</div><div class="notice warn" style="margin-top:12px"><b>Tu punto débil: ${TAGS[top]}.</b> ${esc(TAG_TIP[top])}</div>`;
  }

  /* ---------- Vista: Mi plan */
  function vPlan() {
    const P = planCalendar(); const cd = examCountdown(); const rd = revDue();
    const fmt = (d) => d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
    const fase = { 1: 'Vuelta 1 · lectura', 2: 'Vuelta 2 · repaso', 3: 'Vuelta 3 · simulacro' };
    const week = P.items.filter((it) => it.date - Date.now() < 7 * DAY);
    view().innerHTML = `
      <header class="page-head"><p class="eyebrow">Ordenado por los puntos que da cada tema${PL.diag ? ' y tu diagnóstico' : ''}</p><h1>Mi plan de estudio</h1>
        <p>${cd && cd.days > 0 ? `Quedan <b>${cd.days} días</b>. Vuelta 1 (lectura) ≈ 50 % del tiempo, vuelta 2 (repaso de todos los temas) ≈ 30 % y vuelta 3 (simulacros en días alternos) el resto.` : 'Sin fecha de examen: 1 tema al día. <a href="#/ajustes">Fija la fecha</a> para repartir las tres vueltas.'} Se intercala un tema de normativa (Bloque I) cada tres para retener mejor.</p></header>
      ${PL.diag ? '' : `<div class="notice info" style="margin-bottom:16px"><b>Haz antes el diagnóstico</b> (60 preguntas, 60 min, sin penalización) para que el orden se adapte a lo que ya sabes. <button class="btn sm" type="button" data-act="diag" style="margin-left:8px">Empezar</button></div>`}
      <section class="card" style="margin-bottom:16px"><div class="row">
        <label class="field" style="margin:0"><span>Temas nuevos al día</span><select id="plPer">${[1, 2, 3].map((n) => `<option ${PL.perDay === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="field" style="margin:0"><span>Hora de estudio (calendario)</span><input type="time" id="plHour" value="${esc(PL.hour)}"></label>
        <label class="field" style="margin:0"><span>Supuesto que preparo</span><select id="plSup">${Object.entries(SUPN).map(([v, l]) => `<option value="${v}" ${(S.cfg.sup || '') === v ? 'selected' : ''}>${l[0].toUpperCase() + l.slice(1)}</option>`).join('')}</select></label>
        <span class="sp"></span>
        <button class="btn secondary" type="button" data-act="ics">${ico('cal', 'sm')} Añadir a mi calendario (.ics)</button>
        <button class="btn secondary" type="button" data-act="pack">${ico('down', 'sm')} Pack semanal para NotebookLM</button>
        <button class="btn secondary" type="button" data-act="medida">${ico('play', 'sm')} Audio o repaso a medida</button>
      </div>${P.perDay > (PL.perDay || 1) ? `<p class="small" style="margin:8px 0 0">Para llegar a tiempo, el plan usa <b>${P.perDay} temas al día</b>.</p>` : ''}
      <p class="small muted" style="margin:10px 0 0">El supuesto vale la mitad del examen: cada acierto suma 2,5 puntos, frente a 0,625 en el cuestionario. ${S.cfg.sup ? `El orden pone antes los temas de <b>${SUPN[S.cfg.sup]}</b>.` : '<b>Elige supuesto</b> cuando lo tengas claro y el orden se ajustará; mientras tanto promedia los dos. <button class="linkbtn" type="button" data-act="elige">Haz la prueba: 10 preguntas de cada uno</button>.'} Cálculo con los cuatro exámenes de ingreso libre de 2023 a 2025. Estudia igualmente todos los temas: la primera parte está muy repartida.</p></section>
      ${rd.length ? `<div class="section-title"><h2>Repasos de tema pendientes (${rd.length})</h2></div><div class="list">${rd.map((k) => `<div class="list-item"><span class="grow"><span class="title">${esc(temaName(k))}</span><br><span class="small muted">Repaso espaciado n.º ${(PL.rev[k].n || 0) + 1} (7, 21 y 45 días)</span></span><button class="btn sm" type="button" data-act="chuleta" data-k="${k}">Repasar chuleta</button></div>`).join('')}</div>` : ''}
      <div class="section-title"><h2>Esta semana</h2></div>
      <ol class="cal-list">${week.map((it) => `<li><span class="cal-d">${fmt(it.date)}</span><span class="grow">${it.fase === 3 ? '<b>Simulacro completo</b> + repaso de fallos' : it.temas.map((k) => `<a href="#/temario/${k}" data-act="plan" data-k="${k}">${esc(temaName(k))}</a>`).join('<br>')}</span><span class="tag ${it.fase === 1 ? 'brand' : it.fase === 2 ? 'info' : 'ok'}">${fase[it.fase]}</span></li>`).join('') || '<li><span class="grow">Has terminado la primera vuelta. Toca repasar y hacer simulacros.</span></li>'}</ol>
      <details class="card" style="margin-top:16px"><summary>Ver el calendario completo (${P.items.length} días)</summary><ol class="cal-list">${P.items.map((it) => `<li><span class="cal-d">${fmt(it.date)}</span><span class="grow small">${it.fase === 3 ? 'Simulacro completo' : it.temas.map((k) => esc(TMAP[k].b + '.' + TMAP[k].t)).join(', ')}</span><span class="tag ${it.fase === 1 ? 'brand' : it.fase === 2 ? 'info' : 'ok'}">${fase[it.fase]}</span></li>`).join('')}</ol></details>
      <div class="section-title"><h2>Por qué fallas</h2></div><div class="card">${tagSummaryHTML()}</div>
      <div class="section-title"><h2>Método</h2></div>
      <div class="grid c2"><a class="card card-link" href="#/metodo"><p class="eyebrow">Guía</p><h3>Cómo afrontar el examen y el supuesto</h3><p class="small muted" style="margin:0">Cuándo arriesgar con −1/3 y −1/4, orden de respuesta y gestión de los 120 minutos.</p></a>
      <a class="card card-link" href="#/ajustes"><p class="eyebrow">IA</p><h3>NotebookLM y Gemini</h3><p class="small muted" style="margin:0">Cuadernos, fuentes actualizadas e instrucciones para tu Gem «Profesor TAI».</p></a></div>`;
    $('#plPer').addEventListener('change', (e) => { PL.perDay = +e.target.value; savePlan(); vPlan(); });
    $('#plSup').addEventListener('change', (e) => { S.cfg.sup = SUPN[e.target.value] ? e.target.value : ''; S.cfg.supV = 1; save('cfg'); vPlan(); });
    $('#plHour').addEventListener('change', (e) => { if (/^\d{2}:\d{2}$/.test(e.target.value)) { PL.hour = e.target.value; savePlan(); } });
  }
  function exportIcs() {
    const P = planCalendar(); const [hh, mm] = (PL.hour || '19:00').split(':');
    const ymd = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const escI = (t) => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
    const fold = (l) => { const o = []; while (l.length > 74) { o.push(l.slice(0, 74)); l = ' ' + l.slice(74); } o.push(l); return o.join('\r\n'); };
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ev = P.items.map((it, i) => {
      const sum = it.fase === 3 ? 'TAI · Simulacro completo (120 min)' : `TAI · ${it.fase === 1 ? 'Estudiar' : 'Repasar'} ${it.temas.map((k) => TMAP[k].b + '.' + TMAP[k].t).join(', ')}`;
      const desc = it.fase === 3 ? 'Simulacro de 80 preguntas + supuesto con penalización real. Después, repaso de fallos.' : it.temas.map((k) => temaName(k)).join('\n') + '\nAbre TAI Campus: https://z115666.github.io/simulador-tai/#/plan';
      const start = `${ymd(it.date)}T${hh}${mm}00`; const dur = it.fase === 3 ? 'PT2H' : 'PT1H';
      return ['BEGIN:VEVENT', `UID:tai-${ymd(it.date)}-${i}@z115666.github.io`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, `DURATION:${dur}`, `SUMMARY:${escI(sum)}`, `DESCRIPTION:${escI(desc)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M', `DESCRIPTION:${escI(sum)}`, 'END:VALARM', 'END:VEVENT'].map(fold).join('\r\n');
    });
    download(`plan_TAI_${dayStr()}.ics`, ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TAI Campus//Plan de estudio//ES', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Plan TAI', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n', 'text/calendar');
    toast(`Calendario descargado (${P.items.length} sesiones). Ábrelo para importarlo en Google Calendar u Outlook.`);
  }
  function weeklyPack() {
    const P = planCalendar(); const ks = [...new Set(P.items.filter((it) => it.date - Date.now() < 7 * DAY).flatMap((it) => it.temas))].concat(revDue()).filter((k, i, a) => a.indexOf(k) === i);
    const fall = Q.filter((q) => S.fallos[q.id] !== undefined);
    const md = [`# Pack semanal TAI · ${new Date().toLocaleDateString('es-ES')}`, '', `Temas de la semana: ${ks.map((k) => temaName(k)).join('; ') || 'ninguno pendiente'}.`, '', ...ks.map((k) => temaMarkdown(k) + '\n\n---\n'), fall.length ? `## Mis fallos pendientes (${fall.length})\n\n` + fallosText(fall) : ''].join('\n');
    download(`TAI_pack_semana_${dayStr()}.md`, md);
    const prompt = audioPrompt(null, 'clase') + `
Los temas de esta semana son: ${ks.map((k) => TMAP[k].b + '.' + TMAP[k].t).join(', ')}. Dedica la parte final a explicar «Mis fallos pendientes» uno a uno.`;
    copyText(prompt).then((ok) => toast(ok ? 'Pack descargado y orden del audio copiada: súbelo a NotebookLM y pégala en «Personalizar».' : 'Pack descargado. Súbelo a NotebookLM como fuente.'));
  }

  /* ---------- Escuchar el tema sin conexión (voz del sistema) */
  let TTS = null;
  function ttsChunks(k, mode) {
    const x = TEMARIO[k] || {}; const out = [`Tema ${TMAP[k].b} punto ${TMAP[k].t}. ${x.tit || TMAP[k].tit}.`];
    if (mode === 'chuleta') { out.push('Ideas clave.', ...(x.clave || []), 'Trampas del tribunal.', ...(x.trampas || []), ...(x.flashcards || []).map((c) => `${c.f}: ${c.b}`)); }
    else { out.push(x.resumen || ''); (x.secciones || []).forEach((s) => { out.push(s.h.replace(/^\d+\.\s*/, '') + '.', ...[].concat(s.p || []), ...(s.lista || []), ...(s.tabla ? s.tabla.rows.map((r) => r.map((c, i) => (i ? s.tabla.cols[i] + ': ' : '') + c).join('. ')) : [])); }); out.push('Trampas del tribunal.', ...(x.trampas || [])); }
    return out.filter(Boolean).flatMap((t) => String(t).replace(/→/g, ', ').replace(/[«»"]/g, '').match(/[^.;:]{1,220}[.;:]?/g) || []);
  }
  function ttsPlay(k, mode) {
    if (!('speechSynthesis' in window)) { alertDlg('Este navegador no permite leer en voz alta.'); return; }
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices(); const v = voices.find((x) => /es[-_]ES/i.test(x.lang)) || voices.find((x) => /^es/i.test(x.lang));
    TTS = { k, mode, chunks: ttsChunks(k, mode), i: 0, rate: S.cfg.ttsRate || 1, v };
    ttsSpeak(); drawTts();
  }
  function ttsSpeak() {
    if (!TTS) return; if (TTS.i >= TTS.chunks.length) { ttsStop(); toast('Lectura terminada.'); return; }
    const u = new SpeechSynthesisUtterance(TTS.chunks[TTS.i]); u.lang = 'es-ES'; if (TTS.v) u.voice = TTS.v; u.rate = TTS.rate;
    u.onend = () => { if (TTS && !TTS.paused) { TTS.i++; ttsSpeak(); drawTts(); } };
    speechSynthesis.speak(u);
  }
  function ttsStop() { TTS = null; if ('speechSynthesis' in window) speechSynthesis.cancel(); drawTts(); }
  function drawTts() {
    const el = $('#ttsBox'); if (!el) return;
    if (!TTS) { el.innerHTML = `<button class="btn secondary sm" type="button" data-tts="full">${ico('play', 'sm')} Escuchar el tema</button><button class="btn secondary sm" type="button" data-tts="chuleta">${ico('play', 'sm')} Escuchar la chuleta</button>`; return; }
    el.innerHTML = `<span class="small" aria-live="polite">${TTS.paused ? 'En pausa' : 'Leyendo'} · ${Math.round((TTS.i / TTS.chunks.length) * 100)} %</span><button class="btn secondary sm" type="button" data-tts="${TTS.paused ? 'resume' : 'pause'}">${TTS.paused ? 'Seguir' : 'Pausa'}</button><button class="btn secondary sm" type="button" data-tts="back" aria-label="Retroceder">−15 s</button><select data-ttsrate aria-label="Velocidad">${[0.8, 1, 1.2, 1.5].map((r) => `<option value="${r}" ${TTS.rate === r ? 'selected' : ''}>${String(r).replace('.', ',')}×</option>`).join('')}</select><button class="btn ghost sm" type="button" data-tts="stop">${ico('x', 'sm')} Parar</button>`;
  }
  function ttsCmd(c, k) {
    if (c === 'full' || c === 'chuleta') ttsPlay(k, c);
    else if (!TTS) return;
    else if (c === 'pause') { TTS.paused = true; speechSynthesis.cancel(); drawTts(); }
    else if (c === 'resume') { TTS.paused = false; ttsSpeak(); drawTts(); }
    else if (c === 'back') { TTS.paused = false; speechSynthesis.cancel(); TTS.i = Math.max(0, TTS.i - 3); setTimeout(ttsSpeak, 50); drawTts(); }
    else if (c === 'stop') ttsStop();
  }

  /* ---------- Gem de Gemini «Profesor TAI» */
  const GEM_TXT = `Eres «Profesor TAI», preparador de la oposición de Técnicos Auxiliares de Informática (TAI, C1) de la Administración General del Estado. Respondes siempre en español de España.
Conocimiento: usa los archivos del temario TAI que tienes adjuntos (bloques I a IV) y, para normativa, el texto consolidado del BOE. Si algo puede haber cambiado, dilo y recomiéndame comprobarlo en el BOE.
Cómo enseñas:
- Explica como un profesor de academia: primero la idea, luego el detalle que pregunta el tribunal del INAP y las trampas habituales.
- Cita la norma y el artículo cuando corresponda.
- Cuando te pida un test, hazlo al estilo del INAP: 4 opciones, una correcta, una pregunta cada vez; espera mi respuesta y corrígeme explicando por qué fallan las demás. Recuerda la penalización (−1/3 en ingreso libre, −1/4 en promoción interna).
- Cuando te pase mis fallos, explícalos uno a uno y termina con preguntas nuevas parecidas.
- Sé concreto y no te inventes datos: si no lo sabes, dilo.`;
  const gemCard = () => `<section class="card" aria-labelledby="gemTit"><h2 id="gemTit">Gem de Gemini «Profesor TAI»</h2>
    <p class="small muted">Con Google AI Pro puedes crear un Gem con el temario como conocimiento: Gemini → Explorar Gems → Nuevo Gem. Pega las instrucciones, adjunta los cuatro bloques (.md de arriba) y guárdalo.</p>
    <div class="row"><button class="btn secondary sm" type="button" data-act="gemcopy">Copiar instrucciones del Gem</button><a class="btn secondary sm" href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">${ico('ext', 'sm')} Abrir Gemini</a></div>
    <details style="margin-top:8px"><summary class="small">Ver las instrucciones</summary><pre class="small" style="white-space:pre-wrap">${esc(GEM_TXT)}</pre></details></section>`;

  /* ---------- Guía de método */
  function vMetodo() {
    view().innerHTML = `<article class="article"><p class="eyebrow">Método</p><h1>Cómo afrontar el examen TAI</h1><div class="prose">
      <p class="lead">El examen es un ejercicio único de 120 minutos con dos partes eliminatorias: el cuestionario (80 preguntas, máximo 50 puntos y mínimo 25) y un supuesto práctico a elegir entre dos (20 preguntas, máximo 50 y mínimo 25). Comprueba siempre los datos exactos en la convocatoria de tu año.</p>
      <h2>Notas de corte</h2>
      ${cortesHTML()}
      <p>En la última convocatoria bastaban unos 24 puntos netos de 80 en el cuestionario (por ejemplo, 32 aciertos y 24 fallos) y 9,67 de 20 en el supuesto. Los simulacros de la app calculan tu nota con esa fórmula: apunta a superar el corte con margen.</p>
      <h2>Cuándo arriesgar</h2>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th scope="col">Situación</th><th scope="col">Ingreso libre (−1/3)</th><th scope="col">Promoción interna (−1/4)</th></tr></thead><tbody>
        <tr><th scope="row">No descartas ninguna opción</th><td>Valor esperado 0: no compensa, déjala en blanco</td><td>+0,06 por pregunta: casi neutro</td></tr>
        <tr><th scope="row">Descartas una opción</th><td>+0,11 por pregunta: arriesga</td><td>+0,17 por pregunta: arriesga</td></tr>
        <tr><th scope="row">Descartas dos opciones</th><td>+0,33 por pregunta: arriesga siempre</td><td>+0,38 por pregunta: arriesga siempre</td></tr></tbody></table></div>
      <p>El cálculo: con k opciones posibles, aciertas con probabilidad 1/k y fallas con (k−1)/k, así que el valor esperado es 1/k − (k−1)/k × penalización. Las respuestas en blanco no restan. En la app, marca esas preguntas como «Dudosa» y los resultados te dirán si tu criterio para arriesgar suma o resta.</p>
      <h2>Gestión de los 120 minutos</h2>
      <ul><li>Elige el supuesto al principio leyendo solo sus preguntas (5 minutos): escoge el que más preguntas te permita contestar con seguridad, no el del bloque que «prefieres».</li>
      <li>Reparto orientativo: unos 60-65 minutos para el cuestionario, unos 40-45 para el supuesto y 10 para revisar y pasar a la hoja de respuestas.</li>
      <li>Haz tres pasadas: primero lo que sabes seguro, después las que puedes razonar descartando opciones y, al final, decide qué dudosas arriesgas con la tabla de arriba.</li>
      <li>Pasa las respuestas a la hoja por bloques (por ejemplo, cada 20 preguntas), no todas al final.</li></ul>
      <h2>El supuesto práctico</h2>
      <ul><li>Lee primero las 20 preguntas y luego el enunciado: sabrás qué datos buscar.</li>
      <li>Subraya cifras, direcciones IP, nombres de tablas, versiones y requisitos (seguridad, disponibilidad, normativa): casi todas las preguntas salen de ahí.</li>
      <li>En el de Desarrollo (Bloque III) se repiten modelo de datos y SQL, UML, aplicaciones web, metodologías, pruebas y seguridad. En el de Sistemas (Bloque IV): direccionamiento y subredes, comandos de Linux y Windows, copias, virtualización, redes y seguridad.</li>
      <li>Si una pregunta depende de un dato que no entiendes, sáltala: todas valen lo mismo.</li></ul>
      <h2>Cómo leer las preguntas del tribunal</h2>
      <ul><li>Busca las palabras trampa: NO, EXCEPTO, INCORRECTA, «señale la falsa». Etiqueta tus fallos como «Despiste» para medir si te pasa a menudo.</li>
      <li>Desconfía de los absolutos («siempre», «en ningún caso») y de las opciones que mezclan dos normas o dos versiones.</li>
      <li>Las opciones «todas son correctas» o «ninguna» exigen comprobar cada una: no las marques por intuición.</li></ul>
      <h2>Rutina recomendada</h2>
      <ul><li>Cada día: el «Siguiente paso» de Inicio o una sesión guiada de 45 minutos.</li><li>Cada semana: un simulacro completo con tiempo real y la revisión de tus fallos (también con NotebookLM).</li><li>Las dos últimas semanas: solo exámenes oficiales completos, repaso de chuletas y fallos.</li></ul>
      <p><a class="btn" href="#/plan">${ico('cal', 'sm')} Ir a mi plan</a> <a class="btn secondary" href="#/tests">${ico('test', 'sm')} Ir a tests y simulacros</a></p>
    </div></article>`;
  }

  /* =========================================================== Impresión de exámenes oficiales (formato academia) */
  function examPrintMenu(id) {
    const e = EXAMS.find((x) => x.id === id); if (!e) return;
    openSheet('Imprimir examen', `<p class="small muted">${esc(e.titulo)}. Elige «Guardar como PDF» como impresora para tener el PDF.</p>
      <div class="stack">
        <button class="btn" type="button" data-pexam="papel" data-id="${esc(id)}">${ico('print', 'sm')} Cuadernillo para hacerlo en papel</button>
        <p class="tiny muted" style="margin:-4px 0 6px">Portada con instrucciones, preguntas sin marcar, los dos supuestos con sus figuras, hoja de respuestas para rellenar y, en página aparte, plantilla de corrección y tabla para calcular tu nota.</p>
        <button class="btn secondary" type="button" data-pexam="sol" data-id="${esc(id)}">${ico('book', 'sm')} Solucionario comentado</button>
        <p class="tiny muted" style="margin:-4px 0 6px">Cada pregunta con la respuesta correcta marcada y su explicación, para repasar en papel.</p>
        <button class="btn secondary" type="button" data-pexam="ambos" data-id="${esc(id)}">${ico('print', 'sm')} Las dos cosas</button>
      </div>`);
  }
  function examPrint(id, mode) {
    closeSheet();
    const e = EXAMS.find((x) => x.id === id); if (!e) return;
    const sups = SUPS.filter((s) => s.id.startsWith('OF-' + e.id + '-')).sort((a, b) => (a.b > b.b ? 1 : -1));
    const pen = Math.round(1 / (e.pen || 1 / 3)); const pi = e.turno === 'PI';
    const main = e.preguntas.filter((p) => !p.reserva), res = e.preguntas.filter((p) => p.reserva);
    const qHTML = (p, n, sol) => `<li class="pq" value="${n}"><p class="pq-t">${esc(p.q)}</p><ol class="pq-o" type="a">${p.o.map((o, j) => `<li class="${sol && j === p.c ? 'ok' : ''}">${esc(o)}${sol && j === p.c ? ' ✔' : ''}</li>`).join('')}</ol>${sol && p.e ? `<p class="pq-e"><b>Explicación:</b> ${esc(p.e)}</p>` : ''}</li>`;
    const block = (arr, start, sol) => `<ol class="pq-list">${arr.map((p, i) => qHTML(p, start + i, sol)).join('')}</ol>`;
    const supHTML = (s, sol) => { const m = s.preguntas.filter((p) => !p.reserva), r = s.preguntas.filter((p) => p.reserva);
      return `<section class="p-sec p-break"><h2>Supuesto práctico · Bloque ${esc(s.b)}${s.b === 'III' ? ' (Desarrollo)' : s.b === 'IV' ? ' (Sistemas)' : ''}</h2><div class="p-ctx">${esc(s.contexto || '').split(/\n+/).map((t) => `<p>${t}</p>`).join('')}</div>${(s.img || []).map((im) => `<figure class="sup-fig"><img src="${esc(im.src)}" alt="${esc(im.alt || '')}"><figcaption class="tiny">${esc(im.alt || '')}</figcaption></figure>`).join('')}
        <h3>Preguntas</h3>${block(m, 1, sol)}${r.length ? `<h3>Preguntas de reserva</h3>${block(r, m.length + 1, sol)}` : ''}</section>`; };
    const bubbles = (from, n, label) => `<div class="ans-blk"><p class="ans-h">${label}</p><div class="ans-grid">${Array.from({ length: n }, (_, i) => `<div class="ans-r"><span class="ans-n">${from + i}</span>${'abcd'.split('').map((l) => `<span class="bub">${l}</span>`).join('')}</div>`).join('')}</div></div>`;
    const key = (arr, from) => arr.map((p, i) => `<span class="key-c"><b>${from + i}</b> ${'abcd'[p.c]}</span>`).join('');
    const today = new Date().toLocaleDateString('es-ES');
    let html = '';
    if (mode !== 'sol') {
      html += `<article class="article pexam"><header class="p-cover"><p class="p-eyebrow">Técnicos Auxiliares de Informática de la AGE (C1) · ${pi ? 'Promoción interna' : 'Ingreso libre'}</p><h1>${esc(e.titulo)}</h1><p>Examen oficial del INAP · plantilla definitiva</p></header>
        <div class="p-box"><h2>Instrucciones</h2><ul>
          <li>Tiempo: ${e.min1 ? `<b>${e.min1} minutos</b> para la primera parte y <b>${(sups[0] || {}).min || 70}</b> para el supuesto, que entonces era un ejercicio aparte` : `<b>${e.minTotal || PRG.examen.minutos} minutos</b> para todo el ejercicio`}. Ten preparado un cronómetro.</li>
          <li>Primera parte: <b>${main.length} preguntas</b>${res.length ? ` y ${res.length} de reserva` : ''}. Segunda parte: elige <b>uno</b> de los dos supuestos.</li>
          <li>Cada respuesta errónea resta <b>1/${pen}</b> de una correcta; en blanco no penaliza.</li>
          <li>Marca tus respuestas en la hoja de respuestas del final. No mires la plantilla de corrección hasta terminar.</li></ul>
          <div class="p-name">Nombre: ____________________________ &nbsp; Fecha: ___________ &nbsp; Hora de inicio: ______ &nbsp; Fin: ______</div></div>
        <section class="p-sec"><h2>Primera parte · Cuestionario</h2>${block(main, 1, false)}${res.length ? `<h3>Preguntas de reserva</h3>${block(res, main.length + 1, false)}` : ''}</section>
        ${sups.map((s) => supHTML(s, false)).join('')}
        <section class="p-sec p-break"><h2>Hoja de respuestas</h2><p class="small">Rellena el círculo de la opción elegida. Para anular, tacha y marca la nueva.</p>
          ${bubbles(1, e.preguntas.length, `Primera parte (1-${main.length}${res.length ? `, reserva ${main.length + 1}-${e.preguntas.length}` : ''})`)}
          ${sups.map((s) => bubbles(1, s.preguntas.length, `Supuesto Bloque ${s.b} — marca solo el que elijas: ☐`)).join('')}</section>
        <section class="p-sec p-break"><h2>Plantilla de corrección</h2><p class="small">Respuestas de la plantilla definitiva del INAP.</p>
          <h3>Primera parte</h3><div class="key">${key(e.preguntas, 1)}</div>
          ${sups.map((s) => `<h3>Supuesto Bloque ${s.b}</h3><div class="key">${key(s.preguntas, 1)}</div>`).join('')}
          <h3>Calcula tu nota</h3><table class="p-calc"><thead><tr><th></th><th>Aciertos (A)</th><th>Errores (E)</th><th>En blanco</th><th>Neta = A − E/${pen}</th></tr></thead><tbody><tr><th scope="row">Primera parte</th><td></td><td></td><td></td><td></td></tr><tr><th scope="row">Supuesto</th><td></td><td></td><td></td><td></td></tr></tbody></table>
          ${pi ? '' : `<p class="small">Referencia de la última convocatoria de ingreso libre (examen del 23-5-2026): nota de corte de <b>${String(CORTE.p1).replace('.', ',')}</b> netas en la primera parte y <b>${String(CORTE.p2).replace('.', ',')}</b> en el supuesto. Calificación por parte: si neta ≥ corte, 25 × (1 + (neta − corte) / (máximo − corte)); si no, 25 × neta / corte.</p>`}
          <p class="small">Corrige con el solucionario comentado y anota en la app los temas que fallas.</p></section>
        <p class="tiny print-foot">TAI Campus · ${esc(e.titulo)} · impreso el ${today}</p></article>`;
    }
    if (mode !== 'papel') {
      html += `<article class="article pexam"><header class="p-cover"><p class="p-eyebrow">Solucionario comentado</p><h1>${esc(e.titulo)}</h1><p>Respuesta de la plantilla definitiva del INAP marcada con ✔ y explicada. Contrasta la normativa con el BOE consolidado.</p></header>
        <section class="p-sec"><h2>Primera parte</h2>${block(main, 1, true)}${res.length ? `<h3>Reserva</h3>${block(res, main.length + 1, true)}` : ''}</section>
        ${sups.map((s) => supHTML(s, true)).join('')}<p class="tiny print-foot">TAI Campus · Solucionario · ${esc(e.titulo)} · ${today}</p></article>`;
    }
    $('#printArea').innerHTML = html;
    const imgs = [...$('#printArea').querySelectorAll('img')];
    Promise.all(imgs.map((im) => im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))).then(() => setTimeout(() => window.print(), 80));
  }

  /* =========================================================== IA a medida: audio o repaso de bloques, temas o fallos */
  function aiMedida() {
    openSheet('Audio o repaso a medida con IA', `<p class="small muted">Elige qué quieres repasar. Te preparo un único archivo para subir como fuente y la orden para NotebookLM (audio, test o guía) o para tu Gem de Gemini.</p>
      <fieldset class="stack" style="border:0;padding:0;margin:0"><legend class="label">Contenido</legend>
        <div class="row">${BLQS.map((b) => `<button class="chip" type="button" data-medb="${b}">Bloque ${b} completo</button>`).join('')}<button class="chip" type="button" data-medb="fallos">Solo mis fallos (${Q.filter((q) => S.fallos[q.id] !== undefined).length})</button><button class="chip" type="button" data-medb="none">Ninguno</button></div>
        <div class="med-list">${BLQS.map((b) => `<p class="label" style="margin:10px 0 4px">Bloque ${b}</p>${TEMAS.filter((x) => x.b === b).map((x) => `<label class="check"><input type="checkbox" data-medt="${x.key}"> ${x.b}.${x.t} · ${esc(x.tit)}</label>`).join('')}`).join('')}</div>
        <label class="check"><input type="checkbox" id="medFallos"> Incluir mis fallos de estos temas</label>
      </fieldset>
      <label class="field"><span>¿Qué quieres que haga la IA?</span><select id="medKind"><option value="clase">Audio: clase completa (conversación)</option><option value="expres">Audio: repaso exprés</option><option value="trampas">Audio: trampas y simulacro oral</option><option value="test">Test tipo INAP en el chat</option><option value="guia">Guía de estudio y mapa mental</option></select></label>
      <p class="small" id="medInfo" aria-live="polite">Nada seleccionado.</p>
      <div class="row"><button class="btn" type="button" data-medgo>${ico('down', 'sm')} Descargar fuente y copiar la orden</button></div>
      <p class="tiny muted">En NotebookLM: Añadir fuente → Subir el archivo, deja marcada solo esa fuente y pega la orden (audio: Studio → Resumen de audio → Personalizar; test y guía: en el chat). Un bloque entero da audios más generales: para estudiar, mejor 1-3 temas por audio.</p>`);
    medUpd();
  }
  const medSel = () => [...$$('[data-medt]')].filter((c) => c.checked).map((c) => c.dataset.medt);
  function medUpd() { const ks = medSel(); const f = $('#medFallos') && $('#medFallos').checked; const nf = ks.length ? Q.filter((q) => ks.includes(q.b + '-' + q.t) && S.fallos[q.id] !== undefined).length : 0; const el = $('#medInfo'); if (el) el.textContent = ks.length ? `${plural(ks.length, 'tema seleccionado', 'temas seleccionados')}${f ? ` + ${plural(nf, 'fallo', 'fallos')}` : ''}.` : (MED_FALLOS ? 'Solo tus fallos pendientes.' : 'Nada seleccionado.'); }
  let MED_FALLOS = false;
  function medGo() {
    const ks = medSel(); const kind = $('#medKind').value; const incF = MED_FALLOS || ($('#medFallos') && $('#medFallos').checked);
    const fall = Q.filter((q) => S.fallos[q.id] !== undefined && (MED_FALLOS && !ks.length ? true : ks.includes(q.b + '-' + q.t)));
    if (!ks.length && !(MED_FALLOS && fall.length)) { toast('Selecciona al menos un tema, un bloque o tus fallos.'); return; }
    const nm = ks.length ? ks.map((k) => TMAP[k].b + '.' + TMAP[k].t).join(', ') : 'mis fallos';
    const md = [`# Repaso a medida TAI · ${nm}`, `Generado el ${new Date().toLocaleDateString('es-ES')}.`, '', ...ks.map((k) => temaMarkdown(k) + '\n\n---\n'), incF && fall.length ? `## Mis fallos pendientes (${fall.length})\n\n` + fallosText(fall.slice(0, 120)) : ''].join('\n');
    download(`TAI_a_medida_${ks.length ? ks.length + 'temas' : 'fallos'}_${dayStr()}.md`, md);
    const scope = ks.length ? `los temas ${nm}` : 'mis preguntas falladas';
    let pr;
    if (['clase', 'expres', 'trampas'].includes(kind)) pr = audioPrompt(null, kind).replace('los temas de mi pack semanal y mis fallos', scope) + (incF && fall.length ? '\nDedica una parte a explicar «Mis fallos pendientes»: por qué fallé y la regla para no volver a fallar.' : '');
    else pr = nlmPrompt(kind, null).replace(/de mis fallos/, `de ${scope}`);
    copyText(pr).then((ok) => { closeSheet(); toast(ok ? 'Fuente descargada y orden copiada. Súbela a NotebookLM (o a tu Gem) y pega la orden.' : 'Fuente descargada. No se pudo copiar la orden: repite desde el botón.'); });
  }
  // Explicar una pregunta concreta con IA (NotebookLM o Gemini)
  function askAI(id) {
    const q = Q.find((x) => x.id === id); if (!q) return;
    const pr = `Explícame esta pregunta de la oposición TAI (C1, AGE) como un profesor de academia: por qué la correcta lo es, por qué fallan las demás, qué norma o artículo la respalda y una regla para recordarlo. Después hazme 3 preguntas parecidas, de una en una. Responde en español de España; si algo puede haber cambiado, dímelo.\n\n${q.q}\n${q.o.map((o, j) => `${'abcd'[j]}) ${o}`).join('\n')}\nRespuesta oficial: ${'abcd'[q.c]}${q.src ? ` (${q.src})` : ''}`;
    openSheet('Pregúntale a la IA', `<p class="small muted">Copia la orden y pégala en el chat de tu cuaderno de NotebookLM o en tu Gem «Profesor TAI» de Gemini.</p><textarea readonly class="nlm-prompt" id="nlmPrompt">${esc(pr)}</textarea><div class="row" style="margin-top:8px"><button class="btn" type="button" data-nlmcopy>${ico('check', 'sm')} Copiar orden</button><span class="small" id="nlmCopied" aria-live="polite"></span></div>
      <div class="row" style="margin-top:12px">${nlmList().slice(0, 2).map((n) => `<a class="btn secondary sm" href="${esc(n.u)}" target="_blank" rel="noopener noreferrer">${ico('ext', 'sm')} ${esc(n.n)}</a>`).join('')}<a class="btn secondary sm" href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">${ico('ext', 'sm')} Gemini</a></div>`);
  }
  // Fuentes recomendadas para el cuaderno: temario actualizado + normativa enlazada
  function normasList() {
    const m = new Map(); TEMAS.forEach((x) => ((TEMARIO[x.key] || {}).normas || []).forEach((n) => { const u = safeUrl(n.url); if (u && !m.has(u)) m.set(u, n.nombre); }));
    return [...m.entries()];
  }

  /* =========================================================== Vista: Tests */
  let exFilter = 'all';
  const bestFor = (e) => { const h = S.hist.filter((x) => (x.tipo === 'oficial' || x.tipo === 'oficial1') && String(x.tit || '').startsWith(e.titulo + ' ·')); return h.length ? Math.max(...h.map((x) => x.nota / 10)) : null; };
  let bld = { blqs: ['I', 'II', 'III', 'IV'], tema: '', origin: 'all', n: 20, mode: 'study', sups: false };
  /* Supuestos: primero los del bloque que prepara, con lo que ya ha hecho de cada uno */
  const supHecho = (s) => {
    const r = (S.cfg.supH || {})[s.id]; if (r && +r.n > 0) return { n: +r.n, mejor: r.mejor == null || !isFinite(+r.mejor) ? null : +r.mejor };
    const h = S.hist.filter((x) => x.tipo === 'sup' && x.tit === s.titulo && x.nota); // hechos antes de guardar este registro
    return h.length ? { n: h.length, mejor: Math.max(...h.map((x) => x.nota / 2)) } : null;
  };
  const SUPCLAVE = (q) => String(q.q || '').replace(/\s+/g, ' ').trim().slice(0, 60).toLowerCase();
  const supRepes = Object.fromEntries(SUPS.filter((s) => /_PI_/.test(s.id)).map((s) => {
    const mejor = SUPS.filter((o) => /_LI_/.test(o.id) && o.b === s.b).map((o) => { const c = new Set(o.preguntas.map(SUPCLAVE)); return { o, n: s.preguntas.filter((q) => c.has(SUPCLAVE(q))).length }; }).sort((x, y) => y.n - x.n)[0];
    return [s.id, mejor && mejor.n >= 5 ? mejor : null];
  }));
  const supOrden = (s) => (/_LI_/.test(s.id) ? 0 : s.id.startsWith('OF-') ? 2 : 1);
  function supItem(s) {
    const h = supHecho(s), of = s.id.startsWith('OF-'), rp = supRepes[s.id];
    const hecho = h ? `<b>Hecho${h.n > 1 ? ` ${h.n} veces` : ''}</b>${h.mejor != null ? ` · mejor nota ${h.mejor.toFixed(1).replace('.', ',')} de 50` : ''}` : 'Sin hacer';
    return `<div class="list-item" style="flex-wrap:wrap">${blqPill(s.b)}<span class="grow"><span class="title">${esc(s.titulo)}</span><br><span class="small muted">${s.preguntas.length} preguntas · ${of ? (/_PI_/.test(s.id) ? 'oficial INAP, promoción interna' : 'oficial INAP') : 'elaboración propia'} · ${hecho}${rp ? `<br>${rp.n} de sus ${s.preguntas.length} preguntas ya están en el de ingreso libre de ${esc(rp.o.anio)}.` : ''}</span></span><div class="row"><button class="btn ghost sm" type="button" data-act="supread" data-id="${esc(s.id)}">${ico('eye', 'sm')} Leer enunciado</button><button class="btn ${h ? 'secondary ' : ''}sm" type="button" data-act="sup" data-id="${esc(s.id)}">${h ? 'Repetir' : 'Practicar'} (${s.min || Math.round((s.n || 20) * 1.5)} min)</button></div></div>`;
  }
  function supsHTML() {
    const de = (b) => SUPS.filter((s) => s.b === b).map((s, i) => [s, i]).sort((x, y) => supOrden(x[0]) - supOrden(y[0]) || String(y[0].anio || '').localeCompare(String(x[0].anio || '')) || x[1] - y[1]).map((x) => x[0]);
    const grupo = (b) => { const l = de(b), n = l.filter(supHecho).length; return { l, n }; };
    const mio = SUPN[S.cfg.sup] && S.cfg.sup ? S.cfg.sup : '', nom = { IV: 'Sistemas', III: 'Desarrollo' };
    const cab = (b) => { const g = grupo(b); return `${nom[b]}: ${g.n} de ${g.l.length} hechos`; };
    const sig = mio ? de(mio).find((s) => !supHecho(s)) : null;
    const lista = (b) => `<div class="list">${de(b).map(supItem).join('')}</div>`;
    const [p, q] = mio === 'III' ? ['III', 'IV'] : ['IV', 'III'];
    return `<div class="section-title" id="supuestos"><h2>Supuestos prácticos</h2><span class="small muted">${cab(p)}</span></div>
      <p class="small muted">En el examen eliges uno de los dos y vale la mitad de la nota. Puedes repetirlos las veces que quieras.</p>
      ${sig ? `<div class="notice info" style="margin-bottom:12px"><b>Siguiente sin hacer:</b> ${esc(sig.titulo)}. <button class="btn sm" type="button" data-act="sup" data-id="${esc(sig.id)}">Practicarlo ahora</button></div>` : ''}
      ${lista(p)}
      <details class="card" style="margin-top:12px" id="supOtro" ${mio ? '' : 'open'}><summary>${cab(q)}${mio ? ' (no es el que preparas)' : ''}</summary>${lista(q)}</details>
`;
  }
  function vTests() {
    const dq = dueIds().length;
    view().innerHTML = `
      <header class="page-head">
        <p class="eyebrow">Ejercicio único · 120 minutos</p>
        <h1>Tests y simulacros</h1>
        <p>${esc(PRG.examen.notas)}</p>
        <p class="small muted">Al empezar cualquier test eliges si se corrige al momento o al final.</p>
        <button class="btn secondary sm" type="button" data-act="irsup">Ir a los supuestos prácticos</button>
      </header>
      <div class="grid c2">
        <section class="card pad-lg" aria-labelledby="simTit">
          <p class="eyebrow">Recomendado cada semana</p>
          <h2 id="simTit">Simulacro completo</h2>
          <p class="small muted">80 preguntas oficiales repartidas como en los últimos exámenes (I: ${PRG.reparto.I} · II: ${PRG.reparto.II} · III: ${PRG.reparto.III} · IV: ${PRG.reparto.IV}) + un supuesto práctico oficial de 20 preguntas. Nota sobre 100 con mínimo de 25 por parte.</p>
          <fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="label" style="margin-bottom:6px">Supuesto de la 2.ª parte</legend>
            <div class="chips"><label class="chip"><input type="radio" name="simSup" value="IV" ${S.cfg.sup === 'III' ? '' : 'checked'}> Sistemas (II + IV)</label><label class="chip"><input type="radio" name="simSup" value="III" ${S.cfg.sup === 'III' ? 'checked' : ''}> Desarrollo (II + III)</label></div></fieldset>
          <div class="row"><button class="btn" type="button" data-act="sim">${ico('clock', 'sm')} Empezar simulacro de 120 min</button>
          <button class="btn ghost" type="button" data-act="elige">¿Dudas entre los dos? Prueba de 20 preguntas</button></div>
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
          <label class="field"><span>Corrección</span><select id="bMode"><option value="study">Al momento: solución y explicación al responder</option><option value="exam">Al final: con cronómetro, como en el examen</option></select></label>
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
              <button class="btn ghost sm" type="button" data-pexmenu="${esc(e.id)}" aria-label="Imprimir ${esc(e.titulo)}">${ico('print', 'sm')} Imprimir</button>
            </div>
          </div>`; }).join('')}
      </div>

      ${supsHTML()}

      <details class="card" style="margin-top:24px"><summary>Importar un examen propio en formato JSON</summary>
        <p class="small muted">Formato: {"titulo":"Mi examen","preguntas":[{"q":"…","o":["…","…","…","…"],"c":0,"b":"IV","t":7,"e":"explicación opcional"}]}. Se guarda solo en este dispositivo.</p>
        <textarea id="impTxt" spellcheck="false" style="font-family:var(--mono);font-size:.85rem"></textarea>
        <div class="row" style="margin-top:8px"><button class="btn secondary" type="button" data-act="import">Importar</button>${S.extra.length ? `<span class="small muted">Importados: ${S.extra.map((x) => esc(x.titulo)).join(', ')}</span>` : ''}</div>
      </details>`;
    $('#bOrigin').value = bld.origin; bld.mode = corrPref('custom', bld.mode === 'study') ? 'study' : 'exam'; $('#bMode').value = bld.mode; $('#bTurno').value = S.cfg.turno === 'LI' ? 'LI' : 'all';
    $('#bTurno').addEventListener('change', () => { S.cfg.turno = $('#bTurno').value; save('cfg'); });
    const upd = () => { bld.tema = $('#bTema').value; bld.origin = $('#bOrigin').value; bld.n = +$('#bN').value; if ($('#bMode').value !== bld.mode) { bld.mode = $('#bMode').value; setCorrPref('custom', bld.mode === 'study'); } bld.sups = $('#bSups').checked; $('#bAvail').textContent = `${buildPool().length} preguntas disponibles con estos filtros`; };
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
  // Momento de la corrección: se elige al empezar y se recuerda para cada tipo de test (true = al momento, false = al final).
  const ES_EXAMEN = ['sim', 'oficial', 'oficial1', 'sup'];
  const corrPref = (tipo, def) => { const c = S.cfg.corr; const v = c && typeof c === 'object' && Object.prototype.hasOwnProperty.call(c, tipo) ? c[tipo] : null; return v === 'now' ? true : v === 'end' ? false : def; };
  function setCorrPref(tipo, inst) { const c = S.cfg.corr; S.cfg.corr = { ...(c && typeof c === 'object' ? c : {}), [tipo]: inst ? 'now' : 'end' }; save('cfg'); }
  function askCorr({ tipo, tit, n, secs, pen, def }) {
    return new Promise((res) => {
      const last = corrPref(tipo, def);
      const old = $('#dlgCorr'); if (old) old.remove();
      const d = document.createElement('dialog'); d.id = 'dlgCorr'; d.setAttribute('aria-labelledby', 'corrTit');
      if (typeof d.showModal !== 'function') { res(last); return; }
      const fin = [secs ? `Con cronómetro de ${Math.round(secs / 60)} minutos.` : 'Sin límite de tiempo.', 'Puedes cambiar respuestas, dejar en blanco y marcar dudosas.', pen ? `Cada fallo resta 1/${Math.round(1 / pen)}.` : 'Los fallos no restan.'].join(' ');
      const now = 'Ves la solución y la explicación en cuanto respondes, y ya no puedes cambiarla. Sin límite de tiempo.' + (ES_EXAMEN.includes(tipo) ? ' Cuenta como práctica: la nota no entra en tu historial ni en tu estimación de plaza.' : '');
      const op = (v, ic, t, x) => `<button class="corr-op" type="button" data-corr="${v}"><span class="corr-ic">${ico(ic)}</span><span><b>${t}</b>${(v === 'now') === last ? ` <span class="tag">${S.cfg.corr && S.cfg.corr[tipo] ? 'Tu última elección' : 'Recomendado'}</span>` : ''}<br><span class="small muted">${x}</span></span></button>`;
      d.innerHTML = `<div class="dlg-body"><h2 id="corrTit" style="margin:0 0 4px;font-size:1.2rem">¿Cuándo quieres la corrección?</h2><p class="small muted" style="margin:0 0 14px">${esc(tit)} · ${plural(n, 'pregunta', 'preguntas')}</p><div class="stack">${op('now', 'test', 'Corregir al momento', now)}${op('end', 'clock', 'Corregir al final', fin)}</div></div><div class="dlg-actions"><button class="btn secondary" type="button" data-corr="">Cancelar</button></div>`;
      document.body.appendChild(d);
      const done = (v) => { d.close(); d.remove(); res(v); };
      d.addEventListener('click', (e) => { const b = e.target.closest('[data-corr]'); if (!b) return; e.stopPropagation(); if (!b.dataset.corr) { done(null); return; } const inst = b.dataset.corr === 'now'; setCorrPref(tipo, inst); done(inst); });
      d.addEventListener('cancel', (e) => { e.preventDefault(); done(null); });
      d.showModal(); $(`[data-corr="${last ? 'now' : 'end'}"]`, d).focus();
    });
  }
  async function launch({ tipo, tit, qs, secs = 0, inst = false, sups = [], pen = 1 / 3, k = null, ask = true }) {
    if (!qs.length) { alertDlg('No hay preguntas disponibles con esa selección.'); return; }
    if (ask) {
      const v = await askCorr({ tipo, tit, n: qs.length, secs, pen, def: inst });
      if (v === null) { if (SESS && (tipo === 'tema' || tipo === 'repaso')) toast('Test sin empezar. La sesión sigue abierta.', { label: 'Hacer el test', fn: sessRun }); return; }
      inst = v;
    }
    if (inst) secs = 0;
    EX = { tipo, k, tit, pen, qs, ans: Array(qs.length).fill(null), flag: Array(qs.length).fill(false), doubt: Array(qs.length).fill(false), struck: qs.map(() => [false, false, false, false]), i: 0, inst, end: secs ? Date.now() + secs * 1000 : 0, secs, started: Date.now(), sups, shown: Array(qs.length).fill(false) };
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
      ${shown ? `<div class="feedback ${a === q.c ? 'ok' : 'ko'}" role="status"><b>${a === q.c ? '¡Correcta!' : `Incorrecta. La respuesta es la ${L[q.c]}.`}</b>${esc(q.e || '')}${a !== q.c ? tagChips(q.id) + `<button class="btn ghost sm" type="button" data-askai="${esc(q.id)}">${ico('ext', 'sm')} Explícamela con IA</button>` : ''}${q.b && q.t ? `<div style="margin-top:8px"><button class="btn ghost sm" type="button" data-ex="tema" data-k="${q.b}-${q.t}"${apartadoDe(q) != null ? ` data-i="${apartadoDe(q)}"` : ''}>${ico('book', 'sm')} Ver dónde se explica (${q.b}.${q.t}) sin salir</button>${errBtn(q)}</div>` : errBtn(q)}</div>` : ''}`;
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
    if (!auto && EX.inst && ES_EXAMEN.includes(EX.tipo)) {
      const b = EX.ans.filter((x) => x === null).length;
      if (b && !(await confirmDlg(`Te quedan ${plural(b, 'pregunta', 'preguntas')} sin responder. ¿Terminar y ver los resultados?`, 'Terminar', 'Seguir'))) return;
    }
    clearInterval(tick);
    const ex = EX; EX = null; LS.del('session');
    if (!ex.inst) { ex.qs.forEach((q, k) => { if (ex.ans[k] !== null) record(q, ex.ans[k] === q.c); }); save('stats', 'fallos', 'srs'); }
    showResults(ex, auto);
  }
  function score(ex, filter) {
    const idx = ex.qs.map((_, k) => k).filter((k) => filter(ex.qs[k]));
    const A = idx.filter((k) => ex.ans[k] === ex.qs[k].c).length, E = idx.filter((k) => ex.ans[k] !== null && ex.ans[k] !== ex.qs[k].c).length;
    const n = idx.length, B = n - A - E, net = A - E * (ex.pen ?? 1 / 3);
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
      const realOk = Math.abs((ex.pen ?? 1 / 3) - 1 / 3) < 1e-6 && p1.n === CORTE.n1 && p2.n === CORTE.n2;
      const r1 = transf(p1.net, CORTE.p1, CORTE.n1), r2 = transf(p2.net, CORTE.p2, CORTE.n2);
      if (realOk) { notaHist.real = r1 + r2; notaHist.d1 = p1.net; notaHist.d2 = p2.net; }
      var realHTML = realOk ? `<div class="notice ${p1.net >= CORTE.p1 && p2.net >= CORTE.p2 ? 'ok' : 'ko'}" style="margin-top:12px"><b>Con las notas de corte reales de la última convocatoria (${String(CORTE.p1).replace('.', ',')} y ${String(CORTE.p2).replace('.', ',')} de puntuación directa):</b> 1.ª parte ${p1.net.toFixed(2).replace('.', ',')} → ${r1.toFixed(2).replace('.', ',')}/50 · 2.ª parte ${p2.net.toFixed(2).replace('.', ',')} → ${r2.toFixed(2).replace('.', ',')}/50 · <b>calificación ${(r1 + r2).toFixed(2).replace('.', ',')}/100: ${p1.net >= CORTE.p1 && p2.net >= CORTE.p2 ? 'aprobarías el ejercicio' : `no alcanzarías el corte en ${p1.net < CORTE.p1 && p2.net < CORTE.p2 ? 'ninguna parte' : p1.net < CORTE.p1 ? 'la 1.ª parte' : 'la 2.ª parte'}`}</b>. Habrías aprobado en <b>${CORTES.filter((c) => c.pass(p1.net, p2.net)).length} de ${CORTES.length}</b> convocatorias recientes.</div>` : '';
      head = `${realHTML}<div class="notice ${ok1 && ok2 ? 'ok' : 'ko'}" style="margin:12px 0 16px"><b>Escala lineal: ${ok1 && ok2 ? 'superarías las dos partes con la mitad de la puntuación (≥ 25/50 en cada una).' : `no llegarías a la mitad en ${!ok1 && !ok2 ? 'ninguna de las dos partes' : !ok1 ? 'la primera parte' : 'la segunda parte'}.`}</b> Es la referencia más exigente; la nota de corte real suele ser más baja.</div>
        <div class="grid c3" style="margin-top:12px">
          <div class="card kpi"><span>Nota total (escala lineal)</span><b>${tot.toFixed(2)} <small class="muted" style="font-size:1rem">/ 100</small></b><span>Tiempo: ${fmtDur(elapsed)}</span></div>
          <div class="card kpi"><span>1.ª parte · cuestionario</span><b style="color:${ok1 ? 'var(--ok)' : 'var(--ko)'}">${p1.n50.toFixed(2)} / 50</b><span>${p1.A} aciertos · ${p1.E} fallos · ${p1.B} en blanco · neto ${p1.net.toFixed(2)}</span></div>
          <div class="card kpi"><span>2.ª parte · supuesto</span><b style="color:${ok2 ? 'var(--ok)' : 'var(--ko)'}">${p2.n50.toFixed(2)} / 50</b><span>${p2.A} aciertos · ${p2.E} fallos · ${p2.B} en blanco · neto ${p2.net.toFixed(2)}</span></div>
        </div>`;
    } else {
      const p = score(ex, scored);
      const big = hasP2 || ex.tipo === 'oficial1' ? `${p.n50.toFixed(2)} <small class="muted" style="font-size:1rem">/ 50</small>` : `${p.n10.toFixed(2)} <small class="muted" style="font-size:1rem">/ 10</small>`;
      if (ex.tipo === 'oficial1' || ex.tipo === 'sup') notaHist = { nota: p.n50 * 2, parcial: ex.tipo };
      head = `<div class="grid c3">
        <div class="card kpi"><span>Nota${!ex.pen ? '' : ` (con −1/${Math.round(1 / ex.pen)})`}</span><b>${big}</b><span>${p.A} aciertos · ${p.E} fallos · ${p.B} en blanco</span></div>
        <div class="card kpi"><span>Porcentaje de acierto</span><b>${p.A + p.E ? Math.round((p.A / (p.A + p.E)) * 100) : 0} %</b><span>${p.B ? `De las ${p.A + p.E} respondidas · ` : ''}Neto: ${p.net.toFixed(2).replace('.', ',')} de ${p.n}</span></div>
        <div class="card kpi"><span>Tiempo</span><b>${fmtDur(elapsed)}</b><span>${(elapsed / 1000 / Math.max(1, ex.qs.length)).toFixed(0)} s por pregunta</span></div></div>`;
    }
    if (notaHist && ex.inst) head = `<div class="notice info" style="margin:12px 0 16px"><b>Hecho como práctica, con corrección al momento.</b> La nota es orientativa y no se guarda en tu historial ni en tu estimación de plaza. Tus aciertos y fallos sí cuentan para los repasos.</div>${head}`;
    if (hasP2 && (ex.sups || []).length === 1) { // registro de supuestos hechos, también los de corrección al momento
      const id = ex.sups[0], r = (SMAP[id] && supHecho(SMAP[id])) || { n: 0 }, p2 = score(ex, (q) => q.parte === 2 && scored(q));
      if (p2.A + p2.E >= p2.n / 2) { S.cfg.supH = { ...(S.cfg.supH || {}), [id]: { n: r.n + 1, mejor: ex.inst ? r.mejor ?? null : Math.max(r.mejor ?? 0, p2.n50) } }; save('cfg'); }
    }
    if (notaHist && !ex.inst) { S.hist.push({ tipo: ex.tipo, tit: ex.tit, fecha: Date.now(), ...notaHist }); S.hist = S.hist.slice(-100); save('hist'); }
    const dIdx = ex.qs.map((_, k) => k).filter((k) => ex.doubt[k] && ex.ans[k] !== null);
    const dA = dIdx.filter((k) => ex.ans[k] === ex.qs[k].c).length, dE = dIdx.length - dA, dNet = dA - dE * (ex.pen ?? 1 / 3);
    const temaRows = TEMAS.map((t) => { const s = score(ex, (q) => q.b === t.b && String(q.t) === String(t.t)); return s.n ? { t, s } : null; }).filter(Boolean).sort((a, b) => a.s.A / a.s.n - b.s.A / b.s.n);
    const failed = ex.qs.filter((q, k) => ex.ans[k] !== null && ex.ans[k] !== q.c);
    let flow = '';
    if (ex.tipo === 'diag') flow = diagResult(ex);
    else if (ex.tipo === 'elige') flow = eligeResult(ex);
    else if (ex.tipo === 'tema' && ex.k) {
      const answered = ex.ans.filter((x) => x !== null).length; const okN = ex.qs.filter((q, i) => ex.ans[i] === q.c).length; const pc = answered ? Math.round((okN / answered) * 100) : 0;
      const nx = planOrder().filter((x) => x !== ex.k)[0];
      if (answered) { S.cfg.tt = Object.assign({}, S.cfg.tt, { [ex.k]: { pc, n: answered, f: Date.now() } }); save('cfg'); }
      if (answered >= Math.min(TANDA, ex.qs.length) && pc >= 70) { markStudied(ex.k); flow = `<div class="notice ok" style="margin-top:16px"><b>${pc} % de acierto: tema ${TMAP[ex.k].b}.${TMAP[ex.k].t} superado.</b> Queda marcado como estudiado y su chuleta volverá en 7, 21 y 45 días.${nx ? `<div class="row" style="margin-top:10px"><button class="btn" type="button" data-ex="next-tema" data-k="${nx}">${ico('right', 'sm')} Siguiente tema: ${esc(TMAP[nx].b + '.' + TMAP[nx].t + ' · ' + TMAP[nx].tit)}</button><button class="btn secondary" type="button" data-ex="chuleta" data-k="${ex.k}">Repasar la chuleta</button></div>` : ''}</div>`; }
      else flow = `<div class="notice warn" style="margin-top:16px"><b>${answered ? pc + ' % de acierto' : 'Sin respuestas suficientes'}.</b> Necesitas un 70 % en al menos ${Math.min(TANDA, ex.qs.length)} preguntas para dar el tema por estudiado. Repasa los apartados de abajo y repite el test.<div class="row" style="margin-top:10px"><button class="btn" type="button" data-ex="redo-tema" data-k="${ex.k}">${ico('repeat', 'sm')} Otra tanda de ${Math.min(TANDA, (byTema[ex.k] || []).length)}</button><button class="btn secondary" type="button" data-ex="chuleta" data-k="${ex.k}">Ver la chuleta</button></div></div>`;
    }
    flow += failLinks(failed);
    el.innerHTML = `
      <header class="exam-top"><div class="exam-top-in"><button class="iconbtn" type="button" data-ex="close" aria-label="Cerrar resultados">${ico('x')}</button><div style="flex:1"><div class="exam-title">Resultados</div><div class="exam-sub">${esc(ex.tit)}</div></div></div></header>
      <div class="main" style="max-width:1100px;padding-bottom:48px">
        <h1>${auto ? 'Tiempo agotado. ' : ''}Resultados del test</h1>
        ${head}
        ${flow}
        ${dIdx.length ? `<div class="notice ${dNet >= 0 ? 'ok' : 'warn'}" style="margin-top:16px"><b>Estrategia en dudosas:</b> arriesgaste en ${dIdx.length} (${dA} aciertos, ${dE} fallos): balance neto ${dNet >= 0 ? '+' : ''}${dNet.toFixed(2)} puntos. ${dNet >= 0 ? 'Tu criterio para arriesgar está sumando.' : 'Con −1/3, arriesgar compensa si descartas de verdad al menos una opción; sin descartar ninguna, sale a cero.'}</div>` : ''}
        ${temaRows.length ? `<h2 style="margin-top:24px">Rendimiento por tema</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th>Tema</th><th class="num">Preg.</th><th class="num">Aciertos</th><th class="num">Fallos</th><th class="num">%</th><th></th></tr></thead><tbody>${temaRows.map(({ t, s }) => { const pc = Math.round((s.A / s.n) * 100); return `<tr><td>${blqPill(t.b)} ${t.b}.${t.t} ${esc(t.tit)}</td><td class="num">${s.n}</td><td class="num">${s.A}</td><td class="num">${s.E}</td><td class="num"><b style="color:${pc < 60 ? 'var(--ko)' : pc < 80 ? 'var(--warn)' : 'var(--ok)'}">${pc}</b></td><td><a href="#/temario/${t.key}" data-ex="close">Repasar</a></td></tr>`; }).join('')}</tbody></table></div>` : ''}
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
      $('#revList').innerHTML = items.length ? items.map(({ q, k, a }) => `<article class="qcard"><div class="qmeta"><b>#${k + 1}</b>${q.b ? blqPill(q.b) : ''}${q.b && q.t ? `<span>Tema ${q.b}.${q.t}</span>` : ''}<span>${a === null ? 'En blanco' : a === q.c ? '<span class="tag ok">Acierto</span>' : '<span class="tag ko">Fallo</span>'}</span>${q.scored === false ? '<span class="tag">Reserva sin puntuar</span>' : ''}</div><h3 class="qtext" style="font-size:1rem">${esc(q.q)}</h3><div class="opts">${q.o.map((o, j) => `<div class="opt ${j === q.c ? 'correct' : a === j ? 'wrong' : ''}" style="cursor:default"><span class="letter">${L[j]}</span><span>${esc(o)}</span></div>`).join('')}</div>${q.e ? `<div class="feedback ok" style="background:var(--surface-2);border-color:var(--line-2)">${esc(q.e)}</div>` : ''}${a !== null && a !== q.c ? tagChips(q.id) + `<button class="btn ghost sm" type="button" data-askai="${esc(q.id)}">${ico('ext', 'sm')} Explícamela con IA</button>` : ''}${errBtn(q)}</article>`).join('') : '<p class="empty">No hay preguntas en este filtro.</p>';
    };
    drawRev('all');
    el.onclick = (e) => {
      const rf = e.target.closest('[data-rf]'); if (rf) { $$('[data-rf]', el).forEach((c) => c.setAttribute('aria-pressed', c === rf)); drawRev(rf.dataset.rf); return; }
      const b = e.target.closest('[data-ex]'); if (!b) return;
      if (b.dataset.ex === 'close') { closeExam(); if (b.tagName !== 'A') route(); }
      if (b.dataset.ex === 'next-tema') { closeExam(); rMode = 'full'; nav('#/temario/' + b.dataset.k); return; }
      if (b.dataset.ex === 'chuleta') { closeExam(); rMode = 'chuleta'; nav('#/temario/' + b.dataset.k); return; }
      if (b.dataset.ex === 'redo-tema') { startTema(b.dataset.k); return; }
      if (b.dataset.ex === 'nlm') nlmOpen(nlmPrompt('fallos', null, fallosText(failed)));
      if (b.dataset.ex === 'retry') launch({ tipo: 'retry', tit: 'Repetición de fallos', qs: shuffle(failed.map((q) => ({ ...q, parte: undefined, scored: true }))), inst: true });
    };
  }
  function closeExam() { clearInterval(tick); const el = $('#exam'); el.hidden = true; el.innerHTML = ''; el.onclick = null; document.body.style.overflow = ''; }

  // Lanzadores
  function startSim(supB) {
    // Solo preguntas oficiales, y antes las que aún no has respondido: así la nota mide de verdad.
    const pool = Q.filter((q) => q.origen === 'oficial' && !q.sup && q.b && uniq(q) && !(S.cfg.turno === 'LI' && q.turno === 'PI'));
    const nuevas = (arr) => shuffle(arr).sort((x, y) => (S.srs[x.id] ? 1 : 0) - (S.srs[y.id] ? 1 : 0));
    const used = new Set(); let qs = [];
    for (const b of BLQS) { const take = nuevas(pool.filter((q) => q.b === b)).slice(0, PRG.reparto[b]); take.forEach((q) => used.add(q.id)); qs = qs.concat(take); }
    if (qs.length < 80) qs = qs.concat(nuevas(pool.filter((q) => !used.has(q.id))).slice(0, 80 - qs.length));
    qs = shuffle(qs).slice(0, 80).map((q) => ({ ...q, parte: 1, scored: true, reserva: false }));
    const cand = SUPS.filter((s) => s.id.startsWith('OF-') && s.b === supB && (s.n || 20) === 20 && s.preguntas.length >= 20);
    const vistas = (s) => supQs(s).filter((q) => S.srs[q.id]).length;
    const s = shuffle(cand).sort((x, y) => vistas(x) - vistas(y))[0];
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
  const TANDA = 20;
  // Tanda de un tema: hasta 8 falladas, después las no vistas (oficiales primero y con más peso los apartados con ★) y al final las ya vistas.
  function tandaTema(k, n = TANDA) {
    const arr = shuffle(byTema[k] || []); const peso = new Map(arr.map((q) => [q.id, Math.random() * (1 + impDe(k, apartadoDe(q)))]));
    const fl = arr.filter((q) => S.fallos[q.id] !== undefined).slice(0, 8); const ya = new Set(fl.map((q) => q.id));
    const cl = (q) => (S.srs[q.id] ? 2 : q.origen === 'oficial' ? 0 : 1);
    return shuffle(fl.concat(arr.filter((q) => !ya.has(q.id)).sort((x, y) => cl(x) - cl(y) || peso.get(y.id) - peso.get(x.id))).slice(0, n));
  }
  function startTema(k, todas) { const qs = (todas ? shuffle(byTema[k] || []) : tandaTema(k)).map((q) => ({ ...q, parte: undefined, scored: true })); launch({ tipo: 'tema', k, tit: `Test · ${temaName(k)}`, qs, inst: true }); }
  function startApartado(k, i) {
    const s = TEMARIO[k] && TEMARIO[k].secciones[i]; if (!s) return;
    // Primero las falladas y después las demás; al cerrar los resultados se vuelve a este apartado.
    const fl = (q) => (S.fallos[q.id] !== undefined ? 0 : 1);
    const qs = shuffle(apartadoQs(k, i)).sort((a, b) => fl(a) - fl(b)).map((q) => ({ ...q, parte: undefined, scored: true }));
    if (location.hash.startsWith('#/temario/' + k)) history.replaceState(null, '', `#/temario/${k}/sec-${i}`);
    launch({ tipo: 'apartado', k, tit: `${TMAP[k].b}.${TMAP[k].t} · ${s.h}`, qs, inst: true });
  }
  function startRepaso() { const qs = shuffle(dueIds().slice(0, 30).map((id) => QMAP[id])).map((q) => ({ ...q, parte: undefined, scored: true })); launch({ tipo: 'repaso', tit: 'Repaso inteligente', qs, inst: true }); }
  function startQuick() { const ids = new Set(dueIds()); const due = shuffle(Q.filter((q) => ids.has(q.id) && !q.sup)).slice(0, 8); const rest = shuffle(Q.filter((q) => !q.sup && uniq(q) && !(S.cfg.turno === 'LI' && q.turno === 'PI') && !ids.has(q.id) && q.origen === 'oficial')).slice(0, 20 - due.length); launch({ tipo: 'quick', tit: 'Test rápido', qs: shuffle(due.concat(rest)).map((q) => ({ ...q, parte: undefined, scored: true })), inst: true }); }
  function startBuild() {
    if (!bld.blqs.length && !bld.tema) { alertDlg('Elige al menos un bloque.'); return; }
    const qs = shuffle(buildPool()).slice(0, bld.n).map((q) => ({ ...q, parte: undefined, scored: true }));
    const inst = bld.mode === 'study';
    launch({ tipo: 'custom', tit: `Test a medida · ${bld.tema ? temaName(bld.tema) : 'Bloques ' + bld.blqs.join(', ')}`, qs, inst, secs: inst ? 0 : Math.round(qs.length * 72), ask: false });
  }

  /* =========================================================== Vista: Tarjetas */
  let FS = null;
  function vCards(scope) {
    if (scope) { startCards(scope); return; }
    const now = Date.now();
    const rows = TEMAS.map((x) => { const cs = cardsFor(x.key); return { x, n: cs.length, due: cs.filter((c) => fcDue(c, now)).length, nw: cs.filter(fcNew).length }; });
    const totDue = rows.reduce((a, r) => a + r.due, 0), totNew = rows.reduce((a, r) => a + r.nw, 0), tot = rows.reduce((a, r) => a + r.n, 0);
    const room = Math.max(0, S.cfg.newPerDay - newToday()); const nHoy = Math.min(room, nuevasHoy(allCards()).length);
    view().innerHTML = `
      <header class="page-head"><p class="eyebrow">Repetición espaciada (algoritmo tipo SM-2)</p><h1>Tarjetas</h1>
        <p>Cada tarjeta vuelve justo antes de que la olvides. Puntúa con sinceridad: «Otra vez» la repite en 10 minutos; «Fácil» la aleja semanas.</p></header>
      <div class="grid c2">
        <section class="card pad-lg"><h2>Sesión de hoy</h2><p class="small muted">${totDue} pendientes de repaso · ${nHoy} nuevas de los temas que ya has abierto (límite diario ${S.cfg.newPerDay}) · ${tot} tarjetas en total.</p>
          <button class="btn" type="button" data-act="cards" data-scope="hoy" ${totDue + nHoy ? '' : 'disabled'}>${ico('play', 'sm')} Empezar sesión</button></section>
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
    const nw = scope === 'hoy' ? nuevasHoy(pool) : pool.filter(fcNew); const ordered = scope === 'hoy' ? nw.slice(0, room) : nw.slice(0, Math.max(room, 10));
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
        ${FS.flipped && c.q ? `<p style="text-align:center;margin-top:12px">${errBtn(c.q)}</p>` : ''}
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
      <header class="page-head"><p class="eyebrow">Todo se guarda en este dispositivo</p><h1>Progreso</h1><p>Para juntar el ordenador y el móvil, exporta en uno y trae la copia en el otro: se combinan. ${S.cfg.copia ? `Última copia: ${fmtDate(S.cfg.copia)}.` : 'Aún no has guardado ninguna copia.'}</p></header>
      <div class="grid c4">
        <div class="card kpi"><b>${tot ? Math.round((ok / tot) * 100) + ' %' : '—'}</b><span>acierto global (últimas 30 por tema)</span></div>
        <div class="card kpi"><b>${sims.length}</b><span>simulacros y exámenes completos</span></div>
        <div class="card kpi"><b>${cardsSeen}</b><span>tarjetas en repaso</span></div>
        <div class="card kpi"><b>${rachaHoy()}</b><span>días de racha</span></div>
      </div>
      <a class="card card-link" href="#/semana" style="margin-top:16px"><p class="eyebrow">Informe semanal</p><h3>Qué ha cambiado y qué toca ahora</h3><p class="small muted" style="margin:0">Constancia, temas que bajan, por qué fallas y la semana que viene.</p></a>
      <div class="section-title"><h2>Evolución en simulacros</h2></div>
      <div class="card">${simChart(sims)}</div>
      <div class="section-title"><h2>Por bloque</h2></div>
      <div class="grid c4">${blq.map((x) => `<div class="card"><p class="label">${blqPill(x.b)} ${esc(PRG.bloques[x.b].corto)}</p><div class="kpi"><b>${x.pc != null ? x.pc + ' %' : '—'}</b><span>${x.n} respuestas · ${x.rd}/${x.t} temas estudiados</span></div><div class="progress" style="margin-top:8px"><i style="width:${x.pc || 0}%;background:${x.pc == null ? 'var(--surface-3)' : x.pc < 60 ? 'var(--ko)' : x.pc < 80 ? 'var(--warn)' : 'var(--ok)'}"></i></div></div>`).join('')}</div>
      <div class="section-title"><h2>Dominio por tema</h2></div>
      <div class="card">${masteryGrid()}</div>
      <div class="section-title"><h2>Apartados que se te resisten</h2></div>
      <div class="card">${apartadosFlojosHTML()}</div>
      <div class="section-title"><h2>Por qué fallas</h2></div>
      <div class="card">${tagSummaryHTML()}</div>
      <div class="section-title"><h2>¿Tengo opciones de plaza?</h2></div>
      <div class="card">${chancesHTML()}</div>
      <div class="section-title"><h2>Notas de corte oficiales</h2></div>
      <div class="card">${cortesHTML()}${sims.some((h) => h.real != null) ? `<p class="small" style="margin-bottom:0">Tu mejor simulacro con la fórmula y los cortes reales: <b>${Math.max(...sims.filter((h) => h.real != null).map((h) => h.real)).toFixed(2).replace('.', ',')}/100</b>.</p>` : ''}</div>
      <div class="section-title"><h2>Actividad (últimas 17 semanas)</h2></div>
      <div class="card">${heatmap()}</div>
      ${S.hist.length ? `<div class="section-title"><h2>Historial</h2></div><div class="table-wrap" tabindex="0" role="region" aria-label="Tabla desplazable"><table><thead><tr><th>Fecha</th><th>Prueba</th><th class="num">Nota</th></tr></thead><tbody>${S.hist.slice().reverse().slice(0, 30).map((h) => `<tr><td class="nowrap">${fmtDate(h.fecha)}</td><td>${esc(h.tit || h.tipo)}</td><td class="num"><b>${(h.nota || 0).toFixed(2)}</b>${h.p1 != null ? ` <span class="small muted">(${h.p1.toFixed(1)} + ${h.p2.toFixed(1)})</span>` : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="section-title"><h2>Copia de seguridad y ajustes</h2></div>
      <div class="card row">
        <button class="btn secondary" type="button" data-act="export">${ico('down', 'sm')} Exportar progreso</button>
        <button class="btn secondary" type="button" data-act="importprog">${ico('up', 'sm')} Traer una copia</button>${hayDeshacer() ? `<button class="btn ghost" type="button" data-act="deshacer">Deshacer la última</button>` : ''}
        <a class="btn secondary" href="#/ajustes">${ico('cal', 'sm')} Ajustes y fecha del examen</a>
        <button class="btn ghost" type="button" data-act="reset" style="margin-left:auto">Borrar estadísticas</button>
        <input type="file" id="progFile" accept="application/json,.json" hidden>
      </div>`;
  }
  /* ---------- Informe semanal: últimos 7 días frente a los 7 anteriores */
  function semana() {
    const hoy0 = new Date(); hoy0.setHours(0, 0, 0, 0); const dia = (n) => { const d = new Date(hoy0); d.setDate(d.getDate() + n); return d; };
    const ini = dia(-6).getTime(); const suma = (a, b) => { const r = { dias: 0, obj: 0, q: 0, c: 0, h: 0, r: 0 }; for (let i = a; i <= b; i++) { const x = S.act[dayStr(dia(i))]; if (!x) continue; if (x.q || x.c || x.h || x.r) r.dias++; if ((x.q || 0) >= S.cfg.goal) r.obj++; for (const k of ['q', 'c', 'h', 'r']) r[k] += x[k] || 0; } return r; };
    // acierto de la semana frente al anterior, dentro de las últimas 30 respuestas de cada tema
    const temas = TEMAS.map((x) => { const s = S.stats[x.key]; if (!s || !s.last) return null; const l = s.last.map((v, i) => [(s.ts || [])[i] || 0, v]); const n = l.filter((y) => y[0] >= ini), a = l.filter((y) => y[0] < ini); const pc = (z) => (z.length ? Math.round((z.reduce((q, y) => q + y[1], 0) / z.length) * 100) : null); return { k: x.key, n: n.length, na: a.length, pc: pc(n), pa: pc(a) }; }).filter(Boolean);
    const comp = temas.filter((t) => t.n >= 5 && t.na >= 5).map((t) => ({ ...t, d: t.pc - t.pa }));
    const mot = {}; let nm = 0; Object.entries(PL.tags).forEach(([id, v]) => { if (TAGS[v] && ((PL.tagT || {})[id] || 0) >= ini) { mot[v] = (mot[v] || 0) + 1; nm++; } });
    const fin = dia(7).getTime(); const prox = Object.values(S.srs).filter((v) => v && v.due && v.due < fin).length;
    const calRev = Object.entries(PL.rev).filter(([k, v]) => TMAP[k] && v.due < fin).map(([k]) => k);
    return { ini, fin: Date.now(), act: suma(-6, 0), prev: suma(-13, -7), baja: comp.filter((t) => t.d <= -10).sort((a, b) => a.d - b.d).slice(0, 6), sube: comp.filter((t) => t.d >= 10).sort((a, b) => b.d - a.d).slice(0, 4), flojos: temas.filter((t) => t.n >= 5 && t.pc < 60 && !comp.some((c) => c.k === t.k && c.d <= -10)).sort((a, b) => a.pc - b.pc).slice(0, 4), mot, nm, nuevos: TEMAS.filter((x) => typeof S.check[x.key] === 'number' && S.check[x.key] >= ini).map((x) => x.key), sims: S.hist.filter((h) => h.fecha >= ini && (h.tipo === 'sim' || h.tipo === 'oficial')), prox, calRev, plan: [...new Set(planCalendar().items.filter((it) => it.fase === 1 && it.date.getTime() < fin).flatMap((it) => it.temas))], simToca: Date.now() - lastSim() > 7 * DAY };
  }
  function semanaHTML(W, print) {
    const f = (d) => new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' }); const enl = (k) => (print ? esc(temaName(k)) : `<a href="#/temario/${k}">${esc(temaName(k))}</a>`);
    const h = (t) => (print ? `<h2>${t}</h2>` : `<div class="section-title"><h2>${t}</h2></div>`), caja = (x) => (print ? x : `<div class="card">${x}</div>`);
    const dif = (a, b) => (b ? ` <span class="small muted">(${a >= b ? '+' : '−'}${Math.abs(a - b)} que la anterior)</span>` : '');
    const top = Object.entries(W.mot).sort((a, b) => b[1] - a[1])[0];
    const nada = !W.act.dias;
    return `${h('Constancia')}${caja(`<p><b>${plural(W.act.dias, 'día', 'días')} de 7</b> con estudio${dif(W.act.dias, W.prev.dias)}; en ${W.act.obj} llegaste al objetivo de ${S.cfg.goal} preguntas.</p>
        <ul><li>${W.act.q} preguntas respondidas${dif(W.act.q, W.prev.q)}</li><li>${W.act.c} tarjetas, ${W.act.h} huecos y ${plural(W.act.r, 'recuerdo libre', 'recuerdos libres')}</li>${W.nuevos.length ? `<li>Temas estudiados: ${W.nuevos.map(enl).join('; ')}</li>` : ''}${W.sims.map((s) => `<li>${esc(s.tit || 'Simulacro')}: <b>${s.nota.toFixed(1).replace('.', ',')}/100</b></li>`).join('')}</ul>${nada ? '<p>Una semana sin estudiar se recupera: empieza hoy con 10 minutos de tarjetas.</p>' : ''}`)}
      ${h('Temas que bajan')}${caja(W.baja.length ? `<ul>${W.baja.map((t) => `<li>${enl(t.k)}: del ${t.pa} % al <b>${t.pc} %</b></li>`).join('')}</ul>` : `<p>${temasMedibles() ? 'Ningún tema baja 10 puntos o más.' : 'Aún no hay datos para comparar. Hacen falta 5 respuestas de esta semana y 5 anteriores en un mismo tema.'}</p>`)}
      ${W.flojos.length ? `${h('Por debajo del 60 % esta semana')}${caja(`<ul>${W.flojos.map((t) => `<li>${enl(t.k)}: <b>${t.pc} %</b> en ${t.n} respuestas</li>`).join('')}</ul>`)}` : ''}
      ${W.sube.length ? `${h('Temas que suben')}${caja(`<ul>${W.sube.map((t) => `<li>${enl(t.k)}: del ${t.pa} % al <b>${t.pc} %</b></li>`).join('')}</ul>`)}` : ''}
      ${h('Por qué fallas')}${caja(W.nm ? `<ul>${Object.entries(W.mot).sort((a, b) => b[1] - a[1]).map(([v, n]) => `<li>${TAGS[v]}: <b>${n}</b> (${Math.round((n / W.nm) * 100)} %)</li>`).join('')}</ul><p>${esc(TAG_TIP[top[0]])}</p>` : '<p>Esta semana no has indicado el motivo de ningún fallo. Hazlo al corregir: es lo que mejor te dice qué cambiar.</p>')}
      ${h('La semana que viene')}${caja(`<ul>${W.plan.length ? `<li>Temas nuevos: ${W.plan.map(enl).join('; ')}</li>` : ''}${W.calRev.length ? `<li>Chuletas que repasar: ${W.calRev.map((k) => (print ? TMAP[k].b + '.' + TMAP[k].t : `<a href="#/temario/${k}">${TMAP[k].b}.${TMAP[k].t}</a>`)).join(', ')}</li>` : ''}<li>${plural(W.prox, 'pregunta vuelve', 'preguntas vuelven')} a tu repaso</li>${W.simToca ? '<li>Toca un simulacro completo</li>' : ''}</ul>`)}`;
    function temasMedibles() { return TEMAS.some((x) => { const s = S.stats[x.key]; const t = (s && s.ts) || []; return t.filter((y) => y >= W.ini).length >= 5 && t.filter((y) => y < W.ini).length >= 5; }); }
  }
  function vSemana() {
    const W = semana(); const f = (d) => new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
    view().innerHTML = `<div class="row between" style="margin-bottom:12px"><a class="btn ghost sm" href="#/progreso">${ico('left', 'sm')} Progreso</a><button class="btn secondary sm" type="button" data-act="printsem">${ico('print', 'sm')} Imprimir</button></div>
      <header class="page-head"><p class="eyebrow">Del ${f(W.ini)} al ${f(W.fin)}</p><h1>Informe semanal</h1></header>${semanaHTML(W, false)}`;
  }
  function printSemana() {
    const W = semana(); const f = (d) => new Date(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#printArea').innerHTML = `<article class="pt"><header class="pt-head"><p class="pt-band"><span>Oposición TAI · C1 · AGE</span><span>Informe semanal</span></p><div class="pt-title"><h1>Del ${f(W.ini)} al ${f(W.fin)}</h1></div></header>${semanaHTML(W, true)}<p class="pt-foot">TAI Campus · Impreso el ${new Date().toLocaleDateString('es-ES')}</p></article>`;
    setTimeout(() => window.print(), 60);
  }
  function simChart(sims) {
    if (!sims.length) return '<p class="empty">Completa tu primer simulacro o examen oficial para ver tu evolución.</p>';
    const pts = sims.slice(-20), W = 720, H = 220, px = 36, py = 22;
    const x = (i) => pts.length === 1 ? W / 2 : px + (i / (pts.length - 1)) * (W - px * 2), y = (v) => H - py - (Math.max(0, Math.min(100, v)) / 100) * (H - py * 2);
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Notas de los últimos ${pts.length} simulacros sobre 100">
      ${[0, 25, 50, 75, 100].map((v) => `<line class="grid-l" x1="${px}" x2="${W - px}" y1="${y(v)}" y2="${y(v)}"/><text x="4" y="${y(v) + 4}">${v}</text>`).join('')}
      <line class="cut" x1="${px}" x2="${W - px}" y1="${y(50)}" y2="${y(50)}"/><text x="${W - px - 230}" y="${y(50) - 6}" style="fill:var(--ok)">mitad de la puntuación (25 + 25)</text>
      <polyline class="ln" points="${pts.map((h, i) => `${x(i).toFixed(1)},${y(h.nota).toFixed(1)}`).join(' ')}"/>
      ${pts.map((h, i) => `<circle class="pt" cx="${x(i).toFixed(1)}" cy="${y(h.nota).toFixed(1)}" r="4.5"><title>${fmtDate(h.fecha)}: ${h.nota.toFixed(2)}</title></circle>`).join('')}
    </svg>`;
  }
  function heatmap() {
    const days = 17 * 7; const end = new Date(); const start = new Date(end.getTime() - (days - 1) * DAY);
    const offset = (start.getDay() + 6) % 7; const cells = [];
    for (let i = 0; i < offset; i++) cells.push('<i style="visibility:hidden"></i>');
    for (let i = 0; i < days; i++) { const d = new Date(start.getTime() + i * DAY); const a = S.act[dayStr(d)] || {}; const n = (a.q || 0) + (a.c || 0) + (a.h || 0) + (a.r || 0); const lv = n === 0 ? '' : n < 10 ? 'h1' : n < 30 ? 'h2' : n < 60 ? 'h3' : 'h4'; cells.push(`<i class="${lv}" title="${d.toLocaleDateString('es-ES')}: ${n} actividades"></i>`); }
    return `<div class="heat" role="img" aria-label="Mapa de actividad diaria">${cells.join('')}</div><p class="tiny muted" style="margin:8px 0 0">Cada casilla es un día (preguntas, tarjetas, huecos y recuerdos). Más verde = más práctica.</p>`;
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
        <p class="small muted">Cada archivo incluye el temario vigente del bloque y sus preguntas oficiales con solución. Súbelos como fuente y elimina las versiones antiguas.</p>
        <p class="label" style="margin-top:16px">Checklist de fuentes de tu cuaderno</p>
        <ul class="small" style="margin-top:4px"><li>Los 4 bloques actualizados (.md) de arriba, del ${new Date().toLocaleDateString('es-ES')}.</li><li>La normativa oficial enlazada (${normasList().length} enlaces del BOE, EUR-Lex y organismos): <button class="btn ghost sm" type="button" data-act="normas">Copiar todos los enlaces</button> y pégalos en Añadir fuente → Sitio web (NotebookLM admite varios a la vez).</li><li>Opcional: tu pack semanal o un archivo «a medida» con tus fallos.</li></ul>
        <div class="row"><button class="btn secondary sm" type="button" data-act="medida">${ico('play', 'sm')} Audio o repaso a medida (bloques, temas o fallos)</button></div></section>
      ${gemCard()}
      <section class="card" aria-labelledby="updTit"><h2 id="updTit">Versión de la app</h2><p class="small">Versión instalada: <b id="appVer">${esc(window.TAI_APP_SW || '—')}</b>. Si ves contenido antiguo, fuerza la actualización: se borra solo la copia sin conexión, <b>no tu progreso</b>.</p><button class="btn secondary" type="button" data-act="forceupd">${ico('repeat', 'sm')} Forzar actualización</button></section>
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
      const av = $('#appVer'); if (av) av.textContent = k.replace('tai-campus-', '');
      const reqs = await (await caches.open(k)).keys(); const imgs = reqs.filter((r) => /\/assets\/img\/supuestos\/.+\.png$/.test(r.url)).length;
      const core = reqs.some((r) => /temario\/data_blq4\.js$/.test(r.url)) && reqs.some((r) => /catalogo_oficiales\.js$/.test(r.url));
      el.innerHTML = `${core ? `${ico('check', 'sm')} <b>Listo para estudiar sin conexión.</b>` : 'Descarga incompleta.'} Temario, exámenes y ${imgs} diagramas de supuestos guardados en este dispositivo (versión ${esc(k.replace('tai-campus-', ''))}).`;
    } catch (e) { el.textContent = 'No se pudo comprobar el modo sin conexión.'; }
  }

  /* =========================================================== Copias de seguridad */
  const copiaDatos = () => ({ app: 'tai-campus', version: 5, fecha: new Date().toISOString(), stats: S.stats, fallos: S.fallos, srs: S.srs, hist: S.hist, streak: S.streak, temario_check: S.check, notas: S.notas, fc: S.fc, fc_custom: S.fcCustom, act: S.act, extra: S.extra, recuerdo: S.rec, cfg: S.cfg, plan: PL });
  function exportProg() {
    S.cfg.copia = Date.now(); delete S.cfg.copiaNo; save('cfg');
    const data = copiaDatos();
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })); a.download = `progreso_tai_${dayStr()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    const av = $('#copiaAviso'); if (av) av.remove();
    toast('Copia exportada. Guárdala en la nube o pásala a tu otro dispositivo.');
  }
  /* ---------- Traer una copia: combinar (sin perder ni duplicar) o sustituir. Siempre se puede deshacer. */
  const CTX = () => ({ temas: new Set(Object.keys(TMAP)), tags: new Set(Object.keys(TAGS)) });
  function aplicaDatos(d, schema) {
    S.stats = d.stats; S.fallos = d.fallos; S.srs = d.srs; S.hist = d.hist; S.streak = d.streak; S.check = d.check; S.notas = d.notas; S.fc = d.fc; S.fcCustom = d.fcCustom; S.act = d.act; S.extra = d.extra; S.rec = d.rec; S.cfg = Object.assign({}, S.cfg, d.cfg);
    LS.set('schema', schema); Object.keys(PL).forEach((k) => delete PL[k]); Object.assign(PL, { diag: null, rev: {}, perDay: 1, hour: '19:00', tags: {} }, d.plan); savePlan(); save(...Object.keys(KEYS));
  }
  // Ventana con opciones grandes; devuelve el valor elegido o null.
  function elige(tit, sub, ops) {
    return new Promise((res) => {
      const old = $('#dlgElige'); if (old) old.remove();
      const d = document.createElement('dialog'); d.id = 'dlgElige'; d.setAttribute('aria-labelledby', 'eliTit');
      d.innerHTML = `<div class="dlg-body"><h2 id="eliTit" style="margin:0 0 4px;font-size:1.2rem">${esc(tit)}</h2><p class="small muted" style="margin:0 0 14px">${esc(sub)}</p><div class="stack">${ops.map((o) => `<button class="corr-op" type="button" data-eli="${o.v}"><span class="corr-ic">${ico(o.ic)}</span><span><b>${esc(o.t)}</b>${o.rec ? ' <span class="tag">Recomendado</span>' : ''}<br><span class="small muted">${esc(o.x)}</span></span></button>`).join('')}</div></div><div class="dlg-actions"><button class="btn secondary" type="button" data-eli="">Cancelar</button></div>`;
      document.body.appendChild(d); const done = (v) => { d.close(); d.remove(); res(v || null); };
      d.addEventListener('click', (e) => { const b = e.target.closest('[data-eli]'); if (b) { e.stopPropagation(); done(b.dataset.eli); } });
      d.addEventListener('cancel', (e) => { e.preventDefault(); done(null); }); d.showModal(); $('[data-eli]', d).focus();
    });
  }
  async function importProg(file) {
    let d; try { if (file.size > 12e6) throw 0; d = JSON.parse(await file.text()); if (!d || typeof d !== 'object' || Array.isArray(d) || (d.app && d.app !== 'tai-campus') || !(d.stats || d.srs || d.temario_check)) throw 0; } catch (e) { alertDlg('El archivo no es una copia de progreso válida.'); return; }
    if (!PRO) { alertDlg('Actualiza la app para poder traer copias.'); return; }
    const copia = PRO.limpia(d, CTX()), aqui = PRO.limpia(copiaDatos(), CTX()); const v = Number(d.version) || 1;
    const f = Date.parse(d.fecha); const txt = (x) => { const m = PRO.resumen(x); return `${plural(m.temas, 'tema estudiado', 'temas estudiados')}, ${m.preguntas} preguntas, ${m.tarjetas} tarjetas y ${plural(m.simulacros, 'examen', 'exámenes')}`; };
    const ops = [{ v: 'sustituir', ic: 'repeat', t: 'Sustituir', x: `Este dispositivo se queda solo con la copia. Lo de aquí se reemplaza: ${txt(aqui)}.` }];
    // las copias anteriores a la versión 4 numeran las preguntas de otra forma: hay que migrarlas antes de poder combinar
    if (v >= 4) ops.unshift({ v: 'combinar', ic: 'plus', rec: true, t: 'Combinar los dos', x: 'Junta lo de la copia con lo de aquí sin perder ni repetir nada. En cada pregunta manda la respuesta más reciente.' });
    const m = await elige('¿Qué hago con la copia?', `Copia${f ? ` del ${fmtDate(f)}` : ''}: ${txt(copia)}.`, ops); if (!m) return;
    try { localStorage.setItem('tai_antes_importar', JSON.stringify({ fecha: Date.now(), schema: LS.get('schema', 4), d: aqui })); } catch (e) { if (!(await confirmDlg('No hay espacio para guardar la opción de deshacer. ¿Continuar de todas formas?', 'Continuar'))) return; }
    aplicaDatos(m === 'combinar' ? PRO.fusiona(aqui, copia) : copia, m === 'combinar' ? LS.get('schema', 3) : v < 3 ? 1 : v < 4 ? 2 : Math.max(3, LS.get('schema', 3)));
    toast(m === 'combinar' ? 'Progreso combinado.' : 'Progreso sustituido.'); setTimeout(() => location.reload(), 700);
  }
  const hayDeshacer = () => { const x = LS.get('antes_importar', null); return x && x.d && Date.now() - x.fecha < 7 * DAY ? x : null; };
  async function deshacerImport() {
    const x = hayDeshacer(); if (!x) return;
    if (!(await confirmDlg(`Volverás al progreso que tenías aquí antes de traer la copia (${fmtDate(x.fecha)}). Se perderá lo que hayas hecho después. ¿Continuar?`, 'Deshacer'))) return;
    aplicaDatos(x.d, x.schema); LS.del('antes_importar'); toast('Copia deshecha.'); setTimeout(() => location.reload(), 700);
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
    const tg = t.closest('[data-tagq]'); if (tg) { const id = tg.dataset.tagq; PL.tags[id] = PL.tags[id] === tg.dataset.tag ? undefined : tg.dataset.tag; PL.tagT = PL.tagT || {}; if (PL.tags[id]) PL.tagT[id] = Date.now(); else { delete PL.tags[id]; delete PL.tagT[id]; } savePlan(); $$(`[data-tagq="${CSS.escape(id)}"]`).forEach((c) => c.setAttribute('aria-pressed', PL.tags[id] === c.dataset.tag)); return; }
    const ss = t.closest('[data-sess]'); if (ss) { if (ss.dataset.sess === 'next') sessNext(); else if (await confirmDlg('¿Terminar la sesión guiada?', 'Terminar', 'Seguir')) sessEnd(false); return; }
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
        else if (a === 'tema') openSheet(temaName(b.dataset.k), articleHTML(b.dataset.k), (root) => { const s = b.dataset.i && root.querySelector('#sec-' + b.dataset.i); if (s) { s.classList.add('sec-aqui'); requestAnimationFrame(() => s.scrollIntoView({ block: 'start' })); } });
        else if (a === 'map') openSheet('Mapa de preguntas', `<div class="qmap" style="max-height:none">${$('#exMap').innerHTML}</div><p class="small muted" style="margin-top:12px">Azul: respondida · Punto ámbar: marcada · Borde discontinuo: dudosa</p>`, (root) => root.addEventListener('click', (ev) => { const gg = ev.target.closest('[data-go]'); if (gg) { examGo(+gg.dataset.go); closeSheet(); } }));
        else if (a === 'quit') { if (await confirmDlg(EX.inst ? '¿Salir del test? Tus respuestas ya cuentan en tus estadísticas.' : '¿Salir sin entregar? Se perderá este intento.', 'Salir', 'Seguir')) { EX = null; LS.del('session'); closeExam(); route(); } }
        return;
      }
    }
    const fs = t.closest('[data-fs]'); if (fs) { setFs(+fs.dataset.fs); const fv = $('#fsVal'); if (fv) fv.textContent = Math.round((1.0625 + S.cfg.fs * 0.0625) / 1.0625 * 100) + ' %'; return; }
    const nd = t.closest('[data-nlmdel]'); if (nd) { const l = nlmList().slice(); const [rm0] = l.splice(+nd.dataset.nlmdel, 1); if (rm0 && await confirmDlg(`¿Quitar «${rm0.n}» de tus cuadernos?`, 'Quitar')) { S.cfg.nlm = l; S.cfg.nlmSel = 0; save('cfg'); vSettings(); } return; }
    const nbq = t.closest('[data-nlmblq]'); if (nbq) { const b = nbq.dataset.nlmblq; download(`TAI_Bloque_${b}_${dayStr()}.md`, `# Temario TAI (C1) · Bloque ${b}. ${PRG.bloques[b].nombre}\n\nVersión del ${new Date().toLocaleDateString('es-ES')}.\n\n` + TEMAS.filter((x) => x.b === b).map((x) => temaMarkdown(x.key)).join('\n\n---\n\n')); toast(`Bloque ${b} descargado.`); return; }
    const pr = t.closest('[data-print]'); if (pr) { printTemas(pr.dataset.print); return; }
    const tsb = t.closest('[data-tts]'); if (tsb) { ttsCmd(tsb.dataset.tts, ($('#ttsBox') || {}).dataset ? $('#ttsBox').dataset.k : null); return; }
    const rvd = t.closest('[data-revdone]'); if (rvd) { revDone(rvd.dataset.revdone); toast('Repaso anotado. Próximo repaso: ' + fmtDate(PL.rev[rvd.dataset.revdone].due) + '.'); vReader(rvd.dataset.revdone); return; }
    const pxm = t.closest('[data-pexmenu]'); if (pxm) { examPrintMenu(pxm.dataset.pexmenu); return; }
    const pxe = t.closest('[data-pexam]'); if (pxe) { examPrint(pxe.dataset.id, pxe.dataset.pexam); return; }
    const mb = t.closest('[data-medb]'); if (mb) { const v = mb.dataset.medb; MED_FALLOS = v === 'fallos'; $$('[data-medt]').forEach((c) => { c.checked = BLQS.includes(v) ? TMAP[c.dataset.medt].b === v || c.checked : v === 'none' || v === 'fallos' ? false : c.checked; }); medUpd(); return; }
    const mg = t.closest('[data-medgo]'); if (mg) { medGo(); return; }
    const aai = t.closest('[data-askai]'); if (aai) { askAI(aai.dataset.askai); return; }
    const pm = t.closest('[data-printmenu]'); if (pm) { printMenu(pm.dataset.printmenu); return; }
    const me = t.closest('[data-met]'); if (me) { metAccion(me); return; }
    const rm = t.closest('[data-rmode]'); if (rm) { rMode = rm.dataset.rmode; const k = (location.hash.match(/temario\/([IV]+-\d+)/) || [])[1]; if (k) { if (location.hash.includes('/sec-')) history.replaceState(null, '', '#/temario/' + k); vReader(k); const b = $(`[data-rmode="${rMode}"]`); b && b.focus(); } return; }
    const rt2 = t.closest('[data-rturno]'); if (rt2) { rTurno = rt2.dataset.rturno; const k = (location.hash.match(/temario\/([IV]+-\d+)/) || [])[1]; if (k) $('#rBody').innerHTML = examQsHTML(k); return; }
    const eq = t.closest('[data-errq]'); if (eq) { avisaError(eq.dataset.errq); return; }
    const eg = t.closest('[data-errgo]'); if (eg) { enviaError(eg.dataset.errgo); return; }
    const pa = t.closest('[data-pedaudio]'); if (pa) { audioPedido(pa.dataset.pedaudio); return; }
    if (t.closest('[data-pedir]')) { pedirAudio($('#pedSel').value, $('#pedVar').value); return; }
    const nc = t.closest('[data-nlmcopy]'); if (nc) { const ta = $('#nlmPrompt'); copyText(ta.value).then((ok) => { const m = $('#nlmCopied'); if (ok) { m.textContent = '✓ Copiada. Ahora ábrela en NotebookLM.'; } else { ta.focus(); ta.select(); m.textContent = 'Selecciónala y cópiala a mano (mantén pulsado → Copiar).'; } }); return; }
    const ns2 = t.closest('[data-nlmsrc]'); if (ns2) { PL.nlmSrc = Object.assign({}, PL.nlmSrc, { [ns2.dataset.nlmsrc]: ns2.dataset.v === '1' }); savePlan(); toast(ns2.dataset.v === '1' ? 'Anotado: este tema ya está en tu cuaderno.' : 'Marca retirada.'); const pr = $('#nlmPrompt'); const title = ($('#sheet .sheet') || {}).getAttribute ? $('#sheet .sheet').getAttribute('aria-label') : ''; const kd = Object.keys(NLM_GUIDE).find((x) => title.endsWith(NLM_GUIDE[x].t)) || 'audio'; nlmGuide(kd, ns2.dataset.nlmsrc, pr ? pr.value : nlmPrompt(kd, ns2.dataset.nlmsrc)); return; }
    const ntt = t.closest('[data-nlmtts]'); if (ntt) { closeSheet(); ttsPlay(ntt.dataset.nlmtts, 'full'); return; }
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
    else if (a === 'irsup') { const h = $('#supuestos'); h.scrollIntoView({ block: 'start' }); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    else if (a === 'sup') startSupuesto(ac.dataset.id);
    else if (a === 'supread') { const s = SMAP[ac.dataset.id]; openSheet(s.titulo, `<div class="card" style="white-space:pre-line">${esc(s.contexto)}</div>${supImgs(s)}<div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="sup" data-id="${esc(s.id)}">Practicar este supuesto</button></div><details style="margin-top:12px"><summary>Ver las ${s.preguntas.length} preguntas con solución</summary><ol class="small" style="padding-left:1.3em">${s.preguntas.map((q) => `<li style="margin:10px 0">${q.reserva ? '<span class="tiny muted">Reserva · </span>' : ''}${esc(q.q)}<br><b style="color:var(--ok)">${L[q.c]}) ${esc(q.o[q.c])}</b>${q.e ? `<br><span class="muted">${esc(q.e)}</span>` : ''}</li>`).join('')}</ol></details>`); }
    else if (a === 'tema') startTema(ac.dataset.k);
    else if (a === 'tematodas') startTema(ac.dataset.k, true);
    else if (a === 'temafallos') { const qs = shuffle(temaFallos(ac.dataset.k)).slice(0, 30).map((q) => ({ ...q, parte: undefined, scored: true })); launch({ tipo: 'repaso', tit: `Mis fallos · ${temaName(ac.dataset.k)}`, qs, inst: true }); }
    else if (a === 'apartado') startApartado(ac.dataset.k, +ac.dataset.i);
    else if (a === 'plan') { e.preventDefault(); rMode = 'full'; nav('#/temario/' + ac.dataset.k); }
    else if (a === 'chuleta') { rMode = 'chuleta'; nav('#/temario/' + ac.dataset.k); }
    else if (a === 'diag') startDiag();
    else if (a === 'elige') startElige();
    else if (a === 'elegir') { const b = ac.dataset.b; if (SUPN[b]) { S.cfg.sup = b; S.cfg.supV = 1; save('cfg'); toast(`Plan ordenado para ${SUPN[b]}.`); $$('[data-act="elegir"]').forEach((x) => x.classList.toggle('secondary', x !== ac)); } }
    else if (a === 'goSim') { nav('#/tests'); setTimeout(() => { const el = $('#simTit'); el && el.scrollIntoView({ block: 'center' }); }, 60); }
    else if (a === 'goCards') nav('#/tarjetas/hoy');
    else if (a === 'sess') sessStart();
    else if (a === 'ics') exportIcs();
    else if (a === 'pack') weeklyPack();
    else if (a === 'forceupd') forceUpdate();
    else if (a === 'medida') aiMedida();
    else if (a === 'normas') { const L2 = normasList(); copyText(L2.map(([u]) => u).join('\n')).then((ok) => toast(ok ? `${L2.length} enlaces copiados: en NotebookLM, Añadir fuente → Sitio web y pégalos.` : 'No se pudo copiar.')); }
    else if (a === 'gemcopy') copyText(GEM_TXT).then((ok) => toast(ok ? 'Instrucciones copiadas: pégalas al crear el Gem.' : 'No se pudo copiar; despliega «Ver las instrucciones».'));
    else if (a === 'repaso') startRepaso();
    else if (a === 'quick') startQuick();
    else if (a === 'build') startBuild();
    else if (a === 'import') importExam();
    else if (a === 'cards') nav('#/tarjetas/' + ac.dataset.scope);
    else if (a === 'newcard') newCardDlg(ac.dataset.k);
    else if (a === 'delcard') { if (await confirmDlg('¿Eliminar esta tarjeta propia?', 'Eliminar')) { S.fcCustom = S.fcCustom.filter((c) => c.id !== ac.dataset.id); save('fcCustom'); FS.queue.splice(FS.i, 1); drawCard(); } }
    else if (a === 'export') exportProg();
    else if (a === 'printsem') printSemana();
    else if (a === 'deshacer') deshacerImport();
    else if (a === 'copiano') { S.cfg.copiaNo = Date.now() + 3 * DAY; save('cfg'); const av = $('#copiaAviso'); if (av) av.remove(); }
    else if (a === 'importprog') { const f = $('#progFile'); f.onchange = () => { if (f.files[0]) importProg(f.files[0]); f.value = ''; }; f.click(); }
    else if (a === 'reset') { if (await confirmDlg('Se borrarán estadísticas, fallos, repasos, historial, recuerdos y progreso de tarjetas. Tus apuntes, temas marcados y tarjetas propias se conservan. ¿Continuar?', 'Borrar')) { S.stats = {}; S.fallos = {}; S.srs = {}; S.hist = []; S.fc = {}; S.rec = {}; S.act = {}; S.streak = { days: 0, last: '' }; delete S.cfg.supH; save('stats', 'fallos', 'srs', 'hist', 'fc', 'rec', 'act', 'streak', 'cfg'); toast('Estadísticas borradas.'); vProgress(); } }
  });
  document.addEventListener('change', (e) => {
    const tr = e.target.closest('[data-ttsrate]'); if (tr) { S.cfg.ttsRate = +tr.value; save('cfg'); if (TTS) { TTS.rate = +tr.value; speechSynthesis.cancel(); if (!TTS.paused) setTimeout(ttsSpeak, 50); } return; }
    if (e.target.closest('[data-medt]') || e.target.id === 'medFallos') { if (e.target.closest('[data-medt]')) MED_FALLOS = false; medUpd(); return; }
    const nv = e.target.closest('[data-nlmvar]'); if (nv) { S.cfg.audioVar = nv.value; save('cfg'); const ta = $('#nlmPrompt'); const k = ($('#sheet [data-nlmtts]') || {}).dataset ? $('#sheet [data-nlmtts]').dataset.nlmtts : S.cfg.last; if (ta) ta.value = audioPrompt(k, nv.value); const af = $('#sheet [data-audiofmt]'); if (af) af.textContent = AUDIO_VARS[nv.value].fmt; const m = $('#nlmCopied'); if (m) m.textContent = ''; return; }
    const ns = e.target.closest('[data-nlm-sel]'); if (ns) { S.cfg.nlmSel = +ns.value; save('cfg'); const go = $('#nlmGo'); const n = nlmList()[+ns.value]; if (go && n) go.href = n.u; return; }
    const c = e.target.closest('[data-chk]'); if (c) { const k = c.dataset.chk; if (c.checked) markStudied(k); else { delete S.check[k]; delete PL.rev[k]; savePlan(); } save('check'); toast(c.checked ? 'Tema marcado como estudiado.' : 'Marca retirada.'); }
  });
  let noteTmr; document.addEventListener('input', (e) => { const n = e.target.closest('[data-note]'); if (n) { clearTimeout(noteTmr); noteTmr = setTimeout(() => { const v = n.value; if (v.trim()) S.notas[n.dataset.note] = v; else delete S.notas[n.dataset.note]; save('notas'); }, 400); } });
  document.addEventListener('keydown', (e) => {
    if (mapaTecla(e)) return;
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
  // Si la app está abierta en dos pestañas, cada una recoge lo que guarda la otra en vez de sobrescribirlo.
  window.addEventListener('storage', (e) => {
    if (!e.key || !e.newValue) return;
    const k = Object.keys(KEYS).find((x) => 'tai_' + KEYS[x] === e.key);
    try { const v = JSON.parse(e.newValue); if (v === null || typeof v !== 'object') return; if (k) S[k] = v; else if (e.key === 'tai_plan') Object.assign(PL, v); } catch (err) { /* valor ajeno */ }
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', (e) => { if (EX) { persistNow(); if (!EX.inst) { e.preventDefault(); e.returnValue = ''; } } });
  window.addEventListener('pagehide', persistNow);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') persistNow(); });

  /* =========================================================== PWA */
  async function forceUpdate() {
    if (EX) persistNow();
    // Sin conexión no se toca la copia guardada: borrarla dejaría la app inaccesible.
    try { const res = await fetch('./sw.js?c=' + Date.now(), { cache: 'no-store' }); if (!res.ok) throw 0; } catch (e) { alertDlg('No hay conexión con el servidor. Tu versión actual sigue funcionando; actualiza cuando tengas internet.'); return; }
    toast('Buscando la última versión…');
    try {
      if ('serviceWorker' in navigator) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map((r) => r.unregister())); }
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); }
    } catch (e) { /* sigue */ }
    setTimeout(() => location.replace(location.pathname + '?v=' + Date.now() + location.hash), 400);
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {}); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
      const ask = (w) => toast('Hay una versión nueva de la app.', { label: 'Actualizar', fn: () => w.postMessage('skipWaiting') });
      if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
      reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w); }); });
    }).catch(() => { /* sin SW */ });
    let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
  }

  /* =========================================================== Arranque */
  if (/[?&]v=\d+/.test(location.search)) { history.replaceState(null, '', location.pathname + location.hash); toast('App actualizada a la última versión.'); }
  applyTheme();
  setFs(0);
  route();
  if (SESS) drawSessBar();
  const pending = LS.get('session', null);
  if (pending && pending.qs && pending.qs.length) {
    confirmDlg(`Tienes un test sin terminar: «${pending.tit}» (${pending.ans.filter((x) => x !== null).length}/${pending.qs.length} respondidas). ¿Quieres continuarlo?`, 'Continuar', 'Descartar').then((y) => { if (y) restoreExam(pending); else if (y === false) LS.del('session'); });
  }
  window.TAI_APP = { version: '2026.12.14', Q, apartadoDe, TEMAS, cardsFor, get EX() { return EX; }, get HS() { return HS; }, get RL() { return RL; }, get hoy() { return dayStr(); }, get PL() { return PL; } }; // depuración y QA
})();
