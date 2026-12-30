# Registro de cambios

## 2026-12-31
- **Contraste de lo añadido el día 30**: Oracle (tabla mutante, WITH ADMIN OPTION), MySQL 8 (ejecutado), W3C (niveles de los criterios 1.2 y 3.3.8), CISA y Microsoft (krbtgt, Kerberoasting), CMMI Institute, ISO, patrones de Microsoft, BPMN y dominios .es. Sin errores; afinados cinco datos (BSSID, Kerberoasting, dominios de tercer nivel, nivel 0 de CMMI y tabla mutante).
- **Impresión revisada en los 34 temas** (scripts/qa_impresion.py): PDF completo de cada tema con tres maquetas, sin texto fuera del margen ni contenido perdido. Corregido un título que quedaba separado de su número (IV.3) y las tablas que dejaban una fila suelta en la última hoja.
- Examen a ciegas de las 30 preguntas nuevas: 30 de 30. Dos enunciados afinados.

## 2026-12-30
- **Examen a ciegas de las preguntas propias**: tres revisores independientes han contestado las 1.292 (1.142 y los 6 supuestos) sin ver la solución. Coinciden en 1.291; en la otra, el BOE da la razón a la clave. Corregidos 21 enunciados u opciones imprecisos y actualizada la tecnología de los supuestos S3-1 (Spring Boot 4) y S3-2 (.NET 10).
- **Huecos del temario** en II.3, II.4, II.6, III.1, III.3, III.5, III.6, III.8, III.9, IV.5, IV.6, IV.8 y IV.9. Apartados nuevos: guiones de shell (II.4), subtotales, PL/SQL y permisos (III.3), patrones de arquitectura (III.6) y Git avanzado, calidad y despliegue (III.9). En IV.5: ataques a credenciales de dominio, TLP, SOAR y continuidad.
- **«Preguntado» a la vista**: los avisos de lo que ya ha caído en examen salen resaltados en los temas y subrayados en papel.
- 30 preguntas nuevas (total: 1172).
- **Sello de IV.6 cerrado: 34 de 34 temas revisados.** 5 GHz: qué tramos se permiten en vehículos (Decisión (UE) 2022/179). 6 GHz: la Decisión (UE) 2025/913 sustituyó en 2025 el anexo de la 2021/1067. Wi-Fi 7: los 46 Gbit/s suponen 16 flujos; con 8 son unos 23. Pérdida en espacio libre.
- **IV.10 corregido**: en GLBP, el AVG no recupera su papel si no se configura, pero los reenviadores (AVF) sí, a los 30 segundos. Decía que no en los dos casos.
- **IV.4 corregido**: dhcpd es de ISC DHCP, sin mantenimiento desde octubre de 2022 y fuera de RHEL 10; su sustituto es Kea.
- **IV.1**: Test-ComputerSecureChannel no existe en PowerShell 7; Windows Server 2028 tampoco incluye DirectAccess.
- **II.6**: la AESIA, con el mismo matiz que en I.7 (sin designación formal como autoridad de vigilancia del mercado). **I.3**: propuesta de candidato a la investidura del 29-12.
- Repaso de coherencia entre los 34 temas. 9 preguntas nuevas (total: 1142).

