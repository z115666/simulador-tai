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
| 31-12 | III-8, I-6, I-7 | III-8 hecho el 24-12; I-6 e I-7, hechos el 25-12 en segunda lectura (sello «parcial») |
| 1-1 | I-2, I-3, I-8 | I-2 hecho el 25-12 en segunda lectura; I-3 e I-8, pendientes |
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

### Segunda lectura del 25-12-2026 (I.2, I.3, I.6 e I.7)
Prioridad para corregir a mano: en I.2, el voto al Senado en Ceuta y Melilla y el art. 74.2; en I.6, la factura electrónica, VERI*FACTU y la Ley 56/2007; en I.7, las infracciones muy graves y graves, el art. 4 del Reglamento de IA, la AESIA y el delegado de protección de datos.
- I.2. Decía: «(2 en las islas de 3, 1 en las de 1 y 1 en Ceuta y Melilla)» Dice: «(2 en Gran Canaria, Mallorca, Tenerife, Ceuta y Melilla, y 1 en las demás islas; art. 166 LOREG)»
- I.2. Decía: «Algunas decisiones se adoptan por mayoría de cada Cámara en procedimiento iniciado en el Congreso (por ejemplo, autorizar tratados del art. 94.1 o distribuir el Fondo de Compensación Interterritorial).» Dice: «Tres decisiones se adoptan por mayoría de cada Cámara (art. 74.2): autorizar los tratados del art. 94.1, que empieza en el CONGRESO, y autorizar los acuerdos de cooperación entre comunidades autónomas (art. 145.2) y distribuir el Fondo de Compensación Interterritorial (art. 158.2), que empiezan en el SENADO.»
- I.2. Decía: «Las nuevas Cámaras de la XVI legislatura se constituyen el 23 de diciembre de 2026, dentro del plazo de 25 días del art. 68.6.» Dice: «Las nuevas Cámaras de la XVI legislatura se constituyeron el 23 de diciembre de 2026, dentro del plazo de 25 días del art. 68.6: Cayetana Álvarez de Toledo preside el Congreso y Pedro Rollán, el Senado.»
- I.2. Decía: «(salvo si el mandato anterior fue inferior a 3 años)» Dice: «(salvo si ocuparon el cargo por un plazo no superior a 3 años, art. 16.4 LOTC)»
- I.2. Decía: «voto ponderado según el número de miembros de cada grupo; fija el orden del día con la Mesa» Dice: «voto ponderado según el número de miembros de cada grupo. El orden del día del Pleno lo fija el Presidente de acuerdo con la Junta (art. 67 del Reglamento)»
- I.2, tabla de órganos, Junta de Portavoces del Senado. Decía: «Ídem». Dice: «Portavoces de los grupos con el Presidente. El orden del día del Pleno lo fija el Presidente de acuerdo con la Mesa y OÍDA la Junta (art. 71 del Reglamento)».
- I.2. Decía: «Plazo: 3 meses desde la publicación (9 meses si hay negociación en la Comisión Bilateral, art. 33.2 LOTC)» Dice: «Plazo: 3 meses desde la publicación (9 meses, solo para el Presidente del Gobierno y los ejecutivos autonómicos, si hay negociación en la Comisión Bilateral, art. 33.2 LOTC)»
- I.2. Decía: «violación de la reserva o condena por delito doloso.» Dice: «violación de la reserva, o responsabilidad civil por dolo o condena por delito doloso o por culpa grave.»
- I.2. Decía: «barrera del 3 % de los votos válidos en cada circunscripción.» Dice: «barrera del 3 % de los votos válidos en cada circunscripción. En Ceuta y en Melilla, que eligen un solo diputado, gana el candidato más votado (art. 163.2 LOREG).»
- I.2. Decía: «constitución de las Cámaras de la XVI legislatura el 23 de diciembre, renovación» Dice: «Cámaras de la XVI legislatura constituidas el 23 de diciembre, renovación»
- I.3. Decía: «Las nuevas Cámaras se constituyen el 23 de diciembre de 2026; después vendrán» Dice: «Las nuevas Cámaras se constituyeron el 23 de diciembre de 2026; después vienen»
- I.6. Decía: «Responsabilidad de los intermediarios: los operadores de redes, de copia temporal (caching), de alojamiento y de enlaces o buscadores no responden si no tienen conocimiento efectivo de la ilicitud o actúan con diligencia para retirar los contenidos.» Dice: «Responsabilidad de los intermediarios: los operadores de redes y proveedores de acceso no responden de lo que transmiten, salvo que originen la transmisión, modifiquen los datos o los seleccionen (art. 14). Los de alojamiento y los de enlaces o buscadores no responden si no tienen conocimiento efectivo de la ilicitud o, si lo tienen, actúan con diligencia para retirar el contenido o el enlace (arts. 16 y 17).»
- I.6. Decía: «en los 24 meses siguientes a la adopción de los actos de ejecución (adoptados a finales de 2024), es decir, a finales de 2026. Las grandes plataformas y los servicios públicos que exijan autenticación fuerte deberán aceptarla. En España, MiDNI y la infraestructura de Cl@ve forman parte de esa evolución.» Dice: «en los 24 meses siguientes a la entrada en vigor de los actos de ejecución (24-12-2024). El plazo terminó el 24-12-2026 y la «Cartera Digital» española seguía en fase beta, sin fecha de lanzamiento; MiDNI y miDGT son aplicaciones nacionales y no forman parte de ella. Los servicios privados obligados a autenticar con seguridad reforzada (banca, energía, telecomunicaciones…) deberán aceptarla desde diciembre de 2027, salvo microempresas y pequeñas empresas.»
- I.6. Decía: «Chip: datos de filiación, fotografía, imagen de la firma manuscrita, impresiones dactilares y los certificados electrónicos de autenticación y de firma» Dice: «Chip: datos de filiación, fotografía, imagen de la firma manuscrita, dos impresiones dactilares (no se incluyen las de los menores de 6 años) y los certificados electrónicos de autenticación y de firma»
- I.6, texto nuevo: «Validez de los CERTIFICADOS del DNI: 2 años (art. 11.3 del RD 255/2025), aunque la tarjeta dure 5 o 10. No la confundas con el máximo legal de 5 años de cualquier certificado cualificado (art. 4 de la Ley 6/2020). El tribunal ha dado por buenas las dos ideas: «24 meses» para el DNIe 3.0 (convocatoria de 2019) y «no podrá ser superior a cinco años» según la ley (2024). Lee qué norma cita el enunciado.»
- I.6, texto nuevo: «Renovación y duplicado: la renovación se puede tramitar en los últimos 180 días de vigencia (art. 8). El duplicado conserva la validez del documento que sustituye, salvo que a este le queden 90 días o menos: entonces se expide como una renovación (art. 9).»
- I.6. Decía: «La Junta Electoral Central lo autorizó para identificarse ante la Mesa en las elecciones generales del 29-11-2026.» Dice: «La Junta Electoral Central lo autorizó para identificarse ante la Mesa en las elecciones generales del 29-11-2026, mostrando el código QR temporal.»
- I.6. Decía: «España Digital 2026: actualización (2022) de la agenda España Digital 2025 (2020), alineada con el Plan de Recuperación, Transformación y Resiliencia. Se articula en ejes de transformación digital (infraestructuras y conectividad, ciberseguridad, competencias digitales, transformación de la Administración y de las empresas, economía del dato e inteligencia artificial y derechos digitales).» Dice: «España Digital 2026: actualización (julio de 2022) de la agenda España Digital 2025 (julio de 2020), alineada con el Plan de Recuperación, Transformación y Resiliencia. Actúa en tres dimensiones (infraestructuras y tecnología, economía y personas). Mantiene los 10 ejes de 2020: conectividad digital; tecnología 5G; ciberseguridad; economía del dato e inteligencia artificial; transformación digital del sector público; de la empresa y emprendimiento digital; España, hub audiovisual; transformación digital sectorial y sostenible; competencias digitales, y derechos digitales. Añade 2 ejes transversales: PERTE y RETECH (redes territoriales de especialización tecnológica).»
- I.6. Decía: «La Agenda España Digital 2025 se articulaba en 10 ejes.» Dice: «La Agenda España Digital 2025 se articulaba en 10 ejes. Estrategia de Tecnologías Cuánticas de España 2025-2030: siete prioridades, entre ellas demostrar el impacto de la sensórica y la metrología cuánticas (preguntado en 2025).»
- I.6. Decía: «La obligación se aplica 12 meses (empresas que facturan más de 8 millones de euros) o 24 meses (las demás) después de la orden ministerial que regule la solución pública.» Dice: «La Orden HAC/1028/2026, de 2 de octubre (BOE de 5-10-2026), regula la solución pública y entró en vigor el 6-10-2026. Desde esa fecha se cuentan los plazos: 12 meses para quien factura más de 8 millones de euros al año (6-10-2027) y 24 meses para los demás (6-10-2028).»
- I.6. Decía: «cuya obligatoriedad se aplazó por el RDL 15/2025 al 1-1-2027 para las sociedades y al 1-7-2027 para el resto.» Dice: «cuya obligatoriedad se ha aplazado al 6-10-2028 para todos los obligados por el RDL 43/2026, de 24 de noviembre, convalidado el 22-12-2026. Antes, el RDL 15/2025 la había fijado en el 1-1-2027 (sociedades) y el 1-7-2027 (resto).»
- I.6. Decía: «los formatos estructurados de las facturas electrónicas deben permitir su visualización y emisión en distintos formatos y ser accesibles para las personas con discapacidad.» Dice: «los formatos estructurados de las facturas electrónicas permitirán su visualización y emisión en las distintas LENGUAS OFICIALES existentes, para garantizar los derechos de los usuarios (art. 1.3). La opción que añade «y en inglés» es falsa.»
- I.6. Decía: «Factura B2B: el RD 238/2026 ya está aprobado, pero la obligación empieza 12 o 24 meses después de la orden ministerial de la solución pública.» Dice: «Factura B2B (RD 238/2026): obligatoria desde el 6-10-2027 (más de 8 millones de euros) y desde el 6-10-2028 (resto). VERI*FACTU es otra obligación: 6-10-2028 para todos.»
- I.6, texto nuevo: «Los certificados del DNI duran 2 años; la tarjeta, 2, 5, 10 o más de 10 según la edad.»
- I.6. Decía: «al calendario de la Cartera Europea de Identidad Digital y al RD 238/2026 de factura electrónica B2B.» Dice: «al calendario de la Cartera Europea de Identidad Digital y a las fechas de la factura electrónica B2B (RD 238/2026 y Orden HAC/1028/2026).»
- I.7. Decía: «(obligaciones de responsable y encargado), y hasta 20 millones» Dice: «(obligaciones de responsable y encargado, arts. 8, 11, 25 a 39, 42 y 43), y hasta 20 millones»
- I.7. Decía: «obligatorio en autoridades y organismos públicos, en entidades» Dice: «obligatorio en autoridades y organismos públicos (excepto los tribunales cuando ejercen su función judicial), en entidades»
- I.7. Decía: «El DPD es obligatorio en TODAS las autoridades y organismos públicos.» Dice: «El DPD es obligatorio en TODAS las autoridades y organismos públicos; la única excepción son los tribunales en ejercicio de su función judicial (art. 37.1.a RGPD).»
- I.7. Decía: «incumplir los requisitos del consentimiento o usar los datos para una finalidad incompatible.» Dice: «incumplir los requisitos del consentimiento, usar los datos para una finalidad incompatible, OMITIR el deber de informar, impedir u obstaculizar los derechos de los arts. 15 a 22 o no atenderlos reiteradamente, o incumplir el deber de bloqueo.»
- I.7. Decía: «tratar datos de un menor sin recabar el consentimiento debido, no acreditar esfuerzos razonables para verificarlo u obstaculizar reiteradamente los derechos.» Dice: «tratar datos de un menor sin recabar el consentimiento debido, no acreditar esfuerzos razonables para verificarlo, no adoptar medidas de seguridad adecuadas, no notificar una brecha a la autoridad, no llevar el registro de actividades o no designar un DPD obligatorio.»
- I.7. Decía: «incumplimientos de carácter meramente formal, como no facilitar toda la información exigida.» Dice: «incumplimientos de carácter meramente formal, como no facilitar TODA la información exigida, no atender una solicitud de derechos aislada o notificar una brecha tarde o de forma incompleta.»
- I.7. Decía: «Supresión en 1 mes como máximo. La vía pública» Dice: «Supresión en 1 mes como máximo, sin bloqueo posterior. Si las imágenes prueban un acto contra personas o bienes, se entregan a la autoridad en 72 horas. La vía pública»
- I.7. Decía: «Alfabetización en IA (art. 4): proveedores y responsables del despliegue deben garantizar un nivel suficiente de conocimientos de su personal (aplicable desde el 2-2-2025).» Dice: «Alfabetización en IA (art. 4, aplicable desde el 2-2-2025): el texto original obligaba a garantizar un nivel suficiente de conocimientos del personal. Desde el Ómnibus, proveedores y responsables del despliegue deben adoptar MEDIDAS para apoyar la alfabetización, sin garantizar un nivel concreto.»
- I.7. Decía: «incluidas las obligaciones de transparencia del art. 50, 2-8-2026; sistemas» Dice: «incluidas las obligaciones de transparencia del art. 50, 2-8-2026 (los sistemas generativos comercializados antes de esa fecha tuvieron hasta el 2-12-2026 para marcar el contenido sintético, art. 111.4); sistemas»
- I.7. Decía: «hasta 7,5 millones o el 1 % por información incorrecta.» Dice: «hasta 7,5 millones o el 1 % por información incorrecta. Se aplica la cuantía MAYOR; en las pymes y empresas emergentes, la MENOR (art. 99.6).»
- I.7. Decía: «En España, la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA), con sede en A Coruña, es la autoridad de vigilancia del mercado; existe un entorno controlado de pruebas (sandbox) regulado por el RD 817/2023.» Dice: «En España, la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA), con sede en A Coruña y Estatuto aprobado por el RD 729/2023, es la agencia estatal creada para supervisar la IA. Su designación formal como autoridad de vigilancia del mercado del Reglamento figuraba en el proyecto de ley que caducó, así que sigue pendiente, igual que el régimen sancionador español. El RD 817/2023 reguló el primer entorno controlado de pruebas (sandbox) con una vigencia máxima de 36 meses, terminada el 10-11-2026; el Reglamento obliga a tener al menos uno nacional en funcionamiento el 2-8-2027.»
- I.7. Decía: «aprobado por el Consejo el 29-6-2026 y publicado en el DOUE en julio de 2026)» Dice: «firmado el 8-7-2026 y publicado en el DOUE el 24-7-2026)»
- I.7. Decía: «Mientras tanto, el RIA se aplica directamente y la AESIA ejerce sus funciones.» Dice: «Mientras tanto, el RIA se aplica directamente.»
- I.7, texto nuevo: «Ómnibus digital sobre el RGPD: es otra propuesta distinta (Comisión, 19-11-2025) y a diciembre de 2026 NO está aprobada. Propone, entre otros cambios, notificar las brechas en 96 horas; hoy el plazo sigue siendo de 72.»
- I.2, texto nuevo: dos trampas (voto al Senado en Ceuta y Melilla; dónde empiezan los procedimientos del art. 74.2) y el apartado 13, «Casos resueltos: escaños, mayorías y plazos».
- I.6, texto nuevo: tres tarjetas (certificados del DNI, fechas de la factura electrónica y ejes de España Digital 2026).
- I.7, texto nuevo: una trampa sobre qué infracciones de información y de derechos son muy graves y cuáles leves.

