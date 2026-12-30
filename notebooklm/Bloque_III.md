# TAI 2027 · Bloque III: Desarrollo de Sistemas (Temas 1 a 9)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema III.1: Modelización de datos: entidades, atributos y relaciones. Diseño lógico y físico de bases de datos. Modelo relacional y normalización

Base teórica y práctica de todo el diseño de bases de datos en la oposición TAI (muy preguntado en la 1.ª parte y pieza de arranque de los supuestos de Desarrollo, donde se analizan diagramas E/R y se transforman a tablas). Cubre las fases de diseño (conceptual, lógico y físico, arquitectura ANSI/SPARC), el Modelo Entidad/Relación y el Modelo E/R Extendido de Métrica v3 (entidades fuertes/débiles, atributos derivados/multivaluados, relaciones, grado, cardinalidad, tipo de correspondencia y jerarquías con solapamiento/exclusividad), los Diagramas de Flujo de Datos (DFD) de Métrica v3, el modelo relacional y las 12 reglas de Codd, el paso del E/R al modelo relacional, la normalización completa (1FN, 2FN, 3FN, BCNF, 4FN y 5FN) y la optimización y desnormalización en diseño físico.

### Ideas clave para el examen
- Fases de diseño de BD: Conceptual (independiente del SGBD, modelo E/R) → Lógico (modelo relacional normalizado) → Físico (dependiente del SGBD: tipos, índices, particionado, desnormalización).
- En una relación/tabla del modelo relacional: GRADO = número de columnas/atributos; CARDINALIDAD = número de filas/tuplas; DOMINIO = conjunto de valores válidos que puede tomar un atributo.
- En Métrica v3 (E/R Extendido): las relaciones se definen por nombre, cardinalidad y tipo de correspondencia (1:1, 1:N, N:M). Tipo de correspondencia = número máximo de ocurrencias de una entidad asociadas a una de otra.
- Jerarquías en Métrica v3: triángulo invertido entre el supertipo y los subtipos. La letra «d» indica subtipos disjuntos (exclusivos); un círculo o la letra «O», subtipos solapados (una ocurrencia puede pertenecer a varios); la «U», una categoría (unión de supertipos). Totalidad = doble línea.
- Transformación E/R → Relacional: relación 1:N propaga la PK del lado 1 como FK al lado N; relación N:M crea SIEMPRE una tabla intermedia con las PK de ambas entidades.
- Reglas de integridad relacional: Integridad de Entidad (ningún atributo de la clave primaria puede ser NULL) e Integridad Referencial (todo valor no nulo de una clave ajena debe existir como clave primaria en la tabla referenciada).
- Formas normales: 1FN (atributos atómicos, sin grupos repetitivos) · 2FN (elimina dependencias PARCIALES de clave compuesta) · 3FN (elimina dependencias TRANSITIVAS entre no-claves) · BCNF (todo determinante es clave candidata) · 4FN (dependencias multivaluadas) · 5FN (dependencias de reunión/join).
- Desnormalización (diseño físico, Métrica v3): introduce redundancia controlada para mejorar el rendimiento de lectura (reducir JOINs costosos), asumiendo mayor coste de mantenimiento en escrituras.

### Normativa y referencias oficiales
- Portal de Administración Electrónica (PAe) · Métrica v3 (Modelo E/R Extendido y Normalización) (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html)
- E. F. Codd (1970): «A Relational Model of Data for Large Shared Data Banks», Communications of the ACM (https://doi.org/10.1145/362384.362685)
- ISO/IEC 9075 (SQL), modelo relacional en el estándar (https://www.iso.org/standard/76583.html)

### 1. Fases del diseño de bases de datos y arquitectura ANSI/SPARC
El diseño profesional de una base de datos separa progresivamente el «qué» (negocio) del «cómo» (almacenamiento físico), siguiendo la arquitectura de tres niveles ANSI/SPARC: nivel externo (vistas de usuario), nivel conceptual (esquema lógico global independiente del SGBD) y nivel interno o físico (ficheros, bloques, índices en disco). Esta separación garantiza independencia lógica (cambiar el esquema conceptual sin romper las vistas) e independencia física (cambiar índices o discos sin tocar las aplicaciones).

| Fase de diseño | Modelo utilizado | Dependencia del SGBD | Resultado principal |
| --- | --- | --- | --- |
| Diseño conceptual (ASI en Métrica v3) | Modelo Entidad/Relación Extendido (E/R) | Totalmente independiente | Diagrama E/R con entidades, atributos, relaciones, restricciones y jerarquías |
| Diseño lógico (ASI en Métrica v3: modelo lógico de datos normalizado) | Modelo Relacional + Normalización | Independiente del fabricante concreto (sí del paradigma relacional) | Esquema de tablas normalizadas (3FN/BCNF), claves PK/FK y reglas de integridad |
| Diseño físico (DSI en Métrica v3) | DDL específico (Oracle, PostgreSQL, SQL Server...) | Totalmente dependiente del SGBD | Tipos de datos físicos, índices, particiones, tablespaces y desnormalización controlada |

### 2. Modelo Entidad/Relación (Chen) y E/R Extendido de Métrica v3
En Métrica v3, una entidad es «aquel objeto, real o abstracto, acerca del cual se desea almacenar información en la base de datos». Las entidades fuertes tienen existencia propia y clave primaria propia; las entidades débiles dependen existencialmente de una fuerte (dependencia en existencia y, a menudo, en identificación, representadas con rectángulo doble).

| Elemento E/R | Notación clásica / Métrica v3 | Significado exacto |
| --- | --- | --- |
| Entidad fuerte / débil | Rectángulo / Rectángulo doble | Objeto del dominio con identificador propio (fuerte) o dependiente (débil) |
| Atributo simple / compuesto | Elipse / Elipse con sub-elipses | Propiedad atómica vs. divisible (ej. Dirección → calle, CP, ciudad) |
| Atributo identificador (clave) | Elipse subrayada o círculo relleno | Identifica unívocamente cada ocurrencia de la entidad |
| Atributo multivaluado | Elipse doble | Puede tomar varios valores para una misma ocurrencia (ej. teléfonos) |
| Atributo derivado | Elipse con línea DISCONTINUA | Se calcula a partir de otros atributos (ej. edad a partir de fecha de nacimiento) |
| Relación (interrelación) | Rombo | Asociación entre entidades; en Métrica v3 se define por nombre, cardinalidad y tipo de correspondencia |

- Grado de una relación: número de entidades que participan (unaria/reflexiva = 1, binaria = 2, ternaria = 3).
- Tipo de correspondencia (Métrica v3): número máximo de ocurrencias de cada entidad que pueden intervenir en la relación (1:1, 1:N, N:M).
- Cardinalidad (Métrica v3): par (mínimo, máximo) de ocurrencias de una entidad que participan en la relación — por ejemplo (0,1), (1,1), (0,N), (1,N). Mínimo 0 = participación opcional; mínimo 1 = obligatoria.
- Otras notaciones. Pata de gallo (crow's foot, de Martin): la línea termina en tres trazos para «muchos», en una barra para «uno» y en un círculo para «cero». Se leen los dos símbolos juntos: círculo y tres trazos es (0,N); barra y tres trazos, (1,N); círculo y barra, (0,1). IDEF1X distingue relaciones identificativas (línea continua) y no identificativas (discontinua).

### 3. Jerarquías (generalización/especialización) en Métrica v3
El Modelo E/R Extendido añade relaciones jerárquicas «es-un» entre un supertipo (entidad genérica, ej. AccionFormativa o Empleado) y sus subtipos (entidades especializadas que heredan los atributos y relaciones del supertipo y añaden atributos propios).

| Propiedad de la jerarquía | Opciones | Notación Métrica v3 |
| --- | --- | --- |
| Solapamiento vs. Exclusividad | Exclusiva (disjunta: cada ocurrencia pertenece como máximo a un subtipo) vs. Con solapamiento (una ocurrencia puede pertenecer a varios subtipos simultáneamente) | En Métrica v3: letra «d», subtipos disjuntos; círculo o letra «O», subtipos solapados (preguntado en PI 2018); letra «U», categoría |
| Totalidad vs. Parcialidad | Total (toda ocurrencia del supertipo pertenece al menos a un subtipo) vs. Parcial (puede no pertenecer a ninguno) | Doble línea en la jerarquía total |

- Transformación de jerarquías al modelo relacional (3 estrategias): 1) Una sola tabla para el supertipo que absorbe todos los atributos de los subtipos + columna discriminadora de tipo (nulos en columnas no aplicables; muy usada en supuestos TAI como AccionFormativa); 2) Una tabla por cada subtipo replicando los atributos del supertipo (solo si es total y exclusiva); 3) Una tabla para el supertipo y una tabla por cada subtipo enlazadas por la misma PK/FK (la más fiel y normalizada).
- Generalización: de varios subtipos se abstrae un supertipo (profesor y estudiante → persona). Especialización: el camino inverso, un supertipo se descompone en subtipos que heredan sus atributos y relaciones y añaden los suyos.
- Categoría: un único subtipo con varios supertipos, por unión (persona y compañía → propietario). Letra «U».
- AGREGACIÓN (preguntado): construye un nuevo tipo de entidad como composición de otros y de su relación, para manejarlo en un nivel de abstracción mayor. Ejemplo de Métrica v3: empresa, entrevista y solicitante se agrupan para relacionarlos con la oferta de empleo. Lo contrario es la desagregación.
- ASOCIACIÓN (preguntado): relaciona dos tipos de entidad que normalmente son de dominios INDEPENDIENTES, pero que coyunturalmente se asocian.
- Relación exclusiva: si una entidad participa en una relación, no puede participar en la otra. Se dibuja con un ARCO sobre las líneas.
- Dependencia en EXISTENCIA: la débil no puede existir sin la fuerte. En IDENTIFICACIÓN: además, necesita el identificador de la fuerte para identificarse.

### 4. Diagramas de Flujo de Datos (DFD) en Métrica v3
Un DFD muestra qué funciones realiza el sistema y qué datos se mueven entre ellas y su entorno. El tribunal pregunta a menudo por sus reglas en Métrica v3.

| Elemento DFD | Qué representa | Reglas de consistencia (preguntadas en INAP) |
| --- | --- | --- |
| Entidad externa | Ente ajeno al sistema que proporciona o recibe información | NUNCA se descompone al explotar niveles del DFD ni se conecta directamente con un almacén. Las relaciones entre entidades externas quedan fuera del modelo. SÍ puede aparecer repetida para mejorar la claridad (se marca con una línea inclinada) |
| Proceso | Funcionalidad que transforma flujos de entrada en flujos de salida | Genera sus salidas a partir de sus entradas: sin flujo de entrada es una inconsistencia. NUNCA es origen ni final de los datos y siempre hace de intermediario entre una entidad externa y un almacén. Es lo único que se descompone en niveles |
| Almacén de datos | Información en reposo (fichero, base de datos, archivador) | NO crea, transforma ni destruye datos. SÍ puede aparecer repetido en el mismo diagrama para evitar cruces de líneas (decir que no puede repetirse es FALSO). Aparece por primera vez en el nivel en que lo usan dos o más procesos |
| Flujo de datos | Movimiento de datos entre elementos | Siempre conecta al menos un proceso (nunca almacén↔almacén ni entidad externa↔almacén). Entre dos procesos solo es válido si la comunicación es síncrona: el destino empieza cuando el origen termina. Con un almacén puede ser de consulta, de actualización o de diálogo (las dos a la vez) |
| Proceso de control | Coordina y sincroniza las actividades de otros procesos (preguntado en 2019) | No transforma datos. Se dibuja como un proceso, con trazo discontinuo |
| Flujo de control | Eventos o señales entre un proceso de control y otro proceso | No lleva datos con valor. El que sale del proceso de control activa al otro proceso; el que entra informa de su estado. Flecha discontinua |

- Símbolos en Métrica v3: entidad externa, elipse; proceso, rectángulo con tres casillas (identificador, nombre y localización); almacén, dos líneas paralelas cerradas por un extremo; flujo, flecha con nombre.
- Descomposición de arriba abajo (top-down): el Nivel 0 o Diagrama de Contexto es el más alto y delimita la frontera del sistema (un único proceso con sus entidades externas); el nivel 1 se llama Diagrama 0 y muestra los subsistemas o procesos principales; los siguientes explotan cada proceso hasta llegar a los PROCESOS PRIMITIVOS, que ya no se descomponen y se marcan con un asterisco.
- Numeración: los procesos del Diagrama 0 son 1, 2, 3…; los hijos del 1 son 1.1, 1.2… El número identifica, NO indica el orden de ejecución.
- Consistencia al explotar un proceso (balanceo): no falta ningún flujo de entrada o salida del proceso superior; no aparece ninguno nuevo que no estuviera asociado a él; todos los elementos están conectados, directa o indirectamente, con los flujos del proceso origen; y los almacenes se conectan igual que en el nivel anterior.
- Un proceso primitivo se especifica con lenguaje estructurado o pseudocódigo, tablas de decisión o árboles de decisión.

### 5. El Modelo Relacional y las 12 Reglas de Codd
Propuesto por Edgar F. Codd en 1970, fundamenta todos los SGBD relacionales modernos. Representa toda la información mediante relaciones (tablas bidimensionales) compuestas de tuplas (filas) y atributos (columnas).

| Término formal (Codd) | Equivalente práctico | Definición exacta |
| --- | --- | --- |
| Relación | Tabla | Conjunto de tuplas sin orden inherente ni duplicados |
| Tupla | Fila / Registro | Ocurrencia concreta de la entidad |
| Atributo | Columna / Campo | Propiedad de la relación |
| Dominio | Tipo y rango válido | Conjunto atómico de valores permitidos para un atributo |
| Grado | Número de columnas | En una tabla con 4 columnas y 7 filas, el grado es 4 |
| Cardinalidad | Número de filas | En una tabla con 4 columnas y 7 filas, la cardinalidad es 7 |

- Tipos de claves: Superclave (conjunto de atributos que identifica unívocamente cada tupla), Clave Candidata (superclave mínima sin atributos sobrantes), Clave Primaria / PK (clave candidata elegida como identificador principal), Clave Alternativa (candidatas no elegidas) y Clave Ajena / Foránea / FK (atributo que referencia a una PK o clave única de otra tabla o de la misma).
- Reglas de integridad obligatorias: Integridad de Entidad (ningún atributo de la clave primaria puede tomar valor NULL) e Integridad Referencial (todo valor no nulo de una clave ajena debe existir como valor de la clave primaria referenciada).
- Reglas de Codd (12, numeradas de 0 a 12; la tabla completa está en el tema II.5): 0 fundación, 1 información, 2 acceso garantizado, 3 nulos, 4 catálogo dinámico en línea, 5 sublenguaje completo, 6 actualización de vistas, 7 inserción, actualización y supresión de ALTO nivel (el examen puso «de bajo nivel»), 8 independencia física, 9 lógica, 10 de integridad, 11 de distribución y 12 no subversión.
- CRUD: acrónimo de las 4 operaciones básicas sobre datos persistentes: Create, Read, Update y Delete.

### 6. Transformación del Modelo E/R al Modelo Relacional (paso a tablas)
Se aplican directamente en los supuestos de Desarrollo:

| Construcción en el E/R | Transformación al Modelo Relacional |
| --- | --- |
| Entidad fuerte | Se convierte en una tabla; sus atributos simples son columnas y su identificador es la PK |
| Entidad débil | Tabla propia cuya PK incluye la FK de la entidad fuerte más su discriminador parcial |
| Relación 1:N (ej. Municipio 1 — N Calle) | NO crea tabla nueva: la PK del lado 1 (idMunicipio) se propaga como FK al lado N → calle(idCalle PK, idMunicipio FK, nombre) |
| Relación N:M (ej. Alumno N — M Curso) | Crea SIEMPRE una tabla intermedia cuya PK es la combinación de ambas PK (más atributos propios de la relación) |
| Relación 1:1 | Se propaga la PK de una a la otra como FK con restricción UNIQUE (en la tabla de la entidad cuya participación es OBLIGATORIA: así todas sus filas tienen valor y no hay nulos), o se fusionan en una sola tabla si ambas son obligatorias |
| Relación ternaria (o de grado ≥ 3) | Crea siempre una nueva tabla con las PK de las entidades participantes |
| Atributo multivaluado | Se separa en una nueva tabla (PK entidad + valor del atributo) |

### 7. Teoría de la Normalización: dependencias funcionales y Formas Normales (1FN a 5FN)
La normalización es un proceso formal de descomposición de tablas sin pérdida de información para eliminar redundancias y anomalías de inserción, actualización y borrado. Se apoya en el concepto de dependencia funcional (X → Y: cada valor de X determina un único valor de Y; se dice que Y depende funcionalmente de X).

| Forma Normal | Condición exacta | Qué elimina / Ejemplo |
| --- | --- | --- |
| Sin normalizar (0FN) | Existen grupos repetitivos o celdas con listas de valores | Ej. una columna «Teléfonos» con «600111, 600222» (no está en ninguna forma normal) |
| 1FN (Primera) | Todos los atributos son atómicos (indivisibles) y existe clave primaria | Elimina grupos repetitivos y atributos multivaluados |
| 2FN (Segunda) | Está en 1FN y todo atributo no clave depende COMPLETAMENTE de toda la clave primaria | Elimina dependencias funcionales PARCIALES (solo afecta si la PK es compuesta) |
| 3FN (Tercera) | Está en 2FN y ningún atributo no clave depende de otro atributo no clave | Elimina dependencias TRANSITIVAS (ej. idEmp → codDept → nombreDept) |
| BCNF (Boyce-Codd) | Está en 3FN y TODO determinante funcional es una clave candidata | Elimina anomalías cuando hay varias claves candidatas compuestas solapadas |
| 4FN (Cuarta) | Está en BCNF y no existen dependencias MULTIVALUADAS no triviales (X →→ Y) | Elimina combinaciones redundantes de atributos multivaluados independientes |
| 5FN (Quinta / PJNF) | Está en 4FN y toda DEPENDENCIA DE REUNIÓN (join dependency) está implicada por claves candidatas | Asegura reconstrucción sin pérdida al descomponer en 3 o más proyecciones (preguntado en TAI 2023) |

- Ejemplo práctico de 1FN → 2FN → 3FN: partimos de Pedido(idPedido, idProd, fechaPedido, nomProd, idCliente, nomCliente) con PK=(idPedido, idProd). 1) En 2FN sacamos fechaPedido/idCliente/nomCliente (dependen solo de idPedido) y nomProd (depende solo de idProd) a tablas Pedido, Producto y LineaPedido. 2) En 3FN sacamos nomCliente de Pedido (depende transitivamente de idPedido → idCliente → nomCliente) a una tabla Cliente(idCliente PK, nomCliente).

### 8. Diseño físico, optimización y desnormalización (Métrica v3)
Un esquema en 3FN o BCNF garantiza integridad y ausencia de redundancia, pero en cargas con muchísimas lecturas o informes analíticos puede obligar a encadenar múltiples JOINs costosos. En el diseño físico (Métrica v3, Técnicas y Prácticas) se aplican técnicas de optimización:

- Desnormalización controlada: introducir deliberadamente elementos redundantes (columnas calculadas como total_pedido, duplicar nombre_cliente en cabecera histórica o fusionar tablas 1:1) con el objetivo principal de MEJORAR EL RENDIMIENTO de lectura (preguntado literalmente en INAP). Exige mantener coherencia mediante triggers o lógica de aplicación.
- Indexación estratégica: crear índices B-Tree sobre claves ajenas y columnas frecuentes en WHERE/JOIN/ORDER BY; evitar sobre-indexar tablas con alta tasa de INSERT/UPDATE.
- Particionamiento horizontal (por rangos de fechas, listas o hash) y vertical (separar columnas BLOB/TEXT pesadas en otra tabla) para reducir el volumen escaneado.

### 9. Álgebra relacional y operaciones básicas (referencia rápida)
El álgebra relacional es el lenguaje formal PROCEDIMENTAL (indica cómo obtener el resultado) en el que se apoya SQL. El cálculo relacional, en cambio, es declarativo.

- Selección (σ): filtra FILAS que cumplen un predicado (equivale a WHERE).
- Proyección (π): elige un subconjunto de COLUMNAS (equivale a SELECT columnas).
- Reunión o join (⋈): combina dos relaciones por una condición; equivale a producto cartesiano más selección. Intersección (∩) también es derivada: R ∩ S = R − (R − S).
- Operadores PRIMITIVOS: selección, proyección, producto cartesiano, unión y diferencia (más el renombrado). Derivados: intersección, reunión y división.
- Unión, diferencia e intersección exigen relaciones COMPATIBLES: mismo grado y dominios correspondientes.
- La proyección elimina duplicados, porque una relación es un conjunto. En SQL hay que pedirlo con DISTINCT.
- División (÷): responde a «los que tienen TODOS». Alumnos matriculados en todas las asignaturas = Matrícula ÷ Asignatura.

### 10. Ejercicios resueltos de claves, normalización y paso a tablas
- Cierre y clave. R(A, B, C, D, E) con AB → C, C → D y D → E. Cierre de AB: AB → ABC → ABCD → ABCDE. Como AB alcanza todo, y ni A ni B solos lo hacen, la clave candidata es AB.
- ¿En qué forma está? No hay dependencias parciales (nada depende solo de A o solo de B): cumple 2FN. C → D es transitiva: NO cumple 3FN. Descomposición: R1(A, B, C), R2(C, D) y R3(D, E).
- Matrícula(alumno, asignatura, nota, nombreAlumno) con clave (alumno, asignatura): nombreAlumno depende solo de alumno, es una dependencia PARCIAL. Está en 1FN, no en 2FN. Se separa Alumno(alumno, nombreAlumno).
- 3FN sin ser BCNF: Tutoría(alumno, materia, profesor), donde cada profesor da una sola materia (profesor → materia) y cada alumno tiene un profesor por materia. Claves candidatas: (alumno, materia) y (alumno, profesor). Materia es atributo primo, así que cumple 3FN; pero profesor determina y no es clave: no cumple BCNF.
- 4FN: Empleado(id, idioma, título), con idiomas y títulos independientes. 3 idiomas y 2 títulos obligan a guardar 6 filas. Separando en (id, idioma) y (id, título) bastan 5.
- Relación 1:1: 1.000 empleados y 2 departamentos; cada departamento tiene un jefe y casi ningún empleado lo es. Con la clave en Empleado habría 998 nulos; en Departamento, ninguno: jefe NOT NULL UNIQUE REFERENCES empleado. Comprobado en PostgreSQL.
- Contar tablas: 4 entidades fuertes, 1 débil, 3 relaciones 1:N, 2 relaciones N:M y 1 atributo multivaluado → 4 + 1 + 0 + 2 + 1 = 8 tablas.
- Relación reflexiva: Empleado «supervisa a» Empleado, 1:N → una clave ajena en la misma tabla (idSupervisor), que admite nulos para quien no tiene jefe. Si fuera N:M, tabla intermedia con dos claves ajenas a Empleado.
- Álgebra: R de grado 3 y 5 tuplas, S de grado 2 y 4 tuplas. R × S tiene grado 5 y 20 tuplas. Si R y S fueran compatibles, R ∪ S tendría como mucho 9.
- Anomalías de una tabla sin normalizar: de INSERCIÓN (no puedo dar de alta un producto sin un pedido), de BORRADO (al borrar el último pedido pierdo el producto) y de MODIFICACIÓN (cambiar un nombre obliga a tocar muchas filas).

### 11. Cómo lo pregunta el tribunal del INAP
Tema fijo en la primera parte y arranque de casi todos los supuestos del Bloque III, con un diagrama E/R como figura.

- Conceptos exactos del modelo relacional: grado (columnas) vs. cardinalidad (filas), dominio (conjunto de valores de un atributo), integridad de entidad (PK sin nulos) vs. integridad referencial (FK existente o nula), CRUD y las 12 Reglas de Codd (cuidado con «alto nivel» vs. «bajo nivel»).
- Métrica v3 E/R Extendido: definición de entidad, qué define a una relación (nombre, cardinalidad y tipo de correspondencia), elipse discontinua = atributo derivado, letra «O» en jerarquía = solapamiento (overlapping).
- Normalización: reconocer si una tabla no está en ninguna forma normal (grupos repetitivos), diferencia 2FN (parciales) vs. 3FN (transitivas), dependencia de reunión (5FN) y por qué se desnormaliza en diseño físico (mejorar rendimiento introduciendo elementos redundantes).
- DFD en Métrica v3: diagrama de contexto = nivel más alto, proceso = transforma flujos, entidad externa = ajena al sistema y NO se descompone, almacén de datos = SÍ puede aparecer repetido.
- Paso a tablas en supuestos: relación 1:N entre Municipio y Calle → calle(idCalle PK, idMunicipio FK, nombre); transformación de jerarquías como AccionFormativa.

### Trampas típicas del tribunal INAP
- GRADO = número de columnas/atributos; CARDINALIDAD = número de filas/tuplas. En una tabla de 4 columnas y 7 filas, el grado es 4 y la cardinalidad 7 (no los inviertas).
- Un atributo representado con elipse DISCONTINUA en un diagrama E/R es un atributo DERIVADO (elipse doble = multivaluado).
- En Métrica v3, el número máximo de ocurrencias de una entidad asociadas a otra se llama TIPO DE CORRESPONDENCIA (1:1, 1:N, N:M), no dominio.
- En Métrica v3, las relaciones del E/R extendido se definen por nombre, cardinalidad y tipo de correspondencia.
- En Métrica v3, una jerarquía con subtipos con solapamiento (una ocurrencia puede estar en varios subtipos) se representa con la letra «O» (overlapping).
- En un DFD, un almacén de datos SÍ puede aparecer repetido varias veces en el mismo diagrama para mejorar la legibilidad (decir que no puede repetirse es FALSO).
- En un DFD, las entidades externas NUNCA se descomponen al explotar niveles (solo se descomponen los procesos).
- Integridad de ENTIDAD: ni la clave primaria ni ninguno de sus atributos (si es compuesta) pueden ser nulos. Integridad REFERENCIAL: todo valor no nulo de una clave ajena debe existir como PK en la tabla referenciada.
- Una clave ajena SÍ puede contener valores NULL (si la participación es opcional), a diferencia de la clave primaria.
- La Regla 7 de Codd es de inserción, actualización y supresión de ALTO nivel (conjuntos de filas), NO «de bajo nivel» (trampa literal INAP).
- 2FN elimina dependencias PARCIALES (solo relevante con claves primarias compuestas); 3FN elimina dependencias TRANSITIVAS entre atributos no clave.
- Cuando una tabla tiene varios valores separados por comas o grupos repetitivos en una celda, NO está siquiera en 1FN («no está en ninguna forma normal»).
- La propiedad de reconstrucción sin pérdida mediante descomposiciones en múltiples proyecciones corresponde a la DEPENDENCIA DE REUNIÓN (5FN).
- Al transformar una relación 1:N (ej. Municipio 1:N Calle) al modelo relacional, la clave ajena va en el lado N (calle lleva idMunicipio como FK), NO en el lado 1.
- Una relación N:M SIEMPRE genera una tabla intermedia nueva con las claves de ambas entidades.
- El motivo para desnormalizar (introducir elementos redundantes) en el diseño físico es MEJORAR EL RENDIMIENTO de las consultas, nunca aumentar la normalización.
- En una relación 1:1, la clave ajena va en la entidad con participación OBLIGATORIA, para no tener nulos.
- Agregación compone una entidad a partir de otras y su relación; asociación une entidades de dominios independientes de forma coyuntural.
- Generalización: de subtipos a supertipo. Especialización: de supertipo a subtipos. El examen las invierte.
- La proyección elimina duplicados; SELECT sin DISTINCT, no.
- En un DFD, el proceso de control coordina y sincroniza otros procesos: no transforma datos. Y el flujo de control une un proceso de control con otro proceso, no dos procesos de control entre sí.
- La descomposición de un DFD es top-down (de lo general al detalle), no bottom-up.

### Flashcards de memorización rápida
- **P:** En una tabla con 4 columnas y 7 filas, ¿cuál es su grado, su cardinalidad y qué es el dominio? **R:** Grado = 4 (columnas/atributos) · Cardinalidad = 7 (filas/tuplas) · Dominio = conjunto de valores válidos que puede tomar un atributo.
- **P:** Diferencia entre Integridad de Entidad e Integridad Referencial **R:** Integridad de Entidad: ningún atributo de la clave primaria puede ser NULL. Integridad Referencial: todo valor no nulo de una clave ajena debe existir como PK en la tabla referenciada.
- **P:** ¿Qué significa una elipse discontinua y una elipse doble en un diagrama E/R? **R:** Elipse discontinua = atributo DERIVADO (calculado). Elipse doble = atributo MULTIVALUADO.
- **P:** En Métrica v3, ¿qué tres elementos definen una relación en el E/R Extendido y qué indica la letra «O» en una jerarquía? **R:** Nombre, cardinalidad y tipo de correspondencia. La letra «O» indica jerarquía con solapamiento (overlapping: una ocurrencia puede pertenecer a varios subtipos).
- **P:** ¿Qué elimina cada Forma Normal (1FN, 2FN, 3FN, BCNF, 4FN y 5FN)? **R:** 1FN: grupos repetitivos (atributos atómicos) · 2FN: dependencias parciales · 3FN: dependencias transitivas · BCNF: determinantes no candidatos · 4FN: multivaluadas · 5FN: dependencias de reunión (join).
- **P:** ¿Cómo se transforma una relación 1:N (Municipio 1:N Calle) y una N:M al modelo relacional? **R:** 1:N propaga la PK del lado 1 como FK al lado N: calle(idCalle PK, idMunicipio FK, nombre). N:M crea SIEMPRE una tabla intermedia con ambas PK.
- **P:** ¿Qué es una dependencia funcional (X → Y)? **R:** Y depende funcionalmente de X si cada valor de X determina un único valor de Y en la relación.
- **P:** ¿Por qué se aplica la desnormalización en el diseño físico de bases de datos? **R:** Para mejorar el rendimiento de lectura (reducir JOINs costosos) introduciendo redundancia controlada.
- **P:** Dos reglas clave de consistencia en Diagramas de Flujo de Datos (DFD) de Métrica v3 **R:** 1) Un almacén de datos SÍ puede aparecer repetido en el diagrama para evitar cruces. 2) Las entidades externas NUNCA se descomponen al explotar niveles.
- **P:** ¿Qué es el Diagrama de Contexto en un DFD? **R:** El nivel más alto (Nivel 0) que representa todo el sistema como un único proceso rodeado de las entidades externas, delimitando su ámbito.
- **P:** ¿Qué significa la Regla 7 de Codd? **R:** Inserción, actualización y supresión de ALTO nivel (operando sobre conjuntos de filas, nunca «de bajo nivel»).
- **P:** ¿Qué significan las siglas CRUD? **R:** Create, Read, Update y Delete (las 4 operaciones básicas de persistencia).
- **P:** Diferencia entre Superclave, Clave Candidata, Clave Primaria y Clave Alternativa **R:** Superclave identifica unívocamente; Candidata es superclave mínima; Primaria es la candidata elegida; Alternativas son las candidatas restantes.
- **P:** Niveles de la arquitectura ANSI/SPARC **R:** Nivel externo (vistas de usuario), nivel conceptual (esquema lógico global) y nivel interno/físico (almacenamiento en disco).
- **P:** ¿Cuáles son las tres formas de transformar una jerarquía E/R al modelo relacional? **R:** 1) Tabla única con columna discriminadora; 2) Tabla por subtipo repitiendo atributos del padre; 3) Tabla para el supertipo + tabla por cada subtipo con misma PK/FK.
- **P:** Agregación en el E/R extendido **R:** Nuevo tipo de entidad compuesto por otros y su relación, para manejarlo en un nivel de abstracción mayor.
- **P:** Asociación en el E/R extendido de Métrica v3 **R:** Une dos entidades de dominios normalmente independientes que coyunturalmente se asocian.
- **P:** ¿Dónde va la clave ajena en una relación 1:1 con un lado opcional? **R:** En la entidad de participación obligatoria, con UNIQUE y NOT NULL.
- **P:** Operadores primitivos del álgebra relacional **R:** Selección, proyección, producto cartesiano, unión y diferencia.
- **P:** Relación en 3FN pero no en BCNF **R:** Un determinante que no es clave candidata determina un atributo primo.
- **P:** Notación de la relación exclusiva en Métrica v3 **R:** Un arco sobre las líneas de las relaciones.
- **P:** DFD de Métrica v3: ¿qué se comprueba al explotar un proceso? **R:** Que no falten flujos del proceso superior, que no aparezcan otros nuevos, que todo quede conectado con sus flujos y que los almacenes se conecten igual. Las entidades externas no se descomponen.

### Preguntas oficiales reales INAP 2019-2025 (35 preguntas)
1. **[2025]** En una entidad de base de datos con 4 columnas y 7 filas:
   - **Respuesta correcta:** El grado es 4 y la cardinalidad 7.
   - **Clave:** En el modelo relacional, el grado es el número de atributos (columnas) y la cardinalidad, el número de tuplas (filas).
2. **[2025]** Un atributo representado con una elipse discontinua en un diagrama entidad-relación significa que es un atributo:
   - **Respuesta correcta:** Derivado.
   - **Clave:** En la notación E/R de Chen, la elipse discontinua representa un atributo derivado y la elipse doble, uno multivaluado; el atributo clave va subrayado.
3. **[2025]** De las siguientes afirmaciones sobre bases de datos relacionales, indique cuál de ellas es INCORRECTA:
   - **Respuesta correcta:** Las bases de datos relacionales utilizan un método simple de clave-valor para almacenar datos.
   - **Clave:** Las bases de datos relacionales organizan los datos en tablas (relaciones) con filas y columnas; el almacenamiento clave-valor es propio de algunas bases de datos NoSQL.
4. **[2025]** En el diseño conceptual de bases de datos, un atributo es:
   - **Respuesta correcta:** Una propiedad asociada a un conjunto de entidades.
   - **Clave:** Un atributo es una propiedad de un conjunto de entidades. La entidad es el objeto distinguible y la relación, la asociación entre entidades.
5. **[2025]** Indique cuál de las siguientes definiciones es correcta respecto al modelo Entidad/Relación extendido.
   - **Respuesta correcta:** La agregación consiste en construir un nuevo tipo de entidad como composición de otros y su tipo de relación y así poder manejarlo en un nivel de abstracción mayor.
   - **Clave:** La agregación trata una relación, junto con sus entidades, como una nueva entidad de nivel superior. Las opciones a) y b) invierten los términos: en la generalización los subtipos se abstraen en un supertipo y en la especialización el supertipo se divide en subtipos que heredan sus atributos.
6. **[2025]** En el contexto de las bases de datos relacionales, ¿cómo se denomina a una columna o grupo de columnas de una tabla que contiene valores que coinciden con la clave primaria de otra tabla?
   - **Respuesta correcta:** Clave foránea.
   - **Clave:** Una clave foránea (ajena) es una columna o conjunto de columnas cuyos valores deben coincidir con la clave primaria de otra tabla (integridad referencial).
7. **[2024]** ¿Cuál es la característica diferenciadora de las claves foráneas en una base de datos relacional?
   - **Respuesta correcta:** Un atributo que referencia la clave primaria de otra tabla.
   - **Clave:** La clave foránea es un atributo, o conjunto de ellos, que referencia la clave primaria de otra tabla y garantiza la integridad referencial.
8. **[2024]** De acuerdo con Métrica v3, en el Modelo Entidad/Relación Extendido, ¿cuál es el término que representa la participación en la relación de cada una de las entidades afectadas?
   - **Respuesta correcta:** Cardinalidad.
   - **Clave:** En Métrica v3, la cardinalidad de una entidad en una relación indica su participación (mínima y máxima). El tipo de correspondencia es el número máximo de ocurrencias relacionadas (1:1, 1:N o N:M).
9. **[2024]** Señale la respuesta correcta sobre la normalización de bases de datos en Métrica v3:
   - **Respuesta correcta:** Una entidad está en 2FN si está en 1FN y todos los atributos que no forman parte de las claves candidatas tienen dependencia funcional completa respecto de éstas.
   - **Clave:** 2FN: estar en 1FN y que los atributos no clave tengan dependencia funcional completa de las claves candidatas. Depender «a través de otro atributo» es una dependencia transitiva, la 1FN prohíbe los grupos repetitivos y toda relación en 3FN está también en 2FN y 1FN.
10. **[2024]** Señale, de entre las siguientes opciones, el mecanismo en el Modelo Entidad/Relación Extendido que recoge Métrica v3 consistente en relacionar dos tipos de entidades que normalmente son de dominios independientes, pero coyunturalmente se asocian:
   - **Respuesta correcta:** Asociación.
   - **Clave:** En el modelo E/R extendido de Métrica v3, la asociación relaciona dos tipos de entidad de dominios independientes que se asocian de forma coyuntural.
11. **[2023]** Señale la respuesta correcta relativa al Modelo Entidad/Relación Extendido según establece METRICA v3:
   - **Respuesta correcta:** La entidad es aquel objeto, real o abstracto, acerca del cual se desea almacenar información en la base de datos.
   - **Clave:** En el modelo E/R extendido de Métrica v3, una entidad es un objeto, real o abstracto, sobre el que se quiere almacenar información. Cada atributo se define sobre un único dominio y el dominio tiene existencia propia.
12. **[2019]** Una tabla se encuentra en Tercera Forma Normal (3FN) si:
   - **Respuesta correcta:** Está en 2FN y no existe ninguna dependencia transitiva de atributos no principales respecto de las claves.
   - **Clave:** Una tabla está en 3FN si está en 2FN y ningún atributo no principal depende transitivamente de la clave. La a) define la 2FN y la c), la 5FN.
13. **[2019]** Según Métrica v3, en la teoría de la normalización se define el término de Dependencia Funcional como:
   - **Respuesta correcta:** Un atributo Y se dice que depende funcionalmente de otro X si, y sólo si, a cada valor de X le corresponde un único valor de Y.
   - **Clave:** Y depende funcionalmente de X si a cada valor de X le corresponde un único valor de Y (X → Y). La a) describe la dependencia funcional completa y la c), la transitiva.
14. **[2018]** Según Métrica v3, en el modelo Entidad/Relación extendido las relaciones se definen por:
   - **Respuesta correcta:** Cardinalidad, nombre, tipo de correspondencia.
   - **Clave:** Según la plantilla oficial, en el modelo E/R extendido de Métrica v3 las relaciones se definen por su cardinalidad, su nombre y su tipo de correspondencia.
15. **[2018]** En un Diagrama de Flujo de Datos (DFD), indique cuál de las siguientes afirmaciones es FALSA:
   - **Respuesta correcta:** Un almacén no puede aparecer varias veces en el diagrama.
   - **Clave:** En un DFD un almacén sí puede repetirse en el diagrama para mejorar su legibilidad.
16. **[2018]** Señale la INCORRECTA con respecto a la comprobación de la consistencia de un DFD resultado de una explosión:
   - **Respuesta correcta:** Las entidades externas deben descomponerse en cada explosión del DFD al igual que el resto de los elementos.
   - **Clave:** Las entidades externas no se descomponen en las explosiones; solo se descomponen los procesos.
17. **[2018]** En la teoría de normalización cuando una relación puede ser reconstruida sin pérdida de información a partir de una combinación de algunas de sus proyecciones se dice que tiene una:
   - **Respuesta correcta:** Dependencia de reunión.
   - **Clave:** La dependencia de reunión (base de la 5FN) se da cuando la relación puede reconstruirse sin pérdida a partir de algunas de sus proyecciones.
18. **[2018]** En el contexto del modelo relacional, ¿qué regla de integridad determina que los atributos de la clave primaria de una relación no puedan tener valores nulos?
   - **Respuesta correcta:** Integridad de entidad.
   - **Clave:** La integridad de entidad impide valores nulos en la clave primaria; la referencial exige que las claves ajenas apunten a valores existentes.
19. **[2025]** En una entidad de base de datos con 4 columnas y 7 filas:
   - **Respuesta correcta:** El grado es 4 y la cardinalidad 7.
   - **Clave:** En el modelo relacional, el grado es el número de atributos (columnas) y la cardinalidad, el número de tuplas (filas).
20. **[2025]** Un atributo representado con una elipse discontinua en un diagrama entidad-relación significa que es un atributo:
   - **Respuesta correcta:** Derivado.
   - **Clave:** En la notación E/R de Chen, la elipse discontinua representa un atributo derivado y la elipse doble, uno multivaluado; el atributo clave va subrayado.
21. **[2025]** En una base de datos relacional, la regla de integridad referencial establece que:
   - **Respuesta correcta:** Todo valor no nulo de la clave ajena debe existir en la clave referenciada.
   - **Clave:** La integridad referencial exige que todo valor no nulo de una clave ajena exista como valor de la clave referenciada en la otra tabla.
22. **[2024]** De acuerdo con Métrica v3, en el Modelo Entidad/Relación Extendido, ¿cuál es el término que representa la participación en la relación de cada una de las entidades afectadas?
   - **Respuesta correcta:** Cardinalidad.
   - **Clave:** En Métrica v3, la cardinalidad de una entidad en una relación indica su participación (mínima y máxima). El tipo de correspondencia es el número máximo de ocurrencias relacionadas (1:1, 1:N o N:M).
23. **[2024]** Señale la respuesta correcta sobre la normalización de bases de datos en Métrica v3:
   - **Respuesta correcta:** Una entidad está en 2FN si está en 1FN y todos los atributos que no forman parte de las claves candidatas tienen dependencia funcional completa respecto de éstas.
   - **Clave:** 2FN: estar en 1FN y que los atributos no clave tengan dependencia funcional completa de las claves candidatas. Depender «a través de otro atributo» es una dependencia transitiva, la 1FN prohíbe los grupos repetitivos y toda relación en 3FN está también en 2FN y 1FN.
24. **[2022]** Según describe METRICA v3 referente al Modelo Entidad/Relación Extendido, el número máximo de ocurrencias de cada tipo de entidad que pueden intervenir en una ocurrencia de la relación que se está tratando se llama:
   - **Respuesta correcta:** Tipo de correspondencia.
   - **Clave:** En el modelo E/R de Métrica v3, el tipo de correspondencia es el número máximo de ocurrencias de cada entidad que pueden intervenir en una ocurrencia de la relación (1:1, 1:N, N:M). La cardinalidad indica el mínimo y el máximo de una entidad respecto a la otra.
25. **[2022]** Señale la respuesta correcta relativa al Modelo Entidad/Relación Extendido según establece METRICA v3:
   - **Respuesta correcta:** La entidad es aquel objeto, real o abstracto, acerca del cual se desea almacenar información en la base de datos.
   - **Clave:** En el modelo E/R extendido de Métrica v3, una entidad es un objeto, real o abstracto, sobre el que se quiere almacenar información. Cada atributo se define sobre un único dominio y el dominio tiene existencia propia.
26. **[2022]** Relacionado con las bases de datos, cuál es el significado del término CRUD:
   - **Respuesta correcta:** Create, Read, Update and Delete.
   - **Clave:** CRUD son las cuatro operaciones básicas sobre datos: Create, Read, Update y Delete. En SQL corresponden a INSERT, SELECT, UPDATE y DELETE.
27. **[2019]** Entre las restricciones aplicables al modelo relacional de datos, "la integridad de la entidad" hace referencia a que:
   - **Respuesta correcta:** Una clave primaria no puede ser nula, ni ninguno de los atributos que la componen.
   - **Clave:** La integridad de entidad exige que ningún atributo de la clave primaria sea nulo. La regla de integridad referencial es la que se refiere a las claves ajenas.
28. **[2019]** Según Métrica v3, en un diagrama de flujo de datos, ¿qué componente representa una funcionalidad que tiene que llevar a cabo el sistema para transformar o manipular datos?
   - **Respuesta correcta:** Proceso.
   - **Clave:** En un DFD, el proceso transforma los datos de entrada en datos de salida. Las entidades externas son el origen o el destino de los datos y los almacenes, datos en reposo.
29. **[2019]** En diseño de bases de datos, al conjunto de valores que puede tomar un atributo se le denomina:
   - **Respuesta correcta:** Dominio
   - **Clave:** El dominio es el conjunto de valores válidos que puede tomar un atributo.
30. **[2019]** ¿Cuál es uno de los motivos para aplicar la desnormalización en una base de datos?
   - **Respuesta correcta:** Mejorar el rendimiento.
   - **Clave:** La desnormalización introduce redundancia de forma controlada para mejorar el rendimiento de las consultas, porque evita joins. A cambio aumentan el tamaño y el riesgo de anomalías.
31. **[2019]** Indique cuál de las siguientes NO es una de las Reglas de Codd:
   - **Respuesta correcta:** Regla de la inserción, actualización y supresión de bajo nivel.
   - **Clave:** La regla 7 de Codd es la de inserción, actualización y borrado de alto nivel (sobre conjuntos de filas), no de bajo nivel. Las demás opciones sí son reglas de Codd.
32. **[2018]** Respecto a la descomposición en niveles de un DFD podemos decir que:
   - **Respuesta correcta:** El diagrama de contexto es el nivel más alto y delimita la frontera entre el sistema y el mundo exterior.
   - **Clave:** Los DFD se descomponen de arriba abajo (top-down): el diagrama de contexto (nivel 0) es el más alto y delimita la frontera del sistema con las entidades externas, y cada nivel siguiente detalla los procesos del anterior hasta los procesos primitivos.
33. **[2018]** Según Métrica v3, en el modelo Entidad/Relación extendido las relaciones se definen por:
   - **Respuesta correcta:** Cardinalidad, nombre, tipo de correspondencia.
   - **Clave:** Según la plantilla oficial, en el modelo E/R extendido de Métrica v3 las relaciones se definen por su cardinalidad, su nombre y su tipo de correspondencia.
34. **[2018]** En un diagrama de flujo de datos, una entidad externa:
   - **Respuesta correcta:** Representa un ente ajeno al sistema que proporciona o recibe información del mismo. Puede hacer referencia a departamentos, personas, máquinas, recursos u otros sistemas.
   - **Clave:** Una entidad externa es algo ajeno al sistema (persona, departamento, otro sistema) que envía o recibe información. La a) describe un almacén, la b) un proceso y la c), un proceso de control.
35. **[2018]** Según Métrica v3, en el diagrama entidad relación extendido, para representar una jerarquía con subtipos que pueden solaparse, en el triángulo invertido hay que incluir el texto:
   - **Respuesta correcta:** O
   - **Clave:** Según la plantilla oficial, en la notación de Métrica v3 la jerarquía con subtipos que pueden solaparse se indica con una «O» (overlapping, solapada) dentro del triángulo invertido. Los subtipos exclusivos (disjuntos) se marcan de otra forma.

## Tema III.2: Lenguajes de programación: tipos de datos, operadores, estructuras de control, recursividad, subprogramas, vectores y registros. Estructura de un programa

Tema de base para todo el Bloque III y muy rentable: el INAP lo pregunta en la primera parte y, sobre todo, en los supuestos prácticos, donde pide leer código corto en Java, Python, C, C# o PHP y decir qué hace. Cubre la clasificación de los lenguajes (nivel, paradigma, compilados frente a interpretados), tipos de datos primitivos y estructurados (vectores, registros, cadenas), operadores y su precedencia, estructuras de control, subprogramas y paso de parámetros, recursividad y algoritmia básica (voraces, divide y vencerás), estructura de un programa, diseño modular (cohesión y acoplamiento), gestión de errores y un repaso de los lenguajes y frameworks que más caen.

### Ideas clave para el examen
- Compilador: traduce todo el código fuente a código objeto antes de ejecutar. Intérprete: traduce y ejecuta instrucción a instrucción. Java y C# compilan a un código intermedio (bytecode / CIL) que ejecuta una máquina virtual (JVM / CLR) con compilación JIT. Transpilador: traduce de un lenguaje de alto nivel a otro (TypeScript → JavaScript); NO es «intérprete y compilador a la vez».
- Java tiene 8 tipos primitivos: byte, short, int, long, float, double, char y boolean. «simple», «string» o «integer» NO son primitivos (String e Integer son clases).
- Vector (array): estructura homogénea, de tamaño fijo, con elementos contiguos en memoria y acceso por índice (desde 0 en C, Java, Python, C#). Registro (struct): estructura heterogénea de campos con nombre. Slice: subestructura (porción) de un array.
- Operadores: == es relacional (en Java compara referencias en objetos; el contenido se compara con equals()); en PHP y JavaScript === compara valor Y tipo. En Java, C y C# ^ es el XOR a nivel de bits (6^3 = 5), no la potencia.
- do…while ejecuta el cuerpo al menos una vez (la condición se evalúa al final); while y for pueden no ejecutarse nunca.
- Paso por valor: el subprograma recibe una copia (entrada). Paso por referencia: recibe la dirección; sirve como parámetro de entrada/salida. Función devuelve valor; procedimiento no.
- Recursividad: un subprograma se llama a sí mismo; necesita caso base y caso recursivo que se acerque a él. Fibonacci recursivo: fib(6) = 8.
- Diseño modular: se busca ALTA cohesión y BAJO acoplamiento. Acoplamiento común (global) = varios módulos comparten datos globales; el mejor es el de datos (solo parámetros simples) y el peor el de contenido.
- Python delimita los bloques por la sangría (indentación), no por llaves; "Java"*4 repite la cadena; las listas por comprensión filtran y transforman: [a*a for a in [3,2,1] if a>1] → [9, 4].

### Normativa y referencias oficiales
- The Java Language Specification, Java SE 25 (https://docs.oracle.com/javase/specs/)
- Documentación oficial de Python 3 (tutorial y referencia del lenguaje) (https://docs.python.org/es/3/)
- ISO/IEC 9899:2024, lenguaje de programación C (C23) (https://www.iso.org/standard/82075.html)
- ISO/IEC 14882:2024, lenguaje de programación C++ (C++23) (https://www.iso.org/standard/83626.html)
- Documentación de C# (Microsoft Learn) (https://learn.microsoft.com/es-es/dotnet/csharp/)
- Manual de PHP: operadores de comparación (https://www.php.net/manual/es/language.operators.comparison.php)
- The Swift Programming Language (https://docs.swift.org/swift-book/documentation/the-swift-programming-language/)

### 1. Concepto y clasificación de los lenguajes de programación
Un lenguaje de programación es un lenguaje formal, con su léxico, sintaxis y semántica, que permite expresar algoritmos para que los ejecute un ordenador. Un algoritmo es una secuencia finita y ordenada de pasos no ambiguos que resuelve un problema; el programa es su expresión en un lenguaje concreto.

| Criterio | Tipos | Ejemplos y notas |
| --- | --- | --- |
| Nivel de abstracción | Bajo nivel (código máquina, ensamblador), nivel medio y alto nivel | C se considera de nivel medio; Java, Python o C# son de alto nivel |
| Generación | 1GL máquina, 2GL ensamblador, 3GL procedimentales, 4GL orientados a dominio, 5GL declarativos/IA | SQL y herramientas de informes suelen citarse como 4GL; Prolog como 5GL. Las tres primeras son claras; en la 4.ª y la 5.ª los autores no coinciden (algunos ponen Python o PHP en 4GL) |
| Paradigma imperativo | Se indica CÓMO resolver el problema mediante instrucciones que cambian el estado | Procedimental o estructurado (C, Pascal, COBOL, Fortran) y orientado a objetos (Java, C#, C++, Smalltalk) |
| Paradigma declarativo | Se indica QUÉ se quiere obtener | Funcional (Haskell, Lisp, F#, Erlang), lógico (Prolog) y de consulta (SQL) |
| Traducción | Compilados, interpretados e híbridos (bytecode + máquina virtual) | C/C++ compilados; Python, PHP o JavaScript interpretados (con JIT en muchos motores); Java y C# híbridos |
| Tipado | Estático (se comprueba en compilación) o dinámico (en ejecución); fuerte o débil | Java, C#, C estáticos; Python, PHP, JavaScript dinámicos. Python es dinámico pero fuerte |
| Multiparadigma | Combinan varios estilos | Python, C++, Scala, Kotlin, Swift, F#, JavaScript |

- Pascal es un lenguaje estructurado clásico, NO orientado a objetos (Object Pascal/Delphi sí lo es). Lenguajes orientados a objetos: Smalltalk, Java, C++, C#, Python, Ruby, Swift, Kotlin.
- Fases de la compilación: análisis léxico (tokens), sintáctico (árbol según la gramática), semántico (tipos), generación de código intermedio, optimización y generación de código objeto; después el enlazador (linker) une los módulos y bibliotecas y el cargador lo lleva a memoria.
- Compilación JIT (just in time): la máquina virtual compila a código nativo las partes que más se ejecutan, mientras el programa corre. La compilación AOT (ahead of time) lo hace antes de ejecutar.
- Lenguajes de marcas (HTML, XML) y de estilos (CSS) NO son lenguajes de programación: describen contenido o presentación, no algoritmos.

### 2. Tipos de datos
Un tipo de dato define el conjunto de valores que puede tomar una variable y las operaciones permitidas sobre ella. Se distinguen tipos simples o primitivos (un único valor) y tipos estructurados o compuestos (varios valores).

| Tipo primitivo en Java | Tamaño | Rango o nota |
| --- | --- | --- |
| byte | 8 bits | −128 a 127 |
| short | 16 bits | −32.768 a 32.767 |
| int | 32 bits | Unos ±2.147 millones; tipo entero por defecto |
| long | 64 bits | Literales con sufijo L: 10L |
| float | 32 bits | Coma flotante de precisión simple (IEEE 754); sufijo f |
| double | 64 bits | Coma flotante de doble precisión; tipo decimal por defecto |
| char | 16 bits | Carácter Unicode (UTF-16), entre comillas simples: 'a' |
| boolean | — | true o false; no se convierte a número (en C sí: 0 es falso) |

- Tipos primitivos frente a tipos referencia: en Java las clases envoltorio (Integer, Double, Boolean…) son objetos y el autoboxing convierte automáticamente entre int e Integer. Un int no tiene métodos: idAlumno.equals(id) con idAlumno de tipo int da ERROR DE COMPILACIÓN; se compara con ==.
- Cadenas: en Java String es una clase inmutable; para concatenar muchas veces en un bucle se usa StringBuilder (no sincronizado, más rápido) o StringBuffer (sincronizado). En Python str también es inmutable.
- Tipos en Python: int (precisión arbitraria), float, complex, bool, str, y colecciones list (ordenada y mutable), tuple (ordenada e inmutable), dict (pares clave-valor) y set (sin duplicados). Acceso anidado: opositor['notas'][1].
- Fechas en Java moderno (java.time): LocalDate (solo fecha), LocalTime (solo hora), LocalDateTime (fecha y hora sin zona), ZonedDateTime (con zona) e Instant (instante UTC).
- Tipos enumerados (enum): conjunto cerrado de constantes con nombre. Tipos puntero (C/C++): guardan direcciones de memoria.
- Constantes: final en Java, const en C/C++/C#/JavaScript, let (inmutable por defecto) en F#; en Swift, let declara constantes y var variables.
- Conversión de tipos: implícita o ampliación (int → long) y explícita o casting ((int) 3.9 vale 3, trunca).

### 3. Tipos estructurados: vectores, matrices, registros y otras estructuras
| Estructura | Características | Ejemplo |
| --- | --- | --- |
| Vector o array unidimensional | Homogéneo, tamaño fijo, elementos contiguos en memoria, acceso directo por índice | Java: int[] v = new int[5]; C#: int[] a = new[] {1, 2, 3}; |
| Matriz (array multidimensional) | Array de arrays; acceso con dos o más índices | int[][] m = new int[3][4]; |
| Registro (struct, record) | Heterogéneo: agrupa campos de distinto tipo con nombre | struct en C; record en Java 16+ y C# |
| Cadena | Secuencia de caracteres; en C es un array de char terminado en '\0' | "Hola" |
| Lista enlazada | Nodos con dato y puntero al siguiente; tamaño dinámico, acceso secuencial | LinkedList en Java |
| Pila (stack) | LIFO: último en entrar, primero en salir (push/pop) | Llamadas a subprogramas, deshacer |
| Cola (queue) | FIFO: primero en entrar, primero en salir | Colas de impresión, mensajería |
| Árbol / grafo | Estructuras no lineales jerárquicas / en red | Árbol binario de búsqueda, índices B-tree |
| Tabla hash (diccionario) | Acceso por clave en tiempo medio constante | HashMap en Java, dict en Python |

- Índices: en C, Java, C#, Python y JavaScript el primer elemento es el 0; en un array de n elementos el último es el n−1 y acceder fuera da error en Java (ArrayIndexOutOfBoundsException) y Python (IndexError), devuelve undefined en JavaScript y es comportamiento indefinido en C: no avisa.
- Slice (rebanada): subestructura de un array o lista. En Python lista[1:3] devuelve los elementos de índice 1 y 2 (el extremo final no se incluye); lista[::-1] la invierte.
- En Java la longitud de un array es el atributo length (v.length) y la de un String el método length(); en Python, len().
- Algoritmos clásicos sobre vectores: búsqueda secuencial (O(n)) y búsqueda binaria o dicotómica (O(log n), exige el vector ordenado); ordenación por burbuja, selección e inserción (O(n²)) y quicksort y mergesort (O(n log n) de media).

### 4. Operadores y expresiones
| Tipo | Operadores (Java/C/C#) | Notas |
| --- | --- | --- |
| Aritméticos | + − * / % ++ -- | / entre enteros trunca (7/2 = 3); % es el resto (7%2 = 1). En Python // es la división entera y ** la potencia |
| Relacionales | == != < > <= >= | Devuelven booleano. == en objetos Java compara referencias |
| Lógicos | && // ! (and, or, not en Python) | Evaluación en cortocircuito: si el primer operando decide el resultado, no se evalúa el segundo |
| A nivel de bits | & / ^ ~ << >> (>>> en Java) | ^ es XOR: 6 (110) ^ 3 (011) = 5 (101). << 1 multiplica por 2 |
| Asignación | = += -= *= /= %= | x += 1 equivale a x = x + 1 |
| Condicional (ternario) | cond ? a : b | En Python: a if cond else b |
| Tipo e identidad | instanceof (Java), is (Python, C#), typeof (JavaScript) | En Python, is compara identidad y == igualdad de valor |

- Precedencia habitual (de mayor a menor): paréntesis, unarios (!, ++), multiplicativos (* / %), aditivos (+ −), desplazamientos, relacionales, igualdad, AND de bits, XOR, OR de bits, AND lógico, OR lógico, ternario y asignación.
- Ejemplo resuelto del INAP: con a=1, b=2, c=3, d=1, not (a==c) and (c>b) → not(false) and true → true.
- PHP y JavaScript: == compara valores tras convertir tipos ("5" == 5 es verdadero); === exige mismo valor y mismo tipo ("5" === 5 es falso).
- Preincremento y postincremento: con x=5, y = ++x deja y=6, x=6; y = x++ deja y=5, x=6.
- Concatenación: + en Java, JavaScript y Python con cadenas; . en PHP. En Python "Java"*4+"Linux" da JavaJavaJavaJavaLinux.

### 5. Estructuras de control (programación estructurada)
El teorema de la estructura (Böhm y Jacopini, 1966) demuestra que cualquier algoritmo puede escribirse con solo tres estructuras: secuencial, selectiva (alternativa) y repetitiva (iterativa). La programación estructurada evita el salto incondicional goto y usa bloques con una sola entrada y una sola salida.

| Estructura | Sintaxis típica | Clave para el examen |
| --- | --- | --- |
| Secuencial | Instrucciones una tras otra | Orden de ejecución lineal |
| Selectiva simple y doble | if (c) {…} else {…} | En Python: if c: con bloque sangrado; elif para encadenar |
| Selectiva múltiple | switch (x) { case 1: …; break; default: … } | Sin break, la ejecución «cae» al siguiente case (C, C++, JavaScript y Java). Con la forma case X -> de Java 14+ no cae. En C# omitir el break es error de compilación. Python 3.10+ tiene match/case |
| Repetitiva con condición inicial | while (c) {…} | Puede ejecutarse 0 veces |
| Repetitiva con condición final | do {…} while (c); | Se ejecuta al menos 1 vez. En Pascal, repeat…until (hasta que se cumpla) |
| Repetitiva con contador | for (i=1; i<=n; i++) {…} | Al salir, i vale n+1. Python: for i in range(1, n+1) |
| Iteración sobre colecciones | for (T x : lista) en Java; foreach en C#/PHP; for x in lista en Python | No necesita índice |
| Ruptura | break (sale del bucle), continue (salta a la siguiente iteración), return | Abusar de ellos rompe la estructura |

- Traza resuelta del INAP en C: s=1; n=5; for (i=1; i<=n; i++) s=s*i; → al terminar i=6 y s=120 (5!).
- Bucle infinito: integer x=0; while x<100 do (x=x+1; print x; x=x−1;) nunca termina porque x vuelve a 0 en cada vuelta (imprime siempre 1).
- Python identifica el bloque de un if, for, while o def por la sangría: todas las líneas del bloque con el mismo número de espacios (se recomiendan 4). Mezclar sangrías da IndentationError.
- Bloque de control: la parte del programa donde están las instrucciones condicionales e iterativas (frente a los bloques de declaraciones y de entrada/salida).
- Listas por comprensión en Python: [expresión for x in iterable if condición]; ejemplo: [a*a for a in [3, 2, 1] if a > 1] → [9, 4].

### 6. Subprogramas y paso de parámetros
Un subprograma es un bloque de código con nombre que realiza una tarea y puede invocarse desde varios puntos. Favorece la reutilización, la legibilidad y el diseño descendente (top-down: dividir el problema en subproblemas).

| Concepto | Descripción |
| --- | --- |
| Función | Devuelve un valor (return) y puede usarse dentro de una expresión |
| Procedimiento | No devuelve valor (void en C/Java/C#); se invoca como una instrucción |
| Parámetros formales y reales | Formales: los declarados en la cabecera. Reales o argumentos: los valores que se pasan en la llamada |
| Paso por valor | Se copia el valor: los cambios dentro no afectan al original. Parámetros de entrada |
| Paso por referencia | Se pasa la dirección: los cambios afectan al original. Sirven como entrada/salida (var en Pascal, & en C++, ref/out en C#) |
| Java | Siempre paso por valor; con objetos se copia la referencia, así que se puede modificar el objeto pero no hacer que la variable original apunte a otro |
| Python | Paso «por asignación» (por referencia al objeto): los objetos mutables (listas, dict) pueden modificarse dentro; los inmutables no |
| Ámbito (scope) | Variables locales (solo dentro del subprograma, en la pila) frente a globales (en todo el programa) |
| Sobrecarga | Varias funciones con el mismo nombre y distinta lista de parámetros en el mismo ámbito (C++, Java, C#): funciones sobrecargadas |

- Cada llamada crea un registro de activación en la pila (parámetros, variables locales y dirección de retorno). Demasiadas llamadas anidadas provocan desbordamiento de pila (StackOverflowError en Java).
- Efecto lateral: un subprograma modifica algo fuera de su ámbito (una variable global). Una función pura no tiene efectos laterales y siempre devuelve lo mismo para los mismos argumentos (base de la programación funcional).
- Funciones anónimas o lambdas: x -> x * 2 en Java, lambda x: x * 2 en Python, x => x * 2 en C# y JavaScript.
- Funciones de orden superior: reciben o devuelven funciones (map, filter, reduce).
- En F#, let enlaza un nombre a un valor o a una función: let suma a b = a + b. Asignar después (x <- 6) no compila (error FS0027) si no se declaró con let mutable. [1..5] |> List.filter (fun v -> v % 2 = 0) |> List.map (fun v -> v * v) da [4; 16].

### 7. Recursividad y algoritmia
Un subprograma es recursivo cuando se llama a sí mismo, directa o indirectamente (A llama a B y B a A). Toda recursión necesita un caso base, que termina sin llamarse, y un caso recursivo que reduzca el problema hacia el caso base; sin caso base la recursión es infinita y desborda la pila.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fib(n) = fib(n−1) + fib(n−2), con fib(1) = fib(2) = 1 | 1 | 1 | 2 | 3 | 5 | 8 | 13 |
| n! = n · (n−1)!, con 0! = 1 | 1 | 2 | 6 | 24 | 120 | 720 | 5040 |

- Pregunta del INAP: la función secuencia(n) que devuelve 1 si n es 1 o 2 y si no secuencia(n−1)+secuencia(n−2) es Fibonacci; para obtener 8 hay que pasarle 6.
- Recursión de cola: la llamada recursiva es la última operación; algunos compiladores la convierten en un bucle. Toda recursión puede transformarse en iteración (con una pila explícita si hace falta).
- Ventajas de la recursión: código más claro para problemas recursivos por naturaleza (árboles, Torres de Hanói, divide y vencerás). Inconvenientes: más memoria y llamadas (Fibonacci recursivo ingenuo es exponencial; con memorización o programación dinámica pasa a lineal).
- Estrategias algorítmicas: voraz o greedy (en cada paso toma la decisión que parece mejor en ese momento, sin volver atrás; no siempre da el óptimo), divide y vencerás (divide en subproblemas, los resuelve y combina: mergesort, quicksort, búsqueda binaria), programación dinámica (guarda resultados de subproblemas que se repiten), vuelta atrás o backtracking (prueba alternativas y retrocede) y ramificación y poda.
- Complejidad (notación O grande): O(1) constante, O(log n) logarítmica, O(n) lineal, O(n log n), O(n²) cuadrática, O(2ⁿ) exponencial.

### 8. Estructura de un programa, diseño modular y calidad del código
| Acoplamiento (de mejor a peor) | Se produce cuando… |
| --- | --- |
| De datos | Los módulos se comunican solo con parámetros de datos simples (el deseable) |
| De marca o estampado | Se pasa una estructura completa (registro) aunque solo se use una parte |
| De control | Un módulo pasa a otro un indicador (flag) que dirige su lógica interna |
| Externo | Comparten un formato, protocolo o dispositivo externo |
| Común (global) | Varios módulos comparten una estructura global de datos |
| De contenido | Un módulo accede o modifica directamente el interior de otro (el peor) |

- Estructura clásica: cabecera o identificación, bloque de declaraciones (constantes, tipos, variables, importaciones), bloque de instrucciones (entrada de datos, proceso o control con las estructuras condicionales e iterativas, y salida de resultados) y subprogramas. En Java: package, import, clase y método main(String[] args); en C: #include, declaraciones y int main(); en Python: imports, definiciones y el bloque if __name__ == "__main__":.
- Programación modular: dividir el programa en módulos con una función clara y una interfaz definida. Se busca máxima cohesión (todo el módulo trabaja para un único fin) y mínimo acoplamiento (poca dependencia entre módulos).
- Ocultación de información (Parnas): cada módulo oculta su implementación y expone solo su interfaz.

### 9. Cohesión, gestión de errores y buenas prácticas
| Cohesión (de mejor a peor) | El módulo agrupa elementos que… |
| --- | --- |
| Funcional | Contribuyen todos a una única tarea bien definida (la deseable) |
| Secuencial | Forman una cadena: la salida de uno es la entrada del siguiente |
| Comunicacional | Trabajan sobre los mismos datos |
| Procedimental | Siguen un orden de ejecución aunque hagan cosas distintas |
| Temporal | Se ejecutan en el mismo momento (por ejemplo, inicialización) |
| Lógica | Hacen cosas parecidas y se elige cuál con un parámetro |
| Coincidental o casual | No tienen relación alguna (la peor) |

- Excepciones en Java: todas heredan de Throwable, que tiene dos ramas: Error (fallos graves de la JVM, como OutOfMemoryError, que no se suelen capturar) y Exception. Las excepciones comprobadas (checked, como IOException) obligan a capturarlas o declararlas con throws; las no comprobadas heredan de RuntimeException (NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException).
- Bloques try / catch / finally: finally se ejecuta siempre. try-with-resources (Java 7+) cierra automáticamente los recursos. En Python: try / except / else / finally y raise; en C#: try / catch / finally y throw.
- Buenas prácticas: nombres significativos, funciones cortas con una única responsabilidad, no repetirse (DRY), mantenerlo simple (KISS), comentarios que expliquen el porqué, pruebas unitarias y análisis estático (tema III.9).
- Programación segura: validar todas las entradas, usar consultas parametrizadas, gestionar errores sin revelar información interna y no dejar credenciales en el código (OWASP, tema III.8 y IV.5).

### 10. Lenguajes y frameworks que más pregunta el tribunal
| Lenguaje o framework | Claves para el examen |
| --- | --- |
| Java | Orientado a objetos, tipado estático, compila a bytecode para la JVM («escribe una vez, ejecuta en cualquier sitio»). Versiones LTS recientes: 17, 21 y 25. Visibilidad: public, protected (clase, subclases y mismo paquete), sin modificador o package-private (mismo paquete) y private (solo la clase) |
| C y C++ | C: estructurado, de nivel medio, punteros y gestión manual de memoria. C++: añade clases, plantillas y sobrecarga de funciones y operadores |
| C# (.NET) | De Microsoft, orientado a objetos, tipado estático, compila a CIL para el CLR. Arrays: int[] a = new[] {1, 2, 3}; ASP.NET Core para web |
| Python | Interpretado, tipado dinámico y fuerte, bloques por sangría, multiparadigma. Web: Django y Flask (y FastAPI). Ciencia de datos e IA: NumPy, pandas, scikit-learn, TensorFlow (import tensorflow as tf), Keras, PyTorch |
| JavaScript y TypeScript | Lenguaje del navegador; Node.js en servidor. TypeScript añade tipado estático y se transpila a JavaScript |
| PHP | Lenguaje de servidor para web; variables con $; concatenación con punto; === compara valor y tipo. Frameworks: Laravel, Symfony |
| Swift y SwiftUI | Swift: lenguaje de Apple, de código abierto, multiplataforma (también Linux y Windows), NO exclusivo de iOS. SwiftUI: framework declarativo para crear interfaces en cualquier dispositivo Apple |
| Kotlin | Lenguaje preferido por Google para Android; interoperable con Java en la JVM |
| Ruby on Rails | Framework web de Ruby basado en el patrón MVC, con «convención sobre configuración» |
| F# | Lenguaje funcional de .NET; let enlaza nombres a valores o funciones, inmutables por defecto |
| COBOL | Orientado a gestión, aún presente en sistemas heredados (mainframe) de la Administración y la banca |
| Go y Rust | Go: de Google, compilado, con concurrencia ligera (goroutines). Rust: seguridad de memoria sin recolector de basura |

### 11. Trazas resueltas: qué imprime este código
Todos los resultados se han obtenido ejecutando el código (Java, Python, Node.js, PHP y C).

| Lenguaje | Expresión | Resultado | Por qué |
| --- | --- | --- | --- |
| Java | -7 / 2 y -7 % 2 | -3 y -1 | La división entera trunca hacia cero |
| Python | -7 // 2 y -7 % 2 | -4 y 1 | // redondea hacia abajo |
| Java | 1 + 2 + "3" + 4 + 5 | 3345 | Suma hasta encontrar la cadena; después concatena |
| Java | (byte) 200 | -56 | byte llega a 127: 200 − 256 |
| Java | (int) -3.9 | -3 | El casting trunca |
| Java | 'a' + 1 | 98 | char se promociona a int |
| Java | Integer.MAX_VALUE + 1 | -2147483648 | Desborda sin avisar |
| JavaScript | "5" + 3 y "5" - 3 | "53" y 2 | + concatena; − convierte a número |
| PHP 8 | 0 == "a" | false | En PHP 7 era true |
| PHP | 7 / 2 e intdiv(7, 2) | 3.5 y 3 | / no trunca en PHP |

- Bucle con saltos: s=0; for (k=0; k<10; k++) { if (k%2==0) continue; if (k>7) break; s+=k; } → suma 1 + 3 + 5 + 7 = 16.
- switch sin break, con d = 2: case 1 imprime 1; case 2 imprime 2; case 3 imprime 3 y tiene break → imprime 23.
- Java, cadenas: con p = "tai", r = "tai" y t = new String("tai"), p == r es true (misma constante), p == t es false y p.equals(t) es true.
- Java, paso de un array: void m(int[] a) { a[0] = 9; a = new int[]{1}; }. Tras llamar a m(x), x[0] vale 9: se modificó el objeto, pero reasignar el parámetro no afecta al original.
- try { return 1; } finally { imprime «finally» } → primero imprime finally y después devuelve 1.
- Postincremento y preincremento, i = 5: y = i++ + ++i → 5 + 7 = 12, e i termina en 7 (en Java; en C es comportamiento indefinido).
- Recursión: r(n) = n si n < 10; si no, n%10 + r(n/10). r(2026) = 6 + 2 + 0 + 2 = 10: suma las cifras.
- Torres de Hanói con n discos: 2ⁿ − 1 movimientos. Con 4, 15.
- Python, alias: a = [1, 2, 3]; b = a; b.append(4) → a también vale [1, 2, 3, 4]. Para copiar: b = a.copy() o a[:].
- Python, parámetro mutable por defecto: def m(l, n=[]): n.append(l); return n. m(1) da [1], pero m(2) da [1, 2]: la lista se crea una sola vez.
- Punteros en C: void s(int *a, int *b) { int t = *a; *a = *b; *b = t; }. s(&x, &y) intercambia x e y. Sin punteros no cambiaría nada.
- char c[] = "Hola" en C ocupa 5 bytes: cuatro letras y el terminador \0.

### 12. Cómo lo pregunta el tribunal
- Primera parte: definiciones (compilador, intérprete, transpilador), tipos primitivos de Java, operadores (^, ===, ==), estructuras de control (do…while), paso de parámetros, cohesión y acoplamiento, y qué lenguaje no es orientado a objetos.
- Supuestos prácticos: fragmentos de código para trazar a mano (bucles, recursión, listas por comprensión en Python, acceso a diccionarios), detectar errores de compilación (equals sobre int), elegir la clase adecuada (StringBuilder, LocalDateTime, Throwable) o el framework o librería (Django, Keras, TensorFlow).
- Método: haz la traza en una tabla con el valor de cada variable en cada vuelta; comprueba el valor final del contador al salir del bucle; fíjate si el enunciado pide la opción INCORRECTA.

### Trampas típicas del tribunal INAP
- Un transpilador NO es «intérprete y compilador a la vez»: traduce de un lenguaje de alto nivel a otro.
- En Java «simple», «String» e «Integer» no son tipos primitivos; los 8 primitivos son byte, short, int, long, float, double, char y boolean.
- En Java, C y C# el operador ^ es XOR, no la potencia: 6^3 = 5.
- do…while se ejecuta al menos una vez; while puede no ejecutarse ninguna.
- Al terminar for (i=1; i<=5; i++) el contador vale 6, no 5.
- Llamar a equals() sobre un int da error de COMPILACIÓN, no de ejecución.
- protected en Java da acceso a la clase, a sus subclases Y a las clases del mismo paquete.
- El acoplamiento por datos globales compartidos es el COMÚN; el de contenido es el peor.
- Se busca ALTA cohesión y BAJO acoplamiento (no al revés).
- Swift no es exclusivo de iOS: es de código abierto y multiplataforma.
- Pascal no es orientado a objetos; Smalltalk, Java, C++ y C# sí.
- === en PHP compara valor y tipo; == convierte tipos antes de comparar.
- En Python el bloque se marca con la sangría, no con llaves ni con end.
- Un algoritmo voraz no garantiza siempre la solución óptima.
- La clase raíz de las excepciones Java es Throwable, no Exception.
- En Python, lista[1:3] no incluye el elemento de índice 3.
- -7 entre 2 da -3 en Java y C, pero -7 // 2 da -4 en Python.
- En Java, dos cadenas con el mismo texto pueden no ser ==: se comparan con equals().
- case con flecha (->) no necesita break; con dos puntos, sí.
- En C, salirse de un array no lanza ningún error.

### Flashcards de memorización rápida
- **P:** Compilador, intérprete y transpilador **R:** Compilador: traduce todo antes de ejecutar. Intérprete: traduce y ejecuta línea a línea. Transpilador: de un lenguaje de alto nivel a otro.
- **P:** Los 8 tipos primitivos de Java **R:** byte, short, int, long, float, double, char y boolean.
- **P:** 6 ^ 3 en Java **R:** 5 (XOR bit a bit: 110 ^ 011 = 101).
- **P:** Diferencia entre while y do…while **R:** do…while evalúa la condición al final: se ejecuta al menos una vez.
- **P:** Paso por valor y por referencia **R:** Valor: copia, parámetro de entrada. Referencia: dirección, parámetro de entrada/salida.
- **P:** Elementos de una función recursiva **R:** Caso base (termina) y caso recursivo que se acerca al caso base.
- **P:** fib(6) **R:** 8 (1, 1, 2, 3, 5, 8).
- **P:** Acoplamiento común **R:** Varios módulos comparten una estructura global de datos.
- **P:** Cohesión ideal **R:** Funcional: todo el módulo realiza una única tarea.
- **P:** Clase Java para concatenar muchas cadenas **R:** StringBuilder (StringBuffer si hace falta sincronización).
- **P:** Clase Java para fecha y hora a la vez **R:** LocalDateTime (paquete java.time).
- **P:** Raíz de las excepciones en Java **R:** Throwable (ramas Error y Exception).
- **P:** === en PHP **R:** Verdadero si ambos valores son iguales y del mismo tipo.
- **P:** Algoritmo voraz (greedy) **R:** Toma en cada paso la decisión que parece mejor en ese momento, sin volver atrás.
- **P:** [a*a for a in [3, 2, 1] if a > 1] **R:** [9, 4].
- **P:** 1 + 2 + "3" en Java **R:** "33": suma primero y concatena después.
- **P:** -7 / 2 en Java y -7 // 2 en Python **R:** -3 y -4.
- **P:** Movimientos de las Torres de Hanói con n discos **R:** 2ⁿ − 1.
- **P:** ¿Qué ocurre al omitir break en un switch de C#? **R:** Error de compilación.

### Preguntas oficiales reales INAP 2019-2025 (26 preguntas)
1. **[2025]** En diseño modular de software, ¿qué tipo de acoplamiento se produce cuando varios módulos comparten una estructura global de datos?
   - **Respuesta correcta:** Acoplamiento común.
   - **Clave:** El acoplamiento común se da cuando varios módulos comparten datos globales. El de datos (pasar solo parámetros simples) es el mejor y el de contenido (un módulo modifica el interior de otro), el peor.
2. **[2024]** Para las variables a=1, b=2, c=3, d=1 ¿cuál es la operación lógica que da un resultado true?
   - **Respuesta correcta:** Not (a==c) and (c>b)
   - **Clave:** Con a=1, b=2, c=3 y d=1: not(1==3) es verdadero y (3>2) es verdadero, así que la c) da true. En a) la segunda parte es falsa, en b) la primera es falsa y en d) not(1>=1) es falso.
3. **[2024]** Señale la respuesta correcta en relación con las funciones y los procedimientos:
   - **Respuesta correcta:** Los parámetros por referencia se pueden emplear como parámetros de entrada/salida.
   - **Clave:** Los parámetros por referencia permiten modificar la variable del llamante, así que sirven de entrada/salida. El paso por valor es el que envía una copia; los procedimientos no devuelven valor, por lo que no van dentro de expresiones ni necesitan return.
4. **[2024]** Suponga el siguiente programa escrito en un lenguaje de programación estándar:
integer x=0; while x<100 do (x=x+1; print x; x=x-1;)
   - **Respuesta correcta:** Este programa es un bucle infinito.
   - **Clave:** En cada vuelta x pasa a 1, se imprime 1 y vuelve a 0, así que la condición x<100 siempre se cumple: bucle infinito que imprime 1.
5. **[2024]** Señale la respuesta correcta:
   - **Respuesta correcta:** SwiftUI es un framework que facilita la creación de aplicaciones para cualquier dispositivo Apple.
   - **Clave:** SwiftUI es el framework declarativo de Apple para crear interfaces en todos sus dispositivos. Xcode sirve para todas las plataformas de Apple, Xcode Cloud es su servicio de CI/CD y el iOS SDK es solo para iOS.
6. **[2023]** Cuál de las siguientes afirmaciones es FALSA:
   - **Respuesta correcta:** Un transpilador es un programa que hace de intérprete y de compilador al mismo tiempo.
   - **Clave:** La afirmación falsa es la c): un transpilador es un compilador de código fuente a código fuente, por ejemplo de TypeScript a JavaScript. No es un intérprete y compilador a la vez.
7. **[2023]** C++ permite especificar más de una función con el mismo nombre en el mismo ámbito. ¿Cómo se denominan estas funciones?
   - **Respuesta correcta:** Funciones sobrecargadas.
   - **Clave:** La sobrecarga de funciones permite definir varias funciones con el mismo nombre en el mismo ámbito, siempre que sus parámetros sean distintos.
8. **[2023]** Indica, de las siguientes afirmaciones, cuál es verdadera:
   - **Respuesta correcta:** Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde cada elemento se almacena de forma consecutiva en memoria.
   - **Clave:** Un array guarda elementos del mismo tipo en posiciones de memoria consecutivas. El bytecode de Java es un código intermedio para la JVM, no código máquina, C++ es un lenguaje de tercera generación y esa declaración del array es válida.
9. **[2019]** En el lenguaje C++, si hablamos de un bucle con estructura do…while:
   - **Respuesta correcta:** Se ejecuta una vez antes de evaluar la condición del bucle.
   - **Clave:** do…while ejecuta el cuerpo una vez y después evalúa la condición, así que se ejecuta como mínimo una vez. while evalúa la condición antes de ejecutar.
10. **[2019]** En JAVA, siendo x=6 e y=3 (ambas variables de tipo int), la operación x^y da como resultado:
   - **Respuesta correcta:** 5
   - **Clave:** En Java, ^ es el operador XOR bit a bit, no la potencia: 6 (110) XOR 3 (011) = 101 = 5. Para calcular potencias se usa Math.pow(6, 3) = 216.
11. **[2019]** Indique, de entre las siguientes afirmaciones, cuál es relativa a Ruby on Rails (RoR):
   - **Respuesta correcta:** Es un framework de desarrollo de aplicaciones web basado en el patrón MVC.
   - **Clave:** Ruby on Rails es un framework de aplicaciones web en Ruby basado en el patrón MVC, creado por David Heinemeier Hansson. Ruby es un lenguaje creado por Yukihiro Matsumoto.
12. **[2019]** En una sentencia "if" en el lenguaje de programación Python, ¿cómo se identifica el bloque de código a ejecutar si la condición se cumple?
   - **Respuesta correcta:** Cada línea del bloque debe estar precedida por el mismo número de espacios en blanco, con la misma sangría.
   - **Clave:** Python delimita los bloques con la indentación: tras los dos puntos del if, todas las líneas del bloque llevan la misma sangría (por convención, 4 espacios).
13. **[2018]** ¿Cuál de las siguientes opciones NO representa un tipo de datos primitivo de Java?
   - **Respuesta correcta:** simple.
   - **Clave:** Los tipos primitivos de Java son byte, short, int, long, float, double, char y boolean; simple no existe.
14. **[2018]** En Java, una variable definida con el modificador de acceso protected, es accesible:
   - **Respuesta correcta:** Desde la clase en la que se ha definido, sus subclases, y desde las clases dentro del mismo paquete.
   - **Clave:** En Java, protected da acceso desde la propia clase, sus subclases y las clases del mismo paquete.
15. **[2018]** En Python 3.7, indique qué resultado se obtiene al ejecutar print("Java"*4+"Linux")
   - **Respuesta correcta:** JavaJavaJavaJavaLinux
   - **Clave:** En Python, una cadena multiplicada por un entero se repite: "Java"*4 + "Linux" = "JavaJavaJavaJavaLinux".
16. **[2018]** En Java, el operador == es:
   - **Respuesta correcta:** Un operador relacional.
   - **Clave:** == es un operador relacional (de igualdad). En objetos compara referencias; para comparar su contenido se usa equals().
17. **[2025]** ¿Cómo se llama el bloque de un programa donde se incluyen instrucciones iterativas?
   - **Respuesta correcta:** Control.
   - **Clave:** Según la plantilla oficial, las instrucciones iterativas (bucles) forman parte del bloque de control del programa, junto con las condicionales.
18. **[2025]** El slice de un array es:
   - **Respuesta correcta:** Una subestructura del array.
   - **Clave:** Un slice es una porción o subestructura de un array, delimitada por un índice de inicio y otro de fin; por ejemplo, lista[1:3] en Python o arr.slice(1, 3) en JavaScript.
19. **[2024]** Señale la respuesta INCORRECTA sobre el lenguaje Swift:
   - **Respuesta correcta:** Se utiliza exclusivamente para la construcción de aplicaciones para iOS.
   - **Clave:** La afirmación incorrecta es la c): Swift sirve para iOS, pero también para macOS, watchOS, tvOS, visionOS, Linux y servidor. Es de Apple y tiene licencia Apache 2.0.
20. **[2024]** Suponga el siguiente programa escrito en un lenguaje de programación estándar:
integer x=0; while x<100 do (x=x+1; print x; x=x-1;)
   - **Respuesta correcta:** Este programa es un bucle infinito.
   - **Clave:** En cada vuelta x pasa a 1, se imprime 1 y vuelve a 0, así que la condición x<100 siempre se cumple: bucle infinito que imprime 1.
21. **[2024]** Indique la respuesta correcta respecto al lenguaje de programación F#:
   - **Respuesta correcta:** La palabra clave let enlaza un nombre a un valor o función.
   - **Clave:** En F#, let enlaza un nombre a un valor o a una función, que son inmutables por defecto; para hacerlos mutables se usa let mutable. sbyte es un entero de 8 bits con signo y los comentarios multilínea van entre (* y *).
22. **[2022]** Indique, de las siguientes afirmaciones, cuál es verdadera:
   - **Respuesta correcta:** Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde cada elemento se almacena de forma consecutiva en memoria.
   - **Clave:** Un array guarda elementos del mismo tipo en posiciones de memoria consecutivas. El bytecode de Java es un código intermedio para la JVM, no código máquina, C++ es un lenguaje de tercera generación y esa declaración del array es válida.
23. **[2019]** En el lenguaje C++, si hablamos de un bucle con estructura do…while:
   - **Respuesta correcta:** Se ejecuta una vez antes de evaluar la condición del bucle.
   - **Clave:** do…while ejecuta el cuerpo una vez y después evalúa la condición, así que se ejecuta como mínimo una vez. while evalúa la condición antes de ejecutar.
24. **[2018]** Cuál de los siguientes NO es un lenguaje de programación orientado a objetos:
   - **Respuesta correcta:** Pascal
   - **Clave:** Pascal es un lenguaje estructurado (procedimental), no orientado a objetos; su extensión Object Pascal (Delphi) sí lo es. C++, Objective-C y Oz admiten orientación a objetos.
25. **[2018]** En PHP el operador de comparación ' === ' entre dos valores devuelve TRUE si:
   - **Respuesta correcta:** Si ambos valores son iguales y son del mismo tipo.
   - **Clave:** En PHP, === es la igualdad estricta: devuelve true si los valores son iguales y del mismo tipo. == compara después de convertir los tipos.
26. **[2018]** En el contexto del lenguaje C de ANSI, indique cuales serían los valores de "i" y "s" a la salida del siguiente bucle:
int n,i,s; s=1;n=5; for (i=1; i<=n; i++) { s=s*i;}
   - **Respuesta correcta:** i=6 ; s=120
   - **Clave:** El bucle multiplica s por 1, 2, 3, 4 y 5, así que s = 5! = 120. Termina cuando i vale 6, porque la condición i <= 5 ya es falsa.

## Tema III.3: Lenguajes de interrogación de bases de datos. Estándar ANSI SQL. Procedimientos almacenados. Eventos y disparadores

Es uno de los temas con mayor peso práctico del Bloque III (53 preguntas oficiales entre 2018 y 2025, clave tanto en la 1.ª parte como en el supuesto de Desarrollo). Abarca el estándar ANSI/ISO SQL (hasta ISO/IEC 9075:2023), la clasificación en DDL, DML, DCL y TCL, el orden lógico de evaluación de consultas, combinaciones (JOIN), agregaciones (GROUP BY y HAVING), subconsultas, CTEs y funciones de ventana, gestión de valores NULL, restricciones, vistas e índices, transacciones ACID con los cuatro niveles de aislamiento ANSI, procedimientos almacenados y funciones, disparadores (triggers DML, DDL y LOGON) y eventos programados en los SGBD más habituales de la AGE (Oracle, SQL Server, PostgreSQL y MySQL).

### Ideas clave para el examen
- Sublenguajes SQL: DDL (CREATE, ALTER, DROP, TRUNCATE), DML (SELECT, INSERT, UPDATE, DELETE, MERGE), DCL (GRANT, REVOKE y DENY en T-SQL) y TCL (COMMIT, ROLLBACK, SAVEPOINT).
- Orden lógico de ejecución de una consulta: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/FETCH/TOP. WHERE filtra filas antes de agrupar; HAVING filtra grupos tras GROUP BY.
- DROP elimina tabla y estructura; TRUNCATE (DDL) vacía todas las filas sin WHERE (en Oracle y MySQL hace COMMIT implícito; en SQL Server y PostgreSQL sí se puede deshacer dentro de una transacción); DELETE (DML) borra filas con WHERE, dispara triggers de fila y se puede deshacer con ROLLBACK.
- Niveles de aislamiento ANSI SQL: Read Uncommitted (ninguna protección), Read Committed (evita lectura sucia), Repeatable Read (evita sucia y no repetible) y Serializable (evita también lectura fantasma).
- En SQL Server los triggers son de 3 tipos: DML, DDL y LOGON. Un error no capturado dentro de un trigger cancela y revierte automáticamente la sentencia/transacción que lo disparó.
- En MySQL/MariaDB un evento puntual (ON SCHEDULE AT) se elimina automáticamente al ejecutarse por defecto (ON COMPLETION NOT PRESERVE); para conservarlo hay que indicar ON COMPLETION PRESERVE.
- COUNT(*) cuenta todas las filas incluidos NULL; COUNT(columna) ignora los valores NULL. Con NULL nunca se usa = ni <> sino IS NULL / IS NOT NULL.
- Estándar vigente (diciembre 2026): ISO/IEC 9075:2023 (SQL:2023), que incorpora consultas sobre grafos de propiedades (SQL/PGQ) y mejoras nativas para JSON.

### Normativa y referencias oficiales
- ISO/IEC 9075:2023 · Estándar internacional SQL (SQL:2023) (https://www.iso.org/standard/76583.html)
- PostgreSQL · Documentación oficial de SQL y PL/pgSQL (https://www.postgresql.org/docs/current/sql.html)
- Microsoft Learn · Referencia de Transact-SQL (SQL Server) (https://learn.microsoft.com/es-es/sql/t-sql/language-reference)
- Oracle · Database SQL Language Reference y PL/SQL (https://docs.oracle.com/en/database/oracle/oracle-database/)
- MySQL · Reference Manual (Event Scheduler y Triggers) (https://dev.mysql.com/doc/refman/8.4/en/)

### 1. Fundamentos de SQL y evolución del estándar ANSI/ISO (hasta SQL:2023)
SQL (Structured Query Language) es el lenguaje declarativo estándar para definir, manipular y controlar bases de datos relacionales. El usuario indica QUÉ datos necesita, y el optimizador de consultas del SGBD decide CÓMO obtenerlos (plan de ejecución, índices y algoritmos de combinación).

Estandarizado por ANSI en 1986 e ISO en 1987 (ISO/IEC 9075), ha evolucionado en hitos clave: SQL-92 (JOIN explícitos y niveles de aislamiento), SQL:1999 (CTEs recursivas, triggers y SQL/PSM), SQL:2003 (funciones de ventana y XML), SQL:2011 (tablas temporales), SQL:2016 (soporte JSON) y la edición vigente ISO/IEC 9075:2023 (SQL:2023, junio de 2023), que añade SQL/PGQ (Property Graph Queries) y amplía el tipo y funciones JSON. En la práctica, cada SGBD añade extensiones procedimentales propias: PL/SQL (Oracle), Transact-SQL o T-SQL (SQL Server), PL/pgSQL (PostgreSQL) y SQL/PSM (MySQL/MariaDB).

### 2. Clasificación de sentencias SQL: DDL, DML, DCL y TCL
Saber a qué sublenguaje pertenece cada instrucción es pregunta fija.

| Sublenguaje | Significado | Sentencias principales | Notas de examen |
| --- | --- | --- | --- |
| DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME | Actúa sobre la estructura del esquema (tablas, vistas, índices, restricciones). Suele hacer COMMIT implícito en Oracle/MySQL |
| DML | Data Manipulation Language | SELECT, INSERT, UPDATE, DELETE, MERGE | Consulta y modifica datos. En el examen TAI, SELECT se considera DML (algunos autores lo separan como DQL) |
| DCL | Data Control Language | GRANT, REVOKE, DENY (T-SQL) | Gestiona privilegios y control de acceso. NO define estructuras de tablas |
| TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION | Controla el cierre, reversión total o reversión parcial de transacciones |

- Comparativa clave de borrado: DELETE FROM tabla WHERE ... (DML, borra filas selectivamente, registra en log fila a fila, dispara triggers DELETE, admite ROLLBACK); TRUNCATE TABLE tabla (DDL, vacía toda la tabla de golpe y no admite WHERE; reinicia la identidad en SQL Server, y en PostgreSQL solo con RESTART IDENTITY); DROP TABLE tabla (DDL, destruye los datos y la propia definición de la tabla junto con sus índices y restricciones).
- Privilegios estándar en GRANT (ANSI SQL): SELECT, INSERT, UPDATE, DELETE, REFERENCES, USAGE, EXECUTE. Ojo con distractores inexistentes como «RESOURCES» (preguntado en PI 2018).
- En SQL Server, DENY prevalece sobre GRANT: si un usuario tiene el permiso por un rol y se le deniega directamente, no puede. REVOKE solo retira lo concedido o lo denegado.

### 3. Estructura de SELECT, orden lógico, filtros y lógica trivaluada (NULL)
Aunque la consulta se escribe empezando por SELECT, el motor SQL la evalúa en un orden lógico estricto que explica por qué no puedes usar un alias del SELECT dentro del WHERE pero sí dentro del ORDER BY.

| Orden | Cláusula | Qué hace exactamente |
| --- | --- | --- |
| 1 | FROM / JOIN | Identifica tablas origen y aplica condiciones de enlace ON |
| 2 | WHERE | Filtra FILAS individuales antes de agrupar (NO admite COUNT, SUM, AVG) |
| 3 | GROUP BY | Agrupa las filas supervivientes por las columnas indicadas |
| 4 | HAVING | Filtra GRUPOS ya formados (SÍ admite funciones de agregación) |
| 5 | SELECT / DISTINCT | Proyecta expresiones/columnas, evalúa funciones de ventana y elimina duplicados |
| 6 | ORDER BY | Ordena el resultado final (ASC por defecto, DESC descendente) |
| 7 | LIMIT / FETCH FIRST / TOP | Recorta el número de filas devueltas (paginación con OFFSET) |

- Lógica trivaluada con NULL: NULL representa «valor desconocido o ausente» (no es cero ni cadena vacía). Cualquier comparación con = o <> frente a NULL devuelve UNKNOWN (falso en WHERE). Para comprobar nulos es obligatorio usar IS NULL o IS NOT NULL.
- Funciones de manejo de nulos: COALESCE(a, b, c) devuelve el primer argumento NO NULL (estándar ANSI; equivalentes propietarios: NVL en Oracle, ISNULL en SQL Server, IFNULL en MySQL); NULLIF(a, b) devuelve NULL si a = b y a en caso contrario.
- Operadores de filtro: LIKE usa % (cero o más caracteres) y _ (exactamente un carácter); BETWEEN x AND y es INCLUSIVO en ambos extremos; IN (lista) equivale a múltiples OR.
- Limitación de filas por SGBD: estándar ANSI y Oracle 12c+ → FETCH FIRST 10 ROWS ONLY; PostgreSQL/MySQL → LIMIT 10 OFFSET 20; SQL Server → SELECT TOP(10) ... ORDER BY ... (preguntado en supuesto 2025 Extraordinario).
- CASE convierte códigos en texto dentro de una consulta. Forma simple: CASE forma WHEN 'L' THEN 'Ingreso Libre' WHEN 'P' THEN 'Promoción Interna' ELSE 'Sin dato' END AS FormaAcceso (preguntado). Forma buscada: CASE WHEN nota >= 5 THEN 'Apto' ELSE 'No apto' END. Termina en END; sin ELSE, lo que no coincide da NULL. Es estándar ANSI; IIF(condición, a, b) es propio de SQL Server.

### 4. Combinaciones de tablas (JOIN) y operadores de conjuntos
En el modelo relacional normalizado los datos están repartidos en varias tablas relacionadas por claves primarias y ajenas. Las cláusulas JOIN reconstruyen la información combinando filas.

| Tipo de JOIN | Filas que devuelve | Caso típico |
| --- | --- | --- |
| INNER JOIN | Solo las filas que tienen coincidencia en ambas tablas | Alumnos que tienen al menos una matrícula activa |
| LEFT [OUTER] JOIN | Todas las filas de la tabla izquierda + las coincidentes de la derecha (NULL si no hay) | Todos los departamentos, aunque no tengan empleados; añadiendo WHERE b.id IS NULL se obtiene el anti-join |
| RIGHT [OUTER] JOIN | Todas las de la derecha + coincidentes de la izquierda | Simétrico al LEFT JOIN |
| FULL [OUTER] JOIN | Todas las filas de ambas tablas, rellenando con NULL donde no haya pareja | Conciliación de dos listas incompletas |
| CROSS JOIN | Producto cartesiano (N × M filas, sin cláusula ON) | Generar todas las combinaciones posibles |
| SELF JOIN | Una tabla combinada consigo misma mediante alias distintos | Jerarquía empleado → jefe en la misma tabla |

- Operadores de conjuntos (exigen igual número de columnas y tipos compatibles): UNION (une y ELIMINA duplicados, más costoso), UNION ALL (une y CONSERVA todos los duplicados, más rápido), INTERSECT (filas presentes en ambas consultas) y EXCEPT (en Oracle se llama MINUS: filas de la primera que no están en la segunda).

### 5. Agregación, subconsultas, CTEs y funciones de ventana
Las funciones de agregación (COUNT, SUM, AVG, MIN, MAX) colapsan múltiples filas en un solo valor por grupo. Regla de oro ANSI SQL: toda columna que aparezca en el SELECT fuera de una función de agregación debe figurar en la cláusula GROUP BY (o depender de una clave que esté en él, matiz que admite PostgreSQL).

- Diferencia COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col): COUNT(*) cuenta filas totales; COUNT(col) cuenta solo filas donde col NO es NULL; COUNT(DISTINCT col) cuenta valores distintos no nulos.
- Subconsultas: pueden ir en SELECT (escalares), FROM (tablas derivadas) o WHERE/HAVING (con IN, ANY/SOME, ALL, EXISTS). Una subconsulta correlacionada referencia columnas de la consulta externa y se evalúa por fila (EXISTS suele ser más eficiente que IN cuando hay nulos o grandes volúmenes).
- CTEs (Common Table Expressions, cláusula WITH): definen consultas temporales con nombre que mejoran la legibilidad; WITH RECURSIVE permite recorrer árboles y jerarquías (organigramas, listas de materiales).
- Funciones de ventana (OVER (PARTITION BY ... ORDER BY ...)): calculan agregados o rankings SIN colapsar las filas. Diferencia clásica: ROW_NUMBER() numera 1,2,3,4 sin empates; RANK() en empate deja hueco (1,2,2,4); DENSE_RANK() no deja hueco (1,2,2,3). También LAG() y LEAD() acceden a filas anterior/siguiente.

### 6. DDL avanzado: restricciones, vistas, secuencias e índices
La integridad de los datos se impone en el propio SGBD mediante restricciones declarativas (constraints), tanto al crear la tabla (CREATE TABLE) como posteriormente (ALTER TABLE ... ADD CONSTRAINT).

| Objeto / Restricción | Sintaxis / Función | Detalle clave |
| --- | --- | --- |
| PRIMARY KEY | Identifica de forma única cada fila | Implica UNIQUE + NOT NULL; solo una por tabla (puede ser compuesta) |
| FOREIGN KEY | Integridad referencial hacia una PK o UNIQUE | Acciones referenciales: ON DELETE/UPDATE CASCADE, SET NULL, SET DEFAULT, RESTRICT / NO ACTION |
| UNIQUE | Impide valores duplicados (ej. DNI) | ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni); |
| CHECK / NOT NULL / DEFAULT | Integridad de dominio | CHECK (salario > 0) valida condiciones por fila |
| Vista (VIEW) | Consulta SELECT almacenada como tabla virtual | No almacena datos (salvo vistas materializadas); simplifica consultas y restringe columnas/filas por seguridad |
| Índices | Estructuras auxiliares (B-Tree, Hash, Bitmap) | Aceleran SELECT/WHERE/JOIN/ORDER BY pero penalizan INSERT/UPDATE/DELETE y ocupan espacio. Índice agrupado (clustered) determina el orden físico de la tabla (máx. 1) |

- Identidades y secuencias: estándar ANSI GENERATED ALWAYS/BY DEFAULT AS IDENTITY; en SQL Server IDENTITY(1,1) y comando DBCC CHECKIDENT('Tabla', RESEED, n) para comprobar o reajustar el contador de identidad (preguntado en supuesto 2025 Extraordinario); en Oracle/PostgreSQL CREATE SEQUENCE.

### 7. Transacciones ACID y niveles de aislamiento ANSI SQL
Una transacción es una unidad lógica de trabajo que agrupa una o más operaciones DML y debe cumplir las cuatro propiedades ACID: Atomicidad (se ejecuta entera o no se ejecuta nada), Consistencia (lleva la BD de un estado válido a otro cumpliendo todas las restricciones), Aislamiento (las transacciones concurrentes no interfieren entre sí) y Durabilidad (una vez hecho COMMIT, los cambios persisten incluso tras un corte eléctrico).

El control transaccional usa COMMIT (confirma), ROLLBACK (deshace toda la transacción) y SAVEPOINT nombre + ROLLBACK TO SAVEPOINT nombre (deshace solo hasta un punto intermedio dentro de la transacción, preguntado en TAI 2019).

| Nivel de aislamiento ANSI SQL | Lectura sucia (Dirty Read) | Lectura no repetible | Lectura fantasma (Phantom) |
| --- | --- | --- | --- |
| READ UNCOMMITTED | Posible | Posible | Posible |
| READ COMMITTED (defecto Oracle/PostgreSQL/SQL Server) | Evitada | Posible | Posible |
| REPEATABLE READ (defecto MySQL InnoDB) | Evitada | Evitada | Posible (en estándar ANSI) |
| SERIALIZABLE | Evitada | Evitada | Evitada |

- Definición exacta de las 3 anomalías: Lectura sucia = leer datos modificados por otra transacción aún NO confirmada (si hace ROLLBACK, leíste datos que nunca existieron); Lectura no repetible = leer la misma fila dos veces en la misma transacción y obtener valores distintos porque otra transacción la modificó y confirmó entre medias; Lectura fantasma = repetir una consulta con rango WHERE y que aparezcan/desaparezcan filas nuevas insertadas/borradas y confirmadas por otra transacción.
- Mayor aislamiento implica menor concurrencia (más bloqueos o sobrecarga MVCC). En entornos de alta concurrencia donde se exige evitar lecturas no repetibles sin bloquear todo como Serializable, se elige Repeatable Read.

### 8. Procedimientos almacenados y funciones
Un procedimiento almacenado (stored procedure) es un bloque de código SQL y lógica procedimental (variables, bucles, condicionales, cursores, manejo de excepciones) compilado y guardado en el propio SGBD. Aporta reutilización, encapsulación de reglas de negocio, menor tráfico de red y control granular de permisos (se puede conceder EXECUTE sobre el procedimiento sin dar acceso directo a las tablas).

En SQL Server (preguntado literalmente en 2025 Extraordinario) existen cuatro tipos de procedimientos almacenados: definidos por el usuario, temporales (locales #proc y globales ##proc en tempdb), de sistema (prefijo sp_ en master) y extendidos (DLL externas, obsoletos frente a CLR).

| Característica | Procedimiento almacenado | Función almacenada |
| --- | --- | --- |
| Invocación | CALL proc(...) (ANSI/MySQL/PG) · EXEC proc ... (SQL Server) | Dentro de expresiones SQL (SELECT fn(col) FROM ...) |
| Valor de retorno | Opcional (parámetros OUT / INOUT o conjuntos de resultados) | Obligatorio devolver un único valor (o tabla en funciones con valores de tabla) |
| Modificación de datos / TCL | Permite INSERT/UPDATE/DELETE y COMMIT/ROLLBACK | Restringida normalmente a cálculos sin efectos secundarios en consultas |

- Modos de parámetros: IN (entrada, por defecto), OUT (salida) e INOUT (entrada/salida).
- Regla de llamada en SQL Server (preguntada en TAI 2018): si un parámetro se pasa por nombre (EXEC getEmployees @LastName = N'Rojas', ...), TODOS los parámetros posteriores también deben pasarse por nombre; mezclar uno nombrado seguido de uno posicional produce error de sintaxis.
- Cursores: permiten recorrer fila a fila el conjunto resultado de una consulta dentro de un procedimiento (DECLARE → OPEN → FETCH → CLOSE). Deben evitarse cuando una operación basada en conjuntos (UPDATE/JOIN) resuelve lo mismo más rápido.
- PreparedStatement (JDBC) y sentencias parametrizadas: precompilan el plan de ejecución para ejecutar muchas veces la misma consulta con distintos valores y constituyen la defensa principal contra SQL Injection.

### 9. Disparadores (Triggers): tipos, momentos y comportamiento transaccional
Un disparador o trigger es un procedimiento especial asociado a una tabla, vista o evento del servidor que el SGBD ejecuta AUTOMÁTICAMENTE cuando ocurre un suceso concreto. Sirve para auditoría, validación compleja de reglas de negocio, mantenimiento de columnas derivadas o sincronización de tablas.

| Dimensión del trigger | Opciones | Uso habitual |
| --- | --- | --- |
| Momento de disparo | BEFORE · AFTER · INSTEAD OF (sobre vistas) | BEFORE para validar o modificar datos antes de grabar; AFTER para auditoría y propagación; INSTEAD OF para hacer actualizable una vista compleja. SQL Server NO tiene BEFORE: solo AFTER (o su sinónimo FOR) e INSTEAD OF |
| Evento DML | INSERT · UPDATE [OF col] · DELETE | CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento FOR EACH ROW ... |
| Granularidad | FOR EACH ROW (por fila) · FOR EACH STATEMENT (por sentencia) | FOR EACH ROW da acceso a los valores OLD y NEW de cada tupla |
| Tipos en SQL Server | DML · DDL · LOGON | DML (datos en tabla/vista), DDL (CREATE/ALTER/DROP en BD o servidor), LOGON (al iniciar sesión) |

- Referencias a valores: en ANSI/Oracle/PostgreSQL/MySQL se accede a :OLD / OLD (valor anterior en UPDATE/DELETE) y :NEW / NEW (valor nuevo en INSERT/UPDATE). En SQL Server se usan las tablas virtuales INSERTED y DELETED.
- Regla transaccional crítica (preguntada en TAI 2024): el trigger se ejecuta dentro de la MISMA transacción que la sentencia disparadora; un error no controlado durante la ejecución del trigger cancela y revierte automáticamente la operación original.
- Riesgos de los triggers: lógica oculta difícil de depurar, triggers en cascada o recursivos (bucles infinitos) y degradación de rendimiento en cargas masivas.

### 10. Eventos programados (Event Scheduler y trabajos en SGBD)
Mientras un trigger reacciona a un cambio en los datos (evento de BD), un evento programado se dispara por TIEMPO (una fecha/hora puntual o un intervalo periódico), de forma similar a cron en Linux pero gestionado internamente por el SGBD para tareas de mantenimiento, purgado de históricos, refresco de agregados o estadísticas.

- MySQL / MariaDB (Event Scheduler): requiere activar event_scheduler = ON. Sintaxis: CREATE EVENT nombre ON SCHEDULE AT '2026-12-31 23:59:00' (puntual) o ON SCHEDULE EVERY 1 DAY STARTS ... ENDS ... DO <sentencia>.
- Trampa clásica de examen (PI 2024): en MySQL, por defecto un evento puntual tiene la cláusula ON COMPLETION NOT PRESERVE, lo que significa que una vez ejecutado se ELIMINA AUTOMÁTICAMENTE (no hay que borrarlo manualmente). Si deseas conservar su definición tras ejecutarse, debes especificar ON COMPLETION PRESERVE.
- Equivalentes en otros SGBD: en Oracle se utiliza el paquete DBMS_SCHEDULER (sustituto moderno de DBMS_JOB); en SQL Server, el servicio SQL Server Agent (Jobs); en PostgreSQL, extensiones como pg_cron.

### 11. Diferencias prácticas entre Oracle, SQL Server, PostgreSQL y MySQL
Los supuestos de Desarrollo usan sentencias de los cuatro SGBD.

| Operación | ANSI / PostgreSQL | SQL Server (T-SQL) | Oracle | MySQL |
| --- | --- | --- | --- | --- |
| Limitar a 10 filas | LIMIT 10 / FETCH FIRST 10 ROWS ONLY | SELECT TOP(10) ... | FETCH FIRST 10 ROWS ONLY (12c+) | LIMIT 10 |
| Concatenar cadenas | // o CONCAT() | + o CONCAT() | // o CONCAT() | CONCAT() |
| Sustituir NULL | COALESCE(a, b) | COALESCE / ISNULL(a, b) | COALESCE / NVL(a, b) | COALESCE / IFNULL(a, b) |
| Fecha actual | CURRENT_TIMESTAMP / NOW() | GETDATE() / SYSDATETIME() | SYSDATE / SYSTIMESTAMP | NOW() / CURRENT_TIMESTAMP |
| Crear usuario | CREATE USER u WITH PASSWORD '...' | CREATE LOGIN / CREATE USER | CREATE USER u IDENTIFIED BY pwd | CREATE USER 'u'@'h' IDENTIFIED BY '...' |
| Tabla sin FROM | SELECT 1+1; | SELECT 1+1; | SELECT 1+1 FROM DUAL; (hasta 21c; opcional en 23ai) | SELECT 1+1; |

- En MySQL y MariaDB, || es por defecto el operador lógico OR: 'a' || 'b' devuelve 0. Para concatenar, CONCAT(). Si un argumento es NULL, CONCAT devuelve NULL.
- 5/2 da 2 en PostgreSQL y SQL Server (división entera), y 2.5 en MySQL y Oracle.
- Importar un CSV en MySQL: LOAD DATA LOCAL INFILE 'inscripciones.csv' INTO TABLE Inscripcion FIELDS TERMINATED BY ';' LINES TERMINATED BY '\n' IGNORE 1 ROWS; (preguntado). LOCAL: el fichero está en el cliente. IGNORE 1 ROWS salta la cabecera. En PostgreSQL se usa COPY (o \copy en psql); en SQL Server, BULK INSERT o bcp; en Oracle, SQL*Loader.
- Secuencias en Oracle: CREATE SEQUENCE seq_matricula START WITH 1 INCREMENT BY 1; y se usa con seq_matricula.NEXTVAL (preguntado).

### 12. Consultas resueltas paso a paso
Datos: DEP(id, nom) con 1 TIC, 2 RRHH y 3 Legal. EMP(id, nom, sal, dep, jefe) con Ana (3000, dep 1, sin jefe), Luis (2000, dep 1, jefe Ana), Eva (2000, dep 2, jefe Ana), Juan (salario NULL, dep 2, jefe Eva) y Sara (1500, dep NULL, jefe Luis). Resultados obtenidos en PostgreSQL 16.

| Consulta | Filas o valor | Por qué |
| --- | --- | --- |
| EMP INNER JOIN DEP | 4 | Sara no tiene departamento |
| EMP LEFT JOIN DEP | 5 | Aparece Sara con NULL |
| EMP RIGHT JOIN DEP | 5 | Aparece Legal con NULL |
| EMP FULL JOIN DEP | 6 | Las 4 parejas, más Sara y Legal |
| EMP CROSS JOIN DEP | 15 | 5 × 3 |
| COUNT(*) · COUNT(sal) · COUNT(DISTINCT sal) | 5 · 4 · 3 | El NULL de Juan no cuenta; 2000 se repite |
| AVG(sal) | 2125 | 8500 / 4: ignora el NULL |
| AVG(COALESCE(sal, 0)) | 1700 | 8500 / 5 |
| dep de EMP UNION id de DEP · UNION ALL | 4 · 8 | UNION quita repetidos (y cuenta un solo NULL) |

- NOT IN con NULL, la trampa más peligrosa: SELECT … FROM DEP WHERE id NOT IN (SELECT dep FROM EMP) devuelve CERO filas, porque la subconsulta contiene un NULL. Con NOT EXISTS sí aparece Legal.
- LEFT JOIN anulado: DEP LEFT JOIN EMP … WHERE EMP.sal > 1800 da 3 filas y pierde Legal, porque el WHERE elimina los NULL. Con la condición en el ON … AND EMP.sal > 1800 da 4 y Legal se conserva.
- Departamentos con su número de empleados, incluidos los vacíos: LEFT JOIN y COUNT(e.id). Legal da 0. Con COUNT(*) daría 1, porque cuenta la fila de NULL.
- HAVING: GROUP BY d.nom HAVING SUM(sal) > 2500 → solo TIC (5000). RRHH suma 2000.
- Ventana ORDER BY sal DESC con WHERE sal IS NOT NULL: Ana, Luis, Eva y Sara → ROW_NUMBER 1, 2, 3, 4; RANK 1, 2, 2, 4; DENSE_RANK 1, 2, 2, 3. Sin ese WHERE, Juan (NULL) saldría el PRIMERO en PostgreSQL y Oracle, que al ordenar tratan NULL como el valor más alto; en MySQL y SQL Server, el último. PostgreSQL y Oracle permiten elegirlo con NULLS FIRST o NULLS LAST.
- Jerarquía con WITH RECURSIVE desde quien no tiene jefe: Ana nivel 1; Luis y Eva, nivel 2; Juan y Sara, nivel 3.
- SAVEPOINT: UPDATE de Ana, SAVEPOINT a, DELETE de Sara, ROLLBACK TO a, COMMIT → el UPDATE se conserva y Sara sigue en la tabla.
- Trigger BEFORE UPDATE que lanza una excepción si el salario baja: el UPDATE falla y el salario queda como estaba.
- DML que ha caído: INSERT INTO Cuerpo (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar'); UPDATE Ejercicio SET Duracion = Duracion * 1.1 (sube un 10 % en TODAS las filas si no hay WHERE); DELETE FROM tabla WHERE …. Para eliminar la tabla entera, DROP TABLE; ERASE TABLE no existe.

### 13. Funciones que se piden calcular
| Expresión | Resultado | Detalle |
| --- | --- | --- |
| LENGTH('Corporate') | 9 | LEN() en SQL Server |
| SUBSTR('Corporate', 2, 3) | orp | Empieza en 1, no en 0; toma 3 caracteres |
| INSTR('Corporate Floor', 'or', 3, 2) | 14 | Oracle: desde la posición 3, segunda aparición (preguntado) |
| ROUND(15.75, 1) · TRUNC(15.79, 1) | 15.8 · 15.7 | TRUNC corta sin redondear |
| MOD(17, 5) | 2 | Resto |
| COALESCE(NULL, NULL, 'x') | x | Primer valor no nulo |
| NULLIF(5, 5) | NULL | Útil para evitar dividir entre cero: a / NULLIF(b, 0) |
| NULL = NULL | NULL | Desconocido, ni verdadero ni falso |
| 'ab' LIKE 'a_b' · 'ab' LIKE 'a%b' | falso · verdadero | _ exige un carácter; % admite ninguno |

- 5 BETWEEN 5 AND 10 es verdadero: entre 1 y 20 hay 6 enteros que cumplen BETWEEN 5 AND 10.
- Alias en el WHERE: SELECT nom AS n FROM emp WHERE n = 'Ana' da error, porque el WHERE se evalúa antes que el SELECT.

### 14. Subtotales, insertar o actualizar, fechas y permisos: lo que faltaba
Sentencias habituales que cambian de nombre según el gestor. Las de PostgreSQL están ejecutadas.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Subtotales por provincia y total general | GROUP BY ROLLUP (prov, anio) | ROLLUP sube por la jerarquía: (prov, anio), (prov) y total. CUBE da todas las combinaciones. En las filas de subtotal, la columna sale NULL |
| Solo las agrupaciones que se indiquen | GROUP BY GROUPING SETS ((prov), (anio), ()) | El paréntesis vacío es el total general |
| Insertar y, si la clave ya existe, actualizar | PostgreSQL: INSERT … ON CONFLICT (id) DO UPDATE SET stock = p.stock + EXCLUDED.stock. MySQL: INSERT … ON DUPLICATE KEY UPDATE | EXCLUDED es la fila que se intentaba insertar. En el estándar, Oracle y SQL Server se usa MERGE |
| Unir varios valores en un solo texto | STRING_AGG(nom, ', ') en PostgreSQL y SQL Server; LISTAGG en Oracle; GROUP_CONCAT en MySQL | Es una función de agregación: una fila por grupo |
| Dar formato a una fecha | TO_CHAR(f, 'DD/MM/YYYY') en Oracle y PostgreSQL; DATE_FORMAT en MySQL; FORMAT o CONVERT en SQL Server | TO_DATE hace lo contrario: de texto a fecha |
| Sacar el año de una fecha | EXTRACT(YEAR FROM f) | Es la forma estándar. YEAR(f) existe en MySQL y SQL Server |
| Traducir códigos a textos | DECODE(est, 'A', 'Alta', 'B', 'Baja', 'Otro') | Solo en Oracle. Lo portable es CASE |
| Buscar con una expresión regular | REGEXP_LIKE(cod, '^[A-Z][0-9]+$') en Oracle y MySQL; cod ~ '^[A-Z][0-9]+$' en PostgreSQL | LIKE solo entiende % y _ |
| Recorrer una jerarquía en Oracle | START WITH jefe IS NULL CONNECT BY PRIOR id = jefe | En el estándar, WITH RECURSIVE. LEVEL da la profundidad |
| Que un usuario pueda pasar su permiso a otros | GRANT SELECT ON emp TO ana WITH GRANT OPTION | Para roles y privilegios de sistema se dice WITH ADMIN OPTION. REVOKE … CASCADE lo retira también a quienes lo recibieron de ana |

- Bloque PL/SQL (Oracle): DECLARE (opcional) … BEGIN … EXCEPTION (opcional) … END;. v_sal emp.sal%TYPE toma el tipo de una columna; r emp%ROWTYPE, el de una fila entera.
- Excepciones de Oracle: SELECT … INTO sin filas lanza NO_DATA_FOUND; con más de una, TOO_MANY_ROWS. RAISE_APPLICATION_ERROR admite códigos propios de −20000 a −20999. SQL%ROWCOUNT da las filas afectadas.
- Tabla mutante (ORA-04091): un trigger de fila no puede consultar ni modificar la misma tabla que lo ha disparado; el error deshace la operación. Se resuelve con un trigger compuesto o con uno de sentencia.
- Paquete de Oracle: especificación (lo público) y cuerpo (el código y lo privado).
- SQL Server: BEGIN TRY … END TRY BEGIN CATCH … END CATCH; THROW relanza el error y @@ROWCOUNT da las filas afectadas. En PostgreSQL, las funciones se escriben en PL/pgSQL y las excepciones se capturan con EXCEPTION WHEN.

### 15. Cómo lo pregunta el tribunal del INAP
Son 53 preguntas oficiales entre 2018 y 2025, casi todas de estos bloques:

- Clasificación DDL/DML/DCL/TCL: SELECT es DML; DENY y GRANT son DCL; DROP y TRUNCATE son DDL; ROLLBACK y SAVEPOINT son TCL; DELETE borra datos pero NO la estructura ni otros objetos de la BD.
- Redacción de consultas reales en supuestos: INNER JOIN con clave ajena, GROUP BY + COUNT(*), HAVING sobre grupos, ALTER TABLE ... ADD CONSTRAINT ... UNIQUE, CREATE VIEW, CREATE USER ... IDENTIFIED BY (Oracle), SELECT TOP(10) ... ORDER BY (SQL Server) y DBCC CHECKIDENT.
- Triggers: sintaxis exacta CREATE TRIGGER ... BEFORE UPDATE [OF columna] ON tabla, los 3 tipos de SQL Server (DML, DDL y LOGON) y el hecho de que un fallo en un trigger revierte la operación.
- Aislamiento ANSI SQL: qué anomalías evita Repeatable Read (lectura sucia y no repetible, pero no fantasma en ANSI) y qué nivel elegir ante alta concurrencia.
- Procedimientos y eventos: los 4 tipos de procedimientos almacenados de SQL Server, paso de parámetros nombrados en EXEC, y eliminación automática de eventos puntuales en MySQL (ON COMPLETION NOT PRESERVE).
- Evaluación de funciones SQL: expresiones numéricas/cadenas en Oracle (p. ej. LENGTH, SUBSTR, INSTR, ROUND, TRUNC) o resultados de consultas agregadas.

### Trampas típicas del tribunal INAP
- SELECT se clasifica como DML en el examen TAI (y GRANT, REVOKE y DENY son DCL, nunca DDL).
- DELETE borra filas de una tabla, NO sirve para eliminar la definición de la tabla ni otros objetos de la base de datos (para eso está DROP).
- TRUNCATE es DDL (vacía toda la tabla sin cláusula WHERE y no dispara triggers de fila); DELETE es DML.
- WHERE filtra filas ANTES de agrupar y NO admite funciones de agregación (COUNT, SUM, AVG); HAVING filtra grupos DESPUÉS de GROUP BY.
- COUNT(*) cuenta todas las filas incluyendo NULL; COUNT(columna) descarta los valores NULL.
- En SQL nunca compares con = NULL ni <> NULL (siempre devuelven UNKNOWN); usa IS NULL / IS NOT NULL.
- Un error no controlado dentro de un trigger SÍ cancela y revierte automáticamente la operación que lo disparó (trampa preguntada en 2024).
- Los tres tipos de triggers en SQL Server son DML, DDL y LOGON (no existe tipo DCL ni TCL).
- En MySQL, un evento puntual (ON SCHEDULE AT) se borra automáticamente al ejecutarse por defecto (ON COMPLETION NOT PRESERVE); NO hay que eliminarlo manualmente.
- REPEATABLE READ protege contra lectura sucia y lectura no repetible, pero en el estándar ANSI SQL NO garantiza protección contra lecturas fantasma (eso es SERIALIZABLE).
- SAVEPOINT permite deshacer solo una parte de una transacción (ROLLBACK TO SAVEPOINT), sin cancelar toda la transacción desde el principio.
- En SQL Server, si al invocar un procedimiento con EXEC nombras un parámetro (@LastName = 'Rojas'), los siguientes parámetros también deben ir nombrados (no puedes mezclar nombrado seguido de posicional).
- UNION elimina filas duplicadas (ordenando o haciendo hash); UNION ALL las conserva y es más rápido.
- En ANSI SQL el comando GRANT asigna privilegios como SELECT, INSERT, UPDATE, DELETE o REFERENCES, NO «RESOURCES».
- BETWEEN a AND b es inclusivo (equivale a >= a AND <= b), no excluye los extremos.
- Los cuatro tipos de procedimientos almacenados en SQL Server son: definidos por el usuario, temporales, de sistema y extendidos.
- NOT IN con una subconsulta que contiene un NULL no devuelve ninguna fila: usa NOT EXISTS.
- Una condición sobre la tabla derecha en el WHERE convierte un LEFT JOIN en INNER JOIN.
- SQL Server no tiene triggers BEFORE: solo AFTER (o FOR) e INSTEAD OF.
- AVG(columna) divide entre los valores NO nulos.
- UPDATE y DELETE sin WHERE afectan a TODAS las filas. INSERT usa VALUES; UPDATE usa SET.
- ROLLUP (a, b) no da el subtotal de b solo; CUBE (a, b), sí.
- SELECT INTO sin resultados en PL/SQL no devuelve NULL: lanza NO_DATA_FOUND.

### Flashcards de memorización rápida
- **P:** ¿A qué sublenguaje SQL pertenecen SELECT, TRUNCATE, DENY y SAVEPOINT? **R:** SELECT = DML · TRUNCATE = DDL · DENY = DCL (T-SQL) · SAVEPOINT = TCL.
- **P:** Orden lógico de evaluación de una consulta SELECT **R:** FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/FETCH/TOP.
- **P:** Diferencia exacta entre DELETE, TRUNCATE y DROP **R:** DELETE (DML): borra filas con WHERE, dispara triggers y admite ROLLBACK. TRUNCATE (DDL): vacía toda la tabla sin WHERE. DROP (DDL): elimina datos y estructura completa.
- **P:** ¿Qué anomalías evita cada nivel de aislamiento ANSI SQL? **R:** Read Committed: lectura sucia. Repeatable Read: sucia + no repetible. Serializable: sucia + no repetible + fantasma.
- **P:** ¿Qué tres tipos de triggers contempla SQL Server? **R:** Triggers DML, triggers DDL y triggers LOGON.
- **P:** ¿Qué ocurre si se produce un error no capturado durante la ejecución de un trigger? **R:** Se cancela y revierte automáticamente la sentencia/transacción que disparó el trigger.
- **P:** ¿Cuáles son los 4 tipos de procedimientos almacenados en SQL Server? **R:** Definidos por el usuario, temporales (# / ##), de sistema (sp_) y extendidos.
- **P:** ¿Qué pasa en MySQL tras ejecutarse un evento puntual (ON SCHEDULE AT) si no se indica nada más? **R:** Se elimina automáticamente (comportamiento por defecto ON COMPLETION NOT PRESERVE). Para conservarlo hay que añadir ON COMPLETION PRESERVE.
- **P:** Diferencia entre WHERE y HAVING **R:** WHERE filtra filas individuales antes del GROUP BY (no admite agregaciones); HAVING filtra grupos después del GROUP BY (sí admite COUNT, SUM, AVG).
- **P:** Diferencia entre COUNT(*) y COUNT(columna) **R:** COUNT(*) cuenta todas las filas del grupo (incluyendo NULL); COUNT(columna) solo cuenta las filas donde esa columna no es NULL.
- **P:** Diferencia entre ROW_NUMBER(), RANK() y DENSE_RANK() **R:** ROW_NUMBER: 1,2,3,4 sin empates. RANK: 1,2,2,4 (deja hueco tras empate). DENSE_RANK: 1,2,2,3 (sin huecos).
- **P:** ¿Cómo se añade una restricción de unicidad al campo dni de la tabla ALUMNO? **R:** ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni);
- **P:** ¿Para qué sirve SAVEPOINT dentro de una transacción? **R:** Marca un punto de salvaguarda intermedio para poder hacer ROLLBACK TO SAVEPOINT sin deshacer toda la transacción.
- **P:** ¿Qué comando de SQL Server revisa o reajusta el contador IDENTITY de una tabla? **R:** DBCC CHECKIDENT('NombreTabla' [, RESEED, nuevo_valor]);
- **P:** ¿Cuál es la edición vigente del estándar internacional SQL (ISO/IEC 9075) y su gran novedad? **R:** SQL:2023 (ISO/IEC 9075:2023, junio 2023): añade SQL/PGQ (consultas sobre grafos de propiedades) y mejoras nativas de JSON.
- **P:** ¿Por qué NOT IN puede no devolver filas? **R:** Porque la subconsulta contiene un NULL. Solución: NOT EXISTS.
- **P:** Momentos de disparo de un trigger DML en SQL Server **R:** AFTER (o FOR) e INSTEAD OF. No existe BEFORE.
- **P:** Contar empleados por departamento incluyendo los vacíos **R:** LEFT JOIN y COUNT(e.id), no COUNT(*).
- **P:** DENY frente a GRANT en SQL Server **R:** DENY prevalece.
- **P:** ¿Qué diferencia hay entre ROLLUP y CUBE? **R:** ROLLUP (a, b): grupos (a, b), (a) y total. CUBE (a, b): además, el subtotal de b.
- **P:** ¿Cómo se inserta o actualiza en una sola orden en PostgreSQL? **R:** INSERT … ON CONFLICT (clave) DO UPDATE. En MySQL, ON DUPLICATE KEY UPDATE; en Oracle y SQL Server, MERGE.
- **P:** ¿Qué es una tabla mutante en Oracle? **R:** La tabla que un trigger de fila intenta leer o modificar mientras se está cambiando: error ORA-04091.

### Preguntas oficiales reales INAP 2019-2025 (27 preguntas)
1. **[2025]** ¿A qué tipo de comandos SQL pertenece la instrucción DENY en Transact-SQL?
   - **Respuesta correcta:** DCL.
   - **Clave:** En Transact-SQL, DENY pertenece al DCL junto con GRANT y REVOKE: niega explícitamente un permiso.
2. **[2025]** En SQL, si se quiere restituir todas las modificaciones de datos realizadas desde el inicio de una transacción, o desde un punto de retorno, se debe usar la sentencia:
   - **Respuesta correcta:** ROLLBACK
   - **Clave:** ROLLBACK deshace los cambios de la transacción, completa o hasta un SAVEPOINT (ROLLBACK TO SAVEPOINT). SAVEPOINT solo marca el punto.
3. **[2025]** En una base de datos relacional existe una tabla "Departamento". Si lo que se quiere validar es un cambio antes del evento, indique cuál sería una forma válida de comenzar la creación de un Trigger en el estándar ANSI SQL:
   - **Respuesta correcta:** CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento
   - **Clave:** Sintaxis estándar: CREATE TRIGGER nombre {BEFORE | AFTER} {INSERT | UPDATE [OF columnas] | DELETE} ON tabla. La palabra TABLE no va antes del nombre de la tabla y «OF» se usa para listar columnas, no la tabla.
4. **[2025]** ¿Qué tipos de disparadores o triggers contempla SQL Server?
   - **Respuesta correcta:** DML, DDL y LOGON.
   - **Clave:** SQL Server tiene disparadores DML (INSERT, UPDATE, DELETE), DDL (CREATE, ALTER, DROP…) y de inicio de sesión (LOGON).
5. **[2025]** En relación a los niveles de aislamiento de transacción que se definen mediante ANSI SQL, indique cuál de las siguientes sentencias es correcta:
   - **Respuesta correcta:** La lectura repetible protege contra la lectura sucia y la lectura no repetible, pero no contra la lectura fantasma.
   - **Clave:** REPEATABLE READ evita las lecturas sucias y las no repetibles, pero no las fantasma. READ UNCOMMITTED no protege de nada, READ COMMITTED solo de las lecturas sucias y SERIALIZABLE de las tres.
6. **[2025]** En el sistema gestor de base de datos Oracle, indique qué valor numérico devolverá la ejecución de la siguiente sentencia:
SELECT INSTR('Corporate Floor','or', 3, 2) "Prueba" FROM DUAL;
   - **Respuesta correcta:** 14
   - **Clave:** INSTR(cadena, 'or', 3, 2) busca desde la posición 3 la segunda aparición de 'or'. En «Corporate Floor», 'or' aparece en las posiciones 2, 5 y 14; desde la 3, la primera es la 5 y la segunda, la 14.
7. **[2025]** ¿Cuáles son los tipos de procedimientos almacenados que se pueden usar en SQL Server?
   - **Respuesta correcta:** Definidos por el usuario, temporales, de sistema y extendidos.
   - **Clave:** SQL Server tiene procedimientos almacenados definidos por el usuario, temporales (locales # y globales ##), del sistema (sp_) y extendidos (xp_, obsoletos).
8. **[2024]** Referente a los comandos DML del lenguaje SQL, señale la respuesta correcta:
   - **Respuesta correcta:** El comando SELECT es un comando DML.
   - **Clave:** DML (Data Manipulation Language) incluye SELECT, INSERT, UPDATE y DELETE. TRUNCATE y CREATE son DDL.
9. **[2024]** Referente al comando DROP de SQL, es correcto decir:
   - **Respuesta correcta:** Se utiliza para eliminar la estructura de una tabla junto con cualquier dato almacenado en ella.
   - **Clave:** DROP es una sentencia DDL que elimina el objeto (por ejemplo, una tabla) con su estructura y datos. No admite WHERE; para borrar filas se usa DELETE.
10. **[2024]** Señale la respuesta INCORRECTA referente a los disparadores o triggers de una base de datos:
   - **Respuesta correcta:** Un error durante la ejecución de cualquier trigger no cancela automáticamente la operación que lo disparó, la cancelación hay que programarla.
   - **Clave:** Un error en un disparador provoca normalmente que se cancele la sentencia que lo disparó, que se deshace dentro de la transacción. Por eso la d) es la incorrecta.
11. **[2023]** Con respecto a las sentencias del lenguaje SQL, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Sentencia DELETE sirve para borrar en forma sencilla distintos objetos como por ejemplo base de datos, tablas o índices.
   - **Clave:** La afirmación incorrecta es la a): DELETE borra filas de una tabla. Los objetos como bases de datos, tablas o índices se eliminan con DROP.
12. **[2023]** En SQL, ¿cómo se pueden eliminar los datos en una tabla, pero no la propia definición de la tabla?
   - **Respuesta correcta:** DELETE
   - **Clave:** DELETE (sin WHERE) borra todas las filas pero mantiene la tabla; TRUNCATE hace lo mismo de forma más rápida. DROP TABLE elimina también la definición de la tabla.
13. **[2019]** Teniendo una base de datos relacional, con una tabla "Empleados" con campos {Id, Nombre, Puesto, Salario,....}, indique cuál sería una forma válida de comenzar la creación de un Trigger en ANSI SQL, si lo que se quiere validar es un cambio de valor del campo "Salario":
   - **Respuesta correcta:** CREATE TRIGGER Validar_salario BEFORE UPDATE OF Salario ON Empleados
   - **Clave:** La sintaxis es CREATE TRIGGER nombre {BEFORE|AFTER} UPDATE OF columna ON tabla.
14. **[2019]** Si utilizamos el gestor de base de datos Oracle (v.10g), ¿qué podríamos hacer si dentro de una transacción de la base de datos se quiere establecer un punto de recuperación?
   - **Respuesta correcta:** Utilizar la sentencia SAVEPOINT y así definir un punto de salvaguarda dentro de una transacción.
   - **Clave:** SAVEPOINT nombre define un punto intermedio dentro de una transacción, y ROLLBACK TO SAVEPOINT nombre deshace los cambios hasta ese punto.
15. **[2018]** Dada una tabla 'Personal' con una columna 'lugar', se quiere obtener el número de personas en cada lugar, cuando haya más de 10 personas en el mismo. Señale la sentencia SQL correcta:
   - **Respuesta correcta:** SELECT lugar, Count(*) AS numPersonas FROM Personal GROUP BY lugar HAVING Count(*)>10
   - **Clave:** El filtro sobre un agregado se hace con HAVING tras GROUP BY; WHERE no admite funciones de agregado.
16. **[2018]** En relación a las sentencias utilizadas en SQL y su tipología, indique la afirmación INCORRECTA:
   - **Respuesta correcta:** Las sentencias de tipo DCL permiten la definición de estructuras de datos mediante CREATE TABLE o DROP TABLE.
   - **Clave:** CREATE y DROP son DDL (definición de datos); DCL son GRANT y REVOKE.
17. **[2018]** Dado un procedimiento almacenado en SQL Server con la cabecera
CREATE PROCEDURE getEmployees @LastName varchar(50), @FirstName nvarchar(50)
¿Cuál NO sería una instrucción válida para ejecutar dicho procedimiento?
   - **Respuesta correcta:** EXEC getEmployees @LastName = N'Rojas', N'Pilar';
   - **Clave:** En T-SQL, si un parámetro se pasa por nombre (@param = valor), los siguientes también deben pasarse por nombre. Mezclarlos como en d) no es válido.
18. **[2025]** En relación a SQL, indique cuál de los siguientes comandos permite asignar permisos a las tablas:
   - **Respuesta correcta:** GRANT
   - **Clave:** GRANT concede permisos (SELECT, INSERT, UPDATE…) sobre tablas y otros objetos y REVOKE los retira. Ambos pertenecen al DCL.
19. **[2025]** En SQL, si se quiere restituir todas las modificaciones de datos realizadas desde el inicio de una transacción, o desde un punto de retorno, se debe usar la sentencia:
   - **Respuesta correcta:** ROLLBACK
   - **Clave:** ROLLBACK deshace los cambios de la transacción, completa o hasta un SAVEPOINT (ROLLBACK TO SAVEPOINT). SAVEPOINT solo marca el punto.
20. **[2025]** En una base de datos relacional existe una tabla "Departamento". Si lo que se quiere validar es un cambio antes del evento, indique cuál sería una forma válida de comenzar la creación de un Trigger en el estándar ANSI SQL:
   - **Respuesta correcta:** CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento
   - **Clave:** Sintaxis estándar: CREATE TRIGGER nombre {BEFORE | AFTER} {INSERT | UPDATE [OF columnas] | DELETE} ON tabla. La palabra TABLE no va antes del nombre de la tabla y «OF» se usa para listar columnas, no la tabla.
21. **[2024]** Referente a los comandos DML del lenguaje SQL, señale la respuesta correcta:
   - **Respuesta correcta:** El comando SELECT es un comando DML.
   - **Clave:** DML (Data Manipulation Language) incluye SELECT, INSERT, UPDATE y DELETE. TRUNCATE y CREATE son DDL.
22. **[2024]** Señale la respuesta INCORRECTA referente a los eventos en SQL:
   - **Respuesta correcta:** Una vez que el evento se ha ejecutado hay que eliminarlo manualmente.
   - **Clave:** La afirmación incorrecta es la d): en MySQL, un evento puntual se elimina solo tras ejecutarse (ON COMPLETION NOT PRESERVE, la opción por defecto). Se crea con CREATE EVENT … ON SCHEDULE … DO ….
23. **[2022]** La cláusula que se utiliza para especificar el criterio de ordenación de la respuesta a una consulta en SQL es:
   - **Respuesta correcta:** ORDER BY
   - **Clave:** ORDER BY columna [ASC|DESC] ordena el resultado de una consulta y va al final de la sentencia SELECT.
24. **[2019]** En SQL, ¿cuál es la sentencia correcta para actualizar la columna 'City' de la tabla 'Customers' con el valor 'PARIS'?
   - **Respuesta correcta:** UPDATE Customers SET City='PARIS'
   - **Clave:** La sintaxis es UPDATE tabla SET columna = valor [WHERE condición]; sin WHERE afecta a todas las filas.
25. **[2019]** En relación al lenguaje SQL, ¿cuál de las siguientes afirmaciones es verdadera?
   - **Respuesta correcta:** GRANT es una sentencia de Lenguaje de Control de Datos (DCL).
   - **Clave:** GRANT y REVOKE son DCL. CREATE, ALTER y DROP son DDL e INSERT, UPDATE y DELETE son DML.
26. **[2018]** En el estándar ANSI SQL, la cláusula HAVING:
   - **Respuesta correcta:** Permite incluir condiciones en las consultas a los grupos definidos.
   - **Clave:** HAVING filtra los grupos que forma GROUP BY y puede usar funciones de agregado. DISTINCT elimina duplicados y WHERE filtra filas antes de agrupar.
27. **[2018]** En ANSI SQL. De entre los siguientes, ¿qué privilegio NO es posible asignar utilizando el comando GRANT?
   - **Respuesta correcta:** RESOURCES
   - **Clave:** Con GRANT se conceden privilegios sobre objetos como SELECT, INSERT, UPDATE, DELETE, REFERENCES o EXECUTE. RESOURCE es un rol predefinido de Oracle, no un privilegio de ANSI SQL.

## Tema III.4: Diseño y programación orientada a objetos: elementos, herencia, sobrecarga, ventajas e inconvenientes. Patrones de diseño. Lenguaje de modelado unificado (UML)

Uno de los temas con más preguntas oficiales del Bloque III (38 preguntas oficiales entre 2018 y 2025) y fijo en los supuestos prácticos de desarrollo. Hay que dominar los conceptos de la orientación a objetos (clase, objeto, encapsulación, herencia, polimorfismo, sobrecarga frente a sobrescritura, clases abstractas e interfaces), los principios de diseño SOLID y GRASP, los 23 patrones del GoF agrupados en creacionales, estructurales y de comportamiento, y UML 2.5: los 14 diagramas, la notación del diagrama de clases (visibilidad, multiplicidad, asociación, agregación, composición, generalización) y los diagramas de casos de uso, secuencia y estados que pide Métrica v3.

### Ideas clave para el examen
- Clase = plantilla (atributos y métodos). Objeto o instancia = ejemplar concreto de una clase con su propio estado, comportamiento e identidad.
- Pilares: abstracción, encapsulación (ocultar el estado y exponer una interfaz), herencia (la subclase hereda atributos, métodos y relaciones y puede añadir o especializar) y polimorfismo. Modularidad y jerarquía completan el modelo de Booch. La «durabilidad» NO es una característica de la orientación a objetos.
- Sobrecarga (overloading): mismo nombre, DISTINTOS parámetros, en la misma clase; se resuelve en compilación. Sobrescritura (overriding): la subclase redefine un método heredado con la MISMA firma; se resuelve en ejecución (enlace dinámico).
- Java: herencia simple de clases (extends) y múltiple de interfaces (implements). La raíz es Object. final en una clase impide heredar de ella; en un método impide sobrescribirlo.
- SOLID: responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces e inversión de dependencias (los módulos de alto nivel y los de bajo nivel dependen de abstracciones). GRASP: patrones para asignar responsabilidades.
- Patrones GoF (23). Creacionales: Singleton, Factory Method, Abstract Factory, Builder, Prototype. Estructurales: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy. De comportamiento: Observer, Strategy, Iterator, Command, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter.
- Factory Method crea objetos de un tipo dejando a las subclases decidir la clase concreta; Abstract Factory crea FAMILIAS de objetos relacionados.
- UML 2.5 (vigente 2.5.1) tiene 14 diagramas: 7 de estructura (clases, objetos, componentes, despliegue, paquetes, estructura compuesta, perfiles) y 7 de comportamiento (casos de uso, actividad, máquina de estados y 4 de interacción: secuencia, comunicación, tiempos y visión global).
- Visibilidad UML: + pública, − privada, # protegida, ~ de paquete. Rombo vacío = agregación; rombo relleno = composición; triángulo hueco = generalización (herencia).

### Normativa y referencias oficiales
- OMG Unified Modeling Language (UML) 2.5.1 (también ISO/IEC 19505) (https://www.omg.org/spec/UML/)
- Métrica versión 3: técnicas (diagramas UML en el análisis y diseño orientado a objetos) (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html)
- The Java Language Specification, Java SE 25 (https://docs.oracle.com/javase/specs/)
- Documentación de JUnit 6 (https://docs.junit.org/)

### 1. El paradigma orientado a objetos
La programación orientada a objetos (POO) organiza el software en objetos que combinan datos (estado) y comportamiento (métodos) y que colaboran enviándose mensajes. Nace con Simula 67 y Smalltalk (Alan Kay, años 70) y se generaliza con C++, Java y C#. El análisis y diseño orientado a objetos (Booch, Rumbaugh y Jacobson, los «tres amigos») dio lugar a UML y al Proceso Unificado.

Frente a la programación estructurada, que separa datos y procedimientos, la POO encapsula ambos en la misma unidad, lo que facilita modelar el mundo real, reutilizar y mantener.

| Elemento | Definición |
| --- | --- |
| Clase | Plantilla o molde que define los atributos y métodos comunes a un conjunto de objetos |
| Objeto o instancia | Ejemplar concreto e individualizado de una clase, con su propio estado (valores de los atributos), comportamiento e identidad |
| Atributo | Dato o propiedad de la clase. De instancia (cada objeto tiene el suyo) o de clase (static, compartido por todos) |
| Método | Operación que define el comportamiento. Puede ser de instancia o de clase (static) |
| Mensaje | Invocación de un método de un objeto por parte de otro |
| Constructor | Método especial que inicializa el objeto al crearlo (new); en Java tiene el nombre de la clase y no devuelve tipo. Destructor: libera recursos (C++); en Java y C# hay recolector de basura |
| Interfaz | Contrato: conjunto de métodos que una clase se compromete a implementar |
| Clase abstracta | No puede instanciarse; puede tener métodos abstractos (sin cuerpo) y métodos implementados |
| Paquete o espacio de nombres | Agrupa clases relacionadas (package en Java, namespace en C#) |

### 2. Propiedades del modelo orientado a objetos
| Propiedad | En qué consiste |
| --- | --- |
| Abstracción | Quedarse con las características esenciales de una entidad, ignorando los detalles irrelevantes |
| Encapsulación | Agrupar datos y comportamiento y ocultar el estado interno: se accede mediante métodos (getters y setters). Se apoya en los modificadores de visibilidad |
| Ocultación de información | Los detalles de implementación no son visibles desde fuera; solo la interfaz |
| Herencia | Una subclase (clase hija o derivada) hereda atributos, métodos y relaciones de la superclase (padre o base) y puede añadir los suyos o especializarlos. Relación «es un» |
| Polimorfismo | Un mismo mensaje produce comportamientos distintos según el objeto que lo recibe. Incluye la sobrescritura (polimorfismo de inclusión o dinámico), la sobrecarga (ad hoc) y los genéricos (paramétrico) |
| Modularidad | Descomponer el sistema en módulos cohesivos y poco acoplados |
| Jerarquía | Ordenar las abstracciones: «es un» (generalización) y «parte de» (agregación y composición) |
| Identidad | Cada objeto es distinguible de los demás aunque tenga los mismos valores |
| Persistencia (propiedad secundaria) | Capacidad de un objeto de sobrevivir al programa que lo creó (en base de datos o fichero, mediante ORM como JPA/Hibernate) |

- Las propiedades fundamentales según Booch son abstracción, encapsulación, modularidad y jerarquía; las secundarias, tipificación, concurrencia y persistencia. La DURABILIDAD no es una característica del modelo orientado a objetos (es una propiedad ACID de las transacciones).
- Generalización y especialización: la subclase hereda propiedades, comportamiento y relaciones y puede añadir los suyos; la superclase reúne lo común.
- Herencia simple (una superclase) frente a herencia múltiple (varias superclases: C++ y Python la permiten; Java y C# solo con interfaces). La herencia múltiple puede provocar el problema del diamante.
- Composición frente a herencia: «favorece la composición sobre la herencia» (GoF) porque reduce el acoplamiento entre clases.
- La reusabilidad también se considera característica del modelo: en 2018 el tribunal la puso junto a la modularidad y la abstracción, y la intrusa era la «durabilidad».

### 3. Sobrecarga, sobrescritura y otros mecanismos
| Concepto | Sobrecarga (overloading) | Sobrescritura (overriding) |
| --- | --- | --- |
| Qué es | Varios métodos con el mismo nombre y distinta lista de parámetros (número, tipo u orden) | La subclase redefine un método heredado con la misma firma para especializar su comportamiento |
| Dónde | En la misma clase (o heredados) | Entre superclase y subclase |
| Cuándo se resuelve | En compilación (enlace estático) | En ejecución (enlace dinámico) |
| Ejemplo | calcular(int a) y calcular(int a, String matricula) | toString() redefinido en una subclase; en Java con @Override |
| Tipo de polimorfismo | Ad hoc | De inclusión o de subtipo |

- Ejemplo del INAP: para añadir la matrícula como nuevo parámetro de un método existente sin romper las llamadas actuales, se SOBRECARGA el método con un parámetro más.
- El valor de retorno por sí solo no distingue métodos sobrecargados en Java: debe cambiar la lista de parámetros.
- Sobrecarga de operadores: redefinir + o == para una clase (C++, C#, Python con __add__). Java no la permite.
- super llama al constructor o a un método de la superclase; this se refiere al objeto actual.
- Clases y métodos finales (Java): final class Ejercicio impide heredar de ella; un método final no puede sobrescribirse; un atributo final no puede cambiar. En C#, sealed.
- Métodos virtuales: en Java todos los métodos no estáticos, no privados y no finales lo son por defecto; en C# y C++ hay que marcarlos con virtual.
- Genéricos: clases parametrizadas por tipo (List<String>) que dan seguridad de tipos en compilación.
- Programación orientada a aspectos (POA): separa los aspectos transversales (registro, seguridad, transacciones) para evitar el código disperso (scattered: el mismo comportamiento duplicado por toda la aplicación) y el código enmarañado (tangled: varios intereses mezclados en un módulo).

### 4. Visibilidad y elementos de Java más preguntados
| Modificador Java | Misma clase | Mismo paquete | Subclase (otro paquete) | Cualquier clase | UML |
| --- | --- | --- | --- | --- | --- |
| public | Sí | Sí | Sí | Sí | + |
| protected | Sí | Sí | Sí | No | # |
| Sin modificador (package-private) | Sí | Sí | No | No | ~ |
| private | Sí | No | No | No | − |

- Para acceder directamente a los atributos desde cualquier otro objeto sin pasar por métodos, deberían ser public (aunque la buena práctica de encapsulación es private + getters y setters).
- Object es la clase raíz de toda la jerarquía en Java: aporta equals(), hashCode(), toString(), getClass() y clone(). Si se sobrescribe equals() hay que sobrescribir también hashCode().
- Clases e interfaces: desde Java 8 las interfaces pueden tener métodos default y static; desde Java 9, privados. Una clase puede implementar varias interfaces.
- Novedades útiles: record (Java 16, clases inmutables de datos), clases selladas sealed / permits (Java 17), pattern matching con instanceof (Java 16) y con switch (Java 21).
- Pruebas unitarias con JUnit (versiones 5 y 6): métodos anotados con @Test y aserciones como assertEquals(esperado, real); por ejemplo, assertEquals(3, service.calcularMatriculas(3)). Hay que crear antes el objeto con new: sobre una referencia null salta NullPointerException.
- Fechas en Java (java.time): LocalDate es solo la fecha; LocalTime, solo la hora; LocalDateTime, fecha y hora sin zona (preguntado en 2024 para un plazo de presentación); OffsetTime, hora con desfase; ZonedDateTime, fecha y hora con zona horaria. Son inmutables: plusDays() devuelve otro objeto.

### 5. Ventajas e inconvenientes de la orientación a objetos
| Ventajas | Inconvenientes |
| --- | --- |
| Reutilización (herencia, composición, bibliotecas de clases) | Curva de aprendizaje y diseño inicial más costoso |
| Mantenimiento y extensibilidad: los cambios quedan localizados | Jerarquías de herencia profundas difíciles de entender y frágiles (clase base frágil) |
| Modelado cercano al mundo real y al lenguaje del usuario | Cierta sobrecarga de rendimiento y memoria (enlace dinámico, objetos) |
| Encapsulación: más seguridad y menos errores por accesos indebidos | Riesgo de sobreingeniería (demasiadas clases y patrones) |
| Facilita el trabajo en equipo y la modularidad | Desajuste con las bases de datos relacionales (impedance mismatch), que se resuelve con ORM |

### 6. Principios de diseño: SOLID, GRASP y otros
| Principio SOLID | Enunciado |
| --- | --- |
| S · Responsabilidad única (SRP) | Una clase debe tener un único motivo para cambiar |
| O · Abierto/cerrado (OCP, Meyer) | Abierto a la extensión, cerrado a la modificación |
| L · Sustitución de Liskov (LSP) | Los objetos de una subclase deben poder sustituir a los de la superclase sin alterar el correcto funcionamiento |
| I · Segregación de interfaces (ISP) | Mejor varias interfaces específicas que una general: ningún cliente debe depender de métodos que no usa |
| D · Inversión de dependencias (DIP) | Los módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones |

- GRASP (General Responsibility Assignment Software Patterns, Craig Larman): patrones generales para asignar responsabilidades en el diseño orientado a objetos. Experto en información (la responsabilidad va a la clase que tiene los datos), Creador, Controlador, Bajo acoplamiento, Alta cohesión, Polimorfismo, Fabricación pura, Indirección y Variaciones protegidas.
- Otros principios: DRY (no repetirse), KISS (mantenerlo simple), YAGNI (no lo vas a necesitar), ley de Deméter (habla solo con tus colaboradores inmediatos) y «programa contra la interfaz, no contra la implementación».
- Inyección de dependencias: el objeto recibe sus dependencias desde fuera (constructor o setter) en lugar de crearlas; la aplican frameworks como Spring o .NET. Es una forma de inversión de control (IoC).

### 7. Patrones de diseño GoF
Un patrón de diseño es una solución probada y reutilizable a un problema de diseño recurrente en un contexto. El libro de Gamma, Helm, Johnson y Vlissides (la «banda de los cuatro», Gang of Four, 1994) cataloga 23 patrones en tres grupos según su propósito.

| Patrón | Tipo | Propósito |
| --- | --- | --- |
| Singleton | Creacional | Garantiza que una clase tenga una única instancia y un punto de acceso global a ella |
| Factory Method | Creacional | Define una interfaz para crear un objeto y deja que las subclases decidan qué clase concreta instanciar |
| Abstract Factory | Creacional | Crea familias de objetos relacionados sin especificar sus clases concretas |
| Builder | Creacional | Construye un objeto complejo paso a paso; el mismo proceso puede crear representaciones distintas (crearCarpetas(), crearDocumentos(), crearIndice()) |
| Prototype | Creacional | Crea objetos clonando un prototipo |
| Adapter (adaptador o wrapper) | Estructural | Convierte la interfaz de una clase en otra que espera el cliente; permite reutilizar una librería ya compilada con interfaz incompatible |
| Bridge | Estructural | Desacopla una abstracción de su implementación para que varíen independientemente |
| Composite | Estructural | Compone objetos en estructuras de árbol y trata igual a objetos individuales y compuestos (parte-todo) |
| Decorator | Estructural | Añade responsabilidades a un objeto concreto de forma dinámica y transparente, sin afectar a otros objetos (alternativa a la herencia) |
| Facade (fachada) | Estructural | Interfaz simplificada y unificada para un subsistema complejo |
| Flyweight | Estructural | Comparte objetos para soportar eficientemente muchos objetos pequeños |
| Proxy | Estructural | Sustituto o representante que controla el acceso a otro objeto (remoto, virtual o de protección) |
| Observer | Comportamiento | Cuando un sujeto cambia de estado, notifica automáticamente a sus observadores con bajo acoplamiento (publicación-suscripción) |
| Strategy | Comportamiento | Encapsula algoritmos intercambiables y permite elegir cuál usar en tiempo de ejecución |
| Iterator | Comportamiento | Recorre los elementos de una colección sin exponer su estructura interna |
| Command | Comportamiento | Encapsula una petición como un objeto (permite colas, registro y deshacer) |
| State | Comportamiento | El objeto cambia su comportamiento cuando cambia su estado interno |
| Template Method | Comportamiento | Define el esqueleto de un algoritmo y delega pasos concretos en las subclases |
| Chain of Responsibility | Comportamiento | Pasa una petición por una cadena de manejadores hasta que uno la atiende |
| Mediator | Comportamiento | Centraliza la comunicación entre objetos para reducir el acoplamiento |
| Memento | Comportamiento | Captura y restaura el estado interno de un objeto sin violar la encapsulación |
| Visitor | Comportamiento | Añade operaciones a una estructura de objetos sin modificar sus clases |
| Interpreter | Comportamiento | Representa la gramática de un lenguaje y la interpreta |

- Regla nemotécnica de los creacionales: «Si Fabricas Abstractamente, Construyes Prototipos» (Singleton, Factory Method, Abstract Factory, Builder, Prototype).
- Estructurales: «A Bri Co De Fa Fly Pro» (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy). El resto (11) son de comportamiento.
- Decorator frente a Composite: añadir responsabilidades dinámicamente a un objeto es Decorator; tratar igual partes y todos de un árbol es Composite.
- Decorator frente a Adapter frente a Proxy: Decorator añade funcionalidad con la misma interfaz; Adapter cambia la interfaz; Proxy mantiene la interfaz y controla el acceso.
- Patrones arquitectónicos (no son GoF): MVC (Modelo-Vista-Controlador), capas, cliente-servidor, microservicios, DAO (Data Access Object: encapsula el acceso a datos) y DTO. Antipatrones: objeto dios (God object), código espagueti, martillo de oro.

### 8. UML: lenguaje y tipos de diagramas
UML (Unified Modeling Language) es el lenguaje gráfico estándar para especificar, visualizar, construir y documentar sistemas software. Lo mantiene el OMG (Object Management Group); también es la norma ISO/IEC 19505. La versión vigente es UML 2.5.1 (diciembre de 2017), que sustituye a la 2.5 (2015); el tribunal la ha preguntado como «2.5». UML es un lenguaje, no una metodología, y modela tanto la estructura (estática) como el comportamiento (dinámica) en todas las fases del ciclo de vida.

| Categoría | Diagrama | Para qué sirve |
| --- | --- | --- |
| Estructura | Clases | Clases, atributos, operaciones y relaciones: el diagrama central del diseño |
| Estructura | Objetos | Instancias y sus enlaces en un momento concreto |
| Estructura | Componentes | Cómo se divide el sistema en componentes y las dependencias entre ellos |
| Estructura | Despliegue | Nodos físicos (hardware, servidores) y artefactos instalados en ellos |
| Estructura | Paquetes | Organización de los elementos en paquetes y sus dependencias |
| Estructura | Estructura compuesta | Estructura interna de una clase y sus colaboraciones |
| Estructura | Perfiles | Extensiones de UML con estereotipos para un dominio |
| Comportamiento | Casos de uso | Funcionalidad vista desde fuera: actores, casos de uso y sus relaciones |
| Comportamiento | Actividad | Flujo de acciones y decisiones de un proceso (similar a un diagrama de flujo, con calles o particiones) |
| Comportamiento | Máquina de estados | Estados de un objeto, transiciones y eventos que las provocan |
| Interacción | Secuencia | Interacción entre objetos o participantes ordenada en el tiempo, con énfasis en la secuencia de mensajes (líneas de vida verticales) |
| Interacción | Comunicación (antes colaboración) | Interacción con énfasis en los enlaces entre objetos; mensajes numerados |
| Interacción | Tiempos (timing) | Cambios de estado a lo largo de un eje temporal |
| Interacción | Visión global de la interacción | Combina diagramas de actividad y de interacción |

- Relaciones en el diagrama de casos de uso: asociación (actor–caso de uso), «include» (el caso base SIEMPRE incluye al otro), «extend» (el caso que EXTIENDE añade comportamiento opcional al caso base bajo una condición, en un punto de extensión) y generalización entre actores o entre casos de uso. Las dos primeras se dibujan con flecha discontinua: en «include» va del caso base al incluido; en «extend», del que extiende al base. Un actor es un rol externo (persona, sistema u organización), por ejemplo ciudadano, ayuntamiento o administrador del sistema.
- En Métrica v3 el escenario concreto de un caso de uso se detalla con diagramas de interacción (secuencia o comunicación); el ciclo de vida de los objetos de una clase, con el diagrama de transición de estados.
- Mecanismos de extensión de UML: estereotipos («entity», «boundary», «control»), valores etiquetados y restricciones (OCL, Object Constraint Language).
- Mensajes del diagrama de secuencia: síncrono (el emisor espera; punta de flecha rellena), asíncrono (no espera; punta abierta), respuesta (línea discontinua), creación y destrucción de un objeto (la línea de vida acaba en una X).

### 9. El diagrama de clases en detalle
| Relación | Notación | Significado |
| --- | --- | --- |
| Asociación | Línea continua, con nombre, roles y multiplicidad | Relación estructural entre clases |
| Agregación | Línea con rombo VACÍO en el lado del todo | «Tiene un»: relación todo-parte débil; las partes pueden existir sin el todo |
| Composición | Línea con rombo RELLENO en el lado del todo | Todo-parte fuerte: cada parte pertenece como máximo a UN todo a la vez y, normalmente, se borra con él. UML permite retirar una parte antes de borrar el todo |
| Generalización (herencia) | Línea con triángulo hueco apuntando a la superclase | «Es un» |
| Realización | Línea discontinua con triángulo hueco | Una clase implementa una interfaz |
| Dependencia | Línea discontinua con flecha abierta | Una clase usa a otra de forma temporal |
| Clase asociación | Clase unida con línea discontinua a una asociación | Atributos propios de la relación |

- Compartimentos de una clase: nombre, atributos y operaciones. Formato: visibilidad nombre : tipo = valor inicial. Elementos static subrayados; abstractos en cursiva o con {abstract}.
- Visibilidad: + public, − private, # protected, ~ package. En UML, # solo llega a las subclases; en Java, protected incluye además a las clases del mismo paquete.
- Multiplicidad: 1 (exactamente uno), 0..1 (cero o uno), * o 0..* (cero o muchos), 1..* (uno o muchos), n..m (rango). En una relación en la que un trámite puede tener cero o muchas solicitudes de representación y cada solicitud pertenece a un único trámite, la multiplicidad es 0..* en un extremo y 1 en el otro.
- Relaciones UML: asociación (simple, agregación o composición), generalización, realización y dependencia. El tribunal preguntó en 2019 por los «tipos de asociación»: la agregación lo es; la «dispersión» NO existe en UML.

### 10. Reconocer un patrón en el código
En los supuestos el tribunal enseña un fragmento de código o describe un problema y pide el patrón. Estas son las señales que lo delatan.

| Señal en el código | Patrón |
| --- | --- |
| Constructor private, atributo static con la propia clase y método static que lo devuelve | Singleton |
| Llamadas encadenadas que terminan en build(): new Informe.Builder().titulo("…").anexo("…").build() | Builder |
| Método crear…() abstracto o sobrescrito que devuelve un tipo general | Factory Method |
| Interfaz con varios métodos de creación: crearBoton(), crearMenu(), crearVentana() | Abstract Factory |
| La clase implementa la interfaz que pide el cliente y dentro llama a otra clase con métodos distintos | Adapter |
| La clase implementa una interfaz y además recibe un objeto de esa misma interfaz en el constructor para ampliar lo que hace | Decorator |
| Igual que el anterior, pero comprueba permisos, guarda en caché o retrasa la creación | Proxy |
| Lista de hijos del mismo tipo que la propia clase y un método que los recorre | Composite |
| Métodos suscribir() y notificar(), con una lista de oyentes | Observer |
| Atributo de tipo interfaz que se puede sustituir por otro algoritmo desde fuera | Strategy |
| El propio objeto cambia ese atributo según avanza su ciclo de vida | State |
| Clase abstracta con un método final que llama a pasos abstractos | Template Method |
| Cada manejador guarda una referencia al siguiente | Chain of Responsibility |
| Objetos con ejecutar() y deshacer() que se guardan en una pila | Command |

- Singleton en Java: private static final Registro UNICO = new Registro(); private Registro() {} y static Registro get() { return UNICO; }. Registro.get() == Registro.get() devuelve true, porque siempre es el mismo objeto.
- Strategy en Java: interface Tarifa { double aplicar(double base); }. Como solo tiene un método abstracto, cada algoritmo puede ser una lambda: Tarifa general = b -> b * 1.21. El cálculo cambia sin tocar la clase que lo usa (principio abierto/cerrado).
- Decorator en Java: new Negrita(new Cursiva(new Plano())).dar() devuelve <b><i>hola</i></b>. Cada capa añade su parte y llama a la que envuelve: la más externa es la primera que se ejecuta.
- La biblioteca de Java usa Decorator en las entradas y salidas: new BufferedReader(new InputStreamReader(entrada)). InputStreamReader hace a la vez de Adapter, porque convierte un flujo de bytes en uno de caracteres.
- Strategy frente a State: el código es casi igual. En Strategy elige el algoritmo el cliente; en State cambia el propio objeto.
- Strategy frente a Template Method: Strategy usa composición y se cambia en ejecución; Template Method usa herencia y queda fijado al compilar.

### 11. Ejercicios resueltos de Java y UML
| Código | Resultado | Por qué |
| --- | --- | --- |
| class P { int f() {…} } y class H extends P { private int f() {…} } | No compila | Al sobrescribir no se puede reducir la visibilidad |
| final class P {} y class H extends P {} | No compila | De una clase final no se hereda |
| abstract class P {} y new P() | No compila | Una clase abstracta no se instancia |
| Subclase no abstracta que no implementa un método abstracto | No compila | Debe implementarlo o declararse abstract |
| int f() y double f() en la misma clase | No compila | El tipo devuelto no distingue la sobrecarga |
| class P { P(int a) {} } y class H extends P {} | No compila | El constructor de H llama a super() sin parámetros, y no existe |
| A p = new A(); B q = (B) p; siendo B subclase de A | Compila y falla al ejecutar: ClassCastException | El objeto real es un A, no un B |
| final List<String> l = new ArrayList<>(); l.add("x"); | Funciona | final fija la referencia, no el contenido |
| new String("a") == new String("a") | false | == compara referencias; equals() compara el contenido y da true |

- Enlace dinámico: A tiene String quien() { return "A"; } y String saluda() { return "Soy " + quien(); }. B hereda de A y redefine quien() para devolver "B". Con A a = new B(), a.saluda() devuelve «Soy B»: manda el tipo del OBJETO, también dentro de los métodos heredados.
- Los atributos NO son polimórficos: si A y B declaran cada uno int x (1 y 2), con A a = new B() la expresión a.x vale 1 y ((B) a).x vale 2. En los atributos y en los métodos static manda el tipo de la REFERENCIA.
- Orden de construcción: new B() ejecuta primero el constructor de A y después el de B. Con mensajes en ambos se ve «A B».
- Sobrecarga y compilación: con m(Object o) y m(String s), si Object o = "hola", m(o) llama a la versión de Object y m("hola") a la de String. La versión la elige el compilador según el tipo declarado.
- De UML a Java. Composición: la clase Expediente crea sus Documento dentro y no los entrega fuera. Agregación: Departamento recibe por parámetro una lista de Empleado que ya existía. Dependencia: el método enviar(Correo c) usa Correo, pero no lo guarda en ningún atributo.
- Multiplicidad y atributos: 1 es una referencia obligatoria; 0..1, una referencia que puede ser null u Optional; * es una colección, como List<Documento>.
- Navegabilidad: una flecha de Pedido hacia Cliente significa que Pedido conoce a Cliente; al revés, no.
- Dos interfaces con el mismo método default: la clase que implementa ambas no compila hasta que lo redefine. Dentro puede elegir una con X.super.saluda().
- Los record comparan por contenido: con record P(int a) {}, new P(1).equals(new P(1)) da true, aunque == da false.
- Lectura de un caso. «Un expediente tiene uno o varios documentos, que se borran con él. Lo tramita un solo funcionario, que puede llevar muchos expedientes». Solución: composición de Expediente (1) a Documento (1..*) y asociación entre Funcionario (1) y Expediente (0..*).

### 12. Cómo lo pregunta el tribunal
- Primera parte: definiciones (instancia, sobrecarga frente a sobrescritura, polimorfismo), qué no es una propiedad de la OO (durabilidad), principios (DIP, GRASP), clasificación de patrones (¿Singleton es creacional?, ¿Iterator de comportamiento?), versión de UML y diagramas de cada categoría.
- Supuestos de desarrollo: identificar el patrón en un fragmento de código (Builder, Adapter, Strategy), elegir el diagrama UML adecuado (secuencia para un flujo de mensajes, estados para el ciclo de vida, casos de uso con sus actores), poner multiplicidades, modificadores Java (public, final), clases de la API (LocalDateTime, Object) y pruebas con JUnit.
- Truco: si la pregunta habla de «mensajes entre participantes en el tiempo» es secuencia; de «estados y eventos de un objeto», máquina de estados; de «flujo de acciones de un proceso», actividad.

### Trampas típicas del tribunal INAP
- La durabilidad NO es una característica del modelo orientado a objetos (es una propiedad ACID).
- Sobrecarga = mismo nombre y distintos parámetros; sobrescritura = misma firma en la subclase.
- El tribunal ha llamado «polimorfismo» al uso del mismo nombre de método con distintos parámetros: la sobrecarga es polimorfismo ad hoc.
- Factory Method crea objetos de un tipo; Abstract Factory, familias de objetos relacionados.
- Añadir responsabilidades dinámicamente a un objeto es Decorator, no Composite.
- Adapter reutiliza una clase con interfaz incompatible (una librería ya compilada).
- Singleton es creacional; Iterator, Observer y Strategy son de comportamiento.
- Builder construye un objeto complejo paso a paso.
- UML modela estructura Y comportamiento; no es solo estático ni es una metodología.
- La última versión de UML es la 2.5 (2.5.1, de 2017).
- El diagrama de paquetes es de estructura; el de secuencia es de interacción (comportamiento).
- En UML, − es private, # protected, ~ package y + public.
- Rombo vacío = agregación; rombo relleno = composición.
- final class impide que otras clases hereden de ella.
- La clase raíz de Java es Object (Throwable es la raíz de las excepciones).
- «include» es obligatorio; «extend» es opcional y condicionado.
- Los métodos sobrescritos dependen del tipo del OBJETO; los atributos y los métodos static, del tipo de la REFERENCIA.
- Al sobrescribir se puede ampliar la visibilidad, nunca reducirla.
- final en una referencia impide reasignarla, no modificar el objeto.
- Strategy y State tienen casi el mismo código: en Strategy elige el cliente; en State, el propio objeto.
- En «extend» la flecha sale del caso que extiende y llega al caso base; en «include» sale del base y llega al incluido.

### Flashcards de memorización rápida
- **P:** Instancia **R:** Ejemplar concreto e individualizado de una clase con su propio estado.
- **P:** Sobrecarga frente a sobrescritura **R:** Sobrecarga: mismo nombre, distintos parámetros (compilación). Sobrescritura: misma firma en la subclase (ejecución).
- **P:** Principio de inversión de dependencias **R:** Alto y bajo nivel dependen de abstracciones, no unos de otros.
- **P:** GRASP **R:** Patrones de Larman para asignar responsabilidades: Experto, Creador, Controlador, Bajo acoplamiento, Alta cohesión…
- **P:** Patrones creacionales GoF **R:** Singleton, Factory Method, Abstract Factory, Builder y Prototype.
- **P:** Patrones estructurales GoF **R:** Adapter, Bridge, Composite, Decorator, Facade, Flyweight y Proxy.
- **P:** Observer **R:** Notifica automáticamente a los observadores cuando cambia el estado del sujeto.
- **P:** Strategy **R:** Algoritmos intercambiables elegidos en tiempo de ejecución.
- **P:** Decorator **R:** Añade funcionalidad a un objeto dinámicamente, sin afectar a otros.
- **P:** Diagramas de estructura UML **R:** Clases, objetos, componentes, despliegue, paquetes, estructura compuesta y perfiles.
- **P:** Diagrama UML para la secuencia de mensajes **R:** Diagrama de secuencia.
- **P:** Visibilidad UML **R:** + public, − private, # protected, ~ package.
- **P:** Agregación frente a composición **R:** Agregación: rombo vacío, partes independientes. Composición: rombo relleno, partes ligadas al todo.
- **P:** Cómo impedir heredar de una clase Java **R:** Declararla final: final class Ejercicio.
- **P:** Código disperso (scattered) **R:** Comportamiento transversal duplicado por toda la aplicación; lo resuelve la programación orientada a aspectos.
- **P:** A a = new B(). ¿Qué versión de un método sobrescrito se ejecuta? **R:** La de B: manda el tipo del objeto (enlace dinámico).
- **P:** A a = new B(). Si las dos clases declaran el atributo x, ¿cuál da a.x? **R:** El de A: los atributos dependen del tipo de la referencia.
- **P:** Clase que implementa una interfaz y recibe otro objeto de esa misma interfaz para ampliarlo **R:** Decorator.
- **P:** Diagrama de secuencia UML: ¿cómo se distingue un mensaje síncrono de uno asíncrono? **R:** Síncrono: punta de flecha rellena, el emisor espera. Asíncrono: punta abierta, no espera. La respuesta va en línea discontinua.

### Preguntas oficiales reales INAP 2019-2025 (24 preguntas)
1. **[2025]** ¿Qué patrón de diseño de comportamiento se utiliza para notificar automáticamente a múltiples objetos sobre los cambios de estado de un sujeto, manteniendo un acoplamiento débil?
   - **Respuesta correcta:** Observer.
   - **Clave:** Observer define una relación uno a muchos: cuando el sujeto cambia de estado, notifica a sus observadores sin conocer sus clases concretas. Singleton y Factory Method son creacionales y Adapter, estructural.
2. **[2025]** En una arquitectura de herencia simple, si una subclase define un método con la misma lista de parámetros que un método de su superclase para especializar su comportamiento, ¿qué concepto se está aplicando?
   - **Respuesta correcta:** Sobrescritura (Overriding).
   - **Clave:** Sobrescribir (overriding) es redefinir en la subclase un método heredado con la misma firma. Sobrecargar (overloading) es definir métodos con el mismo nombre y distintos parámetros.
3. **[2025]** En un diagrama de clases UML, ¿qué significado tiene el símbolo de resta ( - ) colocado antes del nombre de un atributo o método?
   - **Respuesta correcta:** Indica que el elemento tiene una visibilidad de tipo private.
   - **Clave:** Visibilidad en UML: + público, - privado, # protegido y ~ de paquete.
4. **[2025]** ¿Qué principio de diseño establece que las clases de alto nivel no deben depender de las de bajo nivel, sino que ambas deben depender de abstracciones?
   - **Respuesta correcta:** Dependency Inversion Principle (DIP).
   - **Clave:** El principio de inversión de dependencias (la «D» de SOLID) dice que los módulos de alto nivel no deben depender de los de bajo nivel, sino ambos de abstracciones.
5. **[2025]** Dentro de los patrones de diseño del "Gang of Four" (GoF), ¿cuál es la diferencia fundamental entre el patrón Factory Method y el patrón Abstract Factory?
   - **Respuesta correcta:** Factory Method sirve para crear objetos de un mismo tipo, mientras que Abstract Factory permite crear objetos de una misma familia.
   - **Clave:** Factory Method delega en las subclases la creación de un producto; Abstract Factory ofrece una interfaz para crear familias de objetos relacionados. Ambos son patrones creacionales.
6. **[2025]** En UML, ¿qué tipo de diagrama se utiliza para representar la interacción entre objetos o participantes mediante los mensajes que se intercambian entre ellos?
   - **Respuesta correcta:** Diagrama de secuencia.
   - **Clave:** El diagrama de secuencia representa la interacción entre participantes mediante los mensajes que intercambian, ordenados en el tiempo.
7. **[2024]** En diseño y programación orientada a objetos, una relación de generalización entre clases:
   - **Respuesta correcta:** Implica que la subclase hereda las propiedades, el comportamiento y las relaciones de la superclase, a la vez que puede añadir sus propias propiedades, relaciones y comportamiento.
   - **Clave:** La generalización (herencia) hace que la subclase herede propiedades, comportamiento y relaciones de la superclase y pueda añadir los suyos. Se dibuja con línea continua y triángulo hueco hacia la superclase; b) describe la asociación y c), la agregación.
8. **[2024]** Señale la respuesta INCORRECTA respecto al Lenguaje de Modelado Unificado (UML):
   - **Respuesta correcta:** Muestra únicamente el modelado estático de un sistema software, que puede utilizarse en las diferentes fases de su ciclo de desarrollo.
   - **Clave:** UML modela tanto la estructura (diagramas de clases, componentes, despliegue…) como el comportamiento (casos de uso, secuencia, actividad, estados…).
9. **[2024]** Señale la respuesta INCORRECTA. El patrón de diseño "Composite":
   - **Respuesta correcta:** Se recomienda su uso cuando se quiere añadir responsabilidades a objetos concretos de manera dinámica y transparente y sin afectar a otros objetos.
   - **Clave:** Composite compone objetos en árbol y trata igual a los simples y a los compuestos. Añadir responsabilidades de forma dinámica y transparente es el patrón Decorator.
10. **[2023]** ¿Cuál de los siguientes términos hace referencia a patrones generales de software para asignación de responsabilidades en el diseño orientado a objetos?
   - **Respuesta correcta:** GRASP
   - **Clave:** GRASP (General Responsibility Assignment Software Patterns), de Craig Larman, son patrones para asignar responsabilidades a las clases: Experto en información, Creador, Controlador, Bajo acoplamiento, Alta cohesión, etc.
11. **[2023]** Según METRICA v3, ¿cuál es diagrama que describe en detalle un determinado escenario de un caso de uso?
   - **Respuesta correcta:** Diagrama de Interacción.
   - **Clave:** En Métrica v3, el diagrama de interacción (de secuencia o de colaboración) describe en detalle un escenario concreto de un caso de uso.
12. **[2019]** Respecto a los patrones de diseño GoF (Gang of Four), indique cuál de las siguientes definiciones se corresponde con el patrón Decorator:
   - **Respuesta correcta:** Proporciona el poder agregar una nueva funcionalidad a un objeto dinámicamente.
   - **Clave:** Decorator añade funcionalidad a un objeto de forma dinámica envolviéndolo. La b) describe Facade, la c) Proxy y la d) Iterator.
13. **[2019]** Cuál de las siguientes afirmaciones NO se corresponde con el lenguaje UML:
   - **Respuesta correcta:** Un tipo de asociación entre elementos estructurales es la dispersión.
   - **Clave:** En UML las relaciones son la asociación (con sus variantes de agregación y composición), la dependencia, la generalización y la realización. La «dispersión» no existe.
14. **[2018]** En UML 2.5, ¿cuál de los siguientes diagramas pertenece a la categoría de diagramas de estructura?
   - **Respuesta correcta:** Diagrama de paquetes.
   - **Clave:** El diagrama de paquetes es de estructura; secuencia, actividad y flujo de información son de comportamiento.
15. **[2018]** ¿Cuál de los siguientes NO es una de las características del modelo orientado a objetos?
   - **Respuesta correcta:** Durabilidad
   - **Clave:** La durabilidad es una propiedad ACID de las transacciones, no una característica del modelo orientado a objetos.
16. **[2018]** Indique cuál de los siguientes es un patrón de tipo creacional:
   - **Respuesta correcta:** Singleton
   - **Clave:** Singleton es creacional; Composite y Proxy son estructurales e Iterator es de comportamiento.
17. **[2025]** En el contexto de la relación entre clases y objetos, ¿cuál es la definición técnica más precisa de una instancia?
   - **Respuesta correcta:** Es un ejemplar concreto e individualizado de una clase que posee su propio estado.
   - **Clave:** Una instancia (objeto) es un ejemplar concreto de una clase que tiene su propio estado (los valores de sus atributos) e identidad.
18. **[2024]** Señale la respuesta INCORRECTA respecto al Lenguaje de Modelado Unificado (UML):
   - **Respuesta correcta:** Muestra únicamente el modelado estático de un sistema software, que puede utilizarse en las diferentes fases de su ciclo de desarrollo.
   - **Clave:** UML modela tanto la estructura (diagramas de clases, componentes, despliegue…) como el comportamiento (casos de uso, secuencia, actividad, estados…).
19. **[2024]** Señale la respuesta INCORRECTA. El patrón de diseño "Composite":
   - **Respuesta correcta:** Se recomienda su uso cuando se quiere añadir responsabilidades a objetos concretos de manera dinámica y transparente y sin afectar a otros objetos.
   - **Clave:** Composite compone objetos en árbol y trata igual a los simples y a los compuestos. Añadir responsabilidades de forma dinámica y transparente es el patrón Decorator.
20. **[2022]** ¿Cuál de las siguientes características NO se corresponde con el modelo orientado a objetos?
   - **Respuesta correcta:** Durabilidad.
   - **Clave:** La durabilidad es una propiedad de las transacciones (la D de ACID), no del modelo orientado a objetos. Este se basa en la abstracción, el encapsulamiento, la modularidad, la jerarquía (herencia) y el polimorfismo.
21. **[2022]** ¿Cuál de los siguientes términos hace referencia a patrones generales de software para asignación de responsabilidades en el diseño orientado a objetos?
   - **Respuesta correcta:** GRASP
   - **Clave:** GRASP (General Responsibility Assignment Software Patterns), de Craig Larman, son patrones para asignar responsabilidades a las clases: Experto en información, Creador, Controlador, Bajo acoplamiento, Alta cohesión, etc.
22. **[2019]** En relación a la representación de los diagramas de casos de uso del Lenguaje de Modelado Unificado (UML), indique la correcta.
   - **Respuesta correcta:** Los diagramas de casos de uso contienen actores, relaciones y casos de usos.
   - **Clave:** Un diagrama de casos de uso contiene actores, casos de uso y relaciones (asociación, include, extend y generalización), normalmente dentro de los límites del sistema.
23. **[2019]** En lo referente a los patrones de diseño GoF (Gang of Four), indique cuál de los siguientes se corresponde con un patrón de comportamiento:
   - **Respuesta correcta:** Iterator
   - **Clave:** Iterator es un patrón de comportamiento. Adapter y Composite son estructurales y Builder es creacional.
24. **[2018]** El patrón de diseño que permite disponer de varios métodos y posibilita elegir cuál utilizar en tiempo de ejecución es:
   - **Respuesta correcta:** Strategy
   - **Clave:** El patrón Strategy encapsula varios algoritmos intercambiables tras una interfaz común y permite elegir uno en tiempo de ejecución.

## Tema III.5: Arquitectura Java EE/Jakarta EE y plataforma .NET: componentes, persistencia, seguridad e interfaces

Tema troncal del Bloque III con altísima presencia en el test y en el supuesto práctico de Desarrollo (56 preguntas oficiales entre 2018 y 2025). Cubre los dos grandes ecosistemas empresariales utilizados en la Administración General del Estado: la arquitectura Java / Jakarta EE (JVM, compilador JIT, perfiles de Jakarta EE, transición javax.* a jakarta.*, Servlets, Faces, CDI, EJB, JAX-RS, JMS, JPA/Hibernate/EclipseLink, JDBC y sus 4 tipos de drivers, JAXB, StAX, MicroProfile, Spring Boot, Maven y servidores de aplicaciones) y la plataforma .NET de código abierto (CLI, CLR, CIL, CTS, CLS, ensamblados bajo demanda, lenguajes C#/F#/VB, NuGet, ASP.NET Core, Razor, Blazor, ADO.NET, Entity Framework Core, .NET MAUI, POCO, tipos anulables, seguridad y despliegue).

### Ideas clave para el examen
- Versiones vigentes (diciembre 2026): Java 25 LTS (sept. 2025, tras Java 21 LTS y 17 LTS), Jakarta EE 11 (Platform GA junio 2025), .NET 10 LTS (nov. 2025, soporte hasta nov. 2028) y .NET 11 STS (nov. 2026). En .NET las versiones pares son LTS (3 años) y las impares STS (2 años).
- En la JVM y en el CLR, el compilador JIT (Just-In-Time) traduce el bytecode (.class) o el código intermedio (CIL/MSIL) a código máquina nativo en tiempo de ejecución.
- Jakarta EE es la evolución de Java EE bajo la Eclipse Foundation. Desde Jakarta EE 9 el espacio de nombres cambió de javax.* a jakarta.* (las preguntas INAP anteriores a 2022 aún citan javax.ejb). OJO: los paquetes de Java SE NO cambiaron: javax.sql, javax.naming y javax.xml.stream siguen siendo javax.
- Equivalencias clave de examen: JVM ↔ CLR · Bytecode ↔ CIL/MSIL · JAR/WAR/EAR ↔ Ensamblado (.dll/.exe) · Maven/Gradle ↔ NuGet (dotnet package add) · Jakarta Persistence (JPA) ↔ Entity Framework Core · JDBC ↔ ADO.NET.
- Drivers JDBC: Tipo 1 (puente JDBC-ODBC, obsoleto), Tipo 2 (API nativa del cliente de BD), Tipo 3 (protocolo de red + middleware) y Tipo 4 (100 % puro Java, protocolo nativo directo del SGBD).
- Los ensamblados en .NET son la unidad mínima de despliegue, versionado y seguridad, y solo se cargan en memoria cuando son necesarios.
- En .NET 10/11 se programa en C#, F# (multiparadigma/funcional) y Visual Basic. ASP.NET Core usa Razor (.cshtml) para vistas y .NET MAUI para aplicaciones multiplataforma de escritorio y móvil.
- Apache Tomcat es un contenedor de Servlets/JSP (no un servidor Jakarta EE completo como WildFly, Payara o Open Liberty). Spring Boot permite crear aplicaciones Java autocontenidas con servidor embebido (mvn spring-boot:run).

### Normativa y referencias oficiales
- Eclipse Foundation · Jakarta EE 11 Platform Specification (https://jakarta.ee/specifications/platform/11/)
- Eclipse MicroProfile (microservicios sobre Jakarta EE) (https://microprofile.io/)
- Oracle · Java SE Documentation (Java 25 LTS / Java 21 LTS) (https://docs.oracle.com/en/java/javase/)
- Microsoft Learn · Documentación oficial de .NET (.NET 10 LTS / .NET 11 STS) (https://learn.microsoft.com/es-es/dotnet/)
- Microsoft Learn · ASP.NET Core, Entity Framework Core y .NET MAUI (https://learn.microsoft.com/es-es/aspnet/core/)
- Spring · Spring Boot Reference Documentation (https://docs.spring.io/spring-boot/)

### 1. Fundamentos de la plataforma Java: JDK, JRE, JVM y compilador JIT
Java se diseñó bajo el principio «escribe una vez, ejecuta en cualquier lugar» (WORA). El código fuente (.java) se compila con javac a un código intermedio independiente de la arquitectura denominado bytecode (.class), que posteriormente ejecuta la Máquina Virtual de Java (JVM) específica de cada sistema operativo.

Dentro de la JVM intervienen tres piezas fundamentales: el Class Loader (carga las clases dinámicamente en memoria), las áreas de memoria en ejecución (Heap para objetos gestionados por el Garbage Collector, Stack por hilo para marcos de llamada y Metaspace para metadatos de clases) y el motor de ejecución, que combina interpretación inicial con el compilador JIT (Just-In-Time). El JIT detecta los fragmentos más ejecutados (hotspots) y los compila a código máquina nativo en tiempo de ejecución para maximizar el rendimiento.

| Componente | Qué incluye | Función principal |
| --- | --- | --- |
| JVM (Java Virtual Machine) | Class Loader, Heap/Stack, Garbage Collector, intérprete y JIT | Ejecuta el bytecode y gestiona memoria y seguridad en tiempo de ejecución |
| JRE (Java Runtime Environment) | JVM + bibliotecas estándar de Java SE | Entorno mínimo para ejecutar aplicaciones Java (desde Java 11 se distribuyen imágenes a medida con jlink) |
| JDK (Java Development Kit) | JRE + compilador (javac), depurador, empaquetador (jar), javadoc | Kit completo para desarrollar, compilar y empaquetar aplicaciones |
| Compilador JIT | Subsistema interno de la JVM (HotSpot C1/C2) | Traduce bytecode a código máquina nativo en tiempo de ejecución |

- En el lenguaje Java (preguntado en INAP): los identificadores pueden empezar por letra, guion bajo (_) o signo dólar ($); una clase abstract puede carecer de implementación completa y no puede instanciarse directamente; una clase hereda de una sola superclase (extends) pero puede implementar múltiples interfaces (implements).
- Colecciones clave de Java SE (java.util): List (ordenada, admite duplicados: ArrayList, LinkedList), Set (NO admite duplicados: HashSet, TreeSet) y Map (pares clave-valor sin claves duplicadas: HashMap, TreeMap).

### 2. De J2EE y Java EE a Jakarta EE: historia, perfiles y espacio de nombres
La plataforma empresarial Java nació en Sun Microsystems como J2EE (1999), pasó a denominarse Java EE desde la versión 5 (Oracle adquirió Sun en 2010) y en 2017 fue transferida a la Eclipse Foundation bajo el nombre Jakarta EE. No es un producto concreto ni un único servidor, sino un conjunto abierto de especificaciones estándar que implementan distintos proveedores.

El hito técnico más importante para el opositor ocurrió en Jakarta EE 9 (2020): por motivos de marca registrada de Oracle, todos los paquetes empresariales migraron del espacio de nombres javax.* a jakarta.* (por ejemplo, javax.servlet → jakarta.servlet, javax.persistence → jakarta.persistence, javax.ejb → jakarta.ejb). Jakarta EE 10 (2022) introdujo el Core Profile para microservicios y Jakarta EE 11 (GA en junio de 2025) incorporó soporte para Java 17/21, hilos virtuales y la nueva especificación Jakarta Data.

| Perfil de Jakarta EE | Alcance | Caso de uso habitual |
| --- | --- | --- |
| Core Profile (desde EE 10) | Subconjunto mínimo: CDI Lite, JAX-RS, JSON-P/B, Annotations | Microservicios ligeros y compilación nativa (AOT) |
| Web Profile | Core + Servlet, Faces (JSF), Pages (JSP), Persistence (JPA), Transactions (JTA), Security | Aplicaciones web empresariales estándar sin mensajería ni conectores heredados |
| Full Platform | Web Profile + Enterprise Beans completo, Messaging (JMS), Batch, Mail y Connectors (JCA). Los servicios SOAP (XML Web Services) y XML Binding eran opcionales y salieron de la plataforma en Jakarta EE 11 | Sistemas corporativos complejos con integración asíncrona y mensajería |

### 3. Arquitectura multicapa y especificaciones clave de Jakarta EE
Una aplicación Jakarta EE se organiza en capas lógicas ejecutadas dentro de contenedores gestionados: el contenedor web (aloja Servlets, JSP y Faces), el contenedor de negocio/CDI (gestiona la inyección de dependencias, transacciones y EJB) y la capa de persistencia e integración (JPA, JMS, JCA). Los contenedores proporcionan de forma declarativa servicios transversales como pooling de conexiones, transacciones distribuidas (JTA) y control de seguridad.

| Especificación Jakarta EE | Nombre clásico Java EE | Función principal |
| --- | --- | --- |
| Jakarta Servlet | Java Servlet | Procesa peticiones y respuestas HTTP en el servidor (base del contenedor web) |
| Jakarta Faces / Pages | JSF / JSP | Interfaces web orientadas a componentes (Faces) y plantillas HTML dinámicas (JSP) |
| Jakarta CDI | CDI (Contexts and Dependency Injection) | Inyección de dependencias y gestión del ciclo de vida de beans en toda la plataforma |
| Jakarta Enterprise Beans | EJB (paquete clásico javax.ejb) | Componentes de lógica de negocio (Stateless, Stateful, Singleton y Message-Driven Beans) |
| Jakarta RESTful Web Services | JAX-RS | Creación de APIs REST mediante anotaciones (@Path, @GET, @POST, @Produces) |
| Jakarta Persistence | JPA | Mapeo objeto-relacional (ORM) estándar; equivalente funcional a Entity Framework Core |
| Jakarta Messaging | JMS | Mensajería asíncrona orientada a colas (punto a punto) y tópicos (publicación/suscripción) |
| Jakarta XML Binding | JAXB | Mapeo bidireccional (marshalling/unmarshalling) entre clases Java y documentos XML |
| Jakarta Security | Java EE Security API | Autenticación, autorización declarativa (@RolesAllowed) y almacenes de identidad |

- Procesamiento XML en Java (muy preguntado): DOM carga todo el árbol en memoria; SAX es orientado a eventos tipo push (solo lectura secuencial); StAX (Streaming API for XML) es orientado a eventos tipo pull controlado por la aplicación; JAXB mapea XML a objetos Java.
- Empaquetado estándar: JAR (Java Archive, bibliotecas y módulos EJB/Spring Boot), WAR (Web Application Archive, aplicación web con WEB-INF/web.xml) y EAR (Enterprise Archive, agrupa varios WAR y JAR en una única unidad de despliegue).

### 4. Persistencia en Java: JDBC (4 tipos de drivers), JNDI y JPA
El acceso a bases de datos relacionales en Java se apoya en dos niveles: JDBC (Java Database Connectivity, paquete java.sql / javax.sql) como API de bajo nivel para ejecutar SQL, y JPA (Jakarta Persistence) como capa ORM de alto nivel que mapea tablas a clases anotadas con @Entity.

En servidores de aplicaciones corporativos, las conexiones a base de datos no se abren con credenciales fijas en cada clase, sino mediante un DataSource (paquete javax.sql) localizado por nombre en el directorio del servidor mediante JNDI (paquete javax.naming), aprovechando así el pool de conexiones gestionado.

| Tipo de driver JDBC | Nombre técnico | Cómo funciona y uso actual |
| --- | --- | --- |
| Tipo 1 | Puente JDBC-ODBC | Traduce llamadas JDBC a ODBC; requiere driver ODBC en el cliente. Eliminado desde Java 8 |
| Tipo 2 | API nativa (parcialmente Java) | Traduce JDBC a llamadas de la biblioteca cliente nativa del SGBD (C/C++) instalada en el equipo |
| Tipo 3 | Protocolo de red (middleware) | Envía llamadas JDBC por red a un servidor middleware intermedio que las traduce al protocolo del SGBD |
| Tipo 4 | Protocolo nativo 100 % Java (Thin) | Habla directamente el protocolo de red del SGBD en Java puro, sin middleware ni librerías nativas. Es el estándar actual |

- Formato de URL JDBC: jdbc:<subprotocolo>://<host>:<puerto>/<bd> (por ejemplo, jdbc:postgresql://localhost:5432/app o jdbc:sqlserver://10.10.1.124:1433;databaseName=app;user=...;password=...).
- JPA (Jakarta Persistence): es una ESPECIFICACIÓN, no una implementación. Sus dos implementaciones más preguntadas son Hibernate ORM y EclipseLink (implementación de referencia clásica). Anotaciones clave: @Entity (marca la clase persistente asociada a una tabla), @Id (clave primaria), @Table, @Column, @OneToMany / @ManyToOne.
- EntityManager gestiona el ciclo de vida de las entidades (persist, find, merge, remove) y las consultas en JPQL (lenguaje orientado a entidades, no a nombres físicos de tablas).
- Patrón DTO (Data Transfer Object): objeto plano usado para transferir datos entre capas (por ejemplo, de servicio a presentación/REST) evitando exponer directamente las entidades JPA.

### 5. Ecosistema Java en la práctica: servidores, MicroProfile, Spring Boot y herramientas
En la Administración del Estado conviven servidores Jakarta EE tradicionales con arquitecturas de microservicios basadas en Eclipse MicroProfile y Spring Boot. Conocer la diferencia entre un contenedor de servlets y un servidor de aplicaciones completo evita una de las trampas más frecuentes del tribunal.

| Herramienta / Servidor | Categoría | Detalle clave de examen |
| --- | --- | --- |
| Apache Tomcat / Eclipse Jetty | Contenedor web (Servlets/JSP) | NO son servidores Jakarta EE completos (carecen de EJB/JMS de serie) |
| WildFly (JBoss), Payara, GlassFish, Open Liberty, WebLogic | Servidores de aplicaciones Jakarta EE | Implementan Web Profile o Full Platform completos |
| Eclipse MicroProfile | Especificación de microservicios | Complementa Jakarta EE con Config, Health, Fault Tolerance, JWT Auth, OpenAPI, Rest Client y Telemetry, que desde la versión 7.0 sustituye a Metrics (Quarkus, Helidon, Open Liberty) |
| Spring Boot | Framework Java (VMware/Broadcom) | Aplicaciones autocontenidas con servidor embebido (Tomcat por defecto, o Jetty), autoconfiguración y arranque con mvn spring-boot:run |
| Maven / Gradle | Gestión de construcción y dependencias | Maven usa pom.xml (ciclo validate, compile, test, package, install); Gradle usa Groovy/Kotlin DSL |

- Logging en Java: SLF4J actúa como fachada estándar sobre implementaciones como Logback o Apache Log4j 2 (la Apache Software Foundation mantiene proyectos como Tomcat, Maven, Log4j, Commons, Struts, Kafka o HTTPClient; ojo con distractores inventados en el test como «Mockete» o «Ruby Hibernation»).
- Pruebas unitarias en Java: JUnit (ejecución de tests) y Mockito (creación de mocks).
- Clientes de servicios web en Java: Apache CXF genera el cliente SOAP a partir del WSDL (herramienta wsdl2java) y también implementa JAX-RS (preguntado en 2024). No lo confundas con Xerces (analizador de XML), Xalan (transformaciones XSLT) ni Flink (procesamiento de flujos de datos).
- JavaBean y Enterprise JavaBean no son lo mismo: un JavaBean es una clase Java normal, con constructor sin argumentos, propiedades con get y set, y serializable; un EJB es un componente de negocio que gestiona el contenedor (javax.ejb, hoy jakarta.ejb).

### 6. Plataforma .NET: evolución histórica, código abierto y lenguajes
Microsoft lanzó originalmente .NET Framework (2002) exclusivamente para Windows (su última versión es la 4.8.1, en mantenimiento). Para dar soporte multiplataforma (Windows, Linux y macOS) y código abierto bajo licencia MIT, Microsoft creó .NET Core (2016) y, a partir de .NET 5 (2020), unificó toda la plataforma bajo el nombre único .NET.

Ciclo de vida: cada noviembre sale una versión mayor; las versiones PARES son LTS (Long-Term Support, 3 años de soporte: .NET 8 LTS, .NET 10 LTS) y las IMPARES son STS (Standard Term Support, 2 años de soporte: .NET 9 STS, .NET 11 STS). .NET 8 y .NET 9 terminaron su soporte el 10-11-2026: quedan con soporte .NET 10 y .NET 11, ambos hasta noviembre de 2028. Los tres lenguajes oficiales soportados en .NET 10 y .NET 11 son C# (orientado a objetos y predominante), F# (multiparadigma con foco funcional) y Visual Basic.

- .NET es un proyecto de código abierto (open source) liderado por Microsoft y la .NET Foundation.
- Entornos de desarrollo: Microsoft Visual Studio (IDE completo en Windows) y Visual Studio Code (editor ligero multiplataforma con C# Dev Kit).
- CLI de .NET (dotnet): herramienta unificada en línea de comandos para crear proyectos (dotnet new), compilar (dotnet build), ejecutar (dotnet run), probar (dotnet test), publicar (dotnet publish) y gestionar paquetes NuGet. Desde .NET 10 la forma principal es dotnet package add <paquete> («sustantivo primero»); la clásica, dotnet add package <paquete>, sigue funcionando.

### 7. Arquitectura interna de .NET: CLI, CLR, CIL, CTS, CLS y ensamblados
La arquitectura de .NET se apoya en el estándar ECMA-335 (Common Language Infrastructure, CLI), que especifica el formato del código ejecutable y el entorno que lo ejecuta, el VES (Virtual Execution System). El CLR es la implementación de Microsoft de ese entorno. Cuando compilas código C#, F# o VB no se genera código máquina directo (salvo compilación Native AOT), sino un código intermedio independiente de la CPU llamado CIL (Common Intermediate Language, históricamente MSIL) empaquetado junto con metadatos dentro de un ensamblado (.dll o .exe).

En tiempo de ejecución interviene el CLR (Common Language Runtime), la máquina virtual de .NET que gestiona la carga de ensamblados, la verificación de tipos, el manejo de excepciones, la seguridad, la recolección de basura (Garbage Collector) y la compilación JIT (Just-In-Time) del CIL a código máquina nativo.

| Componente .NET | Siglas | Función exacta |
| --- | --- | --- |
| CLR | Common Language Runtime | Motor de ejecución: JIT, gestión de memoria (GC), hilos, excepciones y seguridad |
| CIL / MSIL | Common Intermediate Language | Código intermedio independiente de CPU generado por los compiladores C#/F#/VB |
| CTS | Common Type System | Define cómo se declaran y gestionan los tipos de datos (valor y referencia) en todos los lenguajes .NET |
| CLS | Common Language Specification | Subconjunto del CTS más un conjunto de convenciones de uso, para que las bibliotecas funcionen desde cualquier lenguaje .NET |
| BCL | Base Class Library | Biblioteca estándar de clases (System.*: colecciones, E/S, red, criptografía, LINQ) |
| Ensamblado (Assembly) | .dll / .exe | Unidad mínima de despliegue, versionado y carga: uno o varios ficheros (módulos) con UN solo manifiesto, metadatos y CIL. Solo se carga en memoria si se necesita |

- Espacios de nombres (namespaces): mecanismo lógico para organizar clases y evitar colisiones de nombres (no equivalen necesariamente a un único fichero físico).
- NuGet: gestor de paquetes oficial del ecosistema .NET (equivalente a Maven/npm). Comando para instalar una librería como iText: dotnet package add iText (hasta .NET 9, dotnet add package iText).
- POCO (Plain Old CLR Object): clase sencilla de dominio sin dependencias de frameworks ni atributos de persistencia acoplados; contiene propiedades y lógica simple (ojo con preguntas sobre limitaciones de POCO en serialización/ORM).
- Detalles de C# preguntados en supuestos TAI: tipos valor anulables con «?» (int? Telefono permite almacenar null), liberación determinista de recursos (IDisposable) mediante bloque using (SqlConnection conn = new SqlConnection(cs)) { ... } que garantiza la llamada a Dispose(), conversión de texto a fecha/número con Parse/TryParse (DateTime.Parse), y programación orientada a aspectos (POA) en .NET con herramientas como PostSharp.

### 8. Persistencia en .NET: ADO.NET y Entity Framework Core
Al igual que Java separa JDBC y JPA, .NET ofrece dos niveles complementarios de acceso a datos: ADO.NET para control directo con SQL y Entity Framework Core (EF Core) como ORM estándar.

ADO.NET se estructura en dos modelos: conectado (DataReader, lectura rápida hacia delante manteniendo la conexión abierta) y desconectado (DataSet y DataTable, caché relacional en memoria rellenada por un DataAdapter).

| Objeto ADO.NET | Función | Ejemplo en SQL Server / MySQL |
| --- | --- | --- |
| Connection | Establece y gestiona la conexión física con el SGBD | SqlConnection / MySqlConnection |
| Command | Ejecuta sentencias SQL o procedimientos almacenados (ExecuteReader, ExecuteNonQuery, ExecuteScalar) | SqlCommand / MySqlCommand(query, conn) |
| DataReader | Flujo conectado de solo lectura y solo avance (máximo rendimiento) | SqlDataReader |
| DataAdapter + DataSet | Puente entre BD y memoria desconectada (DataSet contiene DataTables) | SqlDataAdapter.Fill(dataSet) |

- En ADO.NET NO existe un objeto llamado «Operation» (distractor clásico de examen INAP).
- Entity Framework Core (EF Core): ORM multiplataforma de código abierto, homólogo funcional de Jakarta Persistence (JPA). Trabaja con DbContext, DbSet<T>, migraciones de esquema y consultas tipadas mediante LINQ (Language Integrated Query). Soporta enfoques Code-First y Database-First.
- Dapper: micro-ORM muy extendido en .NET cuando se requiere el rendimiento de SQL puro con mapeo automático a objetos POCO.

### 9. Interfaces de usuario y desarrollo web en .NET: ASP.NET Core, Razor, Blazor y .NET MAUI
El ecosistema .NET cubre tanto aplicaciones web y APIs como clientes de escritorio y móviles desde una misma base de código.

| Tecnología .NET | Ámbito | Características clave |
| --- | --- | --- |
| ASP.NET Core | Web y APIs REST (multiplataforma) | Incluye MVC, Razor Pages, Minimal APIs y SignalR (tiempo real). Usa el servidor Kestrel (a menudo detrás de IIS o Nginx) |
| Razor | Sintaxis de plantillas (.cshtml / .razor) | Combina marcado HTML con código C# precedido de @ para generar vistas dinámicas |
| Blazor | UI web interactiva en C# | Permite escribir componentes front-end en C# sin JavaScript (ejecutados en servidor por SignalR o en navegador vía WebAssembly) |
| .NET MAUI | Escritorio y móvil multiplataforma | Multi-platform App UI (evolución de Xamarin.Forms): crea apps nativas para Android, iOS, macOS y Windows desde un único proyecto |
| WPF / Windows Forms | Escritorio solo Windows | Marcos clásicos de escritorio Windows que siguen soportados en .NET moderno |

### 10. Seguridad en Jakarta EE y .NET
Ambas plataformas integran la seguridad a nivel de contenedor o middleware, separando autenticación (verificar quién es el usuario: cookies, OIDC/OAuth 2.0, JWT, certificados X.509, Kerberos/Active Directory) de autorización (verificar qué puede hacer: roles y políticas).

- Jakarta EE (Jakarta Security): soporta seguridad declarativa mediante anotaciones (@RolesAllowed, @PermitAll, @DenyAll) o descriptores (web.xml), y seguridad programática (SecurityContext.isCallerInRole). En entornos AGE es habitual la integración con Cl@ve (SAML 2.0 / OIDC) y certificados X.509.
- ASP.NET Core: pipeline de middleware (app.UseAuthentication() siempre ANTES de app.UseAuthorization()), atributo [Authorize(Roles = "...")] y políticas basadas en Claims. ASP.NET Core Identity gestiona usuarios, contraseñas con PBKDF2, MFA y bloqueos; incluye protección anti-CSRF automática en formularios Razor y API de Data Protection para cifrar cookies y tokens.
- Consultas parametrizadas: obligatorias tanto en JDBC (PreparedStatement) / JPA como en ADO.NET (SqlParameter) / EF Core para prevenir inyección SQL.

### 11. Comparativa directa Jakarta EE vs. .NET y novedades 2025–2026
El tribunal cruza a menudo los términos de una y otra plataforma.

| Concepto | Ecosistema Java / Jakarta EE | Ecosistema .NET |
| --- | --- | --- |
| Máquina virtual | JVM (HotSpot) | CLR (CoreCLR) |
| Código intermedio | Bytecode (.class) | CIL / MSIL |
| Compilación en ejecución | JIT Compiler | JIT Compiler (RyuJIT) + opción Native AOT |
| Unidad de empaquetado | JAR / WAR / EAR | Ensamblado (.dll / .exe) |
| Gestor de paquetes | Maven / Gradle | NuGet (dotnet package add) |
| Acceso BD bajo nivel | JDBC (Drivers tipos 1–4) | ADO.NET (Connection, Command, DataReader) |
| ORM estándar | Jakarta Persistence (JPA: Hibernate, EclipseLink) | Entity Framework Core (EF Core) |
| Web / Vistas / APIs | Servlet, Faces (JSF), JAX-RS, Spring Boot | ASP.NET Core, Razor, Blazor, Minimal APIs |
| Microservicios | Eclipse MicroProfile / Quarkus / Spring Boot | ASP.NET Core + .NET Aspire |
| Versiones vigentes (dic. 2026) | Java 25 LTS (2025) · Jakarta EE 11 (jun. 2025) | .NET 10 LTS (nov. 2025) · .NET 11 STS (nov. 2026) |

- Novedad 2025–2026 en Jakarta EE: Jakarta EE 11 (26/06/2025) incorpora Jakarta Data 1.0 (repositorios de datos estandarizados al estilo Spring Data), exige Java 17 como mínimo y admite Java 21 con hilos virtuales (Project Loom). Elimina las especificaciones opcionales: SOAP with Attachments, XML Binding (JAXB) y XML Web Services (JAX-WS), que siguen existiendo por separado.
- Novedad 2025–2026 en .NET: .NET 10 LTS (11/11/2025, soporte hasta nov. 2028) y .NET 11 STS (10/11/2026) consolidan Native AOT, C# 14/15 y .NET Aspire para orquestación local de aplicaciones distribuidas.
- Jakarta EE 12 está en preparación, con Java 21 como mínimo. Mientras no se publique la plataforma completa, la versión vigente es la 11.

### 12. Código resuelto en Java
Ejecutado con Java 21.

- Colecciones con los elementos 3, 1, 3: ArrayList guarda [3, 1, 3]; TreeSet, [1, 3] (ordenado y sin duplicados); HashSet, 2 elementos sin orden garantizado.
- HashMap: m.put("a", 1); m.put("a", 2) → {a=2}. La clave no se duplica: se sustituye el valor.
- try-with-resources con dos recursos: se abren 1 y 2, se usan y se cierran en orden INVERSO, 2 y 1. Deben implementar AutoCloseable.
- Streams: Stream.of(5, 2, 8, 1).filter(x -> x > 1).map(x -> x * 2).sorted() → [4, 10, 16].
- List.of(1).add(2) compila, pero lanza UnsupportedOperationException: List.of crea listas inmutables.
- Class.forName("javax.sql.DataSource") y javax.naming funcionan en Java 21: son de Java SE. javax.xml.bind (JAXB) ya no está en el JDK desde Java 11: se añade como dependencia jakarta.xml.bind.
- Entidad JPA mínima: @Entity public class Libro { @Id @GeneratedValue private Long id; @ManyToOne private Autor autor; }. Necesita @Entity, un @Id y un constructor sin argumentos (público o protegido).
- JPQL usa nombres de clases y atributos: SELECT l FROM Libro l WHERE l.autor.nombre = :n. SQL usaría la tabla y la columna.
- Interfaces: class C implements A, B es válido; class C extends A, B no compila si A y B son clases. Una interfaz puede tener métodos default con código desde Java 8.
- Streams: asientos.stream().filter(n -> n.getAnio() == 2026).count() cuenta los elementos que cumplen la condición (preguntado). sum() no existe en un Stream de objetos: hay que pasar antes a IntStream con mapToInt. La lista original no cambia y nada se ejecuta hasta la operación terminal (count, collect, forEach).
- Concurrencia: synchronized hace que solo un hilo a la vez ejecute un método o bloque. ExecutorService reparte tareas entre un grupo de hilos: submit() devuelve un Future y get() espera el resultado. Los hilos virtuales (definitivos en Java 21) son muy ligeros y los gestiona la JVM, no el sistema operativo: sirven para miles de tareas que esperan entrada y salida.
- record Punto(int x, int y) {} crea una clase inmutable con constructor, equals, hashCode y toString. Imprime Punto[x=1, y=2]. sealed limita qué clases pueden heredar: sealed interface Figura permits Circulo, Cuadrado.
- Orden en los Map: HashMap no garantiza ninguno; LinkedHashMap conserva el de inserción; TreeMap ordena por clave. Con z y después a: LinkedHashMap da {z=1, a=2} y TreeMap, {a=2, z=1}.
- Comparar textos: == compara referencias y equals(), el contenido. new String("a") == "a" es false.
- Optional.ofNullable(nombre).orElse("vacío") evita un NullPointerException.
- Recolector de basura por defecto en un servidor: G1. ZGC busca pausas mínimas. No se puede forzar: System.gc() es solo una sugerencia.
- Spring: @Autowired inyecta una dependencia (hoy se prefiere el constructor); @Component, @Service y @Repository marcan las clases que gestiona el contenedor; @RestController es @Controller más @ResponseBody. En Jakarta EE, @Inject, y @Stateless, @Stateful y @Singleton para los EJB.

### 13. Código resuelto en C# y .NET
Ejecutado con .NET 10.

| Código | Resultado | Por qué |
| --- | --- | --- |
| int? t = null; t.HasValue y t ?? -1 | False y -1 | ?? da el valor alternativo cuando hay null |
| int.TryParse("12a", out var n) | False, n = 0 | TryParse no lanza excepción |
| int.Parse("12a") | FormatException | Parse sí la lanza |
| ref int a (a++) y out int b (b = 7), con x = 1 | x = 2, y = 7 | ref exige variable inicializada; out obliga a asignarla dentro |
| struct: b = a; b.X = 9 → a.X | 1 | El struct es tipo VALOR: se copia |
| class: d = c; d.X = 9 → c.X | 9 | La clase es tipo REFERENCIA: ambos apuntan al mismo objeto |
| {5, 2, 8}.Where(v => v > 2).Select(v => v * 2).OrderBy(v => v) | 10, 16 | LINQ: filtra, transforma y ordena |
| string s = "tai", otra con el mismo texto: s == u | True | En C#, == compara el CONTENIDO de los string; en Java, la referencia |

- using (var r = new R()) { … }: al salir del bloque se llama a Dispose(), aunque haya una excepción.
- Un case con código y sin break no compila: error CS0163.
- Ciclo con la CLI: dotnet new webapi → dotnet package add → dotnet build → dotnet test → dotnet publish. Equivale en Maven a: archetype:generate → dependencia en pom.xml → compile → test → package.
- ADO.NET: ExecuteReader para SELECT con filas, ExecuteScalar para un único valor (COUNT) y ExecuteNonQuery para INSERT, UPDATE y DELETE: devuelve el número de filas afectadas.
- Ciclo de soporte: un proyecto que empieza en diciembre de 2026 y no quiere migrar cada año elige .NET 10, que es LTS. .NET 11 (STS) termina en la misma fecha, el 14-11-2028.
- Asincronía: un método asíncrono se declara con async y devuelve Task, o Task<T> si da un valor; dentro se usa await. Correcto: async Task DevolverDato() (preguntado). «async Thread<int>» no existe y await no va en la declaración. await libera el hilo mientras espera; no crea uno nuevo.
- Consulta asíncrona con Entity Framework Core: await context.Usuarios.Where(u => u.Apellido1.Contains(texto)).ToListAsync(); (preguntado). Contains se traduce a LIKE en SQL.
- Trazas: ILogger tiene un método por nivel: LogTrace, LogDebug, LogInformation, LogWarning, LogError y LogCritical. Correcto: logger.LogInformation("…") (preguntado). LogWarn no existe.

### 14. Cómo lo pregunta el tribunal del INAP
Son 56 preguntas oficiales entre 2018 y 2025, en la primera parte y en los supuestos. Se repiten:

- Definiciones de arquitectura interna: qué hace el JIT (compila código intermedio a código máquina en tiempo de ejecución), qué hace el CLR (excepciones, memoria, hilos), cómo cargan los ensamblados (bajo demanda, solo si se necesitan) y qué es .NET (plataforma abierta y multiplataforma de Microsoft).
- Versiones y lenguajes vigentes: lenguajes de .NET 10 (C#, F# y Visual Basic), última versión LTS de .NET (en 2024 fue .NET 8; hoy en diciembre de 2026 la última LTS es .NET 10) y qué es .NET MAUI o Razor.
- Equivalencias y herramientas: homólogo de Entity Framework Core en Jakarta EE (Jakarta Persistence / JPA), implementaciones de JPA (Hibernate, EclipseLink), qué es NuGet y cómo se instala un paquete (dotnet package add), qué es Spring Boot y cómo se ejecuta con Maven (mvn spring-boot:run).
- Drivers JDBC y acceso a datos: diferenciar los 4 tipos de drivers JDBC (especialmente tipo 3 middleware vs. tipo 4 puro Java), paquetes javax.naming y javax.sql para DataSource/JNDI, y los 4 objetos de ADO.NET (cazando distractores falsos como «Operation»).
- Código y XML en el supuesto de Desarrollo: @Entity en JPA, bloques using para IDisposable en C#, tipos anulables (int?), DateTime.Parse, Set sin duplicados en Java, JAXB (XML↔clases) y StAX (streaming XML).

### Trampas típicas del tribunal INAP
- Apache Tomcat NO es un servidor de aplicaciones Jakarta EE completo: es un contenedor de Servlets y JSP.
- JPA (Jakarta Persistence) NO es un framework ni una implementación concreta, sino una especificación; Hibernate y EclipseLink son sus implementaciones.
- En .NET las versiones PARES son LTS (3 años: .NET 8, .NET 10) y las IMPARES son STS (2 años: .NET 9, .NET 11). En preguntas de 2024 la respuesta correcta era .NET 8 LTS, pero a diciembre de 2026 la última LTS es .NET 10.
- Los ensamblados .NET NO se cargan todos al arrancar el programa: solo se cargan en memoria cuando son necesarios.
- No confundir el compilador javac (compila .java a bytecode antes de ejecutar) con el compilador JIT (traduce bytecode/CIL a código máquina EN TIEMPO DE EJECUCIÓN).
- JDBC Tipo 3 usa protocolo de red + servidor middleware intermedio; JDBC Tipo 4 es 100 % puro Java y habla directo con el SGBD sin middleware.
- En ADO.NET los objetos básicos son Connection, Command, DataReader y DataAdapter/DataSet; NO existe ningún objeto «Operation».
- Desde Jakarta EE 9 el paquete de especificaciones es jakarta.* (jakarta.persistence, jakarta.ejb, jakarta.servlet), aunque en preguntas antiguas (2018–2023) siga apareciendo javax.*. Los paquetes de Java SE (javax.sql, javax.naming) no cambian.
- En ASP.NET Core, app.UseAuthentication() debe ir SIEMPRE antes de app.UseAuthorization() en el pipeline.
- Razor NO es un lenguaje de programación independiente ni un servidor web: es la sintaxis de plantillas que combina HTML y C# en ASP.NET Core.
- .NET MAUI sirve tanto para aplicaciones móviles (Android/iOS) como de escritorio nativas (Windows/macOS), no solo para móvil.
- En Java, una clase solo puede heredar de UNA clase (extends), pero puede implementar MÚLTIPLES interfaces (implements).
- En colecciones Java, Set NO admite duplicados (List sí los admite).
- StAX es streaming XML tipo pull; SAX es tipo push; DOM carga todo el documento en memoria; JAXB mapea XML a clases Java.
- En C#, un tipo de valor como int no acepta null por defecto; para hacerlo anulable se escribe int? (Nullable<int>).
- NuGet es el gestor de paquetes de .NET (no de Java); la orden moderna (.NET 10) es dotnet package add <nombre>, que es la que dio por buena el examen extraordinario de 2025 frente a dotnet add package <nombre>, la clásica, que también funciona.
- javax.sql y javax.naming NO pasaron a jakarta: son de Java SE, no de Jakarta EE.
- En C#, == entre string compara el contenido; en Java compara referencias.
- struct es tipo valor y class tipo referencia: al asignar, el primero se copia.
- ExecuteNonQuery devuelve filas afectadas; ExecuteScalar, un único valor.
- CLI tiene dos sentidos en .NET: Common Language Infrastructure (la norma ECMA-335) y Command-Line Interface (la orden dotnet). Y no confundas CTS (todos los tipos) con CLS (solo lo común a todos los lenguajes).

### Flashcards de memorización rápida
- **P:** ¿Qué hace el compilador JIT en la JVM y en el CLR? **R:** Compila el código intermedio (bytecode o CIL) a código máquina nativo en tiempo de ejecución.
- **P:** ¿Cuáles son los 3 lenguajes oficiales de .NET 10/11? **R:** C#, F# (multiparadigma/funcional) y Visual Basic.
- **P:** ¿Qué versión de .NET es la última LTS vigente en diciembre de 2026 y cuál es la última STS? **R:** .NET 10 es la última LTS (nov. 2025, soporte hasta nov. 2028); .NET 11 es la última STS (nov. 2026). Pares = LTS, impares = STS.
- **P:** ¿Qué versión de Jakarta EE y de Java LTS están vigentes en diciembre de 2026? **R:** Jakarta EE 11 (Platform GA junio 2025) y Java 25 LTS (septiembre 2025, tras Java 21 LTS y 17 LTS).
- **P:** ¿Cuál es el homólogo funcional de Entity Framework Core (.NET) en Jakarta EE? **R:** Jakarta Persistence (JPA), implementado por Hibernate ORM o EclipseLink.
- **P:** Diferencia entre driver JDBC Tipo 3 y Tipo 4 **R:** Tipo 3 usa un protocolo de red y un servidor middleware intermedio; Tipo 4 es 100 % puro Java y habla directamente el protocolo nativo del SGBD.
- **P:** ¿Cómo se cargan en memoria los ensamblados (.dll/.exe) en .NET? **R:** Bajo demanda: solo se cargan en memoria si son necesarios; si no se usan, no se cargan.
- **P:** ¿Qué es .NET MAUI? **R:** Framework multiplataforma de .NET para crear aplicaciones nativas móviles (Android, iOS) y de escritorio (Windows, macOS) desde un único código.
- **P:** ¿Qué es Razor en ASP.NET Core? **R:** Sintaxis de plantillas (.cshtml/.razor) que mezcla HTML y C# (con @) para generar vistas web dinámicas.
- **P:** ¿Qué diferencia hay entre WAR, JAR y EAR en Java? **R:** JAR empaqueta bibliotecas/clases o apps autocontenidas; WAR empaqueta una aplicación web; EAR agrupa varios WAR y módulos empresariales.
- **P:** ¿Qué comando de Maven arranca una aplicación Spring Boot y qué comando .NET añade un paquete NuGet? **R:** Spring Boot: mvn spring-boot:run · .NET NuGet: dotnet package add <NombrePaquete> (hasta .NET 9, dotnet add package).
- **P:** ¿Qué paquetes Java se usan para obtener una conexión a BD por JNDI/DataSource? **R:** javax.naming (JNDI) y javax.sql (DataSource).
- **P:** ¿Qué especificación complementa a Jakarta EE para microservicios? **R:** Eclipse MicroProfile (Config, Health, Fault Tolerance, JWT, OpenAPI, Telemetry; hasta la 6.1, también Metrics).
- **P:** Diferencia entre JAXB y StAX en Java **R:** JAXB mapea elementos XML a clases/objetos Java; StAX procesa documentos XML en flujo (streaming) tipo pull.
- **P:** ¿Cómo se garantiza en C# que un objeto SqlConnection libere sus recursos (Dispose) automáticamente? **R:** Envolviéndolo en un bloque using (SqlConnection conn = new SqlConnection(cs)) { ... } (implementa IDisposable).
- **P:** ¿Qué paquetes javax no cambiaron con Jakarta EE 9? **R:** Los de Java SE: javax.sql, javax.naming, javax.xml.stream…
- **P:** Orden de cierre en try-with-resources **R:** El inverso al de apertura.
- **P:** ExecuteReader, ExecuteScalar y ExecuteNonQuery **R:** Filas; un único valor; número de filas afectadas.
- **P:** Parse y TryParse en C# **R:** Parse lanza FormatException; TryParse devuelve false.
- **P:** ¿Qué sustituye a Metrics en MicroProfile 7? **R:** Telemetry (OpenTelemetry).
- **P:** ¿Cómo se declara en C# un método asíncrono que no devuelve ningún valor? **R:** async Task Metodo(). Si devuelve un entero: async Task<int> Metodo().
- **P:** ¿Qué Map de Java conserva el orden de inserción? **R:** LinkedHashMap. TreeMap ordena por clave y HashMap no garantiza orden.
- **P:** ¿Qué son los hilos virtuales de Java 21? **R:** Hilos ligeros gestionados por la JVM, pensados para miles de tareas que esperan entrada y salida.

### Preguntas oficiales reales INAP 2019-2025 (29 preguntas)
1. **[2025]** ¿Cuál es el componente encargado de compilar el código intermedio a código máquina en tiempo de ejecución en la arquitectura Java EE/Jakarta EE?
   - **Respuesta correcta:** El JIT (Just-In-Time Compiler).
   - **Clave:** La JVM compila a código máquina en tiempo de ejecución el bytecode más usado mediante el compilador JIT (Just-In-Time). El recolector de basura libera memoria y el bytecode es el código intermedio.
2. **[2025]** Dentro de la plataforma .NET, ¿cómo se denomina el componente encargado de ejecutar el manejo de excepciones y la recolección de basura?
   - **Respuesta correcta:** CLR (Common Language Runtime).
   - **Clave:** El CLR es el entorno de ejecución de .NET: compila con JIT el código CIL y gestiona la memoria (recolector de basura), las excepciones y la seguridad. Kestrel es el servidor web de ASP.NET Core y NuGet, el gestor de paquetes.
3. **[2025]** Los ensamblados son, entre otras cosas, las unidades fundamentales de implementación para aplicaciones basadas en la plataforma .NET. Señale cuál es una de sus características:
   - **Respuesta correcta:** Solo se cargan en memoria si son necesarios. Si no se usan, no se cargan.
   - **Clave:** Los ensamblados (.dll o .exe) solo se cargan en memoria cuando se necesitan. En .NET Framework se comparten instalándolos en la caché global de ensamblados (GAC), no «GAP».
4. **[2025]** Las aplicaciones de .NET 10 se pueden escribir en los siguientes lenguajes de programación:
   - **Respuesta correcta:** C#, F# y Visual Basic.
   - **Clave:** Los lenguajes de .NET soportados por Microsoft son C#, F# y Visual Basic.
5. **[2025]** ¿Qué especificación de la Arquitectura Jakarta EE es la homóloga funcional a 'Entity Framework Core' en la plataforma .NET para la gestión de la persistencia?
   - **Respuesta correcta:** Jakarta Persistence.
   - **Clave:** Jakarta Persistence (JPA) es la especificación de mapeo objeto-relacional de Jakarta EE, equivalente a Entity Framework Core; Hibernate y EclipseLink son implementaciones suyas.
6. **[2024]** ¿Qué es .NET MAUI?
   - **Respuesta correcta:** .NET MAUI es un marco multiplataforma para crear aplicaciones móviles y de escritorio nativas con C# y XAML.
   - **Clave:** .NET MAUI (Multi-platform App UI) permite crear apps nativas para Android, iOS, macOS y Windows con C# y XAML; sucede a Xamarin.Forms.
7. **[2024]** En el ámbito de ASP.NET Core, señale la respuesta correcta respecto a Razor:
   - **Respuesta correcta:** Razor es la sintaxis de plantillas utilizada en ASP.NET Core para crear vistas dinámicas en aplicaciones web.
   - **Clave:** Razor es la sintaxis de plantillas de ASP.NET Core que mezcla HTML y C# para generar vistas en el servidor (.cshtml). No es un lenguaje, no se ejecuta en el navegador (eso es Blazor WebAssembly) y @ sirve para pasar de HTML a C#, no al revés.
8. **[2024]** La persistencia en Jakarta EE se gestiona principalmente a través de la especificación Jakarta Persistence API (JPA). Indique la respuesta correcta:
   - **Respuesta correcta:** Normalmente, una entidad representa una tabla en una base de datos relacional y cada instancia de la entidad corresponde a una fila de esa tabla.
   - **Clave:** En JPA, una entidad suele corresponder a una tabla y cada instancia, a una fila. Necesita un proveedor (Hibernate, EclipseLink), su lenguaje de consulta es JPQL y admite relaciones @OneToMany, @ManyToOne, etc.
9. **[2023]** Señale la respuesta correcta sobre los tipos de controladores (drivers) JDBC:
   - **Respuesta correcta:** Los drivers tipo 3 utilizan un protocolo de red y middleware para comunicarse con un servidor.
   - **Clave:** Hay cuatro tipos de controladores JDBC: tipo 1 (puente JDBC-ODBC), tipo 2 (API nativa), tipo 3 (protocolo de red con middleware) y tipo 4 (Java puro con el protocolo del SGBD).
10. **[2023]** Indique cuál de las siguientes NO es una librería de Java proporcionada por la Apache Foundation:
   - **Respuesta correcta:** Mockete
   - **Clave:** Log4j, HttpClient (HttpComponents) y Commons IO son proyectos de la Apache Software Foundation. «Mockete» no existe; la librería de mocks conocida es Mockito, que no es de Apache.
11. **[2023]** Seleccione la respuesta correcta sobre .NET:
   - **Respuesta correcta:** .NET es un proyecto de código abierto.
   - **Clave:** .NET es una plataforma gratuita, de código abierto y multiplataforma de Microsoft, gestionada por la .NET Foundation. Sirve para web, escritorio, móvil, nube, etc., y C# es su lenguaje principal.
12. **[2023]** Señale la respuesta INCORRECTA referente al objeto POCO en .NET:
   - **Respuesta correcta:** Podrá contener miembros como: métodos. eventos y delegados.
   - **Clave:** Según la plantilla oficial, la d). Un POCO (Plain Old CLR Object) es una clase sencilla que no depende de ningún framework: no hereda de clases ni implementa interfaces especiales y se centra en sus propiedades de datos.
13. **[2019]** ¿Cuál de los siguientes NO es un ORM (Mapeador Objeto-Relacional)?
   - **Respuesta correcta:** Ruby Hibernation
   - **Clave:** «Ruby Hibernation» no existe; el ORM de Ruby on Rails es Active Record. Entity Framework, NHibernate y Hibernate sí son ORM.
14. **[2019]** En Java, una clase declarada como 'abstract':
   - **Respuesta correcta:** Puede no estar implementada o estarlo de manera incompleta.
   - **Clave:** Una clase abstract no se puede instanciar y puede tener métodos sin implementar. Está pensada para que la extiendan subclases.
15. **[2019]** En la declaración de una clase en java, ¿mediante qué cláusula es posible definir un listado de uno o varios interfaces para la clase en cuestión?
   - **Respuesta correcta:** Mediante la cláusula 'implements'.
   - **Clave:** En Java, una clase declara las interfaces que implementa con implements, que admite varias: class A extends B implements I1, I2.
16. **[2019]** En el entorno de programación .Net, indique que es un NuGet:
   - **Respuesta correcta:** Un administrador de paquetes.
   - **Clave:** NuGet es el administrador de paquetes de .NET: permite publicar, instalar y actualizar librerías (por ejemplo, con dotnet add package).
17. **[2019]** Indique cuál de las siguientes opciones corresponde a una API de Java para el procesamiento de documentos en formato XML.
   - **Respuesta correcta:** StAX
   - **Clave:** StAX (Streaming API for XML, JSR-173) procesa XML en streaming mediante un modelo pull. JNA y JNI sirven para llamar a código nativo y JPaX no existe; la API de procesamiento XML es JAXP.
18. **[2019]** En JAVA podemos utilizar el interface PreparedStatement para:
   - **Respuesta correcta:** Permitir ejecutar muchas veces una sentencia SQL.
   - **Clave:** PreparedStatement precompila una sentencia SQL con parámetros (?) para ejecutarla muchas veces con valores distintos, y además protege frente a la inyección SQL.
19. **[2018]** En el contexto de Java EE (ahora Jakarta EE), ¿en qué paquete se encuentran las clases e interfaces de Enterprise JavaBeans?
   - **Respuesta correcta:** javax.ejb
   - **Clave:** Las clases e interfaces EJB estaban en javax.ejb (en Jakarta EE 9 y posteriores, jakarta.ejb).
20. **[2018]** ¿Cuál de las siguientes opciones sobre ADO.NET y los proveedores de datos del framework .NET es FALSA?
   - **Respuesta correcta:** El objeto Operation permite invocar peticiones para recuperación y/o modificación de información sobre la fuente de datos.
   - **Clave:** En ADO.NET el objeto que ejecuta peticiones contra la fuente de datos es Command; «Operation» no existe.
21. **[2018]** Spring Boot es:
   - **Respuesta correcta:** Una plataforma que permite el desarrollo de aplicaciones web "autocontenidas" que llevan embebido el contenedor de servlets.
   - **Clave:** Spring Boot crea aplicaciones autocontenidas con el contenedor de servlets (Tomcat, Jetty…) embebido.
22. **[2025]** Dentro de la plataforma .NET, ¿cómo se denomina el componente encargado de ejecutar el manejo de excepciones y la recolección de basura (Garbage Collection)?
   - **Respuesta correcta:** CLR (Common Language Runtime).
   - **Clave:** El CLR (Common Language Runtime) es la máquina virtual de .NET: compila JIT y gestiona la memoria (recolección de basura), las excepciones y la seguridad de tipos. Kestrel es el servidor web de ASP.NET Core y MSBuild, el sistema de compilación.
23. **[2024]** ¿Cuál es la última versión de .NET con soporte a largo plazo?
   - **Respuesta correcta:** .NET 8.0
   - **Clave:** En la fecha del examen, la versión LTS más reciente era .NET 8 (noviembre de 2023). Las versiones LTS son las pares y tienen 3 años de soporte; después ha salido .NET 10 (noviembre de 2025), también LTS.
24. **[2024]** En el ámbito de ASP.NET Core, señale la respuesta correcta respecto a Razor:
   - **Respuesta correcta:** Razor es la sintaxis de plantillas utilizada en ASP.NET Core para crear vistas dinámicas en aplicaciones web.
   - **Clave:** Razor es la sintaxis de plantillas de ASP.NET Core que mezcla HTML y C# para generar vistas en el servidor (.cshtml). No es un lenguaje, no se ejecuta en el navegador (eso es Blazor WebAssembly) y @ sirve para pasar de HTML a C#, no al revés.
25. **[2022]** ¿Qué es ADO.NET?
   - **Respuesta correcta:** Un componente del framework .NET para comunicación con bases de datos.
   - **Clave:** ADO.NET es el conjunto de clases de .NET para acceder a datos (Connection, Command, DataReader, DataSet). Entity Framework funciona por encima de ADO.NET.
26. **[2022]** Indique la respuesta correcta relativa al lenguaje Java 2:
   - **Respuesta correcta:** Los nombres de las variables pueden contener el carácter $
   - **Clave:** En Java los identificadores pueden contener letras, dígitos, _ y $, pero no pueden empezar por un dígito ni ser palabras reservadas como static. Los comentarios multilínea van entre /* y */.
27. **[2019]** Indique cuál de las siguientes opciones corresponde a una API de Java para el procesamiento de documentos en formato XML.
   - **Respuesta correcta:** StAX
   - **Clave:** StAX (Streaming API for XML, JSR-173) procesa XML en streaming mediante un modelo pull. JNA y JNI sirven para llamar a código nativo y JPaX no existe; la API de procesamiento XML es JAXP.
28. **[2018]** En la plataforma .NET, ¿cuál es la unidad mínima de ejecución en el CLR?
   - **Respuesta correcta:** Assembly
   - **Clave:** El ensamblado (assembly, .dll o .exe) es la unidad mínima de despliegue, versionado y ejecución del CLR. Contiene el código MSIL y un manifiesto con sus metadatos.
29. **[2018]** La API de Java para la implementación de servicios web RestFul es:
   - **Respuesta correcta:** JAX-RS
   - **Clave:** JAX-RS (hoy Jakarta RESTful Web Services) es la API de Java para servicios REST. JTA es para transacciones, JPA para persistencia y JSTL, la librería de etiquetas de JSP.

## Tema III.6: Arquitectura cliente/servidor y multicapa; arquitecturas de servicios web y protocolos asociados

Tema muy presente en los supuestos de desarrollo porque los sistemas de la Administración se integran con servicios web (Cl@ve, Notific@, GEISER, la Plataforma de Intermediación). Cubre el modelo cliente/servidor y el reparto de funciones, las arquitecturas de dos, tres y n capas, el middleware, la escalabilidad y el balanceo, SOA y microservicios, los servicios web SOAP (WSDL, UDDI, WSIL y WS-*), REST y el diseño de API, los códigos HTTP, la comparación entre estilos, las herramientas para documentar y probar, y la seguridad (WS-Security, SAML, OAuth 2.0, OpenID Connect, JWT y CORS).

### Ideas clave para el examen
- Tres capas: presentación, lógica de negocio y datos; cada capa solo habla con la contigua. Los datos pasan de una a otra en DTO. Inconveniente: MÁS comunicaciones entre capas, no menos.
- SOA tiene cuatro componentes: servicio, proveedor, consumidor y registro de servicios.
- SOAP 1.2 es la última versión. Mensaje siempre XML: Envelope (obligatorio), Header (opcional), Body (obligatorio) y Fault (opcional, dentro de Body). «Title» no existe.
- WSDL describe el servicio; UDDI lo publica y localiza en un registro; WSIL es la alternativa descentralizada. Operaciones WSDL: one-way, request-response, solicit-response y notification.
- REST es un estilo arquitectónico (Fielding, 2000), sin estado, con interfaz uniforme. Admite JSON, XML y otros formatos. No usa UDDI ni sirve para documentar servicios: se documenta con OpenAPI (YAML o JSON).
- Seguros: GET, HEAD, OPTIONS, TRACE. Idempotentes: los anteriores más PUT y DELETE. POST y PATCH, no.
- Códigos: 200 correcto; 201 recurso creado (con Location); 204 sin contenido; 400 petición incorrecta; 401 sin autenticar; 403 sin permiso; 404 no encontrado; 409 conflicto; 429 demasiadas peticiones; 500 error interno; 503 no disponible.
- WS-Security firma, cifra e incorpora credenciales al mensaje SOAP (BinarySecurityToken lleva certificados X.509 o tickets Kerberos). WS-SecureConversation establece contextos de seguridad y deriva claves.
- Java: JAX-RS (Jakarta RESTful Web Services) para REST y JAX-WS para SOAP; wsimport -p paquete fichero.wsdl genera las clases cliente. Spring Boot: @RestController y @GetMapping.

### Normativa y referencias oficiales
- W3C · SOAP 1.2 (https://www.w3.org/TR/soap12/)
- W3C · WSDL 2.0 (https://www.w3.org/TR/wsdl20/)
- OASIS · WS-Security, WS-SecureConversation, SAML 2.0 y UDDI (https://www.oasis-open.org/standards/)
- R. Fielding (2000): tesis doctoral que define REST (https://ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- OpenAPI Specification (https://spec.openapis.org/oas/latest.html)
- RFC 9110: semántica de HTTP (https://www.rfc-editor.org/rfc/rfc9110)
- RFC 6749 (OAuth 2.0) y RFC 7519 (JWT) (https://www.rfc-editor.org/rfc/rfc6749)
- PAe · Plataforma de Intermediación de Datos y protocolo SCSP (https://administracionelectronica.gob.es/ctt/svd)

### 1. El modelo cliente/servidor
Arquitectura en la que los clientes solicitan servicios y los servidores los prestan, comunicándose a través de una red mediante un protocolo. El servidor espera peticiones de forma pasiva; el cliente toma la iniciativa.

| Concepto | Descripción |
| --- | --- |
| Cliente ligero (thin) | Solo presentación; la lógica está en el servidor (navegador web) |
| Cliente pesado (fat/rich) | Contiene gran parte de la lógica (aplicaciones de escritorio clásicas) |
| Cliente híbrido o enriquecido | Aplicaciones web enriquecidas (SPA) que ejecutan lógica en el navegador |
| Servidor | Atiende peticiones concurrentes; puede ser iterativo (una a la vez) o concurrente (procesos o hilos por petición, o asíncrono por eventos) |
| Middleware | Software intermedio que oculta la heterogeneidad y facilita la comunicación (RPC, ORB/CORBA, mensajería MOM, servidores de aplicaciones, ESB) |

- Ventajas: centralización del control y de los datos, escalabilidad, mantenimiento más sencillo, seguridad. Inconvenientes: el servidor puede ser cuello de botella o punto único de fallo, y la red introduce latencia.
- Modelo alternativo: entre iguales (peer-to-peer, P2P), donde cada nodo es cliente y servidor.
- Reparto de funciones entre cliente y servidor (de menos a más carga en el cliente): presentación distribuida, presentación remota, lógica distribuida, gestión de datos remota y base de datos distribuida.
- Cliente y servidor son PAPELES, no máquinas: un servidor de aplicaciones es cliente de la base de datos.
- La validación en el cliente mejora la experiencia, pero no es un control de seguridad: se repite en el servidor.

### 2. Arquitecturas de dos, tres y n capas
| Arquitectura | Reparto |
| --- | --- |
| Dos capas | Cliente (presentación y lógica) + servidor de base de datos. Sencilla, pero escala mal y la lógica está distribuida en los clientes |
| Tres capas | Presentación (interfaz) + lógica de negocio (servidor de aplicaciones) + datos (SGBD). Cada capa solo se comunica con la adyacente |
| N capas | Se añaden capas (servidor web, servicios, integración, caché, balanceo…); mayor escalabilidad y separación de responsabilidades |

- Capa (tier) física frente a nivel (layer) lógico: varias capas lógicas pueden residir en la misma máquina.
- Componentes típicos: balanceador de carga, servidor web (Apache httpd, Nginx, IIS: contenido estático y proxy inverso), servidor de aplicaciones (Tomcat, WildFly, Kestrel), servidor de bases de datos, caché (Redis) y colas de mensajes.
- Escalabilidad vertical: más recursos en la máquina; tiene techo y no elimina el punto único de fallo. Horizontal: más máquinas tras un balanceador; en los sistemas distribuidos la capacidad crece añadiendo máquinas (preguntado). Alta disponibilidad mediante redundancia y sesiones sin estado o compartidas.
- Ventajas de la arquitectura multinivel: modularidad, mantenimiento, reutilización, escalabilidad independiente por capa y seguridad (la base de datos no se expone). Inconvenientes: más saltos de red, más latencia y más complejidad. El examen da como INCORRECTO «menor coste de comunicaciones».
- DTO (Data Transfer Object): objeto sin lógica que transporta datos entre capas. DAO: encapsula el acceso a datos. MVC organiza la capa de presentación; no es lo mismo que tres capas.

### 3. Middleware, escalabilidad y alta disponibilidad
| Tipo de middleware | Ejemplos |
| --- | --- |
| Acceso a datos | ODBC, JDBC, ADO.NET |
| Llamada a procedimiento remoto | RPC, Java RMI (solo Java), CORBA (OMG: IDL y ORB, multilenguaje), DCOM (Microsoft), XML-RPC, JSON-RPC, gRPC |
| Orientado a mensajes (MOM) | JMS, AMQP (RabbitMQ), Apache Kafka, MQTT |
| Monitor de transacciones | CICS, Tuxedo |
| Servidor de aplicaciones | Tomcat (contenedor web), WildFly, WebLogic, IIS |
| Bus de servicios (ESB) | Enrutado, transformación y orquestación entre sistemas |

- RPC: el stub del cliente empaqueta los parámetros (marshalling), los envía y el esqueleto del servidor los desempaqueta.
- Mensajería: cola punto a punto (un único consumidor por mensaje) frente a publicación-suscripción (cada suscriptor recibe una copia). Desacopla en el tiempo y absorbe picos de carga.
- Balanceo: turno rotatorio (round robin), ponderado, menos conexiones o por IP de origen, con comprobaciones de salud. Problema de la sesión: sesiones pegajosas (sticky), sesión compartida (Redis) o servidor sin estado con token.
- Proxy inverso (Nginx, Apache, HAProxy): delante de los servidores; termina TLS, almacena en caché y balancea. Proxy directo (Squid): delante de los clientes.
- Alta disponibilidad: redundancia, conmutación por error (failover) y ausencia de puntos únicos de fallo. Un 99,9 % anual equivale a unas 8 horas y 46 minutos de parada.

### 4. Sistemas distribuidos, SOA y microservicios
| Aspecto | SOA | Microservicios |
| --- | --- | --- |
| Tamaño | Servicios empresariales amplios | Servicios pequeños, uno por capacidad de negocio |
| Comunicación | ESB, a menudo SOAP | API ligeras (REST, gRPC) y eventos |
| Datos | Suelen compartirse | Base de datos propia por servicio |
| Despliegue | Conjunto | Independiente, en contenedores |
| Lógica de integración | En el bus | En los propios servicios («extremos inteligentes, tuberías simples») |

- Sistema distribuido: conjunto de computadores independientes que se comunican por red y se coordinan para aparecer ante el usuario como un sistema único. Características: transparencia (de acceso, ubicación, replicación, fallos…), concurrencia, ausencia de reloj global, fallos independientes y escalabilidad. Teorema CAP (tema II.5).
- SOA (arquitectura orientada a servicios): la funcionalidad se expone como servicios reutilizables, débilmente acoplados y con contratos estándar; suele usar un bus de servicios empresarial (ESB) para orquestar, transformar y enrutar mensajes.
- Microservicios: aplicación compuesta por servicios pequeños, desplegables de forma independiente, cada uno con su propia base de datos, comunicados por API ligeras (REST, gRPC) o mensajería. Patrones: API Gateway, descubrimiento de servicios, circuit breaker, configuración centralizada, sagas para transacciones distribuidas. Se despliegan en contenedores (tema IV.3).
- Comunicación síncrona (petición-respuesta: REST, gRPC) frente a asíncrona (mensajería y eventos: colas JMS, RabbitMQ con AMQP, Apache Kafka, MQTT para IoT). Orquestación (un coordinador central) frente a coreografía (cada servicio reacciona a eventos).
- Principios de SOA: contrato normalizado, bajo acoplamiento, abstracción, reutilización, autonomía, ausencia de estado, capacidad de ser descubierto y de componerse. Componentes: servicio, proveedor, consumidor y registro (preguntado con la PID).
- Jakarta EE en microservicios: Jakarta RESTful Web Services para REST y MicroProfile para configuración, salud, métricas y tolerancia a fallos.

### 5. Servicios web SOAP
Un servicio web es un componente software que ofrece funcionalidad a través de la red mediante protocolos estándar e interoperables, con independencia de la plataforma y del lenguaje.

| Estándar | Función |
| --- | --- |
| SOAP (W3C) | Protocolo de mensajería basado en XML. Mensaje: Envelope (sobre), Header (cabecera opcional: seguridad, transacciones) y Body (cuerpo), con el elemento opcional Fault, dentro de Body, para los errores. La última versión es SOAP 1.2: no existen 2.0 ni 2.1. Transporte habitual HTTP (también SMTP o JMS) |
| WSDL (W3C) | Lenguaje XML que describe el servicio: tipos, mensajes, operaciones (portType/interface), enlaces (binding) y puntos de acceso (service/port). Es el contrato |
| UDDI (OASIS) | Registro para publicar y descubrir servicios (páginas blancas: contacto; amarillas: categoría; verdes: información técnica); hoy en desuso |
| WSIL (Web Services Inspection Language, IBM y Microsoft, 2001) | Documento XML que publica el propio proveedor en su sitio web con referencias a sus servicios (a sus WSDL o a entradas UDDI). Es descentralizado y complementa a UDDI, que es un registro central |
| XML Schema (XSD) | Define los tipos de datos de los mensajes |

- WSDL 1.1 frente a 2.0: portType pasa a llamarse interface; port, endpoint; definitions, description; y desaparece message. WSDL 2.0 describe el servicio a partir de un modelo abstracto de lo que ofrece y lo separa de los detalles concretos (binding y service).
- Operaciones en WSDL 1.1: one-way (el servicio recibe y no responde), request-response (recibe y responde), solicit-response (envía y espera respuesta) y notification (envía y no espera respuesta).
- Estilos: documento/literal (el recomendado por WS-I) y RPC/encoded. Enfoques de desarrollo: contract-first (primero el WSDL) o code-first.
- Pila WS-*: WS-Security (OASIS: firma y cifrado XML de los mensajes y tokens de seguridad: usuario/contraseña, X.509, SAML), WS-Trust (emisión de tokens por un STS), WS-SecureConversation (establecer y compartir contextos de seguridad y derivar claves de sesión), WS-Policy, WS-Addressing, WS-ReliableMessaging, WS-AtomicTransaction y WS-I Basic Profile (interoperabilidad).
- Java: wsimport genera las clases cliente a partir de un WSDL (-p indica el paquete, -d el directorio de salida, -keep conserva los fuentes): wsimport -p notificaciones notifica.wsdl. wsgen hace lo contrario: genera los artefactos del servicio a partir de la clase. xjc genera clases desde un XSD. Desde Java 11 estas herramientas ya NO vienen en el JDK: se añaden con la implementación de JAX-WS (Metro) y de JAXB.
- En la Administración: Cl@ve, GEISER, Notific@ y la Plataforma de Intermediación (protocolo SCSP, Sustitución de Certificados en Soporte Papel, versión 3), además de SIR y @firma, exponen servicios SOAP firmados con WS-Security, y cada vez más REST. SCSP en concreto: mensajes XML con SOAP sobre HTTPS, por la Red SARA, con petición y respuesta síncronas o asíncronas; la versión 2 firmaba con XML DSig y la 3 firma con WS-Security.
- Adjuntos binarios en SOAP: MTOM (mecanismo de transmisión) usa XOP (XML-binary Optimized Packaging), que saca los datos binarios del XML y los envía como partes MIME, sin el aumento de tamaño de base64. El resultado es un «paquete XOP» (XOP Package), preguntado en 2023.

### 6. REST y API web
REST (Representational State Transfer) es un estilo arquitectónico definido por Roy Fielding en su tesis doctoral (2000). Una API REST expone recursos identificados por URI que se manipulan mediante representaciones (JSON, XML) con los métodos de HTTP.

| Método HTTP | Uso en REST | Seguro | Idempotente |
| --- | --- | --- | --- |
| GET | Obtener un recurso o colección | Sí | Sí |
| POST | Crear un recurso subordinado o ejecutar una acción | No | No |
| PUT | Sustituir completamente un recurso (o crearlo en una URI conocida) | No | Sí |
| PATCH | Modificar parcialmente un recurso | No | No necesariamente |
| DELETE | Eliminar un recurso | No | Sí |
| HEAD / OPTIONS | Cabeceras sin cuerpo / métodos permitidos (CORS) | Sí | Sí |

- Restricciones: cliente-servidor; sin estado (stateless: cada petición contiene toda la información necesaria); cacheable; interfaz uniforme (identificación de recursos, manipulación mediante representaciones, mensajes autodescriptivos e hipermedia como motor del estado, HATEOAS); sistema en capas; y código bajo demanda (opcional).
- Modelo de madurez de Richardson: nivel 0 (un único punto final), 1 (recursos), 2 (verbos HTTP y códigos de estado) y 3 (hipermedia).
- Diseño: sustantivos en plural en las URI (/alumnos/25/notas), filtrado y paginación con parámetros de consulta (?curso=3&page=2), versionado (/v1/) y códigos de estado coherentes (200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Internal Server Error).
- Documentación y contratos: OpenAPI (antes Swagger) en YAML o JSON; generación de clientes y servidores. Llamada desde JavaScript: fetch('/api/alumnos').then(r => r.json()).
- Otras API: GraphQL (lenguaje de consulta en el que el cliente pide exactamente los campos que necesita, con un único punto final y un esquema tipado), gRPC (Google: HTTP/2, Protocol Buffers, streaming bidireccional) y WebSocket (comunicación bidireccional persistente).

### 7. Códigos de estado y buen diseño de una API REST
| Operación | Petición | Respuesta correcta |
| --- | --- | --- |
| Listar | GET /alumnos | 200 OK con la colección |
| Consultar uno | GET /alumnos/25 | 200 OK, o 404 Not Found |
| Crear | POST /alumnos | 201 Created, con la cabecera Location del nuevo recurso (no 200, 202 ni 204) |
| Reemplazar | PUT /alumnos/25 | 200 OK o 204 No Content |
| Modificar en parte | PATCH /alumnos/25 | 200 OK o 204 No Content |
| Borrar | DELETE /alumnos/25 | 204 No Content |
| Trabajo aceptado, aún sin terminar | POST /informes | 202 Accepted |
| Datos con formato incorrecto | Cualquiera | 400 Bad Request |
| Sin credenciales o no válidas | Cualquiera | 401 Unauthorized |
| Autenticado pero sin permiso | Cualquiera | 403 Forbidden |
| Conflicto (duplicado, versión) | POST o PUT | 409 Conflict |
| Tipo de contenido no admitido | POST o PUT | 415 Unsupported Media Type |
| Límite de peticiones superado | Cualquiera | 429 Too Many Requests, con Retry-After |

- Ejemplo en Spring Boot (preguntado): @RestController en la clase y @GetMapping("/alumnos") en el método que devuelve List<Alumno>. @RestController equivale a @Controller más @ResponseBody. En JAX-RS: @Path("/alumnos"), @GET, @Produces("application/json").
- Documentación: OpenAPI (antes Swagger), en YAML o JSON; también RAML y API Blueprint. En SOAP, WSDL. REST no es un formato de documentación (preguntado).
- Pruebas: Postman (para enviar JSON se elige Body → raw → JSON), curl, Insomnia; para SOAP, SoapUI.
- Versionado: en la ruta (/v1/), en una cabecera o en un parámetro. Versionado semántico: MAYOR (cambios incompatibles), MENOR (funciones nuevas compatibles) y PARCHE (correcciones).
- Formatos: se negocian con Accept (lo que el cliente admite) y Content-Type (lo que se envía). REST puede usar XML: la afirmación contraria es falsa (preguntado).

### 8. SOAP frente a REST
| Aspecto | SOAP | REST |
| --- | --- | --- |
| Naturaleza | Protocolo | Estilo arquitectónico |
| Formato | Solo XML | JSON (habitual), XML, texto, binario |
| Contrato | WSDL obligatorio | Opcional (OpenAPI) |
| Transporte | HTTP, SMTP, JMS… | HTTP |
| Estado | Puede mantener contexto | Sin estado |
| Seguridad | WS-Security a nivel de mensaje | TLS a nivel de transporte, OAuth 2.0 y JWT |
| Uso típico | Integraciones empresariales con requisitos formales (transacciones, firma de mensajes) | API web y móviles, microservicios |

### 9. Seguridad e identidad en servicios
| Mecanismo | Para qué sirve |
| --- | --- |
| WS-Security (OASIS) | Integridad (firma XML), confidencialidad (cifrado XML) y credenciales en la cabecera SOAP: UsernameToken y BinarySecurityToken (certificados X.509 y tickets Kerberos). Seguridad de extremo a extremo |
| WS-SecureConversation | Establecer y compartir contextos de seguridad y derivar claves |
| TLS / HTTPS | Protege el canal punto a punto, no el mensaje una vez entregado |
| SAML 2.0 | Aserciones XML entre proveedor de identidad y de servicio; SSO (Cl@ve) |
| OAuth 2.0 | Autorización delegada |
| OpenID Connect | Autenticación sobre OAuth 2.0 |
| JWT | Token firmado; se envía en Authorization: Bearer |

- SAML 2.0 (OASIS): estándar XML para intercambiar aserciones de autenticación y autorización entre un proveedor de identidad (IdP) y un proveedor de servicios (SP); base del inicio de sesión único (SSO) federado. Cl@ve usa SAML para las pasarelas de identificación.
- OAuth 2.0 (RFC 6749): marco de AUTORIZACIÓN delegada. Roles: propietario del recurso, cliente, servidor de autorización y servidor de recursos. Flujos: código de autorización (con PKCE para aplicaciones públicas), credenciales de cliente y dispositivo; tokens de acceso y de refresco. La RFC 9700 (2025) PROHÍBE el flujo de contraseña del propietario, desaconseja el implícito y exige PKCE a los clientes públicos.
- OpenID Connect: capa de AUTENTICACIÓN sobre OAuth 2.0; emite un ID token en formato JWT.
- JWT (JSON Web Token, RFC 7519): cabecera, carga útil (claims) y firma, codificados en Base64URL y separados por puntos. Firmado (JWS), no necesariamente cifrado (JWE).
- Buenas prácticas: TLS siempre, autenticación mutua con certificados en integraciones entre organismos, limitación de peticiones (rate limiting) frente a la denegación de servicio, pasarela de API, validación de esquemas y registro de auditoría.
- CORS (Cross-Origin Resource Sharing): el SERVIDOR autoriza con cabeceras (Access-Control-Allow-Origin) y el NAVEGADOR lo aplica. Origen = protocolo + dominio + puerto. Las peticiones no simples envían antes una consulta previa (preflight) con OPTIONS. No protege al servidor de peticiones hechas fuera del navegador.

### 10. Otros estilos de comunicación
| Estilo | Transporte | Cuándo conviene |
| --- | --- | --- |
| GraphQL | HTTP, un único punto final | El cliente elige los campos; evita pedir datos de más o de menos |
| gRPC | HTTP/2 con Protocol Buffers (binario) | Comunicación interna de alto rendimiento y streaming |
| WebSocket | Conexión TCP persistente que nace de una petición HTTP (101 Switching Protocols) | Comunicación bidireccional en tiempo real: chat, tableros |
| SSE (Server-Sent Events) | HTTP | Avisos en un solo sentido, del servidor al cliente |
| Webhook | HTTP | El servidor llama a la dirección del cliente cuando ocurre un evento |

### 11. Casos resueltos de servicios y API
| Situación | Respuesta | Por qué |
| --- | --- | --- |
| Se envía dos veces DELETE /alumnos/25 | 204 y después 404 | Sigue siendo idempotente: importa el estado final del servidor, no que el código se repita |
| Se envía dos veces el mismo POST /alumnos | 201 y 201: dos alumnos | POST no es idempotente |
| PUT a una URI que no existía | 201 Created | PUT puede crear en una URI conocida; si solo reemplaza, 200 o 204 |
| Falta el token | 401, con WWW-Authenticate | No está autenticado |
| Token válido de un alumno que intenta borrar a otro | 403 | Autenticado, sin permiso |
| PATCH a un recurso que solo admite GET | 405, con Allow | Método no permitido en ese recurso |
| Dos altas con el mismo DNI | 409 | Conflicto con el estado actual |
| El servidor llama a otro y este no responde a tiempo | 504 | Pasarela sin respuesta a tiempo. 502 sería respuesta no válida |

- SOAP mínimo: <env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope"><env:Header/><env:Body><Consulta/></env:Body></env:Envelope>. Si hay Header, va ANTES de Body. Ese espacio de nombres es el de SOAP 1.2, cuyo tipo de contenido es application/soap+xml; SOAP 1.1 usa text/xml y la cabecera HTTP SOAPAction.
- WSDL 1.1, de lo abstracto a lo concreto: types → message → portType (operaciones) → binding (protocolo y formato) → service y port (dirección).
- CORS, petición simple: con un GET a otro origen que no autoriza, la petición SÍ llega al servidor, pero el navegador impide leer la respuesta y fetch falla con TypeError.
- CORS, petición previa: un PUT con Content-Type: application/json genera dos peticiones, OPTIONS y después PUT.
- Origen: https://sede.es y https://api.sede.es son distintos (dominio). https://sede.es y https://sede.es:8443, también (puerto). https://sede.es/a y https://sede.es/b son el mismo: la ruta no cuenta.
- JWT: cabecera {"alg":"HS256","typ":"JWT"} → eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9. Cualquiera puede descodificarla: Base64URL no cifra. Lo que se detecta es la modificación, porque la firma deja de cuadrar.
- Disponibilidad anual: 99 % son 87,6 horas de parada; 99,9 %, 8,76 horas; 99,99 %, unos 52,6 minutos.
- Elegir estilo: firma del mensaje con valor probatorio entre organismos → SOAP con WS-Security; API pública para móviles → REST; llamadas internas de muy baja latencia → gRPC; avisos del servidor al navegador → SSE; chat → WebSocket.

### 12. Patrones de arquitectura y procesos de negocio
| Patrón | Idea | Cómo reconocerlo |
| --- | --- | --- |
| Hexagonal (puertos y adaptadores) | El negocio en el centro, sin depender de la base de datos ni de la web | Los puertos son interfaces; los adaptadores las implementan |
| Dirigida por eventos | Un servicio publica un hecho y otros reaccionan | Publicación y suscripción: quien publica no conoce a quien escucha |
| CQRS | Separar el modelo que escribe (órdenes) del que lee (consultas) | Puede haber una base de datos para cada uno, con consistencia eventual |
| Event sourcing | Guardar todos los cambios como una secuencia de eventos | El estado actual se obtiene reproduciéndolos. Suele ir con CQRS, pero son cosas distintas |
| Saga | Transacción larga entre servicios, con una acción de compensación por paso | Sustituye a la confirmación en dos fases (2PC) cuando cada servicio tiene su base de datos |
| Malla de servicios (service mesh) | Un proxy junto a cada servicio (sidecar) da cifrado, reintentos y trazas | Istio, Linkerd. La pasarela de API controla la entrada desde fuera; la malla, el tráfico interno |
| Estrangulador (strangler) | Sustituir un sistema antiguo pieza a pieza | El tráfico se va desviando a lo nuevo hasta retirar lo viejo |

- BPMN es la notación GRÁFICA para dibujar procesos de negocio (eventos en círculos, tareas en rectángulos redondeados y puertas en rombos; calles o lanes para cada participante). BPEL es un lenguaje XML EJECUTABLE para orquestar servicios web.
- OpenAPI describe API REST; AsyncAPI, las de mensajería y eventos; WSDL, los servicios SOAP.
- Entrega de mensajes: como mucho una vez, al menos una vez (puede duplicar: el receptor debe ser idempotente) y exactamente una vez. Cola: cada mensaje lo procesa un solo consumidor; tema (topic): lo reciben todos los suscriptores.

### 13. Cómo lo pregunta el tribunal
- Primera parte: última versión de SOAP, partes del mensaje, finalidad de WSDL 2.0, operación one-way, WSIL, qué no es característico de REST (UDDI), WS-SecureConversation, API de Java para REST (JAX-RS) y ventaja falsa de la arquitectura multinivel.
- Supuestos: integración con Cl@ve, Notific@, GEISER y PID (SOAP, XML, WS-Security, wsimport), componentes de SOA, controlador REST en Spring Boot, código 201 al crear, documentación OpenAPI en YAML o JSON, Postman con cuerpo raw y DTO entre capas.
- Pista: si el enunciado habla de sobre, contrato o firma del mensaje, es SOAP; si habla de recursos, URI y verbos HTTP, es REST. HEVC es un códec de vídeo, no un estándar de servicios web (preguntado).

### Trampas típicas del tribunal INAP
- WSDL describe el servicio; UDDI es el registro; SOAP es el protocolo de mensajes.
- REST es un estilo arquitectónico, no un protocolo ni un estándar.
- PUT es idempotente; POST no.
- REST es SIN ESTADO: el servidor no guarda el contexto de sesión del cliente entre peticiones.
- OAuth 2.0 es de autorización; OpenID Connect añade la autenticación.
- Un JWT firmado no está cifrado: su contenido es legible.
- WS-SecureConversation establece contextos de seguridad compartidos; WS-Security firma y cifra mensajes.
- En tres capas, la presentación no accede directamente a los datos.
- GraphQL usa un único punto final y el cliente define los campos de la respuesta.
- SOAP 1.2 es la última versión; no hay SOAP 2.0 (WSDL sí tiene versión 2.0).
- REST puede devolver XML, JSON u otros formatos; no está limitado a JSON.
- Al crear un recurso se responde 201 Created, no 200 ni 204.
- 401 = no autenticado; 403 = sin permiso.
- wsimport parte del WSDL y genera clases; wsgen parte de la clase y genera el WSDL.
- CORS lo autoriza el servidor y lo aplica el navegador; no es una defensa del servidor.
- WS-Security protege el mensaje de extremo a extremo; HTTPS solo el canal.
- Repetir un DELETE puede dar 404 y el método sigue siendo idempotente: se compara el efecto, no el código.
- CORS no impide que la petición simple llegue al servidor: impide que el JavaScript lea la respuesta.
- wsimport no está en el JDK desde Java 11.
- OAuth 2.0: el flujo de contraseña del propietario está prohibido por la RFC 9700.

### Flashcards de memorización rápida
- **P:** Componentes de SOA **R:** Servicio, proveedor, consumidor y registro de servicios.
- **P:** Partes de un mensaje SOAP **R:** Envelope, Header (opcional), Body y Fault (opcional, dentro de Body).
- **P:** Última versión de SOAP **R:** SOAP 1.2.
- **P:** Operación WSDL one-way **R:** El servicio recibe un mensaje y no responde.
- **P:** WSIL **R:** Método alternativo y descentralizado de descubrimiento de servicios web.
- **P:** Autor y año de REST **R:** Roy Fielding, tesis doctoral de 2000.
- **P:** Única restricción opcional de REST **R:** Código bajo demanda.
- **P:** Código HTTP al crear un recurso **R:** 201 Created.
- **P:** Formatos de OpenAPI **R:** YAML y JSON.
- **P:** API de Java para REST y para SOAP **R:** JAX-RS (Jakarta RESTful Web Services) y JAX-WS.
- **P:** wsimport -p paquete fichero.wsdl **R:** Genera las clases cliente de un servicio SOAP en ese paquete.
- **P:** BinarySecurityToken **R:** Elemento de WS-Security para certificados X.509 y tickets Kerberos.
- **P:** WS-SecureConversation **R:** Establece y comparte contextos de seguridad y deriva claves.
- **P:** DTO **R:** Objeto sin lógica que transporta datos entre capas.
- **P:** Cuerpo JSON en Postman **R:** Body → raw.
- **P:** ¿Qué flujos de OAuth 2.0 descarta la RFC 9700? **R:** Prohíbe el de contraseña del propietario y desaconseja el implícito. Se usa código de autorización con PKCE.
- **P:** 502 frente a 504 **R:** 502: respuesta no válida del servidor de detrás. 504: no respondió a tiempo.
- **P:** Tipo de contenido de SOAP 1.1 y 1.2 **R:** text/xml (con SOAPAction) y application/soap+xml.
- **P:** ¿Qué define el origen en la web? **R:** Esquema, host y puerto. La ruta no cuenta.
- **P:** Orden de WSDL 1.1 **R:** types, message, portType, binding, service (con port).
- **P:** SCSP v3: ¿qué transporta y cómo se firma? **R:** Mensajes XML con SOAP sobre HTTPS, por la Red SARA; firma con WS-Security (la versión 2 usaba XML DSig). Es la base de la Plataforma de Intermediación.
- **P:** ¿Diferencia entre BPMN y BPEL? **R:** BPMN es una notación gráfica de procesos; BPEL, un lenguaje XML ejecutable que orquesta servicios web.
- **P:** ¿Qué separa CQRS? **R:** El modelo de escritura (órdenes) del modelo de lectura (consultas).

### Preguntas oficiales reales INAP 2019-2025 (19 preguntas)
1. **[2025]** ¿Cuál es la finalidad de WSDL 2.0, según la especificación del W3C?
   - **Respuesta correcta:** Ser un lenguaje XML para describir servicios web, permitiendo describir el servicio a partir de un modelo abstracto de lo que ofrece.
   - **Clave:** WSDL 2.0 es un lenguaje XML para describir servicios web a partir de un modelo abstracto (interfaces y operaciones) y su vinculación concreta. La opción b) describe SOAP, la c) HTTP/REST y la d) WebSocket.
2. **[2025]** ¿Cuál es la última versión de SOAP (Simple Object Access Protocol)?
   - **Respuesta correcta:** SOAP 1.2
   - **Clave:** La última versión de SOAP es la 1.2, recomendación del W3C de 2003 (segunda edición en 2007). No existe SOAP 2.x.
3. **[2025]** Señale la afirmación correcta con respecto a REST:
   - **Respuesta correcta:** Es un conjunto de principios arquitectónicos que se ajusta a las necesidades de las aplicaciones móviles y los servicios web ligeros.
   - **Clave:** REST es un estilo arquitectónico (cliente-servidor, sin estado, cacheable, interfaz uniforme…) muy usado en servicios web ligeros y apps móviles. No es un protocolo y admite JSON, XML u otros formatos.
4. **[2024]** ¿Cuál es una característica de los sistemas distribuidos?
   - **Respuesta correcta:** Escalabilidad: la capacidad computacional y de procesamiento puede escalarse hacia arriba según sea necesario cuando se añaden máquinas adicionales.
   - **Clave:** Una característica de los sistemas distribuidos es la escalabilidad: se puede crecer añadiendo máquinas. También buscan transparencia, concurrencia y tolerancia a fallos.
5. **[2024]** Señale la opción correcta sobre la arquitectura de servicios web REST:
   - **Respuesta correcta:** En la arquitectura REST, el servicio no almacena información sobre el estado del cliente entre peticiones.
   - **Clave:** REST es sin estado: cada petición contiene todo lo necesario y el servidor no guarda el contexto del cliente entre peticiones. Está orientada a recursos identificados por URI y usa HTTP.
6. **[2023]** Señale cuál es un estándar OASIS que define los mecanismos para establecer y compartir contextos de seguridad, y para obtener claves de contextos de seguridad:
   - **Respuesta correcta:** WS-SecureConversation
   - **Clave:** WS-SecureConversation (OASIS) establece y comparte contextos de seguridad entre las partes y deriva claves de esos contextos, para no repetir la autenticación en cada mensaje.
7. **[2023]** Señale la afirmación correcta con respecto a WSIL:
   - **Respuesta correcta:** Es un método alternativo al descubrimiento de servicios Web.
   - **Clave:** WSIL (WS-Inspection Language) es un método alternativo a UDDI para descubrir servicios web, mediante documentos de inspección publicados en el propio sitio. La c) describe UDDI y la d), la organización WS-I.
8. **[2023]** ¿Qué término está relacionado con XML-binary Optimized Packaging (XOP)?
   - **Respuesta correcta:** XOP Package
   - **Clave:** XOP empaqueta los datos binarios de un documento XML fuera del infoset, en un «XOP Package» (normalmente MIME multipart, como en MTOM), y los referencia con xop:Include.
9. **[2019]** ¿Cuál NO es una característica de los servicios REST?
   - **Respuesta correcta:** Usa la especificación UDDI para publicar y encontrar información sobre los servicios web expuestos.
   - **Clave:** UDDI pertenece al mundo SOAP/WSDL, no a REST. REST usa explícitamente los métodos HTTP, no guarda estado en el servidor y admite varios formatos, como JSON y XML.
10. **[2018]** En un documento WSDL, ¿cómo se denomina la operación que describe un servicio en el que se recibe un mensaje pero no se responde?
   - **Respuesta correcta:** One-way.
   - **Clave:** En WSDL 1.1 la operación one-way recibe un mensaje sin responder; notification es la inversa (el servicio envía sin recibir).
11. **[2018]** En cuanto a la tecnología REST utilizada para la construcción de sistemas con arquitectura orientada a servicios, indique la opción INCORRECTA:
   - **Respuesta correcta:** A pesar de la gran variedad de tipos de datos que podemos mandar con REST, no es posible utilizar el formato XML.
   - **Clave:** REST es independiente del formato: puede usar JSON, XML u otros.
12. **[2018]** ¿Cuál de los siguientes NO es un elemento en el esqueleto base de un mensaje SOAP 1.2?
   - **Respuesta correcta:** Title
   - **Clave:** Un mensaje SOAP tiene Envelope, Header (opcional) y Body (y Fault para errores); no existe Title.
13. **[2025]** En una arquitectura microservicios con Jakarta EE, ¿qué especificación se utiliza para crear servicios REST?
   - **Respuesta correcta:** Jakarta RESTful Web Services.
   - **Clave:** Jakarta RESTful Web Services (antes JAX-RS) es la especificación para crear servicios REST con anotaciones como @Path o @GET.
14. **[2025]** ¿Cuál es la finalidad de WSDL 2.0, según la especificación del W3C?
   - **Respuesta correcta:** Ser un lenguaje XML para describir servicios web, permitiendo describir el servicio a partir de un modelo abstracto de lo que ofrece.
   - **Clave:** WSDL 2.0 es un lenguaje XML para describir servicios web a partir de un modelo abstracto (interfaces y operaciones) y su vinculación concreta. La opción b) describe SOAP, la c) HTTP/REST y la d) WebSocket.
15. **[2024]** Señale la opción correcta sobre la arquitectura de servicios web REST:
   - **Respuesta correcta:** En la arquitectura REST, el servicio no almacena información sobre el estado del cliente entre peticiones.
   - **Clave:** REST es sin estado: cada petición contiene todo lo necesario y el servidor no guarda el contexto del cliente entre peticiones. Está orientada a recursos identificados por URI y usa HTTP.
16. **[2022]** En una arquitectura cliente/servidor, cuál de las siguientes afirmaciones es INCORRECTA en el ámbito de las arquitecturas multinivel:
   - **Respuesta correcta:** Menor coste de comunicaciones ya que consumen menos ancho de banda.
   - **Clave:** La afirmación incorrecta es la d): al haber más niveles hay más comunicación entre ellos, así que el coste de comunicaciones no disminuye. Las ventajas son la flexibilidad, la escalabilidad y la extensibilidad.
17. **[2022]** Señale la afirmación correcta con respecto a WSIL:
   - **Respuesta correcta:** Es un método alternativo al descubrimiento de servicios Web.
   - **Clave:** WSIL (WS-Inspection Language) es un método alternativo a UDDI para descubrir servicios web, mediante documentos de inspección publicados en el propio sitio. La c) describe UDDI y la d), la organización WS-I.
18. **[2019]** ¿Cuál de los siguientes protocolos está asociado al descubrimiento de servicios web?
   - **Respuesta correcta:** UDDI (Universal Description Discovery and Integration).
   - **Clave:** UDDI es el registro para publicar y descubrir servicios web SOAP/WSDL. LLDP descubre vecinos en la capa 2 y SSDP se usa en UPnP.
19. **[2018]** De la pila de especificaciones de los servicios web, indique cuál de los siguientes lenguajes se utiliza para la descripción de los mismos:
   - **Respuesta correcta:** WSDL
   - **Clave:** WSDL describe un servicio web: sus operaciones, mensajes, tipos y puntos de acceso. SOAP es el protocolo de mensajes y UDDI, el registro de servicios.

## Tema III.7: Aplicaciones web de front-end y de servidor, multiplataforma y multidispositivo. HTML, XML, navegadores y lenguajes de script

Es el tema más preguntado del examen (74 preguntas oficiales entre 2018 y 2025, muchas en el supuesto del Bloque III). Cubre la arquitectura de las aplicaciones web (cliente-servidor, SPA, SSR, APIs); HTTP (métodos, códigos y cabeceras); HTML5 (estructura, semántica, formularios, multimedia y APIs); CSS3 (especificidad, modelo de caja, Flexbox, Grid, unidades y diseño adaptable); JavaScript y TypeScript (tipos, ámbito, asincronía, DOM, JSON); los frameworks de front-end (Angular, React, Vue); los navegadores y sus motores; XML con DTD, XSD, XPath y XSLT; el desarrollo de servidor y las sesiones (PHP, Java, .NET, Python, Node.js), la seguridad web básica y las aplicaciones multiplataforma (nativas, híbridas, multiplataforma y PWA).

### Ideas clave para el examen
- Motores de renderizado: Blink (Chrome, Edge, Opera), Gecko (Firefox) y WebKit (Safari). Motores JavaScript: V8, SpiderMonkey y JavaScriptCore.
- Especificidad CSS (id-clase-tipo): estilo en línea > id (1-0-0) > clase, atributo o pseudoclase (0-1-0) > elemento o pseudoelemento (0-0-1). !important lo anula todo.
- JavaScript: === compara valor y tipo; let y const tienen ámbito de bloque; typeof null es "object"; NaN !== NaN; JSON.parse convierte texto en objeto y JSON.stringify, al revés.
- XML bien formado = sintaxis correcta (raíz única, etiquetas cerradas y bien anidadas, distingue mayúsculas, atributos entre comillas). Válido = además cumple su DTD o XSD.
- xs:sequence obliga al orden; xs:all, cualquier orden; xs:choice, solo uno. XPath: / raíz, // en cualquier nivel, @ atributo.
- Cookies: Secure (solo HTTPS), HttpOnly (no accesible desde JavaScript) y SameSite (Strict o Lax, mitiga CSRF).
- PWA = HTTPS + manifiesto web + service worker: instalable y con funcionamiento sin conexión.
- Angular (Google, TypeScript, framework completo), React (Meta, biblioteca, JSX y DOM virtual) y Vue (progresivo). Angular: {{ }} interpolación, [prop], (evento) y [(ngModel)] doble enlace.

### Normativa y referencias oficiales
- WHATWG · HTML Living Standard (https://html.spec.whatwg.org/)
- W3C · CSS (especificaciones vigentes) (https://www.w3.org/Style/CSS/)
- ECMAScript (ECMA-262, edición anual) (https://tc39.es/ecma262/)
- W3C · XML 1.0, XML Schema, XPath y XSLT (https://www.w3.org/XML/)
- RFC 8259 · JSON (https://www.rfc-editor.org/rfc/rfc8259)
- RFC 9110 · Semántica de HTTP (https://www.rfc-editor.org/rfc/rfc9110)
- MDN Web Docs (referencia práctica) (https://developer.mozilla.org/es/)

### 1. Arquitectura de las aplicaciones web
Una aplicación web se ejecuta repartida entre un cliente (el navegador, el front-end, que se ocupa de la presentación y la interacción) y uno o varios servidores (el back-end, con la lógica de negocio, el acceso a datos y la seguridad), que se comunican por HTTP(S). El front-end usa HTML (estructura), CSS (presentación) y JavaScript (comportamiento).

| Modelo | Cómo funciona | Ventajas e inconvenientes |
| --- | --- | --- |
| MPA (multipágina, clásico) | Cada navegación pide una página HTML completa al servidor | Sencillo y bueno para SEO; recargas completas |
| SPA (aplicación de página única) | Se carga una vez y después JavaScript pide datos (JSON) y actualiza el DOM; el enrutado es del cliente | Experiencia fluida; primera carga pesada y SEO más difícil |
| CSR (renderizado en cliente) | El HTML se genera en el navegador con JavaScript | Menos carga para el servidor; peor tiempo hasta el primer contenido |
| SSR (renderizado en servidor) | El servidor genera el HTML de cada petición y el cliente lo «hidrata» para hacerlo interactivo | Mejor SEO y primera carga; más trabajo de servidor (Next.js, Nuxt, Angular SSR) |
| SSG (generación estática) | Las páginas se generan al compilar y se sirven como ficheros | Muy rápido y barato (CDN); contenido que cambia poco |

- APIs: REST (recursos con URI, métodos HTTP, sin estado, normalmente JSON), SOAP (mensajes XML con WSDL), GraphQL (el cliente pide exactamente los campos que necesita, un único endpoint) y gRPC (binario sobre HTTP/2 con Protocol Buffers).
- Comunicación en tiempo real: AJAX y fetch (peticiones asíncronas), WebSocket (canal bidireccional y persistente, ws:// y wss://) y Server-Sent Events (SSE, flujo solo del servidor al cliente).
- Capas habituales: presentación, lógica de negocio y datos (arquitectura en tres capas, tema III.6). Patrones de presentación: MVC, MVVM y MVP.

### 2. HTTP para el desarrollador web
| Método | Uso | Seguro / idempotente |
| --- | --- | --- |
| GET | Obtener un recurso (los parámetros van en la URL) | Sí / sí |
| HEAD | Como GET pero solo devuelve las cabeceras | Sí / sí |
| POST | Crear un recurso o enviar datos a procesar | No / no |
| PUT | Sustituir un recurso completo | No / sí |
| PATCH | Modificar parcialmente un recurso | No / no (en general) |
| DELETE | Eliminar un recurso | No / sí |
| OPTIONS | Consultar las opciones del recurso (se usa en la comprobación previa de CORS) | Sí / sí |

- Códigos de estado: 1xx informativos; 2xx éxito (200 OK, 201 Created, 204 No Content); 3xx redirección (301 permanente, 302 temporal, 304 Not Modified); 4xx error del cliente (400 Bad Request, 401 Unauthorized, falta autenticarse; 403 Forbidden, sin permiso; 404 Not Found; 405 Method Not Allowed; 409 Conflict; 429 Too Many Requests); 5xx error del servidor (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).
- Cabeceras clave: Content-Type (tipo MIME, por ejemplo application/json o text/html; charset=utf-8), Accept, Authorization (Bearer token), Cache-Control y ETag (caché), Set-Cookie y Cookie, Location (redirecciones), User-Agent.
- Cabeceras de seguridad: Content-Security-Policy (de dónde puede cargar recursos la página), Strict-Transport-Security (HSTS, obliga a usar HTTPS), X-Content-Type-Options: nosniff, frame-ancestors o X-Frame-Options (contra el clickjacking) y Referrer-Policy.
- CORS: el navegador aplica la política del mismo origen (esquema, host y puerto). Para permitir peticiones de otro origen, el servidor responde con Access-Control-Allow-Origin y, en peticiones no simples, el navegador hace antes una comprobación previa con OPTIONS.
- Versiones: HTTP/1.1 (conexiones persistentes, cabecera Host obligatoria), HTTP/2 (binario, multiplexado, compresión de cabeceras) y HTTP/3 (sobre QUIC/UDP). HTTP es sin estado: el estado se mantiene con cookies, tokens o sesiones del servidor.

### 3. HTML5: estructura y semántica
- HTML lo mantiene hoy el WHATWG como «HTML Living Standard» (estándar vivo, sin versiones numeradas). Un documento empieza por <!DOCTYPE html> y tiene <html lang="es">, <head> (metadatos: <meta charset="utf-8">, <title>, <meta name="viewport" content="width=device-width, initial-scale=1">, <link> a hojas de estilo) y <body>.
- Elementos semánticos nuevos de HTML5: <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <figure> y <figcaption>, <time>, <mark>, <details> y <summary>, <dialog>, <progress>, <meter>, <output>, <canvas>, <audio>, <video>, <source> y <track>.
- Elementos eliminados u obsoletos por ser de presentación: <big>, <center>, <font>, <strike>, <tt>, <acronym>, <applet>, <frame> y <frameset>. <caption> NO es nuevo: ya existía en HTML 4 (título de una tabla).
- Hipervínculos con <a href>; <link> enlaza recursos externos en el <head> (por ejemplo, CSS). Listas: <ul> (no ordenada), <ol> (ordenada), <li> y <dl>, <dt>, <dd>; una lista anidada va dentro de un <li>.
- Tablas: <table>, <caption>, <thead>, <tbody>, <tfoot>, <tr>, <th> (celda de encabezado, en negrita y centrada por defecto, con scope="col" o "row") y <td>; colspan y rowspan combinan celdas.
- Atributos globales: id, class, style, title, lang, hidden (oculta el elemento), data-* (datos propios), tabindex, contenteditable, draggable, accesskey y los atributos ARIA.
- XHTML: es HTML con las reglas de XML: etiquetas en minúscula, todos los elementos cerrados (también los vacíos, <br />), anidamiento correcto, atributos entre comillas y sin minimizar, y <head> obligatorio.

### 4. HTML5: formularios, multimedia y APIs
| Elemento o atributo | Para qué sirve |
| --- | --- |
| <form action method> | Envía los datos por GET (en la URL) o POST (en el cuerpo); enctype="multipart/form-data" para subir ficheros |
| Tipos de input de HTML5 | email, url, tel, number, range, date, time, datetime-local, month, week, color, search; además text, password, checkbox, radio, file, hidden y submit |
| required | Campo obligatorio: el navegador no envía el formulario si está vacío |
| pattern | Expresión regular que debe cumplir el valor |
| placeholder / autocomplete / autofocus | Texto de ayuda, autocompletado y foco inicial |
| min, max, step / maxlength, minlength | Límites de valores numéricos y de fecha / de longitud del texto (size solo fija el ancho visible) |
| multiple / readonly / disabled | Varios valores / solo lectura (sí se envía) / desactivado (no se envía) |
| <label for> y <fieldset>/<legend> | Asocian etiquetas a campos y agrupan controles: imprescindibles para la accesibilidad |
| <datalist>, <select>, <textarea>, <button> | Sugerencias, listas desplegables, texto multilínea y botones (type submit, reset o button) |
| novalidate | Desactiva la validación nativa del navegador |

- La validación en el navegador mejora la experiencia, pero NO sustituye a la validación en el servidor, porque el cliente se puede manipular.
- Multimedia: <video controls> y <audio controls> con varios <source> (el navegador usa el primer formato que soporta: MP4/H.264, WebM/VP9 o AV1, Ogg) y <track> para subtítulos (WebVTT). El texto dentro del elemento solo se ve si el navegador no lo soporta.
- Gráficos: <canvas> (mapa de bits que se dibuja con JavaScript) y SVG (gráficos vectoriales en XML, accesibles y escalables).
- APIs del navegador: Web Storage (localStorage, persistente por origen, y sessionStorage, por pestaña; unos 5 MB, solo texto), IndexedDB (base de datos NoSQL en el navegador), Geolocation, History (pushState para las SPA), Fetch, Web Workers (JavaScript en segundo plano), Service Workers (proxy programable para caché y funcionamiento sin conexión), Notifications y Push, Drag and Drop, WebRTC (audio, vídeo y datos entre navegadores) y WebAssembly (código compilado de alto rendimiento).
- Más controles preguntados: <input type="color"> muestra un selector de color; <audio controls autoplay><source src="a.mp3" type="audio/mpeg"></audio> reproduce al cargar y deja controles al usuario (muchos navegadores bloquean el inicio automático con sonido).

### 5. CSS3: selectores, especificidad y modelo de caja
- Formas de aplicar CSS: en línea (atributo style), interna (<style>) y externa (<link rel="stylesheet">, la recomendada). Cascada: importancia (!important), especificidad y, a igualdad, la última regla declarada.
- Selectores: de tipo (p), clase (.nota), id (#menu), universal (*), atributo ([type="email"]), descendiente (nav a), hijo directo (ul > li), hermano adyacente (h2 + p), hermanos generales (h2 ~ p), pseudoclases (:hover, :focus, :required, :nth-child(2n), :not(), :has()) y pseudoelementos (::before, ::after, ::first-line, ::placeholder).
- Especificidad como (id, clase, tipo): #menu a = (1,0,1); .btn:hover = (0,2,0); input:required = (0,1,1); ul li a = (0,0,3). El estilo en línea gana a todos y !important gana incluso al en línea.
- Modelo de caja: content + padding + border + margin. Con box-sizing: content-box (por defecto) el width solo incluye el contenido; con border-box incluye padding y borde. Los márgenes verticales adyacentes colapsan.
- display: block, inline, inline-block, none (no ocupa espacio), flex, grid. visibility: hidden oculta pero mantiene el espacio.
- position: static (por defecto), relative (respecto a su posición normal), absolute (respecto al ancestro posicionado más cercano), fixed (respecto a la ventana) y sticky (relativo hasta un umbral de desplazamiento y luego fijo). z-index ordena las capas.
- Propiedades que han caído: text-align (alineación), font-weight: bold (negrita), background-color (fondo), border-radius (esquinas redondeadas), box-shadow (sombra) y list-style-type, el marcador de las listas: disc (el de por defecto en <ul>), decimal, lower-alpha (letras a, b, c), lower-roman (i, ii, iii) o none.

### 6. CSS3: maquetación, unidades y diseño adaptable
| Técnica | Claves |
| --- | --- |
| Flexbox (una dimensión) | display: flex en el contenedor; flex-direction (row, column), justify-content (eje principal), align-items (eje transversal), flex-wrap, gap; en los hijos, flex-grow, flex-shrink, flex-basis y order |
| Grid (dos dimensiones) | display: grid; grid-template-columns: repeat(3, 1fr) (fr = fracción del espacio libre), grid-template-areas, gap; en los hijos, grid-column y grid-row |
| Unidades absolutas | px, pt, pc, cm, mm, Q (cuartos de milímetro) e in |
| Unidades relativas | em (tamaño de fuente del elemento), rem (del elemento raíz), %, vw y vh (1 % del ancho y alto de la ventana), ch (ancho del «0»), ex (altura de la «x»), lh |
| Media queries | @media (max-width: 600px) { … }: estilos según el ancho, la orientación, la resolución, prefers-color-scheme (modo oscuro) o prefers-reduced-motion |
| Variables CSS | --color-marca: #b3262e; y var(--color-marca); se heredan y se pueden cambiar en tiempo de ejecución |

- Diseño adaptable (responsive design, Ethan Marcotte, 2010): rejillas fluidas, imágenes flexibles (max-width: 100%, srcset y <picture>) y media queries. El enfoque mobile first diseña primero para el móvil y amplía con min-width.
- Preprocesadores: Sass/SCSS, Less y Stylus (variables, anidamiento, mixins) que compilan a CSS. Frameworks: Bootstrap (rejilla de 12 columnas y componentes CSS y JS) y Tailwind (clases de utilidad). Metodología de nombres BEM (bloque__elemento--modificador).
- Rendimiento y accesibilidad: contraste mínimo de 4,5:1 para el texto normal (WCAG AA), foco visible y no transmitir información solo con el color (tema III.8).

### 7. JavaScript: el lenguaje
- JavaScript (Brendan Eich, Netscape, 1995) está estandarizado como ECMAScript (ECMA-262). Desde ES2015 (ES6) se publica una edición al año, cada junio; ES6 trajo let y const, funciones flecha, clases, módulos, promesas, plantillas de cadena, desestructuración y el operador spread. No tiene relación con Java.
- Es interpretado con compilación JIT, de tipado dinámico y débil, multiparadigma (imperativo, funcional y orientado a objetos basado en prototipos) y con funciones de primera clase (se asignan a variables, se pasan como argumento y se devuelven).
- Tipos primitivos: string, number (coma flotante IEEE 754 de 64 bits), bigint, boolean, undefined, null y symbol; todo lo demás es object (también arrays y funciones). typeof null devuelve "object" (un error histórico) y typeof function devuelve "function".
- Declaraciones: var (ámbito de función, se eleva con hoisting y vale undefined antes de asignarse), let (ámbito de bloque, reasignable) y const (ámbito de bloque, no reasignable, aunque el objeto al que apunta sí puede cambiar).
- Igualdad: == compara tras convertir tipos ("10" == 10 es true) y === compara valor y tipo ("10" === 10 es false). NaN no es igual a nada, ni a sí mismo: se comprueba con Number.isNaN(); isNaN("hola") devuelve true porque convierte antes.
- Valores falsy: false, 0, -0, 0n, "", null, undefined y NaN; todo lo demás es truthy.
- Funciones: declaraciones, expresiones y flecha (no tienen this propio). Closures: una función recuerda las variables del ámbito donde se creó.
- Asincronía: un único hilo con bucle de eventos (event loop). Callbacks, promesas (then, catch, Promise.all) y async/await. setTimeout no bloquea.
- Estructuras: arrays con map, filter, reduce, forEach, find, some, every, push, pop, slice (no modifica) y splice (modifica); objetos, Map, Set; desestructuración y operador ?. (encadenamiento opcional) y ?? (fusión de nulos).
- Errores: try/catch/finally y throw. Modo estricto con "use strict" (implícito en las clases y los módulos).

### 8. JavaScript en el navegador, TypeScript y Node.js
- DOM: document.getElementById, querySelector y querySelectorAll; textContent (texto), innerHTML (HTML, con riesgo de XSS si se insertan datos sin depurar), nodeValue (valor de un nodo de texto, por ejemplo firstChild.nodeValue); createElement, appendChild y remove; classList.add y toggle; addEventListener('click', fn). JavaScript distingue mayúsculas: InnerHTML no existe.
- Eventos: click, dblclick, input, change, submit, keydown, load, DOMContentLoaded, mouseover y mouseout (entrar y salir), focus y blur. Propagación en fase de captura y de burbuja; event.preventDefault() y event.stopPropagation().
- JSON: JSON.parse(texto) devuelve un valor u objeto JavaScript y JSON.stringify(objeto) lo convierte en texto. fetch(url) devuelve una promesa; response.json() obtiene el cuerpo.
- Módulos ES: export e import, y <script type="module">. En el navegador también se usan <script defer> (se ejecuta tras analizar el HTML, en orden) y <script async> (en cuanto se descarga).
- TypeScript (Microsoft, 2012): superconjunto de JavaScript con tipado estático opcional, interfaces, genéricos y enumeraciones; se transpila a JavaScript (un transpilador traduce de código fuente a código fuente). Babel transpila JavaScript moderno a versiones antiguas.
- Node.js (2009): entorno de ejecución de JavaScript en el servidor basado en el motor V8, orientado a eventos y con E/S no bloqueante; gestor de paquetes npm (package.json). Alternativas: Deno y Bun. Frameworks de servidor: Express y NestJS.
- Herramientas: Vite y Webpack (empaquetado), ESLint (linter) y Prettier (formato). Pruebas: Jest y Vitest (unitarias), Cypress, Playwright y Selenium WebDriver (de extremo a extremo).
- Eventos de formulario: change salta cuando el usuario confirma el cambio (en un <select>, al elegir la opción; preguntado como «onChange», el atributo que lo recoge en HTML), input salta con cada modificación, submit al enviar y focus / blur al entrar y salir del campo. onSelection y onValue no existen.

### 9. Frameworks y bibliotecas de front-end
| Tecnología | Origen y tipo | Claves para el examen |
| --- | --- | --- |
| Angular | Google; framework completo en TypeScript (sucesor de AngularJS) | Componentes con plantilla, estilos y clase; inyección de dependencias; servicios; enrutador; formularios; RxJS. Enlace: {{ }} interpolación, [propiedad], (evento) y [(ngModel)] doble enlace. Directivas *ngIf y *ngFor (obsoletas desde Angular 20, aunque siguen funcionando) y el control de flujo que las sustituye: @if / @else y @for, que exige track. Angular CLI (ng new, ng serve) |
| React | Meta; biblioteca de código abierto para interfaces | JSX, componentes funcionales, props (de padre a hijo, flujo unidireccional) y estado; hooks (useState, useEffect, useContext); DOM virtual y reconciliación. Frameworks sobre React: Next.js (SSR). React Native para móviles |
| Vue.js | Evan You; framework progresivo | Plantillas con directivas v-if, v-for, v-bind (:) y v-on (@); v-model para el doble enlace; Single File Components (.vue). Nuxt para SSR |
| Svelte | Compilador | Genera JavaScript optimizado sin DOM virtual en tiempo de ejecución |
| jQuery | Biblioteca de JavaScript (2006) | Selección del DOM con $(), eventos y AJAX simplificados; NO es un lenguaje |
| Bootstrap | Framework CSS (creado en Twitter) | Rejilla adaptable de 12 columnas y componentes (modales, desplegables, carruseles) |

- Diseño de interfaces: Material Design (sistema de diseño de Google) y las Human Interface Guidelines de Apple.

### 10. Navegadores
| Navegador | Motor de renderizado | Motor JavaScript |
| --- | --- | --- |
| Chrome, Edge, Opera, Brave | Blink (derivado de WebKit en 2013) | V8 |
| Firefox | Gecko | SpiderMonkey |
| Safari (y todos los navegadores de iOS hasta la apertura de la UE) | WebKit | JavaScriptCore |

- Proceso de renderizado: análisis del HTML (árbol DOM) y del CSS (CSSOM), árbol de renderizado, maquetación (layout), pintado y composición. El JavaScript síncrono bloquea el análisis del HTML: por eso se usan defer y async.
- Herramientas de desarrollo (F12): inspector de elementos, consola, red, rendimiento, almacenamiento y Lighthouse (auditorías de rendimiento, accesibilidad, buenas prácticas y SEO).
- Compatibilidad: comprobar el soporte (Can I use), detección de características, polyfills y transpilación. User-Agent como cadena de identificación (no fiable para detectar funciones).
- Seguridad del navegador: política del mismo origen, CORS, aislamiento de sitios y gestión de cookies de terceros, que los navegadores restringen cada vez más.

### 11. XML y tecnologías asociadas
- XML (eXtensible Markup Language, W3C, 1998) es un metalenguaje para estructurar e intercambiar datos. Prólogo opcional: <?xml version="1.0" encoding="UTF-8"?>.
- Bien formado: un único elemento raíz, todas las etiquetas cerradas (o vacías con />), anidamiento correcto, distingue mayúsculas de minúsculas (<Nota1>…</nota1> es un error), valores de los atributos entre comillas y sin atributos repetidos en el mismo elemento.
- Entidades predefinidas: &lt; (<), &gt; (>), &amp; (&), &quot; (") y &apos; ('). Las secciones <![CDATA[ … ]]> no se analizan. Comentarios <!-- … --> (no pueden contener «--»). Espacios de nombres con xmlns:prefijo="URI".
- DTD: <!ELEMENT libro (titulo, autor+, isbn?)> con cardinalidades ? (0 o 1), * (0 o más) y + (1 o más), #PCDATA para texto, EMPTY y ANY; <!ATTLIST libro id ID #REQUIRED> con #REQUIRED, #IMPLIED, #FIXED o un valor por defecto. No admite tipos de datos ni espacios de nombres.
- XML Schema (XSD): está escrito en XML, admite tipos de datos (xs:string, xs:integer, xs:date, xs:boolean…), espacios de nombres, minOccurs y maxOccurs, tipos simples con restricciones (facetas pattern, enumeration, minInclusive, maxLength…) y tipos complejos con xs:sequence (orden fijo), xs:all (cualquier orden) o xs:choice (solo uno). Permite reutilizar esquemas con import e include.
- XPath: lenguaje para seleccionar nodos: /libreria/libro (ruta absoluta), //autor (en cualquier nivel), @id (atributo), libro[precio>20] (predicado), text(), count() y position().
- XSLT: transforma XML en otro XML, HTML o texto mediante plantillas (xsl:template match, xsl:value-of select, xsl:for-each, xsl:apply-templates, xsl:if, xsl:choose). XQuery consulta colecciones XML. XSL-FO da formato para impresión.
- Procesamiento: DOM (carga el árbol completo en memoria, permite navegar y modificar), SAX (lectura secuencial por eventos, push, poca memoria) y StAX (streaming pull, el programa pide el siguiente evento). En Java, JAXP es la API de procesamiento y JAXB enlaza XML con objetos.
- JSON (RFC 8259): objetos {}, arrays [], cadenas entre comillas DOBLES, números, true, false y null; las claves siempre van entre comillas dobles; no admite comentarios ni comas finales. Es más ligero que XML y es el formato habitual de las API REST. JSON Schema valida su estructura. YAML es otro formato de datos legible, basado en la sangría, muy usado en configuración.

### 12. Desarrollo de servidor y sesiones
| Tecnología | Lenguaje | Claves |
| --- | --- | --- |
| Jakarta EE / Spring | Java | Servlets, JSP/JSF, JAX-RS, JPA; Spring Boot; servidores Tomcat, WildFly o Payara (tema III.5) |
| ASP.NET Core | C# | MVC, Razor Pages, Web API y Blazor; servidor Kestrel; IIS como proxy inverso |
| PHP | PHP | Interpretado y embebido en HTML; superglobales $_GET, $_POST, $_REQUEST, $_COOKIE, $_SESSION (tras session_start()), $_SERVER, $_FILES y $GLOBALS; === igualdad estricta; el punto (.) concatena; count($a) da la longitud de un array; frameworks Laravel y Symfony |
| Python | Python | Django (patrón MTV, ORM y panel de administración), Flask (microframework) y FastAPI (APIs asíncronas con tipado) |
| Node.js | JavaScript/TypeScript | Express y NestJS; E/S no bloqueante |
| Ruby on Rails | Ruby | MVC y convención sobre configuración (David Heinemeier Hansson) |

- Servidores web (Apache HTTP Server, Nginx, IIS) frente a servidores de aplicaciones (Tomcat, WildFly, WebLogic). Nginx se usa mucho como proxy inverso y balanceador.
- Sesiones: HTTP no tiene estado. El servidor crea una sesión con un identificador que viaja en una cookie (por ejemplo, JSESSIONID o PHPSESSID) y guarda los datos en el servidor. Alternativa sin estado: un token JWT firmado (cabecera, carga útil y firma) enviado en la cabecera Authorization.
- Buenas prácticas con las cookies de sesión: Secure, HttpOnly y SameSite; regenerar el identificador al iniciar sesión (contra la fijación de sesión) y caducidad por inactividad.
- Motores de plantillas: JSP y Thymeleaf (Java), Razor (.NET), Blade (Laravel) y Jinja2 (Python).
- Laravel: su ORM es Eloquent (cada tabla tiene un modelo) y sus plantillas, Blade. Un proyecto se crea con Composer, el gestor de dependencias de PHP: composer create-project --prefer-dist laravel/laravel agencia; o con su instalador: laravel new agencia. Ambas cosas, preguntadas. ORM de otros entornos: Doctrine (Symfony), SQLAlchemy (Python), Hibernate (Java).
- PHP que ha caído: echo "Posición " . $i . ": " . $a[$i]; recorre y muestra un array. substr(str_shuffle("0123abcd"), 0, 5) genera una cadena de 5 caracteres SIN repetir, porque str_shuffle solo reordena (para contraseñas reales se usa random_int o random_bytes). La clase Gender, que deduce el género de un nombre, está en una extensión que no viene instalada con PHP.

### 13. Seguridad básica de las aplicaciones web
| Ataque | Qué es | Defensa principal |
| --- | --- | --- |
| Inyección SQL | Datos del usuario que se interpretan como parte de una consulta (por ejemplo, añadir ' OR 1=1) | Consultas parametrizadas (PreparedStatement), ORM, validación y mínimo privilegio |
| XSS (Cross-Site Scripting) | Inyección de JavaScript que se ejecuta en el navegador de otros usuarios (reflejado, almacenado o basado en el DOM) | Codificar la salida según el contexto, CSP, cookies HttpOnly y evitar innerHTML con datos no fiables |
| CSRF (falsificación de peticiones) | El navegador de un usuario autenticado envía, sin saberlo, una petición a la aplicación | Tokens anti-CSRF, cookies SameSite y comprobar el origen |
| Clickjacking | La página se carga en un marco invisible para engañar al usuario | frame-ancestors en la CSP o X-Frame-Options |
| Fijación y robo de sesión | Reutilizar o capturar el identificador de sesión | HTTPS, HttpOnly, Secure y regenerar el identificador |

- Referencias: OWASP Top 10 (los riesgos más críticos de las aplicaciones web; en la edición de 2025, la primera es la pérdida de control de acceso y la inyección, donde está XSS, es la quinta), OWASP ASVS (requisitos de verificación) y las guías del CCN-CERT. Las pruebas SAST analizan el código y las DAST, la aplicación en ejecución (temas III.9 y IV.5).

### 14. Aplicaciones multiplataforma y multidispositivo
| Enfoque | Tecnologías | Ventajas e inconvenientes |
| --- | --- | --- |
| Nativas | iOS: Swift con SwiftUI o UIKit (Xcode). Android: Kotlin con Jetpack Compose (Android Studio) | Máximo rendimiento y acceso al dispositivo; un desarrollo por plataforma |
| Multiplataforma con interfaz nativa o propia | React Native (JavaScript), Flutter (Dart, Google), .NET MAUI (C#, sucesor de Xamarin, que se retiró en mayo de 2024) y Kotlin Multiplatform | Un código para varias plataformas con rendimiento casi nativo |
| Híbridas | Apache Cordova (antes PhoneGap), Ionic y Capacitor: una web dentro de una WebView | Reutilizan la web; menos rendimiento |
| PWA (aplicación web progresiva) | HTTPS + manifiesto web (nombre, iconos, display standalone) + service worker (caché y sin conexión) | Instalables desde el navegador, sin tienda y con una sola base de código; acceso al hardware más limitado |

- Multidispositivo: diseño adaptable, puntos de corte, imágenes adaptables (srcset), objetivos táctiles de al menos 24 × 24 px (WCAG 2.2, nivel AA; 44 × 44 px en el nivel AAA) y entrada por teclado, ratón, táctil y voz.
- Las notificaciones push nativas usan los servicios de cada plataforma: APNs (Apple) y FCM (Google). Una WebView muestra contenido web dentro de una app nativa.
- Escritorio: Electron y Tauri (aplicaciones con tecnologías web) y .NET MAUI o WinUI.

### 15. JavaScript resuelto línea a línea
| Expresión | Resultado | Por qué |
| --- | --- | --- |
| "5" + 3 · "5" - 3 | "53" · 2 | + concatena si hay un texto; - siempre convierte a número |
| 1 + 2 + "3" · "3" + 1 + 2 | "33" · "312" | Se evalúa de izquierda a derecha |
| 0.1 + 0.2 === 0.3 | false | Coma flotante IEEE 754 |
| null == undefined · null === undefined | true · false | Tipos distintos |
| [10, 9, 1].sort() | [1, 10, 9] | Ordena como TEXTO. Para números: sort((a, b) => a - b) |
| a = [1,2,3,4]; a.slice(1, 3) | [2, 3]; a no cambia | El final no se incluye |
| a.splice(1, 2) | [2, 3]; a queda [1, 4] | Desde la posición 1 quita 2 |
| [1,2,3].map(x => x*2).filter(x => x > 2).reduce((s,x) => s+x, 0) | 10 | [2,4,6] → [4,6] → 10 |
| 0 // 5 · 0 ?? 5 | 5 · 0 | // descarta los falsy; ?? solo null y undefined |
| parseInt("12px") · Number("12px") | 12 · NaN | parseInt lee hasta donde puede |
| isNaN("hola") · Number.isNaN("hola") | true · false | La primera convierte antes de comprobar |

- Bucle con funciones que devuelven i: con var, las tres devuelven 3 (comparten la variable); con let, 0, 1 y 2.
- const c = {n: 1}; c.n = 2 funciona; c = 3 lanza TypeError.
- Usar una variable let antes de declararla: ReferenceError. Con var: undefined.
- Orden asíncrono: console.log(1); setTimeout(() => console.log(4), 0); Promise.resolve().then(() => console.log(3)); console.log(2) → 1, 2, 3, 4. Las promesas (microtareas) van antes que los temporizadores.
- JSON válido: {"a":1}, "hola" y [1,2]. No válido: {'a':1} (comillas simples), {"a":1} (coma final) y {a:1} (clave sin comillas).
- JSON.stringify({a: undefined, b: null}) → {"b":null}: las propiedades undefined y las funciones se omiten.

### 16. CSS, formularios y XML resueltos
| Caso | Resultado | Por qué |
| --- | --- | --- |
| #m a frente a .x.y.z a.k | Gana #m a | (1,0,1) contra (0,4,1): un id gana a cualquier número de clases |
| Regla con !important frente a style="…" | Gana !important | Salvo que el estilo en línea también lleve !important |
| width 200, padding 10, border 5 (content-box) | Ocupa 230 px | 200 + 2 × 10 + 2 × 5. El margen se suma aparte |
| Lo mismo con border-box | Ocupa 200 px | Quedan 170 para el contenido |
| Párrafos con márgenes verticales de 30 y 20 | Separación de 30 px | Los márgenes colapsan: se toma el mayor, no la suma |
| 2em y 2rem con 20 px en el elemento y 16 px en html | 40 px y 32 px | em usa su elemento; rem, la raíz |
| Formulario con un campo readonly y otro disabled | Solo se envía el readonly | disabled no se envía ni se valida |
| <h1>Hola <b>x</b></h1>: firstChild.nodeValue y textContent | "Hola " y "Hola x" | firstChild es solo el primer nodo de texto |
| document.cookie con una cookie HttpOnly | Vacío | JavaScript no la ve |

- Especificidad moderna: :is(), :not() y :has() cuentan como su argumento MÁS específico; :where() cuenta siempre 0.
- XML mal formado: <Nota></nota>, <a><b><c></b></c></a>, <a/><b/> (dos raíces), <a b=1/> (sin comillas), <a>x & y</a> (falta &amp;), <1a/> (un nombre no empieza por número) y <!-- a -- b -->. En cambio, <a><![CDATA[x < y & z]]></a> es correcto.
- DTD libro (titulo, autor+, isbn?): titulo y dos autores es válido; titulo e isbn, no (falta autor). Un atributo de tipo ID no puede valer "1": debe ser un nombre XML, como "L1".
- XSD con a (texto) y b (entero): en xs:sequence, b antes que a no es válido; en xs:all, sí. Con minOccurs="0" en b se puede omitir. Por defecto, minOccurs y maxOccurs valen 1.
- XPath con tres libros de precios 10, 25 y 30: count(//libro[precio>20]) → 2; /libreria/libro[2]/titulo → el segundo (empieza en 1); //libro[last()]/@id → el último; count(/libro) → 0, porque libro no es la raíz.
- XSLT: <xsl:for-each select="libreria/libro[precio>20]"><xsl:sort select="precio" order="descending" data-type="number"/> recorre 30 y 25. Sin data-type="number" ordena como texto.

### 17. Cómo lo pregunta el tribunal
- Primera parte: motor de cada navegador (Gecko es de Firefox), qué es jQuery o React, isNaN, === en PHP y JavaScript, requisitos de XHTML, eventos (onmouseover), unidades CSS absolutas y relativas, etiquetas nuevas y eliminadas de HTML5 (la plantilla de PI 2019 sobre <caption> fue discutible), etiquetas de tabla (<th>), atributos de formularios (required, maxlength), JSON frente a XML, PWA y frameworks multiplataforma (Xamarin, .NET MAUI).
- Supuesto del Bloque III: código HTML, CSS o JavaScript para completar (selector correcto, especificidad, getElementById(...).firstChild.nodeValue, JSON.parse), XML bien formado, XSD (xs:sequence), JSON válido, cookies seguras (HttpOnly, SameSite) y su relación con XSS y CSRF, $_SESSION, Bootstrap, Django, Jest, <video> con varios <source>, inyección SQL.
- Consejo: en las preguntas de código, sigue la ejecución línea a línea en un papel y comprueba mayúsculas, comillas y puntos y comas: el tribunal suele poner opciones con un error mínimo de sintaxis.

### Trampas típicas del tribunal INAP
- Firefox usa Gecko; Safari, WebKit; Chrome y Edge, Blink. V8 es el motor JavaScript de Chrome y Node.js.
- jQuery es una BIBLIOTECA y React también; Angular es un framework. Ninguno es un lenguaje.
- JavaScript no tiene relación con Java; TypeScript es un superconjunto de JavaScript, no al revés.
- == convierte tipos y === no: "10" === 10 es false.
- typeof null es "object" y NaN === NaN es false; isNaN("hola") es true.
- let y const tienen ámbito de bloque; var, de función.
- En XML se distingue mayúsculas de minúsculas y debe haber un único elemento raíz. Bien formado no es lo mismo que válido.
- xs:sequence fija el orden; xs:all no; xs:choice permite solo uno.
- En JSON las claves y cadenas van entre comillas DOBLES; las simples no son válidas y no hay comentarios.
- HttpOnly impide leer la cookie desde JavaScript; Secure obliga a HTTPS; SameSite mitiga CSRF. Ninguna sustituye a validar los datos.
- required hace obligatorio un campo; maxlength limita los caracteres; size solo es el ancho visible.
- <caption> ya existía en HTML 4; <article>, <nav>, <details> y <mark> son nuevos en HTML5; <big> se eliminó.
- Especificidad: un id (1-0-0) gana a cualquier número de clases; :required cuenta como clase.
- Q, cm, mm, in, pt, pc y px son unidades absolutas; em, rem, %, vw, vh, ch y ex son relativas.
- readonly envía el valor del campo; disabled no lo envía.
- PUT y DELETE son idempotentes; POST no lo es.
- 401 = falta autenticarse; 403 = autenticado pero sin permiso; 405 = método no permitido.
- Xamarin está retirado desde mayo de 2024: su sucesor es .NET MAUI.
- sort() sin función ordena como texto: [10, 9, 1] queda [1, 10, 9].
- slice no modifica el array; splice sí.
- Los márgenes verticales colapsan: 30 y 20 separan 30, no 50.
- Las promesas se resuelven antes que un setTimeout de 0.
- Las posiciones de XPath empiezan en 1.
- En Angular, *ngFor recorre y *ngIf muestra u oculta; los bloques modernos equivalentes son @for (x of lista; track x.id) y @if. En Vue son v-for y v-if.

### Flashcards de memorización rápida
- **P:** Motores de renderizado de los navegadores **R:** Blink (Chrome, Edge, Opera), Gecko (Firefox) y WebKit (Safari).
- **P:** Especificidad de #menu a y de input:required **R:** (1,0,1) y (0,1,1).
- **P:** Diferencia entre box-sizing content-box y border-box **R:** En content-box el width solo incluye el contenido; en border-box incluye también el padding y el borde.
- **P:** Flexbox frente a Grid **R:** Flexbox maqueta en una dimensión (fila o columna); Grid, en dos (filas y columnas).
- **P:** Tipos primitivos de JavaScript **R:** string, number, bigint, boolean, undefined, null y symbol.
- **P:** Valores falsy de JavaScript **R:** false, 0, -0, 0n, "", null, undefined y NaN.
- **P:** Leer el texto del primer hijo de un elemento con id «titulo» **R:** document.getElementById('titulo').firstChild.nodeValue (o textContent).
- **P:** Requisitos de un XML bien formado **R:** Raíz única, etiquetas cerradas y bien anidadas, distingue mayúsculas, atributos entre comillas y sin repetir.
- **P:** Cardinalidades de una DTD **R:** ? (0 o 1), * (0 o más) y + (1 o más).
- **P:** Parsers XML **R:** DOM (árbol en memoria), SAX (eventos push secuenciales) y StAX (streaming pull).
- **P:** Componentes de una PWA **R:** HTTPS, manifiesto web y service worker.
- **P:** Enlace de datos en Angular **R:** {{ }} interpolación, [propiedad], (evento) y [(ngModel)] doble enlace.
- **P:** Superglobal de PHP para la sesión **R:** $_SESSION, tras session_start().
- **P:** Atributos de seguridad de las cookies **R:** Secure, HttpOnly y SameSite (Strict o Lax).
- **P:** Sucesor de Xamarin **R:** .NET MAUI (Xamarin dejó de tener soporte en mayo de 2024).
- **P:** "5" + 3 y "5" - 3 en JavaScript **R:** "53" y 2.
- **P:** Ancho total en content-box: width 200, padding 10, border 5 **R:** 230 px. Con border-box, 200 px.
- **P:** Tamaño mínimo de un objetivo táctil en WCAG 2.2 **R:** 24 × 24 px (AA) y 44 × 44 px (AAA).
- **P:** Diferencia entre || y ?? **R:** || descarta todos los falsy; ??, solo null y undefined.
- **P:** Especificidad de :where() y de :is() **R:** :where() vale 0; :is(), la de su argumento más específico.

### Preguntas oficiales reales INAP 2019-2025 (29 preguntas)
1. **[2025]** En JavaScript, siendo a = 10, b = 4 y c = 4, la expresión condicional (a + b) % 2 == 0 ? c + 4 : c - 2 da como resultado:
   - **Respuesta correcta:** 8
   - **Clave:** (10 + 4) % 2 vale 0, así que la condición es verdadera y el operador ternario devuelve c + 4 = 8.
2. **[2025]** Según el HTML Living Standard de WHATWG, ¿en qué posición debe aparecer la declaración DOCTYPE dentro de la estructura de un documento HTML?
   - **Respuesta correcta:** En la primera línea, antes del elemento raíz <html>.
   - **Clave:** La declaración <!DOCTYPE html> va al principio del documento, antes del elemento raíz <html>.
3. **[2025]** Según la especificación XML del W3C, ¿cuántos elementos raíz puede contener un documento XML bien formado?
   - **Respuesta correcta:** Solo uno: el elemento raíz, cuyas etiquetas de apertura y cierre no se encuentran dentro del contenido de ningún otro elemento.
   - **Clave:** Un documento XML bien formado tiene un único elemento raíz que contiene a todos los demás.
4. **[2025]** Indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** jQuery es un lenguaje de programación que permite la mejora de JavaScript.
   - **Clave:** jQuery es una biblioteca de JavaScript, no un lenguaje de programación. Lo demás es correcto: XSD define esquemas XML, una DTD permite validar un documento y en XHTML todos los elementos deben cerrarse.
5. **[2025]** En JavaScript, cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** 123 == '123' devolverá falso.
   - **Clave:** 123 == '123' devuelve true, porque == convierte los tipos antes de comparar; con === el resultado sería false.
6. **[2025]** ¿Cuál de las siguientes afirmaciones es FALSA?
   - **Respuesta correcta:** El lenguaje de programación JavaScript forma parte de la plataforma Java.
   - **Clave:** JavaScript no forma parte de la plataforma Java: son lenguajes distintos con un nombre parecido. isNaN("hola") devuelve true porque "hola" no se puede convertir a número.
7. **[2024]** ¿Cuál de las siguientes es una diferencia entre HTML y XHTML?
   - **Respuesta correcta:** En XHTML es obligatoria la presencia del elemento <head>.
   - **Clave:** XHTML sigue las reglas de XML: el elemento <head> es obligatorio, las etiquetas van en minúscula, todos los elementos se cierran y los valores de los atributos van entre comillas. En HTML algunas de estas reglas son opcionales.
8. **[2024]** ¿Qué evento de HTML utilizaría para producir un efecto al situar el puntero del ratón sobre un elemento?
   - **Respuesta correcta:** onmouseover.
   - **Clave:** onmouseover se dispara al situar el puntero sobre el elemento y onmouseout, al salir de él. onmousedown se dispara al pulsar el botón.
9. **[2024]** En CSS3, ¿cuál de las siguientes unidades de medida NO es relativa?
   - **Respuesta correcta:** Q
   - **Clave:** Q (cuartos de milímetro) es una unidad absoluta de CSS, como cm, mm, in, pt, pc y px. vw, ex y ch son relativas.
10. **[2023]** ¿Cuál es el motor web desarrollado por The Mozilla Foundation?
   - **Respuesta correcta:** Gecko
   - **Clave:** Gecko es el motor de renderizado de Mozilla, el que usa Firefox. WebKit es el de Safari y Blink, el de Chrome y Edge.
11. **[2023]** ¿Cuál de los siguientes NO es un framework para javascript?
   - **Respuesta correcta:** JDBC
   - **Clave:** JDBC es la API de Java para conectarse a bases de datos. Angular y React son frameworks o librerías de JavaScript y Bootstrap, un framework de CSS y JS.
12. **[2023]** ¿Cuál de los siguientes lenguajes está relacionado con el desarrollo en backend?
   - **Respuesta correcta:** GO
   - **Clave:** Go es un lenguaje muy usado en el backend (servicios y APIs). Sass es un preprocesador CSS, XML un lenguaje de marcado y Angular, un framework de frontend.
13. **[2019]** Señale la respuesta correcta en relación a las tecnologías y herramientas de desarrollo front-end:
   - **Respuesta correcta:** Sass, Less y Stylus, son preprocesadores de CSS.
   - **Clave:** Sass, Less y Stylus son preprocesadores de CSS. Postman sirve para probar APIs REST, Node.js está construido sobre el motor V8 de Chrome y Bootstrap es un framework de interfaz.
14. **[2019]** En el lenguaje XML, ¿cuál de las siguientes sentencias sería correcta para añadir comentarios?
   - **Respuesta correcta:** <!-- Aquí va el comentario -->
   - **Clave:** En XML los comentarios se escriben <!-- comentario --> y no pueden contener la secuencia «--».
15. **[2019]** Indique cuál de las siguientes característica de JavaScript es INCORRECTA:
   - **Respuesta correcta:** Proporciona funciones de segunda clase.
   - **Clave:** La afirmación incorrecta es la b): en JavaScript las funciones son de primera clase, es decir, se pueden asignar a variables, pasar como argumento y devolver.
16. **[2018]** Con respecto a JSON, señale la correcta:
   - **Respuesta correcta:** Es un formato de intercambio de datos.
   - **Clave:** JSON (JavaScript Object Notation) es un formato ligero de intercambio de datos, independiente del lenguaje.
17. **[2018]** Señale cuál NO es una opción a la hora de desarrollar una aplicación móvil:
   - **Respuesta correcta:** Desarrollo de aplicaciones web graduales.
   - **Clave:** Las apps móviles pueden ser nativas, híbridas o web progresivas (PWA). «Web graduales» no existe.
18. **[2018]** ¿Cuál de las siguientes opciones representa una de las nuevas etiquetas introducidas por HTML5?
   - **Respuesta correcta:** <progress>
   - **Clave:** <progress> es una etiqueta nueva de HTML5; <socialmedia>, <blog> y <navigation> no existen (la de navegación es <nav>).
19. **[2018]** Considerando como premisa la existencia del archivo foto.jpg en la misma ubicación que el archivo que contiene el código HTML indicado a continuación, ¿qué mostraría en pantalla el siguiente código?
<a href="https://www.boe.es"><img src="foto.jpg" alt="Acceso al BOE"/></a>
   - **Respuesta correcta:** Mostraría la imagen foto.jpg siendo esta un hipervínculo a la página https://www.boe.es
   - **Clave:** Si la imagen existe se muestra y actúa como enlace; el texto alt solo aparece si la imagen no carga o para tecnologías de apoyo.
20. **[2025]** Según el HTML Living Standard de WHATWG, ¿en qué posición debe aparecer la declaración DOCTYPE dentro de la estructura de un documento HTML?
   - **Respuesta correcta:** En la primera línea, antes del elemento raíz <html>.
   - **Clave:** La declaración <!DOCTYPE html> va al principio del documento, antes del elemento raíz <html>.
21. **[2024]** ¿Qué hará el siguiente código de JavaScript console.log(10 === ‘10')?
   - **Respuesta correcta:** Imprimirá false.
   - **Clave:** === es la igualdad estricta: compara valor y tipo sin convertirlos. 10 es un número y '10' una cadena, así que devuelve false. Con ==, que convierte tipos, daría true.
22. **[2024]** En CSS3, ¿cuál de las siguientes unidades de medida NO es relativa?
   - **Respuesta correcta:** Q
   - **Clave:** Q (cuartos de milímetro) es una unidad absoluta de CSS, como cm, mm, in, pt, pc y px. vw, ex y ch son relativas.
23. **[2022]** ¿Cuál de estos elementos permiten definir la presentación y estilos de una página web?
   - **Respuesta correcta:** CSS
   - **Clave:** CSS (hojas de estilo en cascada) define la presentación de las páginas web. XSS es un ataque (Cross-Site Scripting).
24. **[2022]** Cuál es una de las restricciones básicas que introduce XHTML referente a la sintaxis de sus etiquetas:
   - **Respuesta correcta:** Para elementos vacíos, se requieren etiquetas finales.
   - **Clave:** XHTML exige cerrar todos los elementos, también los vacíos (<br />). Además, las etiquetas van en minúscula, el anidamiento debe ser correcto y los atributos no se pueden minimizar.
25. **[2019]** Indique cuáles de las siguientes etiquetas NO fueron introducidas como novedad en HTML5.
   - **Respuesta correcta:** <details> y <mark>
   - **Clave:** La plantilla definitiva del INAP da la c), aunque <details> y <mark> sí son etiquetas nuevas de HTML5. Técnicamente, la única etiqueta que no es nueva es <caption> (de la opción d), que ya existía en HTML 4. <footer>, <header> y <nav> también son nuevas. Para el examen, cuenta la plantilla oficial.
26. **[2019]** Señale la respuesta correcta en relación a las tecnologías y herramientas de desarrollo front-end:
   - **Respuesta correcta:** Sass, Less y Stylus, son preprocesadores de CSS.
   - **Clave:** Sass, Less y Stylus son preprocesadores de CSS. Postman sirve para probar APIs REST, Node.js está construido sobre el motor V8 de Chrome y Bootstrap es un framework de interfaz.
27. **[2019]** En el contexto de HTML5, si queremos ocultar una parte de la pantalla hasta que un usuario haya hecho "log in", utilizaremos:
   - **Respuesta correcta:** El atributo hidden.
   - **Clave:** El atributo global hidden de HTML5 oculta el elemento, que no se muestra hasta que se quita el atributo, por ejemplo desde JavaScript. Aun así, la información debe protegerse también en el servidor.
28. **[2018]** Señale cuál de las siguientes es una plataforma para el desarrollo de apps multiplataforma de Microsoft:
   - **Respuesta correcta:** Xamarin
   - **Clave:** Xamarin era la plataforma de Microsoft para crear apps multiplataforma en C#; su sucesora es .NET MAUI (el soporte de Xamarin terminó en mayo de 2024). PhoneGap, Titanium e Ionic no son de Microsoft.
29. **[2018]** Señale cuál de las siguientes etiquetas ha sido eliminada en HTML5:
   - **Respuesta correcta:** <big>
   - **Clave:** HTML5 eliminó etiquetas de presentación como <big>, <center>, <font> y <strike>, porque el estilo se define con CSS. <article> es nueva en HTML5.

## Tema III.8: Accesibilidad, diseño universal y usabilidad; confidencialidad y disponibilidad en puestos de usuario; seguridad en el desarrollo

Tema muy preguntado, repartido entre la primera parte y los supuestos de desarrollo. Cubre el marco legal de la accesibilidad digital (Directiva 2016/2102, RD 1112/2018 artículo por artículo, norma UNE-EN 301 549 y Ley 11/2023), las pautas WCAG y la familia de estándares del W3C (ATAG, UAAG y WAI-ARIA), la accesibilidad en el código HTML y en los documentos, el diseño universal, la usabilidad (ISO 9241 y las diez heurísticas de Nielsen), la protección de la confidencialidad y la disponibilidad en el puesto de usuario, y la seguridad en el desarrollo: principios, modelado de amenazas, OWASP Top 10 de 2025, cabeceras de seguridad y análisis SAST, DAST, IAST y SCA.

### Ideas clave para el examen
- RD 1112/2018: se aplica a todo el sector público y a la Administración de Justicia. Los sitios web y las apps deben ser perceptibles, operables, comprensibles y robustos (art. 5) y se presumen conformes si cumplen la norma armonizada EN 301 549 (art. 6), que para la web equivale a WCAG 2.1 nivel AA.
- Plazos del RD 1112/2018: respuesta a solicitudes de información accesible y quejas, 20 días HÁBILES (art. 12); aclaraciones del interesado, 10 días hábiles; reclamación, 2 MESES (art. 13); declaración de accesibilidad, actualizada al menos UNA VEZ AL AÑO (art. 15); tres informes anuales antes del 1 de octubre (art. 19); informe a la Comisión cada 3 años (art. 18).
- WCAG: 4 principios (perceptible, operable, comprensible y robusto), pautas, criterios de conformidad y niveles A, AA y AAA. Vigente: WCAG 2.2 (2023).
- Familia W3C-WAI: WCAG = contenido; ATAG = herramientas de autor; UAAG = agentes de usuario (navegadores); WAI-ARIA = componentes dinámicos.
- Usabilidad (ISO 9241-11): eficacia, eficiencia y satisfacción en un contexto de uso. Nielsen: 10 heurísticas; la sexta es «reconocer ANTES que recordar».
- OWASP Top 10, edición vigente: 2025. A01 pérdida de control de acceso, A02 configuración de seguridad incorrecta, A03 fallos en la cadena de suministro del software, A04 fallos criptográficos, A05 inyección. En la de 2021 la inyección era A03.
- SAST: código fuente, sin ejecutar (caja blanca; SonarQube). DAST: aplicación en ejecución (caja negra; OWASP ZAP). IAST: instrumentación en ejecución. SCA: dependencias de terceros.
- XSS se previene validando la entrada y escapando la salida, con CSP y cookies HttpOnly; CSRF, con tokens antifalsificación y SameSite; inyección SQL, con consultas parametrizadas; rastreo MIME, con X-Content-Type-Options: nosniff; abuso de peticiones, con limitación de tasa y código HTTP 429.

### Normativa y referencias oficiales
- RD 1112/2018, de 7 de septiembre, accesibilidad de sitios web y aplicaciones móviles del sector público (https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699)
- Directiva (UE) 2016/2102, accesibilidad de los sitios web y aplicaciones móviles del sector público (https://eur-lex.europa.eu/eli/dir/2016/2102/oj?locale=es)
- W3C · WCAG 2.2 (https://www.w3.org/TR/WCAG22/)
- W3C · WAI-ARIA 1.2 (https://www.w3.org/TR/wai-aria-1.2/)
- Portal de Accesibilidad (PAe) y Observatorio de Accesibilidad Web (https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Accesibilidad.html)
- OWASP Top 10:2025 (https://owasp.org/Top10/2025/)
- RD 311/2022, Esquema Nacional de Seguridad (medidas mp.eq, mp.si y mp.sw) (https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)

### 1. Marco jurídico de la accesibilidad digital
La Directiva (UE) 2016/2102 obliga a los Estados a garantizar la accesibilidad de los sitios web y las aplicaciones móviles de los organismos del sector público. España la transpuso con el Real Decreto 1112/2018, de 7 de septiembre (en vigor desde el 20-9-2018). La Directiva (UE) 2019/882, o Acta Europea de Accesibilidad, extiende obligaciones a productos y servicios del sector privado (comercio electrónico, banca, transporte, libros electrónicos) y se transpuso con la Ley 11/2023; se aplica desde el 28-6-2025.

La Convención de la ONU sobre los derechos de las personas con discapacidad (2006), el art. 49 de la Constitución y el RDL 1/2013 completan el marco (tema I.5).

| Artículo del RD 1112/2018 | Contenido que se pregunta |
| --- | --- |
| 2 · Ámbito subjetivo | AGE, comunidades autónomas, entidades locales, sector público institucional, asociaciones constituidas por ellos y Administración de Justicia |
| 3.2 · Contenido accesible | Información textual y no textual, documentos y formularios descargables, multimedia pregrabado, interacción bidireccional, formularios digitales y procesos de identificación, autenticación, firma y pago (preguntado) |
| 3.4 · Contenidos excluidos | Ofimática publicada antes de la entrada en vigor, salvo la necesaria para tareas administrativas activas; multimedia pregrabado anterior; multimedia en directo; mapas (con alternativa si son de navegación); contenidos de terceros ajenos al control del organismo; ciertas reproducciones de patrimonio; intranets y extranets publicadas antes del 23-9-2019, hasta su revisión sustancial; y contenidos de archivo sin actualizar |
| 5 y 6 · Requisitos y presunción | Perceptibles, operables, comprensibles y robustos. Presunción de conformidad si se cumple la norma armonizada (EN 301 549) |
| 7 · Carga desproporcionada | Excepción motivada y limitada al contenido concreto; exige evaluación previa por escrito, revisada al menos una vez al año. NO la justifican la falta de prioridad, de tiempo o de conocimientos |
| 10-12 · Comunicación | Dos vías: comunicaciones sobre accesibilidad (correo o formulario, y además teléfono u oficina) y solicitudes de información accesible y quejas, con respuesta en 20 días hábiles. Sin respuesta en plazo: se entiende no aceptada |
| 13 · Reclamación | Ante la Unidad responsable de accesibilidad; respuesta en 2 meses; silencio desestimatorio |
| 15 · Declaración de accesibilidad | Enlace «Accesibilidad» desde todas las páginas; partes no accesibles y motivos, mecanismo de comunicación y enlace a la reclamación; actualización mínima anual |
| 16 · Unidad responsable | En la AGE, en el ámbito de cada Subsecretaría; en las comunidades autónomas, una para todo el ámbito autonómico |
| 17 · Revisiones | En el diseño, antes de la puesta en funcionamiento y periódicas; combinan revisión automática y revisión manual experta. Certificación voluntaria por entidad acreditada por ENAC |
| 18-20 · Seguimiento | Informe a la Comisión Europea cada 3 años (el primero, el 23-12-2021); tres informes anuales de cada Unidad antes del 1 de octubre; Red de Contactos de Accesibilidad Digital |

- La STC 100/2019 declaró que parte de los arts. 12, 13, 16 y 17 no es legislación básica, por lo que las comunidades autónomas pueden regular su propio procedimiento.
- Entrada en vigor (disposición final 5.ª): el real decreto está en vigor desde el 20-9-2018, pero el régimen de quejas y reclamaciones (arts. 10.2.b, 12 y 13) se aplicó al año para los sitios web nuevos y a los dos años para los ya publicados; todo lo relativo a aplicaciones móviles, desde el 23-6-2021.
- Norma técnica: UNE-EN 301 549, «Requisitos de accesibilidad para productos y servicios TIC». El examen la ha preguntado como UNE-EN 301549:2019. La V3.2.1 (2021) incorpora WCAG 2.1 nivel A y AA y es la citada en el Diario Oficial de la UE para la Directiva 2016/2102 y, por tanto, la que da presunción de conformidad. La V4.1.1, publicada el 2-9-2026, pasa a WCAG 2.2 A y AA, pero no da esa presunción hasta que se cite en el DOUE, algo previsto entre diciembre de 2026 y enero de 2027: conviene comprobarlo antes del examen.
- Accesibilidad en la contratación: las especificaciones técnicas de los contratos públicos deben tener en cuenta la accesibilidad universal y el diseño para todas las personas (art. 126 de la Ley 9/2017).

### 2. Pautas WCAG 2.x
Las Pautas de Accesibilidad para el Contenido Web (WCAG) las elabora la Iniciativa de Accesibilidad Web (WAI) del W3C. Se organizan en principios, pautas y criterios de conformidad comprobables. Versiones: 1.0 (1999), 2.0 (2008, norma ISO/IEC 40500:2012), 2.1 (2018, 13 pautas y 78 criterios; añade móviles, baja visión y discapacidad cognitiva) y 2.2 (octubre de 2023, añade 9 criterios y elimina el 4.1.1 «Procesamiento», por lo que queda en 86; norma ISO/IEC 40500:2025). Las 2.x son compatibles hacia atrás. WCAG 3.0 sigue siendo un borrador.

| Principio | Pautas | Criterios más preguntados |
| --- | --- | --- |
| 1. Perceptible | 1.1 Alternativas textuales · 1.2 Medios basados en el tiempo · 1.3 Adaptable · 1.4 Distinguible | Texto alternativo (1.1.1, A); subtítulos (1.2.2, A); contraste mínimo 4,5:1 y 3:1 en texto grande (1.4.3, AA); contraste mejorado 7:1 (1.4.6, AAA); texto ampliable al 200 % (1.4.4, AA); reajuste a 320 px sin desplazamiento en dos direcciones (1.4.10, AA) |
| 2. Operable | 2.1 Accesible por teclado · 2.2 Tiempo suficiente · 2.3 Convulsiones y reacciones físicas · 2.4 Navegable · 2.5 Modalidades de entrada | Teclado (2.1.1, A); sin trampas de foco (2.1.2, A); no más de 3 destellos por segundo (2.3.1, A); saltar bloques (2.4.1, A); foco visible (2.4.7, AA); tamaño del objetivo de 24 × 24 px (2.5.8, AA, nuevo en 2.2) |
| 3. Comprensible | 3.1 Legible · 3.2 Predecible · 3.3 Entrada de datos asistida | Idioma de la página (3.1.1, A); identificación de errores (3.3.1, A); etiquetas o instrucciones (3.3.2, A); autenticación accesible (3.3.8, AA, nuevo en 2.2) |
| 4. Robusto | 4.1 Compatible | Nombre, función y valor (4.1.2, A); mensajes de estado (4.1.3, AA) |

- Trampa clásica: «Distinguible» (1.4) es del principio Perceptible y busca facilitar que se vea y oiga el contenido, separando el primer plano del fondo. «Convulsiones» (2.3) es de Operable. «Predecible» (3.2) es de Comprensible.
- Conformidad: se declara para páginas completas y procesos completos. El nivel AA exige cumplir todos los criterios A y AA. El W3C no recomienda exigir AAA para sitios enteros.
- ATAG (Authoring Tool Accessibility Guidelines): normas para que las herramientas de autor (gestores de contenidos, editores) sean accesibles y ayuden a generar contenido accesible. UAAG: para navegadores y reproductores.
- Evaluación: herramientas automáticas (WAVE, axe, Lighthouse, TAW, QualWeb, y el Rastreador del Observatorio) que solo detectan una parte de los problemas; por eso el RD exige además revisión manual experta. Conviene añadir pruebas con usuarios de productos de apoyo.
- Productos de apoyo: lectores de pantalla (JAWS, NVDA, VoiceOver, TalkBack, Orca), ampliadores, líneas braille, conmutadores, reconocimiento de voz.
- Vídeo y audio (pauta 1.2): subtítulos en lo grabado (1.2.2, A); audiodescripción o alternativa en texto (1.2.3, A); subtítulos en directo (1.2.4, AA); audiodescripción (1.2.5, AA); lengua de signos (1.2.6, AAA). Es decir, el nivel AA que exige el RD 1112/2018 NO incluye la lengua de signos.
- CAPTCHA: el criterio 3.3.8 (AA, nuevo en WCAG 2.2) prohíbe obligar a una prueba cognitiva, como recordar o transcribir, para identificarse si no hay alternativa o ayuda. Permitir pegar la contraseña o usar un gestor de contraseñas ayuda a cumplirlo.

### 3. Accesibilidad en el código: HTML semántico y WAI-ARIA
Los supuestos prácticos piden localizar errores de accesibilidad en fragmentos de HTML. La primera regla de ARIA es no usarla si existe un elemento HTML nativo que haga lo mismo.

| Elemento o atributo | Uso correcto |
| --- | --- |
| <header>, <nav>, <main>, <section>, <article>, <footer> | Estructura semántica: permiten al lector de pantalla saltar entre regiones. Un solo <main> visible por página |
| <h1> a <h6> | Jerarquía sin saltos: pasar de <h1> a <h3> sin <h2> es un problema de estructura (preguntado) |
| alt en <img> | Describe la función o el contenido. Imagen decorativa: alt="" (vacío, no ausente) |
| <label for="id"> | Asocia la etiqueta con el campo. El atributo placeholder no la sustituye |
| lang en <html> | Idioma de la página, para la pronunciación del lector |
| <table> con <caption>, <th scope> | Tablas de datos con encabezados identificados; no usar tablas para maquetar |
| role | Función del componente cuando no hay elemento nativo (role="dialog", role="alert") |
| aria-expanded | Indica si un menú o panel está desplegado (true) o plegado (false) (preguntado) |
| aria-live | Avisa de que una región se actualizará: polite (cuando termine de leer) o assertive (interrumpe) (preguntado) |
| aria-label, aria-labelledby, aria-describedby | Nombre y descripción accesibles |
| aria-hidden="true" | Oculta el elemento a los productos de apoyo; nunca en elementos que reciben el foco |
| tabindex | 0: incluye en el orden natural; −1: enfocable solo por programa; valores positivos: evitar |

- Documentos: PDF/UA (ISO 14289) es el PDF accesible (etiquetado); PDF/A (ISO 19005), el de archivo a largo plazo; PDF/X, artes gráficas; PDF/E, ingeniería.
- Formularios: el patrón de validación pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6}" exige al menos 6 caracteres con un número, una minúscula y una mayúscula en cualquier orden. La validación en el cliente mejora la usabilidad, pero la de seguridad se repite siempre en el servidor.

### 4. Diseño universal
- Diseño universal o diseño para todas las personas: diseñar entornos, productos y servicios para que puedan utilizarlos todas las personas, en la mayor extensión posible, sin necesidad de adaptación ni diseño especializado (RDL 1/2013). No excluye los productos de apoyo cuando se necesiten.
- Los 7 principios del diseño universal (Center for Universal Design, 1997): uso equitativo; flexibilidad en el uso; uso simple e intuitivo; información perceptible; tolerancia al error; mínimo esfuerzo físico; y tamaño y espacio adecuados para el acercamiento y el uso.
- Accesibilidad universal: condición que deben cumplir entornos, productos y servicios para ser comprensibles, utilizables y practicables por todas las personas de forma segura, cómoda, autónoma y natural.
- Lectura fácil y lenguaje claro: técnicas para que los contenidos sean comprensibles por personas con dificultades de comprensión lectora (norma UNE 153101 EX de lectura fácil).

### 5. Usabilidad
| Heurística de Nielsen | Qué significa |
| --- | --- |
| 1. Visibilidad del estado del sistema | Informar siempre de lo que ocurre (barra de progreso) |
| 2. Coincidencia entre el sistema y el mundo real | Lenguaje y conceptos del usuario, no jerga interna |
| 3. Control y libertad del usuario | Deshacer, rehacer y salir con facilidad |
| 4. Consistencia y estándares | Lo mismo se llama y se comporta igual |
| 5. Prevención de errores | Mejor evitar el error que avisar de él |
| 6. Reconocer antes que recordar | Mostrar las opciones, no obligar a memorizarlas (NO al revés: preguntado) |
| 7. Flexibilidad y eficiencia de uso | Atajos para expertos |
| 8. Diseño estético y minimalista | Sin información irrelevante |
| 9. Ayudar a reconocer, diagnosticar y recuperarse de los errores | Mensajes claros, con la solución |
| 10. Ayuda y documentación | Fácil de encontrar y centrada en la tarea |

- Definición (ISO 9241-11, edición de 2018): grado en que un sistema, producto o servicio puede ser usado por usuarios específicos para conseguir objetivos específicos con eficacia, eficiencia y satisfacción en un contexto de uso especificado. Jakob Nielsen la descompone en facilidad de aprendizaje, eficiencia, facilidad de recuerdo, pocos errores y satisfacción.
- Diseño centrado en las personas (ISO 9241-210): proceso iterativo que entiende el contexto de uso, especifica requisitos de usuario, produce soluciones de diseño y las evalúa con usuarios.
- Métodos de evaluación: evaluación heurística por expertos, recorrido cognitivo, pruebas con usuarios (con 5 usuarios se detectan la mayoría de problemas según Nielsen), test A/B, ordenación de tarjetas (card sorting) para la arquitectura de la información, seguimiento ocular (eye tracking), cuestionarios como SUS (System Usability Scale) y analítica web.
- Arquitectura de la información, diseño de interacción, prototipado (baja y alta fidelidad, wireframes), guías de estilo y sistemas de diseño (en la AGE, la guía de comunicación digital y las plantillas del PAe).
- UI (User Interface) es la interfaz de usuario; UX (User eXperience), la experiencia completa de la persona con el producto. Material Design es el sistema de diseño de Google; Human Interface Guidelines, el de Apple; Fluent, el de Microsoft.
- ISO 9241-210, cuatro actividades del diseño centrado en las personas: comprender y especificar el contexto de uso; especificar los requisitos de usuario; producir soluciones de diseño; y evaluar los diseños frente a los requisitos. Se repiten hasta cumplirlos.
- Prueba de árbol (tree testing): los usuarios buscan contenidos en un menú que solo tiene texto; comprueba una estructura ya hecha. La ordenación de tarjetas sirve para crearla. Mapa de calor: zonas donde más se pulsa o se mira.

### 6. Confidencialidad y disponibilidad en el puesto de usuario
| Objetivo | Medidas |
| --- | --- |
| Confidencialidad | Autenticación robusta (doble factor, Windows Hello, tarjeta), bloqueo automático de sesión por inactividad, política de puesto despejado y pantalla limpia, cifrado de disco (BitLocker, FileVault, LUKS) y de soportes extraíbles, control de dispositivos USB, prevención de fuga de datos (DLP), mínimo privilegio (usuarios sin derechos de administrador), clasificación y etiquetado de la información, borrado seguro y destrucción de soportes, filtros de privacidad y formación y concienciación |
| Integridad | Antimalware y EDR, actualizaciones y parches, listas blancas de aplicaciones, configuraciones de seguridad bastionadas (guías CCN-STIC), control de cambios |
| Disponibilidad | Copias de seguridad (carpetas redirigidas, sincronización con almacenamiento corporativo), redundancia, SAI, mantenimiento preventivo, inventario, imágenes de despliegue para restaurar rápidamente, soporte y gestión remota |

- Medidas del ENS para el puesto de trabajo (grupo mp.eq): puesto de trabajo despejado, bloqueo del puesto de trabajo, protección de dispositivos portátiles y otros dispositivos conectados a la red (mp.eq.1 a mp.eq.4; los «medios alternativos» eran del ENS de 2010, derogado); y para soportes (mp.si): marcado, cifrado, custodia, transporte y borrado y destrucción.
- Teletrabajo: acceso por VPN o escritorio virtual, equipos corporativos gestionados (MDM/UEM), redes domésticas seguras y separación de usos personales y profesionales (tema IV.9).
- Copias de seguridad del puesto: regla 3-2-1 (tres copias, en dos soportes distintos y una fuera de la sede), con al menos una copia desconectada o inmutable frente al ransomware y pruebas periódicas de restauración. RPO: cuánta información se puede perder; RTO: cuánto tiempo se puede tardar en recuperar el servicio (tema IV.2).
- Ante un ransomware: aislar el equipo de la red sin apagarlo, avisar al responsable de seguridad, notificar al CCN-CERT (y a la AEPD en 72 horas si hay brecha de datos personales con riesgo), erradicar y restaurar desde copias limpias. No se recomienda pagar.
- FACILITA RGPD: herramienta gratuita de la AEPD para tratamientos de datos personales de escaso riesgo (preguntado). Genera documentos orientativos; no es un antivirus ni una herramienta de accesibilidad.
- Vulnerabilidad de día cero (zero-day): la que se desconoce o carece de parche cuando se explota (preguntado).

### 7. Seguridad en el desarrollo de sistemas
- Ciclo de vida de desarrollo seguro (S-SDLC): integrar la seguridad en todas las fases: requisitos de seguridad (y privacidad desde el diseño), diseño con modelado de amenazas, codificación segura, pruebas de seguridad, despliegue seguro y mantenimiento con gestión de vulnerabilidades. Marcos: Microsoft SDL, OWASP SAMM, NIST SSDF (SP 800-218) y la serie de guías del CCN. DevSecOps: seguridad automatizada en la integración continua.
- Principios de diseño seguro: mínimo privilegio, defensa en profundidad, fallo seguro (fail secure), seguridad por defecto, minimizar la superficie de ataque, separación de funciones, mediación completa, economía del mecanismo, no confiar en la seguridad por oscuridad y validar siempre las entradas.
- Modelado de amenazas STRIDE: suplantación (Spoofing), manipulación (Tampering), repudio (Repudiation), revelación de información (Information disclosure), denegación de servicio (Denial of service) y elevación de privilegios (Elevation of privilege).
- Codificación segura: consultas parametrizadas, validación de entradas por lista blanca, codificación de salida según el contexto, gestión segura de sesiones, almacenamiento de contraseñas con funciones de derivación lentas y sal (bcrypt, scrypt, Argon2, PBKDF2), criptografía estándar, gestión de secretos fuera del código, gestión de errores sin revelar información y registro de eventos de seguridad.
- Referencias: OWASP ASVS (estándar de verificación de seguridad de aplicaciones), CWE (catálogo de debilidades; CWE Top 25), CVE (vulnerabilidades concretas) y CVSS (puntuación de gravedad).

### 8. OWASP Top 10 y ataques web
OWASP publica periódicamente los diez riesgos más críticos de las aplicaciones web. La edición vigente es la de 2025; la de 2021 sigue apareciendo en exámenes y manuales, así que conviene conocer el cambio de posiciones.

| OWASP Top 10:2025 | En 2021 | Mitigación principal |
| --- | --- | --- |
| A01 Pérdida de control de acceso (Broken Access Control; incluye SSRF) | A01 (SSRF era A10) | Denegar por defecto, comprobar permisos en el servidor en cada petición |
| A02 Configuración de seguridad incorrecta | A05 | Bastionado, eliminar valores por defecto y funciones innecesarias |
| A03 Fallos en la cadena de suministro del software | A06 (componentes vulnerables y desactualizados), ampliada | Inventario de componentes (SBOM), SCA, firmas y control de las dependencias y del proceso de construcción |
| A04 Fallos criptográficos | A02 | TLS, cifrado en reposo, algoritmos robustos y gestión de claves |
| A05 Inyección (SQL, comandos, LDAP; incluye XSS) | A03 | Consultas parametrizadas, validación y escapado de la salida |
| A06 Diseño inseguro | A04 | Modelado de amenazas y patrones de diseño seguro |
| A07 Fallos de autenticación | A07 | Doble factor, protección frente a fuerza bruta, gestión segura de sesiones |
| A08 Fallos de integridad del software o de los datos | A08 | Firmas digitales, deserialización segura |
| A09 Fallos en el registro y las alertas de seguridad | A09 | Registrar los eventos de seguridad y alertar |
| A10 Gestión incorrecta de condiciones excepcionales | Nueva | Fallar de forma segura y no revelar información en los errores |

- XSS (Cross-Site Scripting): inyecta scripts que se ejecutan en el navegador de la víctima. Tipos: reflejado, almacenado y basado en DOM. Prevención según OWASP: validar y escapar los datos antes de mostrarlos, CSP y cookies HttpOnly.
- CSRF (Cross-Site Request Forgery): fuerza al usuario autenticado a ejecutar acciones no deseadas. Prevención: token antifalsificación, SameSite y volver a autenticar en operaciones sensibles.
- Clickjacking: secuestra las pulsaciones dirigidas a un sitio aparentemente inocente y las envía a otro. Prevención: Content-Security-Policy con frame-ancestors o X-Frame-Options.
- Inyección SQL: introduce código SQL en los datos de entrada. Prevención: sentencias preparadas (PreparedStatement), nunca concatenar cadenas.
- SSRF: hace que el servidor pida recursos internos en nombre del atacante. Prevención: lista de destinos permitidos y segmentación.
- Existe también el OWASP Top 10 para aplicaciones de grandes modelos de lenguaje, encabezado por la inyección de instrucciones (tema II.6), y el de seguridad de API.

### 9. Cabeceras de seguridad y herramientas de análisis
| Cabecera o atributo | Protege frente a |
| --- | --- |
| Content-Security-Policy | XSS y carga de recursos no autorizados; con frame-ancestors, clickjacking |
| X-Content-Type-Options: nosniff | Rastreo MIME (el navegador no «adivina» el tipo de contenido) (preguntado) |
| Strict-Transport-Security (HSTS) | Conexiones HTTP sin cifrar |
| X-Frame-Options: DENY o SAMEORIGIN | Clickjacking en navegadores antiguos |
| Referrer-Policy | Fuga de la dirección de origen |
| Set-Cookie: HttpOnly; Secure; SameSite | Lectura de la cookie por scripts; envío sin cifrar; CSRF |
| 429 Too Many Requests (con Retry-After) | Código que devuelve la limitación de tasa cuando se supera el máximo de peticiones (preguntado) |

- SAST (análisis estático): examina el código sin ejecutarlo, en fases tempranas; encuentra la línea exacta, pero da falsos positivos. SonarQube es de análisis ESTÁTICO, no dinámico (preguntado); también Fortify, Checkmarx y Semgrep.
- DAST (análisis dinámico): ataca la aplicación en ejecución desde fuera, sin ver el código (OWASP ZAP, Burp Suite).
- IAST: agentes dentro de la aplicación en ejecución. RASP: protección en tiempo de ejecución. SCA: dependencias de terceros y licencias (OWASP Dependency-Check, Dependabot, Trivy).
- Pruebas de penetración: caja negra, gris o blanca. Fuzzing: entradas malformadas o aleatorias.
- S-SDLC significa Secure Software Development Life Cycle (ciclo de vida de desarrollo seguro): es un proceso, no un tipo de análisis (preguntado).

### 10. Auditoría resuelta de fragmentos de código
Cada fragmento se ha analizado con axe-core en Chromium. La columna «¿Lo detecta?» indica si la herramienta avisa.

| Fragmento | Problema y corrección | Criterio | ¿Lo detecta? |
| --- | --- | --- | --- |
| <img src="x.png"> | Falta alt. Si es decorativa, alt="" | 1.1.1 (A) | Sí |
| <html> sin lang | Añadir lang="es" | 3.1.1 (A) | Sí |
| <button><svg/></button> | Botón sin nombre: aria-label="Cerrar" o texto | 4.1.2 (A) | Sí |
| <a href="/x"></a> | Enlace sin texto | 2.4.4 y 4.1.2 (A) | Sí |
| <select> sin <label> | Asociar una etiqueta | 4.1.2 (A) | Sí |
| Texto normal #777 sobre blanco | Contraste 4,48:1, no llega a 4,5:1. #767676 da 4,54:1 y cumple | 1.4.3 (AA) | Sí |
| aria-hidden="true" con un botón dentro | El foco llega a algo que el lector no anuncia | 4.1.2 (A) | Sí |
| <h1> seguido de <h3> | Salto de jerarquía | Buena práctica | Sí |
| <input placeholder="Nombre"> sin <label> | El texto desaparece al escribir: añadir <label> | 3.3.2 (A) | NO |
| alt="imagen1.png" | Existe, pero no describe nada | 1.1.1 (A) | NO |

- Por eso el RD 1112/2018 exige revisión automática Y manual experta (art. 17.3): la herramienta ve que falta un alt, no que sea inútil.
- Contraste: (L1 + 0,05) / (L2 + 0,05), con L1 la luminancia más clara. Negro sobre blanco da el máximo, 21:1. Rojo puro #FF0000 sobre blanco da 4:1: no vale para texto normal, sí para texto grande.
- Texto grande: desde 18 puntos, o 14 puntos en negrita (unos 24 px y 18,66 px).
- Patrón (?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6}: Abc123 cumple; abc123 no (falta mayúscula); Ab1 no (menos de 6).

### 11. Casos resueltos del RD 1112/2018
- Un ciudadano presenta una queja y pasan 20 días hábiles sin respuesta: se entiende no considerada (art. 12.6) y puede RECLAMAR ante la Unidad responsable de accesibilidad, que tiene 2 meses (art. 13).
- La queja la contestó la propia Unidad responsable: la reclamación se dirige a su superior jerárquico (art. 13.2).
- Se pide al interesado una aclaración: tiene 10 días hábiles y el plazo se puede suspender. Si no contesta, la tramitación CONTINÚA; no se archiva (art. 12.4).
- Un ayuntamiento alega que no tuvo tiempo: no es carga desproporcionada (art. 7.3). Sí se valoran su tamaño, sus recursos y la relación entre costes y beneficios (art. 7.4).
- Un PDF de 2015 con el formulario de una ayuda todavía abierta: SÍ debe ser accesible, porque es necesario para una tarea administrativa activa (art. 3.4.a).
- El streaming de un pleno: el directo está excluido. La grabación publicada después NO: es multimedia pregrabado y necesita subtítulos.
- Primer informe a la Comisión el 23-12-2021 y después cada tres años: el segundo tocaba el 23-12-2024 y el siguiente, el 23-12-2027.
- Seguimiento que hace la Administración (Decisión de Ejecución (UE) 2018/1524): simplificado, con herramientas automáticas y muchos sitios web, detecta incumplimientos; en profundidad, con revisión de una muestra más pequeña, comprueba todos los requisitos. El simplificado es solo para sitios web; el de profundidad, también para aplicaciones móviles.

### 12. Cómo lo pregunta el tribunal
- Primera parte: artículos y plazos del RD 1112/2018 (contenido accesible del art. 3, 20 días hábiles del art. 12), a qué principio pertenece cada pauta, qué es ATAG, número y enunciado de las heurísticas de Nielsen, norma UNE-EN 301 549, SonarQube, clickjacking y validación de entradas.
- Supuesto de desarrollo: elegir etiquetas semánticas, aria-expanded y aria-live, detectar saltos de encabezado, cabecera nosniff, código 429, prevención de XSS y herramienta automática de accesibilidad (QualWeb).
- Si el enunciado cita OWASP sin año, responde con los conceptos: el orden cambia entre 2021 y 2025, la mitigación no.

### Trampas típicas del tribunal INAP
- El RD 1112/2018 exige el nivel AA, no AAA.
- Solicitudes y quejas: 20 días HÁBILES. Reclamación: 2 MESES. No confundir los dos plazos.
- La declaración de accesibilidad se actualiza como mínimo una vez al AÑO; el informe a la Comisión Europea es cada TRES años.
- La falta de tiempo, de prioridad o de conocimientos NO justifica la carga desproporcionada.
- «Distinguible» es una pauta del principio Perceptible; «Predecible», de Comprensible; «Convulsiones», de Operable.
- WCAG es para contenidos; ATAG, para herramientas de autor; UAAG, para agentes de usuario.
- Contraste mínimo AA: 4,5:1 en texto normal y 3:1 en texto grande; AAA: 7:1 y 4,5:1.
- Una imagen decorativa lleva alt vacío (alt=""); quitar el atributo es un error.
- Saltar de <h1> a <h3> es un fallo de jerarquía de encabezados.
- Nielsen: reconocer antes que recordar; el examen lo pone al revés.
- Usabilidad (ISO 9241-11): eficacia, eficiencia y satisfacción; la accesibilidad no forma parte de esa definición.
- SAST no ejecuta la aplicación; DAST sí. SonarQube es estático.
- En OWASP 2025 la inyección es A05 (en 2021 era A03); el primer riesgo sigue siendo el control de acceso.
- CSRF aprovecha la sesión del usuario; XSS ejecuta código en su navegador.
- Las contraseñas se almacenan con funciones lentas y sal (Argon2, bcrypt, PBKDF2), nunca cifradas de forma reversible ni con MD5 o SHA-1.
- PDF/A es para archivo; PDF/UA es el accesible.
- Una herramienta automática no detecta un alt inútil ni un campo que solo tiene placeholder.
- Si el interesado no aclara su queja en 10 días hábiles, la tramitación continúa.
- WCAG 2.2 tiene 86 criterios: 78 + 9 − 1.
- El vídeo en directo está excluido; su grabación publicada, no.

### Flashcards de memorización rápida
- **P:** Principios de las WCAG **R:** Perceptible, operable, comprensible y robusto.
- **P:** Plazo para responder a una queja de accesibilidad (RD 1112/2018) **R:** 20 días hábiles (art. 12).
- **P:** Plazo para responder a una reclamación (RD 1112/2018) **R:** 2 meses (art. 13); el silencio es desestimatorio.
- **P:** Frecuencia mínima de actualización de la declaración de accesibilidad **R:** Una vez al año (art. 15).
- **P:** ATAG **R:** Pautas para que las herramientas de autor sean accesibles y generen contenido accesible.
- **P:** Norma técnica de accesibilidad TIC **R:** UNE-EN 301 549.
- **P:** Contraste mínimo nivel AA **R:** 4,5:1 en texto normal y 3:1 en texto grande.
- **P:** aria-live **R:** Indica que una región se actualizará (polite o assertive).
- **P:** aria-expanded **R:** Indica si un control tiene su contenido desplegado.
- **P:** Tres componentes de la usabilidad (ISO 9241-11) **R:** Eficacia, eficiencia y satisfacción.
- **P:** Los 5 primeros riesgos OWASP 2025 **R:** Control de acceso, configuración incorrecta, cadena de suministro, fallos criptográficos e inyección.
- **P:** Cabecera contra el rastreo MIME **R:** X-Content-Type-Options: nosniff.
- **P:** Código HTTP de limitación de tasa **R:** 429 Too Many Requests.
- **P:** SAST y DAST **R:** SAST: estático, sin ejecutar, caja blanca. DAST: dinámico, en ejecución, caja negra.
- **P:** FACILITA **R:** Herramienta de la AEPD para tratamientos de escaso riesgo.
- **P:** ¿A quién se reclama si la queja la resolvió la propia Unidad de accesibilidad? **R:** A su superior jerárquico (art. 13.2 del RD 1112/2018).
- **P:** Texto grande en WCAG **R:** 18 puntos, o 14 puntos en negrita. Contraste mínimo de 3:1 en AA.
- **P:** Número de criterios de WCAG 2.1 y 2.2 **R:** 78 y 86.
- **P:** Relación de contraste de negro sobre blanco **R:** 21:1, la máxima.
- **P:** ¿Qué nivel WCAG tiene la lengua de signos? ¿Y la audiodescripción? **R:** Lengua de signos: AAA (1.2.6). Audiodescripción: AA (1.2.5).

### Preguntas oficiales reales INAP 2019-2025 (22 preguntas)
1. **[2025]** De acuerdo con el artículo 3 del Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique la opción correcta acerca del contenido accesible de sitios web y apps móviles:
   - **Respuesta correcta:** Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.
   - **Clave:** El RD 1112/2018 considera contenido accesible la información textual y no textual, los documentos y formularios descargables, los contenidos multimedia pregrabados, la interacción bidireccional y la cumplimentación de los procesos de identificación, autenticación, firma y pago.
2. **[2025]** ¿Qué práctica de seguridad en el desarrollo de software previene de forma directa las vulnerabilidades de inyección como SQLi o XSS?
   - **Respuesta correcta:** Validación y saneamiento de las entradas de usuario al sistema.
   - **Clave:** La validación y el saneamiento de las entradas, junto con las consultas parametrizadas y la codificación de la salida, previenen directamente las inyecciones (SQLi) y el XSS.
3. **[2025]** Señale la respuesta correcta según la Directiva (UE) 2016/2102 del Parlamento Europeo y del Consejo, de 26 de octubre de 2016, sobre la accesibilidad de los sitios web y aplicaciones para dispositivos móviles de los organismos del sector público:
   - **Respuesta correcta:** El diseño universal debe permitir que todas las personas puedan usar productos o servicios, en la mayor medida posible, sin adaptación o diseño especializado, pero no excluye dispositivos de apoyo para ciertos grupos cuando sean necesarios.
   - **Clave:** La Directiva 2016/2102 entiende el diseño universal como hacer productos usables por todos sin adaptaciones, sin excluir las ayudas técnicas cuando se necesiten. Excluye de su ámbito a los organismos de radiodifusión de servicio público y los contenidos multimedia en directo.
4. **[2024]** Con respecto a las solicitudes de información accesible y quejas, el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público establece que:
   - **Respuesta correcta:** Recibidas las solicitudes de información accesible y quejas, la entidad obligada deberá responder a la persona interesada en el plazo de veinte días hábiles.
   - **Clave:** El RD 1112/2018 fija un plazo de veinte días hábiles para responder a las solicitudes de información accesible y a las quejas.
5. **[2024]** Señale la respuesta correcta referente al término ATAG:
   - **Respuesta correcta:** Son un conjunto de normas que deben cumplir las herramientas de autor para ser accesibles y generar contenidos también accesibles.
   - **Clave:** ATAG (Authoring Tool Accessibility Guidelines) son las pautas del W3C para que las herramientas de autor sean accesibles y generen contenido accesible. WCAG es para el contenido web, UAAG para los agentes de usuario y WAI-ARIA para aplicaciones web dinámicas.
6. **[2023]** ¿Qué es WCAG?
   - **Respuesta correcta:** Unas pautas de accesibilidad de contenidos web promovidas por el W3C.
   - **Clave:** WCAG (Web Content Accessibility Guidelines) son las pautas de accesibilidad para el contenido web de la WAI del W3C. En España se aplican a través de la norma UNE-EN 301 549.
7. **[2023]** Para detectar, eliminar y/o mitigar las debilidades de una aplicación se pueden realizar diferentes análisis de seguridad durante el ciclo de vida del desarrollo de software, entre los que NO se encuentra:
   - **Respuesta correcta:** S-SDLC (Secure Software Development Liability Control).
   - **Clave:** SAST, DAST y SCA son análisis de seguridad que se hacen durante el ciclo de vida. S-SDLC es el propio ciclo de vida de desarrollo seguro, no un tipo de análisis, y la expansión de la opción b) es inventada.
8. **[2023]** El principio de la accesibilidad web que exige que los componentes y la navegación de la interfaz de usuario se puedan utilizar por cualquier persona usuaria es:
   - **Respuesta correcta:** La operabilidad.
   - **Clave:** El principio de operabilidad exige que los componentes de la interfaz y la navegación puedan utilizarse (teclado, tiempo suficiente, etc.). Los cuatro principios de WCAG son perceptible, operable, comprensible y robusto.
9. **[2019]** En relación con el Real Decreto 1112/2018, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique qué respuesta es INCORRECTA:
   - **Respuesta correcta:** La primera revisión de accesibilidad deberá haberse realizado en el caso de las aplicaciones móviles, antes de dos años desde la entrada en vigor de este real decreto.
   - **Clave:** La afirmación incorrecta es la c): según la plantilla oficial, el plazo de dos años para la primera revisión se refiere a los sitios web; para las aplicaciones móviles el plazo era mayor.
10. **[2019]** Según las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, ¿cuál es el objetivo de que un contenido sea Distinguible?
   - **Respuesta correcta:** Facilitar a los usuarios ver y oír el contenido, incluyendo la separación entre el primer plano y el fondo.
   - **Clave:** La pauta 1.4 Distinguible de WCAG 2.1 busca que el usuario pueda ver y oír el contenido, lo que incluye separar el primer plano del fondo (contraste, tamaño del texto, audio). La a) es la pauta Adaptable (1.3), la c) Alternativas textuales (1.1) y la d) Medios tempodependientes (1.2).
11. **[2019]** ¿Cuál es la funcionalidad de la herramienta "FACILITA"?
   - **Respuesta correcta:** Una herramienta de la Agencia Española de Protección de Datos para el tratamiento de datos personales de escaso riesgo.
   - **Clave:** FACILITA RGPD es una herramienta gratuita de la AEPD para empresas que tratan datos personales de escaso riesgo: genera la documentación básica para cumplir el RGPD.
12. **[2018]** Señale cuál NO es una pauta del Principio Perceptible de WCAG 2.1:
   - **Respuesta correcta:** Ataques epilépticos: No diseñar contenido que pueda causar ataques epilépticos.
   - **Clave:** El principio Perceptible tiene las pautas 1.1 Alternativas textuales, 1.2 Medios tempodependientes, 1.3 Adaptable y 1.4 Distinguible. «Convulsiones» (2.3) pertenece al principio Operable.
13. **[2018]** Con respecto a SonarQube, señale la INCORRECTA:
   - **Respuesta correcta:** Solución diseñada para realizar análisis dinámico del código fuente de manera automática.
   - **Clave:** SonarQube hace análisis estático, no dinámico, del código fuente.
14. **[2018]** Señale cuál de las siguientes descripciones se corresponde con la amenaza denominada "Clickjacking":
   - **Respuesta correcta:** Un usuario malicioso secuestra las pulsaciones de ratón dirigidas a un sitio aparentemente inocente y las redirige a otro sitio, engañando a usuarios de Internet.
   - **Clave:** El clickjacking oculta elementos de una web bajo otra aparentemente inocente para secuestrar los clics del usuario.
15. **[2018]** El estándar de accesibilidad para productos y servicios TIC que aplica a las Administraciones Públicas españolas es:
   - **Respuesta correcta:** UNE-EN 301549:2019
   - **Clave:** La norma armonizada para la accesibilidad TIC es la UNE-EN 301 549, que recoge los requisitos de WCAG para la web.
16. **[2025]** De acuerdo con el artículo 3 del Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique la opción correcta acerca del contenido accesible de sitios web y apps móviles:
   - **Respuesta correcta:** Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.
   - **Clave:** El RD 1112/2018 considera contenido accesible la información textual y no textual, los documentos y formularios descargables, los contenidos multimedia pregrabados, la interacción bidireccional y la cumplimentación de los procesos de identificación, autenticación, firma y pago.
17. **[2024]** Uno de los expertos más reconocidos en usabilidad web, Jakob Nielsen, estableció 10 principios clave que todo diseñador web debe tener en cuenta. ¿Cuál de los siguientes NO es uno de ellos?
   - **Respuesta correcta:** Reconocimiento después que recuerdo.
   - **Clave:** El principio de Nielsen es «reconocimiento antes que recuerdo»: mostrar las opciones en lugar de obligar al usuario a recordarlas. La opción c) lo invierte.
18. **[2022]** Indique cuántos son los principios generales de usabilidad Web definidos por Jakob Nielsen:
   - **Respuesta correcta:** 10
   - **Clave:** Jakob Nielsen definió 10 heurísticas de usabilidad: visibilidad del estado del sistema, adecuación al mundo real, control y libertad, consistencia, prevención de errores, reconocimiento antes que recuerdo, flexibilidad, diseño minimalista, ayuda ante los errores y ayuda y documentación.
19. **[2019]** Según el WCAG 2.1, ¿qué pauta de las siguientes pertenece al principio Comprensible?
   - **Respuesta correcta:** Predecible
   - **Clave:** El principio Comprensible agrupa las pautas Legible, Predecible y Asistencia a la entrada de datos. Adaptable y Distinguible son del principio Perceptible y Navegable, del Operable.
20. **[2019]** Las siglas UI y UX hacen referencia a:
   - **Respuesta correcta:** Interfaz de usuario (User Interface) y experiencia de usuario (User eXperience).
   - **Clave:** UI (User Interface) es la interfaz visual con la que se interactúa y UX (User Experience), la experiencia global del usuario con el producto.
21. **[2019]** ¿Cuál es la funcionalidad de la herramienta "FACILITA"?
   - **Respuesta correcta:** Una herramienta de la Agencia Española de Protección de Datos para el tratamiento de datos personales de escaso riesgo.
   - **Clave:** FACILITA RGPD es una herramienta gratuita de la AEPD para empresas que tratan datos personales de escaso riesgo: genera la documentación básica para cumplir el RGPD.
22. **[2018]** El estándar de accesibilidad para productos y servicios TIC que aplica a las Administraciones Públicas españolas es:
   - **Respuesta correcta:** UNE-EN 301549:2019
   - **Clave:** La norma armonizada para la accesibilidad TIC es la UNE-EN 301 549, que recoge los requisitos de WCAG para la web.

## Tema III.9: Repositorios: estructura y control de versiones. Generación de código y documentación. Metodologías de desarrollo clásicas y ágiles. Pruebas. Integración continua. Plataformas colaborativas

Tema esencial del ciclo de vida del software y muy frecuente tanto en 1.ª parte como en supuestos de Desarrollo. Cubre el control de versiones (centralizado vs. distribuido, estructura interna de Git, estados y comandos clave), la generación de código y documentación (Javadoc, OpenAPI/Swagger, Prettier, SonarQube), las metodologías clásicas (cascada, espiral, RUP y Métrica v3 completa: procesos, interfaces, participantes y DFD), las metodologías ágiles (Manifiesto Ágil, Scrum, Kanban, XP y matriz RACI), las pruebas del software (unitarias, integración, sistema, regresión, rendimiento, JUnit, NUnit, JMeter), la integración y despliegue continuos (CI/CD, GitHub Actions, Jenkins, GitLab CI) y las plataformas colaborativas.

### Ideas clave para el examen
- Git (distribuido): 4 tipos de datos en su modelo (Objects, References, Index y Reflogs) y 3 estados del archivo (Modified → Staged con git add → Committed con git commit). Un repositorio bare (sin árbol de trabajo) se usa como repositorio remoto central.
- Comandos Git críticos: git clone (copia repo), git fetch (descarga sin mezclar), git pull (fetch + merge), git commit (guarda instantánea local), git tag (lista/crea etiquetas), git cherry-pick (aplica un commit concreto de otra rama).
- Pull Request / Merge Request: propuesta en una plataforma colaborativa (GitHub, GitLab, Azure DevOps) para revisar y fusionar cambios de una rama a otra.
- GitHub Actions: los workflows se guardan en el directorio .github/workflows/ con extensión .yml o .yaml.
- Scrum (Guía 2020): 3 roles (Product Owner, Scrum Master, Developers), 5 eventos (Sprint de máx. 1 mes, Sprint Planning, Daily Scrum de 15 min, Sprint Review y Sprint Retrospective — donde se revisan mejoras del proceso) y 3 artefactos (Product Backlog, Sprint Backlog, Incremento).
- Métrica v3 (AGE): 3 procesos principales (PSI, Desarrollo = EVS-ASI-DSI-CSI-IAS, MSI) y 4 interfaces transversales (Aseguramiento de Calidad, Seguridad, Gestión de Configuración y Gestión de Proyectos).
- Pruebas clave: las de integración verifican el ensamblado e interacción entre módulos; las de regresión comprueban que un cambio NO rompe funcionalidad previa (y SON altamente automatizables); las de rendimiento (JMeter) miden tiempos de respuesta.
- Matriz RACI: Responsible (ejecuta), Accountable (aprobador único/responsable final), Consulted (experto consultado) e Informed (informado).

### Normativa y referencias oficiales
- Portal de Administración Electrónica (PAe) · Métrica Versión 3 (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html)
- Git · Documentación oficial y libro Pro Git (https://git-scm.com/doc)
- The Scrum Guide (Ken Schwaber & Jeff Sutherland, 2020) (https://scrumguides.org/scrum-guide.html)
- Manifiesto Ágil (4 valores y 12 principios) (https://agilemanifesto.org/iso/es/manifesto.html)
- ISTQB · Glosario estándar de pruebas de software (https://glossary.istqb.org/)
- GitHub Docs · GitHub Actions y Pull Requests (https://docs.github.com/es/actions)

### 1. Control de versiones: centralizado vs. distribuido y arquitectura interna de Git
Un sistema de control de versiones (VCS) registra el historial de cambios de un proyecto, permite revertir errores, trabajar en paralelo mediante ramas y auditar quién modificó cada línea. Existen dos modelos: centralizado (CVCS: Apache Subversion/SVN, antiguo TFS/TFVC, con un servidor único) y distribuido (DVCS: Git, Mercurial, donde cada desarrollador tiene una copia completa del historial y puede hacer commits sin conexión).

El modelo de datos de Git usa 4 tipos de datos, que se guardan en el directorio oculto .git: Objects (de 4 clases: blobs, trees, commits y tags, identificados por un hash SHA-1 o SHA-256), References (punteros a commits: ramas en refs/heads, etiquetas en refs/tags y HEAD), Index (área de preparación o staging area) y Reflogs (registro local de movimientos de HEAD y ramas).

| Estado / Concepto Git | Descripción exacta | Comando asociado |
| --- | --- | --- |
| Working Directory (Modified) | Archivos editados en disco todavía no preparados | git status / git diff |
| Staging Area (Staged / Index) | Cambios marcados para incluirse en la próxima instantánea (commit) | git add <fichero> |
| Repositorio local (Committed) | Instantánea (snapshot) guardada de forma segura en la base de datos local .git | git commit -m "..." |
| Repositorio bare | Repositorio sin directorio de trabajo (solo contenido .git); sirve como remoto compartido para hacer push/pull | git init --bare |

- Dónde está la versión de un proyecto: pom.xml (Maven), package.json (npm), .csproj (.NET) y composer.json (PHP). package-lock.json no la define: fija las versiones exactas de las dependencias. Otros sistemas de control de versiones que salen como distractores: CVS y ClearCase (IBM).

### 2. Comandos esenciales de Git y estrategias de ramificación
Se pregunta qué hace cada orden en una situación de equipo.

| Comando Git | Qué hace exactamente | Diferencia clave |
| --- | --- | --- |
| git clone <url> | Descarga el repositorio remoto completo y crea copia de trabajo local | Para incorporar un nuevo puesto o desarrollador |
| git fetch | Descarga objetos y referencias del remoto SIN tocar tu rama ni directorio de trabajo | Seguro para inspeccionar antes de fusionar |
| git pull | Hace git fetch y después integra la rama remota en la tuya (con merge o con rebase) | Actualiza directamente tu rama actual. Si las dos ramas han avanzado y no hay nada configurado, las versiones actuales se detienen y piden elegir: --no-rebase, --rebase o --ff-only |
| git merge / git rebase | merge une ramas preservando historial (commit de fusión); rebase reescribe commits sobre otra base (historial lineal) | Nunca hacer rebase de ramas públicas ya compartidas |
| git cherry-pick <hash> | Aplica un único commit concreto de otra rama sobre la rama actual | Muy preguntado para llevar un parche puntual sin fusionar toda la rama |
| git tag | Lista, crea o elimina etiquetas que marcan un commit (habitualmente versiones v1.0.0). No avanzan con los commits nuevos, a diferencia de una rama | git tag lista todas las etiquetas existentes |
| git stash | Guarda temporalmente cambios sin commitear para limpiar el árbol de trabajo. No incluye los ficheros sin seguimiento, salvo con -u | git stash pop los recupera |
| git revert vs. git reset | revert crea un nuevo commit inverso (seguro en remoto); reset mueve el puntero hacia atrás | revert no reescribe historial compartido |
| git log | Muestra la lista de commits anteriores | git status enseña el estado actual, no el historial |

- Flujos de ramas: Git Flow (main, develop, feature/*, release/*, hotfix/* — útil para versiones planificadas), GitHub Flow (main siempre desplegable + ramas cortas + Pull Request) y Trunk-Based Development (integración continua diaria sobre main con feature flags).
- En Subversion (preguntado en 2018): trunk es la línea principal, branches las ramas y tags las etiquetas. Un evolutivo se aísla en una rama paralela al trunk, que después se mezcla.
- Etiqueta ligera (git tag v1): solo un nombre para un commit. Etiqueta anotada (git tag -a v1): crea un objeto propio con autor, fecha y mensaje; es la indicada para publicar versiones.
- Git 3.0 (sin fecha de salida) usará SHA-256 y la rama main por defecto en los repositorios nuevos. Hoy el valor por defecto sigue siendo SHA-1.

### 3. Generación de código, formateo, análisis estático y documentación
| Categoría | Herramientas estándar | Función principal |
| --- | --- | --- |
| Construcción y dependencias | Maven (pom.xml), Gradle, npm/pnpm (package.json), NuGet (.csproj) | Resolución de dependencias, compilación, empaquetado y versionado |
| Formateadores y Linters | Prettier (formateo JS/TS/CSS/HTML), ESLint, Checkstyle, PMD, SpotBugs | Homogeneizan el estilo de código y detectan malos patrones antes de compilar |
| Análisis estático y calidad | SonarQube (en servidor o en la nube: SonarQube Cloud, antes SonarCloud) | Mide bugs, vulnerabilidades, code smells, duplicación y cobertura de pruebas (Quality Gates) |
| Documentación automática | Javadoc (Java), Doxygen (C/C++), JSDoc/TypeDoc, OpenAPI/Swagger (APIs REST) | Genera documentación técnica actualizada directamente desde comentarios o contratos del código |
| Generación de código (scaffolding) | OpenAPI Generator, Angular CLI, Yeoman, Spring Initializr, protoc (gRPC) | Genera clientes/servidores, DTOs y esqueletos de proyecto desde especificaciones |

### 4. Metodologías clásicas y Métrica v3 (Administración General del Estado)
Las metodologías predictivas o clásicas planifican fases secuenciales con entregables formales: Cascada (Waterfall, fases rígidas sin retorno ágil), Modelo en V (cada fase de desarrollo tiene su fase simétrica de pruebas), Espiral de Boehm (iterativo guiado por análisis de riesgos) y RUP (Rational Unified Process: Inicio, Elaboración, Construcción y Transición).

Métrica Versión 3 es la metodología oficial de planificación, desarrollo y mantenimiento de sistemas de información de la AGE. Organiza el trabajo en 3 procesos principales y 4 interfaces transversales.

| Proceso / Interfaz Métrica v3 | Siglas | Objetivo principal |
| --- | --- | --- |
| Planificación de Sistemas de Información | PSI | Marco estratégico alineado con los objetivos de la organización |
| Estudio de Viabilidad del Sistema | EVS | Analiza alternativas y viabilidad técnica, económica y operativa |
| Análisis del Sistema de Información | ASI | Especificación detallada de requisitos (casos de uso, DFD, modelo E/R extendido) |
| Diseño del Sistema de Información | DSI | Arquitectura del sistema, diseño físico de BD y especificaciones de construcción |
| Construcción del Sistema de Información | CSI | Codificación, pruebas unitarias, integración, sistema y elaboración de manuales de usuario (Equipo de Proyecto) |
| Implantación y Aceptación del Sistema | IAS | Paso a producción, pruebas de implantación/aceptación y formación |
| Mantenimiento de Sistemas de Información | MSI | Correctivo, evolutivo, adaptativo y perfectivo (Métrica v3 solo incluye correctivo y evolutivo en MSI) |
| 4 Interfaces transversales | GP · SEG · AC · GC | Gestión de Proyectos, Seguridad, Aseguramiento de la Calidad y Gestión de la Configuración |

- Perfiles de participantes en Métrica v3 (5): Directivo (incluye a los usuarios expertos y a los directores de usuarios), Jefe de Proyecto (y los responsables de implantación, mantenimiento, operación, sistemas, seguridad y calidad), Consultor, Analista (incluye al Equipo de Proyecto, al de Formación y a los administradores de bases de datos) y Programador. En la elaboración de los manuales de usuario (CSI 6.1) el único participante es el Equipo de Proyecto (preguntado en 2023).
- Diagramas de Flujo de Datos (DFD) en Métrica v3: PROCESO, transforma datos; PROCESO DE CONTROL, coordina y sincroniza a otros procesos; ALMACÉN, información en REPOSO; ENTIDAD EXTERNA, da o recibe información desde fuera del sistema; FLUJO DE DATOS, información en movimiento, que nunca une dos almacenes entre sí; FLUJO DE CONTROL, une un proceso de control con otro proceso. Entre proceso y almacén, el flujo puede ser de consulta, de actualización o de diálogo.
- Actividades de IAS que se confunden: IAS 5, pruebas de implantación; IAS 6, pruebas de aceptación; IAS 8, acuerdo de nivel de servicio; IAS 10, paso a producción. Las pruebas unitarias, de integración y del sistema son de CSI.

### 5. Metodologías ágiles: Manifiesto Ágil, Scrum, Kanban y XP
El Manifiesto Ágil (2001) prioriza: 1) Individuos e interacciones sobre procesos y herramientas; 2) Software funcionando sobre documentación extensiva; 3) Colaboración con el cliente sobre negociación contractual; 4) Respuesta ante el cambio sobre seguir un plan.

Entre sus 12 principios destacan: dar la bienvenida a requisitos cambiantes incluso en etapas tardías, entregas frecuentes de software funcionando, simplicidad («el arte de maximizar la cantidad de trabajo NO realizado es esencial» — trampa clásica: NO es maximizar el trabajo realizado) y reflexión periódica del equipo.

| Elemento Scrum (Guía 2020) | Componentes exactos | Responsabilidad clave |
| --- | --- | --- |
| 3 Roles (Accountabilities) | Product Owner · Scrum Master · Developers | PO maximiza el valor y gestiona el Product Backlog; SM asegura la práctica de Scrum y elimina impedimentos; Developers crean el Incremento |
| 5 Eventos | Sprint (máx. 1 mes) · Sprint Planning · Daily Scrum (15 min) · Sprint Review · Sprint Retrospective | Review inspecciona el producto con stakeholders; Retrospective inspecciona el PROCESO/equipo para mejorar en el siguiente Sprint |
| 3 Artefactos y compromisos | Product Backlog (Product Goal) · Sprint Backlog (Sprint Goal) · Incremento (Definition of Done) | Sin cumplir la Definition of Done (DoD) no existe Incremento válido |

- Kanban: método ágil de flujo continuo (sin sprints obligatorios) basado en visualizar el flujo en un tablero, limitar el trabajo en curso (WIP — Work In Progress) y medir Lead Time y Cycle Time.
- XP (Extreme Programming): prácticas de ingeniería ágil como programación en parejas (Pair Programming), TDD (Test-Driven Development: rojo → verde → refactor), integración continua y refactorización constante.
- Matriz RACI (asignación de responsabilidades): Responsible (quien ejecuta la tarea), Accountable (único responsable final/aprobador), Consulted (experto consultado bidireccionalmente) e Informed (informado unidireccionalmente).
- Duraciones máximas en un Sprint de un mes: Sprint Planning, 8 horas; Sprint Review, 4; Sprint Retrospective, 3; Daily Scrum, siempre 15 minutos. Solo el Product Owner puede cancelar un Sprint. Equipo: normalmente 10 personas o menos.
- Pilares de Scrum: transparencia, inspección y adaptación. Valores: compromiso, foco, franqueza, respeto y coraje.
- Otros principios del Manifiesto que se preguntan: el software funcionando es la medida PRINCIPAL de progreso (no la documentación); negocio y desarrolladores trabajan juntos a diario (no en una reunión semanal), y las mejores arquitecturas surgen de equipos AUTOORGANIZADOS (no jerarquizados).

### 6. Pruebas de software: niveles, técnicas y herramientas
Las pruebas verifican que el software cumple sus requisitos y previenen defectos en producción. Se clasifican por nivel (alcance) y por técnica (caja blanca vs. caja negra).

| Tipo de prueba | Objetivo exacto | Herramientas típicas |
| --- | --- | --- |
| Unitarias | Verifican de forma aislada una función, método o clase usando mocks/stubs | JUnit (Java, @Test), NUnit (.NET, [TestFixture]/[Test]), Vitest, Jasmine o Jest (Angular: ficheros *.spec.ts; los proyectos nuevos traen Vitest y Karma sigue admitido), pytest |
| De integración | Verifican el correcto ensamblado e interacción entre distintos componentes/módulos o con la BD | Testcontainers, Spring Boot Test, Postman/RestAssured |
| De sistema / E2E | Prueban la aplicación completa de extremo a extremo en un entorno equivalente a producción | Playwright, Cypress, Selenium |
| De regresión | Comprueban que nuevos cambios o correcciones NO han introducido fallos en funcionalidades existentes (MUY automatizables en CI) | Suites automatizadas en pipelines CI/CD |
| De rendimiento, carga y estrés | Evalúan tiempos de respuesta, concurrencia y punto de ruptura bajo carga (Métrica v3) | Apache JMeter (software libre), k6, Gatling, Locust |
| De aceptación (UAT) | Validación final por parte del cliente/usuario para autorizar el paso a producción | Cucumber (BDD / Gherkin) |

- Caja blanca (estructural): conoce el código fuente interno; mide cobertura de sentencias, ramas/decisiones, caminos y complejidad ciclomática de McCabe.
- Caja negra (funcional): ignora el código interno y prueba entradas/salidas mediante particiones de equivalencia, análisis de valores límite y tablas de decisión.
- Ojo con distractores de examen: Apache JMeter es una herramienta de pruebas de rendimiento/carga (NO de control de versiones); OneTrust es una plataforma de privacidad/cumplimiento (NO de pruebas de software).
- Pruebas de IMPLANTACIÓN en Métrica v3 (preguntado en 2018): comprueban que hardware y software funcionan integrados en el entorno de operación y permiten al usuario aceptar el sistema desde el punto de vista de la operación. Las hacen los técnicos de sistemas y de operación. Las de ACEPTACIÓN validan que cumple lo que espera el usuario, y las ejecuta y aprueba el usuario.
- Pruebas del SISTEMA en Métrica v3 (10 tipos): funcionales, de comunicaciones, de rendimiento (tiempos de respuesta), de volumen (muchos datos), de sobrecarga (en el límite de los recursos), de disponibilidad de datos (recuperación ante fallos), de facilidad de uso, de operación, de entorno y de seguridad.
- Productos de pruebas preguntados: Avocado (marco de pruebas de código abierto), TestLink (gestión de casos de prueba), Cucumber (BDD), Mockito (dobles de prueba en Java), Selenium WebDriver (automatiza el navegador) y JMeter (carga y estrés).
- JUnit y excepciones (supuesto de 2025): assertThrows(IllegalArgumentException.class, () -> servicio.obtenerMatriculas(-1)). La llamada va dentro de una lambda; assertEquals no sirve para esto.
- Preparar y limpiar las pruebas. JUnit 5: @BeforeEach y @AfterEach se ejecutan antes y después de CADA prueba; @BeforeAll y @AfterAll, una sola vez para toda la clase, en métodos static. En JUnit 4 se llamaban @Before, @After, @BeforeClass y @AfterClass. NUnit: [SetUp] y [TearDown] para cada prueba; [OneTimeSetUp] y [OneTimeTearDown], una vez.
- La misma prueba con varios datos: @ParameterizedTest en JUnit 5 y [TestCase(…)] en NUnit.

### 7. Integración continua (CI), entrega continua (CD) y DevSecOps
CI/CD automatiza el ciclo desde el commit del desarrollador hasta el despliegue seguro en producción, reduciendo el riesgo de integraciones tardías y errores manuales.

| Práctica | Qué automatiza | Diferencia clave |
| --- | --- | --- |
| Integración Continua (CI) | En cada commit/PR: compila, pasa linters, ejecuta pruebas unitarias/integración y análisis estático (SonarQube) | Detecta fallos de integración en minutos |
| Entrega Continua (Continuous Delivery) | Empaqueta y despliega automáticamente en preproducción; el paso a producción requiere aprobación manual | El código está siempre listo para desplegar |
| Despliegue Continuo (Continuous Deployment) | Si el pipeline pasa todas las pruebas, despliega automáticamente en producción sin intervención humana | Máxima velocidad de entrega |

- Herramientas CI/CD: GitHub Actions (ficheros YAML en .github/workflows/*.yml o *.yaml), GitLab CI (.gitlab-ci.yml), Jenkins (Jenkinsfile) y Azure Pipelines.
- DevSecOps (Shift-Left Security): integra análisis de seguridad dentro del propio pipeline CI: SAST (análisis estático de código), SCA (revisión de dependencias vulnerables / SBOM, ej. OWASP Dependency-Check), escaneo de secretos y DAST (análisis dinámico de la app en ejecución).

### 8. Plataformas colaborativas y gestión de incidencias
El desarrollo moderno centraliza código, revisiones, incidencias, wikis y automatización en plataformas colaborativas.

- Forjas de código y colaboración: GitHub, GitLab, Bitbucket y Azure DevOps (evolución de Microsoft Team Foundation Server / TFS).
- Pull Request (GitHub/Bitbucket) o Merge Request (GitLab): mecanismo colaborativo que propone fusionar una rama en otra, habilitando revisión de código por pares (code review), ejecución automática de checks CI y aprobación antes del merge.
- Gestión de proyectos e incidencias (ticketing): Jira, Redmine, GitHub Issues, GitLab Issues, Trello. Documentación colaborativa: Confluence, MediaWiki, Markdown en el propio repositorio.
- En la Administración General del Estado: el CTT (Centro de Transferencia de Tecnología, administracionelectronica.gob.es) y repositorios públicos de software libre facilitan la reutilización de soluciones entre administraciones (ENI).
- Ficheros habituales de un repositorio en GitHub: README.md (para qué sirve el proyecto y cómo arrancarlo; preguntado en 2024), CODEOWNERS (quién revisa cada parte: se le pide la revisión automáticamente), LICENSE (condiciones de uso) y CITATION.cff (cómo citarlo).

### 9. Buenas prácticas de documentación de APIs, versionado semántico y entornos
Para mantener software a largo plazo en equipos de la AGE se combinan estándares de versionado y segregación de entornos:

- Versionado Semántico (SemVer, MAYOR.MENOR.PARCHE, ej. 2.4.1): MAYOR indica cambios incompatibles hacia atrás, MENOR añade funcionalidad compatible hacia atrás, PARCHE corrige errores compatibles.
- Segregación de entornos (exigida también por el ENS): Desarrollo (DEV) → Integración / Pruebas (QA / PRE) → Producción (PRO), sin datos de producción en desarrollo ni herramientas de desarrollo en producción (mp.sw.1, categorías media y alta). Las pruebas previas se hacen preferiblemente sin datos reales; si hacen falta, con el nivel de seguridad que les corresponda.
- Conventional Commits (feat:, fix:, docs:, refactor:, test:): convención que permite generar automáticamente CHANGELOGs y calcular la siguiente versión SemVer.

### 10. Técnicas de diseño de pruebas, TDD y BDD
| Técnica | Tipo | Idea clave |
| --- | --- | --- |
| Partición en clases de equivalencia | Caja negra | Dividir las entradas en grupos que el sistema trata igual y probar un valor de cada clase (válidas e inválidas) |
| Análisis de valores límite | Caja negra | Probar justo en los bordes de cada clase (mínimo, mínimo-1, máximo, máximo+1): es donde más fallos aparecen |
| Tablas de decisión y transición de estados | Caja negra | Combinar condiciones y acciones; probar los cambios de estado permitidos y prohibidos |
| Cobertura de sentencias, decisiones (ramas) y condiciones | Caja blanca | Medir qué parte del código ejecutan las pruebas; la cobertura de decisiones exige probar cada rama verdadera y falsa |
| Complejidad ciclomática (McCabe) | Caja blanca | V(G) = aristas − nodos + 2 (o número de decisiones + 1): número de caminos independientes y mínimo de casos para cubrirlos |
| Pruebas exploratorias | Basadas en la experiencia | Aprender, diseñar y ejecutar a la vez, sin guion detallado |

- Caja negra: se prueba la funcionalidad sin conocer el código (a partir de requisitos). Caja blanca: se diseña a partir de la estructura interna del código. Caja gris: combinación.
- TDD (desarrollo guiado por pruebas): ciclo rojo-verde-refactorizar: primero se escribe una prueba que falla, después el código mínimo que la supera y finalmente se mejora el diseño. BDD (guiado por comportamiento): escenarios en lenguaje natural con Gherkin (Dado-Cuando-Entonces / Given-When-Then), ejecutados con Cucumber.
- Pirámide de pruebas (Mike Cohn): muchas pruebas unitarias en la base, menos de integración y pocas de extremo a extremo en la cima, porque estas son lentas y frágiles.
- Verificación («¿construimos el producto correctamente?», frente a la especificación) y validación («¿construimos el producto correcto?», frente a lo que necesita el usuario).
- Dobles de prueba: dummy, stub (respuestas preparadas), spy, mock (verifica interacciones) y fake (implementación simplificada, como una base de datos en memoria).

### 11. Estimación, métricas y seguimiento de proyectos
- Puntos de función (Albrecht, IFPUG): miden el tamaño funcional desde el punto de vista del usuario contando entradas, salidas, consultas, ficheros lógicos internos y ficheros de interfaz externos, ajustados por complejidad. Son independientes del lenguaje.
- COCOMO (Boehm): estima el esfuerzo en función del tamaño en miles de líneas de código; COCOMO II tiene tres modelos: composición de aplicaciones (prototipos), diseño inicial y postarquitectura (el más detallado). El tamaño se mide en miles de líneas de código o en puntos de función.
- En ágil: puntos de historia (estimación relativa, a menudo con la serie de Fibonacci y Planning Poker), velocidad (puntos completados por sprint), gráfico de trabajo pendiente (burndown) y de trabajo completado (burnup).
- Kanban: tablero visual, límites de trabajo en curso (WIP), sistema de arrastre (pull); métricas de tiempo de entrega (lead time) y de ciclo (cycle time).
- Gestión de proyectos clásica: diagramas de Gantt, PERT y método del camino crítico (CPM: la secuencia de tareas sin holgura que fija la duración mínima del proyecto). Técnicas de gestión de proyectos de Métrica v3: para estimar, puntos función (Albrecht y MARK II) y Staffing Size (orientación a objetos); para planificar, PERT, Gantt, estructura de descomposición de trabajo (WBS) y diagrama de extrapolación.

### 12. Git resuelto en situaciones reales
Secuencias ejecutadas con Git. Hay un fichero "y" añadido en el último commit.

| Orden | Qué pasa | Cuándo se usa |
| --- | --- | --- |
| git reset --soft HEAD~1 | Quita el commit; los cambios quedan PREPARADOS (A y) | Rehacer el último commit |
| git reset --mixed HEAD~1 (por defecto) | Quita el commit; los cambios quedan en disco sin preparar (?? y) | Volver a elegir qué se añade |
| git reset --hard HEAD~1 | Quita el commit y BORRA los cambios del disco | Descartar del todo |
| git revert HEAD | Crea un commit nuevo que deshace el anterior; el historial se conserva | Rama compartida ya subida |
| git restore --staged f | Saca f del área de preparación sin perder el cambio | Se añadió por error |
| git fetch | El fichero local NO cambia; git status dice behind 1 | Ver qué hay antes de mezclar |
| git merge de ramas divergentes | Commit de fusión con DOS padres | Conservar las dos historias |
| git merge --ff-only | Solo mueve el puntero: sin commit de fusión | La rama destino no ha avanzado |
| git rebase main | Reaplica los commits sobre main: cambian sus hash y no hay fusión | Historial lineal en una rama propia |
| git cherry-pick rama | Trae solo el último commit de esa rama | Un parche concreto |

- .gitignore con *.log: los .log nuevos no aparecen en git status. git add -f los fuerza, y un fichero que YA se seguía se sigue siguiendo hasta git rm --cached.
- git tag v1 cuando v1 existe da error. Para compartir etiquetas: git push origin v1 o git push --tags; un push normal no las sube.
- Un repositorio bare contiene directamente HEAD, config, objects, refs y hooks: no hay ficheros de trabajo ni carpeta .git.
- Parche urgente en producción con Git Flow: rama hotfix desde main, se fusiona en main (con etiqueta) y TAMBIÉN en develop.

### 13. Ejercicios de pruebas y de planificación
- Valores límite: un campo admite edades de 18 a 65. Clases: menor de 18 (no válida), 18 a 65 (válida) y mayor de 65 (no válida). Valores: 17, 18, 65 y 66 (con tres valores por límite, también 19 y 64).
- Cobertura: if (a > 0) { x = 1; } → con a = 5 se cubre el 100 % de las SENTENCIAS, pero solo el 50 % de las DECISIONES: falta a = 0. Cobertura de decisiones implica cobertura de sentencias, no al revés.
- Complejidad ciclomática: un método con un if, un while y un for tiene 3 decisiones → V(G) = 4. Con un grafo de 9 aristas y 7 nodos: 9 − 7 + 2 = 4.
- Camino crítico: A (3 días), B (5, tras A), C (2, tras A), D (4, tras B y C), E (6, tras C), F (2, tras D y E). Caminos: A-B-D-F = 14, A-C-D-F = 11 y A-C-E-F = 13. El crítico es A-B-D-F: 14 días. C y E tienen 1 día de holgura.
- PERT: optimista 4, más probable 7 y pesimista 16 → (4 + 4 × 7 + 16) / 6 = 8 días. Desviación típica: (16 − 4) / 6 = 2.
- Velocidad: quedan 120 puntos y el equipo completa 24 por sprint de dos semanas → 5 sprints, 10 semanas.
- SemVer: desde 2.4.1, corregir un error → 2.4.2; añadir una función compatible → 2.5.0; eliminar un método público → 3.0.0.
- Workflow mínimo: on: [push] · jobs: test: runs-on: ubuntu-latest · steps: - uses: actions/checkout@v7 - run: mvn test. Sin checkout, la máquina no tiene el código.

### 14. Git avanzado, calidad del software y formas de desplegar
Las órdenes de Git están ejecutadas.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Fusionar una rama cuando la de destino no ha avanzado | git merge rama | Git hace un avance rápido (fast-forward): mueve el puntero, sin commit de fusión. Con --no-ff se fuerza ese commit |
| Llevar todos los cambios de una rama en UN solo commit | git merge --squash rama; git commit | Deja los cambios preparados: el commit lo haces tú. No queda registrado como fusión |
| Encontrar qué commit introdujo un fallo | git bisect start MALO BUENO; git bisect run prueba.sh | Búsqueda binaria en el historial. Se termina con git bisect reset |
| Saber quién cambió cada línea | git blame fichero | Muestra commit, autor y fecha de cada línea |
| Recuperar un commit que parece perdido | git reflog; git reset --hard HEAD@{1} | El reflog es local y guarda por dónde ha pasado HEAD |
| Incluir otro repositorio dentro del tuyo | git submodule add URL; git clone --recurse-submodules | Guarda un commit concreto del otro repositorio, no su última versión |

- Prueba ALFA: la hacen usuarios o personal interno en las instalaciones de quien desarrolla. Prueba BETA: la hacen usuarios reales en su propio entorno, antes de la versión final. Prueba de humo: comprobación rápida de que lo básico arranca, antes de seguir probando.
- Calidad del producto, ISO/IEC 25010:2023, nueve características: adecuación funcional, eficiencia de desempeño, compatibilidad, capacidad de interacción (antes, usabilidad), fiabilidad, seguridad (security), mantenibilidad, flexibilidad (antes, portabilidad) y protección (safety, nueva). La edición de 2011 tenía ocho.
- CMMI, madurez de la organización: 0 incompleto (en las versiones actuales), 1 inicial, 2 gestionado, 3 definido, 4 gestionado cuantitativamente y 5 en optimización.
- Deuda técnica: coste futuro de haber elegido una solución rápida en vez de una buena. Se reduce refactorizando: mejorar el código por dentro sin cambiar lo que hace.
- Formas de desplegar. Azul-verde (blue-green): dos entornos iguales; se cambia el tráfico de golpe y se puede volver atrás al momento. Canario (canary): la versión nueva llega primero a unos pocos usuarios. Gradual (rolling): se sustituyen los servidores por turnos. Interruptores de funcionalidad (feature flags): el código está desplegado, pero apagado.
- Repositorio de artefactos (Nexus, Artifactory, GitHub Packages): guarda los binarios y paquetes que genera la compilación. El código fuente va en Git.
- Agilidad a gran escala: SAFe, LeSS y Scrum of Scrums coordinan varios equipos.

### 15. Cómo lo pregunta el tribunal del INAP
- Git práctico: estado Staged, qué hace git commit, git clone, git fetch (descarga sin mezclar), git tag (listar etiquetas), git cherry-pick (traer un commit concreto), estructura interna (Objects, References, Index, Reflogs) y repositorio bare.
- CI/CD y plataformas: ruta exacta de workflows de GitHub Actions (.github/workflows/*.yml o *.yaml), qué es una Pull Request, qué es Prettier (formateador), pom.xml (versión en Maven) y TFS/Azure DevOps (Microsoft).
- Metodologías: 3 roles de Scrum, Sprint Retrospective (mejorar cómo trabaja el equipo), principio del Manifiesto Ágil (simplicidad = maximizar trabajo NO realizado; aceptar cambios tardíos), matriz RACI, procesos/pruebas de Métrica v3 (integración, rendimiento, Equipo de Proyecto en manuales).
- Pruebas: regresión (SÍ se pueden automatizar), JMeter (pruebas de carga/rendimiento, NO control de versiones), OneTrust (NO es herramienta de pruebas), @Test en JUnit, [TestFixture]/[Test] en NUnit y ficheros *.spec.ts en Angular.

### Trampas típicas del tribunal INAP
- Las pruebas de regresión SÍ se pueden (y deben) automatizar; decir que «no es posible automatizarlas» es la respuesta FALSA clásica de examen.
- Principio de simplicidad del Manifiesto Ágil: «el arte de maximizar la cantidad de trabajo NO realizado es esencial» (trampa del INAP: quitar el «NO» para convertirlo en «maximizar el trabajo realizado»).
- Apache JMeter es una herramienta libre para pruebas de RENDIMIENTO y CARGA, NO un sistema de control de versiones.
- OneTrust es una plataforma de gestión de privacidad/cumplimiento, NO una herramienta de pruebas de software.
- git fetch descarga objetos y referencias del remoto SIN fusionar ni modificar tu directorio de trabajo; el que fusiona además es git pull.
- git cherry-pick aplica un único commit concreto de otra rama sobre la rama actual (no fusiona la rama entera).
- Un repositorio bare de Git carece de directorio de trabajo y se usa como repositorio remoto central compartido.
- Los 4 tipos de datos del modelo de Git (supuesto de 2025) son Objects, References, Index y Reflogs. «Commits, trees, blobs y tags» es la opción trampa: son las 4 clases de OBJETOS.
- Los workflows de GitHub Actions van en .github/workflows/ con extensión .yml o .yaml (NO .json ni en la raíz).
- En Scrum, las mejoras sobre CÓMO trabaja el equipo y el proceso se tratan en la Sprint Retrospective (en la Sprint Review se inspecciona el producto/incremento).
- En Scrum los 3 roles son Product Owner, Scrum Master y Developers (NO existe el rol «Project Manager»).
- En Métrica v3, el proceso de Mantenimiento (MSI) solo contempla mantenimiento correctivo y evolutivo (no incluye el adaptativo/perfectivo como tipos separados de MSI).
- En Métrica v3, las pruebas que verifican el ensamblado e interacción entre componentes son las pruebas de INTEGRACIÓN (no las unitarias).
- Prettier es un formateador de código (estilo/indentación), no un compilador ni un servidor.
- En Angular, los ficheros de pruebas unitarias siguen la convención *.spec.ts.
- En una matriz RACI, solo debe existir UN único Accountable (A) por tarea, aunque pueda haber varios Responsible (R).
- En la pirámide de pruebas, las más numerosas son las UNITARIAS; las de extremo a extremo, las menos.
- TDD empieza escribiendo la PRUEBA (que falla), no el código.
- Complejidad ciclomática = decisiones + 1: es el número mínimo de casos para cubrir los caminos independientes.
- Verificación compara con la especificación; validación, con las necesidades del usuario.
- El camino crítico es el de holgura cero y determina la duración mínima del proyecto.
- git reset por defecto es --mixed: conserva los cambios en disco. El que los borra es --hard.
- git stash no guarda los ficheros sin seguimiento, salvo con -u.
- El 100 % de sentencias no garantiza el 100 % de decisiones; al revés, sí.
- git push no sube las etiquetas por defecto.
- En un DFD, el ALMACÉN guarda información en reposo; el FLUJO la mueve. Un flujo de datos no une dos almacenes.
- Pruebas de IMPLANTACIÓN: hardware y software en el entorno de operación. INTEGRACIÓN: componentes entre sí. ACEPTACIÓN: el usuario.
- Rendimiento mide tiempos de respuesta; volumen, muchos datos; sobrecarga, el límite de los recursos.
- git merge --squash no crea el commit: hay que hacerlo después.
- Alfa, en casa del desarrollador; beta, en la del usuario.

### Flashcards de memorización rápida
- **P:** ¿Qué significa el estado «Staged» en Git y qué comando lo pasa al repositorio local? **R:** Staged (Index) indica que los cambios están marcados para incluirse en la próxima instantánea; git commit guarda esa instantánea en el repositorio local.
- **P:** ¿Qué es un repositorio «bare» en Git? **R:** Un repositorio sin directorio de trabajo (solo almacena la estructura .git), usado como repositorio remoto central compartido.
- **P:** Diferencia entre git fetch, git pull y git cherry-pick **R:** fetch descarga sin mezclar; pull hace fetch + merge; cherry-pick aplica un único commit concreto de otra rama a la rama actual.
- **P:** ¿Dónde se guardan los workflows de GitHub Actions y con qué extensión? **R:** En el directorio .github/workflows/ con extensión .yml o .yaml.
- **P:** ¿Qué significan las siglas RACI? **R:** Responsible (ejecuta), Accountable (responsable final/aprobador), Consulted (consultado) e Informed (informado).
- **P:** ¿Cuáles son los 3 roles y los 5 eventos de la Guía de Scrum? **R:** Roles: Product Owner, Scrum Master y Developers. Eventos: Sprint, Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective.
- **P:** Diferencia entre Sprint Review y Sprint Retrospective en Scrum **R:** Sprint Review inspecciona el Incremento/producto con interesados; Sprint Retrospective inspecciona el proceso y cómo mejorar la forma de trabajar del equipo.
- **P:** ¿Qué son las pruebas de integración y las pruebas de regresión? **R:** Integración: verifican que distintos componentes interactúan y ensamblan correctamente. Regresión: comprueban que nuevos cambios no rompen funcionalidades previas (muy automatizables).
- **P:** ¿Para qué sirve Apache JMeter? **R:** Herramienta de software libre para pruebas de rendimiento, carga y estrés (NO es control de versiones).
- **P:** ¿Qué 4 tipos de datos componen el modelo de datos de Git? **R:** Objects, References, Index y Reflogs.
- **P:** ¿Qué 4 interfaces transversales define Métrica v3? **R:** Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (AC) y Gestión de la Configuración (GC).
- **P:** Diferencia entre Entrega Continua y Despliegue Continuo (CD) **R:** Entrega Continua deja el software listo y validado pero el pase a producción es manual; Despliegue Continuo publica automáticamente en producción si pasan las pruebas.
- **P:** ¿Qué anotaciones usan JUnit (Java) y NUnit (.NET) para pruebas unitarias, y qué extensión usa Angular? **R:** JUnit: @Test · NUnit: [TestFixture] y [Test] · Angular: *.spec.ts.
- **P:** ¿Qué comando Git lista todas las etiquetas de un proyecto y qué es una Pull Request? **R:** git tag lista las etiquetas. Una Pull Request es una propuesta en una plataforma colaborativa para revisar y fusionar cambios de una rama en otra.
- **P:** ¿Qué significa el principio de simplicidad del Manifiesto Ágil? **R:** «La simplicidad, o el arte de maximizar la cantidad de trabajo NO realizado, es esencial».
- **P:** reset --soft, --mixed y --hard **R:** soft: cambios preparados. mixed (por defecto): en disco, sin preparar. hard: se pierden.
- **P:** Estimación PERT **R:** (optimista + 4 × probable + pesimista) / 6.
- **P:** Valores límite de un campo de 18 a 65 **R:** 17, 18, 65 y 66.
- **P:** ¿Qué ramas recibe un hotfix en Git Flow? **R:** main y develop.
- **P:** Complejidad ciclomática **R:** Aristas − nodos + 2, o decisiones + 1.
- **P:** Duración máxima de los eventos de Scrum en un Sprint de un mes **R:** Planning 8 h, Review 4 h, Retrospective 3 h y Daily 15 min.
- **P:** Clases de objetos de Git **R:** Blob (contenido de un fichero), tree (directorio), commit y tag (etiqueta anotada).
- **P:** Pruebas de implantación en Métrica v3 **R:** Comprueban hardware y software integrados en el entorno de operación (IAS 5).
- **P:** Fichero con el propósito del proyecto y cómo arrancarlo **R:** README.md. CODEOWNERS indica quién revisa cada parte.
- **P:** Elementos de un DFD en Métrica v3 **R:** Entidad externa, proceso, proceso de control, almacén de datos, flujo de datos y flujo de control.
- **P:** JUnit 5: ¿@BeforeEach o @BeforeAll? **R:** @BeforeEach se ejecuta antes de cada prueba; @BeforeAll, una sola vez antes de todas y en un método static. En NUnit: [SetUp] y [OneTimeSetUp].
- **P:** ¿Qué hace git bisect? **R:** Busca con búsqueda binaria el commit que introdujo un fallo.
- **P:** ¿Qué diferencia hay entre un despliegue azul-verde y uno canario? **R:** Azul-verde: dos entornos y cambio de todo el tráfico de golpe. Canario: primero un pequeño porcentaje de usuarios.
- **P:** ¿Qué característica añadió ISO/IEC 25010:2023? **R:** La protección (safety). Además, usabilidad pasó a «capacidad de interacción» y portabilidad a «flexibilidad». Son nueve.

### Preguntas oficiales reales INAP 2019-2025 (25 preguntas)
1. **[2025]** ¿Cuál de los siguientes NO es un producto orientado a las pruebas de software?
   - **Respuesta correcta:** OneTrust.
   - **Clave:** Avocado, Cucumber y TestLink son herramientas de pruebas. OneTrust es una plataforma de gestión de la privacidad y del cumplimiento normativo.
2. **[2025]** En el contexto de una plataforma de desarrollo colaborativo, ¿qué describe mejor una "pull request"?
   - **Respuesta correcta:** Una propuesta para fusionar un conjunto de cambios de una rama en otra.
   - **Clave:** Una pull request (merge request en GitLab) propone fusionar los cambios de una rama en otra y permite revisarlos antes. La opción a) describe git pull y la c), git tag.
3. **[2025]** Señala la respuesta correcta acerca de las pruebas de software:
   - **Respuesta correcta:** Las pruebas de regresión comprueban que los cambios sobre un componente de un sistema de información no introducen un comportamiento no deseado o errores adicionales en otros componentes no modificados.
   - **Clave:** Las pruebas de regresión comprueban que un cambio no introduce errores en lo que ya funcionaba. Las de caja blanca sí miran la estructura interna, las unitarias prueban componentes aislados y las que examinan interfaces entre componentes son las de integración.
4. **[2025]** ¿Qué significan las siglas que dan nombre a una matriz RACI?
   - **Respuesta correcta:** Responsible, Accountable, Consulted, Informed.
   - **Clave:** RACI: Responsible (quien ejecuta), Accountable (quien rinde cuentas y aprueba), Consulted (a quien se consulta) e Informed (a quien se informa).
5. **[2025]** En Git, ¿qué significa el estado 'Staged'?
   - **Respuesta correcta:** Que los cambios han sido marcados para ser incluidos en el próximo 'commit'.
   - **Clave:** «Staged» (preparado) significa que el cambio se ha añadido al índice con git add y entrará en el próximo commit. Modificado pero no preparado es «modified».
6. **[2025]** En Git, ¿qué comando se utiliza para guardar en el repositorio local una instantánea de los cambios previamente preparados?
   - **Respuesta correcta:** git commit
   - **Clave:** git commit guarda en el repositorio local una instantánea de los cambios preparados en el índice. git push los envía al remoto.
7. **[2025]** De acuerdo con la Guía de Scrum, ¿cuál de los siguientes es uno de los roles que compone el Equipo de Scrum?
   - **Respuesta correcta:** Scrum Master.
   - **Clave:** La Guía de Scrum define tres responsabilidades en el Equipo Scrum: Product Owner, Scrum Master y Developers. Los stakeholders son partes interesadas, no miembros del equipo.
8. **[2024]** ¿Cuál de las siguientes opciones se utilizan para el control de versiones?
   - **Respuesta correcta:** GitLab, GitHub y Apache Subversion.
   - **Clave:** GitLab y GitHub son plataformas basadas en Git y Apache Subversion es un sistema de control de versiones centralizado. Selenium y Cucumber son herramientas de pruebas.
9. **[2024]** Según establece Métrica V3, en la construcción de un sistema de información, las pruebas que permiten verificar que los componentes o subsistemas interactúan correctamente a través de sus interfaces, tanto internas como externas, cubren la funcionalidad establecida y se ajustan a los requisitos especificados en las verificaciones correspondientes son:
   - **Respuesta correcta:** Pruebas de integración.
   - **Clave:** En Métrica v3, las pruebas de integración verifican que los componentes o subsistemas interactúan correctamente a través de sus interfaces, internas y externas.
10. **[2023]** Según METRICA v3, ¿qué tipo de pruebas son las que tienen como objetivo verificar el correcto ensamblaje entre los distintos componentes para comprobar que interactúan correctamente a través de sus interfaces, cubren la funcionalidad establecida y se ajustan a los requisitos no funcionales especificados?
   - **Respuesta correcta:** Pruebas de integración.
   - **Clave:** Esa es la definición de las pruebas de integración en Métrica v3. Las pruebas del sistema verifican el sistema completo y las de regresión, que los cambios no introducen errores nuevos.
11. **[2023]** Según establece METRICA v3, ¿qué participantes están presentes en la tarea de "Elaboración de los Manuales de Usuario"?
   - **Respuesta correcta:** Equipo de Proyecto.
   - **Clave:** Según la plantilla oficial, en la tarea de elaboración de los manuales de usuario de Métrica v3 participa el Equipo de Proyecto.
12. **[2023]** ¿Cuál de las siguientes herramientas NO es un software para el control de versiones?
   - **Respuesta correcta:** JMeter
   - **Clave:** JMeter es una herramienta de pruebas de carga y rendimiento. Subversion, Mercurial y Git son sistemas de control de versiones.
13. **[2019]** Indique la definición correcta en referencia a los diagramas de flujo de datos de Métrica v3:
   - **Respuesta correcta:** Proceso de control: representa procesos que coordinan y sincronizan las actividades de otros procesos del diagrama de flujo de datos.
   - **Clave:** En los DFD de Métrica v3, un proceso de control coordina y sincroniza las actividades de otros procesos. El almacén representa datos en reposo y un flujo de datos no puede ir directamente de un almacén a otro.
14. **[2019]** Según Métrica v3, ¿qué tipo de pruebas consiste en determinar que los tiempos de respuesta están dentro de los intervalos establecidos en las especificaciones del sistema?
   - **Respuesta correcta:** Pruebas de rendimiento.
   - **Clave:** En Métrica v3, las pruebas de rendimiento comprueban que los tiempos de respuesta están dentro de lo que fijan las especificaciones.
15. **[2019]** En el software para control de versiones GIT, hacer un 'commit' es:
   - **Respuesta correcta:** La acción de almacenar una nueva instantánea (snapshot) del estado del proyecto en el historial de GIT.
   - **Clave:** Un commit guarda en el historial del repositorio local una instantánea del estado del proyecto, con un mensaje, un autor y un identificador (hash).
16. **[2019]** Señale cuál de las siguientes herramientas de software libre se utiliza para realizar pruebas de carga y de estrés, permitiendo simular escenarios de concurrencia de usuarios:
   - **Respuesta correcta:** JMeter
   - **Clave:** Apache JMeter es una herramienta libre de pruebas de carga y estrés que simula muchos usuarios concurrentes. Mockito sirve para crear mocks en pruebas unitarias y Cactus era para pruebas de componentes de servidor Java.
17. **[2018]** Las pruebas cuya finalidad es verificar que los distintos componentes del sistema interactúan correctamente a través de sus interfaces se denominan:
   - **Respuesta correcta:** Pruebas de integración.
   - **Clave:** Las pruebas de integración verifican que los componentes interactúan correctamente a través de sus interfaces.
18. **[2018]** Dado un proyecto git, ¿con qué comando puedo listar las etiquetas?
   - **Respuesta correcta:** git tag
   - **Clave:** git tag sin argumentos lista las etiquetas del repositorio.
19. **[2018]** La plataforma de control de versiones de Microsoft es:
   - **Respuesta correcta:** Team Foundation Server
   - **Clave:** Team Foundation Server (hoy Azure DevOps Server) es la plataforma de Microsoft. CVS es libre, ClearCase de IBM y Trello no es control de versiones.
20. **[2018]** Con respecto a las pruebas de regresión, señale la INCORRECTA:
   - **Respuesta correcta:** No es posible automatizar las pruebas de regresión.
   - **Clave:** Las pruebas de regresión se pueden automatizar y conviene hacerlo.
21. **[2025]** ¿Cuál de los siguientes NO es un producto orientado a las pruebas de software?
   - **Respuesta correcta:** OneTrust.
   - **Clave:** Avocado, Cucumber y TestLink son herramientas de pruebas. OneTrust es una plataforma de gestión de la privacidad y del cumplimiento normativo.
22. **[2025]** En el ámbito de los sistemas de control de versiones como Git, ¿qué se entiende por un repositorio?
   - **Respuesta correcta:** Un espacio que contiene el conjunto de archivos de un proyecto y el historial completo de cambios de cada uno de ellos, permitiendo almacenar, versionar y gestionar su evolución a lo largo del tiempo.
   - **Clave:** Un repositorio contiene los ficheros del proyecto y el historial completo de sus cambios (commits, ramas y etiquetas). En Git cada clon local es un repositorio completo.
23. **[2024]** En el contexto de las metodologías de desarrollo de software, ¿cuál de los siguientes es un principio del Manifiesto Ágil?
   - **Respuesta correcta:** Son bienvenidos los requisitos cambiantes, incluso si llegan tarde al desarrollo.
   - **Clave:** El segundo principio del Manifiesto Ágil dice que se aceptan los requisitos cambiantes, incluso en etapas tardías del desarrollo. La medida principal de progreso es el software que funciona y los mejores diseños surgen de equipos autoorganizados.
24. **[2024]** Indique la opción correcta sobre un "repositorio bare" en el sistema de control de versiones Git:
   - **Respuesta correcta:** Un repositorio bare se suele usar para crear un repositorio central de Git remoto.
   - **Clave:** Un repositorio bare (git init --bare) no tiene directorio de trabajo, solo el contenido de .git, y se usa como repositorio central o remoto al que se hace push. La a) describe los hooks.
25. **[2019]** ¿Cuál de los siguientes NO es un principio del Manifiesto Ágil?
   - **Respuesta correcta:** El arte de maximizar la cantidad de trabajo realizado es esencial.
   - **Clave:** El principio dice «la simplicidad, o el arte de maximizar la cantidad de trabajo no realizado, es esencial». La opción b) cambia «no realizado» por «realizado».
