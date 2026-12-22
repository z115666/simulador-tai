# Plan de revisión del temario (22-12-2026 a 5-1-2027)

Objetivo: los 34 temas leídos enteros y contrastados con fuentes primarias antes del **5-1-2027**, para estudiar sobre un texto cerrado. Tres temas por día.

## Qué significa «revisado»
1. Se ha leído el tema completo (`python3 scripts/ver_tema.py <tema>`): secciones, tablas, trampas y tarjetas.
2. Cada fecha, plazo, cifra, puerto, versión, artículo y definición se ha contrastado con una fuente primaria: BOE (`verificacion/boe`), DOUE, RFC, W3C, NIST, Métrica v3, CCN o documentación del fabricante. Lo que cambia con el tiempo se busca en la web aunque parezca seguro.
3. Lo dudoso se corrige; lo que no se puede comprobar se retira o se anota abajo en «Sin fuente».
4. El tema responde a todas sus preguntas oficiales (`examenes_json/catalogo_oficiales.json`).
5. Tiene al menos 5 preguntas propias nuevas de aplicación o cálculo por pasada (`scripts/anadir_preguntas.py`), con la respuesta comprobada.
6. Pasa `scripts/qa_validate.py` y `scripts/qa_render.py`.
7. El sello de `data/verificacion.js` dice con exactitud qué se comprobó: `"n":"ok"` solo si se cumplen los puntos 1 a 4; si no, `"n":"parcial"`.

## Calendario
| Día | Temas | Estado |
|---|---|---|
| 22-12 | I-1, I-4, I-5 | leídos enteros y contrastados con el BOE; RDL 42/2026 convalidado el 22-12 |
| 24-12 | II-6, III-4, IV-6 | II-6 e IV-6, leídos enteros y ampliados el 22-12 (falta contrastar los datos que indica su sello); III-4 leído y ampliado el 22-12: solo falta contrastar los apartados de UML con la norma del OMG |
| 25-12 | IV-5, IV-10, IV-2 | pendiente |
| 26-12 | IV-3, IV-4, IV-1 | pendiente |
| 27-12 | IV-8, IV-9 | pendiente (IV-7, hecho el 22-12; IV-9 leído entero el 22-12 sin errores: falta contrastar las herramientas del CCN) |
| 28-12 | II-1, II-2, II-3 | pendiente |
| 29-12 | II-4, II-5, III-1 | pendiente |
| 30-12 | III-2, III-3, III-5 | pendiente |
| 31-12 | III-6, III-7, III-9 | pendiente |
| 1-1 | III-8, I-6, I-7 | pendiente (segunda lectura; III-8 tuvo un error con el sello puesto) |
| 2-1 | I-2, I-3, I-8 | pendiente (segunda lectura) |
| 3-1 | I-9 y lo que quede | pendiente |
| 4-1 y 5-1 | Repaso final: coherencia entre temas, «Sin fuente» e informe | pendiente |

Si un día falla, el siguiente empieza por el primer tema pendiente. Los temas del Bloque I ya están impresos: todo cambio se anota en «Correcciones del Bloque I impreso».

## Correcciones del Bloque I impreso (desde el 22-12-2026)
- I.4, «Cómo lo pregunta el tribunal»: decía que la carrera horizontal se basa en el «conocimiento» según el art. 78. Correcto: el art. 78 regula la provisión de puestos (igualdad, mérito, capacidad y publicidad) y el «conocimiento» NO es uno de sus principios.
- I.4, CTBG (art. 36): decía «Secretaría de Estado de Función Pública». El texto literal es «Secretaría de Estado de Administraciones Públicas».
- I.4, cupo de discapacidad (art. 59): el 2 % para discapacidad intelectual se calcula sobre las plazas ofertadas, no sobre el 7 %.
- I.4, sanciones de buen gobierno (art. 30): se detallan leves, graves y muy graves.
- I.4: apartados renumerados del 1 al 12.
- I.4: el RDL 42/2026 ya no está «pendiente de convalidación»: convalidado el 22-12-2026.

## Sin fuente o pendiente de decidir
- RDL 42/2026 (permisos de duelo y nacimiento, I-4): convalidado por la Diputación Permanente del Congreso el 22-12-2026 (Demócrata, 22-12-2026). Falta ver el acuerdo publicado en el BOE.

## Registro
- 22-12-2026: 353 datos de los Bloques II, III y IV contrastados. Corregidos: calendario de IA y art. 4 (II-6), copias del ENS (IV-2), nube en el ENS (IV-3), ITIL (IV-4), usuarios de Internet (IV-8) y guías CCN-STIC 641 y 644 (IV-10).
- 22-12-2026: I-1, I-4 e I-5 leídos enteros contra el BOE. I-1 e I-5, sin errores; I-4, cinco correcciones.
- 22-12-2026: IV-7 cerrado. Corregido un ejemplo que daba 10.30.20.0/22 por red no válida (sí lo es). 15 preguntas nuevas.
- 22-12-2026: III-4 leído entero, sin errores. Dos apartados nuevos (patrones en código y ejercicios de Java y UML) con el código ejecutado; 14 preguntas nuevas.
- 22-12-2026 (tarde): RDL 42/2026 convalidado; actualizado I-4. II-6 e IV-6 leídos enteros, sin errores, con ejercicios resueltos y 20 preguntas nuevas.