## 2026-12-29
- **Órdenes de administración para el supuesto de Sistemas**: seis tablas nuevas. IV.1, Linux y Windows Server; IV.2, discos, SAN, NFS, Samba y KVM; IV.3, Docker y Kubernetes; IV.4, hora, DHCP, DNS y dominio; IV.10, Cisco IOS.
- **IV.10**: redundancia de la puerta de enlace (HSRP, VRRP y GLBP) y listas de control de acceso, que no estaban en el temario.
- **Supuesto S4-1 rehecho**: 20 preguntas más difíciles, 5 de reserva (no tenía) y explicaciones completas. 27 preguntas nuevas (total: 1133).
- **Lista de supuestos**: primero los del bloque elegido, del más reciente al más antiguo, con los ya hechos, la mejor nota y el siguiente sin hacer. Aviso de los de promoción interna que repiten preguntas del ingreso libre. Nueva prueba: `scripts/qa_supuestos.py`.
- **Explicación oficial de 2018** (route add): aviso de que la orden dada por buena hoy produce un error. **S4-3**: el ciclo de incidentes se atribuye a la revisión 2 de la SP 800-61; la 3 es de abril de 2025.
- **Supuesto de Sistemas elegido por defecto** en «Mi plan», en el orden de estudio y en el simulacro. Se puede cambiar.
- **Nuevo supuesto S4-4, «Operación diaria de un CPD mixto»**: 20 preguntas y 5 de reserva con órdenes concretas de Linux, Windows, Cisco, Docker y PostgreSQL, al estilo de los exámenes de 2025.
- **Opciones de las preguntas propias**: reescritas 118 de los bloques I, II y III, y 20 del IV con la respuesta más completa. En los 1.260 ítems oficiales medidos, la correcta es la más larga en el 23,2 %; en las propias, ahora en el 22,9 %: la longitud ya no es pista en ningún sentido.
- **IV.1**: netdom query fsmo, Search-ADAccount y el error 502 de nginx por SELinux. **IV.5**: orden de volatilidad de la RFC 3227.
- **Prueba «¿Sistemas o Desarrollo?»**: 10 preguntas oficiales de cada supuesto (2023-2025), comparación y elección con un toque.
- **Ficha de última hora**: una cara por tema con lo más preguntado, ideas clave, trampas, datos y hueco para los fallos. **Margen ancho para anotar**, opcional, al imprimir un tema.
- **Preguntas de Sistemas y redes**: 45 con las opciones reescritas para que la correcta no se delate por su longitud y 14 nuevas del tipo «señale la INCORRECTA» (total: 1106). Nuevo `scripts/reescribir_opciones.py`.
- **Tarjetas antiguas** (`data/tarjetas.js`): corregidas tres desfasadas (validez del DNI desde los 70 años, Cl@ve Móvil y OWASP 2025) y retiradas 56 que repetían otra del mismo tema. Dos explicaciones de preguntas citaban el RD 1553/2005, derogado.
- **I.6 corregido**: el Reglamento eIDAS no da «presunción de validez» a la firma cualificada, sino equivalencia con la manuscrita (art. 25.2); la presunción de integridad y origen es del sello cualificado (art. 35.2). Añadido quién debe aceptar la cartera europea. Sello cerrado.
- **IV.6 corregido**: desde 2023 el tramo wifi de 5.150-5.250 MHz admite un uso limitado al aire libre. Potencias de 2,4, 5 y 6 GHz con sus normas.
- **I.8 ampliado**: contenido del catálogo de estándares (ni BMP ni GIF) y los 40 controles de la guía de auditoría del ENI. Sello cerrado (33 de 34). 15 preguntas nuevas (total: 1092).
- **Orden de estudio por puntos**: el plan usa los puntos que da cada tema en los exámenes de ingreso libre de 2023 a 2025 (cuestionario, 0,625 por acierto; supuesto, 2,5) y se ajusta al supuesto elegido en «Mi plan».
- **Simulacro solo con preguntas y supuestos oficiales**, primero los que aún no se han respondido. Antes, unas 50 de las 80 eran propias.
- **Test del tema en tandas de 20** (hasta 8 falladas, después las no vistas y los apartados con ★); superarlo exige un 70 % en 20 preguntas. «Todas» sigue disponible. El porcentaje se calcula sobre las respondidas.
- **Terminar lo empezado**: si un tema no se ha superado, Inicio propone releer el apartado más fallado y repetir el test antes de abrir otro.
- **Tarjetas nuevas** solo de temas ya abiertos, empezando por el que está en curso.
- **Móvil**: índice plegable con ★ y «Seguir por» el apartado donde se dejó la lectura.
- **Preguntas oficiales en papel** sin marcar la correcta, con casilla de fallo y soluciones en página aparte.
- Corregidos: ordenación con NULL en funciones de ventana (III.3), ULA y Traffic Class (IV.7), reparto de preguntas entre partes (IV.1 y IV.5), duración de los exámenes de 2018 y de promoción interna en papel y consejo sobre cuándo arriesgar. Nueva prueba: `scripts/qa_ruta.py`.
- **Sellos cerrados: I.4, II.1, II.2, II.5, III.3, III.4, III.6, III.7 e IV.5 (31 de 34)**. 3 preguntas nuevas (total: 1077).
- **III.4**: mensajes del diagrama de secuencia (síncrono, asíncrono, respuesta, creación y destrucción), que faltaban. **III.6** e **I.8**: cómo funciona SCSP y con qué se firma cada versión.
- **Sellos cerrados: II.4, II.6, III.9, IV.1, IV.2, IV.4 e IV.10 (22 de 34)**. 8 preguntas nuevas (total: 1074).
- **I.8**: las 23 normas técnicas de interoperabilidad del ENI, enlazadas entre los apartados 7 y 12, y lista de guías CCN-STIC ampliada (802, auditoría; 806, plan de adecuación…).
- **III.7**: *ngIf y *ngFor están obsoletas desde Angular 20; las sustituyen @if y @for (con track). Comprobado con el compilador de Angular 22. **III.9**: preparar y limpiar pruebas en JUnit 5 y NUnit. **III.6**: WSIL frente a UDDI.
- **IV.1**: qué hace exactamente iisreset. **IV.10**: 1000BASE-LX son 5 km según la norma y 10 km con LX/LH. **II.2**: límite de 400 ms de la recomendación G.114.
- **Cruce completo de las preguntas oficiales con el temario**: añadido lo que se había preguntado y no explicaba ningún tema. III.3: CASE, LOAD DATA, secuencias de Oracle. III.5: async/await, ILogger, streams, Apache CXF, JavaBean frente a EJB. III.6: MTOM y XOP. III.7: Eloquent, Composer, evento change, propiedades CSS, input color y audio. IV.1: VirtualHost de Apache. IV.4: Checkmk. IV.7: lsof y rutas de Solaris. IV.10: ip helper-address. IV.5: GLORIA, MONICA, CARLA y otras soluciones del CCN. I.9: SERVINÓMINA, SOROLLA2, TRAMA, RCP y otros servicios.
- **III.5 corregido**: desde .NET 10 la orden principal es `dotnet package add`, la que dio por buena el examen extraordinario de 2025.
- **IV.5 e IV.8 actualizados** a la guía CCN-STIC 807 de noviembre de 2026: RSA de 3072 bits, curvas elípticas y TLS 1.2 pasan a «heredado»; lo recomendado para acordar claves es ML-KEM. **I.6**: Reglamento de Ejecución (UE) 2026/248 sobre formatos de firma.
- **39 preguntas oficiales cambiadas al tema que las explica**; los recuentos escritos en los resúmenes coinciden ahora con los de la app (`scripts/recuentos.py`).
- Sellos cerrados: I.9 e IV.8 (15 de 34). 12 preguntas nuevas (total: 1066).
- **Practicar un apartado**: al final de cada apartado hay un test solo con sus preguntas (primero las falladas). Al cerrar los resultados se vuelve a ese apartado. No cuenta como test del tema para darlo por estudiado.
- **Del fallo a su explicación**: «Ver dónde se explica» abre el tema en el apartado exacto, sin salir del test.
- **Apartados que se te resisten** (Progreso) y fallos pendientes por apartado en el índice del tema.
- `scripts/importancia.py` guarda ahora a qué apartado va cada pregunta, oficial o propia; la estrella ★ se calcula en la app con ese reparto. Nueva prueba: `scripts/qa_apartados.py`.
- **III.1 ampliado**: proceso y flujo de control de los DFD (preguntado en 2019), símbolos, niveles, numeración y las cuatro reglas de consistencia, con el texto de Métrica v3.
- **III.5 precisado**: VES, alcance de la CLS y ensamblados de varios ficheros, con la norma ECMA-335. **IV.3**: códigos de salida 137 y 143. **IV.9**: qué hace firewalld con y sin --permanent. **IV.1**: semanage necesita restorecon; Get-EventLog no existe en PowerShell 7.
- Sellos cerrados: III.1, III.2, III.5, IV.3 y IV.9 (13 de 34). 9 preguntas nuevas (total: 1054).

## 2026-12-28 (noche)
- **I.7**: las dos vías del alto riesgo, la excepción del art. 6.3 y la del código abierto (art. 53.2) del Reglamento de IA. **III.8**: definición de usabilidad de la ISO 9241-11 de 2018. Sellos de I.7 y III.8 cerrados. 3 preguntas nuevas.
- **I.3**: doctrina de la STC 124/2018 sobre el control al Gobierno en funciones, leída en la sentencia. Sellos de I.3 y II.3 cerrados. 2 preguntas nuevas.
- **scripts/privacidad.py**: comprueba que no haya datos personales en ficheros ni en los commits. Las rutas de los guiones ahora son relativas al repositorio.

