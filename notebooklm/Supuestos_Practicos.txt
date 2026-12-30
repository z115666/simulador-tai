# TAI 2027 · Supuestos Prácticos Oficiales INAP (2019–2025) y Práctica
Incluye los supuestos prácticos de Bloque IV (Sistemas) y Bloque III (Desarrollo) con enunciado completo, preguntas y respuestas oficiales definitivas.

## [III] Supuesto de Desarrollo · Gestión de ayudas y subvenciones

**Enunciado / Contexto:** Una Dirección General va a desarrollar AYUDA-NET, un sistema para que los ciudadanos presenten solicitudes a las convocatorias de ayudas y para que el personal las tramite.

Tecnología: PostgreSQL 16, Java 21 con Spring Boot 4 y JPA/Hibernate, servidor Apache Tomcat 11, API REST con JSON, frontend en HTML5, CSS3 y JavaScript, control de versiones con Git siguiendo GitFlow, construcción con Apache Maven e integración continua con Jenkins. Los ciudadanos se identifican con Cl@ve.

Modelo de datos:
• SOLICITANTE (nif PK, nombre, email, provincia)
• CONVOCATORIA (id_conv PK, titulo, fecha_inicio, fecha_fin, importe_total)
• SOLICITUD (id_sol PK, nif FK → SOLICITANTE, id_conv FK → CONVOCATORIA, fecha, importe_solicitado, estado)
• DOCUMENTO (id_doc PK, id_sol FK → SOLICITUD, tipo, hash_sha256, fecha_alta)

Reglas de negocio: un solicitante solo puede presentar una solicitud por convocatoria; el estado de una solicitud solo puede ser PRESENTADA, SUBSANACION, CONCEDIDA o DENEGADA; cada documento pertenece a una única solicitud.

Usted forma parte del equipo técnico del proyecto.

1. La relación entre SOLICITANTE y CONVOCATORIA, tal como está modelada, es:
   - **Respuesta correcta:** Una relación N:M resuelta mediante la tabla SOLICITUD
   - **Clave:** Un solicitante puede presentarse a muchas convocatorias y una convocatoria recibe muchas solicitudes; SOLICITUD actúa como tabla intermedia con atributos propios.
2. Para garantizar que un solicitante presente una sola solicitud por convocatoria, la sentencia adecuada es:
   - **Respuesta correcta:** ALTER TABLE solicitud ADD CONSTRAINT uq_sol UNIQUE (nif, id_conv);
   - **Clave:** La restricción UNIQUE sobre el par (nif, id_conv) impide repetir la combinación; un índice no único no lo impide y una PK sobre nif solo permitiría una solicitud por persona en total.
3. Para limitar los valores posibles de la columna estado, la restricción adecuada es:
   - **Respuesta correcta:** CHECK (estado IN ('PRESENTADA','SUBSANACION','CONCEDIDA','DENEGADA'))
   - **Clave:** CHECK valida el dominio de la columna. Un DEFAULT solo fija el valor inicial y UNIQUE impediría que dos solicitudes compartiesen estado.
4. La consulta que obtiene el número de solicitudes de cada convocatoria, mostrando con 0 las que no tienen ninguna, es:
   - **Respuesta correcta:** SELECT c.id_conv, COUNT(s.id_sol) FROM convocatoria c LEFT JOIN solicitud s ON s.id_conv = c.id_conv GROUP BY c.id_conv;
   - **Clave:** COUNT(columna) no cuenta los NULL que genera el LEFT JOIN, así que devuelve 0. COUNT(*) devolvería 1 en las convocatorias vacías y el JOIN interno las excluiría.
5. Para obtener las convocatorias en las que la suma de importes solicitados supera el importe total disponible se debe usar:
   - **Respuesta correcta:** GROUP BY c.id_conv, c.importe_total HAVING SUM(s.importe_solicitado) > c.importe_total
   - **Clave:** Las condiciones sobre funciones de agregado van en HAVING, después de agrupar; WHERE se evalúa antes de agrupar y no admite agregados.
6. Si la clave ajena id_conv de SOLICITUD se definió sin cláusula ON DELETE y se intenta borrar una convocatoria que tiene solicitudes:
   - **Respuesta correcta:** El SGBD rechaza el borrado por violar la integridad referencial
   - **Clave:** Sin cláusula, el comportamiento por defecto es NO ACTION: el borrado falla. CASCADE o SET NULL deben indicarse expresamente.
7. Si en SOLICITUD se añadiese la columna nombre del solicitante, el diseño:
   - **Respuesta correcta:** Incumpliría la tercera forma normal por la dependencia transitiva id_sol → nif → nombre
   - **Clave:** nombre depende de nif, que no es clave de SOLICITUD. Al cambiar el nombre habría que actualizar varias filas (anomalía de modificación).
8. En JPA, la asociación de la entidad Solicitud con la entidad Solicitante se anota en Solicitud con:
   - **Respuesta correcta:** @ManyToOne y @JoinColumn(name = "nif")
   - **Clave:** Muchas solicitudes pertenecen a un mismo solicitante. En Solicitante podría añadirse el lado inverso con @OneToMany(mappedBy = "solicitante").
9. En Spring Boot, la clase que expone los servicios REST de AYUDA-NET y devuelve directamente JSON se anota con:
   - **Respuesta correcta:** @RestController
   - **Clave:** @RestController combina @Controller y @ResponseBody. @Entity marca entidades JPA y @Repository, componentes de acceso a datos.
10. Siguiendo el estilo REST, el recurso para consultar las solicitudes de un solicitante concreto es:
   - **Respuesta correcta:** GET /solicitantes/{nif}/solicitudes
   - **Clave:** REST usa sustantivos en las URI y el método HTTP indica la acción; los verbos en la URI son un antipatrón.
11. Cuando se crea correctamente una solicitud mediante POST, el código de estado HTTP más adecuado es:
   - **Respuesta correcta:** 201 Created
   - **Clave:** 201 indica que se ha creado un recurso, normalmente con la cabecera Location. 409 sería adecuado si ya existiera una solicitud del mismo NIF para la convocatoria.
12. Para identificar a los ciudadanos con Cl@ve, la integración de AYUDA-NET con la pasarela se basa en el estándar:
   - **Respuesta correcta:** SAML 2.0
   - **Clave:** Cl@ve es la plataforma común de identificación de la AGE y se integra mediante mensajes SAML 2.0, alineados con eIDAS.
13. Para evitar la inyección SQL en la búsqueda de solicitudes por NIF, la medida adecuada es:
   - **Respuesta correcta:** Usar consultas parametrizadas (PreparedStatement o parámetros de JPA)
   - **Clave:** Con parámetros, el dato nunca se interpreta como código SQL. Ocultar errores y usar HTTPS son buenas prácticas, pero no evitan la inyección.
14. Según el RD 1112/2018, el formulario web de solicitud debe cumplir, como mínimo:
   - **Respuesta correcta:** El nivel AA de WCAG 2.1, a través de la norma UNE-EN 301 549
   - **Clave:** La norma UNE-EN 301 549 incorpora los criterios A y AA de WCAG 2.1, exigibles a los sitios web del sector público.
15. Si se añade el atributo required de HTML5 al campo importe del formulario:
   - **Respuesta correcta:** El navegador impide enviarlo vacío, pero el servidor debe validarlo igualmente
   - **Clave:** La validación del cliente mejora la usabilidad, pero se puede saltar fácilmente; la validación en el servidor es obligatoria. Para limitar a números se usa type="number".
16. Con GitFlow, para corregir con urgencia un error detectado en producción se debe:
   - **Respuesta correcta:** Crear una rama hotfix desde la rama principal (main) y fusionarla después en main y en develop
   - **Clave:** Las ramas hotfix parten de la versión en producción y, al cerrarse, se integran en main (con su etiqueta) y en develop.
17. El fichero que define en el repositorio las etapas del pipeline de Jenkins es el:
   - **Respuesta correcta:** Jenkinsfile
   - **Clave:** El pom.xml define la construcción con Maven; el Jenkinsfile, el pipeline como código.
18. La fase del ciclo de vida de Maven que copia el artefacto generado en el repositorio local de la máquina es:
   - **Respuesta correcta:** install
   - **Clave:** package genera el JAR o WAR; deploy lo publica en un repositorio remoto.
19. Para comprobar de forma automatizada que el método que calcula el hash SHA-256 de un documento devuelve el valor esperado se usa:
   - **Respuesta correcta:** Una prueba unitaria con JUnit
   - **Clave:** Las pruebas unitarias verifican unidades aisladas y se ejecutan en cada construcción del pipeline.
20. El comportamiento de una solicitud cambia según su estado (PRESENTADA, SUBSANACION, CONCEDIDA o DENEGADA). El patrón de diseño adecuado para modelarlo es:
   - **Respuesta correcta:** State
   - **Clave:** State encapsula cada estado en una clase y delega en ella el comportamiento, evitando condicionales largos.
21. Al conceder una ayuda hay que cambiar el estado de la solicitud y registrar el importe concedido. Para que no quede una operación a medias:
   - **Respuesta correcta:** Se agrupan ambas operaciones en una transacción que se confirma con COMMIT solo si las dos tienen éxito
   - **Clave:** La atomicidad garantiza que se apliquen las dos o ninguna; ante un error se ejecuta ROLLBACK.
22. En Java, para comprobar si dos objetos String con el NIF tienen el mismo contenido se usa:
   - **Respuesta correcta:** nif1.equals(nif2)
   - **Clave:** == compara referencias, no contenido. compareTo devuelve un entero, no un booleano.
23. La cardinalidad entre SOLICITUD y DOCUMENTO es:
   - **Respuesta correcta:** 1:N, porque una solicitud tiene varios documentos y cada documento pertenece a una sola solicitud
   - **Clave:** Por eso id_sol se propaga como clave ajena a DOCUMENTO.
24. Guardar el hash SHA-256 de cada documento permite comprobar principalmente su:
   - **Respuesta correcta:** Integridad
   - **Clave:** Cualquier cambio en el documento altera el hash. Para la autoría hace falta una firma electrónica.
25. Para indicar que el cuerpo de una petición POST a la API está en formato JSON se usa la cabecera:
   - **Respuesta correcta:** Content-Type: application/json
   - **Clave:** La cabecera Accept indica el formato que el cliente desea recibir.

## [III] Supuesto de Desarrollo · Cita previa en oficinas de atención

**Enunciado / Contexto:** Un organismo con 120 oficinas de atención al público va a sustituir su sistema de cita previa por CITA-WEB.

Tecnología: base de datos Microsoft SQL Server 2022, backend en C# con .NET 10 y ASP.NET Core Web API, acceso a datos con Entity Framework Core, frontend en HTML5, CSS3 y JavaScript, repositorio Git y pipelines en Azure DevOps. El equipo trabaja con Scrum en sprints de dos semanas.

Modelo de datos:
• OFICINA (cod_oficina PK, nombre, provincia, aforo_diario)
• SERVICIO (cod_servicio PK, descripcion, duracion_min)
• CITA (id_cita PK, dni, cod_oficina FK → OFICINA, cod_servicio FK → SERVICIO, fecha_hora, estado)
• EMPLEADO (id_emp PK, nombre, cod_oficina FK → OFICINA, id_jefe FK → EMPLEADO)

Reglas de negocio: un ciudadano no puede tener dos citas a la misma hora; ninguna oficina puede superar su aforo diario; cada oficina ofrece varios servicios y cada servicio se presta en varias oficinas.

Usted forma parte del equipo de desarrollo.

1. La columna id_jefe de EMPLEADO, que referencia a la propia tabla EMPLEADO, representa:
   - **Respuesta correcta:** Una relación reflexiva (recursiva) 1:N de EMPLEADO consigo misma
   - **Clave:** Un jefe dirige a varios empleados y cada empleado tiene, como máximo, un jefe.
2. La consulta que muestra el nombre de cada empleado y el de su jefe, incluidos los empleados sin jefe, es:
   - **Respuesta correcta:** SELECT e.nombre, j.nombre FROM empleado e LEFT JOIN empleado j ON e.id_jefe = j.id_emp;
   - **Clave:** Es una autocombinación con alias. El JOIN interno excluiría a quien no tiene jefe y la condición invertida devolvería los subordinados.
3. En SQL Server, la consulta que devuelve las 5 oficinas con más citas es:
   - **Respuesta correcta:** SELECT TOP (5) cod_oficina, COUNT(*) AS n FROM cita GROUP BY cod_oficina ORDER BY n DESC;
   - **Clave:** TOP es propio de SQL Server (también admite OFFSET ... FETCH). LIMIT es de PostgreSQL o MySQL y ROWNUM, de Oracle.
4. Para impedir que un ciudadano tenga dos citas a la misma hora, la restricción adecuada es:
   - **Respuesta correcta:** UNIQUE (dni, fecha_hora)
   - **Clave:** UNIQUE (dni) impediría tener más de una cita en total, y una PK sobre fecha_hora impediría que dos personas tuvieran cita a la misma hora en todo el sistema.
5. Para impedir en la base de datos que se supere el aforo diario de una oficina en SQL Server se puede usar:
   - **Respuesta correcta:** Un disparador AFTER INSERT o INSTEAD OF INSERT sobre CITA que compruebe el aforo y deshaga la operación si se supera
   - **Clave:** SQL Server no tiene disparadores BEFORE ni de fila: sus disparadores DML son AFTER o INSTEAD OF y trabajan con las pseudotablas inserted y deleted.
6. Las consultas más frecuentes buscan citas por oficina y fecha. Para acelerarlas conviene crear:
   - **Respuesta correcta:** CREATE INDEX ix_cita ON cita (cod_oficina, fecha_hora);
   - **Clave:** Un índice compuesto con la columna de igualdad primero (cod_oficina) y después la de rango (fecha_hora) sirve a ambas condiciones.
7. En Entity Framework Core, la clase que representa la sesión con la base de datos y permite consultar y guardar entidades es:
   - **Respuesta correcta:** DbContext
   - **Clave:** Cada DbSet<T> del contexto representa una tabla; SaveChanges() persiste los cambios.
8. Para trasladar al esquema de SQL Server los cambios del modelo de clases se utilizan:
   - **Respuesta correcta:** Las migraciones de Entity Framework Core (dotnet ef migrations add y database update)
   - **Clave:** Las migraciones generan y aplican de forma versionada los cambios del esquema.
9. En la inyección de dependencias de ASP.NET Core, el servicio que debe crearse una vez por cada petición HTTP se registra con:
   - **Respuesta correcta:** AddScoped
   - **Clave:** Singleton crea una instancia para toda la aplicación y Transient, una cada vez que se solicita. El DbContext se registra normalmente como Scoped.
10. En C#, un método asíncrono que usa await y devuelve un resultado debe declarar como tipo de retorno:
   - **Respuesta correcta:** Task<T>
   - **Clave:** async void solo se recomienda para manejadores de eventos; Future<T> es de Java.
11. Para cambiar únicamente el estado de una cita existente, la operación REST más adecuada es:
   - **Respuesta correcta:** PATCH /citas/{id}
   - **Clave:** PATCH aplica una modificación parcial; PUT sustituiría la representación completa y POST /citas crearía una cita nueva.
12. Si por un fallo de red la aplicación repite la petición DELETE /citas/{id}, el estado final del servidor:
   - **Respuesta correcta:** Es el mismo que con una sola petición, porque DELETE es idempotente
   - **Clave:** La segunda petición puede responder 404, pero el estado del servidor no cambia.
13. Para que los lectores de pantalla anuncien el mensaje «Cita confirmada» que aparece sin recargar la página se usa:
   - **Respuesta correcta:** Una región con aria-live="polite"
   - **Clave:** Las regiones vivas ARIA anuncian los cambios dinámicos; el color no puede ser el único medio de transmitir información.
14. Para evitar que un programa automatizado acapare todas las citas disponibles conviene:
   - **Respuesta correcta:** Limitar el número de peticiones por cliente (rate limiting) y detectar patrones automatizados
   - **Clave:** La limitación de peticiones protege la disponibilidad del servicio. ASP.NET Core incluye un middleware de rate limiting.
15. Para evitar ataques XSS al mostrar en la página el nombre que introdujo el ciudadano se debe:
   - **Respuesta correcta:** Codificar la salida según el contexto (por ejemplo, HTML encoding) antes de insertarla
   - **Clave:** Razor codifica la salida por defecto. En JavaScript conviene usar textContent en lugar de innerHTML.
16. En Scrum, quien ordena y prioriza el Product Backlog de CITA-WEB es:
   - **Respuesta correcta:** El Product Owner
   - **Clave:** El Product Owner es responsable de maximizar el valor del producto y gestionar el Product Backlog.
17. El evento de Scrum en el que el equipo analiza cómo ha trabajado y acuerda mejoras para el siguiente sprint es:
   - **Respuesta correcta:** La Sprint Retrospective
   - **Clave:** En la Sprint Review se inspecciona el incremento con los interesados; la Retrospective se centra en el proceso.
18. El servicio de Azure DevOps que permite automatizar la compilación, las pruebas y el despliegue es:
   - **Respuesta correcta:** Azure Pipelines
   - **Clave:** Boards gestiona el trabajo, Repos los repositorios Git y Artifacts los paquetes.
19. Para representar el orden temporal de los mensajes entre el ciudadano, la API y la base de datos al reservar una cita se usa el diagrama UML de:
   - **Respuesta correcta:** Secuencia
   - **Clave:** El diagrama de secuencia es de interacción y muestra las líneas de vida y los mensajes ordenados en el tiempo.
20. Dos ciudadanos intentan reservar a la vez el último hueco libre de una oficina. Para evitar que ambos lo obtengan:
   - **Respuesta correcta:** Se usa una transacción con un nivel de aislamiento o un bloqueo que impida que las dos reservas lean el mismo hueco libre, por ejemplo SERIALIZABLE
   - **Clave:** Es una condición de carrera. Con un aislamiento insuficiente, ambas transacciones leen el hueco libre y lo reservan.
21. En C# con LINQ, para obtener las citas de hoy de una colección citas se escribe:
   - **Respuesta correcta:** citas.Where(c => c.FechaHora.Date == DateTime.Today)
   - **Clave:** Where filtra elementos; Select proyecta y aquí devolvería una colección de booleanos.
22. Para ofrecer a la unidad de estadística el número de citas por oficina sin darle acceso al DNI se crea:
   - **Respuesta correcta:** CREATE VIEW v_citas AS SELECT cod_oficina, COUNT(*) AS total FROM cita GROUP BY cod_oficina;
   - **Clave:** Una vista limita las columnas y filas visibles; después se concede SELECT sobre la vista, no sobre la tabla.
23. Para reflejar que cada oficina ofrece varios servicios y cada servicio se presta en varias oficinas, el modelo debe incluir:
   - **Respuesta correcta:** Una tabla intermedia OFICINA_SERVICIO con las claves de ambas
   - **Clave:** Es una relación N:M independiente de las citas: una oficina puede ofrecer un servicio aunque todavía no tenga citas de ese servicio.
24. La cookie de sesión de los empleados de CITA-WEB debe llevar los atributos:
   - **Respuesta correcta:** Secure, HttpOnly y SameSite
   - **Clave:** Secure la limita a HTTPS, HttpOnly impide leerla desde JavaScript y SameSite mitiga el CSRF.
25. La especificación que se usará para documentar la API de CITA-WEB de forma estándar y legible por máquina es:
   - **Respuesta correcta:** OpenAPI (Swagger)
   - **Clave:** WSDL describe servicios SOAP. ASP.NET Core puede generar la descripción OpenAPI automáticamente.

## [IV] Supuesto de Sistemas · Migración de una sede ministerial

**Enunciado / Contexto:** Una Subdirección General con 180 puestos renueva su infraestructura.

Situación de partida:
• Dos servidores físicos con Windows Server 2022 que se virtualizarán, en un dominio de Active Directory.
• Un NAS para ficheros y copias de seguridad.
• Una red plana 192.168.10.0/24, sin segmentar, con switches Cisco gestionables.
• Una única conexión a Internet con un cortafuegos.

Se pide:
• Segmentar la red en VLAN y dar redundancia a la puerta de enlace con dos switches de capa 3.
• Asegurar las copias frente a ransomware.
• Publicar una aplicación web para la ciudadanía.
• Permitir el teletrabajo de 60 personas.
• Cumplir el ENS en categoría MEDIA.

Usted es técnico del área de sistemas y comunicaciones.

1. Un mismo cable une dos switches y debe transportar las VLAN 10, 20 y 99. ¿Cómo se configura el puerto en cada extremo?
   - **Respuesta correcta:** switchport mode trunk
   - **Clave:** Un enlace troncal lleva varias VLAN y etiqueta las tramas con 802.1Q. Un puerto de acceso pertenece a una sola VLAN, así que no admite una lista.
2. Divide 192.168.10.0/24 así: 100 puestos, 50 teléfonos, 25 servidores y 10 equipos de gestión. Asignando las subredes de mayor a menor, ¿cuál corresponde a los servidores?
   - **Respuesta correcta:** 192.168.10.192/27
   - **Clave:** VLSM: puestos, /25 (.0 a .127); teléfonos, /26 (.128 a .191); servidores, /27 (.192 a .223, 30 equipos); gestión, /28 (.224 a .239, 14 equipos). Una /28 no llega a 25.
3. ¿Cuál es la dirección de difusión de la subred de teléfonos, 192.168.10.128/26?
   - **Respuesta correcta:** 192.168.10.191
   - **Clave:** Una /26 avanza de 64 en 64: 128 + 64 − 1 = 191. La .190 es el último teléfono posible y la .192, la red siguiente.
4. Los equipos de la VLAN 10 deben llegar a los de la VLAN 20 a través de un switch de capa 3. ¿Qué hay que configurar en él?
   - **Respuesta correcta:** ip routing y una interfaz virtual (SVI) con dirección IP en cada VLAN
   - **Clave:** La IP de cada SVI es la puerta de enlace de su VLAN, e ip routing activa el encaminamiento. ip default-gateway solo sirve para administrar un switch de capa 2.
5. En los servidores se instalará el rol de Hyper-V. ¿Qué tipo de hipervisor es?
   - **Respuesta correcta:** De tipo 1
   - **Clave:** Al activar Hyper-V, el hipervisor queda directamente sobre el hardware y el propio Windows pasa a ejecutarse en la partición principal. Es el error habitual: parece de tipo 2 y es de tipo 1.
6. La aplicación web para la ciudadanía consulta una base de datos interna. ¿Cuál es la ubicación adecuada?
   - **Respuesta correcta:** El servidor web en la DMZ y la base de datos en la red interna, abriendo solo el puerto necesario entre los dos
   - **Clave:** En la DMZ va solo lo expuesto a Internet. Si comprometen el servidor web, el cortafuegos interno todavía protege los datos.
7. Un análisis del servidor web indica que acepta TLS 1.0, 1.1, 1.2 y 1.3. ¿Qué debe hacer?
   - **Respuesta correcta:** Desactivar TLS 1.0 y 1.1
   - **Clave:** El CCN admite TLS 1.2 como mínimo y recomienda TLS 1.3. Dejar activas las versiones antiguas permite forzar una negociación a la baja (downgrade).
8. 60 personas teletrabajarán con portátiles de la organización. ¿Qué solución cumple mejor los requisitos de seguridad?
   - **Respuesta correcta:** VPN de acceso remoto con autenticación multifactor
   - **Clave:** La VPN de sitio a sitio une redes, no personas. Cambiar el puerto de RDP no lo protege y PPTP está roto criptográficamente.
9. ¿Qué cabecera obliga al navegador a usar siempre HTTPS con el portal durante el tiempo indicado?
   - **Respuesta correcta:** Strict-Transport-Security
   - **Clave:** Es HSTS: con max-age, el navegador recuerda que debe usar HTTPS. Content-Security-Policy limita de dónde se cargan los recursos; la de Access-Control es de CORS, y X-Content-Type-Options evita que el navegador adivine el tipo de contenido.
10. Hay copia completa el domingo por la noche y diferencial cada noche de lunes a sábado. El servidor falla el jueves a mediodía. ¿Qué hay que restaurar?
   - **Respuesta correcta:** La completa del domingo y la diferencial del miércoles
   - **Clave:** La del jueves aún no se ha hecho: el fallo es a mediodía. Cada diferencial acumula todo lo cambiado desde la completa, así que basta la última. Con incrementales harían falta las tres.
11. El ransomware cifró también las copias que estaban en el NAS. ¿Qué medida lo habría evitado?
   - **Respuesta correcta:** Mantener una copia inmutable o desconectada de la red
   - **Clave:** Es el «1» añadido en la regla 3-2-1-1-0. RAID protege del fallo de un disco, no del cifrado: replica también los ficheros dañados.
12. Un sistema tiene confidencialidad en nivel BAJO, integridad en MEDIO, disponibilidad en MEDIO, y autenticidad y trazabilidad en BAJO. ¿Qué categoría le corresponde en el ENS?
   - **Respuesta correcta:** MEDIA
   - **Clave:** La categoría es la del nivel más alto alcanzado por cualquiera de sus dimensiones (RD 311/2022, anexo I). Aquí es MEDIO, luego categoría MEDIA.
13. Se quieren relacionar los registros de los servidores, el cortafuegos y los puestos para detectar ataques. ¿Qué herramienta corresponde?
   - **Respuesta correcta:** SIEM
   - **Clave:** El SIEM centraliza y correlaciona registros de muchas fuentes. El EDR vigila cada puesto, el WAF filtra el tráfico de una aplicación web y el DLP evita fugas de datos.
14. Desde ayer, varios puestos no pueden iniciar sesión en el dominio y su reloj va 12 minutos adelantado. ¿Cuál es la causa?
   - **Respuesta correcta:** Kerberos rechaza desfases de más de 5 minutos con el controlador de dominio
   - **Clave:** 5 minutos es la tolerancia por defecto. Se corrige sincronizando con w32tm /resync y revisando que el emulador de PDC tome la hora de una fuente NTP fiable.
15. Se quiere que un puerto del switch solo dé acceso a la red cuando el usuario o el equipo se autentique. ¿Qué papel tiene el switch en 802.1X?
   - **Respuesta correcta:** Autenticador
   - **Clave:** El suplicante es el equipo que pide acceso; el switch es el autenticador, que abre o cierra el puerto; y el servidor de autenticación, normalmente RADIUS, es quien decide.
16. Los dos switches de capa 3, uno de Cisco y otro de un fabricante distinto, deben compartir la puerta de enlace virtual de cada VLAN. ¿Qué protocolo se usa?
   - **Respuesta correcta:** VRRP
   - **Clave:** VRRP es el estándar abierto (RFC 9568). HSRP y GLBP son de Cisco. LACP agrega enlaces: no da redundancia de puerta de enlace.
17. Varios servicios del dominio se ejecutan con una cuenta cuya contraseña no se cambia desde hace años. ¿Qué solución ofrece Active Directory?
   - **Respuesta correcta:** Cuentas de servicio administradas de grupo (gMSA)
   - **Clave:** Con una gMSA, el dominio genera y cambia la contraseña (cada 30 días por defecto) y nadie tiene que conocerla. LAPS gestiona la del administrador local de cada equipo.
18. Una carpeta del servidor de ficheros tiene «Control total» para Todos en el recurso compartido y «Lectura» para el grupo Consulta en NTFS. ¿Qué puede hacer por red un miembro de Consulta?
   - **Respuesta correcta:** Solo leer
   - **Clave:** Entre el permiso del recurso compartido y el NTFS se aplica el más restrictivo. En local, sin pasar por la red, solo cuenta el NTFS.
19. WSUS distribuye las actualizaciones de Windows en la red local. ¿Cuál es su situación?
   - **Respuesta correcta:** En desuso: sigue funcionando y con soporte en Windows Server 2025, pero sin novedades
   - **Clave:** Microsoft anunció que está en desuso en septiembre de 2024 y recomienda Intune, Windows Autopatch y Azure Update Manager. MECM (antes SCCM) usa WSUS por debajo.
20. La aplicación sufre un incidente de seguridad con impacto significativo. ¿A quién debe notificarlo la Subdirección General según el ENS?
   - **Respuesta correcta:** Al Centro Criptológico Nacional, a través del CCN-CERT
   - **Clave:** Las entidades públicas notifican al CCN (artículo 33). Al INCIBE-CERT notifican las empresas que les prestan servicios. A la AEPD, solo si hay una brecha de datos personales con riesgo.
21. En el switch principal se ejecuta «standby 10 priority 110», pero al volver de una avería no recupera el papel activo. ¿Qué falta?
   - **Respuesta correcta:** standby 10 preempt
   - **Clave:** En HSRP, la prioridad más alta gana, pero no desplaza al router que ya está activo si no se configura preempt. En VRRP ese comportamiento viene activado.
22. Para volver a un punto anterior se piensa guardar meses de instantáneas (snapshots) de las máquinas virtuales. ¿Por qué no sustituyen a las copias?
   - **Respuesta correcta:** Porque dependen del disco original y suelen estar en el mismo almacenamiento
   - **Clave:** Si se pierde el almacenamiento, se pierden también. Además, mantenerlas mucho tiempo ocupa espacio y reduce el rendimiento. Sirven para volver atrás tras un cambio, no como copia.
23. ¿Qué orden de Cisco permite que la red de puestos, 192.168.10.0/25, acceda solo por HTTPS al servidor 192.168.10.200?
   - **Respuesta correcta:** permit tcp 192.168.10.0 0.0.0.127 host 192.168.10.200 eq 443
   - **Clave:** Las ACL usan la máscara invertida: /25 es 0.0.0.127. El orden es protocolo, origen, destino y puerto. Con «ip» no se pueden indicar puertos. El resto queda bloqueado por el deny implícito.
24. Tras segmentar la red, los puestos de la VLAN 10 reciben direcciones 169.254.x.x. El servidor DHCP está en la VLAN 20. ¿Qué falta?
   - **Respuesta correcta:** ip helper-address en la interfaz de la VLAN 10
   - **Clave:** La petición DHCP es una difusión y no pasa de una VLAN a otra. El agente de retransmisión se configura donde están los clientes y la reenvía al servidor como unidifusión.
25. Se copian los datos al servidor nuevo con «robocopy D:\Datos \\srv2\Datos /MIR». ¿Qué efecto tiene /MIR?
   - **Respuesta correcta:** Deja el destino idéntico al origen y borra lo que sobre en él
   - **Clave:** /MIR equivale a /E más /PURGE. Si se ejecuta con el origen y el destino cambiados, se pierden datos. Para copiar los permisos hace falta /SEC, y /COPYALL para todo.

## [IV] Supuesto de Sistemas · Renovación del CPD de un organismo autónomo

**Enunciado / Contexto:** Un organismo autónomo con 400 empleados renueva su CPD y su red.

Situación prevista:
• Direccionamiento interno 10.20.0.0/16, que se dividirá en subredes iguales de al menos 500 equipos cada una (una por planta y por tipo de dispositivo).
• Servidores Red Hat Enterprise Linux 9 virtualizados, con una base de datos PostgreSQL 16 para la aplicación de gestión.
• Portal web de la sede electrónica desplegado en contenedores sobre un clúster Kubernetes.
• Servidor Postfix que envía las notificaciones del portal con el dominio del organismo.
• Red Wi-Fi corporativa para empleados y otra para visitantes.
• Monitorización centralizada con SNMP y Zabbix, y administración remota de los servidores.
• Los sistemas están en la categoría MEDIA del ENS y el responsable de la aplicación exige un RPO de 1 hora.

Usted es técnico del área de sistemas y comunicaciones.

1. La máscara más ajustada para que cada subred admita al menos 500 equipos es:
   - **Respuesta correcta:** /23
   - **Clave:** Una /23 ofrece 2⁹ − 2 = 510 direcciones de equipo; una /24 solo 254, y una /22 (1022) desaprovecharía direcciones.
2. El número de subredes /23 que se pueden obtener de 10.20.0.0/16 es:
   - **Respuesta correcta:** 128
   - **Clave:** Se toman 7 bits para subred (de /16 a /23): 2⁷ = 128.
3. La dirección de difusión de la subred 10.20.2.0/23 es:
   - **Respuesta correcta:** 10.20.3.255
   - **Clave:** La subred abarca de 10.20.2.0 a 10.20.3.255; 10.20.3.254 es el último equipo utilizable.
4. El gestor de paquetes de Red Hat Enterprise Linux 9 es:
   - **Respuesta correcta:** dnf
   - **Clave:** apt es de Debian y Ubuntu, y zypper de SUSE. En RHEL 9, yum es un alias de dnf.
5. El cortafuegos local que incluye por defecto RHEL 9 se administra con:
   - **Respuesta correcta:** firewalld, mediante firewall-cmd
   - **Clave:** ufw es habitual en Ubuntu, pf en BSD y netsh en Windows.
6. El modo de SELinux que registra las infracciones de la política pero no las bloquea es:
   - **Respuesta correcta:** Permissive
   - **Clave:** Targeted es el nombre de la política por defecto, no un modo. Se consulta con getenforce.
7. La herramienta de PostgreSQL que realiza una copia lógica (exportación) de una base de datos es:
   - **Respuesta correcta:** pg_dump
   - **Clave:** pg_basebackup hace copias físicas del clúster; RMAN es de Oracle y mysqldump, de MySQL.
8. Para poder recuperar PostgreSQL a un momento concreto (PITR) se necesita:
   - **Respuesta correcta:** Una copia base física y el archivado continuo de los ficheros WAL
   - **Clave:** Se restaura la copia base y se reaplican los WAL archivados hasta el instante deseado.
9. Si la base de datos se copia solo cada noche a las 02:00 y se exige un RPO de 1 hora:
   - **Respuesta correcta:** No se cumple el RPO; hay que hacer copias o replicar los cambios, como mínimo, cada hora
   - **Clave:** Con copia nocturna se podrían perder hasta 24 horas de datos. Que la restauración tarde menos de una hora tiene que ver con el RTO, no con el RPO.
10. El objeto de Kubernetes que mantiene en ejecución el número deseado de réplicas del portal y permite actualizarlas de forma progresiva es:
   - **Respuesta correcta:** Deployment
   - **Clave:** Un Service da un punto de acceso estable a los pods y un ConfigMap guarda configuración no sensible.
11. La contraseña de acceso a PostgreSQL que usan los pods del portal debe guardarse en:
   - **Respuesta correcta:** Un Secret, con cifrado en reposo habilitado en el clúster
   - **Clave:** Por defecto los Secrets solo se codifican en Base64, por lo que conviene cifrar etcd o usar un gestor de secretos externo.
12. Para autorizar al servidor Postfix a enviar correo en nombre del dominio del organismo se publica en el DNS:
   - **Respuesta correcta:** Un registro TXT con la política SPF
   - **Clave:** El registro MX indica quién recibe el correo, no quién puede enviarlo. Conviene completarlo con DKIM y DMARC.
13. Para que Zabbix reciba un aviso inmediato cuando un switch detecta la caída de un puerto se configura en el switch:
   - **Respuesta correcta:** El envío de traps SNMP al servidor de monitorización
   - **Clave:** El trap lo envía el agente por iniciativa propia, sin esperar a la siguiente consulta periódica.
14. La seguridad adecuada para la Wi-Fi de los empleados es:
   - **Respuesta correcta:** WPA3-Enterprise con autenticación 802.1X contra un servidor RADIUS
   - **Clave:** El modo Enterprise autentica a cada usuario o equipo y permite revocar el acceso individualmente.
15. La Wi-Fi de visitantes debe configurarse:
   - **Respuesta correcta:** Con un SSID propio en una VLAN aislada que solo permita salir a Internet
   - **Clave:** Se separa por completo de la red interna y conviene activar el aislamiento entre clientes.
16. La forma adecuada de administrar remotamente los servidores Linux es:
   - **Respuesta correcta:** SSH con autenticación por clave pública y sin acceso directo de root
   - **Clave:** Telnet y FTP envían las credenciales en claro. Se desactiva PermitRootLogin y se usa sudo.
17. El equipo único, controlado y auditado desde el que los administradores acceden a los servidores se denomina:
   - **Respuesta correcta:** Bastión (jump host)
   - **Clave:** Concentra y registra los accesos administrativos y reduce la superficie de ataque.
18. Para detectar modificaciones no autorizadas en los binarios y en la configuración de los servidores se usa:
   - **Respuesta correcta:** Una herramienta de control de integridad de ficheros, como AIDE
   - **Clave:** AIDE calcula y compara periódicamente los hashes de los ficheros con una base de referencia.
19. Para identificar la sede electrónica y cifrar sus comunicaciones, la Ley 40/2015 prevé el uso de:
   - **Respuesta correcta:** Certificados cualificados de autenticación de sitio web
   - **Clave:** El sello electrónico se usa para firmar en la actuación administrativa automatizada, no para identificar la sede.
20. Para aumentar el ancho de banda y la redundancia entre los switches de núcleo y de planta se configura:
   - **Respuesta correcta:** Una agregación de varios enlaces con LACP (IEEE 802.1AX, antes 802.3ad)
   - **Clave:** LACP une varios enlaces físicos en uno lógico; si cae uno, el resto sigue funcionando.
21. En los servidores web del portal se deben permitir únicamente las versiones del protocolo:
   - **Respuesta correcta:** TLS 1.2 y TLS 1.3
   - **Clave:** SSL 3.0, TLS 1.0 y TLS 1.1 están obsoletos e incluyen algoritmos inseguros.
22. La función del switch que impide que un servidor DHCP no autorizado reparta direcciones en la red es:
   - **Respuesta correcta:** DHCP snooping
   - **Clave:** Solo se aceptan respuestas DHCP en los puertos marcados como de confianza.
