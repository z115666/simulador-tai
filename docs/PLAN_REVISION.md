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
| 23-12 | II-6, III-4, IV-6 | leídos enteros, corregidos y contrastados en lo principal; sello «parcial». Lo que falta está en «Sin fuente» y se cierra en el repaso del 4 y 5-1: no hace falta volver a empezarlos |
| 24-12 | IV-5, IV-10, IV-2 | hechos el 23-12: leídos enteros, corregidos y ampliados; sello «parcial» (lo que falta, en «Sin fuente») |
| 25-12 | IV-3, IV-4, IV-1 | hechos el 23-12: leídos enteros, corregidos y ampliados; sello «parcial» (lo que falta, en el propio sello) |
| 26-12 | IV-8, IV-9 | hechos el 23-12: leídos enteros, corregidos y ampliados; sello «parcial» (lo que falta, en el propio sello) |
| 27-12 | II-1, II-2, II-3 | hechos: II-1 el 23-12; II-2 y II-3 el 24-12. Leídos enteros, corregidos y ampliados; sello «parcial» (lo que falta, en el propio sello) |
| 28-12 | II-4, II-5, III-1 | II-4 hecho el 24-12 (sello «parcial»); II-5 y III-1, hechos el 24-12 (sello «parcial») |
| 29-12 | III-2, III-3, III-5 | hechos el 24-12 (sello «parcial») |
| 30-12 | III-6, III-7, III-9 | hechos el 24-12 (sello «parcial») |
| 31-12 | III-8, I-6, I-7 | III-8 hecho el 24-12; I-6 e I-7, pendientes (segunda lectura) |
| 1-1 | I-2, I-3, I-8 | pendiente (segunda lectura) |
| 2-1 | I-9 | pendiente (segunda lectura) |
| 3-1 | Margen para retrasos | pendiente |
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
- I-7 (impreso) dice que la AESIA «es la autoridad de vigilancia del mercado». Un artículo jurídico de 17-11-2026 (Economist & Jurist) dice que la designación nacional sigue pendiente. Decidir al revisar I-7, con una fuente oficial; II-6 ya usa una redacción neutra.
- II-6: sin contrastar las fechas históricas (Turing, Dartmouth, Rosenblatt, Transformer), CRISP-DM, el cuadro de mando integral y la definición de Inmon.
- III-4: taxonomía de diagramas, «include» y «extend» y símbolos de visibilidad vistos en uml-diagrams.org, no en la norma UML 2.5.1 del OMG. Sin contrastar GRASP, SOLID y el catálogo GoF.
- IV-6: potencias y notas UN del CNAF para 5 y 6 GHz (el texto del BOE llega sin esas notas); los nombres Wi-Fi 1, 2 y 3 parecen no oficiales; sin contrastar códecs, órbitas y ventanas de la fibra multimodo.
- IV-5: descripciones de MARIA, ADA, ELENA, CLAUDIA y EMMA del CCN, y porcentajes de disponibilidad por nivel de CPD, vistos solo en fuentes secundarias.
- IV-10: alcances de fibra y formato de trama, sin cotejar con IEEE 802.3.
- IV-2: órdenes de Oracle y SQL Server, sin ejecutar.
- II-4: The Open Group conserva la ficha de macOS 26 Tahoe (UNIX 03, 29-8-2025), pero la prensa (OSnews, 20-10-2026) dice que macOS ya no está en la lista. Ni Apple ni The Open Group lo han explicado. Volver a mirarlo en el repaso final.
- II-4 e IV-1: prórroga de ESU de Windows 10 vista en BleepingComputer (25-6-2026), que cita a Microsoft; falta ver la página de Microsoft.
- II-3: comprobar en iso.org si ODF 1.3 (ISO/IEC 26300, edición 2) ya consta como publicada.
- IV-4: comprobar si Apple Business Manager ha cambiado de nombre en 2026.
- II-2: HDMI 2.0, DisplayPort 1.4, USB PD, FireWire, soportes ópticos, LTO-9 y G.114, sin cotejar con su fuente. II-3: normas ISO de imagen y de PDF/X, PDF/E y PDF/VT, y árboles 2-3-4 y B.