## 2026-12-28
- **III.9 corregido y ampliado** (tercera lectura): los 4 tipos de datos del modelo de Git (objetos, referencias, índice y reflogs) ya no se llaman «áreas internas»; qué hace git pull si las ramas divergen; participantes, DFD, pruebas y técnicas de gestión según Métrica v3; Vitest en Angular y SonarQube Cloud. Añadido lo que faltaba de preguntas oficiales: pruebas de implantación, README y CODEOWNERS, ramas de Subversion, git log, assertThrows, Avocado y TestLink.
- **IV.10 ampliado** (tercera lectura): PoE activo y pasivo (preguntado en 2024), alcances de fibra por tipo, Ethernet de 1,6 Tbit/s, bits de grupo y local de la MAC y lectura de una etiqueta 802.1Q.
- **II.6 precisado** (tercera lectura): Looker Studio se llama Data Studio desde abril de 2026; tipos 4 a 7 de dimensiones lentamente cambiantes; CRISP-DM; SQL Server 2022 ya no instala R ni Python; origen de «inteligencia artificial» (1955-1956).
- 18 preguntas nuevas (total: 1040).
- **Segunda lectura completa de los 10 temas que faltaban** (II.5, II.6, III.1 a III.3, III.5 a III.7, III.9 e IV.10): sin errores de concepto; dos erratas de redacción. Los 34 temas están leídos al menos dos veces.
- **Importancia por apartado**: cada título muestra cuántas preguntas oficiales de 2018-2025 le corresponden (★ n), en la app y en papel. Lo genera `scripts/importancia.py`; el reparto es automático y orientativo.
- **Impresión del tema**: sin la nota interna de verificación, sin direcciones web y sin el resumen de presentación. Mantiene índice, ideas clave, todo el contenido, trampas y autoevaluación. El modo Repaso ya no repite las tablas del tema.
- **Repeticiones**: solo se unifican las que estaban dos veces en el mismo tema (reglas de Codd en II.5, mensaje SOAP en III.6…).

## 2026-12-27
- **Segunda lectura completa de 14 temas** (II.1 a II.4, III.4, IV.1 a IV.6, IV.8 y IV.9): sin errores de concepto.
- **IV.1**: situación de WSUS y de Windows Server 2028. **IV.6**: bandas de wifi en España y nombres oficiales. **IV.3**: espera de docker stop y orden STLS de POP3. **II.3**: normas ISO de la familia PDF. **II.4**: ReFS. **III.2**: ejemplos de F# ejecutados. 7 preguntas nuevas (total: 1022).
- **I.5 corregido**: la definición de dependencia era la anterior a la Ley 4/2026 (hoy «actividades de la vida diaria», sin «básicas»); tres niveles de protección, financiación estatal del 50 % en la ley y Grado III+. Se conserva el texto antiguo porque es el que preguntó el tribunal.
- **I.4 corregido**: la jubilación forzosa a los 65 años no se aplica a los funcionarios del Régimen General (art. 67.4 del TREBEP); excedencia por violencia sexual, suspensión provisional, cursos de hasta 75 horas, planes IV y V de Gobierno Abierto y Acuerdo Marco.
- **I.1 corregido**: la paralización de servicios esenciales no basta por sí sola para la alarma; precisadas las STC 148/2021 y 183/2021. 18 preguntas nuevas (total: 1015).
- **I.1 corregido**: el proyecto de reforma del art. 43 caducó con la disolución de octubre de 2026 (decía «en tramitación»); Formentera ya eligió a su senador; la excepción al refrendo es solo el art. 65.2.
- **I.4 corregido**: faltas muy graves según el texto vigente (la información usada indebidamente no tiene que ser secreta) y cuatro permisos que faltaban.
- **I.5 corregido**: violencia vicaria (art. 1.4 de la LO 1/2004) y asimilación de la dependencia según el texto literal.
- I.6, I.7 y III.9 completados. Casos resueltos en I.1, I.4 e I.5. 18 preguntas nuevas (total: 997).

## 2026-12-26
- **I.8 corregido**: la Orden PJC/522/2025 no aprueba una Estrategia Nacional de Ciberseguridad (rige la de 2019); el Reglamento (UE) 2024/903 crea el Comité de la Europa Interoperable; el calendario de días inhábiles lo fijan la AGE y las comunidades autónomas. Añadida la notificación en papel (mayores de 14 años), preguntada dos veces.
- **I.9 corregido**: contenido y servicios mínimos de la sede según el art. 11 del RD 203/2021; el Punto de Acceso General tiene sede propia, no asociada; Cl@ve Móvil toma el relevo de Cl@ve PIN; cartera europea y factura electrónica al día.
- **I.3 corregido**: quién asiste al Consejo de Ministros y qué recoge el acta; los Secretarios generales no tienen que ser funcionarios; agencias estatales entre los organismos públicos; ronda de consultas del 28 y 29 de diciembre.
- Apartados de casos resueltos en los tres temas y 18 preguntas nuevas (total: 979). Los 34 temas están leídos enteros.

## 2026-12-25
- **I.2 corregido**: en Ceuta y Melilla se votan hasta 2 candidatos al Senado (decía 1), y el reparto del Fondo de Compensación y los acuerdos entre comunidades empiezan en el Senado, no en el Congreso (art. 74.2 CE). Cámaras constituidas el 23-12-2026. Apartado nuevo de casos resueltos.
- **I.6 corregido**: la Ley 56/2007 exige las lenguas oficiales en los formatos de factura; factura B2B obligatoria desde el 6-10-2027 o el 6-10-2028; VERI*FACTU, desde el 6-10-2028. Añadidos los 2 años de validez de los certificados del DNI y los ejes de España Digital 2026.
- **I.7 corregido**: obstaculizar los derechos y omitir el deber de informar son infracciones muy graves; nuevo art. 4 del Reglamento de IA; AESIA sin designación formal; el RD 817/2023 agotó su vigencia; los tribunales no designan DPD en su función judicial. 19 preguntas nuevas (total: 961).

