// Pruebas de la validación y combinación de copias: node scripts/pruebas/combina_progreso.js
const P = require('../../assets/progreso.js'), assert = require('assert');
const D = 86400000, T0 = Date.UTC(2026, 11, 24, 10), T = { temas: new Set(['I-1', 'I-2', 'IV-7']), tags: new Set(['nosabia', 'despiste']) };
const L = (d) => P.limpia(d, T); const copia = (x) => JSON.parse(JSON.stringify(x)); let n = 0; const t = (m, f) => { f(); n++; };
const base = { stats: { 'I-1': { n: 3, ok: 2, last: [1, 0, 1] } }, fallos: { a: 0, b: 0 }, srs: { a: { iv: 1, due: T0 + D }, b: { iv: 1, due: T0 + D }, c: { iv: 7, due: T0 + 7 * D } }, hist: [{ tipo: 'sim', tit: 'S', fecha: T0, nota: 50 }], act: { '2026-12-23': { q: 10 } }, streak: { days: 1, last: '2026-12-23' }, temario_check: { 'I-1': T0 }, notas: { 'I-1': 'hola' }, fc: {}, fc_custom: [{ id: 'k1', key: 'I-1', f: 'x', b: 'y' }], extra: [], recuerdo: {}, cfg: { goal: 40 }, plan: { tags: { a: 'nosabia' }, rev: {} } };
// Dos dispositivos que parten de la misma copia y avanzan por separado
const pc = copia(base), mo = copia(base);
pc.stats['I-1'] = { last: [1, 0, 1, 1], ts: [0, 0, 0, T0 + 5] }; mo.stats['I-1'] = { last: [1, 0, 1, 0, 1], ts: [0, 0, 0, T0 + 3, T0 + 9] };
pc.act = { '2026-12-23': { q: 10 }, '2026-12-24': { q: 1, _: { daaaa: { q: 1 } } } }; mo.act = { '2026-12-23': { q: 10 }, '2026-12-24': { q: 2, _: { dbbbb: { q: 2 } } } };
pc.streak = mo.streak = { days: 2, last: '2026-12-24' };
delete pc.fallos.a; pc.srs.a = { iv: 3, due: T0 + 2 * D + 3 * D }; // el PC corrigió «a» dos días después
mo.fallos.c = 0; mo.srs.c = { iv: 1, due: T0 + 3 * D + D }; // el móvil falló «c» más tarde
pc.notas['I-1'] = 'hola PC'; mo.notas['I-1'] = 'nota del móvil'; mo.hist.push({ tipo: 'sim', tit: 'S2', fecha: T0 + D, nota: 60 });
const A = L(pc), B = L(mo), R = P.fusiona(A, B);
t('respuestas sin perder ni repetir', () => assert.deepStrictEqual(R.stats['I-1'].last, [1, 0, 1, 0, 1, 1]));
t('actividad del mismo día se suma', () => assert.strictEqual(R.act['2026-12-24'].q, 3));
t('actividad común no se duplica', () => assert.strictEqual(R.act['2026-12-23'].q, 10));
t('racha', () => assert.deepStrictEqual(R.streak, { days: 2, last: '2026-12-24' }));
t('fallo corregido después deja de serlo', () => { assert(!('a' in R.fallos)); assert.strictEqual(R.srs.a.iv, 3); });
t('fallo pendiente en ambos sigue', () => assert.strictEqual(R.fallos.b, 0));
t('fallo más reciente manda', () => { assert.strictEqual(R.fallos.c, 0); assert.strictEqual(R.srs.c.iv, 1); });
t('historial sin repetir', () => assert.strictEqual(R.hist.length, 2));
t('tarjetas propias sin repetir', () => assert.strictEqual(R.fcCustom.length, 1));
t('apuntes distintos se conservan los dos', () => assert(R.notas['I-1'].includes('hola PC') && R.notas['I-1'].includes('nota del móvil')));
t('combinar dos veces no cambia nada', () => assert.deepStrictEqual(P.fusiona(copia(R), B), R));
t('combinar consigo mismo no cambia nada', () => assert.deepStrictEqual(P.fusiona(A, copia(A)), A));
const sinNotas = (x) => { x = copia(x); delete x.notas; delete x.cfg; return JSON.stringify(x, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([p], [q]) => (p < q ? -1 : 1))) : v)); };
t('da igual el orden', () => assert.strictEqual(sinNotas(P.fusiona(B, A)), sinNotas(R)));
t('ida y vuelta converge', () => { const m2 = P.fusiona(B, R); assert.strictEqual(sinNotas(m2), sinNotas(R)); assert.strictEqual(m2.notas['I-1'].split('hola PC').length, 2); });
t('ajustes: manda este dispositivo', () => assert.strictEqual(P.fusiona(L({ ...base, cfg: { goal: 10 } }), B).cfg.goal, 10));
// Copias manipuladas
const X = '<img src=x onerror=alert(1)>';
const m = L(JSON.parse(`{"__proto__":{"z":1},"stats":{"I-1":{"n":"${X}","ok":"${X}","last":[1,"${X}"]},"${X}":{"last":[1]},"__proto__":{"last":[1]}},"act":{"2026-12-24":{"q":"${X}","_":{"${X}":{"q":1}}},"${X}":{"q":1}},"streak":{"days":"${X}","last":"${X}"},"cfg":{"goal":"${X}","target":"${X}","fs":1e99,"turno":"${X}"},"hist":[{"tipo":"sim","fecha":1,"nota":"${X}"},null,5],"plan":{"hour":"${X}","perDay":"${X}","tags":{"a":"${X}"},"diag":{"blq":{"I":"${X}"}}},"extra":[{"id":"${X}","preguntas":[]}],"recuerdo":{"I-1|a":{"pc":"${X}","f":5}},"srs":5,"fc":[1],"notas":{"I-1":7}}`));
t('copia manipulada: sin texto donde va un número', () => assert(!JSON.stringify({ ...m, notas: 0 }).includes('<img')));
t('copia manipulada: sin contaminar prototipos', () => assert.strictEqual({}.z, undefined));
t('copia vacía', () => assert.strictEqual(P.resumen(L({})).temas, 0));
t('combinar con vacía no borra', () => assert.deepStrictEqual(P.fusiona(A, L({})).stats, A.stats));
console.log(`${n} pruebas de combinación correctas`);