## Registro
- 22-12-2026: 353 datos de los Bloques II, III y IV contrastados. Corregidos: calendario de IA y art. 4 (II-6), copias del ENS (IV-2), nube en el ENS (IV-3), ITIL (IV-4), usuarios de Internet (IV-8) y guías CCN-STIC 641 y 644 (IV-10).
- 22-12-2026: I-1, I-4 e I-5 leídos enteros contra el BOE. I-1 e I-5, sin errores; I-4, cinco correcciones.
- 22-12-2026: IV-7 cerrado. Corregido un ejemplo que daba 10.30.20.0/22 por red no válida (sí lo es). 15 preguntas nuevas.
- 22-12-2026: III-4 leído entero, sin errores. Dos apartados nuevos (patrones en código y ejercicios de Java y UML) con el código ejecutado; 14 preguntas nuevas.
- 22-12-2026 (tarde): RDL 42/2026 convalidado; actualizado I-4. II-6 e IV-6 leídos enteros, sin errores, con ejercicios resueltos y 20 preguntas nuevas.
- 23-12-2026: II-6, III-4 e IV-6 contrastados en lo principal. Correcciones: «extend», composición y tipos de asociación (III-4); bandas ISM, Cat 7 y WPA3-Enterprise (IV-6); AESIA, evaluación de impacto y multas (II-6). 20 preguntas nuevas. Se superó el límite de 60 llamadas web (unas 66).
- Consejo para las próximas sesiones: el lector web solo abre direcciones que salen de una búsqueda previa. Buscar primero y abrir después; pedir a cada lector un número máximo de descargas.
- 23-12-2026 (mediodía): IV-5, IV-10 e IV-2. Error corregido en IV-5: la Orden PJC/522/2025 no aprueba una Estrategia Nacional de Ciberseguridad, solo su procedimiento; rige la de 2019. TIA-942 en su revisión C. Cuatro apartados nuevos y 21 preguntas. 
- 23-12-2026 (tarde): IV-3, IV-4 e IV-1. Corregidos: Windows 11 26H2, MDT retirado, umask, capas de Docker, SMTP AUTH, Ingress NGINX y Kandji (hoy Iru). Tres apartados nuevos y 18 preguntas. Siguiente: IV-8 e IV-9.
- Los datos que caducan (versiones de Windows, SMTP AUTH, NIS2) conviene repasarlos el 4 y 5-1.
- 23-12-2026 (noche): IV-8, IV-9 y II-1. Corregidos: RFC 9846 en lugar de 8446, año del DNS, duración de los certificados (IV-8) y la regla 2 del caso de la DMZ (IV-9). 18 preguntas. Siguiente: II-2 e II-3. Con el Bloque IV ya leído entero, queda contrastar lo anotado en cada sello.
- El 15-3-2027 la duración máxima de los certificados pasa a 100 días: actualizar IV-8 entonces.
- 24-12-2026: II-2, II-3 y II-4. Corregidos: LTO-10, NVMe y SDUC (II-2); peor caso de bucket sort y PDF/A-4 (II-3); tarjeta de macOS, umask, certificación UNIX de macOS y ESU de Windows 10 (II-4, también en IV-1). 19 preguntas nuevas y tres apartados de ejercicios. Unas 59 llamadas web. Sin cambios en el Bloque I. Siguiente: II-5, III-1 y III-2.
- 24-12-2026 (tarde): II-5, III-1 y III-2. Corregida la clave ajena de las relaciones 1:1 (III-1) y añadidas agregación y asociación. 20 preguntas. Siguiente: III-3 y III-5.
- 24-12-2026 (tarde, segunda tanda): III-3 y III-5. Corregidos los triggers de SQL Server (III-3) y los paquetes javax de Java SE y MicroProfile (III-5). 14 preguntas. Siguiente: III-6, III-7 y III-8.
- Vigilar la salida de Jakarta EE 12 (III-5).
- 24-12-2026 (tarde, tercera tanda): III-6 y III-7. Corregidos wsimport y OAuth (III-6) y el tamaño táctil (III-7). 14 preguntas. Siguiente: III-9 y III-8; después, segunda lectura del Bloque I.
- 24-12-2026 (tarde, cuarta tanda): III-8 y III-9. Bloque III completo. 14 preguntas. Siguiente: segunda lectura del Bloque I (I-2, I-3, I-6 a I-9).
- Comprobar en enero si EN 301 549 V4.1.1 ya está citada en el DOUE (III-8): las previsiones hablan del 16-12-2026 o del 22-1-2027.