## 2026-12-24
- **III.8, segunda lectura**: RD 1112/2018 contrastado con el BOE; añadidas dos exclusiones que faltaban (intranets anteriores al 23-9-2019 y contenidos de archivo). Auditoría resuelta de código y casos de plazos.
- **III.9 corregido**: git stash no guarda los ficheros sin seguimiento y una etiqueta no es inmutable. Git, pruebas, PERT y camino crítico resueltos. 14 preguntas nuevas (total: 942).
- **Bloque III**: los nueve temas, leídos enteros y con ejercicios.
- **III.6 corregido**: wsimport ya no viene en el JDK desde Java 11, y OAuth 2.0 actualizado con la RFC 9700. Casos resueltos de códigos HTTP, CORS, JWT, SOAP y WSDL.
- **III.7 corregido**: el tamaño táctil mínimo de WCAG 2.2 es de 24 × 24 px en el nivel AA (44 × 44 es AAA). JavaScript, CSS, formularios y XML resueltos y ejecutados. 14 preguntas nuevas (total: 928).
- **III.5 corregido**: javax.sql y javax.naming no pasaron a jakarta, porque son de Java SE; MicroProfile sustituye Metrics por Telemetry desde la versión 7.0. Código resuelto en Java y C#, ejecutado.
- **III.3 corregido**: SQL Server no tiene triggers BEFORE; DENY prevalece sobre GRANT. Consultas y funciones resueltas con resultados reales. 14 preguntas nuevas (total: 914).
- **III.1 corregido**: en una relación 1:1 la clave ajena va en la entidad de participación obligatoria, no en la opcional. Añadidas la agregación y la asociación, que el INAP ha preguntado y faltaban; operadores primitivos y derivados del álgebra; ejercicios de claves y formas normales.
- **II.5 y III.2 ampliados**: niveles de aislamiento comprobados en PostgreSQL y MariaDB; trazas de código ejecutadas en cinco lenguajes; `switch` en C# y salida de un array en C y JavaScript. 20 preguntas nuevas (total: 900).
- **Unir el progreso de dos dispositivos**: al traer una copia se elige «Combinar los dos» o «Sustituir». Combinar conserva las respuestas, repasos, tarjetas, notas y actividad de ambos; en cada pregunta manda la respuesta más reciente y traer dos veces la misma copia no duplica. Se puede deshacer durante 7 días.
- **Seguridad**: toda copia importada se valida campo a campo (tipos, límites e identificadores); antes, una copia manipulada podía colar código donde se espera un número.
- **Informe semanal** (Progreso): constancia, temas que bajan y suben, por qué fallas y la semana que viene; imprimible. Desde esta versión se guarda la hora de cada respuesta.
- **Avisar de un error** en cada pregunta corregida: abre una incidencia de GitHub ya escrita, que envía el usuario. Sin claves.
- Motor en `assets/progreso.js`; pruebas en `scripts/qa_progreso.py` y `scripts/pruebas/combina_progreso.js`; versión anterior en `versions/app-2026-12-24b.*`.
- **Completar huecos**: plazos, artículos, normas, mayorías, puertos, cifras y términos de cada tema, para escribirlos. Corrección tolerante (tildes, mayúsculas, cifra o letra, sigla o nombre) y botón «Mi respuesta valía». Los fallos pasan a las tarjetas con repetición espaciada.
- **Recuerdo libre**: se escribe lo que se recuerda de un apartado y se compara punto por punto con el tema. Guarda el porcentaje y propone el apartado que peor se recuerda.
- **Mapa mental** de cada tema, desplegable, manejable con teclado e imprimible.
- Los tres están en cada tema («Fija el tema») y los dos primeros, también en la sesión guiada, que sigue siendo de 45 minutos.
- Motor en `assets/estudio.js`; pruebas en `scripts/qa_estudio.py` y `scripts/pruebas/corrige_huecos.js`; versión anterior en `versions/app-2026-12-24.*`.
- **II.2 corregido**: LTO-10 (30 y 40 TB nativos, sin compatibilidad con generaciones anteriores), tarjetas SDUC, colas de NVMe y NVMe-oF. Añadidos la profundidad de bit, la composición de un documento digitalizado según la NTI y ejercicios resueltos.
- **II.3 corregido**: bucket sort solo es lineal de media (O(n²) en el peor caso); PDF/A-4 no tiene niveles a, b y u; tipo MIME de CSV; AV2; grafo conexo frente a completo. Ejercicios de Dijkstra, Kruskal, montículos, hash y recorridos.
- **II.4 corregido**: la tarjeta de macOS preguntaba por la versión de 2025 y respondía con la de 2026; umask no es una resta; macOS ya no figura en la lista principal de sistemas UNIX certificados; ESU de Windows 10 hasta el 12-10-2027 en equipos particulares (también en IV.1); SJF y SRTF. Ejercicios de planificación, memoria, banquero e inodos.
- 19 preguntas nuevas (total: 880).

## 2026-12-23
- **IV.8 corregido**: TLS 1.3 se define ahora en la RFC 9846 (julio de 2026), que sustituye a la 8446; el DNS nace en 1983, no en 1984; nuevas duraciones máximas de los certificados; situación de OCSP y del push de HTTP/2. Prácticas de HTTPS y casos de HTTP y DNS.
- **IV.9 corregido**: el caso de la DMZ daba por filtrado un tráfico entre equipos de la misma subred que no atraviesa el cortafuegos. Política probada con nftables y tabla de medidas del ENS para la red y el puesto.
- **II.1 ampliado** con ejercicios resueltos de Hamming, CRC, IEEE 754, segmentación y caché. 18 preguntas nuevas (total: 861).
- **Repaso espaciado corregido**: repetir una pregunta el mismo día ya no alarga su intervalo; los repasos de preguntas, tarjetas y chuletas vencen por día natural y no 24 h exactas después; si se acumulan más de 30, salen primero los fallos y lo más atrasado. Las tarjetas nuevas empiezan por los temas ya estudiados.
- **Protección del progreso**: aviso semanal de copia, petición al navegador de no borrar los datos, dos pestañas abiertas ya no se sobrescriben, Escape no descarta un test a medias y «Forzar actualización» sin conexión no borra la app.
- La racha rota se muestra a 0 también en Progreso; tablas desplazables con teclado; Ajustes sin desborde en móvil.
- Prueba automática en `scripts/qa_funcionamiento.py`; versión anterior en `versions/app-2026-12-23b.*`.
- **Elegir cuándo se corrige**: al empezar cualquier test se elige «Corregir al momento» o «Corregir al final», y se recuerda para cada tipo de test. Los simulacros, exámenes oficiales y supuestos hechos con corrección al momento cuentan como práctica y no entran en el historial de notas ni en la estimación de plaza. Prueba automática en `scripts/qa_correccion.py`; versión anterior en `versions/app-2026-12-23.*`.
- **II.6, III.4 e IV.6 contrastados** con el Reglamento de IA consolidado, el OMG, Kimball Group, IEEE, Wi-Fi Alliance, BOE y CCN. Su sello sigue siendo «parcial» e indica qué falta.
- **Correcciones en III.4**: en «extend» es el caso que extiende quien añade el comportamiento; matiz de la composición (la parte puede retirarse antes de borrar el todo); la generalización no es un tipo de asociación; pattern matching con instanceof es de Java 16 y con switch, de Java 21.
- **Correcciones en IV.6**: la banda wifi de 5 GHz no es ISM en su totalidad y la de 6 GHz no lo es; Cat 7 y 7A no usan RJ45; EAP-TLS no es el único método de WPA3-Enterprise; CNAF de 2026.
- **Correcciones en II.6**: papel de la AESIA y situación del régimen sancionador español; quién hace la evaluación de impacto en derechos fundamentales; cifra mayor o menor en las multas; hitos de 2027 (sandbox) y 2030; lista completa de prohibiciones.
- 20 preguntas nuevas (total: 804).
- **IV.5 corregido**: la Estrategia Nacional de Ciberseguridad vigente es la de 2019; la Orden PJC/522/2025 solo publica el procedimiento para elaborar otra. TIA-942 está en su revisión C (2024). Nuevo apartado de OpenSSL y casos resueltos.
- **IV.2 ampliado** (4.590 palabras): cálculos de RAID, copias y rendimiento, y órdenes de PostgreSQL y MySQL/MariaDB ejecutadas, incluida la recuperación a un instante.
- **IV.10 ampliado**: averías resueltas de VLAN, troncales, STP y PoE.
- 21 preguntas nuevas (total: 825).
- **IV.1**: Windows 11 26H2, retirada de MDT y explicación correcta de umask; ejercicios de permisos, texto y programación de tareas.
- **IV.3**: capas de Docker, calendario de SMTP AUTH en Microsoft 365 y retirada de Ingress NGINX; casos resueltos de correo, Docker y Kubernetes.
- **IV.4**: Kandji es ahora Iru; ejercicios de SNMP, syslog, GPO y 802.1X.
- 18 preguntas nuevas (total: 843).