23. Para los discos del servidor de base de datos, con muchas escrituras y necesidad de redundancia, el nivel RAID más adecuado es:
   - **Respuesta correcta:** RAID 10
   - **Clave:** RAID 10 combina espejo y distribución. RAID 5 penaliza las escrituras por el cálculo de paridad y RAID 0 no tiene redundancia.
24. Para consultar en RHEL 9 los registros de un servicio gestionado por systemd se usa:
   - **Respuesta correcta:** journalctl -u nombre_servicio
   - **Clave:** dmesg muestra los mensajes del núcleo y con -c, además, los borra.
25. El tamaño de prefijo recomendado para una subred de área local en IPv6 es:
   - **Respuesta correcta:** /64
   - **Clave:** La autoconfiguración SLAAC necesita un prefijo /64. Un /48 suele asignarse a una sede completa.

## [IV] Supuesto de Sistemas · Delegación con dos sedes, teletrabajo e incidente de ransomware

**Enunciado / Contexto:** Una Delegación con 300 empleados trabaja en dos sedes, Madrid y Toledo, unidas a través de Internet.

Infraestructura:
• Dominio de Active Directory con controladores de dominio Windows Server 2022 en ambas sedes y puestos Windows 11. Cada sede es una unidad organizativa (UO) distinta.
• 60 portátiles para teletrabajo.
• Clúster Hyper-V de tres nodos en Madrid con almacenamiento compartido iSCSI.
• Correo electrónico contratado como servicio en la nube (SaaS).
• Telefonía IP en ambas sedes.
• Los sistemas están en la categoría MEDIA del ENS.

La semana pasada un puesto de Toledo cifró varias carpetas compartidas tras abrir un adjunto malicioso. La Dirección le encarga revisar la arquitectura y la respuesta ante incidentes.

Usted es técnico de sistemas de la Delegación.

1. Para aplicar una configuración común solo a los equipos de la sede de Toledo se usa:
   - **Respuesta correcta:** Una directiva de grupo (GPO) vinculada a la UO de Toledo
   - **Clave:** Las GPO se vinculan a sitios, dominios o UO y se heredan por las UO inferiores.
2. Para cifrar el disco completo de los portátiles con Windows 11 se usa:
   - **Respuesta correcta:** BitLocker con protector TPM (y, preferiblemente, PIN de arranque)
   - **Clave:** EFS cifra ficheros individuales; FileVault es de macOS y LUKS, de Linux.
3. El rol FSMO que actúa como fuente de hora de referencia del dominio de Active Directory es el:
   - **Respuesta correcta:** Emulador de PDC
   - **Clave:** Los demás controladores y los equipos sincronizan la hora en jerarquía hasta el emulador de PDC, que debe tomarla de una fuente NTP fiable.
4. El protocolo de autenticación principal en un dominio de Active Directory es:
   - **Respuesta correcta:** Kerberos
   - **Clave:** NTLM se mantiene por compatibilidad y conviene restringirlo.
5. Para que las máquinas virtuales puedan moverse entre los nodos del clúster Hyper-V, sus discos se ubican en:
   - **Respuesta correcta:** Volúmenes compartidos de clúster (CSV) sobre el almacenamiento iSCSI
   - **Clave:** Los CSV permiten que todos los nodos accedan a la vez al mismo volumen, lo que hace posible la migración en vivo.
6. El puerto TCP que utiliza por defecto el protocolo iSCSI es el:
   - **Respuesta correcta:** 3260
   - **Clave:** 445 es SMB, 2049 NFS y 21 FTP.
7. Para tener la certeza de que las copias de seguridad permiten recuperar los datos se debe:
   - **Respuesta correcta:** Hacer pruebas periódicas de restauración
   - **Clave:** Una copia que nunca se ha restaurado no garantiza la recuperación.
8. Para unir de forma segura las redes de Madrid y Toledo a través de Internet se configura:
   - **Respuesta correcta:** Una VPN IPsec de sitio a sitio entre los cortafuegos de ambas sedes
   - **Clave:** La VPN de sitio a sitio es transparente para los puestos; GRE por sí solo no cifra.
9. Para que solo los portátiles gestionados, actualizados y con el antivirus activo accedan a la red corporativa se usa:
   - **Respuesta correcta:** Un control de acceso a la red (NAC) con comprobación de postura
   - **Clave:** El NAC evalúa el estado del equipo antes de permitir el acceso o lo envía a una red de remediación.
10. En el correo contratado como SaaS, el organismo sigue siendo responsable de:
   - **Respuesta correcta:** La gestión de identidades y accesos y la protección de sus datos
   - **Clave:** Es el modelo de responsabilidad compartida: el proveedor gestiona la infraestructura y la aplicación, y el cliente, sus usuarios, configuración y datos.
11. Para que los servidores de destino rechacen el correo que suplanta el dominio y no supera SPF ni DKIM se publica:
   - **Respuesta correcta:** Una política DMARC con p=reject
   - **Clave:** p=none solo supervisa. ~all es un «fallo suave» que no obliga a rechazar.
12. La primera medida ante el puesto infectado de Toledo es:
   - **Respuesta correcta:** Aislarlo de la red para contener la propagación, conservando las evidencias
   - **Clave:** Primero se contiene. Formatear destruye evidencias y pagar no garantiza la recuperación.
13. Tras detectar y analizar el incidente, ¿qué fases siguen en el ciclo clásico de respuesta (NIST SP 800-61, revisión 2)?
   - **Respuesta correcta:** Contención, erradicación y recuperación
   - **Clave:** Ciclo clásico: preparación; detección y análisis; contención, erradicación y recuperación; y actividad posterior al incidente. La revisión 3, de abril de 2025, ya no lo presenta así: lo reorganiza con las funciones del marco CSF 2.0 (gobernar, identificar, proteger, detectar, responder y recuperar).
14. La solución de Microsoft que asigna a cada equipo una contraseña distinta y rotada para la cuenta de administrador local es:
   - **Respuesta correcta:** Windows LAPS
   - **Clave:** Evita que una misma contraseña de administrador local permita moverse lateralmente por toda la red.
15. El protocolo de señalización que utilizan habitualmente los teléfonos IP para establecer las llamadas es:
   - **Respuesta correcta:** SIP
   - **Clave:** RTP transporta la voz una vez establecida la llamada; H.264 es un códec de vídeo.
16. Para alimentar los teléfonos IP a través del propio cable de red se necesitan switches con:
   - **Respuesta correcta:** PoE (IEEE 802.3af/at)
   - **Clave:** PoE evita instalar un transformador para cada teléfono.
17. Para que la calidad de las llamadas no empeore cuando la red está cargada se debe:
   - **Respuesta correcta:** Marcar el tráfico de voz con DSCP EF y darle prioridad (QoS)
   - **Clave:** EF (Expedited Forwarding) es el marcado habitual para la voz; también se suele separar en una VLAN de voz.
18. Para que los usuarios accedan a la intranet con el nombre intranet.delegacion.local apuntando a otro nombre DNS existente se crea un registro:
   - **Respuesta correcta:** CNAME
   - **Clave:** CNAME define un alias. PTR se usa en la resolución inversa y AAAA asocia un nombre a una dirección IPv6.
19. Un puesto de Toledo tiene la dirección 169.254.23.10 y no navega. Lo más probable es que:
   - **Respuesta correcta:** No haya obtenido dirección del servidor DHCP y se haya autoconfigurado (APIPA)
   - **Clave:** El rango 169.254.0.0/16 es de autoconfiguración de enlace local.
20. El comando de Windows que muestra los saltos hasta un servidor de la sede de Madrid es:
   - **Respuesta correcta:** tracert
   - **Clave:** nslookup consulta el DNS, netstat muestra las conexiones y arp -a la caché ARP.
21. Para aplicar de inmediato en un equipo los cambios de las directivas de grupo se ejecuta:
   - **Respuesta correcta:** gpupdate /force
   - **Clave:** Por defecto las GPO se refrescan cada 90 minutos con un desfase aleatorio de hasta 30.
22. La cuenta de administrador del dominio debe utilizarse:
   - **Respuesta correcta:** Solo para tareas de administración del dominio, desde equipos dedicados, y nunca para navegar ni leer el correo
   - **Clave:** Separar cuentas y usar estaciones de administración seguras limita el robo de credenciales privilegiadas.
23. Para poder levantar en Toledo las máquinas virtuales críticas si se pierde el CPD de Madrid se puede usar:
   - **Respuesta correcta:** Réplica de Hyper-V hacia un servidor de la sede de Toledo
   - **Clave:** La réplica mantiene copias casi actualizadas en otro emplazamiento. Las instantáneas y el RAID no protegen frente a la pérdida del CPD.
24. Los inicios de sesión fallidos en Windows (evento 4625) se consultan en el registro del Visor de eventos llamado:
   - **Respuesta correcta:** Seguridad
   - **Clave:** El registro de Seguridad recoge los eventos de auditoría, como el 4624 (inicio de sesión correcto) y el 4625 (fallido).
25. Para que los técnicos administren los servidores por escritorio remoto desde su casa se debe:
   - **Respuesta correcta:** Acceder a través de la VPN con MFA o de una pasarela de escritorio remoto, sin exponer el puerto 3389 a Internet
   - **Clave:** Cambiar el puerto no aporta seguridad real; RDP expuesto es una de las vías de entrada más habituales del ransomware.

## [IV] Supuesto de Sistemas · Operación diaria de un CPD mixto

**Enunciado / Contexto:** La Subdirección General de Tecnologías de la Información de un Ministerio opera su CPD con personal propio.

Servidores:
• web01: Red Hat Enterprise Linux 9, con Nginx como proxy inverso y varios contenedores Docker.
• db01: Red Hat Enterprise Linux 9, con PostgreSQL 16 y los datos en LVM con XFS.
• mail01: Red Hat Enterprise Linux 9, con Postfix.
• dc01 y dc02: Windows Server 2022, controladores del único dominio.
• iis01: Windows Server 2022, con IIS 10.

Red:
• Red interna 10.40.32.0/20, para usuarios (VLAN 10) y servidores (VLAN 20).
• DMZ 172.20.8.64/27, donde está web01.
• Conmutadores Cisco IOS 15.x.

Todos los servidores Linux tienen SELinux en modo enforcing y firewalld activo. Los sistemas son de categoría MEDIA según el ENS.

Usted forma parte del equipo de Sistemas y Comunicaciones y debe resolver las tareas e incidencias siguientes.

1. Se quiere dividir la red interna 10.40.32.0/20 en subredes /23. ¿Cuántas se obtienen y cuántos equipos admite cada una?
   - **Respuesta correcta:** 8 subredes de 510 equipos
   - **Clave:** De /20 a /23 hay 3 bits: 2³ = 8 subredes. Quedan 9 bits de equipo: 2⁹ − 2 = 510.
2. La puerta de enlace de la DMZ debe ser la última dirección utilizable de la red 172.20.8.64/27. ¿Cuál es?
   - **Respuesta correcta:** 172.20.8.94
   - **Clave:** Con /27 el bloque es de 32 direcciones: de la .64 a la .95. La .95 es la de difusión, así que la última utilizable es la .94.
3. En web01, el usuario auditor debe poder leer app.log sin cambiar su propietario, su grupo ni los permisos del resto de usuarios. ¿Qué orden lo consigue?
   - **Respuesta correcta:** setfacl -m u:auditor:r app.log
   - **Clave:** Una ACL añade un permiso para un usuario concreto. setfacl -x la elimina, chmod o+r abre la lectura a todos y chown cambia el propietario. Comprobado en Linux.
4. Se necesitan solo los mensajes de error, o más graves, que ha generado el servicio nginx hoy. ¿Qué orden es la adecuada?
   - **Respuesta correcta:** journalctl -u nginx --since today -p err
   - **Clave:** -u filtra por unidad, --since por fecha y -p por prioridad: err incluye también crit, alert y emerg. -k muestra los mensajes del núcleo.
5. En db01, el guion /opt/copia.sh debe ejecutarse de lunes a viernes a las 23:30. ¿Qué línea hay que poner en el crontab?
   - **Respuesta correcta:** 30 23 * * 1-5 /opt/copia.sh
   - **Clave:** El orden es minuto, hora, día del mes, mes y día de la semana. La tercera forma lo ejecutaría los días 1 a 5 de cada mes y la cuarta, de enero a mayo.
6. El disco de db01 se está llenando. ¿Qué orden localiza en /var/log los ficheros de más de 100 MB que llevan más de 30 días sin modificarse?
   - **Respuesta correcta:** find /var/log -type f -size +100M -mtime +30
   - **Clave:** El signo + significa «más de» y el −, «menos de». -mtime mira la modificación y -atime, el acceso. Comprobado en Linux.
7. Nginx actúa como proxy inverso en web01 y devuelve un error 502. El registro indica «permission denied» al conectar con la aplicación, que responde bien en local. ¿Cuál es la solución adecuada?
   - **Respuesta correcta:** setsebool -P httpd_can_network_connect on
   - **Clave:** SELinux impide por defecto que el servidor web abra conexiones de red. Se activa el booleano, y -P lo hace permanente. restorecon corrige contextos de ficheros, que aquí no son el problema.
8. En db01 se ha añadido una regla con firewall-cmd --permanent, pero todavía no tiene efecto. ¿Qué falta?
   - **Respuesta correcta:** Ejecutar firewall-cmd --reload
   - **Clave:** --permanent escribe la configuración, pero no toca la que está en uso: hay que recargarla. --runtime-to-permanent hace lo contrario y guarda la activa.
9. El volumen lógico lv_datos, con XFS, tiene 500 GiB y se quiere dejar en 300 GiB. ¿Cómo se hace?
   - **Respuesta correcta:** Copiar los datos, crear un volumen menor y restaurarlos
   - **Clave:** Un volumen con XFS no se reduce con las herramientas habituales: se copian los datos, se crea otro menor y se restauran. resize2fs es de ext4 y xfs_growfs sirve para ampliar.
10. La copia lógica de la base de datos se hizo con pg_dump -Fc gestion > gestion.dump. ¿Con qué orden se restaura?
   - **Respuesta correcta:** pg_restore -d gestion gestion.dump
   - **Clave:** El formato personalizado (-Fc) no es SQL en texto y solo lo entiende pg_restore. psql sirve para los volcados en texto y pg_basebackup hace copias físicas.
11. ¿Qué orden muestra en tiempo real los registros del contenedor portal?
   - **Respuesta correcta:** docker logs -f portal
   - **Clave:** -f (follow) mantiene la salida abierta, como tail -f. docker inspect muestra la configuración del contenedor.
12. Hay que arrancar en segundo plano la imagen portal:2.1, que escucha en el puerto 80, para que responda en el 8080 de web01. ¿Qué orden es correcta?
   - **Respuesta correcta:** docker run -d -p 8080:80 portal:2.1
   - **Clave:** En -p va primero el puerto del anfitrión y después el del contenedor. --expose no publica el puerto y docker start arranca contenedores que ya existen.
13. Varios usuarios avisan de que sus correos no salen. ¿Qué orden de Postfix muestra los mensajes en cola?
   - **Respuesta correcta:** postqueue -p
   - **Clave:** postqueue -p lista la cola, igual que mailq. postsuper -d ALL borraría todos los mensajes; postconf -n muestra los parámetros cambiados y postmap trabaja con tablas.
14. El enlace entre dos conmutadores Cisco debe transportar solo las VLAN 10 y 20, etiquetadas. ¿Qué configuración corresponde a la interfaz?
   - **Respuesta correcta:** switchport mode trunk y switchport trunk allowed vlan 10,20
   - **Clave:** Un enlace troncal transporta varias VLAN etiquetadas con 802.1Q y allowed vlan las limita. La VLAN nativa es una sola y viaja sin etiquetar.
15. Hay que retirar dc01 y se necesita saber qué controlador tiene cada rol FSMO. ¿Qué orden lo muestra?
   - **Respuesta correcta:** netdom query fsmo
   - **Clave:** netdom query fsmo lista los cinco roles con su titular. repadmin muestra la replicación; dcdiag diagnostica el controlador y gpresult, las directivas aplicadas.
16. ¿Qué orden de PowerShell obtiene los usuarios del dominio sin actividad en los últimos 90 días?
   - **Respuesta correcta:** Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly
   - **Clave:** -AccountInactive busca cuentas sin inicios de sesión recientes y -TimeSpan fija el plazo. -AccountDisabled devuelve las deshabilitadas y Get-LocalUser solo ve las cuentas locales.
17. En iis01 falla una sola aplicación web. ¿Cómo se reinicia sin afectar a las demás?
   - **Respuesta correcta:** appcmd recycle apppool /apppool.name:"Portal"
   - **Clave:** Reciclar el grupo de aplicaciones reinicia solo el proceso de esa aplicación, si no comparte grupo con otras. iisreset y net stop W3SVC paran todos los sitios.
18. Desde iis01 hay que comprobar si el puerto TCP 5432 de db01 está accesible. ¿Qué orden de PowerShell lo hace?
   - **Respuesta correcta:** Test-NetConnection db01 -Port 5432
   - **Clave:** Test-NetConnection intenta abrir la conexión TCP y muestra TcpTestSucceeded. Get-NetTCPConnection solo ve las conexiones del propio equipo.
19. ¿Qué orden muestra las fechas de validez del certificado que presenta web01 por HTTPS?
   - **Respuesta correcta:** openssl s_client -connect web01:443 </dev/null | openssl x509 -noout -dates
   - **Clave:** s_client abre la conexión y recibe el certificado; x509 -dates muestra notBefore y notAfter. req trabaja con solicitudes de certificado y genrsa genera claves.
20. web01 parece comprometido y sigue encendido. Según la RFC 3227, ¿qué debe recogerse antes?
   - **Respuesta correcta:** La memoria y los procesos en ejecución
   - **Clave:** Se va de lo más volátil a lo menos: registros y caché; tablas de rutas, ARP y procesos, y memoria; ficheros temporales; disco; registros remotos y, al final, los soportes de archivo.
21. Hay que capturar en web01 el tráfico DNS de la interfaz eth0 y guardarlo en un fichero. ¿Qué orden es correcta?
   - **Respuesta correcta:** tcpdump -i eth0 port 53 -w dns.pcap
   - **Clave:** -w escribe la captura en un fichero y -r la lee. -i indica la interfaz y -D solo lista las disponibles.
22. Se ha cambiado la configuración del servidor SSH de db01. ¿Cómo se comprueba que no tiene errores antes de reiniciarlo?
   - **Respuesta correcta:** sshd -t
   - **Clave:** sshd -t valida el fichero de configuración y las claves sin arrancar el servicio: un error dejaría el servidor sin acceso remoto. Comprobado en Linux.
23. ¿Qué orden devuelve el nombre asociado a la dirección 172.20.8.70?
   - **Respuesta correcta:** dig -x 172.20.8.70
   - **Clave:** dig -x hace la consulta inversa: busca el registro PTR en in-addr.arpa.
24. ¿Qué orden de Cisco IOS muestra los enlaces troncales y las VLAN que se permiten en cada uno?
   - **Respuesta correcta:** show interfaces trunk
   - **Clave:** show vlan brief enseña las VLAN y sus puertos de acceso; los troncales no aparecen en ella.
25. Los sistemas son de categoría MEDIA según el ENS. ¿Cada cuánto deben pasar, como mínimo, la auditoría ordinaria?
   - **Respuesta correcta:** Cada dos años
   - **Clave:** Art. 31 del RD 311/2022: al menos cada dos años y, con carácter extraordinario, cuando haya modificaciones sustanciales.

## [III] TAI LI 2025 modelo A · Supuesto I (Desarrollo)

**Enunciado / Contexto:** El Ministerio de Educación, Formación Profesional y Deportes ha puesto en marcha el proyecto EDUCA-DATA 2030, cuyo objetivo es diseñar, desarrollar e implantar un sistema integral para el seguimiento, análisis y toma de decisiones estratégicas sobre los diferentes programas educativos.

El sistema permitirá la visualización de indicadores clave de rendimiento (KPI) relativos a centros educativos, programas formativos y alumnado, entre otros muchos. La solución se integrará con los sistemas corporativos existentes mediante servicios REST y procesamientos ETL, y almacenará la información en una base de datos Oracle Database 19c Enterprise Edition.

El desarrollo se realizará utilizando Java SE Development Kit (JDK) 17, Spring Boot 3.2.2, Apache Maven 3.9.6, un servidor de aplicaciones Apache Tomcat 10.1.18 y un frontend basado en HTML5, CSS3 y JavaScript ECMAScript 2022. El control de versiones se realizará con Git 2.43 y la integración continua mediante Jenkins 2.426.

Asimismo, el sistema incorporará funcionalidades de inteligencia artificial basadas en modelos de predicción implementados con Python 3.11 y TensorFlow 2.15 para anticipar riesgos de abandono escolar.

Además, la aplicación se integrará con una aplicación desarrollada en C# 14 y .NET 10 para obtener otros indicadores relevantes para el sistema.

Una propuesta de parte del modelo de datos de EDUCA-DATA 2030 es el siguiente:

Usted forma parte del equipo técnico responsable del diseño, desarrollo, implantación y soporte de este proyecto y deberá responder a las cuestiones que se le plantean a continuación.

Para responder a estas, suponga que tiene todos los permisos necesarios en las diferentes tecnologías empleadas y que, salvo que se especifique lo contrario, se utilizan las librerías nativas que ya han sido declaradas de cada lenguaje de programación utilizado.

1. Se desea garantizar en la base de datos que el campo DNI de la tabla ALUMNO no contenga valores duplicados, conforme al modelo de datos definido y asegurando el máximo rendimiento en consultas de búsqueda por dicho campo. ¿Cuál es la sentencia correcta en Oracle?
   - **Respuesta correcta:** ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni);
   - **Clave:** Una restricción UNIQUE impide duplicados y Oracle crea automáticamente un índice único que acelera las búsquedas por ese campo. Un CREATE INDEX normal no impide duplicados y el DNI no debe ser la clave primaria, que ya es id_alumno.
2. El equipo técnico desea consultar en la base de datos solamente los datos de todos los alumnos que tienen matrículas asociadas. ¿Cuál de las siguientes consultas SQL en Oracle es correcta conforme al modelo de datos?
   - **Respuesta correcta:** SELECT * FROM ALUMNO INNER JOIN MATRICULA ON ALUMNO.id_alumno = MATRICULA.id_alumno;
   - **Clave:** El INNER JOIN por id_alumno devuelve solo los alumnos que tienen alguna matrícula. a) es un producto cartesiano y c) y d) no son SQL válido.
3. Se quiere obtener de la base de datos el número total de matrículas por programa formativo. ¿Cuál de las siguientes consultas SQL en Oracle cumple correctamente este requisito?
   - **Respuesta correcta:** SELECT id_programa, COUNT(*) FROM MATRICULA GROUP BY id_programa;
   - **Clave:** Para contar por programa hay que agrupar: SELECT id_programa, COUNT(*) … GROUP BY id_programa. SUM(*) no existe y, sin GROUP BY, no se puede mezclar una columna con un agregado.
4. Se le solicita crear un controlador REST que permita obtener todos los alumnos registrados mediante HTTP GET en Spring Boot. ¿Cuál es la implementación correcta?
   - **Respuesta correcta:** @RestController public class AlumnoController { @GetMapping("/alumnos") public List<Alumno> obtenerAlumnos() { return repository.findAll(); } }
   - **Clave:** En Spring, @RestController combina @Controller y @ResponseBody, y @GetMapping("/alumnos") asocia el método a GET /alumnos; el repositorio de Spring Data ofrece findAll().
5. El sistema incluye un método que lanza una excepción cuando se recibe un valor inválido desde el backend:
public class AlumnoService {
public int obtenerMatriculas(int matriculas) {
if (matriculas < 0) {
throw new IllegalArgumentException();
}
return matriculas;
}
}
Se le pide verificar mediante JUnit 6 que la excepción se lanza correctamente. ¿Cuál es la prueba correcta?
   - **Respuesta correcta:** @Test void testException() { AlumnoService service = new AlumnoService(); assertThrows(IllegalArgumentException.class, () -> service.obtenerMatriculas(-1)); }
   - **Clave:** assertThrows(Excepción.class, () -> llamada) es la forma de JUnit 5 y posteriores de comprobar que se lanza una excepción. assertEquals compara valores y no captura la excepción.
6. El equipo técnico implementa la siguiente clase Java para comparar el identificador de un alumno con un valor específico recibido desde un servicio REST:
public class Alumno {
private int idAlumno;
public boolean esAlumno(int id) {
if (idAlumno.equals(id)) {
return true;
}
return false;
}
}
¿Qué ocurrirá al ejecutar el comando javac Alumno.java ?
   - **Respuesta correcta:** Se producirá error de compilación porque el tipo int no tiene método equals().
   - **Clave:** int es un tipo primitivo y no tiene métodos; idAlumno.equals(id) no compila. Con primitivos se compara con ==; equals() es para objetos (por ejemplo, Integer).
7. Se necesita ejecutar la aplicación Spring Boot. ¿Cuál es el comando de Maven correcto?
   - **Respuesta correcta:** mvn spring-boot:run
   - **Clave:** El plugin de Spring Boot para Maven ejecuta la aplicación con mvn spring-boot:run.
8. En una primera fase de pruebas se detecta un comportamiento erróneo en la aplicación de .NET y se toma la decisión de incluir trazas en ella. ¿Cuál de las siguientes opciones sería la forma correcta de hacerlo?
   - **Respuesta correcta:** logger.LogInformation("Ejecución del método finalizada correctamente.");
   - **Clave:** ILogger de .NET ofrece LogTrace, LogDebug, LogInformation, LogWarning, LogError y LogCritical. LogWarn y Error no existen, y Log exige indicar el nivel.
9. El equipo técnico ha decidido modificar la aplicación desarrollada en C# y .NET con métodos que empleen programación asíncrona. ¿Cuál sería la forma correcta de definir un método "DevolverDato"?
   - **Respuesta correcta:** async Task DevolverDato()
   - **Clave:** En C#, un método asíncrono se declara con async y devuelve Task (o Task<T> si devuelve un valor); await se usa dentro del método, no en su declaración.
10. El equipo técnico necesita definir una estructura HTML5 válida que incluya un contenedor para mostrar el listado de alumnos, cumpliendo el estándar HTML5 W3C y asegurando compatibilidad con navegadores modernos utilizados en el Ministerio. ¿Cuál de las siguientes estructuras es correcta?
   - **Respuesta correcta:** <!DOCTYPE html><html><head><title>EducaData</title></head><body><div id="alumnos"></div></body></html>
   - **Clave:** Un documento HTML5 válido empieza con <!DOCTYPE html> y necesita <title> dentro de <head>. <container> y <!HTML5> no existen.
11. Se debe garantizar que los documentos XML generados estén bien formados conforme a la especificación XML 1.0 para permitir su procesamiento correcto por sistemas externos. ¿Cuál de los siguientes fragmentos XML está bien formado?
   - **Respuesta correcta:** <?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</nombre></alumno>
   - **Clave:** Bien formado significa que cada etiqueta abierta se cierra con el mismo nombre y en el orden correcto, con un único elemento raíz. Solo b) lo cumple.
12. También se le pide incluir un atributo id_alumno en el elemento <alumno>, garantizando que el documento XML sea válido. ¿Cuál de los siguientes fragmentos XML lo implementaría correctamente?
   - **Respuesta correcta:** <?xml version="1.0" encoding="UTF-8"?><alumno id_alumno="10"><nombre>Juan Pérez</nombre></alumno>
   - **Clave:** En XML los valores de los atributos van siempre entre comillas y con =, dentro de la etiqueta de apertura: <alumno id_alumno="10">.
13. Le piden ejecutar una llamada REST al backend Spring Boot utilizando JavaScript para obtener el listado de alumnos desde el endpoint "http://localhost:8080/alumnos". ¿Cuál es el código correcto?
   - **Respuesta correcta:** fetch("http://localhost:8080/alumnos").then(response => response.json()).then(data => console.log(data));
   - **Clave:** fetch(url) devuelve una promesa; response.json() convierte el cuerpo y el último then recibe los datos. get(), http.get() y request.fetch() no son funciones nativas del navegador.
14. Se necesita cargar la librería TensorFlow en Python para poder definir un modelo de red neuronal conforme al diseño del sistema. ¿Cuál es la instrucción correcta?
   - **Respuesta correcta:** import tensorflow as tf
   - **Clave:** En Python se importa con import; la convención para TensorFlow es import tensorflow as tf. include y using son de C/C++ y C#.
15. Se requiere mejorar la experiencia del usuario permitiendo interacción dinámica en EDUCA-DATA 2030. ¿Qué lenguaje permite implementar esta funcionalidad, de forma que los navegadores Google Chrome, Microsoft Edge y Mozilla Firefox la ejecuten de forma nativa?
   - **Respuesta correcta:** JavaScript ECMAScript 2022
   - **Clave:** JavaScript (ECMAScript) es el lenguaje que los navegadores ejecutan de forma nativa en el cliente.
16. El sistema implementa un Web Service REST que permite registrar un nuevo alumno en la base de datos. Lo utiliza una aplicación administrativa que envía una solicitud al backend para crear el nuevo registro. Tras crear correctamente el recurso en la base de datos, el Web Service debe devolver el código HTTP adecuado conforme a los estándares REST. ¿Cuál es el código de estado HTTP que existe específicamente para responder a este caso?
   - **Respuesta correcta:** 201 Created
   - **Clave:** 201 Created indica que se ha creado un recurso nuevo, normalmente con la cabecera Location. 200 es éxito genérico, 202 que la petición se ha aceptado para procesarla después y 204 éxito sin contenido.
17. Se debe implementar correctamente la estructura del contenido principal del aplicativo, garantizando accesibilidad a usuarios que utilizan tecnologías de asistencia como lectores de pantalla. ¿Qué actuación se recomienda en las pautas de accesibilidad WCAG 2.1?
   - **Respuesta correcta:** Utilizar etiquetas semánticas HTML5 como <main>, <section> y <header> para estructurar el contenido.
   - **Clave:** WCAG (criterio 1.3.1, información y relaciones) recomienda transmitir la estructura con marcado semántico (<header>, <main>, <nav>, <section>…), que los lectores de pantalla interpretan. Las tablas son para datos tabulares.
18. Se quiere desarrollar un menú desplegable personalizado para el frontend de la aplicación. ¿Qué atributo es imprescindible para que un lector de pantalla informe al usuario de que el menú está desplegado?
   - **Respuesta correcta:** aria-expanded="true"
   - **Clave:** aria-expanded indica a las tecnologías de apoyo si un elemento desplegable está abierto (true) o cerrado (false).
