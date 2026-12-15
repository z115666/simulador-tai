# Brief: ampliación del temario TAI a nivel de academia

Para quien colabore (p. ej., Antigravity). Claude revisa cada tema antes de publicarlo (sprint del lunes 21-12-2026, 11:00).

## Objetivo
Cada tema debe equivaler a un tema comprado a una academia: completo según el epígrafe oficial, actualizado a la fecha y orientado a lo que pregunta el tribunal del INAP.

## Estado (16-12-2026)
- Ampliados (nivel manual): I.1, I.2, I.3, I.4, I.5, III.7, IV.1, IV.5, IV.7.
- Correctos pero mejorables: I.6, I.7, I.8, I.9 (subir al nivel de I.1).
- Pendientes, por orden de preguntas oficiales 2018-2025: **III.5 (67), III.3 (64), IV.2 (57), III.9 (51), IV.3 (51), III.1 (50), III.4 (46), IV.9 (41), III.2 (38)**, resto de III y IV, y todo el **Bloque II** (II.6 IA sale en los supuestos).
- La lista exacta de frecuencias está en la app (Temario → «X preguntas oficiales»).

## Dónde y cómo se escribe
- Un fichero por tema: `temario/fuentes/<B>-<T>.json` (ej. `III-5.json`). Modelo a copiar: `temario/fuentes/III-7.json` e `IV-7.json`.
- Campos: `b`, `t`, `tit` (epígrafe oficial del Anexo de la convocatoria), `normas` [{nombre, url}], `resumen`, `clave` [], `secciones` [{h, p (texto o lista), tabla {cols, rows}, lista []}], `trampas` [], `flashcards` [{f, b}].
- Integrar: `python3 scripts/integrar_tema.py III-5` (valida y guarda copia de la versión anterior en `versions/`), luego `python3 scripts/qa_validate.py`.
- **No tocar** `assets/`, `sw.js` ni los datos de exámenes: eso lo hace Claude al publicar.

## Estructura obligatoria de cada tema
1. **Índice = epígrafe oficial**: cubrir cada concepto que nombra el programa, sin dejar ninguno.
2. **Ideas clave** (6-10): lo imprescindible el día del examen, con cifras exactas.
3. **Desarrollo** en 10-15 apartados numerados, con **tablas comparativas** (mín. 4) para lo que se confunde.
4. **Novedades** del último año (normas, versiones, estándares) con fecha.
5. **«Cómo lo pregunta el tribunal»**: patrones de las preguntas oficiales de 2018-2025 del tema y del supuesto.
6. **Trampas** (12-20), del estilo «X es Y, no Z».
7. **Flashcards** (15), cortas.
8. **Normas**: enlaces oficiales (BOE en formato ELI `https://www.boe.es/eli/es/...`, EUR-Lex, W3C, RFC, NIST, CCN…). **Nunca inventar identificadores BOE-A**: si no se conoce, usar ELI o el buscador oficial.

Extensión orientativa: 3.500-7.500 palabras según el peso del tema.

## Fuentes y rigor (lo que más se revisará)
- Solo fuentes primarias: BOE consolidado (citar artículo), EUR-Lex, organismos oficiales (CCN-CERT, INCIBE, AEPD, PAe), especificaciones (W3C, WHATWG, IETF, ISO, ECMA) y documentación oficial de fabricantes.
- Todo dato que pueda cambiar (versiones, leyes, cargos, plazos) se **verifica en la fuente a la fecha** y se escribe con su fecha.
- Si algo está en tramitación, decirlo («anteproyecto», «pendiente de convalidación»).
- Coherencia con las plantillas oficiales: si la doctrina actual contradice una respuesta oficial antigua, explicarlo en «Cómo lo pregunta el tribunal».
- Español de España, terminología de la AGE, sin relleno.

## Datos ya verificados a diciembre de 2026 (para no contradecirlos)
Reforma del art. 69.3 CE (BOE 20-05-2026); Cortes disueltas por el RD 806/2026, elecciones el 29-11-2026, Cámaras constituidas el 23-12-2026, Gobierno en funciones; RDL 42/2026 (permisos, pendiente de convalidación); Ley 4/2026 (discapacidad/dependencia); RD 255/2025 (DNI); Reglamento (UE) 2026/1744 Ómnibus IA; NIS2 sin transponer; OWASP Top 10:2025; Ubuntu 26.04 LTS; Windows 10 sin soporte desde 14-10-2025. Notas de corte TAI LI 2026: 24 y 9,67.

## Preguntas propias (segunda fase)
40-60 por tema en `data/bank.js`, tipo INAP (4 opciones, una correcta, explicación con la norma o fuente). Sin copiar preguntas de academias.

## Qué revisa Claude antes de publicar
Exactitud de cada dato contra la fuente, cobertura del epígrafe, que no haya enlaces inventados, que las tablas tengan columnas coherentes, ortografía, legibilidad en móvil (360 px) y que el tema no contradiga las plantillas oficiales sin explicarlo. Después regenera las fuentes de NotebookLM y actualiza los cuadernos.