## 2026-12-22
- **I.4**: el Real Decreto-ley 42/2026 (permisos de duelo y nacimiento) se ha convalidado hoy.
- **IV.6 y II.6 ampliados** con ejercicios resueltos: Nyquist, Shannon, decibelios y presupuesto óptico; métricas de un clasificador, k-means, SCD y OLAP. 20 preguntas nuevas (total: 784).
- **III.4 ampliado** (4.498 palabras): cómo reconocer cada patrón en el código y ejercicios resueltos de Java y UML, con los ejemplos compilados y ejecutados. 14 preguntas nuevas (total: 764).
- **IV.7 leído entero y contrastado** con RFC y Cisco. Corregido el ejemplo de subred /22: 10.30.20.0/22 sí es una red válida. 15 preguntas nuevas de direccionamiento, TCP e IPv6 (total: 750).
- **I.1, I.4 e I.5 leídos enteros contra el BOE.** Correcciones en I.4: principios del art. 78 TREBEP, composición de la Comisión del CTBG (art. 36), cupo de discapacidad (art. 59) y sanciones de buen gobierno (art. 30 de la Ley 19/2013); apartados renumerados.
- **Correcciones**: copias de seguridad y nube según el ENS (IV.2, IV.3); calendario del Reglamento de IA y art. 4 tras el Ómnibus (II.6); ITIL Versión 5 (IV.4); usuarios de Internet (IV.8); guías CCN-STIC 641 y 644 (IV.10). Cuatro preguntas nuevas.
- **Plan de revisión** hasta el 5-1-2027 en `docs/PLAN_REVISION.md`, con las herramientas `ver_tema.py`, `anadir_preguntas.py` y `qa_render.py`.
- **Bloques II, III y IV contrastados en parte con fuentes primarias**: 353 datos localizados en RFC, manuales de Linux, documentación de Microsoft, PostgreSQL, Git, Kubernetes, Docker, W3C, OWASP y Métrica v3. `scripts/verificar_tecnico.py` repite el contraste y `verificacion/tecnica.json` lista cada dato y su fuente. El sello de estos temas dice «Contrastado en parte».
- **Correcciones**: medidas mp.eq del ENS vigente (III.8); servicios SOAP y JAXB fuera de Jakarta EE 11, fin de soporte de .NET 8 y .NET 9, y servidores embebidos de Spring Boot (III.5); notación de jerarquías y reglas de DFD de Métrica v3 (III.1); TRUNCATE según el SGBD (III.3); EN 301 549 V4.1.1 (III.8); macOS 27 y Android 17 (II.4).
- **115 preguntas propias nuevas** de aplicación y cálculo en los Bloques III y IV (total: 731). `scripts/comprobar_calculos.py` recalcula los ejemplos numéricos del temario.
- IV.2: corregidas las cifras del ejemplo de ampliación de LVM (500 a 600 GiB). IV.6: canales del anuncio extendido de Bluetooth LE.
- **IV.1, IV.5, IV.9 e IV.10 ampliados** (3.775-4.490 palabras) a partir de las preguntas oficiales de cada tema: órdenes que ya han caído, averías paso a paso, política de cortafuegos con DMZ, VLSM y VLAN resueltas, riesgos y disponibilidad con cálculo.
- **83 preguntas propias nuevas** de aplicación y cálculo (total: 616), con explicación.
- **Bloque II (II.1 a II.5) ampliado a nivel de manual**: ejemplos resueltos, cálculos y cobertura de las preguntas oficiales INAP 2018-2025.
- **I.6, I.7, I.8 e I.9 ampliados** (3.480-4.390 palabras), con datos legales contrastados con el BOE y 15 tarjetas por tema. I.2, I.3 e I.6 leídos enteros.
- **Correcciones**: los Delegados del Gobierno dependen orgánicamente del Presidente del Gobierno (I.3, art. 72.3 Ley 40/2015); efecto de la cuestión de inconstitucionalidad (I.2); oposición del interesado a la consulta de documentos (I.8, art. 28.2 Ley 39/2015).
- Seis preguntas oficiales cambiadas a su tema correcto; red POLAN añadida a IV.4.
- **Verificación contra el BOE**: `scripts/boe_sync.py` descarga 41 normas consolidadas y `scripts/verificar_boe.py` contrasta los datos que citan artículos. Cada tema muestra si está contrastado o pendiente.
- **Correcciones del Bloque I**: permisos por enfermedad de familiares (art. 48.a TREBEP: 5 y 4 días) y por duelo; permiso de nacimiento de 20 semanas (RDL 42/2026); prestación de cuidados en el entorno familiar (Ley 4/2026); régimen del art. 77 LOPDGDD; fecha de las nuevas prohibiciones de IA; claves concertadas (comunicación previa, Ley 11/2022); la SGAD se sustituye por la Agencia Estatal de Administración Digital.
- **III.6 y III.8 ampliados a nivel de manual**; OWASP Top 10 actualizado a la edición de 2025.
- **Vigilante del BOE** semanal, con aviso por incidencia, y **comprobación automática** en cada publicación, que además regenera las fuentes de NotebookLM.
- **Pedir audio**: botón que abre una petición en GitHub, sin claves en la web. Una fuente por tema en `notebooklm/temas/`.
- Copia anterior en versions/app-2026-12-22.* y versions/temario-2026-12-22/.