## Sin fuente o pendiente de decidir
- RDL 42/2026 (permisos de duelo y nacimiento, I-4): convalidado por la Diputación Permanente del Congreso el 22-12-2026 (Demócrata, 22-12-2026). Falta ver el acuerdo publicado en el BOE (el del RDL 43/2026, del mismo día, salió en el BOE de 24-12-2026, según Iustel).
- Resuelto el 25-12: I-7 ya no dice que la AESIA «es la autoridad de vigilancia del mercado». No se ha encontrado ninguna norma que la designe y el proyecto de ley que lo hacía caducó. Volver a mirarlo en el repaso final.
- I-7: vigencia del RD 817/2023 (máximo de 36 meses, hasta el 10-11-2026), vista en Noticias Jurídicas; falta verla en el BOE. También la clasificación de riesgos y las obligaciones de los modelos de uso general, por cotejar con el Reglamento (UE) 2024/1689.
- I-6: articulado de eIDAS y eIDAS 2 (EUR-Lex no respondió y el BOE no sirvió el PDF): lista de servicios de confianza, arts. 5 bis, 5 septies, 25, 26 y anexo III. El plazo de la cartera y la situación de la española salen de prensa (Xataka, 21-12-2026) y del texto del Consejo de la UE.
- I-6: formatos de firma del ETSI, características del chip del DNI y objetivos de la Década Digital, sin cotejar hoy con su fuente.
- I-2: vencimiento en diciembre de 2025 del mandato del tercio del TC que propone el Senado: la prensa confirma que sigue pendiente, pero no da la fecha.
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
- 25-12-2026: segunda lectura de I-6, I-7 e I-2 (más un dato en I-3). La primera pasada había dejado errores: voto al Senado en Ceuta y Melilla y Cámara de inicio del art. 74.2 (I-2); lenguas oficiales en la Ley 56/2007 y fechas de VERI*FACTU y de la factura B2B (I-6); obstaculización de derechos, art. 4 del Reglamento de IA, AESIA, sandbox y excepción de los tribunales en el DPD (I-7). I-6 e I-7 pasan de «ok» a «parcial» porque quedan textos europeos por cotejar. 19 preguntas nuevas (total: 961). 58 llamadas web. Siguiente: I-3, I-8 e I-9. Conviene repetir también la segunda lectura de I-1, I-4 e I-5 si queda margen el 3-1.
- Vigilar en enero: investidura (I-3), renovación del TC y del Defensor del Pueblo (I-2), lanzamiento de la Cartera Digital (I-6) y Ómnibus del RGPD (I-7).
