/* TAI Campus · copias de progreso: validación y combinación de dos dispositivos. Funciones puras, sin DOM ni red.
   Regla general: combinar dos veces la misma copia da lo mismo que combinarla una (no duplica) y lo más reciente manda. */
(() => {
  'use strict';
  const DAY = 86400000, MIN = 60000;
  const esObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const num = (v, min, max, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d);
  const txt = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
  const FECHA = 4102444800000; // 1-1-2100
  const MALAS = new Set(['__proto__', 'constructor', 'prototype']);
  // Recorre un objeto ajeno y se queda solo con las claves y valores esperados.
  function filtra(o, okK, f, max = 20000) {
    const r = {}; if (!esObj(o)) return r; let n = 0;
    for (const k of Object.keys(o)) { if (MALAS.has(k) || !okK(k) || n >= max) continue; const v = f(o[k], k); if (v !== undefined) { r[k] = v; n++; } }
    return r;
  }
  const KID = (k) => /^[\w:.\-|]{1,140}$/.test(k), KDIA = (k) => /^\d{4}-\d{2}-\d{2}$/.test(k);
  const cuenta = (o) => { const r = {}; for (const c of ['q', 'c', 'nc', 'h', 'r', 's']) if (o && o[c]) { const n = Math.round(num(o[c], 0, 100000)); if (n) r[c] = n; } return r; };

  function limpia(d, T) {
    const tema = (k) => T.temas.has(k); const L = (a) => (Array.isArray(a) ? a : []);
    const s = {};
    s.stats = filtra(d.stats, tema, (v) => { if (!esObj(v)) return undefined; const last = L(v.last).slice(-30).map((x) => (x ? 1 : 0)); if (!last.length) return undefined; let ts = L(v.ts).slice(-last.length).map((x) => Math.round(num(x, 0, FECHA))); while (ts.length < last.length) ts.unshift(0); return { n: last.length, ok: last.reduce((a, b) => a + b, 0), last, ts }; });
    s.fallos = filtra(d.fallos, KID, (v) => (v ? 1 : 0));
    s.srs = filtra(d.srs, KID, (v) => (esObj(v) && v.due ? { iv: Math.round(num(v.iv, 1, 3650, 1)), due: num(v.due, 0, FECHA) } : undefined));
    s.fc = filtra(d.fc, KID, (v) => (esObj(v) && v.due ? { ef: num(v.ef, 1.3, 10, 2.5), iv: Math.round(num(v.iv, 0, 36500)), reps: Math.round(num(v.reps, 0, 10000)), lapses: Math.round(num(v.lapses, 0, 10000)), due: num(v.due, 0, FECHA * 2) } : undefined));
    s.hist = L(d.hist).filter((h) => esObj(h) && h.fecha).slice(-100).map((h) => { const r = { tipo: txt(h.tipo, 20), tit: txt(h.tit, 200), fecha: num(h.fecha, 0, FECHA), nota: num(h.nota, 0, 100) }; for (const c of ['p1', 'p2', 'real', 'd1', 'd2']) if (typeof h[c] === 'number') r[c] = num(h[c], -100, 100); if (h.parcial) r.parcial = txt(h.parcial, 20); return r; });
    s.act = filtra(d.act, KDIA, (v) => { if (!esObj(v)) return undefined; const r = cuenta(v); const dv = filtra(v._, (k) => /^d[a-z0-9]{4,20}$/.test(k), cuenta, 30); if (Object.keys(dv).length) r._ = dv; return r; }, 800);
    s.streak = esObj(d.streak) ? { days: Math.round(num(d.streak.days, 0, 10000)), last: KDIA(String(d.streak.last)) ? d.streak.last : '' } : { days: 0, last: '' };
    s.check = filtra(d.temario_check, tema, (v) => (v ? num(v, 1, FECHA, 1) : undefined));
    s.notas = filtra(d.notas, tema, (v) => txt(v, 100000) || undefined);
    s.fcCustom = L(d.fc_custom).filter((c) => esObj(c) && tema(c.key) && KID(String(c.id)) && c.f && c.b).slice(0, 5000).map((c) => ({ id: String(c.id), key: c.key, f: txt(c.f, 600), b: txt(c.b, 1200) }));
    s.extra = L(d.extra).filter((x) => esObj(x) && /^X\d{1,16}$/.test(x.id) && Array.isArray(x.preguntas)).slice(0, 100).map((x) => ({ id: x.id, titulo: txt(x.titulo, 120), preguntas: x.preguntas.filter((p) => esObj(p) && typeof p.q === 'string' && Array.isArray(p.o) && p.o.length >= 2 && p.o.length <= 4 && Number.isInteger(p.c) && p.c >= 0 && p.c < p.o.length).slice(0, 500).map((p) => { const ok = tema(p.b + '-' + p.t); return { q: txt(p.q, 2000), o: p.o.map((o) => String(o).slice(0, 600)), c: p.c, b: ok ? p.b : '', t: ok ? Number(p.t) : null, e: txt(p.e, 2000) }; }) }));
    s.rec = filtra(d.recuerdo, KID, (v) => (esObj(v) && v.f ? { pc: Math.round(num(v.pc, 0, 100)), f: num(v.f, 0, FECHA), n: Math.round(num(v.n, 1, 100000, 1)) } : undefined));
    const c = esObj(d.cfg) ? d.cfg : {}; const g = {};
    for (const [k, a, b] of [['goal', 1, 1000], ['newPerDay', 0, 1000], ['fs', -1, 4], ['target', 50, 100], ['ttsRate', 0.5, 2], ['nlmSel', 0, 50], ['copia', 0, FECHA], ['copiaNo', 0, FECHA]]) if (typeof c[k] === 'number') g[k] = num(c[k], a, b);
    if (KDIA(String(c.examDate))) g.examDate = c.examDate; if (typeof c.inapCards === 'boolean') g.inapCards = c.inapCards;
    if (['all', 'LI', 'PI'].includes(c.turno)) g.turno = c.turno; if (tema(c.last)) g.last = c.last; if (['clase', 'expres', 'trampas'].includes(c.audioVar)) g.audioVar = c.audioVar;
    if (Array.isArray(c.nlm)) g.nlm = c.nlm.filter((x) => esObj(x)).slice(0, 20).map((x) => ({ n: txt(x.n, 120), u: txt(x.u, 300) }));
    if (esObj(c.lastRead)) g.lastRead = filtra(c.lastRead, tema, (v) => (v ? num(v, 1, FECHA, 1) : undefined)); if (esObj(c.corr)) g.corr = filtra(c.corr, KID, (v) => (v === 'now' || v === 'end' ? v : undefined), 30);
    s.cfg = g;
    const p = esObj(d.plan) ? d.plan : {}; const pl = {};
    pl.rev = filtra(p.rev, tema, (v) => (esObj(v) && v.due ? { n: Math.round(num(v.n, 0, 2)), due: num(v.due, 0, FECHA) } : undefined));
    pl.tags = filtra(p.tags, KID, (v) => (T.tags.has(v) ? v : undefined)); pl.tagT = filtra(p.tagT, KID, (v) => num(v, 0, FECHA) || undefined);
    pl.nlmSrc = filtra(p.nlmSrc, tema, (v) => !!v); if ([1, 2, 3].includes(p.perDay)) pl.perDay = p.perDay; if (/^\d{2}:\d{2}$/.test(p.hour)) pl.hour = p.hour;
    pl.diag = esObj(p.diag) && esObj(p.diag.blq) ? { date: num(p.diag.date, 0, FECHA), blq: filtra(p.diag.blq, (k) => ['I', 'II', 'III', 'IV'].includes(k), (v) => Math.round(num(v, 0, 100))) } : null;
    s.plan = pl; return s;
  }

  /* ---------- Combinar */
  const union = (a, b, f) => { const r = { ...a }; for (const k of Object.keys(b)) r[k] = Object.prototype.hasOwnProperty.call(a, k) ? f(a[k], b[k], k) : b[k]; return r; };
  // Respuestas por tema: las que llevan hora se juntan sin repetir; las antiguas, sin hora, no se pueden distinguir y se toma la serie más larga.
  function unStats(a, b) {
    const par = (s) => s.last.map((v, i) => [(s.ts || [])[i] || 0, v]); const pa = par(a), pb = par(b);
    const va = pa.filter((x) => !x[0]), vb = pb.filter((x) => !x[0]); const m = new Map();
    for (const x of pa.concat(pb)) if (x[0]) m.set(x[0] + '|' + x[1], x);
    const t = (vb.length > va.length ? vb : va).concat([...m.values()].sort((x, y) => x[0] - y[0] || x[1] - y[1])).slice(-30);
    const last = t.map((x) => x[1]); return { n: last.length, ok: last.reduce((x, y) => x + y, 0), last, ts: t.map((x) => x[0]) };
  }
  const hechoSrs = (x) => x.due - x.iv * DAY, hechoFc = (x) => x.due - (x.iv ? x.iv * DAY : 10 * MIN);
  const masRec = (h) => (a, b) => (h(b) > h(a) ? b : h(b) < h(a) ? a : b.iv < a.iv ? b : a);
  // Actividad por día: cada dispositivo lleva su propia cuenta, así se suma lo de ambos sin contar dos veces lo ya combinado.
  function unDia(a, b) {
    const suma = (o) => { const r = {}; for (const v of Object.values(o._ || {})) for (const c in v) r[c] = (r[c] || 0) + v[c]; return r; };
    const base = (o) => { const s = suma(o), r = {}; for (const c in cuenta(o)) r[c] = Math.max(0, o[c] - (s[c] || 0)); return r; };
    const mx = (x, y) => { const r = { ...x }; for (const c in y) r[c] = Math.max(r[c] || 0, y[c]); return r; };
    const dev = union(a._ || {}, b._ || {}, mx), r = mx(base(a), base(b)); const s = suma({ _: dev });
    for (const c in s) r[c] = (r[c] || 0) + s[c]; for (const c in r) if (!r[c]) delete r[c];
    if (Object.keys(dev).length) r._ = dev; return r;
  }
  function unNota(a, b) { const x = a.trim(), y = b.trim(); return x === y || x.includes(y) ? a : y.includes(x) ? b : `${x}\n\n— Del otro dispositivo —\n${y}`; }
  function racha(act, a, b) {
    const last = a.last > b.last ? a.last : b.last; if (!last) return { days: 0, last: '' };
    let n = 0; const d = new Date(last + 'T12:00:00Z'); while (act[d.toISOString().slice(0, 10)]) { n++; d.setUTCDate(d.getUTCDate() - 1); }
    return { last, days: Math.max(n, a.last === last ? a.days : 0, b.last === last ? b.days : 0) };
  }
  function fusiona(a, b) {
    const r = {};
    r.stats = union(a.stats, b.stats, unStats);
    r.srs = union(a.srs, b.srs, masRec(hechoSrs));
    r.fallos = {};
    for (const id of new Set([...Object.keys(a.fallos), ...Object.keys(b.fallos)])) {
      const sa = a.srs[id], sb = b.srs[id], ha = sa ? hechoSrs(sa) : -1, hb = sb ? hechoSrs(sb) : -1, fa = a.fallos[id], fb = b.fallos[id];
      // manda el dispositivo que respondió esa pregunta por última vez: si allí ya se corrigió, deja de ser fallo
      const v = ha > hb ? fa : hb > ha ? fb : fa === undefined ? fb : fb === undefined ? fa : Math.max(fa, fb); if (v !== undefined) r.fallos[id] = v;
    }
    r.fc = union(a.fc, b.fc, masRec(hechoFc));
    const hs = new Map(); for (const h of a.hist.concat(b.hist)) hs.set(h.fecha + '|' + h.tipo, hs.get(h.fecha + '|' + h.tipo) || h); r.hist = [...hs.values()].sort((x, y) => x.fecha - y.fecha).slice(-100);
    r.act = union(a.act, b.act, unDia); r.streak = racha(r.act, a.streak, b.streak);
    r.check = union(a.check, b.check, (x, y) => Math.min(x, y)); r.notas = union(a.notas, b.notas, unNota);
    const porId = (x, y) => { const v = new Set(x.map((c) => c.id)); return x.concat(y.filter((c) => !v.has(c.id))); };
    r.fcCustom = porId(a.fcCustom, b.fcCustom); r.extra = porId(a.extra, b.extra);
    r.rec = union(a.rec, b.rec, (x, y) => ({ ...(y.f > x.f ? y : x), n: Math.max(x.n, y.n) }));
    // Ajustes: manda este dispositivo; de la copia solo se toma lo que aquí falta
    r.cfg = { ...b.cfg, ...a.cfg }; if (!a.cfg.examDate && b.cfg.examDate) r.cfg.examDate = b.cfg.examDate; if (a.cfg.copia === undefined) delete r.cfg.copia; delete r.cfg.copiaNo;
    const p = a.plan, q = b.plan; const tt = (o, id) => (o.tagT || {})[id] || 0;
    r.plan = { ...q, ...p, diag: p.diag && q.diag ? (q.diag.date > p.diag.date ? q.diag : p.diag) : p.diag || q.diag, rev: union(p.rev || {}, q.rev || {}, (x, y) => (y.due > x.due ? y : x)), tags: union(p.tags || {}, q.tags || {}, (x, y, id) => (tt(q, id) > tt(p, id) ? y : x)), tagT: union(p.tagT || {}, q.tagT || {}, Math.max), nlmSrc: union(p.nlmSrc || {}, q.nlmSrc || {}, (x, y) => x || y) };
    return r;
  }
  const resumen = (s) => ({ temas: Object.keys(s.check).length, preguntas: Object.values(s.act).reduce((a, d) => a + (d.q || 0), 0), tarjetas: Object.keys(s.fc).length, simulacros: s.hist.length, notas: Object.keys(s.notas).length });

  const API = { limpia, fusiona, resumen };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.TAI_PROGRESO = API;
})();