## 2026-12-21
- Texto del temario sin ligaduras tipográficas: «->» y «=>» ya no se muestran ni se imprimen como flechas en los ejemplos de código.
- Pack de NotebookLM regenerado con los temas nuevos (v=20261221b).
- **Bloque IV: temas IV.4, IV.6, IV.8, IV.9 e IV.10 reescritos a nivel de manual** (2.970-3.510 palabras cada uno): gestión de red y SNMP, comunicaciones y móviles, Internet/HTTP/TLS, seguridad perimetral y VPN, y redes locales. Se ha comprobado que cubren los conceptos de todas las preguntas oficiales INAP 2018-2025 de cada tema.
- La pregunta sobre registros telemáticos (RD 209/2003) de TAI PI 2025 pasa de IV.6 a I.9.
- **III.2 (lenguajes de programación) y III.4 (orientación a objetos, patrones y UML) reescritos a nivel de manual** (4.012 y 3.472 palabras), cubriendo todos los conceptos de las preguntas oficiales INAP 2018-2025 de ambos temas.
- **Impresión de las preguntas oficiales de cada tema en formato academia**: misma cabecera que los temas, numeración legible de dos cifras, opciones A)–D), solución destacada en recuadro y maqueta compacta (p. ej. III.1 pasa de 14 a 9 páginas). También en el «pack» tema + chuleta + preguntas. Copia anterior en versions/app-2026-12-21.*
- **III.9 ampliado** (3.732 palabras): técnicas de diseño de pruebas, TDD/BDD, pirámide de pruebas, estimación (puntos de función, COCOMO, puntos de historia) y camino crítico.
- **IV.3 ampliado** (3.715 palabras): códigos y diálogo SMTP, cabeceras, administración de Postfix, Dockerfile, objetos y comandos de Kubernetes, seguridad de contenedores.
- Pack de NotebookLM regenerado (v=20261221).
- **Tema II.6 (IA e inteligencia de negocio) ampliado a nivel de manual** (4.462 palabras, 9 tablas): aprendizaje automático, redes neuronales, LLM y RAG, métricas, riesgos, Reglamento de IA con el calendario del Ómnibus (Reglamento (UE) 2026/1744), AESIA, ISO/IEC 42001, data warehouse, modelado dimensional, ETL y big data, OLAP y cuadros de mando.
- **Impresión de temas en formato academia:** maqueta nueva para «Tema completo», «Chuleta» (ahora «Esquema de repaso») e «Imprimir bloque/todo». Cabecera con código del tema y color del bloque, epígrafe oficial, índice numerado a dos columnas, ideas clave y trampas numeradas en cajas, conceptos en negrita al inicio de cada punto, tablas con cabecera que se repite en cada página y filas que no se cortan, normativa con su URL impresa, autoevaluación (pregunta | respuesta) y número de página. El tema I.1 pasa de 27 a 13 páginas.
- **Arreglos de impresión:** con la app en modo oscuro salía texto casi invisible y fondos negros; ahora siempre se imprime en claro. La caja de ideas clave salía en una columna estrecha (choque con la plantilla de exámenes) y había grandes huecos en blanco y títulos sueltos al pie de página. Copia anterior en versions/app-2026-12-20/.

## 2026-12-21
- **Clasificación por tema corregida en 70 preguntas oficiales:** 37 revisadas a mano (p. ej., colas → II.3, WSDL → III.6, DOCTYPE y CSS → III.7, FACILITA y RD 1112/2018 → III.8, RAID y regla 3-2-1 → IV.2, CMIP/SNMP → IV.4, Ley 39/2015 → I.8, HTTP 3xx → IV.8) y 33 de promoción interna alineadas con su gemela de ingreso libre. Quedan en `scripts/reclasificacion_overrides.json` para que ninguna regeneración las deshaga. Copia previa en `versions/`.

## 2026-12-16
- **Temario ampliado (borradores de Antigravity revisados por Claude):** III.5 (Java/Jakarta EE y .NET), III.3 (SQL, procedimientos y disparadores), IV.2 (BBDD, almacenamiento, copias y virtualización), III.9 (repositorios, metodologías, pruebas y CI), IV.3 (correo, contenedores y cloud) y III.1 (modelado y normalización). Correcciones de revisión: regla de integridad de entidad (faltaba la negación), diseño lógico en ASI de Métrica v3 y sustitución de fuentes de Wikipedia por el artículo original de Codd e ISO/IEC 9075. Fuentes de NotebookLM regeneradas.

## 2026-12-15
- **Imprimir exámenes oficiales (formato academia):** cuadernillo para hacerlo en papel (portada con instrucciones y cronometraje, preguntas sin marcar, los dos supuestos con figuras, hoja de respuestas de burbujas, plantilla de corrección en página aparte y tabla para calcular la nota con la nota de corte) y solucionario comentado con la respuesta marcada y su explicación.
- **IA a medida:** audio, test o guía de bloques enteros, temas sueltos o solo tus fallos (archivo de fuente único + orden copiada) desde Mi plan y Ajustes; botón «Explícamela con IA» en cada pregunta fallada (NotebookLM o Gemini); checklist de fuentes del cuaderno con los 123 enlaces de normativa listos para pegar.