19. Se ha incorporado un nuevo miembro al equipo y en la preparación de su entorno de desarrollo local, después de clonar el repositorio, ha ejecutado el comando git fetch. ¿Qué hace este comando?
   - **Respuesta correcta:** Descarga objetos y referencias del remoto y actualiza las ramas de seguimiento remoto, registrando lo obtenido en .git/FETCH_HEAD, sin integrar cambios en la rama actual.
   - **Clave:** git fetch descarga objetos y referencias del remoto y actualiza las ramas de seguimiento (origin/*) sin tocar la rama actual. git pull hace fetch más merge (o rebase).
20. ¿Cuál de estas opciones recomienda OWASP para prevenir ataques XSS en la aplicación?
   - **Respuesta correcta:** Validar y escapar correctamente los datos antes de mostrarlos en el navegador.
   - **Clave:** OWASP recomienda validar las entradas y codificar o escapar la salida según el contexto (HTML, atributo, JavaScript, URL), además de usar una política CSP. HTTP sin cifrar no ayuda.
21. Se ha optado por utilizar GitHub como repositorio de código, con vistas a usar workflows de GitHub Actions. ¿Dónde deben almacenarse los ficheros de workflows y qué extensión deben tener?
   - **Respuesta correcta:** En .github/workflows y con extensión .yml o .yaml
   - **Clave:** Los workflows de GitHub Actions se guardan en .github/workflows/ como ficheros YAML (.yml o .yaml).
22. Se va a impartir un taller de formación de Git a los miembros que desconocen su estructura y funcionamiento. ¿Cuál de las siguientes opciones enumera correctamente los 4 tipos de datos que componen el modelo de datos de Git?
   - **Respuesta correcta:** Objects, References, Index y Reflogs.
   - **Clave:** Según la plantilla oficial, los cuatro tipos de datos del modelo de Git son los objetos (blobs, árboles, commits y etiquetas anotadas), las referencias (ramas y etiquetas), el índice (staging area) y los reflogs.
23. Tras un debate sobre cómo resolver un problema en la aplicación, se ha optado por utilizar un algoritmo greedy (voraz). Este algoritmo:
   - **Respuesta correcta:** Siempre toma la decisión que parece más buena en el momento.
   - **Clave:** Un algoritmo voraz elige en cada paso la opción localmente mejor sin reconsiderarla, por lo que no siempre llega al óptimo global. Dividir en subproblemas y combinar sus soluciones es «divide y vencerás».
24. El equipo técnico necesita crear un usuario en Oracle llamado EDUCA_USER con contraseña segura, conforme a los requisitos del sistema, para que la aplicación pueda conectarse a la base de datos. ¿Cuál es la sentencia correcta en Oracle?
   - **Respuesta correcta:** CREATE USER EDUCA_USER IDENTIFIED BY password123;
   - **Clave:** En Oracle los usuarios se crean con CREATE USER nombre IDENTIFIED BY contraseña; después se les da permisos con GRANT (por ejemplo, CREATE SESSION).

## [IV] TAI LI 2025 modelo A · Supuesto II (Sistemas)

**Enunciado / Contexto:** La Subdirección General de Tecnologías de la Información y Comunicaciones (en adelante SGTIC) del Ministerio al que usted se acaba de incorporar, mantiene un CPD principal que cuenta con la siguiente infraestructura física y lógica:

• Servidores Windows Server 2019 para los servicios de Directorio Activo (AD), DNS y DHCP.
• Servidores Linux Red Hat Enterprise Linux (RHEL) 8.8, basado en Systemd, para los servicios web, base de datos y correo electrónico.

A nivel de comunicaciones la SGTIC cuenta con switches y routers Cisco IOS 15.x y firewalls de distintos fabricantes para realizar la segmentación de red.

Se dispone de dos líneas redundadas para la conexión a Internet y otras dos líneas para la conexión a Red SARA.

Los puestos de trabajo son Windows 11 Enterprise en versión 25H2.

La SGTIC cuenta con dos grandes rangos de direccionamiento:

• La red interna 10.30.16.0/20, que da servicio a usuarios y servidores internos.
• La DMZ 172.19.50.0/27, que aloja, entre otros servicios, los servidores web01 (Nginx) y mail01 (Postfix).

Entre otras, la SGTIC cuenta con una VLAN denominada VLAN 10 para usuarios y otra denominada VLAN 20 para servidores.

El router de distribución integra DHCP relay hacia el servidor DHCP de la VLAN 20.

Entre sus tareas como integrante del Servicio de Sistemas, Comunicaciones y Seguridad Informática de la SGTIC se encuentran el mantenimiento y operación de los distintos elementos que conforman la infraestructura tecnológica de la SGTIC, así como el diagnóstico y resolución de las incidencias que afecten a dichos elementos.

Salvo indicación expresa, usted dispone de los permisos necesarios para realizar todas las operaciones requeridas y las siguientes preguntas están referidas a la infraestructura anteriormente especificada.

1. Se le asigna la gestión de la red interna 10.30.16.0/20. Si la VLAN 10 usa la primera subred del rango de direccionamiento de esa red, con 25 bits de máscara de red, ¿cuáles son su dirección de red y broadcast, respectivamente?
   - **Respuesta correcta:** 10.30.16.0 y 10.30.16.127
   - **Clave:** Una /25 tiene 128 direcciones: la primera subred empieza en 10.30.16.0 (red) y termina en 10.30.16.127 (difusión). 10.30.16.1 sería el primer equipo, no la dirección de red.
2. También se le solicita el número máximo de hosts disponibles de la red interna 10.30.16.0/20, indique la respuesta correcta:
   - **Respuesta correcta:** 4094
   - **Clave:** Con /20 quedan 12 bits de host: 2¹² − 2 = 4094 equipos.
3. Se le pide segmentar la subred 10.30.24.0/21 en 4 subredes de igual tamaño. ¿Cuál será la dirección de red y la máscara de la tercera subred?
   - **Respuesta correcta:** 10.30.28.0/23
   - **Clave:** 10.30.24.0/21 son 2048 direcciones; en 4 subredes iguales se toman 2 bits más (/23, 512 direcciones): 10.30.24.0, 10.30.26.0, 10.30.28.0 y 10.30.30.0. La tercera es 10.30.28.0/23.
4. En un momento determinado, la web del Ministerio deja de estar accesible. A continuación, deberá comprobar posibles problemas de servicio, rutas, puertos y/o filtrado entre máquinas.

En la SVI (Switched Virtual Interface) de la VLAN 10 del router de distribución, ¿qué comando de Cisco IOS 15.x habilita el DHCP relay hacia el servidor 10.30.20.5?
   - **Respuesta correcta:** ip helper-address 10.30.20.5
   - **Clave:** En Cisco IOS, ip helper-address en la interfaz (aquí la SVI de la VLAN 10) reenvía las difusiones DHCP de los clientes como unidifusión al servidor DHCP indicado.
5. También le preguntan qué comando usaría para ver la tabla de enrutamiento en el servidor web01 (RHEL):
   - **Respuesta correcta:** ip route show
   - **Clave:** En RHEL, ip route show (o ip r) muestra la tabla de rutas. route print y tracert son comandos de Windows.
6. Para habilitar el servicio nginx automáticamente en el arranque del servidor web01, ¿qué orden de systemd resulta adecuada?
   - **Respuesta correcta:** systemctl enable nginx
   - **Clave:** systemctl enable crea los enlaces para que el servicio arranque en cada inicio; systemctl enable --now además lo arranca en ese momento.
7. En el servidor web01, un contenedor con ID "3f7" está consumiendo demasiados recursos y debe interrumpirse inmediatamente. ¿Cuál es el comando que debe ejecutar?
   - **Respuesta correcta:** docker kill 3f7
   - **Clave:** docker kill envía SIGKILL y detiene el contenedor de inmediato; docker stop envía antes SIGTERM y espera un tiempo de gracia.
8. Adicionalmente, habiendo comprobado que ya no es necesario, le solicitan eliminarlo también. ¿Cuál es el comando a ejecutar?
   - **Respuesta correcta:** docker rm 3f7
   - **Clave:** docker rm elimina un contenedor detenido (con -f, aunque esté en marcha). Para borrar imágenes se usa docker rmi.
9. Se necesita descargar una imagen desde Docker Hub, ¿qué comando utilizaría para descargar la imagen "ImagenA" al equipo local?
   - **Respuesta correcta:** docker pull ImagenA
   - **Clave:** docker pull descarga una imagen del registro (Docker Hub por defecto). docker images lista las imágenes locales.
10. Se quiere comprobar si el servicio HTTPS está permitido en la zona pública del cortafuegos del servidor web01. ¿Qué comando ofrece la verificación correcta?
   - **Respuesta correcta:** firewall-cmd --zone=public --list-services
   - **Clave:** firewall-cmd --zone=public --list-services muestra los servicios permitidos en la zona, entre ellos https si está habilitado. --list-ports solo muestra los puertos añadidos de forma explícita.
11. Desde web01 se le pide verificar qué ruta efectiva (interfaz/next hop) usa el kernel para llegar a db01 (10.30.20.30). ¿Qué orden sería la adecuada?
   - **Respuesta correcta:** ip route get 10.30.20.30
   - **Clave:** ip route get <destino> muestra la ruta que usaría el kernel para ese destino: interfaz de salida, siguiente salto y dirección de origen.
12. Le piden probar conectividad de capa 4 (TCP connect) desde web01 a db01 (10.30.20.30:3306) sin cliente MySQL. ¿Qué sonda simple es adecuada?
   - **Respuesta correcta:** nc -vz 10.30.20.30 3306
   - **Clave:** nc -vz host puerto (netcat) intenta la conexión TCP y dice si el puerto está abierto, sin enviar datos. ping usa ICMP y no admite puertos.
13. Le solicitan listar rápidamente los puertos en escucha del sistema. En RHEL, ¿cuál indicaría que es un comando válido?
   - **Respuesta correcta:** ss -ltn
   - **Clave:** ss -ltn lista los sockets TCP (-t) en escucha (-l) con los puertos en formato numérico (-n). Es el sustituto moderno de netstat.
14. En los servidores RHEL 8.8 se usa RAID por hardware y LVM para la gestión de volúmenes de datos. Para la gestión de copias de seguridad se usa el producto Veeam Backup y se sigue la política de copias 3-2-1, usando estrategias basadas en snapshots y backups. Los servidores RHEL deberán seguir las recomendaciones de seguridad del CCN-CERT.

¿Qué opción refleja correctamente la estrategia 3-2-1?
   - **Respuesta correcta:** 3 copias de los datos, en 2 soportes distintos, con 1 copia fuera de la sede.
   - **Clave:** Regla 3-2-1: tres copias de los datos, en dos soportes o tecnologías distintas y una de ellas fuera de la sede.
15. Se necesita generar una copia de seguridad en formato de compresión .tar.gz, del directorio "/srv/app/config/", en un fichero llamado "config_backup.tar.gz". El comando correcto es:
   - **Respuesta correcta:** tar -czf config_backup.tar.gz /srv/app/config/
   - **Clave:** tar -czf crea (-c) un fichero comprimido con gzip (-z) con el nombre indicado (-f). -x sirve para extraer.
16. Para el cumplimiento de normativas de seguridad, en RHEL se quiere realizar una auditoría detallada que permita monitorizar accesos y modificaciones a archivos o directorios, basándose en reglas de auditoria preconfiguradas. ¿Qué componente del sistema diría que está diseñado para ello?
   - **Respuesta correcta:** auditd
   - **Clave:** auditd es el demonio del sistema de auditoría de Linux: registra según reglas (auditctl, /etc/audit/rules.d) los accesos y cambios a ficheros y las llamadas al sistema; se consultan con ausearch y aureport.
17. Se desea reforzar la seguridad en el correo. Para IMAP seguro (IMAPS), ¿qué puerto estándar, indicado por IANA, debe exponerse?
   - **Respuesta correcta:** 993
   - **Clave:** IMAPS (IMAP sobre TLS implícito) usa el puerto 993; IMAP es el 143, POP3 el 110 y POP3S el 995.
18. En el servidor de Windows Server 2019, se quiere agregar un usuario a un grupo global desde el Controlador de Dominio (DC), ¿qué herramienta gráfica nativa usaría?
   - **Respuesta correcta:** Active Directory Users and Computers (dsa.msc).
   - **Clave:** En un controlador de dominio los usuarios y grupos del dominio se gestionan con «Usuarios y equipos de Active Directory» (dsa.msc). En un DC no hay usuarios y grupos locales (lusrmgr.msc).
19. Se necesita instalar un nuevo controlador de dominio en un servidor Windows Server 2019, ¿qué comando cmdlet de PowerShell permite instalar el rol de Servicios de Dominio de Active Directory (AD)?
   - **Respuesta correcta:** Install-WindowsFeature -name AD-Domain-Services -IncludeManagementTools
   - **Clave:** Install-WindowsFeature AD-Domain-Services -IncludeManagementTools instala el rol de AD DS; después se promueve el servidor con Install-ADDSForest o Install-ADDSDomainController.
20. En Windows 11, le piden copiar todo el contenido de un directorio de origen, "C:\DirectorioA", en un directorio de destino existente, "C:\DirectorioB", de forma recursiva. ¿Qué comando cmdlet de PowerShell le permite hacer lo solicitado?
   - **Respuesta correcta:** Copy-Item -Path "C:\DirectorioA\*" -Destination "C:\DirectorioB" -Recurse
   - **Clave:** Copy-Item -Path … -Destination … -Recurse copia el contenido de forma recursiva. El parámetro es -Recurse (no -Recursive) y Copy-Path no existe.
21. En el servidor db01 (RHEL 8.8), se desea añadir de forma persistente una regla que permita el acceso al puerto 3306/TCP solo desde la DMZ 172.19.50.0/27. La zona efectiva del servidor es public. La activación en tiempo de ejecución se realizará posteriormente según el procedimiento estándar. ¿Qué comando añade la regla persistente correcta en la zona public?
   - **Respuesta correcta:** firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port protocol="tcp" port="3306" accept'
   - **Clave:** Las rich rules de firewalld usan la sintaxis rule family="ipv4" source address="…" port port="3306" protocol="tcp" accept; --permanent la guarda en la configuración persistente (se activa con firewall-cmd --reload).
22. ¿Qué ajuste de sysctl del kernel resulta adecuado para mitigar ataques de suplantación de IP (IP spoofing) mediante filtrado de ruta inversa en RHEL 8.8?
   - **Respuesta correcta:** Configurar net.ipv4.conf.all.rp_filter=1
   - **Clave:** rp_filter=1 activa el filtrado de ruta inversa estricto: descarta los paquetes cuya dirección de origen no sería alcanzable por la interfaz de entrada, lo que mitiga el IP spoofing.
23. En un equipo Windows 11 de la red de usuarios, necesita añadir una regla de firewall de Windows Defender llamada "Puerto8443" para permitir conexiones entrantes TCP al puerto 8443. ¿Cuál es el comando correcto que ejecutaría desde la línea de comandos con privilegios de administrador?
   - **Respuesta correcta:** netsh advfirewall firewall add rule name="Puerto8443" dir=in action=allow protocol=TCP localport=8443
   - **Clave:** La sintaxis es netsh advfirewall firewall add rule name=… dir=in action=allow protocol=TCP localport=8443. netsh firewall es la sintaxis antigua y «create» o action=permit no existen.
24. Tras la instalación del nuevo controlador de dominio en Windows Server 2019, se observa que presenta errores de replicación. ¿Qué comando le permitiría obtener un resumen del estado de replicación entre controladores de dominio?
   - **Respuesta correcta:** repadmin /replsummary
   - **Clave:** repadmin /replsummary resume el estado de la replicación entre controladores de dominio. dcdiag diagnostica el DC en general y netdom query fsmo muestra los roles FSMO.
25. En db01 (RHEL 8.8) existe un grupo de volúmenes LVM2 llamado vg_datos con 200 GiB libres. El volumen lógico lv_contenido (actualmente 500 GiB) contiene un sistema de ficheros XFS montado en /contenido. No hay snapshots activos. Se requiere ampliar la capacidad disponible en /contenido hasta 600 GiB, sin cambiar el punto de montaje ni la estructura del volumen y sin añadir discos nuevos. ¿Cuál es la secuencia de acciones correcta a nivel lógico para realizar la ampliación?
   - **Respuesta correcta:** Extender el volumen lógico a 600 GiB y, a continuación, ampliar en línea el sistema de ficheros XFS sobre /contenido.
   - **Clave:** Con espacio libre en el grupo de volúmenes basta con extender el volumen lógico (lvextend) y ampliar el XFS en caliente (xfs_growfs, o lvextend -r para hacerlo todo de una vez). XFS se puede ampliar montado, pero no reducir.

## [III] TAI LI 2025 extraordinario · Supuesto I (Desarrollo)

**Enunciado / Contexto:** Usted forma parte de un grupo de funcionarios de nuevo ingreso que se acaban de incorporar a una Subdirección General de Tecnologías de la Información y Comunicaciones de un ministerio y una de las primeras tareas que se les encomienda es continuar el desarrollo de una aplicación que empezó un funcionario que ya no está en la subdirección.

La aplicación se compone de un frontend desarrollado con Angular 21 que se comunica con dos APIs:

• API de persistencia: Desarrollada en ASP.NET 10 con C# 14, expone servicios REST para realizar operaciones de consulta, escritura y borrado en una base de datos SQL Server 2025. Además, utiliza Nunit 3.0 para pruebas.
• API de integración con servicios de la Agencia Estatal de Administración Digital (AEAD): Desarrollada en Java SE Development Kit (JDK) 8, expone servicios SOAP que están integrados con los servicios de GEISER.

Se utiliza Git 2.43 como herramienta de control de versiones y las dos APIs están documentadas haciendo uso del estándar OpenAPI/Swagger 3.1.0.

Usted forma parte del equipo técnico responsable del diseño, desarrollo, implantación y soporte de este proyecto y deberá responder a las cuestiones que se le plantean a continuación.

Para responder a estas, suponga que tiene todos los permisos necesarios en las diferentes tecnologías empleadas y que, salvo que se especifique lo contrario, se utilizan las librerías nativas que ya han sido declaradas de cada lenguaje de programació n utilizado.

1. Se necesita establecer un enlace bidireccional entre un campo de entrada y una propiedad del componente de Angular. Señale la opción correcta para ello:
   - **Respuesta correcta:** <input type="text" [(ngModel)]="email" />
   - **Clave:** La sintaxis «banana in a box» [(ngModel)] combina el enlace de propiedad [] y el de evento () para el enlace bidireccional (requiere FormsModule). [ngModel] solo enlaza en un sentido.
2. Se quiere mostrar la fecha y hora en una parte de la aplicación. Esta información está en una propiedad del componente de Angular llamada fechaHora y un ejemplo del formato deseado es: 12/04/2026 19:32. ¿Cuál sería la opción correcta?
   - **Respuesta correcta:** <p>Fecha y hora: {{ fechaHora | date: 'dd/MM/yyyy HH:mm' }}</p>
   - **Clave:** La interpolación de Angular usa {{ }} y el pipe date recibe el formato entre comillas: 'dd/MM/yyyy HH:mm'. HH es la hora en formato de 24 horas, mm los minutos y MM el mes.
3. Dada la siguiente clase CSS: div { text-align: center; font-weight: bold; border-radius: 20px; box-shadow: 4px 4px 4px black; background-color:
limegreen; }
¿Qué pasará visualmente con el siguiente elemento HTML?:
<div>Bienvenido</div>
   - **Respuesta correcta:** El texto se mostrará centrado y en negrita sobre una caja rectangular de color verde lima, con borde redondo y con sombra negra aplicada a la caja.
   - **Clave:** border-radius redondea las esquinas de la caja, box-shadow pone sombra a la caja (no al texto, que sería text-shadow), text-align: center centra el texto y font-weight: bold lo pone en negrita.
4. En una clase de TypeScript se definen los siguientes arrays:
const menuAdministrador = ["Usuarios", "Permisos"];
const menuGestor = ["Notificaciones", "Usuarios", "Asientos registrales"];
En esa misma clase hay una función que ejecuta la siguiente operación:
return […menuAdministrador, …menuGestor]
¿Qué hace esta operación?
   - **Respuesta correcta:** Genera un nuevo array con el contenido de menuAdministrador y menuGestor.
   - **Clave:** El operador de propagación (...) expande ambos arrays en uno nuevo: ["Usuarios", "Permisos", "Notificaciones", "Usuarios", "Asientos registrales"]. No elimina duplicados ni modifica los originales.
5. Necesita instalar Entity Framework en la API de .NET. ¿Con qué comando se puede hacer?
   - **Respuesta correcta:** dotnet package add Microsoft.EntityFrameworkCore
   - **Clave:** Según la plantilla oficial, dotnet package add Microsoft.EntityFrameworkCore. Es la sintaxis «sustantivo primero» que introduce .NET 10; la forma clásica, dotnet add package, se mantiene por compatibilidad.
6. Se va a desarrollar una nueva consulta en la API de .NET para obtener todos los usuarios cuyo primer apellido contenga una cadena de texto almacenada en una variable llamada "texto". ¿Cuál sería la forma correcta de hacerlo?
   - **Respuesta correcta:** await context.Usuarios.Where(u => u.Apellido1.Contains(texto)).ToListAsync();
   - **Clave:** En LINQ, Where filtra con una lambda y Contains se traduce a LIKE '%texto%' en SQL; ToListAsync ejecuta la consulta de forma asíncrona. Like no es un método de string.
7. Se está implementando un sistema de informes en la API de Java y uno de los datos a incluir es el total de asientos registrales recibidos en el año 2026. ¿Cuál es la forma correcta de hacerlo?
   - **Respuesta correcta:** asientos.stream().filter(n -> n.getAñoPresentacion() == 2026).count();
   - **Clave:** stream() convierte la colección en un Stream; filter se queda con los elementos de 2026 y count() los cuenta. collection(), list() y set() no existen como métodos de una colección.
8. Se desea añadir a la API de Java la integración con los servicios de Notifica. ¿Cómo podría, a partir del fichero notifica.wsdl, generar las clases Java para esos servicios web en un paquete llamado "notificaciones"?
   - **Respuesta correcta:** wsimport -p notificaciones notifica.wsdl
   - **Clave:** wsimport (JAX-WS) genera las clases cliente Java a partir de un WSDL; -p indica el paquete. wsgen hace lo contrario (artefactos a partir de clases) y xjc genera clases a partir de un XSD.
9. Se necesita crear una vista en la base de datos SQL Server para saber cuántos expedientes ha tramitado cada usuario. ¿Cuál sería la forma correcta de crearla?
   - **Respuesta correcta:** CREATE VIEW ExpTramitados AS SELECT IdUsuarioTramitador, COUNT(IdExpediente) FROM Expedientes GROUP BY IdUsuarioTramitador;
   - **Clave:** Para contar por usuario hay que agrupar por IdUsuarioTramitador y usar COUNT. a) no tiene GROUP BY, en b) IdExpediente no está agrupado ni agregado y d) suma identificadores en lugar de contarlos.
10. Al acceder a la aplicación se quiere mostrar una serie de información para los administradores. ¿Qué sentencia de SQL Server es la correcta para obtener los últimos 10 usuarios dados de alta en una tabla de 100 usuarios?
   - **Respuesta correcta:** SELECT TOP(10) Nombre, Apellido1, Apellido2 FROM Usuarios ORDER BY FechaCreacion DESC;
   - **Clave:** Los últimos 10 dados de alta se obtienen ordenando por fecha de creación descendente y tomando los 10 primeros con TOP(10).
11. Debido a unas pruebas realizadas en el entorno de preproducción, la secuencia de la identidad de una tabla de SQL Server se ha desajustado y necesita reiniciarla. ¿Cómo lo haría?
   - **Respuesta correcta:** DBCC CHECKIDENT(‘TablaPruebas');
   - **Clave:** DBCC CHECKIDENT('tabla') comprueba el valor de identidad y lo corrige si es necesario (con RESEED se fija un valor concreto). Con NORESEED solo informa, sin cambiarlo. RESETIDENT no existe.
12. Para evitar ataques XSS mediante rastreo MIME se va a añadir una cabecera a las respuestas de las dos APIs al frontend. ¿De qué cabecera se trata?
   - **Respuesta correcta:** X-Content-Type-Options: nosniff
   - **Clave:** X-Content-Type-Options: nosniff impide que el navegador «adivine» el tipo MIME del contenido, lo que evita que un fichero se interprete como script. X-Frame-Options protege frente al clickjacking.
13. En las peticiones a la API de persistencia observa que se incluye la cabecera:
Authorization: Bearer eyJhbG.eyJzdW.KMUFsI
¿De qué tipo de autenticación se trata?
   - **Respuesta correcta:** A través de un JWT (JSON Web Token).
   - **Clave:** «Authorization: Bearer» con un token de tres partes en Base64URL separadas por puntos (cabecera.carga.firma) es un JSON Web Token (JWT).
14. Revisando el código HTML del apartado de gestión de usuarios de la aplicación ha detectado un problema de accesibilidad web:
<h1>Gestión de usuarios</h1>
<span><strong>Seleccione un usuario para ver acciones</strong></span>
<h3>Administradores</h3>
Indique cuál es:
   - **Respuesta correcta:** Hay un salto en la jerarquía de encabezados, de <h1> a <h3>, sin pasar por <h2>.
   - **Clave:** Los encabezados deben seguir una jerarquía sin saltos (WCAG 1.3.1 y 2.4.6): de <h1> no se debe pasar a <h3> sin un <h2>.
15. En la API de persistencia encuentra una clase con el siguiente método:
public void crearExpediente() {
this.expediente.crearCarpetas();
this.expediente.crearDocumentos();
this.expediente.crearIndice();
}
¿Qué patrón de diseño se está utilizando?
   - **Respuesta correcta:** Builder.
   - **Clave:** Builder separa la construcción de un objeto complejo en pasos (crear carpetas, documentos e índice) y permite construirlo paso a paso.
16. Se va a proceder a realizar pruebas unitarias en la API de persistencia con la herramienta Nunit 3.0. ¿Cuál de las siguientes opciones es una definición correcta de una clase de pruebas?
   - **Respuesta correcta:** [TestFixture] public sealed class Tests { [Test] public void Test() {} }
   - **Clave:** En NUnit, [TestFixture] marca la clase de pruebas y [Test] cada método de prueba; [TestCase] y [TestCaseSource] sirven para pruebas parametrizadas.
17. Uno de sus compañeros ha desarrollado un servicio REST que recibe un JSON y le ha pedido ayuda para probar su funcionamiento, para lo cual va a utilizar la herramienta Postman versión 12. ¿Con qué tipo de dato debería enviar el cuerpo de la petición?
   - **Respuesta correcta:** raw
   - **Clave:** En Postman, para enviar JSON se elige el cuerpo «raw» con el tipo JSON, que añade Content-Type: application/json. x-www-form-urlencoded es para formularios.
18. Se ha detectado un error en una de las últimas subidas de código a la rama develop del repositorio. Tras una fase de investigación, sospecha que el error está en un commit concreto. ¿Con qué operación de Git puede incorporar ese commit a una rama aparte para continuar su investigación?
   - **Respuesta correcta:** git cherry-pick
   - **Clave:** git cherry-pick aplica en la rama actual los cambios de un commit concreto de otra rama.
19. Un compañero le consulta por los formatos en los que puede generar la documentación de OpenAPI/Swagger. ¿Cuáles son?
   - **Respuesta correcta:** YAML y JSON.
   - **Clave:** Una especificación OpenAPI se escribe en YAML o en JSON.
20. Para evitar ataques de denegación de servicio se ha decidido implementar un control de peticiones máximas en un periodo de tiempo concreto (rate limiting). ¿Qué código HTTP deberá devolverse cuando un usuario alcance el límite establecido?
   - **Respuesta correcta:** 429
   - **Clave:** 429 Too Many Requests indica que se ha superado el límite de peticiones; puede ir acompañado de la cabecera Retry-After. 503 es servicio no disponible y 502, puerta de enlace incorrecta.
21. ¿Con qué tipo de fichero debe trabajar si desea implementar pruebas unitarias en un componente del frontend?
   - **Respuesta correcta:** spec.ts
   - **Clave:** En Angular las pruebas unitarias de un componente van en el fichero *.spec.ts (Jasmine/Karma o Jest).
22. En uno de los componentes del frontend detecta la siguiente expresión regular para controlar el campo de entrada del teléfono:
[\+34|34]*[ -]*(3)[0-9]{8}
¿Cuál de las siguientes opciones cumple la expresión regular?
   - **Respuesta correcta:** +34641992011
   - **Clave:** La expresión no está anclada, así que basta con que una parte de la cadena encaje: exige un «3» seguido de 8 dígitos. En «+34641992011», el 3 de «+34» va seguido de 46419920. Las demás no tienen ningún 3 seguido de 8 dígitos (en c) el espacio lo impide).
23. Le consultan si conoce alguna herramienta para formatear el código de la aplicación. ¿Cuál de las siguientes es una opción válida para ello?
   - **Respuesta correcta:** Prettier.
   - **Clave:** Prettier es un formateador de código (JavaScript, TypeScript, CSS, HTML…). SonarQube y PMD hacen análisis estático de calidad y Quokka es un entorno para probar JavaScript en directo.
24. En la Subdirección se han sustituido los ordenadores utilizados para desarrollar aplicaciones, y por tanto, debe clonarse el repositorio de código de la aplicación para continuar su trabajo. ¿Con qué comando de Git puede hacerlo?
   - **Respuesta correcta:** git clone
   - **Clave:** git clone copia un repositorio remoto completo (historial y ramas) en local. git init crea un repositorio vacío.
25. Tras realizar una modificación en la API de Java se necesita aumentar el número de versión de la API. ¿Qué fichero deberá modificar para ello, suponiendo que se usa Maven 3.9?
   - **Respuesta correcta:** pom.xml
   - **Clave:** En Maven la versión del artefacto está en el elemento <version> del pom.xml. package.json es de npm y .csproj, de .NET.

## [IV] TAI LI 2025 extraordinario · Supuesto II (Sistemas)

**Enunciado / Contexto:** La Subdirección General de Tecnologías de la Información y Comunicaciones del Ministerio donde usted trabaja (en adelante SGTIC), se encuentra actualmente en un proceso continuo de modernización y mejora de su infraestructura tecnológica, incorporando progresivamente nuevas soluciones y sustituyendo aquellas que han quedado más obsoletas, por lo que coexisten soluciones tradicionales con otras más actuales. No obstante, algunas de estas herramientas continúan siendo funcionales y válidas en los entornos descritos, por lo que es necesario seguir gestionándolas y manteniéndolas.

Se le ha encargado la administración de ciertos servidores que alojan diversas bases de datos y aplicaciones web.

Entre los servidores de bases de datos se encuentran 2 servidores SQL Server 2019 en clúster que funcionan bajo Windows Server 2019.

Como servidores web que publican las aplicaciones web, tenemos:
• 2 servidores IIS 10.0
• 2 servidores Tomcat 9

Los servidores con IIS funcionan bajo Windows Server 2019 y los servidores con Tomcat funcionan bajo Linux RedHat Enterprise Linux 8 (en adelante RHEL), donde el servicio Tomcat 9 está registrado como tomcat9.service

Como servicio de correo se utiliza Exchange Online de Microsoft 365, en cuyo tenant usted tiene permisos de administración global.

En el organismo, además, usted tiene que gestionar switches Cisco IOS 15.x para poder hacer verificaciones post configuración, y la DMZ aloja, entre otros servicios, el servidor web01 (Nginx).

Entre sus tareas como integrante del Servicio de Sistemas, Comunicaciones y Seguridad Informática de la SGTIC también se encuentra el mantenimiento y operación de los distintos elementos que conforman la infraestructura tecnológica de la SGTIC, así como el diagnóstico y resolución de las incidencias que afecten a dichos elementos.

Salvo indicación expresa, usted dispone de los permisos necesarios para realizar todas las operaciones requeridas y se encuentra en los directorios o lugares adecuados para realizar las consultas que se le indican.

A continuación, se le solicita que responda a las siguientes cuestiones relacionadas con su trabajo en el organismo referidas a la infraestructura anteriormente especificada:

1. En el servidor RHEL se tiene un fichero script.sh con permisos -rw-r--r--, ¿qué comando permite hacerlo ejecutable solo por el propietario, sin modificar los permisos de grupo ni otros usuarios?
   - **Respuesta correcta:** chmod u+x script.sh
   - **Clave:** chmod u+x añade el permiso de ejecución solo al propietario (u). chmod +x o a+x lo añaden a todos y 755 cambia también los permisos de grupo y otros.
2. También necesita saber en RHEL cuál de los siguientes comandos se utiliza para crear un nuevo directorio en la ubicación actual:
   - **Respuesta correcta:** mkdir nuevo_directorio
   - **Clave:** mkdir crea directorios. touch crea ficheros vacíos o actualiza su fecha y md es el comando de Windows.
3. Le han asignado una incidencia referida a un sistema Linux y le preguntan qué muestra el comando hostname -f
   - **Respuesta correcta:** Muestra el nombre completo cualificado (FQDN) del equipo.
   - **Clave:** hostname -f (--fqdn) muestra el nombre de dominio completo (FQDN) del equipo; hostname -s muestra el nombre corto.
4. En los servidores Windows 2019 Standard del organismo se le solicita comprobar con netsh advfirewall el estado del perfil activo del Firewall de Windows. Indique cómo debería realizarlo desde la línea de comandos:
   - **Respuesta correcta:** netsh advfirewall show currentprofile
   - **Clave:** netsh advfirewall show currentprofile muestra la configuración y el estado del perfil activo; show allprofiles muestra todos.
5. También se necesita activar el Firewall de Windows para el perfil actual con netsh advfirewall. ¿Qué comando utilizaría?
   - **Respuesta correcta:** netsh advfirewall set currentprofile state on
   - **Clave:** netsh advfirewall set currentprofile state on activa el firewall en el perfil actual (allprofiles para todos).
6. En un servidor con IIS 10 sobre Windows Server 2019, se necesita crear una copia de seguridad manual de la configuración actual del servidor utilizando AppCmd, a la que debe llamar "BackupManual". ¿Qué comando utilizaría?
   - **Respuesta correcta:** appcmd add backup "BackupManual"
   - **Clave:** appcmd add backup "Nombre" guarda una copia de la configuración de IIS en %windir%\System32\inetsrv\backup; se restaura con appcmd restore backup.
7. Y, ¿qué comando utilizaría para conocer todas las copias de seguridad de configuración del IIS?
   - **Respuesta correcta:** appcmd list backup
   - **Clave:** appcmd list backup lista las copias de seguridad de la configuración de IIS.
8. En el organismo se están planteando cambiar el sistema de copias de seguridad. ¿Con qué sistema se podrían eliminar las cintas?
   - **Respuesta correcta:** VTL
   - **Clave:** Una VTL (biblioteca de cintas virtual) emula una librería de cintas sobre disco, de modo que el software de copias sigue funcionando sin cintas físicas.
9. Está en una reunión de comunicaciones sobre TLS 1.3, cuando un servidor negocia la comunicación, recibe el mensaje "ClientHello" y acepta los parámetros propuestos, ¿qué ocurre en un flujo válido?
   - **Respuesta correcta:** El servidor manda el mensaje ServerHello.
   - **Clave:** En TLS 1.3, si el servidor acepta los parámetros del ClientHello responde con ServerHello (si necesita otro grupo de claves, con HelloRetryRequest), seguido de EncryptedExtensions, Certificate, CertificateVerify y Finished.
10. En los servidores que funcionan con Tomcat 9 se le solicita reiniciar el servicio de Tomcat, ¿cómo lo haría?
   - **Respuesta correcta:** systemctl restart tomcat9
   - **Clave:** En Debian y Ubuntu la unidad de systemd de Tomcat 9 se llama tomcat9: systemctl restart tomcat9 para el servicio y lo vuelve a arrancar.
11. En el organismo se usa como servicio de correo Microsoft 365, y se quiere configurar una aplicación para que envíe correos de manera segura. ¿Cuál es el puerto que se debería usar para poder utilizar el SMTP autenticado con STARTTLS?
   - **Respuesta correcta:** 587
   - **Clave:** El envío autenticado de los clientes (submission) con STARTTLS usa el puerto 587; Microsoft 365 usa smtp.office365.com:587. 993 es IMAPS, 995 POP3S y 143 IMAP.
12. También, para el servidor Windows 2019 Standard que contiene el DA (Directorio Activo), le preguntan cuál sería el comando cmdlet de PowerShell para crear un nuevo sitio llamado PLANI:
   - **Respuesta correcta:** New-ADReplicationSite PLANI
   - **Clave:** New-ADReplicationSite crea un sitio de Active Directory. Los sitios representan la topología física y controlan la replicación y la autenticación.
13. En un puerto de un switch Cisco se quiere conectar un PC de la VLAN de usuarios, denominada VLAN 10, ¿con qué sentencia/s se configura correctamente?
   - **Respuesta correcta:** "switchport mode access" y "switchport access vlan 10"
   - **Clave:** Un puerto de acceso para un equipo final se configura con switchport mode access y switchport access vlan 10. El modo trunk es para enlaces entre switches que transportan varias VLAN.
14. Le solicitan revisar rápidamente las 50 últimas líneas del registro del servicio nginx usando el journal, ¿qué orden es correcta?
   - **Respuesta correcta:** journalctl -u nginx -n 50
   - **Clave:** journalctl -u unidad -n N muestra las N últimas entradas del registro de una unidad de systemd; -f las sigue en tiempo real.
15. Se ha observado que el servicio nginx del servidor web01 no arranca y el log indica un error "permission denied" al acceder a /var/www/html. El sistema tiene configurado SELinux en modo enforcing. ¿Qué herramienta permite analizar la causa concreta del bloqueo?
   - **Respuesta correcta:** sealert
   - **Clave:** sealert (setroubleshoot) analiza las denegaciones de SELinux registradas en audit.log y explica la causa y la posible solución. restorecon restaura contextos y getsebool consulta booleanos.
16. En el organismo se quiere disponer de un sistema de vigilancia de la red y se ha optado por la sonda SAT INET del CCN- CERT. Según su arquitectura, ¿cómo se realizan las comunicaciones de la sonda con el sistema central?
   - **Respuesta correcta:** Por medio de un túnel cifrado se inicia desde la sonda hacia el sistema central.
   - **Clave:** En el servicio SAT-INET del CCN-CERT, la sonda instalada en el organismo inicia un túnel cifrado hacia el sistema central del CCN-CERT, por el que envía los eventos.
17. El organismo dispone de una red con dirección 192.168.1.0/24 y necesita dividirla en subredes de modo que cada subred disponga de al menos 100 hosts utilizables. ¿Cuál de las siguientes máscaras sería la más adecuada?
   - **Respuesta correcta:** /25
   - **Clave:** Para al menos 100 equipos hacen falta 7 bits de host (2⁷ − 2 = 126): máscara /25. Una /26 solo da 62.
18. Le preguntan cuál de los siguientes prefijos de dirección IPv6 define direcciones de tipo Multicast:
   - **Respuesta correcta:** FF00::/8
   - **Clave:** FF00::/8 es multidifusión en IPv6. FE80::/10 es enlace local, FC00::/7 son direcciones locales únicas (ULA) y FEC0::/10, site-local (obsoletas).
19. Su organismo dispone de un sistema Docker en uno de los servidores RHEL. ¿Qué comando permite listar todos los contenedores, incluidos los detenidos independientemente de su estado?
   - **Respuesta correcta:** docker ps -a
   - **Clave:** docker ps -a (o docker container ls -a) lista todos los contenedores, también los detenidos. Sin -a, solo los que están en ejecución.
20. Se necesita obtener los nombres de los servicios que están en ejecución en un sistema Windows mediante PowerShell. ¿Cuál de los siguientes comandos devuelve ese resultado?
   - **Respuesta correcta:** Get-Service | Where-Object {$_.Status -eq "Running"} | Select-Object Name
   - **Clave:** El estado de un servicio en ejecución es «Running» (los demás posibles son Stopped, Paused, etc.); Where-Object filtra y Select-Object Name se queda con el nombre.
21. Señale la respuesta correcta acerca de la técnica de multiplexación CDMA:
   - **Respuesta correcta:** Utiliza una secuencia de bits (chips) de modo que permite que diferentes señales compartan una misma banda de frecuencia.
   - **Clave:** CDMA asigna a cada usuario un código (secuencia de chips) que ensancha el espectro y permite que varias señales compartan la misma banda. La opción a) describe OFDM y la c), CSMA.
22. Si en el organismo se desea desplegar una red inalámbrica de nueva generación basada en WiFi 6, ¿qué estándar IEEE corresponde a esta tecnología?
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Wi-Fi 6 es IEEE 802.11ax. 802.11ac es Wi-Fi 5 y 802.11be, Wi-Fi 7.
23. En SNMP, el conjunto de OID (Object IDentifier) que tiene disponible un dispositivo se conoce como:
   - **Respuesta correcta:** MIB (Management Information Base).
   - **Clave:** La MIB (Management Information Base) es la colección de objetos gestionables de un dispositivo, cada uno identificado por un OID jerárquico.
24. En el servidor de Base de Datos SQL Server del organismo, ¿qué puerto por defecto usa el Motor de base de datos (instancia predeterminada)?
   - **Respuesta correcta:** TCP 1433
   - **Clave:** El motor de SQL Server (instancia predeterminada) escucha en el puerto TCP 1433; el servicio SQL Server Browser usa UDP 1434.
25. ¿Qué registro DNS dirige el correo entrante al servidor del dominio?
   - **Respuesta correcta:** MX
   - **Clave:** El registro MX indica los servidores que reciben el correo del dominio, con una prioridad. A asocia un nombre a una IPv4 y CNAME es un alias.

## [III] TAI LI 2024 modelo A · Supuesto I (Desarrollo)

**Enunciado / Contexto:** El organismo en el que usted presta servicios es el órgano competente para la concesión de unas becas para personas opositoras y, por tanto, ha surgido la necesidad de desarrollar un sistema de información que cubra todas las fases que se producen en la concesión de las becas.

A continuación, se expone parte del modelo de datos del sistema, donde los atributos señalados en negrita son claves primarias y los señalados en cursiva, claves foráneas:

El sistema, en su parte frontend, permitirá la firma y presentación de solicitudes, subsanaciones y alegaciones por parte de los interesados una vez se autentiquen. También permitirá la descarga de los distintos listados que se publiquen por parte de los empleados públicos del organismo que tramita estas becas.

Por otra parte, el backend dará el servicio necesario al frontend y, además, permitirá a los empleados públicos del organismo, desde una aplicación de gestión, visualizar la información y documentación de las solicitudes, subsanaciones y alegaciones presentadas, así como la publicación de los listados mencionados anteriormente.

Para el desarrollo del frontend se utilizará un framework de desarrollo web con JavaScript, HTML5 y CSS3, mientras que el backend podrá desarrollarse con .NET o Java, dependiendo de la experiencia y conocimientos de los desarrolladores del organismo.

También se ha decidido usar GitHub (plataforma de desarrollo colaborativo para alojar proyectos utilizando el sistema de control de versiones Git) para poder compartir el trabajo entre los desarrolladores en la cual se puede almacenar, compartir y trabajar de forma conjunta en el código. De esta forma se permite seguir y administrar los cambios en el código a lo largo del tiempo.

Adicionalmente, se utilizará un gestor documental para la gestión de la documentación aportada en cada uno de los trámites por los interesados, así como los respectivos servicios del Catálogo de Servicios de Administración Digital que puedan reutilizarse.

1. ¿Qué elemento HTML utilizaría para impedir que el e-mail exceda los 100 caracteres cuando el interesado lo cumplimente?
   - **Respuesta correcta:** <input type=''email'' id=''email'' name=''email'' maxlength=''100''>
   - **Clave:** maxlength limita el número de caracteres que se pueden escribir. size solo fija el ancho visible, max es el valor máximo de los campos numéricos y de fecha y length no existe.
2. ¿Qué ORM podría utilizar, en función de la solución de backend escogida?
   - **Respuesta correcta:** Entity Framework en .NET e Hibernate en Java.
   - **Clave:** Entity Framework (Core) es el ORM de .NET e Hibernate el más usado en Java, como implementación de JPA. JPA es una especificación de Java y Spring Data, un módulo de Spring.
3. ¿Qué sentencia habría que ejecutar si se quiere añadir un nuevo registro a la tabla "CuerpoBecado"?
   - **Respuesta correcta:** INSERT INTO CuerpoBecado (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar de Informática');
   - **Clave:** En SQL las cadenas van entre comillas simples y la sintaxis es INSERT INTO tabla (columnas) VALUES (…). a) tiene una comilla sin cerrar, b) no entrecomilla los literales y c) usa «INSERT TO».
4. ¿Qué tipo de correspondencia hay entre las tablas "SolicitudBeca" y "FicheroAdjunto"?
   - **Respuesta correcta:** Un registro de SolicitudBeca puede tener N registros de FicheroAdjunto.
   - **Clave:** En el modelo, la «pata de gallo» (cero o muchos) del lado de FicheroAdjunto indica que una solicitud puede tener N ficheros adjuntos y que cada fichero pertenece a una sola solicitud (1:N).
5. A este sistema le es de aplicación la normativa vigente de accesibilidad de sitios web. ¿Qué herramienta automatizada utilizaría para probar que la aplicación cumple con los estándares de accesibilidad?
   - **Respuesta correcta:** QualWeb.
   - **Clave:** QualWeb es un evaluador automático de accesibilidad web según WCAG (es el motor del validador del Observatorio de Accesibilidad). Las demás opciones no son herramientas de accesibilidad conocidas.
6. El formulario de solicitud será extenso y tendrá muchas consultas de datos. ¿Qué utilizaría para renderizar la página en el servidor?
   - **Respuesta correcta:** Server Side Rendering.
   - **Clave:** Con Server Side Rendering el servidor genera el HTML de la página. SSE, Ajax y WebSocket son mecanismos de comunicación cliente-servidor, no de renderizado.
7. El proceso de presentación de solicitud implica la autenticación del usuario, la firma de la solicitud, el guardado en base de datos, la generación de un asiento registral y la generación de un justificante de presentación. ¿Qué diagrama UML utilizaría para representar las acciones implicadas en este flujo?
   - **Respuesta correcta:** Diagrama de secuencia.
   - **Clave:** Según la plantilla oficial, el diagrama de secuencia, que muestra la interacción ordenada en el tiempo entre los participantes del flujo (usuario, firma, base de datos, registro y justificante). El diagrama E/R no es de UML.
8. En caso de utilizar Java para el backend, ¿qué tecnología puede utilizar para generar un cliente de servicios web?
   - **Respuesta correcta:** Apache CXF.
   - **Clave:** Apache CXF es un framework de servicios web (JAX-WS y JAX-RS) que genera clientes a partir de un WSDL (wsdl2java). Flink procesa flujos de datos, Xalan es un procesador XSLT y Xerces, un parser XML.
9. En un entorno de desarrollo Java, ¿qué utilizaría para mapear elementos XML a clases?
   - **Respuesta correcta:** JAXB.
   - **Clave:** JAXB (Jakarta XML Binding) mapea clases Java a XML y viceversa. JPA mapea a bases de datos relacionales, JAX-RS es para servicios REST y JAXR, para registros XML.
10. Está escogiendo herramientas que le permitan analizar y mejorar la calidad del código. ¿Cuál de las siguientes NO le será de ayuda?
   - **Respuesta correcta:** Mercurial.
   - **Clave:** Mercurial es un sistema de control de versiones, no una herramienta de calidad de código. SonarQube, PMD y los linters sí lo son.
11. Necesita controlar el plazo de presentación de solicitudes. Suponiendo que utiliza Java en el backend, ¿qué clase nativa de Java puede utilizar para trabajar con una fecha y hora simultáneamente?
   - **Respuesta correcta:** LocalDateTime.
   - **Clave:** java.time.LocalDateTime representa fecha y hora (sin zona horaria). LocalDate solo guarda la fecha, LocalTime solo la hora y OffsetTime, la hora con desfase UTC.
12. Para que la aplicación de gestión pueda interactuar con esta aplicación, se va a exponer una capa de servicios web. ¿Cuál de las siguientes opciones NO es válida para documentar dichos servicios?
   - **Respuesta correcta:** REST.
   - **Clave:** REST es un estilo arquitectónico, no un lenguaje para documentar servicios. RAML y OpenAPI documentan APIs REST y WSDL, servicios SOAP.
13. Se desea añadir una tabla "Subsanacion" con las columnas numéricas IdSubsanacion e IdSolicitudBeca y la columna alfanumérica de 2000 caracteres TextoFundamento. ¿Cuál de las siguientes sentencias sería la correcta?
   - **Respuesta correcta:** CREATE TABLE Subsanacion (IdSubsanacion bigint, IdSolicitudBeca bigint, TextoFundamento varchar(2000));
   - **Clave:** La sintaxis es CREATE TABLE nombre (columna tipo, …). CREATE TABLE … AS se usa con una consulta (CREATE TABLE AS SELECT) y CREATE NEW TABLE no existe.
14. Se espera un alto volumen de concurrencia en el sistema. ¿Qué nivel de aislamiento de base de datos debería configurar para que no se produzcan lecturas sucias ni lecturas no repetibles, pero sí lecturas fantasmas?
   - **Respuesta correcta:** Repeatable read.
   - **Clave:** REPEATABLE READ evita las lecturas sucias y las no repetibles, pero permite las lecturas fantasma.
15. Se ha determinado que es necesaria la integración de la aplicación con GEISER, cuyos servicios web son de naturaleza SOAP. ¿Con qué firmará las peticiones generadas por la aplicación?
   - **Respuesta correcta:** WS-Security.
   - **Clave:** Los servicios SOAP se firman con WS-Security (firma XML en la cabecera del mensaje). SAML es un estándar de aserciones de identidad y JWT es más propio de APIs REST.
16. Se quiere utilizar la librería iText de .NET para generar un documento PDF que sirva como justificante de presentación al interesado. ¿Con qué comando instalaría el paquete NuGet?
   - **Respuesta correcta:** dotnet add package iText.
   - **Clave:** Los paquetes NuGet se instalan con dotnet add package NombrePaquete.
17. Según "Técnicas y Practicas" de Métrica v3, si se quisiera optimizar el modelo físico de datos para reducir o simplificar el número de accesos a la base de datos, ¿cuál de las siguientes acciones se aplicaría?
   - **Respuesta correcta:** Introducir elementos redundantes.
   - **Clave:** En la optimización del modelo físico, Métrica v3 contempla introducir redundancia de forma controlada (desnormalización) para reducir los accesos a la base de datos.
18. Suponiendo que se utilizara la metodología ágil SCRUM, si durante un sprint, se da cuenta de que se está aplicando una mala práctica que puede enlentecer el proyecto, ¿en qué reunión comentará esa mala práctica, para buscar la mejora continua y evitar aplicarla en los siguientes sprints?
   - **Respuesta correcta:** En la Sprint Retrospective.
   - **Clave:** En la Sprint Retrospective el equipo analiza cómo ha trabajado (personas, procesos y herramientas) y acuerda mejoras para los siguientes sprints.
19. También el sistema se integrará con la PID (Plataforma de Intermediación de Datos), cuya plataforma actual se define como una arquitectura orientada a servicios (SOA). ¿Cuáles son los componentes principales de esta arquitectura?
   - **Respuesta correcta:** Servicio, Proveedor de servicios, Consumidor de servicios y Registro de servicios.
   - **Clave:** Los componentes de una arquitectura SOA son el servicio, el proveedor, el consumidor y el registro de servicios, donde los servicios se publican y descubren (por ejemplo, UDDI).
20. Tras estudiar varias opciones se ha decidido utilizar .NET con C# para desarrollar el backend, ¿cómo puede indicar la opcionalidad de un tipo de dato?
   - **Respuesta correcta:** int? Telefono
   - **Clave:** En C#, int? (Nullable<int>) permite que un tipo de valor acepte null. ?? es el operador de fusión de nulos.
21. Para diseñar el estilo de los campos de entrada obligatorios del formulario de solicitud se va a hacer uso del siguiente selector CSS: "input:required". ¿Cuál es su especificidad?
   - **Respuesta correcta:** 0-1-1.
   - **Clave:** Especificidad (id-clase-tipo): input es un selector de tipo (0-0-1) y :required una pseudoclase, que cuenta como clase (0-1-0). Total: 0-1-1.
22. Se quiere facilitar el uso de herramientas de asistencia en la página. ¿Qué atributo utilizaría para indicar que un elemento se actualizará?
   - **Respuesta correcta:** aria-live.
   - **Clave:** aria-live marca una región cuyo contenido se actualizará dinámicamente, para que los lectores de pantalla anuncien los cambios.
23. Para resolver una incidencia, necesita saber qué ficheros adjuntos de la solicitud del interesado con DNI 00000000T para el año 2024 no son PDF. ¿Cómo los obtendría?
   - **Respuesta correcta:** SELECT * FROM FicheroAdjunto WHERE Denominacion NOT LIKE '%.pdf' AND IdSolicitudBeca = (SELECT IdSolicitudBeca FROM SolicitudBeca WHERE AñoConvocatoria = 2024 AND IdInteresado = (SELECT IdInteresado FROM Interesado WHERE DocumentoIdentidad = '00000000T'))
   - **Clave:** Hace falta NOT LIKE '%.pdf' (% para cualquier prefijo) y la subconsulta debe filtrar al interesado por su documento con FROM Interesado WHERE DocumentoIdentidad = '00000000T'. a) busca los PDF, b) no filtra al interesado y d) olvida el comodín %.
24. ¿Qué tendrá que configurar en el backend si quiere restringir que las únicas peticiones HTTP de origen cruzado iniciadas desde scripts que se acepten procedan del frontend?
   - **Respuesta correcta:** CORS.
   - **Clave:** CORS permite al servidor indicar, con Access-Control-Allow-Origin, qué orígenes pueden hacer peticiones de origen cruzado desde scripts. CSP controla de dónde puede cargar recursos la página y HSTS obliga a usar HTTPS.
25. Quiere facilitar la incorporación de otros desarrolladores al proyecto y para ello, en el repositorio de código, va a crear un fichero en el que incluirá, entre otra información, el propósito del proyecto y cómo arrancarlo localmente. Esa información se incluirá en el fichero:
   - **Respuesta correcta:** README.MD.
   - **Clave:** El README.md describe el proyecto (propósito, instalación y cómo arrancarlo) y GitHub lo muestra en la portada del repositorio. CODEOWNERS asigna responsables y LICENSE contiene la licencia.

## [IV] TAI LI 2024 modelo A · Supuesto II (Sistemas)

**Enunciado / Contexto:** El Ministerio de Educación, Formación Profesional y Deportes tiene una red asignada en el Plan de Direccionamiento de la AGE 10.9.0.0/16 y ha creado un organismo para la enseñanza online de formadores, OEOF (en adelante nos referiremos en este supuesto sólo como “organismo”), al que le ha correspondido la última de las subredes de las 16 en las que se ha dividido la red ministerial.

El sistema de enseñanza online de formadores se fundamenta en un servidor de formación accesible también desde Internet en la URL https://www.profesores.es. Los servidores de este sistema (web, http, DNS, DHCP, LDAP), se van a instalar con sistema operativo Linux Ubuntu. El portal web está montado usando Apache Tomcat.

El certificado del portal (SSL) estará asociado al dominio profesores.es. Para poder gestionar el correo de los profesores, se ha instalado un servidor de correo con tecnología Postfix.

Los DNS se han instalado usando el software BIND así como la asignación dinámica de direcciones IP mediante DHCP.

Hay un servidor llamado BIBLIOTECA que contiene un compendio de documentos e información de utilidad para los profesores. El acceso está permitido por RDP. En los elementos de configuración está permitido el acceso remoto para todos los usuarios que en el Directorio Activo estén en el Grupo de Profesores. El resto no podrán conectarse. No hay elementos de red que impidan la conexión libre por el puerto RDP 389 a dicho servidor, desde su misma VLAN.

La base de datos de la biblioteca es MySQL.

Además, sobre servidores Ubuntu, se han instalado herramientas de detección de vulnerabilidades (Tenable Nessus y Nmap) y de monitorización de sistemas y de aplicaciones web (Nagios).

Los usuarios de la red (profesores) usan escritorios virtuales.

Los switches para configurar las VLANs son CISCO (usan sistema operativo Cisco IOS).

El CPD principal del organismo tiene un respaldo en un CPD secundario, pero no está configurado como activo-activo y los cambios de los servicios tienen que pasarse manualmente. Tiene redundancia de componentes y de suministro eléctrico y de red. El CPD es TIER III.

Salvo que se indique lo contrario en el enunciado, se supone que usted posee permisos de administrador.

1. ¿Cuántas direcciones hay disponibles para hosts en la subred del organismo?
   - **Respuesta correcta:** 4094
   - **Clave:** La /16 dividida en 16 subredes usa 4 bits más: /20. Cada subred tiene 2¹² − 2 = 4094 equipos; la última es 10.9.240.0/20.
2. Al arrancar el servidor donde se aloja la web de profesores, aparecen errores en la partición sda8. ¿Qué comando hay que usar para reparar de forma automática los errores en el sistema de ficheros correspondiente, que no ha podido montarse?
   - **Respuesta correcta:** fsck -y /dev/sda8
   - **Clave:** fsck comprueba y repara sistemas de ficheros; con -y responde «sí» automáticamente a todas las reparaciones. Debe ejecutarse con la partición desmontada.
3. Analizando la seguridad del sistema, surge la duda de si abrir o no el puerto 80 en un servidor web expuesto mediante HTTPS. El Centro Criptológico Nacional recomienda:
   - **Respuesta correcta:** Disponer del puerto TCP/80, configurando el servidor web para que lleve a cabo una redirección automática de HTTP a HTTPS.
   - **Clave:** El CCN recomienda mantener el puerto 80 abierto solo para redirigir automáticamente de HTTP a HTTPS (mejor aún con HSTS), de modo que el usuario siempre acabe en la conexión cifrada.
4. El CPD donde está alojado el sistema tiene una puerta cuyo control de acceso es con tarjeta inteligente y PIN, que sólo conocen los operadores. Hace dos días, se supo que alguien no autorizado había entrado esperando agazapado a que alguien autorizado entrase, pasando detrás de él sin que éste advirtiera que tenía a un intruso detrás. Este incidente de ingeniería social en seguridad física se conoce con el nombre de:
   - **Respuesta correcta:** Tailgating o piggybacking.
   - **Clave:** El tailgating o piggybacking consiste en colarse en una zona restringida detrás de una persona autorizada, aprovechando su acceso.
5. El organismo tiene, para controlar la seguridad física del CPD, un circuito cerrado de televisión con cámaras que usa una red coaxial y se necesita interconectar esta red a la red local Ethernet para poder monitorizarlas. ¿Con qué dispositivo de red puede hacerlo?
   - **Respuesta correcta:** Una pasarela (gateway).
   - **Clave:** Una pasarela (gateway) interconecta redes con tecnologías o protocolos distintos, como la red coaxial del CCTV y la LAN Ethernet. Un switch o un repetidor trabajan con la misma tecnología.
6. En el sistema se utilizan los protocolos DNS y FTP seguro. De acuerdo con el modelo TCP/IP, estos protocolos se diferencian en que:
   - **Respuesta correcta:** FTP es un protocolo de usuario y DNS es un protocolo de soporte.
   - **Clave:** En la clasificación clásica de TCP/IP, FTP es un protocolo de usuario (aplicación final) y DNS un protocolo de soporte, porque da servicio a otras aplicaciones.
7. En un switch Cisco que hay en la organización, se ejecuta el comando "switchport access vlan 1". Esto permitirá:
   - **Respuesta correcta:** Asignar un puerto a la VLAN 1.
   - **Clave:** switchport access vlan 1, en el modo de configuración de una interfaz, asigna ese puerto a la VLAN 1 como puerto de acceso.
8. La base de datos se ha corrompido y además, los usuarios no pueden acceder a la información. Se tiene toda la información de cómo se produjo el incidente y cuál es la persona que lo ha causado y por qué, pero, este incidente, ¿a qué dimensión o dimensiones de la seguridad afecta?
   - **Respuesta correcta:** A la disponibilidad porque no está accesible la base de datos y la integridad porque el fichero de la base de datos está corrupto.
   - **Clave:** El incidente afecta a la disponibilidad (los usuarios no acceden a la información) y a la integridad (los datos están corruptos). Como se conoce el origen y el responsable, la trazabilidad no se ha visto afectada.
9. La red de área local está implementada con Gigabit Ethernet y, al conectar un nuevo dispositivo a la red, en su tarjeta, parpadea una luz de color naranja. ¿A qué puede deberse?
   - **Respuesta correcta:** A que la tarjeta de red del dispositivo transmite a menor velocidad de la que permite la red.
   - **Clave:** Según la plantilla oficial, en muchas tarjetas el LED naranja (ámbar) indica que el enlace se ha establecido a una velocidad inferior a la máxima, por ejemplo 100 Mbit/s en una red Gigabit.
10. Nos anuncian que hay una vulnerabilidad que afecta a una determinada versión del kernel de Linux Ubuntu. ¿Con qué comando podemos saber qué versión del kernel tiene nuestro sistema operativo Ubuntu?
   - **Respuesta correcta:** uname -r
   - **Clave:** uname -r muestra la versión (release) del kernel. uname -o muestra el sistema operativo y uname -a toda la información.
11. Para descargar algunos ficheros del servidor BIBLIOTECA, los administradores están sopesando entre el uso de SFTP y FTPS. Indique, de las siguientes afirmaciones, la INCORRECTA:
   - **Respuesta correcta:** SFTP usa autenticación con certificado (clave pública) mientras que FTPS usa autenticación con usuario y contraseña.
   - **Clave:** La afirmación incorrecta es la b): tanto SFTP como FTPS admiten autenticación con usuario y contraseña o con claves y certificados. SFTP funciona sobre SSH en un único puerto (22) y FTPS es FTP con TLS, con canales de control y de datos.
12. Para la detección de malware complejo y movimiento lateral relacionado con APTs (Advanced Persistent Threats), se ha instalado en los PC de los profesores, la solución del CCN, CLAUDIA. ¿Cómo define el Centro Criptológico Nacional una APT?
   - **Respuesta correcta:** Es un ataque selectivo de ciberespionaje o cibersabotaje llevado a cabo bajo el auspicio o la dirección de un país u organización adversaria, por razones que van más allá de las meramente financieras/delictivas o de protesta política.
   - **Clave:** El CCN define una APT como un ataque selectivo de ciberespionaje o cibersabotaje dirigido o auspiciado por un país u organización adversaria, por razones que van más allá de las financieras o de protesta. CLAUDIA es la herramienta del CCN para detectar este tipo de amenazas en los puestos.
13. Para mejorar la escalabilidad del sistema, está estudiando implantar una arquitectura de microservicios con Kubernetes. ¿Qué protocolos para servicios pueden utilizarse con Kubernetes?
   - **Respuesta correcta:** SCTP, TCP (por defecto) y UDP.
   - **Clave:** Los Service de Kubernetes admiten los protocolos TCP (por defecto), UDP y SCTP.
14. Para poder atender las llamadas de las guardias de sistemas, se han comprado veinte móviles. Su responsable le pide realizar el enrolamiento de estos móviles, pero, ¿en qué consiste esta tarea?
   - **Respuesta correcta:** Emparejar, en el sistema MDM (Mobile Device Management) de la organización, a cada usuario con su móvil.
   - **Clave:** El enrolamiento (inscripción) registra cada dispositivo en el MDM de la organización y lo asocia a su usuario, para aplicarle políticas, perfiles y aplicaciones.
15. Se ha descargado del sitio web del CCN-CERT una herramienta de antimalware y justo debajo aparece un hash de comprobación. ¿Qué tipo de medida de seguridad es este hash en este contexto?
   - **Respuesta correcta:** Una medida para asegurar la integridad del fichero de descarga, pues si al calcular nosotros el hash del fichero descargado no coincide con el que nos aparece en la página del CCN, el fichero descargado no sería válido para su uso.
   - **Clave:** El hash publicado permite comprobar la integridad del fichero descargado: si el hash calculado no coincide, el fichero ha sido alterado o dañado. El hash no desinfecta ni es una firma.
16. Se ha implantado una solución VoIP que usa el protocolo SIP pero, al establecer sesiones con usuarios de fuera del organismo, la llamada se corta o congela y después, se restablece. Este problema no sucede en sesiones entre usuarios internos del organismo, ¿por qué puede ser?
   - **Respuesta correcta:** La salida a Internet está empleando NAT.
   - **Clave:** SIP lleva las direcciones IP y los puertos dentro de sus mensajes (SDP), así que el NAT de salida a Internet puede romper el audio (RTP) con usuarios externos. Se resuelve con STUN, TURN, ICE, ALG o un SBC.
17. Se ha instalado un servidor de correo con Postfix y se está decidiendo si utilizar POP3 o IMAP en los clientes de correo. ¿Cuál de las siguientes opciones es INCORRECTA?
   - **Respuesta correcta:** Con POP3, si los usuarios organizan sus correos electrónicos en un dispositivo mediante carpetas, ya no tendrán que hacerlo en el resto de dispositivos porque se replica la organización en carpetas.
   - **Clave:** La afirmación incorrecta es la d): POP3 descarga los mensajes al dispositivo y no sincroniza carpetas entre dispositivos. Eso es precisamente lo que permite IMAP.
18. Se necesita saber los usuarios que acceden a la base de datos de la biblioteca y desde qué host o IP. Para averiguarlo, en la consola de administración de la base de datos, ejecutará el comando:
   - **Respuesta correcta:** mysql> SELECT user,host FROM mysql.user
   - **Clave:** La tabla mysql.user guarda las cuentas como pares usuario@host. SELECT user, host FROM mysql.user muestra los usuarios y desde qué host o IP pueden conectarse.
19. Se quiere aplicar políticas de seguridad al grupo de usuarios Profesores utilizando Directorio Activo y GPOs. Una buena práctica es definir primero:
   - **Respuesta correcta:** Una Unidad Organizativa (OU) para el grupo de usuarios Profesores.
   - **Clave:** Lo recomendable es crear una unidad organizativa para los usuarios Profesores y vincularle las GPO, ya que las directivas se aplican a sitios, dominios y UO.
20. Como administrador de correo, quiere cambiar el mensaje HELO que aparece cuando se establecen conexiones al servidor SMTP. Actualmente aparece el nombre del servidor, pero quiere que muestre "CORREOBIBLIOTECA" y además, que el cambio se aplique en todos los servidores SMTP que existan, no solo en aquel en el que está trabajando. ¿Cómo lo haría?
   - **Respuesta correcta:** Editando el parámetro $helo_name en /etc/postfix/main.cf y reiniciando posteriormente el servidor Postfix.
   - **Clave:** Según la plantilla oficial, la d): el nombre que Postfix anuncia en el HELO/EHLO se configura en /etc/postfix/main.cf (parámetro smtp_helo_name, que por defecto toma $myhostname) y después se recarga Postfix. master.cf define los servicios, no estos parámetros.
21. Como no hay suficientes tomas Ethernet en la zona física donde están los profesores, se va a instalar una red WiFi con protocolo WPA3-Enterprise. En este caso, para acceder a la red WiFi habrá que utilizar:
   - **Respuesta correcta:** Un servidor RADIUS o cualquier solución que permita EAP-TLS.
   - **Clave:** WPA3-Enterprise autentica a cada usuario con 802.1X/EAP contra un servidor RADIUS (por ejemplo, con EAP-TLS y certificados), no con una contraseña compartida.
22. En la base de datos MySQL de Profesores, nos piden que añadamos una tabla de los profesores para el curso de INGLES BASICO, que se llamará "ProfesoresIngles" con sus nombres y apellidos. Para ello, y tras acceder como root a MYSQL, ingresaremos el comando:
   - **Respuesta correcta:** CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1 VARCHAR(30), apellido2 VARCHAR(30));
   - **Clave:** En MySQL, CREATE TABLE define cada columna con su tipo; id INT NOT NULL PRIMARY KEY AUTO_INCREMENT crea una clave numérica autoincremental. Las demás opciones no son SQL válido.
23. Ha instalado el servicio Nagios para monitorizar los servidores y servicios en su sistema y quiere monitorizar, además, la URL de profesores (https://profesores.es), pero antes quiere comprobar que este servicio está configurado correctamente. Para ello, utilizará el comando:
   - **Respuesta correcta:** nagios –v /usr/local/nagios/etc/nagios.cfg
   - **Clave:** nagios -v fichero.cfg verifica la configuración de Nagios antes de reiniciarlo. systemctl status solo muestra el estado del servicio.
24. Se ha instalado un servidor web con HTTPS y certificado SSL de servidor para proteger la conexión entre los clientes y el servidor, para lo cual la conexión usará TLS. Según las recomendaciones del Centro Criptológico Nacional, ¿cuál es la versión mínima y la recomendada a usar en TLS?
   - **Respuesta correcta:** La versión mínima aceptable es la 1.2 y se recomienda usar la 1.3
   - **Clave:** Las guías del CCN establecen TLS 1.2 como versión mínima aceptable y recomiendan TLS 1.3. Las versiones 1.0 y 1.1 están obsoletas.

## [III] TAI LI 2023 (OEP 2020-2022) · Supuesto I (Desarrollo)

**Enunciado / Contexto:** Se va a desarrollar un sistema que permitirá a una persona (interesado) otorgar permiso a otra (representante) para que actúe en su nombre ante la Administración en un determinado trámite. El sistema contará con los siguientes módulos:

• Un frontal web (Punto de Acceso General) que recoge todos los trámites de la Administración y donde el interesado puede otorgar la representación.

• Un proceso que tramita las peticiones de representación, envía notificaciones PUSH a los representantes y recaba los consentimientos producidos.

• Un módulo de gestión para el personal funcionario de atención al público.

Cuando el interesado pulse el botón Otorgar representación en un trámite, el sistema generará un enlace único con caducidad, que será enviado por notificación PUSH al representante.

En el momento en que el representante acceda al enlace tendrá disponible la acción Obtener PIN y deberá usar la aplicación móvil Cl@ve PIN para obtener un PIN válido.

El funcionario, en el módulo de gestión, podrá comparar el PIN generado para la operación con el que le ofrece el representante, permitiendo el trámite si estos coinciden.

Un interesado podrá solicitar representación para tantos trámites como considere y cada trámite podrá ser solicitado por un número cualquiera de interesados, pero una representación solo es válida para un trámite a la vez. Asimismo, cada representante podrá obtener permisos en cualquier número de trámites.

1. En el diagrama de clases la relación existente entre "Solicitud Representación" y "Trámite", ¿qué multiplicidades serían compatibles con los requisitos planteados en el enunciado?
   - **Respuesta correcta:** ‘0..N' en el recuadro "SR>T" y ‘1' en el recuadro "T>SR".
   - **Clave:** Cada representación vale solo para un trámite (multiplicidad 1 en el extremo de Trámite) y un trámite puede tener cualquier número de solicitudes de representación (0..N en el extremo de Solicitud Representación). Según la plantilla oficial, eso corresponde a 0..N en «SR>T» y 1 en «T>SR».
2. En Java SE 17, ¿con qué visibilidad se deben generar los atributos de la clase Data Access Object Solicitudes si se quiere tener acceso directamente desde cualquier otro objeto, sin mediación de métodos?
   - **Respuesta correcta:** Se usará el modificador "public".
   - **Clave:** public permite acceder al atributo desde cualquier clase. protected limita el acceso al paquete y a las subclases, sin modificador queda en el paquete y private, en la propia clase.
3. En Java SE 17, ¿cuál de los siguientes tipos de colección no admite duplicados?
   - **Respuesta correcta:** Set
   - **Clave:** Set no admite elementos duplicados (HashSet, TreeSet…). List y Stack sí los admiten y Collection es la interfaz raíz, que no impone esa restricción.
4. Para crear una tabla llamada Usuario, ¿qué sentencia SQL debemos ejecutar?
   - **Respuesta correcta:** CREATE TABLE Usuario (idUsuario bigint PRIMARY KEY, nombre varchar(255));
   - **Clave:** Las tablas se crean con CREATE TABLE. ALTER modifica una tabla existente, DROP la elimina e INSERT añade filas.
5. Si fuese el motor de Base de Datos ORACLE, indique cuál de los siguientes es un lenguaje de procedimiento cuya sintaxis permite insertar sentencias SQL y se almacena compilado dentro de la base de datos:
   - **Respuesta correcta:** PL/SQL
   - **Clave:** PL/SQL es el lenguaje procedimental de Oracle que incluye sentencias SQL. Los procedimientos, funciones, paquetes y triggers se guardan compilados en la base de datos. Transact-SQL es el equivalente de SQL Server.
6. Se ha heredado una librería compilada que realiza la conexión a un importante servicio de comprobación de Cl@ve PIN, ¿qué patrón de diseño permite reutilizar este objeto?
   - **Respuesta correcta:** Adaptador (Adapter)
   - **Clave:** El patrón Adaptador (Adapter) envuelve un componente que ya existe, como una librería compilada que no se puede modificar, para ofrecer la interfaz que espera nuestro sistema.
7. La última versión del estándar de UML es:
   - **Respuesta correcta:** 2.5
   - **Clave:** De las opciones, la versión más reciente de UML es la 2.5; en concreto, la 2.5.1 de 2017. UML 3.0 no existe.
8. En UML un diagrama de componentes:
   - **Respuesta correcta:** Describe cómo un sistema de software se divide en componentes y muestra las dependencias entre ellos.
   - **Clave:** El diagrama de componentes muestra cómo se divide el software en componentes y las dependencias entre ellos. La a) describe el diagrama de clases, la c) el de despliegue y la d) el de objetos.
9. ¿Qué framework se puede usar para aplicaciones de escritorio nativas .NET?
   - **Respuesta correcta:** .NET MAUI
   - **Clave:** Según la plantilla oficial, .NET MAUI, el framework multiplataforma de .NET para crear apps nativas de escritorio (Windows y macOS) y móviles. Blazor Hybrid muestra componentes web dentro de una app nativa y JavaFX es de Java.
10. ¿Cuál es la normativa que define los requisitos de accesibilidad de los sitios web y aplicaciones móviles de los organismos del sector público?
   - **Respuesta correcta:** Real Decreto 1112/2018, de 7 de septiembre.
   - **Clave:** El Real Decreto 1112/2018, de 7 de septiembre, regula la accesibilidad de los sitios web y las aplicaciones móviles del sector público. Traspone la Directiva (UE) 2016/2102.
11. En nuestra aplicación Java, ¿qué paquetes usaríamos para establecer la conexión a la base de datos de NOTIFICACION?
   - **Respuesta correcta:** javax.naming y javax.sql
   - **Clave:** En Java EE, la conexión a la base de datos suele obtenerse buscando un DataSource (javax.sql) mediante JNDI (javax.naming). En Jakarta EE, javax.naming y javax.sql se mantienen porque forman parte de Java SE.
12. Se quiere desarrollar un microservicio para que el personal funcionario pueda consultar el estado de una notificación enviada. ¿Qué especificación de la comunidad, alineada con Jakarta EE Core Profile, es la indicada para desarrollarlo?
   - **Respuesta correcta:** Microprofile
   - **Clave:** MicroProfile es la especificación de la comunidad (Eclipse) para microservicios Java, alineada con el Core Profile de Jakarta EE: REST, configuración, health checks, métricas, JWT, etc.
13. En el equipo de desarrollo se ha decidido usar Selenium WebDriver para:
   - **Respuesta correcta:** Automatizar la ejecución de pruebas en el navegador.
   - **Clave:** Selenium WebDriver controla el navegador desde el código para automatizar las pruebas funcionales de interfaces web.
14. ¿Cuál es una herramienta de análisis de seguridad y calidad de código?
   - **Respuesta correcta:** SonarQube
   - **Clave:** SonarQube es una plataforma de análisis estático que mide la calidad y la seguridad del código: bugs, vulnerabilidades, code smells y cobertura. Las otras opciones no existen.
15. ¿Qué tecnología de las siguientes es adecuada para implementar la recepción de notificaciones nativas en los teléfonos inteligentes del representante y del interesado?
   - **Respuesta correcta:** Mobile push
   - **Clave:** Las notificaciones nativas en los móviles llegan por servicios push (APNs en iOS y FCM en Android). WebView es un componente para mostrar web y CDMA y Wi-Fi son tecnologías de comunicación.
16. ¿Cuál de los siguientes lenguajes de estilos emplearía si le piden modificar el color de un botón en el frontal web?
   - **Respuesta correcta:** CSS
   - **Clave:** CSS es el lenguaje de estilos de las páginas web; el color de un botón se cambia, por ejemplo, con background-color. XSL sirve para transformar XML.
17. ¿Cómo se conoce el conjunto de pautas, componentes y herramientas que respaldan las mejores prácticas de diseño de la interfaz de usuario, perteneciente a Google?
   - **Respuesta correcta:** Material Design
   - **Clave:** Material Design es el sistema de diseño de Google, con pautas, componentes y herramientas para crear interfaces de usuario.
18. ¿A qué corresponde el ataque conocido por el acrónimo CSRF, que permite al atacante forzar al usuario a ejecutar acciones no deseadas en la aplicación web en la que está actualmente autenticado?
   - **Respuesta correcta:** Cross Site Request Forgery
   - **Clave:** CSRF (Cross-Site Request Forgery) hace que el navegador de un usuario autenticado envíe peticiones no deseadas a la aplicación. Se mitiga con tokens anti-CSRF y cookies SameSite.
19. Señale el software que permite automatizar la construcción y despliegue de un proyecto utilizando el concepto de pipelines:
   - **Respuesta correcta:** Jenkins
   - **Clave:** Jenkins es un servidor de automatización CI/CD que define la construcción, las pruebas y el despliegue como pipelines (Jenkinsfile). RabbitMQ y Kafka son sistemas de mensajería y Subversion, control de versiones.
20. ¿Qué característica o atributo de seguridad de las cookies, permite que el navegador solo envíe la cookie al servidor si ésta se originó en el mismo sitio web al que estamos intentando contactar?
   - **Respuesta correcta:** SameSite
   - **Clave:** El atributo SameSite (Strict o Lax) hace que la cookie no se envíe en peticiones iniciadas desde otros sitios, lo que mitiga el CSRF. Secure obliga a usar HTTPS y HttpOnly impide leer la cookie desde JavaScript.
21. En PHP, señale qué variable de entorno se puede usar para almacenar datos del inicio de sesión de un usuario:
   - **Respuesta correcta:** $_SESSION
   - **Clave:** $_SESSION es la superglobal de PHP para guardar los datos de la sesión del usuario (tras session_start()). La de variables globales es $GLOBALS.
22. ¿Qué conjunto de herramientas de presentación y comportamiento ofrece componentes para trabajar en la parte dinámica del frontal web HTML?
   - **Respuesta correcta:** Bootstrap
   - **Clave:** Bootstrap ofrece componentes CSS y JavaScript (modales, desplegables, carruseles…) para el frontal web. NumPy y TensorFlow son librerías de Python y ActiveMQ es un broker de mensajería.
23. ¿Qué método estático usaría para convertir una cadena JSON en un valor u objeto javascript?:
   - **Respuesta correcta:** JSON.parse()
   - **Clave:** JSON.parse() convierte una cadena JSON en un valor u objeto de JavaScript y JSON.stringify() hace lo contrario.

## [IV] TAI LI 2023 (OEP 2020-2022) · Supuesto II (Sistemas)

**Enunciado / Contexto:** La Subdirección General de Informática del Organismo en el que recientemente Vd. ha tomado posesión y a través de su departamento de Sistemas, Comunicaciones y Seguridad, ha decidido acometer un cambio de diseño en la infraestructura de la red informática del departamento y Vd. debe colaborar en su implantación.

Se parte de la situación inicial donde hay una única red con el siguiente direccionamiento IP 10.20.30.0/24 donde residen:

• Los equipos informáticos de los usuarios
• Las aplicaciones informáticas
• Las Bases de Datos Oracle y MySql
• La conexión a Internet del departamento

Todo reside en la misma red según el modelo que llamaremos Modelo A:

Después de varios estudios se concluye que se debe realizar una segmentación de la red actual en cuatro subredes:

• Primera Subred para los PCs de usuario
• Segunda Subred para las Bases de Datos
• Tercera Subred para las Aplicaciones
• Cuarta Subred para utilizarla como DMZ

Se instalará una pareja de Firewalls o Cortafuegos formando un clúster donde se implementarán las reglas necesarias para las conectividades y encaminamientos entre Subredes.

El modelo al que llamaremos Modelo B pasa a ser el siguiente:

Nota aclaratoria: los PCs de Usuario tienen sistema operativo Windows 10 y tanto los servidores para Aplicaciones, Base de Datos y DMZ tienen sistema operativo Linux RedHat RHEL7.4

1. En los PCs de los usuarios hay que purgar la memoria caché de la resolución DNS. ¿Cuál de los siguientes comandos habría que lanzar desde la consola de PowerShell?
   - **Respuesta correcta:** ipconfig /flushdns
   - **Clave:** ipconfig /flushdns vacía la caché de resolución DNS de Windows; en PowerShell también existe Clear-DnsClientCache. ifconfig es de Unix y no tiene esa opción.
2. En todos los PCs de usuario existe un usuario local llamado Infocentro utilizado para labores de mantenimiento. ¿Qué comando utilizaríamos desde la línea de comandos de Windows PowerShell para ver más información sobre este usuario?
   - **Respuesta correcta:** net user Infocentro
   - **Clave:** net user <nombre> muestra la información de una cuenta local: grupos, último inicio de sesión, caducidad de la contraseña, etc. En PowerShell, el equivalente es Get-LocalUser.
3. En el contexto de la administración del almacenamiento, ¿qué es el "Thin Provisioning"?
   - **Respuesta correcta:** Es un método de virtualización de almacenamiento que permite asignar el espacio de almacenamiento de una manera flexible bajo demanda.
   - **Clave:** El thin provisioning asigna el espacio bajo demanda: el volumen se presenta con su tamaño lógico completo, pero solo ocupa espacio físico a medida que se escribe. Es lo contrario del thick provisioning.
4. En uno de los servidores de la Subred de Aplicaciones del Modelo B se va a instalar un software de monitorización para Linux. Indique de entre los siguientes, cuál cumpliría esa función:
   - **Respuesta correcta:** Check_MK
   - **Clave:** Checkmk (Check_MK) es una solución de monitorización para Linux basada originalmente en Nagios. Nagstamon es solo un monitor de escritorio para consultar el estado de Nagios, Redis es una base de datos en memoria y Jenkins, una herramienta de CI/CD.
5. ¿Qué máscara deberá tener la red 10.20.30.0 del modelo A para que haya cuatro subredes como en el Modelo B?
   - **Respuesta correcta:** 255.255.255.192
   - **Clave:** Para obtener cuatro subredes a partir de una /24 hacen falta 2 bits más: /26, es decir, 255.255.255.192. Cada subred tiene 64 direcciones (62 para equipos). Las otras máscaras no son válidas.
6. Necesitamos borrar la caché de las direcciones físicas (Mac Address) en uno de los servidores que ofrece la aplicación de Intranet de la Subred de Aplicaciones del Modelo B. ¿Cuál de los siguientes comandos utilizaría?
   - **Respuesta correcta:** arp -d
   - **Clave:** arp -d elimina entradas de la caché ARP (IP→MAC). En los Linux modernos también se puede usar ip neigh flush.
7. Si tenemos en cuenta que la primera subred para PCs de Usuario del Modelo B es la 10.20.30.0/26, ¿cuáles son las direcciones de Red y Broadcast?
   - **Respuesta correcta:** 10.20.30.0 y 10.20.30.63
   - **Clave:** En la red 10.20.30.0/26 (bloques de 64 direcciones), la dirección de red es la .0, la de broadcast la .63 y los equipos van de la .1 a la .62.
8. Para optimizar el acceso a Internet, se opta por instalar un servidor proxy-caché que soporte los protocolos HTTP, HTTP/2, HTTPS. ¿Cuál de las siguientes soluciones puede realizar dicha función?
   - **Respuesta correcta:** SQUID
   - **Clave:** Squid es un proxy-caché web que soporta HTTP y HTTPS. InfluxDB es una base de datos de series temporales, Grafana una herramienta de visualización y Check_MK, de monitorización.
9. Una vez implementado "teletrabajo" mediante VPN, se quiere dotar de mayor seguridad mediante el envío de un código por SMS al teléfono móvil del trabajador. ¿Cómo se denomina a este tipo de validación?
   - **Respuesta correcta:** Doble factor de autenticación.
   - **Clave:** Combinar la contraseña de la VPN (algo que se sabe) con un código SMS en el móvil (algo que se tiene) es autenticación de doble factor (2FA).
10. En la subred de DMZ del Modelo B se quiere implementar un servicio de correo seguro. Cuáles, de entre los siguientes, son los puertos seguros para los protocolos POP, SMTP e IMAP:
   - **Respuesta correcta:** POP:995 / SMTP:465 / IMAP:993
   - **Clave:** Los puertos seguros (TLS implícito) son POP3S 995, SMTPS 465 e IMAPS 993. Para el envío también se usa el 587 con STARTTLS.
11. Para la aplicacion AutoFirma 1.8.2 de las estaciones de trabajo de la organizacion, ¿qué algoritmo de huella para la firma se permite de los siguientes?
   - **Respuesta correcta:** SHA384
   - **Clave:** AutoFirma usa como algoritmos de huella SHA-1, SHA-256, SHA-384 y SHA-512. MD5 no se admite por inseguro, y ECDSA y DSA no son algoritmos de huella, sino de firma.
12. En la organización se están planteando instalar puntos de acceso WiFi. ¿Cuál de estos estándares puede funcionar a 2,4 GHz, 5 GHz y 6 GHz?
   - **Respuesta correcta:** 802.11be
   - **Clave:** Según la plantilla oficial, 802.11be (Wi-Fi 7) es el estándar que funciona en las tres bandas: 2,4, 5 y 6 GHz. 802.11ax (Wi-Fi 6) trabaja en 2,4 y 5 GHz y solo su extensión Wi-Fi 6E añade los 6 GHz; 802.11ac solo usa 5 GHz.
13. Desde su equipo en la subred de PCs de Usuarios del Modelo B y como administrador de los equipos del resto de subredes, necesita conectarse mediante SSH y SCP. ¿Qué puerto o puertos estándares deberían tener abiertos en el firewall para realizar esta labor?
   - **Respuesta correcta:** Puerto 22 tanto para SSH como SCP.
   - **Clave:** SCP y SFTP funcionan sobre SSH, así que basta con abrir el puerto 22. El 21 es el de control de FTP.
14. Si hubiese instalado un IIS, ¿qué comando utilizaría para reiniciarlo?
   - **Respuesta correcta:** IISRESET
   - **Clave:** iisreset detiene y reinicia los servicios de Internet Information Services.
15. En uno de los servidores de la Subred de Aplicaciones del Modelo B se necesita realizar una captura del tráfico que pasa por la interfaz de red eth1 y guardarlo en fichero.out para su posterior análisis, ¿cuál de las siguientes sentencias es la correcta?
   - **Respuesta correcta:** tcpdump -i eth1 -w fichero.out
   - **Clave:** tcpdump -i eth1 -w fichero.out captura el tráfico de la interfaz eth1 y lo guarda en formato pcap. snoop es la herramienta de Solaris y -o no sirve para escribir la captura.
16. En el servidor de la Subred de Aplicaciones que sirve las páginas de la intranet en el dominio intranet.sgi.es y que utiliza Apache 2.4, quieren servir páginas de otros dominios. ¿Cuál de las siguientes directivas debe utilizar?
   - **Respuesta correcta:** VirtualHost
   - **Clave:** En Apache, cada bloque <VirtualHost> define un sitio (ServerName/ServerAlias), de modo que un servidor puede servir varios dominios.
17. Se quiere crear una nueva vLAN en el organismo. ¿Qué opción de las vLAN hace que las tramas Ethernet incorporen la etiqueta "vLAN ID"?
   - **Respuesta correcta:** tagged
   - **Clave:** Un puerto tagged (802.1Q) añade a las tramas la etiqueta con el VLAN ID; los puertos troncales llevan tráfico etiquetado de varias VLAN. Un puerto untagged envía las tramas sin etiqueta.
18. Indique qué herramienta desarrollada por el CCN-CERT, es una plataforma de análisis avanzado de malware:
   - **Respuesta correcta:** ADA
   - **Clave:** ADA es la plataforma de análisis avanzado de malware del CCN-CERT. Las demás opciones no son herramientas del CCN.
19. En el clúster de Firewalls del modelo B se quiere implementar un módulo de seguridad para filtrar y monitorear el tráfico HTTP desde Internet a nuestros servidores WEB. ¿Cuál de los siguientes módulos debe implementarse para cumplir esta función?
   - **Respuesta correcta:** WAF - Web Application Firewall
   - **Clave:** Un WAF (Web Application Firewall) inspecciona el tráfico HTTP/HTTPS hacia las aplicaciones web y bloquea ataques como inyección SQL o XSS (por ejemplo, con las reglas OWASP CRS).
20. En la Subred de PCs de Usuario del Modelo B, los PCs tienen el sistema operativo Windows 10. Necesitamos saber la tabla de enrutamiento de los equipos. ¿Cuál de los siguientes comandos permite ver esa información?
   - **Respuesta correcta:** route print
   - **Clave:** route print muestra la tabla de enrutamiento de Windows (también netstat -r). ip route es de Linux.
21. ¿Qué comando muestra información del conjunto resultante de directivas (RSoP) para un usuario y equipo de destino en los equipos Windows 10 de la Subred de PCs de Usuario del Modelo B?
   - **Respuesta correcta:** gpresult
   - **Clave:** gpresult muestra el conjunto resultante de directivas (RSoP) que se aplica a un usuario y a un equipo; por ejemplo, gpresult /r o /h informe.html.
22. Una vez implementado el acceso telemático a la oficina o "teletrabajo" mediante VPN, en relación con esta tecnología, indique en qué RFC está definido el protocolo PPTP:
   - **Respuesta correcta:** RFC 2637
   - **Clave:** PPTP está definido en la RFC 2637. La RFC 2661 es L2TP y la 1661, PPP.
23. Los dispositivos de interconexión de redes de nuestro sistema, son compatibles con POE++. Señale la afirmación correcta con respecto a este término:
   - **Respuesta correcta:** Se subdivide en dos tipos: Tipo 3 y Tipo 4.
   - **Clave:** PoE++ es el estándar IEEE 802.3bt y tiene dos tipos: el Tipo 3 (hasta 60 W en el PSE) y el Tipo 4 (hasta unos 90-100 W). 802.3at es PoE+, que entrega 25,5 W al dispositivo.
24. Si fuese el motor de Base de Datos ORACLE, indique cuál de los siguientes comandos utilizaria para crear una copia de seguridad de la base de datos origen:
   - **Respuesta correcta:** RMAN
   - **Clave:** RMAN (Recovery Manager) es la herramienta de Oracle para hacer y restaurar copias de seguridad de la base de datos.
25. Se ha decidido que la última IP válida de host para la Subred de Aplicaciones del Modelo B sea considerada como Puerta de Enlace o Default Gateway. Según este criterio, señale la opción correcta teniendo en cuenta que esta subred tiene el direccionamiento
   - **Respuesta correcta:** 10.20.30.190
   - **Clave:** La subred de aplicaciones es la tercera /26: 10.20.30.128/26. Su broadcast es la .191, así que la última IP válida para equipos, y la puerta de enlace, es la 10.20.30.190.

## [III] TAI LI 2019 · Supuesto I (Desarrollo)

**Enunciado / Contexto:** En el departamento TIC, al que usted se acaba de incorporar, quiere desarrollar para la Subdirección de Selección un sistema integral de información para la gestión de los procesos selectivos y convocatorias de oposiciones de la Administración General del Estado. El sistema incluirá, entre otras, las siguientes funcionalidades:
• Gestión de solicitudes de inscripción de aspirantes al proceso selectivo.
• Gestión de colaboradores.
• Generación de listados, estadísticas y cuadros de mando.
• Generación de certificados para aspirantes y colaboradores.
Dada la envergadura del proyecto, y para aprovechar las aplicaciones ya implantadas en la Subdirección y la experiencia profesional del personal, van a convivir diferentes lenguajes de programación, entre otros, Java, C# o Python, así como distintos gestores de Bases de Datos. Como repositorio de código se utiliza Git. A continuación se muestra un diagrama simplificado de clases que describe parte del sistema:

Solicitud                                                    Opositor
+IdSolicitud                 Presentada por                   +IdOpositor
+IdOpositor              1..N                      1          +NIF
+IdProceso

1..N
Pertenece a
1
Proceso                                                     Ejercicio
+IdProceso                          Consta                     +IdEjercicio
+IdFormaAcceso            1                        1..N        +IdProceso
+Duracion

Salvo que el enunciado diga lo contrario, se asume que aquellas preguntas que contengan un fragmento de código tendrán declaradas correctamente todas las clases, librerías y variables que no aparezcan explícitamente. Del mismo modo sí se trata de lenguaje HTML, se da por supuesto que éste será HTML5 y será ejecutado en navegadores que soporten dicha versión. Las sentencias SQL que aparecen se encuentran dentro del estándar ANSI SQL. Como metodología de base el organismo aplica Métrica v3.

1. Se necesita presentar una estadística utilizando HTML5 mediante una tabla en la que una de sus columnas contendrá la descripción de cada Proceso Selectivo. Suponiendo que a dicha columna la denominamos "Proceso", ¿qué etiqueta deberá utilizar para definir la celda de encabezado de la tabla para dicha columna, con un formato de letra diferenciado?
   - **Respuesta correcta:** <th>Proceso</th>
   - **Clave:** <th> define una celda de encabezado de tabla; los navegadores la muestran por defecto en negrita y centrada. Las demás etiquetas no existen en HTML (sí existe <thead>, que agrupa filas de encabezado).
2. Le indican que debe presentar también una lista de opositores con las notas correspondientes a los dos primeros ejercicios. Las notas se representarán como una lista anidada para cada opositor, debiendo ser el resultado a obtener: • Opositor ◦ Nota 1 ◦ Nota 2 ¿Cuál es el código HTML5 correcto si presentamos un solo opositor?
   - **Respuesta correcta:** <ul><li>Opositor<ul><li>Nota 1</li><li>Nota 2</li></ul></li></ul>
   - **Clave:** Una lista anidada se escribe con un <ul> completo dentro del <li> del elemento padre, antes de cerrar ese </li>. <li1> y <li2> no existen.
3. En el formulario web de inscripción se le pide forzar a la introducción del nombre del opositor como campo obligatorio. Para desarrollar esta petición, de entre las siguientes opciones de código, ¿cuál debería utilizar para incorporarlo en el fragmento de código marcado como [---------------------------------------] ?
<form>
<label for="username">Nombre de Opositor:</label>
[---------------------------------------]
<input type="submit" value="Confirmar"/>
</form>
   - **Respuesta correcta:** <input type="text" name="username" required/>
   - **Clave:** El atributo booleano required de HTML5 hace obligatorio el campo: el navegador no envía el formulario si está vacío. Aun así, hay que validarlo también en el servidor.
4. En la página web a la que accederán los aspirantes, se quiere aplicar el color verde a todos los elementos que tengan etiqueta <a> que sean hijos de un elemento con etiqueta <li> ¿Cuál es el código CSS adecuado?
   - **Respuesta correcta:** li>a {color: green;}
   - **Clave:** El combinador > selecciona los hijos directos: li > a. li.a seleccionaría li con clase «a» y li#a, li con id «a».
5. Un compañero le consulta la forma de aplicar el modelo de Diseño de Caja Flexible (o Flexbox) a un elemento div con id="principal". De entre los siguientes, ¿cuál es el código CSS correcto que debería proponer?
   - **Respuesta correcta:** div#principal {display: flex;}
   - **Clave:** Flexbox se activa con display: flex (o inline-flex) en el contenedor.
6. Se han detectado varios errores en la exportación a XML de los diferentes listados de notas y le solicitan su ayuda. Sin tener en cuenta si la información está bien representada, ¿cuál de los siguientes XML está bien formado?
   - **Respuesta correcta:** <Opositor>Winston Churchill<Nota1/>95<Nota2/>65</Opositor>
   - **Clave:** La c) es la única bien formada: <Nota1/> y <Nota2/> son elementos vacíos y el resto es texto. XML distingue mayúsculas de minúsculas, así que la a) falla (<Nota1>…</nota1>); la b) cruza las etiquetas y la d) usa cierres sin nombre.
7. En su Subdirección van a usar JSON para realizar intercambio de datos, y le preguntan, de entre los siguientes, cuál sería un fichero JSON válido.
   - **Respuesta correcta:** {"nombre": "Juana", "apellido": "Ruiz"}
   - **Clave:** En JSON las claves y las cadenas van siempre entre comillas dobles y los pares se separan con comas. Las comillas simples o las claves sin comillas no son válidas.
8. Dentro de las tecnologías para el desarrollo web utilizadas en su unidad, se contempla utilizar javascript. ¿Qué valor devuelve la siguiente función javascript?
Function prueba() {
var i = 1;
var j = 0;
while (i < 7) {
j += i;
i += 2; }
return j; }
   - **Respuesta correcta:** 9
   - **Clave:** El bucle suma i = 1, 3 y 5: j = 1 + 3 + 5 = 9. Cuando i llega a 7, la condición i < 7 es falsa y se devuelve j.
9. Utilizando el lenguaje Python, a continuación se muestra la variable opositor, en la que se almacena el nombre y las puntuaciones de tres ejercicios por orden:
opositor = {'nombre': 'Sandra Gomez', 'notas': [27, 36, 12]}
¿Cómo asignaría a una variable llamada notaSegundoEjercicio el valor 36?
   - **Respuesta correcta:** notaSegundoEjercicio = opositor['notas'][1]
   - **Clave:** opositor['notas'] es la lista [27, 36, 12] y los índices empiezan en 0, así que [1] devuelve 36.
10. Se está valorando la realización de otros desarrollos de Machine Learning para Python y le preguntan cuál de las siguientes podría ser una librería válida para ello.
   - **Respuesta correcta:** Keras
   - **Clave:** Keras es una API de deep learning para Python (hoy integrada en TensorFlow). Yum es un gestor de paquetes de Linux, Mahotas una librería de visión artificial y openpyxl sirve para trabajar con Excel.
11. Le piden opinión porque en uno de los módulos Java se detecta un bucle que concatena una cantidad muy elevada de cadenas de texto, penalizando el rendimiento. ¿Qué clase de java.lang habría que utilizar para mejorar la eficiencia?
   - **Respuesta correcta:** StringBuilder
   - **Clave:** StringBuilder es una cadena mutable: concatenar con append() no crea un String nuevo en cada iteración, como pasa con +. StringBuffer es la versión sincronizada.
12. ¿Cómo debe definir el equipo de desarrollo en Java una clase llamada Ejercicio si quiere impedir que se pueda heredar de la misma?
   - **Respuesta correcta:** final class Ejercicio
   - **Clave:** Una clase final no se puede heredar (como String). private no se puede aplicar a clases de nivel superior y closed e immutable no son modificadores de Java.
13. En C# debe crear un objeto de tipo SqlConnection y que se llame al método Dispose, para así liberar recursos al final del bloque de código que aparece entre llaves. ¿Qué instrucción debemos utilizar?
   - **Respuesta correcta:** using (SqlConnection conn = new SqlConnection(connString)) {conn.Open();}
   - **Clave:** La instrucción using garantiza que se llame a Dispose() al salir del bloque, aunque haya excepciones. Funciona con cualquier objeto IDisposable.
14. Para cumplir el cometido que le ha sido asignado va a tener que definir arrays. ¿Cuál es la forma correcta de definir un array de enteros en C#?
   - **Respuesta correcta:** int[] arrayEnteros = new[] {1, 2, 3};
   - **Clave:** En C#, los corchetes van con el tipo: int[] a = new[] {1, 2, 3}; (también valen new int[] {…} o {1, 2, 3}). La sintaxis int a[] es de C y C++.
15. Su equipo está estudiando la información existente dispersa en distintas fuentes de datos con el fin de consolidarla. En una base de datos antigua, hay una tabla que contiene el siguiente registro:
NIF: 12345678Z
Nombre: Emilia
PrimerApellido: Pardo
SegundoApellido: Bazán
Direccion: Atocha 106
Telefonos: 916666666;917777777
¿En qué forma normal está la tabla?
   - **Respuesta correcta:** No está en ninguna forma normal.
   - **Clave:** El campo Telefonos contiene varios valores (es multivaluado), lo que incumple la 1FN, que exige valores atómicos. Por tanto, la tabla no está en ninguna forma normal.
16. En la base de datos, el campo "IdFormaAcceso" de la tabla "Proceso" es de tipo char(1) y puede tomar los valores "L" (Ingreso Libre) y "P" (Promocion Interna). ¿Qué instrucción deberá utilizar para obtener un listado de todos los IdProceso de forma que aparezca el nombre descriptivo de la correspondiente Forma de Acceso?
   - **Respuesta correcta:** SELECT IdProceso, CASE IdFormaAcceso WHEN 'L' THEN 'Ingreso Libre' WHEN 'P' THEN 'Promocion Interna' END AS FormaAcceso FROM Proceso
   - **Clave:** CASE … WHEN … THEN … END es la expresión condicional estándar de SQL. IIF existe en SQL Server, pero con otra sintaxis, y IF…ENDIF y SWITCH no son SQL estándar.
17. También le consultan sobre la sentencia SQL a utilizar para obtener el listado del identificador de los opositores (IdOpositor) que tienen más de una entrada en la tabla Solicitud.
   - **Respuesta correcta:** SELECT IdOpositor, COUNT(IdSolicitud) FROM Solicitud GROUP BY IdOpositor HAVING COUNT(IdSolicitud) > 1
   - **Clave:** Para filtrar por el resultado de una función de agregado se usa HAVING después de GROUP BY. WHERE filtra filas antes de agrupar y no puede usar COUNT.
18. ¿Con qué instrucción ANSI SQL incrementaría un diez por ciento el valor de la columna Duracion para todos los registros de la tabla Ejercicio?
   - **Respuesta correcta:** UPDATE Ejercicio SET Duracion = Duracion * 1.1
   - **Clave:** La sintaxis es UPDATE tabla SET columna = expresión; sin WHERE afecta a todas las filas. Multiplicar por 1.1 sube el valor un 10 %.
19. Si el campo DNI de la tabla Opositor es de tipo char(9), ¿cuál es la instrucción SQL para obtener el listado de todos los registros de la tabla Opositor cuyo DNI empieza por 3?
   - **Respuesta correcta:** SELECT * FROM Opositor WHERE DNI LIKE '3%'
   - **Clave:** LIKE '3%' busca los valores que empiezan por 3: % equivale a cualquier secuencia de caracteres y _ a un solo carácter.
20. Como repositorio de código en su unidad se utiliza Git, y le preguntan, ¿qué comando, de entre los siguientes, muestra una lista de los commits anteriores?
   - **Respuesta correcta:** git log
   - **Clave:** git log muestra el historial de commits. git status muestra el estado del área de trabajo, git fetch descarga del remoto y git commit crea un commit nuevo.
21. Dentro del código de la página web a la que acceden los opositores, se encuentra el siguiente código HTML:
<html><body><h1 id="titulo">Primer ejercicio TAI</h1></body></html>
¿Cuál es el código javascript para obtener la cadena "Primer ejercicio TAI"?
   - **Respuesta correcta:** var titulo = document.getElementById("titulo").firstChild.nodeValue;
   - **Clave:** getElementById('titulo') devuelve el <h1>, su firstChild es el nodo de texto y nodeValue, el texto. También valdría textContent. InnerHTML e InnerText con mayúscula no existen, porque JavaScript distingue mayúsculas de minúsculas.
22. El equipo de proyecto está estudiando varios framework para valorar su utilización. ¿Cuál es el propósito principal del framework de javascript Jest?
   - **Respuesta correcta:** Testeado de código.
   - **Clave:** Jest es un framework de pruebas de JavaScript, creado por Meta, para pruebas unitarias, mocks y cobertura.
23. Entre los lenguajes contemplados para el nuevo sistema de información se encuentra Python. De entre los siguientes, ¿cuál es un framework para desarrollo web en Python?
   - **Respuesta correcta:** Django
   - **Clave:** Django es un framework web de Python que sigue el patrón MTV e incluye ORM, panel de administración, etc. Keras es de deep learning, pip es el gestor de paquetes y NumPy, de cálculo numérico.
24. Se ha realizado un vídeo explicativo para los opositores y se ha publicado en una página web. ¿Qué mostrará el siguiente fragmento de código en un navegador que soporte HTML5?:
<video width="320" height="240" controls><source src="movie.mp4" type="video/mp4"><source src="movie.ogg"
type="video/ogg">No soportado</video>
   - **Respuesta correcta:** Se mostrará el vídeo "movie.mp4" si el navegador soporta el formato mp4.
   - **Clave:** El navegador usa el primer <source> cuyo formato soporte, así que si soporta MP4 reproduce movie.mp4. El texto «No soportado» solo aparece en navegadores sin soporte para <video>.
25. Para intentar obtener información de la base de datos de aspirantes, un usuario malintencionado introduce la siguiente cadena en el campo "Número de opositor" de un formulario incluido en la página web de inscripciones al proceso: 100 OR 1=1 ¿Qué técnica está utilizando?
   - **Respuesta correcta:** SQL Injection.
   - **Clave:** Añadir «OR 1=1» hace que la condición sea siempre verdadera: es inyección SQL. Se previene con consultas parametrizadas (PreparedStatement) y validando las entradas.

## [IV] TAI LI 2019 · Supuesto II (Sistemas)

**Enunciado / Contexto:** Debido a la pandemia ocasionada por el SARS-CoV-2, más conocido como Coronavirus, las Administraciones Publicas se han visto obligadas a impulsar el teletrabajo y a cambiar su estrategia en el ámbito de las TIC. En este sentido ha sido asignado en la integración de dos organismos en su departamento, los cuales no tienen capacidad para asumir las nuevas demandas de servicios y conexiones. Uno de los centros es la Demarcación de Carreteras de Madrid (DCM) y el otro es la Confederación Hidrográfica del Tajo (CHT). La DCM tiene máquinas físicas RedHat Enterprise Linux (RHEL). Su estructura consiste en tres áreas y en cada una de ellas trabajan 20 personas. La CHT tiene máquinas físicas Solaris. Su estructura consiste en 5 áreas y en cada una de ellas trabajan 50 personas. Ambos organismos tienen bastantes máquinas Windows 10, además de equipamiento específico, para el desarrollo de sus actividades, que tendrá que ser trasladado a su CPD. Es crucial la salvaguarda de los datos, la pérdida o inconsistencia de los mismos durante el proceso es algo inasumible. Salvo que el enunciado de la propia pregunta diga lo contrario, debe suponer que dispone de los permisos adecuados, tanto a nivel de sistema operativo como de conexión de red.

1. El equipo de comunicaciones le asigna la red 10.0.4.0 con la máscara 255.255.255.128 para el direccionamiento de la DCM. ¿Cuantos bits tiene la máscara de red?
   - **Respuesta correcta:** 25
   - **Clave:** 255.255.255.128 tiene 25 bits a 1 (24 + 1, porque 128 = 10000000). Es una /25, con 126 direcciones para equipos.
2. También le preguntan a qué Clase pertenece la red asignada (10.0.4.0).
   - **Respuesta correcta:** Clase A.
   - **Clave:** La clase de una dirección depende de su primer octeto: de 1 a 126, clase A (10 lo es, y además 10.0.0.0/8 es un rango privado); de 128 a 191, clase B; de 192 a 223, clase C; de 224 a 239, clase D (multicast).
3. Para la CHT los compañeros de redes le asignan el direccionamiento 10.0.0.0/21. ¿Cuál es el número máximo de hosts disponible?
   - **Respuesta correcta:** 2046
   - **Clave:** Una /21 deja 32 − 21 = 11 bits para equipos: 2¹¹ − 2 = 2046 direcciones utilizables.
4. Dado el direccionamiento anterior (10.0.0.0/21) su responsable le pregunta cuál es el rango de hosts, para poder calcular si el direccionamiento es el adecuado.
   - **Respuesta correcta:** 10.0.0.1 - 10.0.7.254
   - **Clave:** 10.0.0.0/21 abarca de 10.0.0.0 a 10.0.7.255 (ocho bloques /24). La dirección de red es la 10.0.0.0, la de broadcast la 10.0.7.255 y los equipos van de la 10.0.0.1 a la 10.0.7.254.
5. La DCM no es capaz de especificarle la versión de RHEL que tienen sus máquinas, por lo que debe decirles el comando a ejecutar. ¿Cuál de los siguientes sería?
   - **Respuesta correcta:** cat /etc/redhat-release
   - **Clave:** El fichero /etc/redhat-release contiene la versión de RHEL. También se puede consultar /etc/os-release o usar hostnamectl.
6. Para poder tener conectividad, la CHT necesita poner una ruta persistente en una de sus máquinas Solaris a la red 10.0.5.0/24 con una máscara de red 255.255.255.0 y usando como puerta de enlace la dirección IP 10.0.5.150 ¿Cuál sería el comando correcto?
   - **Respuesta correcta:** route -p add -net 10.0.5.0/24 -gateway 10.0.5.150
   - **Clave:** En Solaris, route -p add guarda la ruta de forma persistente (sobrevive a los reinicios); por ejemplo: route -p add -net 10.0.5.0/24 -gateway 10.0.5.150.
7. Se está realizando una auditoría de seguridad en uno de los servidores Linux y le preguntan dónde se están guardando las contraseñas encriptadas de los usuarios:
   - **Respuesta correcta:** /etc/shadow
   - **Clave:** Los hashes de las contraseñas se guardan en /etc/shadow, que solo puede leer root. /etc/passwd contiene los datos de las cuentas, con una «x» en lugar de la contraseña.
8. Una pieza crucial en cualquier sistema informático son las BBDD. Le han informado que tanto la DCM como la CHT utilizan Oracle, pero no le han dicho la versión. ¿Qué consulta podría hacer en la base de datos para conocer esta información?
   - **Respuesta correcta:** SELECT * FROM V$VERSION
   - **Clave:** La vista V$VERSION de Oracle muestra la versión de la base de datos y de sus componentes.
9. Se le solicita crear un backup del directorio /home/opositor/temas/ comprimido con gzip en RHEL. Indique el comando correcto para realizarlo.
   - **Respuesta correcta:** tar -czf TEMAS.tar.gz /home/opositor/temas/
   - **Clave:** tar -czf crea (c) un fichero (f) comprimido con gzip (z). -x extrae y -j comprime con bzip2.
10. Le preguntan sobre las cuentas de usuario que pertenecen al grupo Administradores locales de una máquina, ¿qué comando de Windows debería utilizar?
   - **Respuesta correcta:** net localgroup administradores
   - **Clave:** net localgroup <grupo> muestra los miembros de un grupo local; en Windows en español, net localgroup Administradores.
11. También se le consulta sobre la configuración actual de las políticas de cuentas y contraseñas de una máquina local. ¿Qué comando de Windows muestra esa información?
   - **Respuesta correcta:** net accounts
   - **Clave:** net accounts muestra la política de cuentas y contraseñas: longitud mínima, caducidad, historial, bloqueo, etc.
12. Se están realizando en su unidad informes de las capacidades de los discos y requieren de su ayuda. Si se dispone de 5 discos duros de 6 TB, y se decide configurarlos en RAID 6, ¿qué capacidad neta de almacenamiento se obtendrá?
   - **Respuesta correcta:** 18 TB
   - **Clave:** RAID 6 reserva el equivalente a 2 discos para la paridad doble: (5 − 2) × 6 TB = 18 TB útiles.
13. En sus instalaciones no disponen de un Windows Server 2008, pero como tienen instalado Docker han decidido crear uno y arrancarlo a partir de una imagen llamada SW2008. ¿Con qué sentencia debería realizar esta petición?
   - **Respuesta correcta:** docker run SW2008
   - **Clave:** docker run crea y arranca un contenedor a partir de una imagen. docker start arranca un contenedor que ya existe.
14. No está seguro de que el contenedor se haya arrancado correctamente. ¿Qué comando utilizaría para listar todos los contenedores, estén o no en marcha?
   - **Respuesta correcta:** docker ps -a
   - **Clave:** docker ps lista solo los contenedores en marcha; con -a muestra también los detenidos.
15. Están estudiando el traslado de algunos equipos de la CHT a su CPD y le informan de que tienen una sonda de alrededor de 70 watios que utilizan 1 hora a la semana y que debe permanecer apagada el resto del tiempo. Le indican que sería necesario poder encenderla remotamente por red. ¿Sería posible hacerlo?
   - **Respuesta correcta:** Si, mediante PoE IEEE 802.3bt
   - **Clave:** Con unos 70 W hace falta PoE++ (IEEE 802.3bt), cuyo Tipo 4 entrega hasta unos 71-90 W al equipo. Gestionando el puerto PoE del switch, la sonda se puede encender y apagar de forma remota. 802.3at solo llega a 25,5 W.
16. La DCM le informa que tienen un acuerdo con la Dirección General de Tráfico y alojan en sus instalaciones un medidor de tráfico que requiere una conexión Ethernet de unos 30 Gbps. Según el estándar ANSI/TIA-568, ¿qué categoría de cableado sería necesitaría?
   - **Respuesta correcta:** Categoría 8.
   - **Clave:** Para 25/40GBASE-T hace falta cableado de categoría 8 (hasta 30 m, 2000 MHz). La categoría 6A llega a 10 Gbps.
17. Durante el proceso de creación de reglas, se da cuenta de un grave problema de seguridad. Algunos de los equipos Windows no tienen habilitado el firewall. ¿Qué comando utilizaría para habilitarlo?
   - **Respuesta correcta:** netsh advfirewall set allprofiles state on
   - **Clave:** netsh advfirewall set allprofiles state on activa el firewall de Windows en los perfiles de dominio, privado y público.
18. Debido al creciente número de ataques, se decide implantar en su CPD un IPS que analice el comportamiento de la red y que examine el tráfico inusual para detectar posibles ataques DoS y malwares. ¿Qué tipo de IPS necesita?
   - **Respuesta correcta:** NBA
   - **Clave:** Un IPS de tipo NBA (Network Behavior Analysis) analiza el comportamiento del tráfico para detectar anomalías como DoS o malware. Un WIPS protege redes inalámbricas y un HIPS protege un equipo concreto.
19. Un aspecto importante es el protocolo de correo que se va a utilizar para las comunicaciones vía email. En la DCM están preocupados y no les parece seguro usar SMTP por lo que usted rápidamente sugiere usar SMTPS. ¿Qué puerto por defecto tendrá que solicitar a los compañero de seguridad para este protocolo SMTPS?
   - **Respuesta correcta:** 465
   - **Clave:** SMTPS (SMTP sobre TLS implícito) usa el puerto 465. El 25 es SMTP entre servidores y el 587, el envío con STARTTLS.
20. Para evitar problemas de resolución de nombres en estos equipos Windows donde se está configurando el cliente de correo, han decidido limpiar la caché DNS. ¿Cuál sería el comando adecuado?
   - **Respuesta correcta:** ipconfig /flushdns
   - **Clave:** ipconfig /flushdns vacía la caché de resolución DNS de Windows. ifconfig es de Unix.
21. Con el objetivo de recabar información sobre los equipos Windows, disponen de un software de inventariado que necesita acceso por el puerto 4433 (TCP) en los equipos destino. ¿Qué comando utilizaría en estos últimos para añadir la regla al firewall?
   - **Respuesta correcta:** netsh advfirewall firewall add rule name= "Inventariado" dir=in action=allow protocol=TCP localport=4433
   - **Clave:** La sintaxis es netsh advfirewall firewall add rule name="…" dir=in action=allow protocol=TCP localport=4433.
22. Desde la unidad responsable de la red, le indican que por motivos de seguridad van a realizar la conexión por el puerto 422. ¿Qué comando debería utilizar en sus equipos RHEL para comprobar que la comunicación ya está abierta, si la IP destino es la 10.0.4.22 ?
   - **Respuesta correcta:** nc -v 10.0.4.22 422
   - **Clave:** nc -v IP puerto intenta conectar y muestra si el puerto está abierto (con -z solo comprueba, sin enviar datos).
23. Durante el proceso de traslado, uno de los equipos Windows más importantes de la DCM da problemas de corrupción de datos y han decidido restaurar la copia de seguridad. Le indican que el dispositivo está cifrado. ¿Qué necesita que le proporcionen para poder restaurar la copia?
   - **Respuesta correcta:** La clave de BitLocker.
   - **Clave:** Si el disco está cifrado con BitLocker, para acceder a los datos o restaurarlos hace falta la clave de recuperación de BitLocker (48 dígitos).
24. Desde su unidad también se está valorando el uso de RAID 10, ¿cuántos discos duros son necesarios para crearlo?
   - **Respuesta correcta:** Al menos 4 discos duros.
   - **Clave:** RAID 10 (1+0) es una banda de espejos y necesita al menos 4 discos, siempre en número par.
25. Muchas de las comunicaciones se van a realizar mediante conexiones ssh y tiene que solicitar las reglas de firewall al equipo de comunicaciones. ¿Cuál es el puerto que debe solicitar?
   - **Respuesta correcta:** 22
   - **Clave:** SSH usa por defecto el puerto TCP 22. El 21 es FTP (control) y el 69, TFTP.

## [III] TAI LI 2018 (OEP 2018) · Supuesto Bloque III (Desarrollo)

**Enunciado / Contexto:** En la Agencia de Formación en la que usted acaba de entrar a trabajar, se quiere mejorar un sistema de información que permite realizar al menos las siguientes gestiones:
• Gestión de acciones formativas.
• Gestión de alumnos/as y profesores/as.
• Gestión de aulas.
• Gestión de la selección.

Para ello, y aprovechando la experiencia del equipo existente en tecnologías de software libre, se optará por un desarrollo basado en PHP, utilizando el framework Laravel v.6, y como gestor de base de datos MySQL v.8. Adicionalmente se reaprovechará algún módulo existente .NET. y en Java.

El formulario que permite la inscripción a las acciones formativas está basado en HTML5, Javascript y jQuery. Se cuenta con el siguiente fragmento de código del mismo:

<form action="" method="get">
  <label for="nif">NIF </label><input id="nif" type="text" size="25" maxlength="9" placeholder="123456789-Letra"><br>
  <label for="nombre">Nombre </label><input id="nombre" type="text" size="40" maxlength="40" placeholder="Introduzca su nombre"><br>
  <label for="apellidos">Apellidos </label><input id="apellidos" type="text" size="73" maxlength="80" placeholder="Introduzca sus apellidos"><br>
  <label for="email">Correo Electrónico </label><input type="email" size="65" maxlength="10" placeholder="hola@dominio.com"><br>
  <label for="password">Contraseña </label><input type="password" size="30" maxlength="10" placeholder="Contraseña"><br>
<input type="submit" value="Validar Datos">
</form>

A continuación se muestra un modelo Entidad Relación extendido inacabado de una parte del sistema (ver figura): Ciudadano (NIF) se relaciona con AccionFormativa (idAccionFormativa, denominacion, numAlumnos), que se relaciona con Aula (idAula, nomAula, numplazas). AccionFormativa es el supertipo de una jerarquía con los subtipos Curso (horasTeoricas, horasPracticas) y Taller (especialidad, material).

Como técnico se le va a solicitar que colabore en el proyecto para ofrecer las mejoras que le soliciten.

Salvo que el enunciado diga lo contrario se va a suponer que aquellas preguntas que tengan un fragmento de código tendrán declaradas correctamente todas las clases, librerías, variables.. que no aparezcan directamente. Como metodología de base el organismo aplica Métrica v3.

1. En el formulario de inscripción a las acciones formativas se pretende que al cargar la página, el foco del ratón se posicione automáticamente en el campo NIF. En HTML5 indique con cuál de las siguientes expresiones lograría dicho comportamiento:
   - **Respuesta correcta:** <label for="value">NIF </label><input id="nif" type="text" placeholder="123456789-Letra" autofocus><br>
   - **Clave:** El atributo booleano autofocus de HTML5 da el foco al control al cargar la página. No existe el atributo focus ni el foco se asigna solo.
2. Se le pide la personalización del área privada de cada persona inscrita, ¿qué control de HTML5 permite mostrar un selector de color?
   - **Respuesta correcta:** <input type="color" name="favcolor">
   - **Clave:** type="color" es uno de los nuevos tipos de input de HTML5; range muestra un control deslizante.
3. Se plantea la necesidad de incluir un campo de tipo select de tal manera que, si se elige la opción "SI" se habilite la entrada de datos en un campo tipo fecha, estando deshabilitado en caso contrario. ¿Qué evento del campo de tipo select utilizaría para recoger este comportamiento?
   - **Respuesta correcta:** El evento onChange
   - **Clave:** onchange se dispara cuando cambia el valor seleccionado del select. onSelection y onValue no existen.
4. Le piden que al cargar el formulario se inicie automáticamente un audio, y que se posibilite al usuario controlar la reproducción del mismo. ¿Qué etiqueta utilizaría para ello?
   - **Respuesta correcta:** <audio controls autoplay> <source src="audio.mp3" type="audio/mpeg"></audio>
   - **Clave:** controls muestra los controles de reproducción y autoplay inicia la reproducción; autorun y played no son atributos de <audio>.
5. Dentro de la hoja de estilos del organismo está incluida la siguiente declaración
ul { list-style-type: lower-alpha; }
Indique el objetivo de la declaración
   - **Respuesta correcta:** Aplica a las listas un tipo de viñeta basado en letras ascii en minúscula.
   - **Clave:** lower-alpha (equivalente a lower-latin) numera con letras a, b, c…; lower-roman usa números romanos y lower-greek, letras griegas.
6. Al transformar la jerarquía existente en la entidad AccionFormativa al modelo físico, ¿cuál de las de las siguientes opciones es correcta? (PK es Primary Key y FK es Foreign Key).
   - **Respuesta correcta:** AccionFormativa (idAccionFormativa (PK), denominacion, numAlumnos)
Curso (idAccionFormativa (FK), horasTeoricas, horasPracticas)
Taller (idAccionFormativa (FK), especialidad, material)
   - **Clave:** Al crear una tabla por supertipo y por subtipo, cada subtipo hereda la clave del supertipo como clave ajena (y primaria) que lo enlaza con él.
7. El sistema cuenta con una tabla de inscripciones antiguas, Inscripcion, que contiene datos de ciudadanos que ya han realizado acciones formativas anteriormente. Teniendo en cuenta que el campo NIF es PK de Ciudadano y FK de Inscripcion, se desea saber qué ciudadanos no han realizado ninguna inscripción en anteriores convocatorias. ¿Qué sentencia SQL utilizaría para obtener dichos datos?
   - **Respuesta correcta:** SELECT Ciudadano.NIF FROM Ciudadano LEFT JOIN Inscripcion ON ciudadano.NIF = Inscripcion.NIF WHERE Inscripcion.NIF IS null
   - **Clave:** El LEFT JOIN conserva todos los ciudadanos y deja a NULL las columnas de Inscripcion cuando no hay coincidencia; filtrando por IS NULL quedan los que nunca se inscribieron.
8. Antes de poner en marcha el sistema, se ha decidido categorizar las aulas por edificios. Para ello se crea una nueva tabla llamada Edificio (idEdificio (PK), nomEdificio, localizacion) y se debe añadir un nuevo campo, idEdificio, en la tabla Aula. Teniendo en cuenta que un aula pertenece a un único edificio y un edificio podrá contener múltiples aulas, ¿cuál sería la sentencia SQL adecuada para crear la tabla Aula según las premisas indicadas?
   - **Respuesta correcta:** CREATE TABLE Aula (idAula INT NOT NULL, nomAula VARCHAR(100) NOT NULL, numPlazas INT NOT NULL, idEdificio INT NOT NULL, PRIMARY KEY (idAula), FOREIGN KEY (idEdificio) REFERENCES Edificio (idEdificio))
   - **Clave:** La relación 1:N se implementa con la clave primaria propia (idAula) y la clave ajena idEdificio hacia Edificio.
9. Una vez creada la tabla Aula le piden obtener el número de aulas existentes por edificio. ¿Qué sentencia SQL ejecutaría?
   - **Respuesta correcta:** SELECT idEdificio, COUNT(*) FROM Aula GROUP BY idEdificio
   - **Clave:** Para contar por edificio hay que agrupar con GROUP BY. Una función de agregado no puede ir en WHERE.
10. Se tiene un fichero CSV ubicado en el puesto cliente (inscripciones.csv), con los valores separados por ';' y se quiere importar en la tabla Inscripcion. Teniendo en cuenta que el fichero incluye un encabezado con nombres de campo en la primera fila, ¿qué comando realizaría la importación correcta?
   - **Respuesta correcta:** LOAD DATA LOCAL INFILE 'inscripciones.csv' INTO TABLE Inscripcion FIELDS TERMINATED BY ';' LINES TERMINATED BY '\n' IGNORE 1 ROWS
   - **Clave:** En MySQL: LOAD DATA LOCAL INFILE (fichero del cliente), el separador ';' y IGNORE 1 ROWS para saltar la cabecera.
11. En el ámbito del Lenguaje Control de Transacciones, ¿en qué consiste un savepoint?
   - **Respuesta correcta:** Permite marcar un punto de recuperación en una transacción para poder revertirla hasta dicho punto mediante ROLLBACK.
   - **Clave:** SAVEPOINT nombre marca un punto intermedio; ROLLBACK TO SAVEPOINT nombre deshace solo lo posterior a él.
12. El núcleo del desarrollo se pretende realizar en PHP, mediante el framework Laravel, ¿qué motor de persistencia de datos utiliza dicho framework?
   - **Respuesta correcta:** Eloquent
   - **Clave:** Eloquent es el ORM de Laravel. SQLAlchemy es de Python, iBATIS (hoy MyBatis) de Java y Web2py es un framework de Python.
13. Indique qué realiza el siguiente fragmento de código PHP
<?php
$psswd = substr(str_shuffle("0123abcd"), 0, $length=5);
echo $psswd;
?>
   - **Respuesta correcta:** Genera y muestra una contraseña aleatoria formada por 5 caracteres donde los caracteres no pueden repetirse.
   - **Clave:** str_shuffle desordena los 8 caracteres (sin repetirlos) y substr toma los 5 primeros. Ojo: str_shuffle no es criptográficamente seguro.
14. Durante el diseño del código PHP se encuentra declarado un array con valores. Se precisa almacenar la longitud del mismo. ¿Cómo lo haría?
   - **Respuesta correcta:** $longitud = count($array);
   - **Clave:** count() (o su alias sizeof()) devuelve el número de elementos; range() crea un array con un rango de valores.
15. Si además está recorriendo un array y quiere mostrar los valores, ¿cuál sería la instrucción correcta?
   - **Respuesta correcta:** echo "Posición " . $i . ": " . $array[$i] . "\n";
   - **Clave:** En PHP el operador de concatenación es el punto (.). + es suma aritmética y & es el AND a nivel de bits.
16. Se le pide incorporar el tratamiento de Sr/Sra, pero en el formulario de inscripción a actividades formativas no está incluido el sexo del ciudadano. ¿Qué clase de PHP utilizaría para determinar automáticamente el género a partir del nombre del ciudadano?
   - **Respuesta correcta:** Utilizando la clase Gender.
   - **Clave:** La extensión PECL Gender ofrece la clase Gender\Gender, que estima el género a partir del nombre propio y el país.
17. Se está planteando sustituir el framework de desarrollo. ¿Qué otro framework de PHP se podría utilizar?
   - **Respuesta correcta:** Symfony
   - **Clave:** Symfony es un framework PHP (Laravel usa varios de sus componentes). Flask y Django son de Python y Vaadin, de Java.
18. En los módulos desarrollados en JAVA, se plantea como nuevo requisito realizar el registro de trazas a un fichero de logs. Indique qué librería podría utilizar en Java para ello:
   - **Respuesta correcta:** log4j
   - **Clave:** Log4j (Apache) es una librería de registro para Java. NLog es para .NET.
19. La gestión de errores y excepciones se considera una tarea fundamental. De entre las siguientes, ¿cuál es la clase de la que heredan todas las excepciones Java?
   - **Respuesta correcta:** Throwable
   - **Clave:** Throwable es la superclase de Error y de Exception; solo sus instancias pueden lanzarse con throw.
20. Indique qué número hay que pasar como parámetro a la siguiente función Java para que produzca como salida el número 8
int secuencia(int n){
if(n==1 || n==2) return 1;
else return secuencia(n-1)+secuencia(n-2);
}
   - **Respuesta correcta:** 6
   - **Clave:** Es la sucesión de Fibonacci: 1, 1, 2, 3, 5, 8… El sexto término vale 8.
21. En su organismo se está planteando el uso de servicios web y arquitecturas REST. En este último tipo de arquitecturas, si recibimos una respuesta HTTP con un código de estado 200, ¿qué significa?
   - **Respuesta correcta:** Que la petición ha sido completada correctamente.
   - **Clave:** 200 OK. 404 es no encontrado, 400 petición incorrecta y 500 error interno del servidor.
22. Considerando el siguiente fragmento de código en el lenguaje C# en .Net y, asumiendo que la cadena de conexión (cadena) está declarada y es correcta y que se han importado las clases necesarias, ¿cuál sería la instrucción en el código que le permitirá posteriormente ejecutar la consulta almacenada en la variable query?
MySqlConnection conn = new MySqlConnection(cadena);
string query = "Select * from Inscripcion";
conn.Open();
   - **Respuesta correcta:** MySqlCommand resultado = new MySqlCommand (query, conn);
   - **Clave:** En ADO.NET se crea un objeto Command con la consulta y la conexión, que después se ejecuta (ExecuteReader, ExecuteNonQuery…). La opción a) es PHP y la c) recuerda a JDBC.
23. Le preguntan que indique la utilidad de los namespaces (espacios de nombres) en .Net:
   - **Respuesta correcta:** Es un mecanismo para organizar clases.
   - **Clave:** Los espacios de nombres organizan los tipos y evitan conflictos de nombres; el acceso lo controlan los modificadores (public, internal…).
24. Le piden convertir un valor de tipo string a tipo fecha. Indique con qué método de C# lo realizaría:
   - **Respuesta correcta:** Parse
   - **Clave:** DateTime.Parse (o TryParse / ParseExact) convierte una cadena en fecha. TO_DATE es una función de Oracle SQL.
25. Le preguntan acerca de cómo mejorar el diseño del código. La programación orientada a aspectos (POA), entre otros, intenta solventar el problema de código disperso (scattered code). ¿En qué consiste este problema?
   - **Respuesta correcta:** Código distribuido y duplicado por toda o gran parte de la aplicación para definir un comportamiento o aspecto transversal.
   - **Clave:** El código disperso (scattering) repite un aspecto transversal en muchos módulos; la opción b) describe el código enmarañado (tangling).
26. Le piden que indique un framework para aplicar programación orientada a aspectos (POA) en .Net. ¿Cuál de los siguientes sería una opción?
   - **Respuesta correcta:** PostSharp
   - **Clave:** PostSharp es un framework de POA para .NET. AspectJ y Spring AOP son de Java y Aspyct, de Python.
27. En su Unidad se realizan diagramas UML. ¿Qué diagrama muestra las interacciones entre los participantes, haciendo especial énfasis en la secuencia de mensajes?
   - **Respuesta correcta:** Diagrama de secuencia.
   - **Clave:** El diagrama de secuencia ordena los mensajes en el tiempo; el de comunicación pone el énfasis en los enlaces entre participantes.
28. Tiene ya el sistema preparado. Según la metodología Métrica v3, ¿qué tipo de pruebas son las que permiten verificar el correcto funcionamiento integrado de hardware y software en el entorno de operación y permitir al usuario que, desde el punto de vista de operación, realice la aceptación del sistema una vez instalado en su entorno real?
   - **Respuesta correcta:** Pruebas de implantación.
   - **Clave:** En Métrica v3 las pruebas de implantación (proceso IAS) verifican el sistema en el entorno de operación; las de aceptación validan que cumple los requisitos del usuario.
29. El sistema de información se ha puesto en producción pero tiene una brecha de seguridad de la que no somos conscientes, ni nosotros, ni las empresas de antivirus. Se trata de una:
   - **Respuesta correcta:** Vulnerabilidad de día cero.
   - **Clave:** Una vulnerabilidad de día cero (zero-day) es desconocida para el fabricante y para las soluciones de seguridad, por lo que no hay parche.
30. En el lenguaje Java, la clase raíz de toda la jerarquía de clases es:
   - **Respuesta correcta:** Object
   - **Clave:** java.lang.Object es la superclase de todas las clases de Java.
31. Indique cuál es el IDE (Integrated Development Environment) de Microsoft para el desarrollo basado en su tecnología:
   - **Respuesta correcta:** Microsoft Visual Studio.
   - **Clave:** Visual Studio es el IDE de Microsoft. Sublime Text, NetBeans y CodeLite no son de Microsoft.
32. Si quisiera utilizar un lenguaje multiparadigma en .Net, ¿cuál de los siguientes utilizaría?
   - **Respuesta correcta:** F#
   - **Clave:** Según la plantilla oficial, F#: lenguaje funcional, imperativo y orientado a objetos de .NET.
33. Como requisito de seguridad, se desea que el campo contraseña esté formado por 6 o más caracteres y tenga al menos un número, una letra en minúscula y una letra en mayúscula, sin tener un orden establecido. ¿Qué tipo de validación implementaría para soportarlo?
   - **Respuesta correcta:** pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"
   - **Clave:** Las búsquedas anticipadas (?=...) comprueban cada condición sin imponer orden y .{6,} exige al menos 6 caracteres.
34. ¿Qué comando utilizaría para crear un proyecto llamado 'agencia' con el framework Laravel?
   - **Respuesta correcta:** composer create-project --prefer-dist laravel/laravel agencia
   - **Clave:** Laravel se instala con Composer: composer create-project laravel/laravel nombre (o con el instalador laravel new).

## [IV] TAI LI 2018 (OEP 2018) · Supuesto Bloque IV (Sistemas)

**Enunciado / Contexto:** La Dirección General en la que usted presta servicios tiene adscritas cuatro Direcciones Territoriales, de las cuales, dispone de un CPD en el que año tras año se han ido realizando tareas de modernización, de cara a dar un servicio mejor al ciudadano.

Se le pide que defina y ejecute una serie de tareas que deberá acometer para seguir mejorando el CPD de la Dirección Territorial mencionada anteriormente.

En lo que respecta a la red de servidores, está completamente virtualizada.

Se ha asignado la red 172.30.23.0/20 (con el nombre interno "RED001") para las máquinas virtuales que forman parte del sistema de virtualización. Lamentablemente, no existe documentación alguna acerca de la configuración de red, por lo que se deberá recabar toda la información posible tanto de los sistemas como del conocimiento teórico en redes del que dispone.

Los servidores virtuales Linux, "server", "s1", "s2", a los que hace referencia el supuesto, cuentan con una distribución Debian GNU/Linux, versión 10, y kernel Linux: "4.19.0-5-amd64".

Su Dirección General le pide configurar y administrar los mismos usando para ello Salt (Saltstack), APT y Docker.

Los funcionarios de la Dirección Territorial, para el trabajo que realizan fuera de las oficinas, disponen de un portátil con Windows 10 Home, versión 1803 y un portátil con sistema macOS Mojave, versión 10.14.6.

Salvo que el enunciado de la propia pregunta diga lo contrario, se debe suponer que las preguntas referidas a entorno Linux serán referente a uno de los servidores Debian GNU/Linux del CPD descrito, que además dispone de los permisos adecuados, tanto a nivel de sistema operativo como de conexión de red. En el caso de los portátiles con Windows y macOS, también se debe suponer que dispone de los permisos correspondientes.

1. En lo que respecta a la red "RED001", 172.30.23.0/20, ¿a qué clase de red pertenece?
   - **Respuesta correcta:** Clase B
   - **Clave:** Por su primer octeto (172, entre 128 y 191) es una dirección de clase B, aunque la máscara /20 sea de direccionamiento sin clases (CIDR).
2. Le piden saber cuántos host están disponibles para su uso en la red "RED001", 172.30.23.0/20
   - **Respuesta correcta:** 4094
   - **Clave:** Con /20 quedan 12 bits de host: 2¹² − 2 = 4094 direcciones utilizables.
3. ¿Cuál es la dirección de broadcast de la red "RED001", 172.30.23.0/20?
   - **Respuesta correcta:** 172.30.31.255
   - **Clave:** Con /20 el tercer octeto avanza de 16 en 16: 172.30.23.0 pertenece a la red 172.30.16.0, cuya difusión es 172.30.31.255.
4. Le han pedido como técnico realizar un cableado Ethernet en los nuevos despachos. Debe ser de una velocidad de hasta 10 Gbps, a una distancia máxima de 100 metros y frecuencia de hasta 500 MHz. Según el estándar ANSI/EIA/TIA-568-C, ¿qué categoría de cable UTP recomendaría?
   - **Respuesta correcta:** Cat 6a
   - **Clave:** La categoría 6A llega a 500 MHz y 10GBASE-T a 100 m; la categoría 6 (250 MHz) solo alcanza 10 Gbit/s en tramos más cortos.
5. Debe comprobar si se está ejecutando "systemd", para ello decide obtener su ID de proceso en ejecución. Desde la línea de comandos en el servidor Debian GNU/Linux, ¿qué comando usaría?
   - **Respuesta correcta:** pidof systemd
   - **Clave:** pidof devuelve el PID de los procesos con ese nombre. getpid() es una llamada al sistema, no un comando.
6. Le piden el nombre de la máquina Linux a la que está conectado, ¿cuál sería el comando para obtenerlo?
   - **Respuesta correcta:** hostname
   - **Clave:** hostname (o hostnamectl, o uname -n) muestra el nombre del equipo.
7. Le piden obtener de forma remota la información de los usuarios conectados a la máquina llamada s1, siendo "u" un usuario válido en el sistema y con permisos de acceso remoto. ¿Cómo lo haría?
   - **Respuesta correcta:** ssh u@s1 'who'
   - **Clave:** ssh usuario@equipo orden ejecuta la orden en el equipo remoto. También valdría ssh -l u s1 who.
8. Necesita conocer la ip del servidor en el que está conectado, pero descubre que el comando ifconfig ya no viene instalado por defecto y en su lugar debe usar otra opción. ¿Qué debe ejecutar para obtener la ip del servidor?
   - **Respuesta correcta:** ip address
   - **Clave:** ip address (ip a) del paquete iproute2 sustituye a ifconfig, del obsoleto net-tools.
9. Si quisiera usar en Debian el comando ifconfig, debería instalar el paquete net-tools, actualmente no instalado. Con los permisos adecuados, ¿cómo lo haría?
   - **Respuesta correcta:** apt install net-tools
   - **Clave:** apt install (o apt-get install) instala el paquete y sus dependencias. apt-get update solo actualiza la lista de paquetes.
10. En Linux, indique como buscar los paquetes disponibles de salt:
   - **Respuesta correcta:** apt-cache search salt
   - **Clave:** apt-cache search (o apt search) busca en la lista de paquetes disponibles.
11. En el servidor que hace de rol de master de Salt está la instalación de los paquetes, salt-master, salt-ssh y salt-doc y en los servidores que hacen los roles de minion está instalado el paquete salt-minion. Desde el servidor con rol master, y mediante el uso de comandos de Salt, ¿cómo podría copiar un archivo que está en la ruta actual llamado "fichero.txt", a la carpeta "/tmp" de todos los minions del sistema?
   - **Respuesta correcta:** salt-cp '*' fichero.txt /tmp
   - **Clave:** salt-cp copia ficheros del master a los minions seleccionados; '*' selecciona todos los minions.
12. Mediante el uso de comandos de Salt, ¿cómo podría obtener el uso de disco de todos los minions del sistema?
   - **Respuesta correcta:** salt '*' disk.usage
   - **Clave:** La sintaxis es salt '<destino>' <módulo>.<función>; disk.usage devuelve el uso de los sistemas de ficheros.
13. Ha detectado que uno de los servidores no tiene instalado salt-minion, desde el propio servidor debe comprobar de forma manual cuál es la versión del paquete nginx instalado. ¿Cuál sería la orden a ejecutar para obtener dicha versión?
   - **Respuesta correcta:** apt-cache show nginx | grep Version
   - **Clave:** Según la plantilla oficial, apt-cache show muestra la ficha del paquete, incluida la línea Version. Fuera del examen, conviene saber que dpkg -s nginx o apt-cache policy nginx distinguen mejor la versión instalada.
14. En la instalación de Docker se ha creado un grupo llamado "docker", con usuarios que necesiten ejecutar comandos de Docker. Siendo "udocker" un usuario ya creado, ¿cómo añadiría este usuario a dicho grupo?
   - **Respuesta correcta:** usermod -a -G docker udocker
   - **Clave:** usermod -aG añade el grupo sin quitar los demás. useradd crea usuarios nuevos y los grupos están en /etc/group, no en /var/group ni en /etc/passwd.
15. Le piden chequear el funcionamiento de Docker, para ello debe listar todos los contenedores en ejecución. ¿Qué debe ejecutar?
   - **Respuesta correcta:** docker ps
   - **Clave:** docker ps (o docker container ls) lista los contenedores en ejecución; con -a, también los detenidos.
16. Dado el identificador de contenedor "4d78338ee766" y que está en ejecución, ¿qué orden de Docker necesita ejecutar para detenerlo?
   - **Respuesta correcta:** docker stop 4d78338ee766
   - **Clave:** docker stop detiene el contenedor; docker rm lo elimina (y exige que esté parado salvo que se use -f).
17. Desde Docker se le pide buscar una imagen de Jenkins contenida en "Docker Hub". ¿Qué comando usaría?
   - **Respuesta correcta:** docker search jenkins
   - **Clave:** docker search consulta el registro Docker Hub.
18. En la web de CCN-CERT hay un aviso de vulnerabilidad que afecta a algunas distribuciones Debian, y necesita saber si está afectado o no. De entre las siguientes opciones elija la afirmación verdadera:
   - **Respuesta correcta:** La distribución estable es Debian 10 "buster" y la antigua estable es Debian 9 "stretch".
   - **Clave:** En la fecha del examen, Debian 10 era «buster» y Debian 9 «stretch». Después llegaron Debian 11 «bullseye», 12 «bookworm» y 13 «trixie».
19. También ha habido una notificación de una amenaza llamada Defacement o Deface (Desfiguración/Desfigurar), ¿a qué hace referencia?
   - **Respuesta correcta:** Ataque sobre un servidor web como consecuencia del cual se cambia su apariencia.
   - **Clave:** El defacement altera el contenido visible de una web. La opción d) describe el envenenamiento DNS o pharming.
20. Se van a necesitar redes privadas virtuales y uno de los factores claves debido a la sensibilidad de los datos es la confidencialidad. ¿Cómo puede garantizarla?
   - **Respuesta correcta:** Mediante un algoritmo de cifrado como AES.
   - **Clave:** La confidencialidad se obtiene cifrando; las funciones hash aportan integridad.
21. Le piden configurar la recepción de los correos electrónicos. De entre los siguientes, escoja el tipo de registro DNS necesario para ello:
   - **Respuesta correcta:** MX
   - **Clave:** El registro MX indica los servidores que reciben el correo del dominio.
22. El departamento de seguridad necesita conocer los puertos por defecto que usan diferentes gestores de base de datos. Indique cuál es una afirmación correcta.
   - **Respuesta correcta:** El puerto por defecto que usa Sql Server es 1433.
   - **Clave:** SQL Server 1433, Oracle 1521, PostgreSQL 5432, MySQL 3306 y MongoDB 27017 (9042 es Cassandra).
23. Se está definiendo un plan de continuidad, y en la estrategia para la recuperación ante desastres y sus mecanismos de respaldo, se le pregunta qué es el "RTO":
   - **Respuesta correcta:** Establece el tiempo máximo que un servicio puede permanecer interrumpido.
   - **Clave:** El RTO es el tiempo máximo de recuperación; la pérdida máxima de datos es el RPO y el nivel de servicio pactado, el SLA.
24. Referente a la plataforma VMWARE, ¿qué solución le permite realizar backups de las máquinas virtuales?
   - **Respuesta correcta:** Veeam Backup & Replication.
   - **Clave:** Veeam Backup & Replication hace copias y réplicas de máquinas virtuales de vSphere y Hyper-V.
25. Se está estudiando la posibilidad de implantar una solución MDM (Mobile Device Management) que permita la administración de dispositivos móviles. Indique cuál de las siguientes es una posible solución a evaluar:
   - **Respuesta correcta:** MobileIron
   - **Clave:** MobileIron (hoy Ivanti) es una plataforma MDM/EMM, como Microsoft Intune, Jamf o Workspace ONE.
26. En el puesto cliente Windows 10 mediante Windows PowerShell, ¿cuál es el comando (cmdlet) para obtener información acerca de los procesos del equipo local?
   - **Respuesta correcta:** Get-Process
   - **Clave:** Los cmdlets siguen el patrón Verbo-Sustantivo: Get-Process lista los procesos.
27. También mediante Windows PowerShell, es necesario copiar una carpeta y su contenido, llamada "carpeta", a un directorio vacío y existente, llamado "destino". Considerando que ambas carpetas están en la ruta actual, ¿cuál sería el comando que ejecutaría?
   - **Respuesta correcta:** Copy-Item "carpeta" -Destination "destino" -Recurse
   - **Clave:** Copy-Item con -Recurse copia la carpeta con todo su contenido.
28. En la carpeta actual, en el mismo equipo Windows 10, se ha encontrado con ficheros con extensión incorrecta. Desde el símbolo del sistema (cmd) debe renombrar todo fichero con extensión "gz" a extensión "rar". ¿Cuál opción de las siguientes sería la correcta?
   - **Respuesta correcta:** ren *.gz *.rar
   - **Clave:** ren (rename) admite comodines para cambiar la extensión de varios ficheros. convert convierte volúmenes FAT a NTFS.
29. Respecto a la seguridad en el puesto cliente macOS, ¿qué tecnología proporciona capacidades de cifrado para la totalidad del sistema de almacenamiento principal o disco duro del equipo?
   - **Respuesta correcta:** FileVault
   - **Clave:** FileVault cifra el disco de arranque completo. Gatekeeper controla qué aplicaciones se pueden ejecutar.
30. De entre los siguientes, ¿qué protocolo permite realizar la validación de certificados digitales?
   - **Respuesta correcta:** Online Certificate Status Protocol (OCSP).
   - **Clave:** OCSP consulta en línea el estado de revocación de un certificado. Las CRL son listas de revocación, no un protocolo llamado CRLP.
31. ¿Qué red es un conjunto de infraestructuras de comunicaciones y servicios básicos que conecta las redes de las Administraciones Públicas Españolas e Instituciones Europeas facilitando el intercambio de información y el acceso a los servicios?
   - **Respuesta correcta:** SARA
   - **Clave:** La Red SARA interconecta las administraciones españolas y enlaza con la red europea TESTA. DIR3 es el directorio de unidades y ORVE, la oficina de registro virtual.
32. ¿Cuál sería la primera IP disponible para asignar a un host en la red "RED001", 172.30.23.0/20 ?
   - **Respuesta correcta:** 172.30.16.1
   - **Clave:** La red es 172.30.16.0/20, así que el primer equipo es 172.30.16.1.
33. ¿Cómo podría ver en "Docker Hub" las imágenes disponibles?
   - **Respuesta correcta:** docker images
   - **Clave:** Según la plantilla oficial, docker images. Ojo: en realidad lista las imágenes descargadas en el equipo local; para buscar en Docker Hub se usa docker search.
34. En un equipo con Windows 10, y mediante el uso del símbolo del sistema (cmd), ¿cómo obtendría la lista de procesos que se están ejecutando en un equipo local o remoto?
   - **Respuesta correcta:** tasklist
   - **Clave:** tasklist lista los procesos y con /S equipo consulta un equipo remoto. pslist es de Sysinternals, no viene en Windows.
35. En el contexto de los servidores SMTP de una organización. ¿Qué medida, de entre las siguientes, sería la más adecuada para protegerse frente a ciberataques?
   - **Respuesta correcta:** SPF
   - **Clave:** SPF publica en el DNS los servidores autorizados a enviar correo del dominio. XiaoBa y Emotet son malware y Grafana es una herramienta de visualización.

## [III] TAI PI 2025 modelo A · Supuesto I (Desarrollo) · PI

**Enunciado / Contexto:** El Ministerio de Educación, Formación Profesional y Deportes ha puesto en marcha el proyecto EDUCA-DATA 2030, cuyo objetivo es diseñar, desarrollar e implantar un sistema integral para el seguimiento, análisis y toma de decisiones estratégicas sobre los diferentes programas educativos.

El sistema permitirá la visualización de indicadores clave de rendimiento (KPI) relativos a centros educativos, programas formativos y alumnado, entre otros muchos. La solución se integrará con los sistemas corporativos existentes mediante servicios REST y procesamientos ETL, y almacenará la información en una base de datos Oracle Database 19c Enterprise Edition.

El desarrollo se realizará utilizando Java SE Development Kit (JDK) 17, Spring Boot 3.2.2, Apache Maven 3.9.6, un servidor de aplicaciones Apache Tomcat 10.1.18 y un frontend basado en HTML5, CSS3 y JavaScript ECMAScript 2022. El control de versiones se realizará con Git 2.43 y la integración continua mediante Jenkins 2.426.

Asimismo, el sistema incorporará funcionalidades de inteligencia artificial basadas en modelos de predicción implementados con Python 3.11 y TensorFlow 2.15 para anticipar riesgos de abandono escolar.

Además, la aplicación se integrará con una aplicación desarrollada en C# 14 y .NET 10 para obtener otros indicadores relevantes para el sistema.

Una propuesta de parte del modelo de datos de EDUCA-DATA 2030 es el siguiente:

Usted forma parte del equipo técnico responsable del diseño, desarrollo, implantación y soporte de este proyecto y deberá responder a las cuestiones que se le plantean a continuación.

Para responder a estas, suponga que tiene todos los permisos necesarios en las diferentes tecnologías empleadas y que, salvo que se especifique lo contrario, se utilizan las librerías nativas que ya han sido declaradas de cada lenguaje de programación utilizado.

1. Se desea garantizar en la base de datos que el campo DNI de la tabla ALUMNO no contenga valores duplicados, conforme al modelo de datos definido y asegurando el máximo rendimiento en consultas de búsqueda por dicho campo. ¿Cuál es la sentencia correcta en Oracle?
   - **Respuesta correcta:** ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni);
   - **Clave:** Una restricción UNIQUE impide duplicados y Oracle crea automáticamente un índice único que acelera las búsquedas por ese campo. Un CREATE INDEX normal no impide duplicados y el DNI no debe ser la clave primaria, que ya es id_alumno.
2. El equipo técnico desea consultar en la base de datos solamente los datos de todos los alumnos que tienen matrículas asociadas. ¿Cuál de las siguientes consultas SQL en Oracle es correcta conforme al modelo de datos?
   - **Respuesta correcta:** SELECT * FROM ALUMNO INNER JOIN MATRICULA ON ALUMNO.id_alumno = MATRICULA.id_alumno;
   - **Clave:** El INNER JOIN por id_alumno devuelve solo los alumnos que tienen alguna matrícula. a) es un producto cartesiano y c) y d) no son SQL válido.
3. El equipo técnico necesita garantizar que cada registro de la tabla MATRICULA tenga un identificador único generado automáticamente en Oracle, evitando conflictos de concurrencia cuando múltiples usuarios insertan matrículas simultáneamente desde la aplicación. Se decide utilizar una SEQUENCE para generar el valor de la clave primaria id_matricula. ¿Cuál de las siguientes sentencias SQL en Oracle es correcta para crear una secuencia que comience en 1 y se incremente en 1?
   - **Respuesta correcta:** CREATE SEQUENCE seq_matricula START WITH 1 INCREMENT BY 1;
   - **Clave:** En Oracle la sintaxis es CREATE SEQUENCE nombre START WITH n INCREMENT BY m, y el siguiente valor se obtiene con seq_matricula.NEXTVAL. Desde Oracle 12c también existen las columnas IDENTITY.
4. El equipo técnico necesita definir la clase Alumno como entidad persistente conforme al estándar Jakarta Persistence compatible con Hibernate. ¿Cuál es la anotación correcta que deben emplear para definir esa clase como entidad persistente?
   - **Respuesta correcta:** @Entity
   - **Clave:** @Entity (jakarta.persistence.Entity) marca la clase como entidad persistente. @Table es opcional y solo personaliza el nombre de la tabla; @Persistent y @DatabaseEntity no existen en JPA.
5. El sistema implementa un servicio Java que calcula el número total de matrículas de un alumno a partir de los datos recuperados desde la base de datos. El equipo técnico desea verificar mediante una prueba unitaria utilizando JUnit 6 que el método calcularMatriculas() devuelve el valor correcto. La clase a probar es:
public class AlumnoService {
public int calcularMatriculas(int matriculas) {
return matriculas;
}
}
¿Cuál de las siguientes implementaciones de la prueba unitaria es correcta?
   - **Respuesta correcta:** @Test void testCalcularMatriculas() { AlumnoService service = new AlumnoService(); assertEquals(3, service.calcularMatriculas(3)); }
   - **Clave:** La prueba debe crear una instancia del servicio y comparar el valor esperado con el obtenido usando assertEquals(esperado, real). assertTrue espera un boolean, la c) llama al método sin objeto y la d) produce un NullPointerException.
6. Se necesita ejecutar la aplicación Spring Boot. ¿Cuál es el comando de Maven correcto?
   - **Respuesta correcta:** mvn spring-boot:run
   - **Clave:** El plugin de Spring Boot para Maven ejecuta la aplicación con mvn spring-boot:run.
7. El equipo técnico necesita definir una estructura HTML5 válida que incluya un contenedor para mostrar el listado de alumnos, cumpliendo el estándar HTML5 W3C y asegurando compatibilidad con navegadores modernos utilizados en el Ministerio. ¿Cuál de las siguientes estructuras es correcta?
   - **Respuesta correcta:** <!DOCTYPE html><html><head><title>EducaData</title></head><body><div id="alumnos"></div></body></html>
   - **Clave:** Un documento HTML5 válido empieza con <!DOCTYPE html> y necesita <title> dentro de <head>. <container> y <!HTML5> no existen.
8. Se debe garantizar que los documentos XML generados estén bien formados conforme a la especificación XML 1.0 para permitir su procesamiento correcto por sistemas externos. ¿Cuál de los siguientes fragmentos XML está bien formado?
   - **Respuesta correcta:** <?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</nombre></alumno>
   - **Clave:** Bien formado significa que cada etiqueta abierta se cierra con el mismo nombre y en el orden correcto, con un único elemento raíz. Solo b) lo cumple.
9. Se requiere mejorar la experiencia del usuario permitiendo interacción dinámica en EDUCA-DATA 2030. ¿Qué lenguaje permite implementar esta funcionalidad, de forma que los navegadores Google Chrome, Microsoft Edge y Mozilla Firefox la ejecuten de forma nativa?
   - **Respuesta correcta:** JavaScript ECMAScript 2022
   - **Clave:** JavaScript (ECMAScript) es el lenguaje que los navegadores ejecutan de forma nativa en el cliente.
10. El sistema implementa un Web Service REST que permite registrar un nuevo alumno en la base de datos. Lo utiliza una aplicación administrativa que envía una solicitud al backend para crear el nuevo registro. Tras crear correctamente el recurso en la base de datos, el Web Service debe devolver el código HTTP adecuado conforme a los estándares REST. ¿Cuál es el código de estado HTTP que existe específicamente para responder a este caso?
   - **Respuesta correcta:** 201 Created
   - **Clave:** 201 Created indica que se ha creado un recurso nuevo, normalmente con la cabecera Location. 200 es éxito genérico, 202 que la petición se ha aceptado para procesarla después y 204 éxito sin contenido.
11. Se debe implementar correctamente la estructura del contenido principal del aplicativo, garantizando accesibilidad a usuarios que utilizan tecnologías de asistencia como lectores de pantalla. ¿Qué actuación se recomienda en las pautas de accesibilidad WCAG 2.1?
   - **Respuesta correcta:** Utilizar etiquetas semánticas HTML5 como <main>, <section> y <header> para estructurar el contenido.
   - **Clave:** WCAG (criterio 1.3.1, información y relaciones) recomienda transmitir la estructura con marcado semántico (<header>, <main>, <nav>, <section>…), que los lectores de pantalla interpretan. Las tablas son para datos tabulares.
12. ¿Cuál de estas opciones recomienda OWASP para prevenir ataques XSS en la aplicación?
   - **Respuesta correcta:** Validar y escapar correctamente los datos antes de mostrarlos en el navegador.
   - **Clave:** OWASP recomienda validar las entradas y codificar o escapar la salida según el contexto (HTML, atributo, JavaScript, URL), además de usar una política CSP. HTTP sin cifrar no ayuda.
13. Tras un debate sobre cómo resolver un problema en la aplicación, se ha optado por utilizar un algoritmo greedy (voraz). Este algoritmo:
   - **Respuesta correcta:** Siempre toma la decisión que parece más buena en el momento.
   - **Clave:** Un algoritmo voraz elige en cada paso la opción localmente mejor sin reconsiderarla, por lo que no siempre llega al óptimo global. Dividir en subproblemas y combinar sus soluciones es «divide y vencerás».
14. El equipo técnico necesita crear un usuario en Oracle llamado EDUCA_USER con contraseña segura, conforme a los requisitos del sistema, para que la aplicación pueda conectarse a la base de datos. ¿Cuál es la sentencia correcta en Oracle?
   - **Respuesta correcta:** CREATE USER EDUCA_USER IDENTIFIED BY password123;
   - **Clave:** En Oracle los usuarios se crean con CREATE USER nombre IDENTIFIED BY contraseña; después se les da permisos con GRANT (por ejemplo, CREATE SESSION).

## [IV] TAI PI 2025 modelo A · Supuesto II (Sistemas) · PI

**Enunciado / Contexto:** La Subdirección General de Tecnologías de la Información y Comunicaciones (en adelante SGTIC) del Ministerio al que usted se acaba de incorporar, mantiene un CPD principal que cuenta con la siguiente infraestructura física y lógica:

• Servidores Windows Server 2019 para los servicios de Directorio Activo (AD), DNS y DHCP.
• Servidores Linux Red Hat Enterprise Linux (RHEL) 8.8, basado en Systemd, para los servicios web, base de datos y correo electrónico.

A nivel de comunicaciones la SGTIC cuenta con switches y routers Cisco IOS 15.x y firewalls de distintos fabricantes para realizar la segmentación de red.

Se dispone de dos líneas redundadas para la conexión a Internet y otras dos líneas para la conexión a Red SARA.

Los puestos de trabajo son Windows 11 Enterprise en versión 25H2.

La SGTIC cuenta con dos grandes rangos de direccionamiento:

• La red interna 10.30.16.0/20, que da servicio a usuarios y servidores internos.
• La DMZ 172.19.50.0/27, que aloja, entre otros servicios, los servidores web01 (Nginx) y mail01 (Postfix).

Entre otras, la SGTIC cuenta con una VLAN denominada VLAN 10 para usuarios y otra denominada VLAN 20 para servidores.

El router de distribución integra DHCP relay hacia el servidor DHCP de la VLAN 20.

Entre sus tareas como integrante del Servicio de Sistemas, Comunicaciones y Seguridad Informática de la SGTIC se encuentran el mantenimiento y operación de los distintos elementos que conforman la infraestructura tecnológica de la SGTIC, así como el diagnóstico y resolución de las incidencias que afecten a dichos elementos.

Salvo indicación expresa, usted dispone de los permisos necesarios para realizar todas las operaciones requeridas y las siguientes preguntas están referidas a la infraestructura anteriormente especificada.

1. Se le asigna la gestión de la red interna 10.30.16.0/20. Si la VLAN 10 usa la primera subred del rango de direccionamiento de esa red, con 25 bits de máscara de red, ¿cuáles son su dirección de red y broadcast, respectivamente?
   - **Respuesta correcta:** 10.30.16.0 y 10.30.16.127
   - **Clave:** Una /25 tiene 128 direcciones: la primera subred empieza en 10.30.16.0 (red) y termina en 10.30.16.127 (difusión). 10.30.16.1 sería el primer equipo, no la dirección de red.
2. También se le solicita el número máximo de hosts disponibles de la red interna 10.30.16.0/20, indique la respuesta correcta:
   - **Respuesta correcta:** 4094
   - **Clave:** Con /20 quedan 12 bits de host: 2¹² − 2 = 4094 equipos.
3. En un momento determinado, la web del Ministerio deja de estar accesible. A continuación, deberá comprobar posibles problemas de servicio, rutas, puertos y/o filtrado entre máquinas.

En la SVI (Switched Virtual Interface) de la VLAN 10 del router de distribución, ¿qué comando de Cisco IOS 15.x habilita el DHCP relay hacia el servidor 10.30.20.5?
   - **Respuesta correcta:** ip helper-address 10.30.20.5
   - **Clave:** En Cisco IOS, ip helper-address en la interfaz (aquí la SVI de la VLAN 10) reenvía las difusiones DHCP de los clientes como unidifusión al servidor DHCP indicado.
4. También le preguntan qué comando usaría para ver la tabla de enrutamiento en el servidor web01 (RHEL):
   - **Respuesta correcta:** ip route show
   - **Clave:** En RHEL, ip route show (o ip r) muestra la tabla de rutas. route print y tracert son comandos de Windows.
5. Para habilitar el servicio nginx automáticamente en el arranque del servidor web01, ¿qué orden de systemd resulta adecuada?
   - **Respuesta correcta:** systemctl enable nginx
   - **Clave:** systemctl enable crea los enlaces para que el servicio arranque en cada inicio; systemctl enable --now además lo arranca en ese momento.
6. En el servidor web01, un contenedor con ID "3f7" está consumiendo demasiados recursos y debe interrumpirse inmediatamente. ¿Cuál es el comando que debe ejecutar?
   - **Respuesta correcta:** docker kill 3f7
   - **Clave:** docker kill envía SIGKILL y detiene el contenedor de inmediato; docker stop envía antes SIGTERM y espera un tiempo de gracia.
7. Desde web01 se le pide verificar qué ruta efectiva (interfaz/next hop) usa el kernel para llegar a db01 (10.30.20.30). ¿Qué orden sería la adecuada?
   - **Respuesta correcta:** ip route get 10.30.20.30
   - **Clave:** ip route get <destino> muestra la ruta que usaría el kernel para ese destino: interfaz de salida, siguiente salto y dirección de origen.
8. Le solicitan listar rápidamente los puertos en escucha del sistema. En RHEL, ¿cuál indicaría que es un comando válido?
   - **Respuesta correcta:** ss -ltn
   - **Clave:** ss -ltn lista los sockets TCP (-t) en escucha (-l) con los puertos en formato numérico (-n). Es el sustituto moderno de netstat.
9. En los servidores RHEL 8.8 se usa RAID por hardware y LVM para la gestión de volúmenes de datos. Para la gestión de copias de seguridad se usa el producto Veeam Backup y se sigue la política de copias 3-2-1, usando estrategias basadas en snapshots y backups. Los servidores RHEL deberán seguir las recomendaciones de seguridad del CCN-CERT.

¿Qué opción refleja correctamente la estrategia 3-2-1?
   - **Respuesta correcta:** 3 copias de los datos, en 2 soportes distintos, con 1 copia fuera de la sede.
   - **Clave:** Regla 3-2-1: tres copias de los datos, en dos soportes o tecnologías distintas y una de ellas fuera de la sede.
10. Se necesita generar una copia de seguridad en formato de compresión .tar.gz, del directorio "/srv/app/config/", en un fichero llamado "config_backup.tar.gz". El comando correcto es:
   - **Respuesta correcta:** tar -czf config_backup.tar.gz /srv/app/config/
   - **Clave:** tar -czf crea (-c) un fichero comprimido con gzip (-z) con el nombre indicado (-f). -x sirve para extraer.
11. En el servidor de Windows Server 2019, se quiere agregar un usuario a un grupo global desde el Controlador de Dominio (DC), ¿qué herramienta gráfica nativa usaría?
   - **Respuesta correcta:** Active Directory Users and Computers (dsa.msc).
   - **Clave:** En un controlador de dominio los usuarios y grupos del dominio se gestionan con «Usuarios y equipos de Active Directory» (dsa.msc). En un DC no hay usuarios y grupos locales (lusrmgr.msc).
12. En Windows 11, le piden copiar todo el contenido de un directorio de origen, "C:\DirectorioA", en un directorio de destino existente, "C:\DirectorioB", de forma recursiva. ¿Qué comando cmdlet de PowerShell le permite hacer lo solicitado?
   - **Respuesta correcta:** Copy-Item -Path "C:\DirectorioA\*" -Destination "C:\DirectorioB" -Recurse
   - **Clave:** Copy-Item -Path … -Destination … -Recurse copia el contenido de forma recursiva. El parámetro es -Recurse (no -Recursive) y Copy-Path no existe.
13. En el servidor db01 (RHEL 8.8), se desea añadir de forma persistente una regla que permita el acceso al puerto 3306/TCP solo desde la DMZ 172.19.50.0/27. La zona efectiva del servidor es public. La activación en tiempo de ejecución se realizará posteriormente según el procedimiento estándar. ¿Qué comando añade la regla persistente correcta en la zona public?
   - **Respuesta correcta:** firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port protocol="tcp" port="3306" accept'
   - **Clave:** Las rich rules de firewalld usan la sintaxis rule family="ipv4" source address="…" port port="3306" protocol="tcp" accept; --permanent la guarda en la configuración persistente (se activa con firewall-cmd --reload).
14. ¿Qué ajuste de sysctl del kernel resulta adecuado para mitigar ataques de suplantación de IP (IP spoofing) mediante filtrado de ruta inversa en RHEL 8.8?
   - **Respuesta correcta:** Configurar net.ipv4.conf.all.rp_filter=1
   - **Clave:** rp_filter=1 activa el filtrado de ruta inversa estricto: descarta los paquetes cuya dirección de origen no sería alcanzable por la interfaz de entrada, lo que mitiga el IP spoofing.
15. En db01 (RHEL 8.8) existe un grupo de volúmenes LVM2 llamado vg_datos con 200 GiB libres. El volumen lógico lv_contenido (actualmente 500 GiB) contiene un sistema de ficheros XFS montado en /contenido. No hay snapshots activos. Se requiere ampliar la capacidad disponible en /contenido hasta 600 GiB, sin cambiar el punto de montaje ni la estructura del volumen y sin añadir discos nuevos. ¿Cuál es la secuencia de acciones correcta a nivel lógico para realizar la ampliación?
   - **Respuesta correcta:** Extender el volumen lógico a 600 GiB y, a continuación, ampliar en línea el sistema de ficheros XFS sobre /contenido.
   - **Clave:** Con espacio libre en el grupo de volúmenes basta con extender el volumen lógico (lvextend) y ampliar el XFS en caliente (xfs_growfs, o lvextend -r para hacerlo todo de una vez). XFS se puede ampliar montado, pero no reducir.

## [IV] TAI PI 2024 modelo A · Supuesto I (Sistemas) · PI

**Enunciado / Contexto:** El Ministerio de Educación, Formación Profesional y Deportes tiene una red asignada en el Plan de Direccionamiento de la AGE 10.9.0.0/16 y ha creado un organismo para la enseñanza online de formadores, OEOF (en adelante nos referiremos en este supuesto sólo como “organismo”), al que le ha correspondido la última de las subredes de las 16 en las que se ha dividido la red ministerial.

El sistema de enseñanza online de formadores se fundamenta en un servidor de formación accesible también desde Internet en la URL https://www.profesores.es. Los servidores de este sistema (web, http, DNS, DHCP, LDAP), se van a instalar con sistema operativo Linux Ubuntu. El portal web está montado usando Apache Tomcat.

El certificado del portal (SSL) estará asociado al dominio profesores.es. Para poder gestionar el correo de los profesores, se ha instalado un servidor de correo con tecnología Postfix.

Los DNS se han instalado usando el software BIND así como la asignación dinámica de direcciones IP mediante DHCP.

Hay un servidor llamado BIBLIOTECA que contiene un compendio de documentos e información de utilidad para los profesores. El acceso está permitido por RDP. En los elementos de configuración está permitido el acceso remoto para todos los usuarios que en el Directorio Activo estén en el Grupo de Profesores. El resto no podrán conectarse. No hay elementos de red que impidan la conexión libre por el puerto RDP 389 a dicho servidor, desde su misma VLAN.

La base de datos de la biblioteca es MySQL.

Además, sobre servidores Ubuntu, se han instalado herramientas de detección de vulnerabilidades (Tenable Nessus y Nmap) y de monitorización de sistemas y de aplicaciones web (Nagios).

Los usuarios de la red (profesores) usan escritorios virtuales.

Los switches para configurar las VLANs son CISCO (usan sistema operativo Cisco IOS).

El CPD principal del organismo tiene un respaldo en un CPD secundario, pero no está configurado como activo-activo y los cambios de los servicios tienen que pasarse manualmente. Tiene redundancia de componentes y de suministro eléctrico y de red. El CPD es TIER III.

Salvo que se indique lo contrario en el enunciado, se supone que usted posee permisos de administrador.

1. Nos anuncian que hay una vulnerabilidad que afecta a una determinada versión del kernel de Linux Ubuntu. ¿Con qué comando podemos saber qué versión del kernel tiene nuestro sistema operativo Ubuntu?
   - **Respuesta correcta:** uname -r
   - **Clave:** uname -r muestra la versión (release) del kernel. uname -o muestra el sistema operativo y uname -a toda la información.
2. ¿Cuántas direcciones hay disponibles para hosts en la subred del organismo?
   - **Respuesta correcta:** 4094
   - **Clave:** La /16 dividida en 16 subredes usa 4 bits más: /20. Cada subred tiene 2¹² − 2 = 4094 equipos; la última es 10.9.240.0/20.
3. El CPD donde está alojado el sistema tiene una puerta cuyo control de acceso es con tarjeta inteligente y PIN, que sólo conocen los operadores. Hace dos días, se supo que alguien no autorizado había entrado esperando agazapado a que alguien autorizado entrase, pasando detrás de él sin que éste advirtiera que tenía a un intruso detrás. Este incidente de ingeniería social en seguridad física se conoce con el nombre de:
   - **Respuesta correcta:** Tailgating o piggybacking.
   - **Clave:** El tailgating o piggybacking consiste en colarse en una zona restringida detrás de una persona autorizada, aprovechando su acceso.
4. El organismo tiene, para controlar la seguridad física del CPD, un circuito cerrado de televisión con cámaras que usa una red coaxial y se necesita interconectar esta red a la red local Ethernet para poder monitorizarlas. ¿Con qué dispositivo de red puede hacerlo?
   - **Respuesta correcta:** Una pasarela (gateway).
   - **Clave:** Una pasarela (gateway) interconecta redes con tecnologías o protocolos distintos, como la red coaxial del CCTV y la LAN Ethernet. Un switch o un repetidor trabajan con la misma tecnología.
5. En el sistema se utilizan los protocolos DNS y FTP seguro. De acuerdo con el modelo TCP/IP, estos protocolos se diferencian en que:
   - **Respuesta correcta:** FTP es un protocolo de usuario y DNS es un protocolo de soporte.
   - **Clave:** En la clasificación clásica de TCP/IP, FTP es un protocolo de usuario (aplicación final) y DNS un protocolo de soporte, porque da servicio a otras aplicaciones.
6. En un switch Cisco que hay en la organización, se ejecuta el comando "switchport access vlan 1". Esto permitirá:
   - **Respuesta correcta:** Asignar un puerto a la VLAN 1.
   - **Clave:** switchport access vlan 1, en el modo de configuración de una interfaz, asigna ese puerto a la VLAN 1 como puerto de acceso.
7. Para descargar algunos ficheros grandes binarios del servidor BIBLIOTECA, los administradores están sopesando entre el uso de SFTP y FTTPS. Indique, de las siguientes afirmaciones, la INCORRECTA:
   - **Respuesta correcta:** SFTP usa autenticación con certificado (clave pública) mientras que FTPS usa autenticación con usuario y contraseña.
   - **Clave:** La afirmación incorrecta es la b): tanto SFTP como FTPS admiten autenticación con usuario y contraseña o con claves y certificados. SFTP funciona sobre SSH en un único puerto (22) y FTPS es FTP con TLS, con canales de control y de datos.
8. Para poder atender las llamadas de las guardias de sistemas, se han comprado veinte móviles. Su responsable le pide realizar el enrolamiento de estos móviles, pero, ¿en qué consiste esta tarea?
   - **Respuesta correcta:** Emparejar, en el sistema MDM (Mobile Device Management) de la organización, a cada usuario con su móvil.
   - **Clave:** El enrolamiento (inscripción) registra cada dispositivo en el MDM de la organización y lo asocia a su usuario, para aplicarle políticas, perfiles y aplicaciones.
9. Se ha descargado del sitio web del CCN-CERT una herramienta de antimalware y justo debajo aparece un hash de comprobación. ¿Qué tipo de medida de seguridad es este hash en este contexto?
   - **Respuesta correcta:** Una medida para asegurar la integridad del fichero de descarga, pues si al calcular nosotros el hash del fichero descargado no coincide con el que nos aparece en la página del CCN, el fichero descargado no sería válido para su uso.
   - **Clave:** El hash publicado permite comprobar la integridad del fichero descargado: si el hash calculado no coincide, el fichero ha sido alterado o dañado. El hash no desinfecta ni es una firma.
10. Se ha instalado un servidor de correo con Postfix y se está decidiendo si utilizar POP3 o IMAP en los clientes de correo. ¿Cuál de las siguientes opciones es INCORRECTA?
   - **Respuesta correcta:** Con POP3, si los usuarios organizan sus correos electrónicos en un dispositivo mediante carpetas, ya no tendrán que hacerlo en el resto de dispositivos porque se replica la organización en carpetas.
   - **Clave:** La afirmación incorrecta es la d): POP3 descarga los mensajes al dispositivo y no sincroniza carpetas entre dispositivos. Eso es precisamente lo que permite IMAP.
11. Se necesita saber los usuarios que acceden a la base de datos de la biblioteca y desde qué host o IP. Para averiguarlo, en la consola de administración de la base de datos, ejecutará el comando:
   - **Respuesta correcta:** mysql> SELECT user,host FROM mysql.user
   - **Clave:** La tabla mysql.user guarda las cuentas como pares usuario@host. SELECT user, host FROM mysql.user muestra los usuarios y desde qué host o IP pueden conectarse.
12. Se quiere aplicar políticas de seguridad al grupo de usuarios Profesores utilizando Directorio Activo y GPOs. Una buena práctica es definir primero:
   - **Respuesta correcta:** Una Unidad Organizativa (OU) para el grupo de usuarios Profesores.
   - **Clave:** Lo recomendable es crear una unidad organizativa para los usuarios Profesores y vincularle las GPO, ya que las directivas se aplican a sitios, dominios y UO.
13. Ha instalado el servicio Nagios para monitorizar los servidores y servicios en su sistema y quiere monitorizar, además, la URL de profesores (https://profesores.es), pero antes quiere comprobar que este servicio está configurado correctamente. Para ello, utilizará el comando:
   - **Respuesta correcta:** nagios –v /usr/local/nagios/etc/nagios.cfg
   - **Clave:** nagios -v fichero.cfg verifica la configuración de Nagios antes de reiniciarlo. systemctl status solo muestra el estado del servicio.
14. Se ha instalado un servidor web con HTTPS y certificado SSL de servidor para proteger la conexión entre los clientes y el servidor, para lo cual la conexión usará TLS. Según las recomendaciones del Centro Criptológico Nacional, ¿cuál es la versión mínima y la recomendada a usar en TLS?
   - **Respuesta correcta:** La versión mínima aceptable es la 1.2 y se recomienda usar la 1.3
   - **Clave:** Las guías del CCN establecen TLS 1.2 como versión mínima aceptable y recomiendan TLS 1.3. Las versiones 1.0 y 1.1 están obsoletas.
15. En la base de datos MySQL de Profesores, nos piden que añadamos una tabla de los profesores para el curso de INGLES BASICO, que se llamará "ProfesoresIngles" con sus nombres y apellidos. Para ello, y tras acceder como root a MYSQL, ingresaremos el comando:
   - **Respuesta correcta:** CREATE TABLE ProfesoresIngles (id INT NOT NULL PRIMARY KEY AUTO_INCREMENT, nombre VARCHAR(30), apellido1 VARCHAR(30), apellido2 VARCHAR(30));
   - **Clave:** En MySQL, CREATE TABLE define cada columna con su tipo; id INT NOT NULL PRIMARY KEY AUTO_INCREMENT crea una clave numérica autoincremental. Las demás opciones no son SQL válido.

## [III] TAI PI 2024 modelo A · Supuesto II (Desarrollo) · PI

**Enunciado / Contexto:** El organismo en el que usted presta servicios es el órgano competente para la concesión de unas becas para personas opositoras y, por tanto, ha surgido la necesidad de desarrollar un sistema de información que cubra todas las fases que se producen en la concesión de las becas.

A continuación, se expone parte del modelo de datos del sistema, donde los atributos señalados en negrita son claves primarias y los señalados en cursiva, claves foráneas:

El sistema, en su parte frontend, permitirá la firma y presentación de solicitudes, subsanaciones y alegaciones por parte de los interesados una vez se autentiquen. También permitirá la descarga de los distintos listados que se publiquen por parte de los empleados públicos del organismo que tramita estas becas.

Por otra parte, el backend dará el servicio necesario al frontend y, además, permitirá a los empleados públicos del organismo, desde una aplicación de gestión, visualizar la información y documentación de las solicitudes, subsanaciones y alegaciones presentadas, así como la publicación de los listados mencionados anteriormente.

Para el desarrollo del frontend se utilizará un framework de desarrollo web con JavaScript, HTML5 y CSS3, mientras que el backend podrá desarrollarse con .NET o Java, dependiendo de la experiencia y conocimientos de los desarrolladores del organismo.

También se ha decidido usar GitHub (plataforma de desarrollo colaborativo para alojar proyectos utilizando el sistema de control de versiones Git) para poder compartir el trabajo entre los desarrolladores en la cual se puede almacenar, compartir y trabajar de forma conjunta en el código. De esta forma se permite seguir y administrar los cambios en el código a lo largo del tiempo.

Adicionalmente, se utilizará un gestor documental para la gestión de la documentación aportada en cada uno de los trámites por los interesados, así como los respectivos servicios del Catálogo de Servicios de Administración Digital que puedan reutilizarse.

1. ¿Qué tipo de correspondencia hay entre las tablas "SolicitudBeca" y "FicheroAdjunto"?
   - **Respuesta correcta:** Un registro de SolicitudBeca puede tener N registros de FicheroAdjunto.
   - **Clave:** En el modelo, la «pata de gallo» (cero o muchos) del lado de FicheroAdjunto indica que una solicitud puede tener N ficheros adjuntos y que cada fichero pertenece a una sola solicitud (1:N).
2. ¿Qué elemento HTML utilizaría para impedir que el e-mail exceda los 100 caracteres cuando el interesado lo cumplimente?
   - **Respuesta correcta:** <input type=''email'' id=''email'' name=''email'' maxlength=''100''>
   - **Clave:** maxlength limita el número de caracteres que se pueden escribir. size solo fija el ancho visible, max es el valor máximo de los campos numéricos y de fecha y length no existe.
3. ¿Qué ORM podría utilizar, en función de la solución de backend escogida?
   - **Respuesta correcta:** Entity Framework en .NET e Hibernate en Java.
   - **Clave:** Entity Framework (Core) es el ORM de .NET e Hibernate el más usado en Java, como implementación de JPA. JPA es una especificación de Java y Spring Data, un módulo de Spring.
4. ¿Qué sentencia habría que ejecutar si se quiere añadir un nuevo registro a la tabla "CuerpoBecado"?
   - **Respuesta correcta:** INSERT INTO CuerpoBecado (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar de Informática');
   - **Clave:** En SQL las cadenas van entre comillas simples y la sintaxis es INSERT INTO tabla (columnas) VALUES (…). a) tiene una comilla sin cerrar, b) no entrecomilla los literales y c) usa «INSERT TO».
5. A este sistema le es de aplicación la normativa vigente de accesibilidad de sitios web. ¿Qué herramienta automatizada utilizaría para probar que la aplicación cumple con los estándares de accesibilidad?
   - **Respuesta correcta:** QualWeb.
   - **Clave:** QualWeb es un evaluador automático de accesibilidad web según WCAG (es el motor del validador del Observatorio de Accesibilidad). Las demás opciones no son herramientas de accesibilidad conocidas.
6. El proceso de presentación de solicitud implica la autenticación del usuario, la firma de la solicitud, el guardado en base de datos, la generación de un asiento registral y la generación de un justificante de presentación. ¿Qué diagrama UML utilizaría para representar las acciones implicadas en este flujo?
   - **Respuesta correcta:** Diagrama de secuencia.
   - **Clave:** Según la plantilla oficial, el diagrama de secuencia, que muestra la interacción ordenada en el tiempo entre los participantes del flujo (usuario, firma, base de datos, registro y justificante). El diagrama E/R no es de UML.
7. Necesita controlar el plazo de presentación de solicitudes. Suponiendo que utiliza Java en el backend, ¿qué clase nativa de Java puede utilizar para trabajar con una fecha y hora simultáneamente?
   - **Respuesta correcta:** LocalDateTime.
   - **Clave:** java.time.LocalDateTime representa fecha y hora (sin zona horaria). LocalDate solo guarda la fecha, LocalTime solo la hora y OffsetTime, la hora con desfase UTC.
8. Para que la aplicación de gestión pueda interactuar con esta aplicación, se va a exponer una capa de servicios web. ¿Cuál de las siguientes opciones NO es válida para documentar dichos servicios?
   - **Respuesta correcta:** REST.
   - **Clave:** REST es un estilo arquitectónico, no un lenguaje para documentar servicios. RAML y OpenAPI documentan APIs REST y WSDL, servicios SOAP.
9. Se ha determinado que es necesaria la integración de la aplicación con GEISER, cuyos servicios web son de naturaleza SOAP. ¿Con qué firmará las peticiones generadas por la aplicación?
   - **Respuesta correcta:** WS-Security.
   - **Clave:** Los servicios SOAP se firman con WS-Security (firma XML en la cabecera del mensaje). SAML es un estándar de aserciones de identidad y JWT es más propio de APIs REST.
10. Se quiere facilitar el uso de herramientas de asistencia en la página. ¿Qué atributo utilizaría para indicar que un elemento se actualizará?
   - **Respuesta correcta:** aria-live.
   - **Clave:** aria-live marca una región cuyo contenido se actualizará dinámicamente, para que los lectores de pantalla anuncien los cambios.
11. Según "Técnicas y Practicas" de Métrica v3, si se quisiera optimizar el modelo físico de datos para reducir o simplificar el número de accesos a la base de datos, ¿cuál de las siguientes acciones se aplicaría?
   - **Respuesta correcta:** Introducir elementos redundantes.
   - **Clave:** En la optimización del modelo físico, Métrica v3 contempla introducir redundancia de forma controlada (desnormalización) para reducir los accesos a la base de datos.
12. Suponiendo que se utilizara la metodología ágil SCRUM, si durante un sprint, se da cuenta de que se está aplicando una mala práctica que puede enlentecer el proyecto, ¿en qué reunión comentará esa mala práctica, para buscar la mejora continua y evitar aplicarla en los siguientes sprints?
   - **Respuesta correcta:** En la Sprint Retrospective.
   - **Clave:** En la Sprint Retrospective el equipo analiza cómo ha trabajado (personas, procesos y herramientas) y acuerda mejoras para los siguientes sprints.
13. Quiere facilitar la incorporación de otros desarrolladores al proyecto y para ello, en el repositorio de código, va a crear un fichero en el que incluirá, entre otra información, el propósito del proyecto y cómo arrancarlo localmente. Esa información se incluirá en el fichero:
   - **Respuesta correcta:** README.MD.
   - **Clave:** El README.md describe el proyecto (propósito, instalación y cómo arrancarlo) y GitHub lo muestra en la portada del repositorio. CODEOWNERS asigna responsables y LICENSE contiene la licencia.
14. Está escogiendo herramientas que le permitan analizar y mejorar la calidad del código. ¿Cuál de las siguientes NO le será de ayuda?
   - **Respuesta correcta:** Mercurial.
   - **Clave:** Mercurial es un sistema de control de versiones, no una herramienta de calidad de código. SonarQube, PMD y los linters sí lo son.
15. El sistema de información a desarrollar se integrará con Cl@ve para identificar a los interesados en el procedimiento. Cl@ve utiliza el estándar abierto SAML2 para el intercambio de datos de autenticación y autorización, que está basado en XML. ¿Cuál de las siguientes afirmaciones sobre XML Schema (XSD) es correcta?
   - **Respuesta correcta:** Un XML Schema (XSD) puede definir restricciones sobre los valores de los elementos y atributos.
   - **Clave:** Un XML Schema puede restringir los valores de elementos y atributos con facetas (pattern, enumeration, minInclusive, maxLength…). Además permite definir tipos propios (simpleType y complexType), trabaja con espacios de nombres y puede reutilizar otros esquemas con import o include.

## [III] TAI PI 2022 · Supuesto I (Desarrollo) · PI

**Enunciado / Contexto:** Se va a desarrollar un sistema que permitirá a una persona (interesado) otorgar permiso a otra (representante) para que actúe en su nombre ante la Administración en un determinado trámite. El sistema contará con los siguientes módulos:

• Un frontal web (Punto de Acceso General) que recoge todos los trámites de la Administración y donde el interesado puede otorgar la representación.

• Un proceso que tramita las peticiones de representación, envía notificaciones PUSH a los representantes y recaba los consentimientos producidos.

• Un módulo de gestión para el personal funcionario de atención al público.

Cuando el interesado pulse el botón Otorgar representación en un trámite, el sistema generará un enlace único con caducidad, que será enviado por notificación PUSH al representante.

En el momento en que el representante acceda al enlace tendrá disponible la acción Obtener PIN y deberá usar la aplicación móvil Cl@ve PIN para obtener un PIN válido.

El funcionario, en el módulo de gestión, podrá comparar el PIN generado para la operación con el que le ofrece el representante, permitiendo el trámite si estos coinciden.

Un interesado podrá solicitar representación para tantos trámites como considere y cada trámite podrá ser solicitado por un número cualquiera de interesados, pero una representación solo es válida para un trámite a la vez. Asimismo, cada representante podrá obtener permisos en cualquier número de trámites.

1. En el diagrama de clases la relación existente entre "Solicitud Representación" y "Trámite", ¿qué multiplicidades serían compatibles con los requisitos planteados en el enunciado?
   - **Respuesta correcta:** ‘0..N' en el recuadro "SR>T" y ‘1' en el recuadro "T>SR".
   - **Clave:** Cada representación vale solo para un trámite (multiplicidad 1 en el extremo de Trámite) y un trámite puede tener cualquier número de solicitudes de representación (0..N en el extremo de Solicitud Representación). Según la plantilla oficial, eso corresponde a 0..N en «SR>T» y 1 en «T>SR».
2. Dentro del sistema de Información que conforma nuestro servicio, ¿qué producto habitual de ORACLE utilizaría?
   - **Respuesta correcta:** Sistema Gestor de Bases de Datos (SGBD).
   - **Clave:** El producto más habitual de Oracle en un sistema de información es su sistema gestor de bases de datos (Oracle Database).
3. En Java SE 17, ¿cuál de los siguientes tipos de colección no admite duplicados?
   - **Respuesta correcta:** Set
   - **Clave:** Set no admite elementos duplicados (HashSet, TreeSet…). List y Stack sí los admiten y Collection es la interfaz raíz, que no impone esa restricción.
4. Si fuese el motor de Base de Datos ORACLE, indique cuál de los siguientes es un lenguaje de procedimiento cuya sintaxis permite insertar sentencias SQL y se almacena compilado dentro de la base de datos:
   - **Respuesta correcta:** PL/SQL
   - **Clave:** PL/SQL es el lenguaje procedimental de Oracle que incluye sentencias SQL. Los procedimientos, funciones, paquetes y triggers se guardan compilados en la base de datos. Transact-SQL es el equivalente de SQL Server.
5. Si se solicitara un diagrama "centrándose en un objeto de la clase Notificación, analizando sus estados, transiciones entre estados y los eventos que los provocan", ¿qué tipo de diagrama UML debería elaborar según METRICA v3?
   - **Respuesta correcta:** Diagrama de estados, o de máquina de estados.
   - **Clave:** El diagrama de estados (máquina de estados) describe los estados de un objeto, las transiciones entre ellos y los eventos que las provocan.
6. Indique cuál es la última versión del estándar de UML:
   - **Respuesta correcta:** 2.5
   - **Clave:** De las opciones, la versión más reciente de UML es la 2.5; en concreto, la 2.5.1 de 2017. UML 3.0 no existe.
7. ¿A qué definición, de entre las siguientes, se ajusta el término "Jakarta EE"?
   - **Respuesta correcta:** Un conjunto de especificaciones para aplicaciones Java de entorno empresarial (enterprise).
   - **Clave:** Jakarta EE (antes Java EE) es el conjunto de especificaciones de la Eclipse Foundation para aplicaciones Java empresariales: servlets, JPA, CDI, REST, etc.
8. Seleccione la opción correcta aplicable a .NET:
   - **Respuesta correcta:** Es una plataforma para desarrolladores creada por Microsoft para generar distintos tipos de aplicaciones.
   - **Clave:** .NET es la plataforma de desarrollo de Microsoft para crear aplicaciones web, de escritorio, móviles, de nube e IoT. Es multiplataforma (también Linux), funciona en contenedores Docker y sus lenguajes son C#, F# y VB.NET, no PHP.
9. ¿Cuál es una herramienta de análisis de seguridad y calidad de código?
   - **Respuesta correcta:** SonarQube
   - **Clave:** SonarQube es una plataforma de análisis estático que mide la calidad y la seguridad del código: bugs, vulnerabilidades, code smells y cobertura. Las otras opciones no existen.
10. Para conectar con los servicios de validación de Cl@ve PIN nos ofrecen una interfaz SOAP, ¿qué tipo de mensajes estaríamos intercambiando con el sistema Cl@ve PIN?
   - **Respuesta correcta:** Mensajes XML
   - **Clave:** SOAP intercambia mensajes XML (un sobre con cabecera y cuerpo), normalmente sobre HTTP.
11. ¿Qué característica o atributo de seguridad de las cookies, permite que JavaScript NO tenga acceso a la cookie?
   - **Respuesta correcta:** HttpOnly
   - **Clave:** HttpOnly impide que JavaScript lea la cookie (document.cookie), lo que reduce el robo de sesión por XSS. Secure obliga a usar HTTPS y SameSite limita el envío entre sitios.
12. Dos programadores están trabajando en funcionalidades y ramas distintas. ¿Qué operación del sistema de control de versiones Git permitirá mezclar ambas funcionalidades?
   - **Respuesta correcta:** git merge
   - **Clave:** git merge integra en la rama actual los cambios de otra rama. git stash guarda temporalmente cambios, git checkout cambia de rama y git reset mueve la referencia HEAD.
13. ¿Cuál es la normativa que define los requisitos de accesibilidad de los sitios web y aplicaciones móviles de los organismos del sector público?
   - **Respuesta correcta:** Real Decreto 1112/2018, de 7 de septiembre.
   - **Clave:** El Real Decreto 1112/2018, de 7 de septiembre, regula la accesibilidad de los sitios web y las aplicaciones móviles del sector público. Traspone la Directiva (UE) 2016/2102.
14. En PHP, señale que variable de entorno se puede usar para almacenar datos del inicio de sesión de un usuario:
   - **Respuesta correcta:** $_SESSION
   - **Clave:** $_SESSION es la superglobal de PHP para guardar los datos de la sesión del usuario (tras session_start()). La de variables globales es $GLOBALS.
15. ¿Qué tienen en común las siguientes tecnologías y/o programas: GIT, SVN, Mercurial, CVS?
   - **Respuesta correcta:** Todos son software de control de versiones.
   - **Clave:** Git, Subversion, Mercurial y CVS son sistemas de control de versiones: Git y Mercurial son distribuidos y SVN y CVS, centralizados.

## [IV] TAI PI 2022 · Supuesto II (Sistemas) · PI

**Enunciado / Contexto:** La Subdirección General de Informática del Organismo en el que recientemente Vd. ha tomado posesión y a través de su departamento de Sistemas, Comunicaciones y Seguridad, ha decidido acometer un cambio de diseño en la infraestructura de la red informática del departamento y Vd. debe colaborar en su implantación.

Se parte de la situación inicial donde hay una única red con el siguiente direccionamiento IP 10.20.30.0/24 donde residen:

• Los equipos informáticos de los usuarios
• Las aplicaciones informáticas
• Las Bases de Datos Oracle y MySql
• La conexión a Internet del departamento

Todo reside en la misma red según el modelo que llamaremos Modelo A:

Después de varios estudios se concluye que se debe realizar una segmentación de la red actual en cuatro subredes:

• Primera Subred para los PCs de usuario
• Segunda Subred para las Bases de Datos
• Tercera Subred para las Aplicaciones
• Cuarta Subred para utilizarla como DMZ

Se instalará una pareja de Firewalls o Cortafuegos formando un clúster donde se implementarán las reglas necesarias para las conectividades y encaminamientos entre Subredes.

El modelo al que llamaremos Modelo B pasa a ser el siguiente:

Nota aclaratoria: los PCs de Usuario tienen sistema operativo Windows 10 y tanto los servidores para Aplicaciones, Base de Datos y DMZ tienen sistema operativo Linux RedHat RHEL7.4

1. En los PCs de los usuarios hay que purgar la memoria caché de la resolución DNS. ¿Cuál de los siguientes comandos habría que lanzar desde la consola de PowerShell?
   - **Respuesta correcta:** ipconfig /flushdns
   - **Clave:** ipconfig /flushdns vacía la caché de resolución DNS de Windows; en PowerShell también existe Clear-DnsClientCache. ifconfig es de Unix y no tiene esa opción.
2. En todos los PCs de usuario existe un usuario local llamado Infocentro" utilizado para labores de mantenimiento, ¿qué comando utilizaríamos desde la línea de comandos de Windows PowerShell para ver más información sobre este usuario?
   - **Respuesta correcta:** net user Infocentro
   - **Clave:** net user <nombre> muestra la información de una cuenta local: grupos, último inicio de sesión, caducidad de la contraseña, etc. En PowerShell, el equivalente es Get-LocalUser.
3. Para que las aplicaciones se puedan conectar a la Base de Datos MySql que residen en la subred de Bases de Datos del Modelo B hay que configurar las reglas del firewall, indique cuál es el puerto por defecto de MySql:
   - **Respuesta correcta:** 3306
   - **Clave:** MySQL escucha por defecto en el puerto TCP 3306. PostgreSQL usa el 5432, Oracle el 1521 y SQL Server el 1433.
4. En uno de los servidores de la Subred de Aplicaciones del Modelo B se va a instalar un software de monitorización para Linux. Indique de entre los siguientes, cuál cumpliría esa función:
   - **Respuesta correcta:** Check_MK
   - **Clave:** Checkmk (Check_MK) es una solución de monitorización para Linux basada originalmente en Nagios. Nagstamon es solo un monitor de escritorio para consultar el estado de Nagios, Redis es una base de datos en memoria y Jenkins, una herramienta de CI/CD.
5. ¿Qué máscara deberá tener la red 10.20.30.0 del Modelo A para que haya cuatro subredes como en el Modelo B?
   - **Respuesta correcta:** 255.255.255.192
   - **Clave:** Para obtener cuatro subredes a partir de una /24 hacen falta 2 bits más: /26, es decir, 255.255.255.192. Cada subred tiene 64 direcciones (62 para equipos). Las otras máscaras no son válidas.
6. ¿Cuántos hosts son posibles en la red 10.20.30.0/24 del Modelo A?
   - **Respuesta correcta:** 254
   - **Clave:** Una /24 tiene 2⁸ = 256 direcciones; quitando la de red y la de broadcast, quedan 254 para equipos.
7. Si tenemos en cuenta que la primera subred para PCs de Usuario del Modelo B es la 10.20.30.0/26, ¿cuáles serían las direcciones de Red y Broadcast?
   - **Respuesta correcta:** 10.20.30.0 y 10.20.30.63
   - **Clave:** En la red 10.20.30.0/26 (bloques de 64 direcciones), la dirección de red es la .0, la de broadcast la .63 y los equipos van de la .1 a la .62.
8. Se pretende optimizar el acceso a Internet, para ello se opta por instalar un servidor proxy-caché que soporte los protocolos HTTP, HTTP/2, HTTPS. ¿Cuál de las siguientes soluciones puede realizar dicha función?
   - **Respuesta correcta:** SQUID
   - **Clave:** Squid es un proxy-caché web que soporta HTTP y HTTPS. InfluxDB es una base de datos de series temporales, Grafana una herramienta de visualización y Check_MK, de monitorización.
9. Se está valorando la posibildad de implementar acceso telemático a la oficina o "teletrabajo" mediante VPN y se quiere dotar de mayor seguridad mediante el envío de un código por SMS al teléfono móvil del trabajador, ¿Cómo se denomina a este tipo de validación?
   - **Respuesta correcta:** Doble factor de autenticación.
   - **Clave:** Combinar la contraseña de la VPN (algo que se sabe) con un código SMS en el móvil (algo que se tiene) es autenticación de doble factor (2FA).
10. En la subred de DMZ del Modelo B se quiere implementar un servicio de correo seguro para que los usuarios puedan consultar su correo desde Internet. ¿Cuáles, de entre los siguientes, son los puertos seguros para los protocolos POP, SMTP e IMAP?
   - **Respuesta correcta:** POP:995 / SMTP:465 / IMAP:993
   - **Clave:** Los puertos seguros (TLS implícito) son POP3S 995, SMTPS 465 e IMAPS 993. Para el envío también se usa el 587 con STARTTLS.
11. Para la aplicacion AutoFirma 1.8.2 de las estaciones de trabajo de la organizacion, ¿qué algoritmo de huella para la firma se permite de los siguientes?
   - **Respuesta correcta:** SHA384
   - **Clave:** AutoFirma usa como algoritmos de huella SHA-1, SHA-256, SHA-384 y SHA-512. MD5 no se admite por inseguro, y ECDSA y DSA no son algoritmos de huella, sino de firma.
12. En la organización se están planteando instalar puntos de acceso WiFi. ¿Cuál de estos estándares puede funcionar a 2,4 GHz, 5 GHz y 6 GHz?
   - **Respuesta correcta:** 802.11be
   - **Clave:** Según la plantilla oficial, 802.11be (Wi-Fi 7) es el estándar que funciona en las tres bandas: 2,4, 5 y 6 GHz. 802.11ax (Wi-Fi 6) trabaja en 2,4 y 5 GHz y solo su extensión Wi-Fi 6E añade los 6 GHz; 802.11ac solo usa 5 GHz.
13. Una vez implementado el acceso telemático a la oficina o "teletrabajo" mediante VPN, en relación con esta tecnología, indique en qué RFC está definido el protocolo PPTP:
   - **Respuesta correcta:** RFC 2637
   - **Clave:** PPTP está definido en la RFC 2637. La RFC 2661 es L2TP y la 1661, PPP.
14. Los dispositivos de interconexión de redes de nuestro sistema, son compatibles con POE++. Señale la afirmación correcta con respecto a este término:
   - **Respuesta correcta:** Se subdivide en dos tipos: Tipo 3 y Tipo 4.
   - **Clave:** PoE++ es el estándar IEEE 802.3bt y tiene dos tipos: el Tipo 3 (hasta 60 W en el PSE) y el Tipo 4 (hasta unos 90-100 W). 802.3at es PoE+, que entrega 25,5 W al dispositivo.
15. Si fuese el motor de Base de Datos ORACLE, indique cuál de los siguientes comandos utilizaria para crear una copia de seguridad de la base de datos origen:
   - **Respuesta correcta:** RMAN
   - **Clave:** RMAN (Recovery Manager) es la herramienta de Oracle para hacer y restaurar copias de seguridad de la base de datos.

## [III] TAI PI 2019 · Supuesto I (Desarrollo) · PI

**Enunciado / Contexto:** En el departamento TIC, al que usted se acaba de incorporar, quiere desarrollar para la Subdirección de Selección un sistema integral de información para la gestión de los procesos selectivos y convocatorias de oposiciones de la Administración General del Estado. El sistema incluirá, entre otras, las siguientes funcionalidades:
• Gestión de solicitudes de inscripción de aspirantes al proceso selectivo.
• Gestión de colaboradores.
• Generación de listados, estadísticas y cuadros de mando.
• Generación de certificados para aspirantes y colaboradores.
Dada la envergadura del proyecto, y para aprovechar las aplicaciones ya implantadas en la Subdirección y la experiencia profesional del personal, van a convivir diferentes lenguajes de programación, entre otros, Java, C# o Python, así como distintos gestores de Bases de Datos. Como repositorio de código se utiliza Git. A continuación se muestra un diagrama simplificado de clases que describe parte del sistema:

Solicitud                                                    Opositor
+IdSolicitud                 Presentada por                   +IdOpositor
+IdOpositor              1..N                      1          +NIF
+IdProceso

1..N
Pertenece a
1
Proceso                                                     Ejercicio
+IdProceso                          Consta                     +IdEjercicio
+IdFormaAcceso            1                        1..N        +IdProceso
+Duracion

Salvo que el enunciado diga lo contrario, se asume que aquellas preguntas que contengan un fragmento de código tendrán declaradas correctamente todas las clases, librerías y variables que no aparezcan explícitamente. Del mismo modo sí se trata de lenguaje HTML, se da por supuesto que éste será HTML5 y será ejecutado en navegadores que soporten dicha versión. Las sentencias SQL que aparecen se encuentran dentro del estándar ANSI SQL.Como metodología de base el organismo aplica Métrica v3.

1. Se necesita presentar una estadística utilizando HTML5 mediante una tabla en la que una de sus columnas contendrá la descripción de cada Proceso Selectivo. Suponiendo que a dicha columna la denominamos "Proceso", ¿qué etiqueta deberá utilizar para definir la celda de encabezado de la tabla para dicha columna, con un formato de letra diferenciado?
   - **Respuesta correcta:** <th>Proceso</th>
   - **Clave:** <th> define una celda de encabezado de tabla; los navegadores la muestran por defecto en negrita y centrada. Las demás etiquetas no existen en HTML (sí existe <thead>, que agrupa filas de encabezado).
2. También se requiere definir en el informe un hipervínculo en HTML5. ¿Qué etiqueta debería utilizar?
   - **Respuesta correcta:** <a>
   - **Clave:** Los hipervínculos se crean con <a href="…">. <link> relaciona el documento con recursos externos, como hojas de estilo, y va en el <head>.
3. En su Subdirección van a usar JSON para realizar intercambio de datos, y le preguntan, de entre los siguientes, cuál sería un fichero JSON válido.
   - **Respuesta correcta:** {"nombre": "Juana", "apellido": "Ruiz"}
   - **Clave:** En JSON las claves y las cadenas van siempre entre comillas dobles y los pares se separan con comas. Las comillas simples o las claves sin comillas no son válidas.
4. ¿Cómo debe definir el equipo de desarrollo en Java una clase llamada Ejercicio si quiere impedir que se pueda heredar de la misma?
   - **Respuesta correcta:** final class Ejercicio
   - **Clave:** Una clase final no se puede heredar (como String). private no se puede aplicar a clases de nivel superior y closed e immutable no son modificadores de Java.
5. Su responsable le pregunta qué concepto hace referencia a la posibilidad de utilizar el mismo nombre de método con distintos parámetros en la programación orientada a objetos. ¿Qué debería responder?
   - **Respuesta correcta:** Polimorfismo.
   - **Clave:** Según la plantilla oficial, el polimorfismo. En concreto, usar el mismo nombre de método con distintos parámetros es la sobrecarga, que se considera polimorfismo ad hoc o estático. La sobrescritura con ligadura dinámica es el polimorfismo de subtipos.
6. Revisando un programa escrito en lenguaje Python, se encuentra con el siguiente fragmento de código. [a*a for a in [3, 2, 1] if a > 1] ¿Qué se muestra?
   - **Respuesta correcta:** [9 ,4]
   - **Clave:** La comprensión de lista eleva al cuadrado los elementos mayores que 1 (3 y 2), así que da [9, 4]. El 1 queda fuera por el filtro if a > 1.
7. Le han pedido que compruebe si en el esquema de la base de datos hay tablas que no se están utilizando, y verifica que existe una con esas características llamada PruebaOLD. ¿Cuál sería la instrucción SQL para eliminarla?
   - **Respuesta correcta:** DROP TABLE PruebaOLD
   - **Clave:** DROP TABLE elimina la tabla, con su estructura y sus datos. TRUNCATE y DELETE solo borran filas y DELETE TABLE y ERASE TABLE no son sentencias válidas.
8. También le consultan sobre la sentencia SQL a utilizar para obtener el listado del identificador de los opositores (IdOpositor) que tienen más de una entrada en la tabla Solicitud.
   - **Respuesta correcta:** SELECT IdOpositor, COUNT(IdSolicitud) FROM Solicitud GROUP BY IdOpositor HAVING COUNT(IdSolicitud) > 1
   - **Clave:** Para filtrar por el resultado de una función de agregado se usa HAVING después de GROUP BY. WHERE filtra filas antes de agrupar y no puede usar COUNT.
9. Dentro de las tecnologías para el desarrollo web utilizadas en su unidad, se contempla utilizar javascript. ¿Qué valor devuelve la siguiente función javascript?
Function prueba() {
var i = 1;
var j = 0;
while (i < 7) {
j += i;
i += 2; }
return j; }
   - **Respuesta correcta:** 9
   - **Clave:** El bucle suma i = 1, 3 y 5: j = 1 + 3 + 5 = 9. Cuando i llega a 7, la condición i < 7 es falsa y se devuelve j.
10. Su equipo está estudiando la información existente dispersa en distintas fuentes de datos con el fin de consolidarla. En una base de datos antigua, hay una tabla que contiene el siguiente registro:
NIF: 12345678Z
Nombre: Emilia
PrimerApellido: Pardo
SegundoApellido: Bazán
Direccion: Atocha 106
Telefonos: 916666666;917777777
¿En qué forma normal está la tabla?
   - **Respuesta correcta:** No está en ninguna forma normal.
   - **Clave:** El campo Telefonos contiene varios valores (es multivaluado), lo que incumple la 1FN, que exige valores atómicos. Por tanto, la tabla no está en ninguna forma normal.
11. En una reunión departamental se está hablando de Servicios Web, y le preguntan cuál de los siguientes estándares no se usa en Servicios Web. ¿Qué debería responder?
   - **Respuesta correcta:** HEVC
   - **Clave:** HEVC (H.265) es un códec de vídeo. SOAP, WSDL y UDDI son los estándares clásicos de los servicios web.
12. El sistema de información deberá ser accesible a través de dispositivos móviles. ¿Cómo se denomina el tipo de diseño que permite la adaptación del contenido a los distintos dispositivos?
   - **Respuesta correcta:** Diseño responsivo (Responsive Design).
   - **Clave:** El diseño responsivo (responsive design) adapta la maquetación a cada tamaño de pantalla con media queries, rejillas flexibles e imágenes fluidas.
13. Dentro del código de la página web a la que acceden los opositores, se encuentra el siguiente código HTML:
<html><body><h1 id="titulo">Primer ejercicio TAI</h1></body></html>
¿Cuál es el código javascript para obtener la cadena "Primer ejercicio TAI"?
   - **Respuesta correcta:** var titulo = document.getElementById("titulo").firstChild.nodeValue;
   - **Clave:** getElementById('titulo') devuelve el <h1>, su firstChild es el nodo de texto y nodeValue, el texto. También valdría textContent. InnerHTML e InnerText con mayúscula no existen, porque JavaScript distingue mayúsculas de minúsculas.
14. El equipo de proyecto está estudiando varios framework para valorar su utilización. ¿Cuál es el propósito principal del framework de javascript Jest?
   - **Respuesta correcta:** Testeado de código.
   - **Clave:** Jest es un framework de pruebas de JavaScript, creado por Meta, para pruebas unitarias, mocks y cobertura.
15. Para el desarrollo de sus funciones, tiene que usar un gestor de paquetes de código desarrollado por Microsoft para .NET. ¿Cuál utilizaría?
   - **Respuesta correcta:** NuGet
   - **Clave:** NuGet es el gestor de paquetes de .NET. pip es el de Python, Maven el de Java y npm el de Node.js.

## [IV] TAI PI 2019 · Supuesto II (Sistemas) · PI

**Enunciado / Contexto:** Debido a la pandemia ocasionada por el SARS-CoV-2, más conocido como Coronavirus, las Administraciones Publicas se han visto obligadas a impulsar el teletrabajo y a cambiar su estrategia en el ámbito de las TIC. En este sentido ha sido asignado en la integración de dos organismos en su departamento, los cuales no tienen capacidad para asumir las nuevas demandas de servicios y conexiones. Uno de los centros es la Demarcación de Carreteras de Madrid (DCM) y el otro es la Confederación Hidrográfica del Tajo (CHT). La DCM tiene máquinas físicas RedHat Enterprise Linux (RHEL). Su estructura consiste en tres áreas y en cada una de ellas trabajan 20 personas. La CHT tiene máquinas físicas Solaris. Su estructura consiste en 5 áreas y en cada una de ellas trabajan 50 personas. Ambos organismos tienen bastantes máquinas Windows 10, además de equipamiento específico, para el desarrollo de sus actividades, que tendrá que ser trasladado a su CPD. Es crucial la salvaguarda de los datos, la pérdida o inconsistencia de los mismos durante el proceso es algo inasumible. Salvo que el enunciado de la propia pregunta diga lo contrario, debe suponer que dispone de los permisos adecuados, tanto a nivel de sistema operativo como de conexión de red.

1. El equipo de comunicaciones le asigna la red 10.0.4.0 con la máscara 255.255.255.128 para el direccionamiento de la DCM. ¿Cuantos bits tiene la máscara de red?
   - **Respuesta correcta:** 25
   - **Clave:** 255.255.255.128 tiene 25 bits a 1 (24 + 1, porque 128 = 10000000). Es una /25, con 126 direcciones para equipos.
2. También le preguntan a qué Clase pertenece la red asignada (10.0.4.0).
   - **Respuesta correcta:** Clase A.
   - **Clave:** La clase de una dirección depende de su primer octeto: de 1 a 126, clase A (10 lo es, y además 10.0.0.0/8 es un rango privado); de 128 a 191, clase B; de 192 a 223, clase C; de 224 a 239, clase D (multicast).
3. Para la CHT los compañeros de redes le asignan el direccionamiento 10.0.0.0/21. ¿Cuál es el número máximo de hosts disponible?
   - **Respuesta correcta:** 2046
   - **Clave:** Una /21 deja 32 − 21 = 11 bits para equipos: 2¹¹ − 2 = 2046 direcciones utilizables.
4. La DCM no es capaz de especificarle la versión de RHEL que tienen sus máquinas, por lo que debe decirles el comando a ejecutar. ¿Cuál de los siguientes sería?
   - **Respuesta correcta:** cat /etc/redhat-release
   - **Clave:** El fichero /etc/redhat-release contiene la versión de RHEL. También se puede consultar /etc/os-release o usar hostnamectl.
5. Una pieza crucial en cualquier sistema informático son las BBDD. Le han informado que tanto la DCM como la CHT utilizan Oracle, pero no le han dicho la versión. ¿Qué consulta podría hacer en la base de datos para conocer esta información?
   - **Respuesta correcta:** SELECT * FROM V$VERSION
   - **Clave:** La vista V$VERSION de Oracle muestra la versión de la base de datos y de sus componentes.
6. Relacionado con los sistemas de backup, le preguntan por una técnica que mejore la eficiencia del almacenamiento y reduzca su coste medio. ¿Cuál propondría?
   - **Respuesta correcta:** Deduplicación
   - **Clave:** La deduplicación guarda una sola vez los bloques repetidos y los referencia, lo que reduce el espacio y el coste de las copias. RTO y RPO son objetivos de recuperación y el vaulting es enviar soportes a una custodia externa.
7. Desde su unidad también se está valorando el uso de RAID 10, ¿cuántos discos duros son necesarios para crearlo?
   - **Respuesta correcta:** Al menos 4 discos duros.
   - **Clave:** RAID 10 (1+0) es una banda de espejos y necesita al menos 4 discos, siempre en número par.
8. Se está hablando sobre el uso de máquinas virtuales, y le piden indicar cuál de los siguientes NO es un software de virtualización.
   - **Respuesta correcta:** LVM
   - **Clave:** LVM (Logical Volume Manager) gestiona volúmenes lógicos de disco en Linux; no virtualiza máquinas. VMware, VirtualBox y Hyper-V son hipervisores.
9. En su unidad se ha decidido utilizar Docker. ¿Cuál de los siguientes comandos deberá utilizar para mostrar la información que tiene todo el sistema sobre la instalación de Docker (nº de contenedores, las imágenes…)?
   - **Respuesta correcta:** docker info
   - **Clave:** docker info muestra información global de la instalación: número de contenedores e imágenes, controlador de almacenamiento, versión, etc. docker inspect da el detalle de un objeto concreto.
10. En una reunión se habla del Directorio Activo. Defina en qué consiste este concepto.
   - **Respuesta correcta:** Es un almacén de datos estructurado que permite almacenar información sobre los objetos o recursos de una red para facilitar su localización y administración.
   - **Clave:** Active Directory es el servicio de directorio de Microsoft: un almacén jerárquico de objetos de la red (usuarios, equipos, grupos, impresoras) que facilita su localización y su administración centralizada, por ejemplo con GPO.
11. Le preguntan sobre las cuentas de usuario que pertenecen al grupo Administradores locales de una máquina, ¿qué comando de Windows debería utilizar?
   - **Respuesta correcta:** net localgroup administradores
   - **Clave:** net localgroup <grupo> muestra los miembros de un grupo local; en Windows en español, net localgroup Administradores.
12. Debido al elevado volumen de peticiones e incidencias que se esperan durante la integración, se está valorando implantar un sistema de gestión específico.El único requerimiento que tienen es que sea Open Source. ¿Cuál propondría?
   - **Respuesta correcta:** osTicket
   - **Clave:** osTicket es un sistema de tickets de código abierto. Remedy (BMC) es comercial y Nagios es una herramienta de monitorización, no de gestión de incidencias.
13. Con el objetivo de recabar información sobre los equipos Windows, disponen de un software de inventariado que necesita acceso por el puerto 4433 (TCP) en los equipos destino. ¿Qué comando utilizaría en estos últimos para añadir la regla al firewall?
   - **Respuesta correcta:** netsh advfirewall firewall add rule name= "Inventariado" dir=in action=allow protocol=TCP localport=4433
   - **Clave:** La sintaxis es netsh advfirewall firewall add rule name="…" dir=in action=allow protocol=TCP localport=4433.
14. Durante el proceso de traslado, uno de los equipos Windows más importantes de la DCM da problemas de corrupción de datos y han decidido restaurar la copia de seguridad. Le indican que el dispositivo está cifrado. ¿Qué necesita que le proporcionen para poder restaurar la copia?
   - **Respuesta correcta:** La clave de BitLocker.
   - **Clave:** Si el disco está cifrado con BitLocker, para acceder a los datos o restaurarlos hace falta la clave de recuperación de BitLocker (48 dígitos).
15. Muchas de las comunicaciones se van a realizar mediante conexiones ssh y tiene que solicitar las reglas de firewall al equipo de comunicaciones. ¿Cuál es el puerto que debe solicitar?
   - **Respuesta correcta:** 22
   - **Clave:** SSH usa por defecto el puerto TCP 22. El 21 es FTP (control) y el 69, TFTP.

## [III] TAI PI 2018 · Supuesto I (Desarrollo) · PI

**Enunciado / Contexto:** Con la finalidad de informar a los ciudadanos acerca de la zona de estacionamiento regulado en todos los municipios de España, se propone la creación de un registro, donde los ayuntamientos deberán publicar su normativa al respecto reflejando para cada tramo de calle cual es la tipología de zona que le corresponde (verde/azul/..).

Por otro lado también se deberá tener en cuenta las franjas horarias y la tarifa asociada a cada zona.

A efectos de este supuesto se consideran las siguientes premisas:
• Todos los días, incluyendo los festivos, el estacionamiento es regulado.
• Cada tramo de calle está definido por la numeración que la delimita.
• El SGBD utilizado será SQL Server.
• El lenguaje de programación empleado en el desarrollo del sistema de información será orientado a objetos (JAVA).

A continuación, se presenta un modelo Entidad Relación extendido inacabado, en lo sucesivo E/R, que representa parte del dominio de la información (ver figura).

1. Indique el tipo de correspondencia necesaria para representar en el diagrama E/R la relación que falta entre los tipos de zona y los tramos de las calles.
   - **Respuesta correcta:** A través de una relación 1:N entre TipoZona y TramoCalle.
   - **Clave:** Cada tramo de calle tiene un único tipo de zona y un tipo de zona (verde, azul…) se aplica a muchos tramos, así que la relación TipoZona–TramoCalle es 1:N.
2. Si para un municipio, tenemos la zona Azul, definida por las franjas horarias de 9:00 a 15:00 y de 17:00 a 20:00, ¿qué tipo de correspondencia se debería emplear en la relación?
   - **Respuesta correcta:** Sería una relación 1:N entre TipoZona y FranjaHoraria.
   - **Clave:** Una zona tiene varias franjas horarias (9-15 y 17-20) y cada franja pertenece a una zona, así que la relación TipoZona–FranjaHoraria es 1:N.
3. ¿Cuál de las siguientes tablas se obtiene de transformar la entidad Calle del modelo E/R al modelo físico, teniendo en cuenta las asociaciones que tiene? (PK es Primary Key y FK es Foreign Key)
   - **Respuesta correcta:** calle(idCalle (PK), idMunicipio (FK), nombre)
   - **Clave:** En una relación 1:N, la clave del lado «1» pasa como clave ajena a la tabla del lado «N». La calle pertenece a un municipio (lleva idMunicipio como FK) y es el tramo el que lleva idCalle, no al revés.
4. Se ha podido cometer un error en el traspaso del diagrama E/R al modelo físico en relación a la cardinalidad de las entidades de las calles y sus tramos. Para ello se quiere realizar una comprobación básica entre ambas tablas. ¿Qué resultado obtendremos de la siguiente sentencia ejecutada en SQL Server?
SELECT Calle.nombre, count(TramoCalle.idTramoCalle)
FROM TramoCalle RIGHT JOIN Calle ON Calle.idCalle = TramoCalle.idCalle
GROUP BY Calle.idCalle, Calle.nombre
   - **Respuesta correcta:** Una fila por cada calle, tenga o no tenga tramos asignados. Y se mostrará el nombre de la calle y el número de tramos de dicho calle.
   - **Clave:** RIGHT JOIN conserva todas las filas de Calle, aunque no tengan tramos, y COUNT(TramoCalle.idTramoCalle) no cuenta los nulos. Sale una fila por calle con su número de tramos, que es 0 si no tiene ninguno.
5. En el SGBD tiene que crear un procedimiento almacenado "calcularTarifa" cuyos parámetros de entrada sean tipo de zona (idZona) y el número de minutos (Minutos), ambos tipo entero. ¿Cuál de las siguientes declaraciones de cabecera sería correcta?
   - **Respuesta correcta:** CREATE PROCEDURE calcularTarifa @idZona int, @Minutos int
   - **Clave:** En T-SQL los parámetros llevan @ y su tipo: CREATE PROCEDURE calcularTarifa @idZona int, @Minutos int AS …. Los paréntesis son opcionales y la palabra PROCED no existe (la abreviatura válida es PROC).
6. Le piden que ejecute el anterior procedimiento que ha creado. ¿Cuál de las siguientes sentencias es INCORRECTA?
   - **Respuesta correcta:** EXECUTE calcularTarifa @Minutos = 50, 1;
   - **Clave:** En T-SQL los parámetros se pueden pasar por posición o por nombre, en cualquier orden, pero después de un parámetro con nombre ya no se puede pasar uno por posición. Por eso la d) es incorrecta.
7. Teniendo en cuenta que el SGBD es SQL Server sobre JAVA, debe realizar una conexión JDBC. ¿Cuál sería la URL correcta para establecer la conexión con la base de datos si el servidor se encuentra en la IP 10.10.1.124 y el puerto 3306?
   - **Respuesta correcta:** jdbc:sqlserver://10.10.1.124:3306;user=MyUserName;password=*****;
   - **Clave:** La URL de JDBC de SQL Server tiene la forma jdbc:sqlserver://host:puerto;propiedad=valor;…. El puerto por defecto de SQL Server es el 1433; el 3306 del enunciado suele ser el de MySQL.
8. Le han pedido que elabore los esquemas de mensajes de respuesta de un servicio web. ¿Qué deben contener las etiquetas Z1 y Z2 en el siguiente párrafo del esquema para que los elementos Nombre de Calle (nc) y Número de Calle (numc) aparezcan en el XML en el mismo orden en el que han sido declarados?
<xs:complexType>
<Z1>
  <xsd:element name="nc" type="nc">
    <xsd:annotation>
      <xsd:documentation>Nombre de Calle</xsd:documentation>
    </xsd:annotation>
  </xsd:element>
  <xsd:element name="numc" type="numc">
    <xsd:annotation>
      <xsd:documentation>Numero de Calle</xsd:documentation>
  </xsd:annotation>
  </xsd:element>
<Z2>
</xs:complexType>
   - **Respuesta correcta:** Z1= xsd:sequence ; Z2=/xsd:sequence
   - **Clave:** xsd:sequence obliga a que los elementos hijos aparezcan en el orden en que se declaran. xsd:all permite cualquier orden y xsd:choice, solo uno de ellos.
9. Se quieren realizar modificaciones en el sistema para posibilitar la aplicación de bonificaciones a los vehículos menos contaminantes. Para ello se debe ampliar la funcionalidad, incorporando la matrícula como nuevo parámetro a un método ya existente. ¿Cómo añadiriamos este parámetro?
   - **Respuesta correcta:** Sobrecargando el método incorporando un parámetro más con la matrícula del vehículo.
   - **Clave:** Añadir un método con el mismo nombre y un parámetro más (la matrícula) es sobrecarga: conviven las dos firmas. La sobrescritura (override) redefine un método heredado con la misma firma.
10. La herramienta empleada para realizar el control de versiones del proyecto será Apache Subversion. Si vamos a realizar un evolutivo con nuevas funcionalidades, sin haber finalizado el desarrollo del sistema actual, ¿qué elemento SVN utilizariamos para aislar el nuevo evolutivo del desarrollo principal?
   - **Respuesta correcta:** Se crearía una rama "Branch" paralela al "Trunk" que posteriormente sería mezclada.
   - **Clave:** En Subversion, para aislar un desarrollo nuevo se crea una rama (branch, en /branches) copiando el trunk, y al terminar se fusiona (merge) con el trunk. Las etiquetas (tags) marcan versiones.
11. Nuestra aplicación deberá interactuar con otros sistemas de información, para ello hará uso de servicios web bajo el estándar Web Services Security. ¿Cuál de los siguientes mecanismos del estándar WS-Security podríamos utilizar para garantizar la identidad del actor?
   - **Respuesta correcta:** BinarySecurityToken, que describe cómo codificar certificados X.509 y tickets de Kerberos así como la inclusión de claves cifradas opacas.
   - **Clave:** WS-Security define el BinarySecurityToken para incluir credenciales binarias (certificados X.509, tickets Kerberos) que acreditan la identidad del actor. Para usuario y contraseña existe el UsernameToken; «CriptToken» no existe.
12. Para garantizar la persistencia, deberá utilizar alguna implementación de la especificación de JPA. ¿Cuál de los siguientes frameworks nos ofrecen una implementación de dicha especificación?
   - **Respuesta correcta:** EclipseLink.
   - **Clave:** EclipseLink es la implementación de referencia de JPA (antes TopLink); Hibernate y OpenJPA son otras implementaciones. DataSource es una interfaz de JDBC.
13. Nuestro sistema de información estará formado por diversas capas, independizando la capa de presentación, de la lógica de negocio y de acceso a datos. ¿Qué elemento emplearemos para transferir los datos de una capa a otra?
   - **Respuesta correcta:** DTO (Data Transfer Object).
   - **Clave:** Un DTO (Data Transfer Object) es un objeto simple que transporta datos entre capas o sistemas. El DAO encapsula el acceso a la base de datos.
14. Atendiendo al enunciado propuesto, en el diagrama de casos de uso del sistema, ¿cuáles serían los actores?
   - **Respuesta correcta:** Ayuntamiento, ciudadano y administrador del sistema.
   - **Clave:** Los actores son roles externos que interactúan con el sistema: el ayuntamiento (publica su normativa), el ciudadano (consulta) y el administrador del sistema. Una base de datos o una librería interna no son actores.

## [IV] TAI PI 2018 · Supuesto II (Sistemas) · PI

**Enunciado / Contexto:** Trabaja en la unidad de informática de una empresa pública que presta servicios para la administración electrónica y para ello cuenta con dos CPDs, uno principal dentro de las instalaciones de la empresa y otro de respaldo situado en un Ministerio cercano.

El edificio en el que se encuentra la empresa se ha quedado pequeño debido al crecimiento de la misma y se le ha comunicado que se va a proceder al traslado del personal y del CPD a otro edificio situado a una calle de distancia.

Aprovechando el traslado se quieren modernizar las infraestructuras y ampliar la capacidad de algunos de los sistemas.

Como personal informático se le nombra parte del comité de traslado para la resolución de las cuestiones técnicas.

1. En el nuevo CPD tenemos un servidor con Linux llamado "servidor_del_traslado" y se ha decidido crear un usuario específico que se llamará "traslado" con contraseña "zzzz", que pertenezca al grupo ya existente "migracion" y cuyo directorio principal (HOME_DIR) sea /traslado/respaldo ¿Cómo lo haría?
   - **Respuesta correcta:** useradd -d /traslado/respaldo -g migracion -p zzzz traslado
   - **Clave:** useradd -d define el directorio personal y -g el grupo principal (que ya debe existir), y el nombre del usuario va al final. Ojo: -p espera la contraseña ya cifrada (hash), así que en la práctica se usa passwd o chpasswd.
2. Para ver que todo es correcto, compruebe remotamente el uid y el gid del usuario "traslado" en el "servidor_del_traslado", que se ha creado anteriormente.
   - **Respuesta correcta:** ssh servidor_del_traslado -l traslado id
   - **Clave:** ssh host -l usuario comando ejecuta el comando en el equipo remoto con ese usuario (equivale a ssh usuario@host comando). id muestra el uid, el gid y los grupos.
3. Le piden que en el servidor Linux añada una ruta que permita ir al destino 10.254.252.4 a través del gateway 10.253.1.254 que está conectado a un firewall. ¿Cómo lo haría?
   - **Respuesta correcta:** route add -net 10.254.252.4 netmask 255.255.255.0 gw 10.253.1.254
   - **Clave:** La sintaxis clásica es route add -net destino netmask máscara gw puerta_de_enlace. En sistemas modernos el equivalente es ip route add 10.254.252.0/24 via 10.253.1.254. Ojo: esta orden, tal como la dio por buena el tribunal, hoy da error («netmask doesn't match route address»), porque con -net el destino debe ser la dirección de la red (10.254.252.0). Para un solo equipo sería -host 10.254.252.4.
4. ¿Cómo podría listar las rutas existentes y así cerciorarse de que la ruta anterior está bien añadida?
   - **Respuesta correcta:** ip route list
   - **Clave:** ip route list (o ip route show, o simplemente ip route) muestra la tabla de rutas; en la herramienta antigua, route -n.
5. Se va a dar un nuevo direccionamiento temporal para la migración. Se trata de la red 10.1.248.0 / 21. ¿Cuál es la dirección de broadcast?
   - **Respuesta correcta:** 10.1.255.255
   - **Clave:** Una /21 son bloques de 8 en el tercer octeto: 10.1.248.0/21 abarca de 10.1.248.0 a 10.1.255.255, así que el broadcast es 10.1.255.255.
6. Parece que hay problemas a nivel 2 debido a unas MAC antiguas. ¿Qué parámetro del comando ARP hay que usar para mostrar la tabla ARP?
   - **Respuesta correcta:** arp -a
   - **Clave:** arp -a muestra la caché ARP (IP ↔ MAC). Con -d se borra una entrada y en Linux moderno se usa ip neigh.
7. Se va a instalar el protocolo SMTP en un servidor y debe indicar qué puerto por defecto debería abrirse en el firewall.
   - **Respuesta correcta:** 25
   - **Clave:** SMTP usa por defecto el puerto TCP 25 entre servidores. El 53 es DNS, el 110 POP3 y el 138, NetBIOS Datagram.
8. En el nuevo CPD se está valorando la instalación de un Cloud Computing de software libre. ¿Cuál podría utilizarse?
   - **Respuesta correcta:** Openstack
   - **Clave:** OpenStack es una plataforma libre (licencia Apache) para montar una nube IaaS propia. Azure, AWS y Salesforce son servicios comerciales.
9. Le han solicitado información sobre virtualización, ¿a qué se refieren las siglas VDI?
   - **Respuesta correcta:** Virtual Desktop Infrastructure.
   - **Clave:** VDI significa Virtual Desktop Infrastructure: los escritorios se ejecutan como máquinas virtuales en el CPD y el usuario accede a ellos de forma remota.
10. Para evitar problemas debido a las latencias, se ha decidido aumentar en el Apache a 500 el número de segundos antes de que la sesión SSL expire en la Cache de Sesión. ¿Qué variable habría que modificar?
   - **Respuesta correcta:** SSLSessionCacheTimeout
   - **Clave:** En mod_ssl de Apache, SSLSessionCacheTimeout fija cuántos segundos permanece una sesión SSL/TLS en la caché de sesiones (300 por defecto).
11. Le informan de que se está obteniendo un código 405 al intentar conectarse a ciertos servicios migrados. ¿Qué significa ese código de estado de respuesta http?
   - **Respuesta correcta:** El método solicitado es conocido por el servidor pero ha sido deshabilitado y no puede ser utilizado.
   - **Clave:** 405 Method Not Allowed: el servidor conoce el método (por ejemplo, PUT) pero no lo permite en ese recurso. La a) es el 400, la b) el 403 y la d), el 412.
12. Le han enviado una alerta de seguridad sobre un posible ataque de Fraggle. ¿En qué consiste?
   - **Respuesta correcta:** El atacante envía una gran cantidad de tráfico de solicitudes "echo UDP" a una dirección IP de Difusión.
   - **Clave:** Fraggle es una variante del ataque Smurf que usa UDP: envía peticiones echo UDP (puerto 7) a una dirección de difusión con la IP de la víctima falsificada, y las respuestas la saturan.
13. Antes de comenzar a apagar servidores se quiere hacer, a modo de backup local, un tar.gz de las configuraciones de los servidores ubicadas en la carpeta /backup/tomcat ¿Cómo lo haría?
   - **Respuesta correcta:** tar -czvf configuraciones.tar.gz /backup/tomcat/
   - **Clave:** tar -czvf crea (c) un fichero (f) comprimido con gzip (z) y muestra lo que procesa (v). Primero se indica el fichero de salida y después lo que se quiere archivar.
14. Le indican que no se llega al servidor por el puerto 777 y las comunicaciones ya están comprobadas. ¿Cómo podría saber si el servidor está escuchando por el puerto 777?
   - **Respuesta correcta:** lsof -i :777
   - **Clave:** lsof -i :777 lista los procesos que tienen abierto el puerto 777; también sirven ss -ltnp o netstat -ltnp.
15. La seguridad es clave y por ello le han dicho que hay que securizar las redes filtrando las conexiones por IP y puerto. ¿Qué hardware necesita?
   - **Respuesta correcta:** Cortafuegos de capa de red.
   - **Clave:** Un cortafuegos de capa de red (filtrado de paquetes) permite o bloquea conexiones según la IP y el puerto de origen y destino. Un IDS detecta intrusiones y un honeypot es un señuelo.
