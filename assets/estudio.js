/* TAI Campus · motor de los métodos de estudio (completar huecos, puntos de recuerdo libre y mapa mental).
   Funciones puras, sin DOM ni red: reciben un tema y devuelven datos. Quien los pinta (app.js) es quien escapa el texto. */
(() => {
  'use strict';
  const sinTildes = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

  /* ---------- Números en letra y normalización de respuestas */
  const UNI = { cero: 0, un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20, veintiun: 21, veintiuno: 21, veintiuna: 21, veintidos: 22, veintitres: 23, veinticuatro: 24, veinticinco: 25, veintiseis: 26, veintisiete: 27, veintiocho: 28, veintinueve: 29, treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90, cien: 100, ciento: 100, doscientos: 200, trescientos: 300, cuatrocientos: 400, quinientos: 500, seiscientos: 600, setecientos: 700, ochocientos: 800, novecientos: 900 };
  const FRAC = { medio: 2, medios: 2, tercio: 3, tercios: 3, cuarto: 4, cuartos: 4, quinto: 5, quintos: 5, sexto: 6, sextos: 6, decimo: 10, decimos: 10 };
  // «treinta y cinco» → 35; «dos mil» → 2000. Devuelve null si alguna palabra no es un número.
  function enCifra(txt) {
    const w = txt.split(' ').filter((x) => x && x !== 'y'); if (!w.length) return null;
    let tot = 0, cur = 0;
    for (const x of w) { if (x === 'mil') { tot += (cur || 1) * 1000; cur = 0; } else if (Object.prototype.hasOwnProperty.call(UNI, x)) cur += UNI[x]; else return null; }
    return tot + cur;
  }
  function normaliza(s) {
    let t = sinTildes(s).replace(/[«»"'“”]/g, '').replace(/\s*\/\s*/g, '/').replace(/(\d)\s+%/g, '$1%').replace(/[.,;:\s]+$/, '').replace(/^\s+/, '').replace(/\s+/g, ' ');
    t = t.replace(/\bpor ciento\b/g, '%');
    const toks = t.split(' ').map((x) => { if (/^\d{1,3}(\.\d{3})+(,\d+)?%?$/.test(x)) x = x.replace(/\./g, ''); return /^\d+,\d+%?$/.test(x) ? x.replace(',', '.') : x; });
    // tramos de palabras numéricas → cifra; «tres quintos» → 3/5
    const out = []; let run = [];
    const cierra = () => { while (run.length && run[run.length - 1] === 'y') out.push(run.pop()); if (run.length) { const n = enCifra(run.join(' ')); out.push(n === null ? run.join(' ') : String(n)); } run = []; };
    for (const x of toks) {
      if (Object.prototype.hasOwnProperty.call(UNI, x) || x === 'mil' || (x === 'y' && run.length)) { run.push(x); continue; }
      cierra();
      if (Object.prototype.hasOwnProperty.call(FRAC, x) && out.length && /^\d+$/.test(out[out.length - 1])) out.push(out.pop() + '/' + FRAC[x]); else out.push(x);
    }
    cierra();
    return out.join(' ').replace(/(\d) %/g, '$1%').trim();
  }
  function distancia(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
    return p[b.length];
  }
  // Corrige con tolerancia: tildes, mayúsculas, cifra o letra, unidad repetida («10 días») y una errata en palabras largas.
  function corrige(resp, h) {
    const u = normaliza(resp), e = normaliza(h.r);
    if (!u) return { ok: false };
    if (h.alt && h.alt.some((v) => normaliza(v) === u)) return { ok: true };
    if (u === e || u.replace(/\s/g, '') === e.replace(/\s/g, '')) return { ok: true };
    const ctx = new Set(normaliza((h.antes.split(/\s+/).slice(-3).join(' ') + ' ' + h.despues.split(/\s+/).slice(0, 4).join(' ')).replace(/[()«».,;:]/g, ' ')).split(' ').filter((w) => !/\d/.test(w)));
    const limpio = u.split(' ').filter((w) => !ctx.has(w.replace(/[.,;:()]+$/, ''))).join(' ');
    const eLimpio = e.split(' ').filter((w) => !ctx.has(w)).join(' ');
    if (limpio && (limpio === e || limpio === eLimpio)) return { ok: true };
    if (u.replace(/%$/, '') === e.replace(/%$/, '') && (/%$/.test(e) || /^\s*%/.test(h.despues))) return { ok: true };
    if (!/\d/.test(e) && e.length >= 7 && distancia(u, e) === 1) return { ok: true, errata: true };
    return { ok: false };
  }

  // Tablas con las columnas repetidas para ahorrar alto (Puerto·Servicio·Puerto·Servicio): se leen como filas sueltas.
  function filas(tb) {
    const n = tb.cols.length, m = n / 2;
    if (n >= 4 && n % 2 === 0 && tb.cols.slice(0, m).join('|') === tb.cols.slice(m).join('|')) return { cols: tb.cols.slice(0, m), rows: tb.rows.flatMap((f) => [f.slice(0, m), f.slice(m)]).filter((f) => String(f[0] ?? '').trim()) };
    return tb;
  }

  /* ---------- Completar huecos */
  const NUM = '(?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,\\d+)?';
  const LETRA = 'un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|doce|quince|veinte|treinta|cuarenta|sesenta|noventa|cien';
  const REGLAS = [
    { t: 'mayoria', p: 5, re: /\b(mayoría )(absoluta|simple|cualificada|relativa)\b/gi, g: 2 },
    { t: 'mayoria', p: 5, re: /()\b((?:tres|dos|cuatro|una?) (?:quint|terci|cuart|décim|quinc)[a-záéíóú]*|[1-4]\/(?:3|5|10))(?= (?:de|del|partes?)\b)/gi, g: 2 },
    { t: 'plazo', p: 5, re: new RegExp(`(^|[\\s(«])(${NUM}|${LETRA})(?= (?:días?|mes(?:es)?|años?|horas?|semanas?|minutos?)\\b)`, 'gi'), g: 2 },
    { t: 'articulo', p: 4, re: /\b(art(?:ículos?|s?\.) )(\d+(?:\.\d+)*(?: (?:bis|ter))?)(?![\d/])/gi, g: 2 },
    { t: 'norma', p: 3, re: /\b((?:Ley(?: Orgánica)?|LO|RD|RDL|RDLeg|Real Decreto(?:-ley| Legislativo)?|Reglamento(?: \(UE\))?|Directiva(?: \(UE\))?) )(\d+\/\d+)\b/g, g: 2 },
    { t: 'norma', p: 3, re: /\b((?:RFC|ISO(?:\/IEC)?|IEEE|UNE) )(\d{3,5}(?:\.\d+[a-z]{0,2})?)(?![\d-])/g, g: 2 },
    { t: 'puerto', p: 5, re: /\b((?:puertos? (?:(?:TCP|UDP) )?|(?:TCP|UDP) ))(\d{2,5})\b/g, g: 2 },
    { t: 'cifra', p: 4, re: new RegExp(`(^|[\\s(«≈])(${NUM})(?= ?(?:%|bits?\\b|bytes?\\b|caracteres\\b|miembros\\b|vocales\\b|magistrados\\b|diputados\\b|senadores\\b|capas\\b|niveles\\b|[KMGT]i?B(?:/s)?\\b|[MG]bit/s|[MG]bps\\b|[MG]Hz\\b|metros\\b|km\\b|euros\\b|€|canales\\b|direcciones\\b|principios\\b|dimensiones\\b|discos\\b))`, 'g'), g: 2 }
  ];
  const TIPOS = { mayoria: 'mayoría', plazo: 'plazo', articulo: 'artículo', norma: 'número de la norma', puerto: 'puerto', cifra: 'cifra', termino: 'término' };
  const OMITIR = /ejercicio|resuelt|caso|práctic|laboratorio|cómo lo pregunta|ejemplo/i;
  // Parte un texto largo en frases sin cortar en abreviaturas («art. 14», «núm. 3»).
  function frases(t) {
    const out = []; let ini = 0;
    for (let i = 1; i < t.length - 2; i++) if (t[i] === '.' && t[i + 1] === ' ' && /[A-ZÁÉÍÓÚÑ¿«]/.test(t[i + 2]) && /[a-záéíóúñ0-9)»%]{3}$/.test(t.slice(Math.max(0, i - 3), i)) && !/\b(arts?|núms?|pág|disp|ap|apdo)$/i.test(t.slice(Math.max(0, i - 6), i))) { out.push(t.slice(ini, i + 1)); ini = i + 2; }
    out.push(t.slice(ini)); return out.map((x) => x.trim()).filter(Boolean);
  }
  function deFrase(t, sec) {
    if (t.length < 35 || t.length > 330 || /[=×÷√∑]|→.*→/.test(t)) return [];
    const res = [];
    for (const R of REGLAS) {
      R.re.lastIndex = 0; let m;
      while ((m = R.re.exec(t))) {
        const r = m[R.g]; const pos = m.index + m[0].indexOf(r, (m[1] || '').length);
        if (/^(un|una)$/i.test(r) && !/^ (mes|año|día) /.test(t.slice(pos + r.length, pos + r.length + 5) + ' ')) continue;
        if (res.some((x) => pos < x.pos + x.r.length && x.pos < pos + r.length)) continue;
        // si el dato se repite en la frase, se vería la solución: se descarta
        const re = new RegExp(`(^|[^\\dA-Za-zÀ-ÿ])${r.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?![\\dA-Za-zÀ-ÿ])`, 'gi');
        if ((t.match(re) || []).length > 1) continue;
        res.push({ tipo: R.t, p: R.p, r, pos, antes: t.slice(0, pos), despues: t.slice(pos + r.length), sec });
      }
    }
    return res.sort((a, b) => b.p - a.p).slice(0, 2);
  }
  // Devuelve los huecos de un tema: { id, tipo, etiqueta, antes, r, despues, sec }
  function huecos(k, x) {
    if (!x) return [];
    const out = []; const vistos = new Set();
    const mete = (h) => { const id = `H:${k}:${hash(h.antes + '␣' + h.r + '␣' + h.despues)}`; const eq = sinTildes(h.antes + h.despues); if (vistos.has(id) || vistos.has(eq)) return; vistos.add(id); vistos.add(eq); out.push({ id, tipo: h.tipo, etiqueta: TIPOS[h.tipo], antes: h.antes, r: h.r, despues: h.despues, sec: h.sec ?? null, ...(h.alt ? { alt: h.alt } : {}) }); };
    const texto = (t, sec) => frases(String(t)).forEach((f) => deFrase(f, sec).forEach(mete));
    // «¿Qué término es?»: se da la explicación y se escribe el término. Admite el nombre o su sigla: «RDM (MAR)».
    const termino = (c, exp, sec, pre) => {
      c = c.trim(); exp = exp.trim(); if (!/^[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9+#.\-/() ]{1,29}$/.test(c) || c.split(' ').length > 4 || exp.length < 18 || /^\d+$/.test(c)) return;
      const alt = c.split(/[()/]| o /).map((v) => v.trim()).filter((v) => v.length >= 2);
      const n = sinTildes(exp); if (alt.some((v) => n.includes(sinTildes(v))) || sinTildes(c).split(/[^a-z0-9]+/).some((w) => w.length >= 5 && n.includes(w.slice(0, 6)))) return;
      mete({ tipo: 'termino', antes: `${pre}${exp.length > 260 ? exp.slice(0, 250).replace(/\s+\S*$/, '') + '…' : exp} → `, r: c, despues: '', sec, alt });
    };
    (x.clave || []).forEach((t) => texto(t, null));
    (x.trampas || []).forEach((t) => texto(t, null));
    (x.secciones || []).forEach((s, i) => {
      if (OMITIR.test(s.h)) return;
      [].concat(s.p || []).forEach((t) => texto(t, i)); (s.lista || []).forEach((t) => texto(t, i));
      const tit = s.h.replace(/^\d+\.\s*/, '');
      if (s.tabla) {
        const tb = filas(s.tabla); const iS = tb.cols.findIndex((c) => /servicio|protocolo/i.test(c));
        tb.cols.forEach((c, j) => {
          const tipo = /^puerto/i.test(c) ? 'puerto' : /^(plazo|duraci)/i.test(c) ? 'plazo' : /^art[íi]culo|^art\./i.test(c) ? 'articulo' : null;
          const jt = j || iS < 1 ? 0 : iS; if (!tipo || jt === j) return;
          tb.rows.forEach((f) => { const m = /^(\d[\d.]*)( [A-Za-zÀ-ÿ/]{2,12})?$/.exec(String(f[j] ?? '').trim()); if (m && m[1].length <= 6) mete({ tipo, antes: `${tit}. ${f[jt]} → ${c.toLowerCase()} `, r: m[1], despues: m[2] || '', sec: i }); });
        });
        // término de la primera columna a partir de su explicación
        if (tb.cols.length >= 2 && !/paso|n\.º|núm|fase|prueba|año|fecha|hito|caso|decimal|puerto|art[íi]c|^a$|criterio|aspecto|característica|elemento de comparación/i.test(tb.cols[0])) tb.rows.forEach((f) => termino(String(f[0]), f.slice(1).map((c, j) => `${tb.cols.length > 2 ? tb.cols[j + 1] + ': ' : ''}${c}`).join(' · '), i, `${tit}. `));
      }
      (s.lista || []).forEach((t) => { const m = /^([^:]{2,30}):\s+([\s\S]+)$/.exec(t); if (m && /[A-Z]{2}/.test(m[1]) && /^[A-Za-z0-9][\w.\-/]*( \([^)]+\))?$/.test(m[1]) && !/^APIs?$/.test(m[1])) termino(m[1], m[2], i, ''); });
    });
    (x.flashcards || []).forEach((c) => { const b = String(c.b).replace(/\.$/, ''); if (b.length <= 26 && b.split(' ').length <= 3 && !/[,;:]/.test(b) && !/^(sí|no)\b/i.test(b)) termino(b, String(c.f), null, ''); });
    return out;
  }


  /* ---------- Conceptos: «Concepto: explicación» */
  function concepto(t) {
    const s = String(t); const m = /^([^:]{2,70}?):\s+([\s\S]+)$/.exec(s);
    if (m && !/;\s|[.?!]\s+[A-ZÁÉÍÓÚÑ¿«][a-záéíóúñ]/.test(m[1])) return { c: m[1].trim(), x: m[2].trim() };
    if (s.length <= 74) return { c: s, x: '' };
    const corte = s.slice(0, 66).replace(/\s+\S*$/, ''); return { c: corte.replace(/[,;:.(]+$/, '') + '…', x: s };
  }
  /* ---------- Recuerdo libre: puntos que hay que recordar de un apartado */
  function puntos(s) {
    const out = [];
    [].concat(s.p || []).forEach((t) => frases(String(t)).forEach((f) => out.push(f)));
    if (s.tabla) { const tb = filas(s.tabla); tb.rows.forEach((r) => out.push(`${r[0]}: ${r.slice(1).map((c, j) => (tb.cols.length > 2 ? tb.cols[j + 1] + ', ' : '') + c).join(' · ')}`)); }
    (s.lista || []).forEach((t) => out.push(String(t)));
    return out;
  }
  const VACIAS = new Set('para como entre sobre segun desde hasta cuando donde tiene tienen puede pueden cada todos todas otro otra otros otras esta este estos estas solo tambien porque ellos ellas mismo misma sirve permite debe deben hace'.split(' '));
  const palabras = (t) => [...new Set(sinTildes(t).replace(/[^a-z0-9ñ]+/g, ' ').split(' ').filter((w) => (w.length >= 4 || /\d/.test(w)) && !VACIAS.has(w)))];
  // Sugerencia de qué puntos ha mencionado: comparte raíz con al menos un tercio de sus palabras clave (mínimo 2). El usuario decide.
  function mencionado(texto, punto) {
    const mio = palabras(texto).map((w) => (/\d/.test(w) ? w : w.slice(0, 6))); const set = new Set(mio);
    const suyo = palabras(punto); if (!suyo.length) return false;
    const n = suyo.filter((w) => set.has(/\d/.test(w) ? w : w.slice(0, 6))).length;
    return n >= Math.min(2, suyo.length) && n / suyo.length >= 1 / 3;
  }

  /* ---------- Mapa mental: { t, x, h:[…] } a partir de las secciones */
  function mapa(x) {
    if (!x) return null;
    const hoja = (t) => { const c = concepto(t); return { t: c.c, x: c.x, h: [] }; };
    const ramas = [];
    if (x.clave && x.clave.length) ramas.push({ t: 'Ideas clave', x: '', id: 'clave', h: x.clave.map(hoja) });
    (x.secciones || []).forEach((s, i) => {
      const h = [];
      if (s.tabla) { const tb = filas(s.tabla); tb.rows.forEach((r) => h.push({ t: String(r[0]), x: '', h: r.slice(1).map((c, j) => ({ t: tb.cols[j + 1], x: String(c), h: [] })).filter((n) => n.x && n.x !== '—') })); }
      (s.lista || []).forEach((t) => h.push(hoja(t)));
      if (!h.length) [].concat(s.p || []).forEach((t) => h.push(hoja(t)));
      if (h.length) ramas.push({ t: s.h.replace(/^\d+\.\s*/, ''), x: '', id: String(i), h });
    });
    if (x.trampas && x.trampas.length) ramas.push({ t: 'Trampas del tribunal', x: '', id: 'trampas', h: x.trampas.map(hoja) });
    return ramas;
  }

  const API = { hash, normaliza, corrige, huecos, frases, concepto, puntos, mencionado, mapa, TIPOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.TAI_ESTUDIO = API;
})();