## 2026-12-14 — Bloque I revisado y actualizado a diciembre de 2026
- Actualizaciones fiables: el service worker descarga la versión nueva saltándose la caché HTTP del navegador (antes podía mezclar ficheros de la versión anterior durante unos minutos). Cuadro de la orden de NotebookLM a todo el ancho.
- Órdenes de audio para NotebookLM pensadas para escuchar sin pantalla (metro o coche): conversación entre dos presentadores con tres tipos (clase completa, repaso exprés y trampas con simulacro oral), cifras y artículos dichos en voz alta, siglas explicadas, tablas convertidas en comparaciones, trampas planteadas como preguntas y preguntas rápidas con pausa. El pack semanal usa la misma orden e incluye tus fallos.
- Botón «Actualizar la app» siempre visible (barra superior en el móvil y menú lateral en el ordenador): descarga la última versión sin borrar el progreso y guarda antes cualquier test en curso.
- NotebookLM: asistente de 3 pasos (tema en el cuaderno, copiar la orden con su propio botón y abrir el cuaderno con instrucciones de dónde pegarla). Corrige que en Safari/iPad la orden no se copiaba al abrirse la pestaña a la vez. Opción «Escuchar ahora» sin NotebookLM.
- «¿Tengo opciones de plaza?» en Inicio y Progreso: con la media de tus últimos simulacros reales calcula tu calificación con la fórmula de 2026 y con cuántas de las 4 últimas convocatorias habrías aprobado; calculadora de lo que necesitas para la nota objetivo (p. ej., 70/100).
- Revisión de los 27 supuestos (22 oficiales y 5 propios): todos con enunciado, explicación de cada pregunta y las 8 figuras necesarias.
- Notas de corte oficiales (ingreso libre): la última convocatoria (examen 23-5-2026) fijó 24 y 9,67 de puntuación directa. Los simulacros y exámenes completos calculan tu calificación con la fórmula de transformación del INAP y te dicen si aprobarías; tabla histórica en Progreso y en la guía de método.
- «Forzar actualización» en Ajustes (borra solo la caché sin conexión, no el progreso), versión visible y comprobación de versión nueva en cada apertura.
- **App · estudio guiado (segunda tanda del 14-12):**
  - «Tu siguiente paso» en Inicio: un único botón con lo más rentable ahora (diagnóstico, repaso de fallos, repaso de chuleta, simulacro semanal, tema del plan o su test).
  - Recorrido cerrado por tema: el test del tema con ≥ 70 % (mínimo 10 respuestas) lo marca como estudiado, programa el repaso de la chuleta a 7, 21 y 45 días y ofrece el siguiente tema del plan.
  - Resultados con enlaces al apartado exacto del tema donde se explica cada fallo y etiquetas «No lo sabía / Lo confundí / Despiste / Trampa del tribunal» con análisis en Progreso y Mi plan.
  - Test de diagnóstico (60 oficiales, 15 por bloque, 60 min, sin penalización) que reordena el plan.
  - Nueva sección «Mi plan»: calendario en tres vueltas hasta la fecha del examen, intercalando normativa y temas técnicos, exportable a Google Calendar u Outlook (.ics con aviso) y pack semanal para NotebookLM.
  - Sesión guiada de 45 minutos (lectura 20, test 10, tarjetas 10, repaso 5) con barra y temporizador.
  - Escuchar el tema o la chuleta sin conexión con la voz del sistema (pausa, retroceso y velocidad).
  - Instrucciones para crear el Gem de Gemini «Profesor TAI» en Ajustes.
  - Guía «Cómo afrontar el examen TAI»: cuándo arriesgar con −1/3 y −1/4, gestión de los 120 minutos y método del supuesto.
  - La copia de seguridad incluye el plan, los repasos y las etiquetas.
- **App (mejoras de los prototipos y las previstas para el 23-12):**
  - Tema con tres modos: *Temario completo*, *Chuleta* y *Preguntas de examen* (oficiales del tema filtrables por LI/PI, con solución y explicación). Panel «Tu dominio del tema» y test con los fallos del tema.
  - Imprimir / PDF por tema: tema completo, chuleta, preguntas oficiales con solución o todo junto.
  - NotebookLM en todo el flujo: descarga del tema como fuente (.md con preguntas oficiales), copiar el tema, órdenes listas para resumen en audio, test tipo INAP, tarjetas, guía y mapa mental, y explicación de tus fallos (también desde los resultados de cualquier test). Cuadernos editables en Ajustes y descarga de cada bloque actualizado.
  - Ingreso libre y promoción interna: etiquetas LI (80, −1/3) y PI (50, −1/4), filtro en la lista de exámenes con tu mejor nota y preferencia «Solo ingreso libre» para tests y simulacros. Las 188 preguntas de PI idénticas a otras de LI se cuentan una sola vez.
  - Inicio: plan «Empieza hoy» ordenado por frecuencia en examen. Ajustes: tamaño de letra, estado sin conexión y cuadernos.
  - Correcciones: se cierra cualquier panel al abrir un test; el tamaño de letra se aplica al arrancar; los 8 diagramas de supuestos quedan en caché para usarlos sin conexión; textos actualizados a 2018-2025.
  - Copia de la versión anterior en versions/app-2026-12-14/.
- Temario III.7 (aplicaciones web) reescrito a nivel de manual: HTTP, HTML5, CSS, JavaScript/TypeScript, frameworks, navegadores, XML/JSON, servidor y sesiones, seguridad web, multiplataforma y PWA.
- Temario IV.5: OWASP Top 10:2025, criptografía poscuántica (FIPS 203/204/205), Reglamento de Ciberresiliencia y estado de NIS2.
- Temario IV.1: permisos de Linux, scripts Bash/PowerShell, versiones vigentes (dic. 2026), enfoque del supuesto y 15 flashcards.

- Los 9 temas del Bloque I se han contrastado con el BOE, EUR-Lex y las fuentes oficiales vigentes. I.1 a I.5 se han reescrito a nivel de manual (I.1 tiene más de 7.000 palabras); I.6 a I.9 incorporan las novedades y un apartado sobre cómo pregunta el tribunal.
- Novedades incorporadas:
  - Reforma del art. 69.3 CE (Formentera) y LO 2/2026.
  - Disolución de las Cortes (RD 806/2026), elecciones del 29-N-2026 y Gobierno en funciones.
  - Defensora del Pueblo en funciones y tercio del TC pendiente de renovación.
  - RDL 42/2026 (duelo, eutanasia y nacimiento de 20 semanas) y RDL 9/2025.
  - V Plan de Gobierno Abierto y anteproyecto de Ley de Administración Abierta.
  - Ley 4/2026 de discapacidad y dependencia, IV Plan de Igualdad de la AGE y IV Plan Estratégico 2026-2029.
  - RD 255/2025 del DNI (ya no hay DNI «permanente») y MiDNI.
  - eIDAS 2 y RD 238/2026 de factura electrónica B2B.
  - Ómnibus Digital sobre IA (Reglamento UE 2026/1744).
  - Estado de NIS2 y Estrategia Nacional de Ciberseguridad de 2025.
- Explicación de LI 2023 #10 (validez del DNI) actualizada al RD 255/2025.
- Enlaces normativos con identificador ELI del BOE.

## 2026-12-14 — Temario a nivel de academia: piloto con el tema IV.7

- El tema IV.7 (TCP/IP y OSI, el más preguntado con 83 preguntas oficiales) se ha reescrito a nivel de manual de academia: pasa de unas 1.700 a unas 7.600 palabras, con 19 apartados y 15 tablas. Incluye cabeceras Ethernet, IPv4, TCP e IPv6 campo a campo, direcciones especiales (RFC 6890), 7 ejercicios resueltos de subredes y VLSM, encaminamiento con distancias administrativas, estados de TCP y control de congestión, QUIC/HTTP3, comandos de Windows y Linux, IPv6 completo, 20 trampas, 20 tarjetas y un apartado sobre cómo lo pregunta el tribunal.
- Actualizado a 2026: TCP en la RFC 9293, HTTP/2 en la RFC 9113, QUIC y HTTP/3, el espacio de documentación IPv6 3fff::/20 (RFC 9637) y el dato de adopción de IPv6 (Google supera el 50 % en marzo de 2026).
- Nuevo flujo editorial: los temas ampliados viven en `temario/fuentes/<B>-<T>.json` y se integran con `scripts/integrar_tema.py`, que valida la estructura y guarda una copia del bloque anterior en `versions/temario-<fecha>/` para poder revertir.
- Accesibilidad móvil: el texto largo sin espacios (direcciones IPv6, URL) ya no provoca scroll horizontal a 360 px (`overflow-wrap`). Comprobados los 34 temas.

## 2026-12-10 (tarde) — Explicaciones propias en todos los exámenes oficiales

- Las 1.260 preguntas oficiales (libre 2018-2025 y promoción interna 2018-2025, con todos los supuestos) tienen explicación propia: artículo o norma aplicable, por qué es correcta y por qué fallan las demás. Ya no queda ninguna que diga solo «según la plantilla».
- Las preguntas idénticas entre exámenes (promoción interna que repite las de libre) heredan automáticamente la explicación (`aplicar_explicaciones.py`).
- Corregidas las preguntas 11 (USB 3.2) y 12 (funciones lógicas) de la primera parte de PI 2018: el OCR había mezclado sus opciones. Se revisó el resto del cuestionario contra el PDF escaneado.
- Se señala cuando la plantilla oficial del INAP es discutible (PI 2019, pregunta 25 sobre HTML5) y reetiquetados algunos temas mal clasificados.

## 2026-12-10 · Todos los exámenes oficiales y supuestos con figuras
- **Examen TAI LI OEP 2018** completo (primer ejercicio de 100 + 5 preguntas en 90 min y segundo ejercicio con dos supuestos de 30 + 5 en 70 min), transcrito del escaneo del INAP y revisado pregunta a pregunta contra el original, con explicación en todas las preguntas.
- **Promoción interna 2018, 2019, 2020-2022, 2021-2024 y 2025** (50 + 5 preguntas y supuestos de 12 + 3; 90 min; −1/4 por error, que la app aplica en esos exámenes).
- **Figuras de los supuestos** (modelos de datos, diagramas de clases y esquemas de red) extraídas de los PDF oficiales y mostradas en el enunciado, con texto alternativo. Antes los enunciados decían «es el siguiente:» y no había nada.
- **Errores corregidos en exámenes oficiales** que ya estaban en la app (reconversión completa desde los PDF del INAP):
  - 73 textos con el pie de página del PDF pegado («… 2019 – TAI - LI Página 11 de 14»).
  - 2019 Supuesto I: faltaba la pregunta 5 y la 4 tenía las opciones de la 5 (marcaba «flexbox» como correcta).
  - 2025 modelo A: faltaba la pregunta 59 y la 58 tenía opciones de otra pregunta; en su Supuesto II faltaba una pregunta y había texto del enunciado pegado a las opciones.
  - 2024 modelo A: faltaba la quinta pregunta de reserva.
  - Los textos intermedios de los supuestos («En un momento determinado…») se muestran ahora antes de la pregunta a la que acompañan.
- El progreso guardado (fallos, repasos y tarjetas) de las preguntas que cambiaron de número se traslada automáticamente.
- 4 supuestos de elaboración propia nuevos (2 de Desarrollo y 2 de Sistemas) con 20 + 5 preguntas y tema asignado; el simulacro puede elegirlos.

## 2026-12-09 (noche) · Banco de preguntas propio ampliado
- 378 preguntas propias nuevas (de 155 a 533), con explicación en todas: cada tema tiene ahora al menos 30 preguntas entre oficiales y propias, y al menos 12 propias.
- Revisadas para no repetir preguntas que ya estaban en el banco.
- Corregida la posición de la respuesta correcta: antes el 67 % de las preguntas propias tenía la respuesta en la «B». Ahora se reparte entre A, B, C y D (22-29 % cada una). Las opciones numéricas se ordenan de menor a mayor y las del tipo «Ninguna de las anteriores» no se mueven.
- P087 y P088 pasan al tema I.9; reformulada la pregunta de TLS del supuesto propio.
- Un test sin terminar guardado antes de esta actualización se recupera con las respuestas en su sitio aunque cambie el orden de las opciones.

## 2026-12-09 (tarde) · Temario a nivel de academia
- Los 34 temas reescritos y ampliados (≈ 500 KB de contenido; el temario completo impreso ocupa unas 280 páginas A4): 5-9 secciones por tema con desarrollo, tablas comparativas, ejemplos de supuesto práctico y trampas habituales del tribunal.
- Nuevo recuadro «Ideas clave para el examen» al comienzo de cada tema (también en el índice del tema, en el buscador, en la impresión y en el pack de NotebookLM).
- Contenido contrastado con las preguntas oficiales INAP 2019-2025 (por ejemplo: plenum TIA-942-B, herramientas del CCN, AutoFirma, Wi-Fi, RMAN, IIS, Active Directory).

## 2026-12-09 · TAI Campus (v2)
Versión anterior conservada en la rama `backup/v1.0-pre-campus`.

### Contenido
- Programa alineado con el Anexo V (BOE-A-2026-24839): **34 temas**. El Bloque II pasa de 4 a 6 temas (nuevos II.2 Periféricos e II.5 SGBD).
- Bloque II reescrito por completo y ampliado (6 temas, 72 tarjetas).
- 240 tarjetas nuevas para los 24 temas que no tenían (316 en total).
- Las 659 preguntas oficiales y las 155 propias se reclasificaron al programa de 34 temas (antes 96 oficiales estaban sin tema). Método reproducible con correcciones manuales revisadas.

### App
- App unificada (temario, tests, tarjetas y progreso en una sola página) con navegación lateral en escritorio y barra inferior en móvil.
- Tarjetas con repetición espaciada SM-2, tarjetas propias y preguntas INAP como tarjetas.
- Plan de hoy, cuenta atrás al examen, objetivo diario, mapa de dominio y mapa de actividad.
- Exámenes oficiales con preguntas de reserva tratadas como en el examen real; resultados por parte y por tema.
- Los tests en curso se guardan y se pueden reanudar tras cerrar o recargar.
- Repaso del tema en un panel lateral sin salir del test.
- Buscador en todo el temario, tamaño de letra ajustable e impresión de tema, bloque o temario completo.

### Calidad y seguridad
- Accesibilidad: auditoría axe-core (WCAG 2.2 A/AA) sin incidencias en tema claro y oscuro; foco visible, objetivos táctiles de 44 px, `prefers-reduced-motion`.
- CSP estricta sin scripts en línea; eliminadas las fuentes de Google (privacidad y modo sin conexión).
- Service worker con red primero para el HTML y aviso de «nueva versión».
- `scripts/qa_validate.py` reescrito para la nueva estructura.
