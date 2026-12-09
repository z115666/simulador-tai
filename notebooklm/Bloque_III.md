# TAI 2027 · Bloque III: Desarrollo de Sistemas (Temas 1 a 9)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema III.1: Modelado de datos y normalización
**Frecuencia en exámenes INAP:** Alto (preguntas fijas de E/R, claves y formas normales)

Diseño conceptual (Entidad-Relación), paso al modelo relacional, reglas de integridad y normalización paso a paso (1FN, 2FN, 3FN, BCNF).

### Normativa y referencias oficiales
- Modelo relacional (E. F. Codd) y Modelo E/R (P. Chen) (https://es.wikipedia.org/wiki/Normalizaci%C3%B3n_de_bases_de_datos)

### 1. Modelo E/R y transformación al modelo relacional
El diseño pasa por tres niveles: conceptual (E/R), lógico (relacional) y físico (tablas e índices en el SGBD).

- Cardinalidad 1:N → la clave primaria del lado 1 se propaga como clave ajena (FK) al lado N.
- Cardinalidad N:M → SIEMPRE genera una NUEVA tabla intermedia cuya clave primaria combina las claves primarias de ambas entidades (más los atributos propios de la relación).
- Integridad de entidad: ningún atributo de la clave primaria puede ser NULL.
- Integridad referencial: todo valor de clave ajena debe existir como clave primaria en la tabla referenciada o ser NULL.

### 2. Formas normales (imprescindible para examen)
La normalización elimina redundancias y anomalías de inserción, actualización y borrado.

| Forma normal | Requisito exacto | Qué elimina |
| --- | --- | --- |
| 1FN | Todos los atributos son atómicos (indivisibles) | Grupos repetitivos y atributos multivaluados |
| 2FN | Está en 1FN y todo atributo no clave depende de TODA la clave primaria | Dependencias funcionales PARCIALES (solo aplica con claves compuestas) |
| 3FN | Está en 2FN y ningún atributo no clave depende de otro atributo no clave | Dependencias TRANSITIVAS |
| BCNF (Boyce-Codd) | Todo determinante funcional es una clave candidata | Anomalías entre claves candidatas solapadas |

### Trampas típicas del tribunal INAP
- 2FN elimina dependencias PARCIALES; 3FN elimina dependencias TRANSITIVAS. No las cruces.
- Una relación N:M siempre crea una tabla intermedia.

### Preguntas oficiales reales INAP 2019-2025 (13 preguntas)
1. **[2025]** En una entidad de base de datos con 4 columnas y 7 filas:
   - **Respuesta correcta:** El grado es 4 y la cardinalidad 7.
   - **Clave:** Pregunta oficial #38 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «El grado es 4 y la cardinalidad 7.».
2. **[2025]** Un atributo representado con una elipse discontinua en un diagrama entidad-relación significa que es un atributo:
   - **Respuesta correcta:** Derivado.
   - **Clave:** Pregunta oficial #39 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Derivado.» (repasar Tema III.1 en el Manual).
3. **[2025]** De las siguientes afirmaciones sobre bases de datos relacionales, indique cuál de ellas es INCORRECTA:
   - **Respuesta correcta:** Las bases de datos relacionales utilizan un método simple de clave-valor para almacenar datos.
   - **Clave:** Pregunta oficial #33 (TAI LI 2025 extraordinario). Clave: respuesta oficial verificada «Las bases de datos relacionales utilizan un método simple de clave-valor para almacenar datos.» (repasar Tema III.1 en el Manual).
4. **[2025]** En el diseño conceptual de bases de datos, un atributo es:
   - **Respuesta correcta:** Una propiedad asociada a un conjunto de entidades.
   - **Clave:** Pregunta oficial #35 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Una propiedad asociada a un conjunto de entidades.».
5. **[2025]** Indique cuál de las siguientes definiciones es correcta respecto al modelo Entidad/Relación extendido.
   - **Respuesta correcta:** La agregación consiste en construir un nuevo tipo de entidad como composición de otros y su tipo de relación y así poder manejarlo en un nivel de abstracción mayor.
   - **Clave:** Pregunta oficial #36 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «La agregación consiste en construir un nuevo tipo de entidad como composición de otros y su tipo de relación y».
6. **[2025]** En el contexto de las bases de datos relacionales, ¿cómo se denomina a una columna o grupo de columnas de una tabla que contiene valores que coinciden con la clave primaria de otra tabla?
   - **Respuesta correcta:** Clave foránea.
   - **Clave:** Pregunta oficial #37 (TAI LI 2025 extraordinario). Clave: respuesta oficial verificada «Clave foránea.» (repasar Tema III.1 en el Manual).
7. **[2024]** De acuerdo con Métrica v3, en el Modelo Entidad/Relación Extendido, ¿cuál es el término que representa la participación en la relación de cada una de las entidades afectadas?
   - **Respuesta correcta:** Cardinalidad.
   - **Clave:** Pregunta oficial #31 (TAI LI 2024 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
8. **[2024]** Señale la respuesta correcta sobre la normalización de bases de datos en Métrica v3:
   - **Respuesta correcta:** Una entidad está en 2FN si está en 1FN y todos los atributos que no forman parte de las claves candidatas tienen dependencia funcional completa respecto de éstas.
   - **Clave:** Pregunta oficial #32 (TAI LI 2024 modelo A). Clave: RDL 1/2013 (discapacidad ≥33 %, accesibilidad universal) y Ley 39/2006 (dependencia: grados I, II y III).
9. **[2024]** Señale, de entre las siguientes opciones, el mecanismo en el Modelo Entidad/Relación Extendido que recoge Métrica v3 consistente en relacionar dos tipos de entidades que normalmente son de dominios independientes, pero coyunturalmente se asocian:
   - **Respuesta correcta:** Asociación.
   - **Clave:** Pregunta oficial #33 (TAI LI 2024 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
10. **[2023]** Señale la respuesta correcta relativa al Modelo Entidad/Relación Extendido según establece METRICA v3:
   - **Respuesta correcta:** La entidad es aquel objeto, real o abstracto, acerca del cual se desea almacenar información en la base de datos.
   - **Clave:** Pregunta oficial #36 (TAI LI 2023 (OEP 2020-2022)). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
11. **[2023]** Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son:
   - **Respuesta correcta:** Lecturas hundidas.
   - **Clave:** Pregunta oficial #42 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Lecturas hundidas.».
12. **[2019]** Una tabla se encuentra en Tercera Forma Normal (3FN) si:
   - **Respuesta correcta:** Está en 2FN y no existe ninguna dependencia transitiva de atributos no principales respecto de las claves.
   - **Clave:** Pregunta oficial #36 (TAI LI 2019). Clave: RDL 1/2013 (discapacidad ≥33 %, accesibilidad universal) y Ley 39/2006 (dependencia: grados I, II y III).
13. **[2019]** Según Métrica v3, en la teoría de la normalización se define el término de Dependencia Funcional como:
   - **Respuesta correcta:** Un atributo Y se dice que depende funcionalmente de otro X si, y sólo si, a cada valor de X le corresponde un único valor de Y.
   - **Clave:** Pregunta oficial #37 (TAI LI 2019). Clave: RDL 1/2013 (discapacidad ≥33 %, accesibilidad universal) y Ley 39/2006 (dependencia: grados I, II y III).

## Tema III.2: Lenguajes de programación
**Frecuencia en exámenes INAP:** Alto (14 preguntas en 2019–2025)

Clasificación de lenguajes (compilados, interpretados, bytecode), tipado, paso de parámetros, recursividad y paradigmas.

### Normativa y referencias oficiales
- Paradigmas y teoría de lenguajes de programación (https://es.wikipedia.org/wiki/Lenguaje_de_programaci%C3%B3n)

### 1. Traducción, tipado y parámetros
Conceptos básicos que aparecen tanto en la 1.ª parte como en los supuestos de Desarrollo.

| Concepto | Opciones | Ejemplos / Notas |
| --- | --- | --- |
| Ejecución | Compilado (código máquina) · Interpretado (línea a línea) · Intermedio (bytecode + VM/JIT) | Compilado: C/C++/Go/Rust · Interpretado: Bash/Python · Bytecode: Java (JVM), C# (CLR) |
| Tipado | Estático (compilación) vs. Dinámico (ejecución); Fuerte vs. Débil | Java/C#/TypeScript: estático y fuerte · Python: dinámico y fuerte · JS: dinámico y débil |
| Paso de parámetros | Por valor (copia; no altera original) vs. Por referencia (dirección; puede modificar el original) | En Java los primitivos y referencias de objeto se pasan por valor |
| Recursividad | Función que se llama a sí misma | Requiere obligatoriamente un CASO BASE para evitar desbordamiento de pila (StackOverflow) |

### Trampas típicas del tribunal INAP
- HTML y CSS NO son lenguajes de programación (son lenguajes de marcado y de hojas de estilo).
- Toda función recursiva necesita un caso base de parada.

### Preguntas oficiales reales INAP 2019-2025 (11 preguntas)
1. **[2025]** En diseño modular de software, ¿qué tipo de acoplamiento se produce cuando varios módulos comparten una estructura global de datos?
   - **Respuesta correcta:** Acoplamiento común.
   - **Clave:** Pregunta oficial #41 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Acoplamiento común.».
2. **[2024]** Para las variables a=1, b=2, c=3, d=1 ¿cuál es la operación lógica que da un resultado true?
   - **Respuesta correcta:** Not (a==c) and (c>b)
   - **Clave:** Pregunta oficial #34 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Not (a==c) and (c>b)».
3. **[2024]** Señale la respuesta correcta en relación con las funciones y los procedimientos:
   - **Respuesta correcta:** Los parámetros por referencia se pueden emplear como parámetros de entrada/salida.
   - **Clave:** Pregunta oficial #35 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Los parámetros por referencia se pueden emplear como parámetros de entrada/salida.» (repasar Tema III.2 en el Manual).
4. **[2024]** Suponga el siguiente programa escrito en un lenguaje de programación estándar: integer x=0; while x<100 do (x=x+1; print x; x=x-1;)
   - **Respuesta correcta:** Este programa es un bucle infinito.
   - **Clave:** Pregunta oficial #36 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Este programa es un bucle infinito.» (repasar Tema III.2 en el Manual).
5. **[2023]** Cuál de las siguientes afirmaciones es FALSA:
   - **Respuesta correcta:** Un transpilador es un programa que hace de intérprete y de compilador al mismo tiempo.
   - **Clave:** Pregunta oficial #38 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Un transpilador es un programa que hace de intérprete y de compilador al mismo tiempo.» (repasar Tema III.2 en el Manual).
6. **[2023]** C++ permite especificar más de una función con el mismo nombre en el mismo ámbito. ¿Cómo se denominan estas funciones?
   - **Respuesta correcta:** Funciones sobrecargadas.
   - **Clave:** Pregunta oficial #39 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Funciones sobrecargadas.».
7. **[2023]** Indica, de las siguientes afirmaciones, cuál es verdadera:
   - **Respuesta correcta:** Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde cada elemento se almacena de forma consecutiva en memoria.
   - **Clave:** Pregunta oficial #40 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde c» (repasar Tema II.1 en el Manual).
8. **[2019]** En el lenguaje C++, si hablamos de un bucle con estructura do…while:
   - **Respuesta correcta:** Se ejecuta una vez antes de evaluar la condición del bucle.
   - **Clave:** Pregunta oficial #38 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Se ejecuta una vez antes de evaluar la condición del bucle.».
9. **[2019]** En JAVA, siendo x=6 e y=3 (ambas variables de tipo int), la operación x^y da como resultado:
   - **Respuesta correcta:** 5
   - **Clave:** Pregunta oficial #46 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «5».
10. **[2019]** Indique, de entre las siguientes afirmaciones, cuál es relativa a Ruby on Rails (RoR):
   - **Respuesta correcta:** Es un framework de desarrollo de aplicaciones web basado en el patrón MVC.
   - **Clave:** Pregunta oficial #50 (TAI LI 2019). Clave: respuesta oficial verificada «Es un framework de desarrollo de aplicaciones web basado en el patrón MVC.» (repasar Tema III.2 en el Manual).
11. **[2019]** En una sentencia "if" en el lenguaje de programación Python, ¿cómo se identifica el bloque de código a ejecutar si la condición se cumple?
   - **Respuesta correcta:** Cada línea del bloque debe estar precedida por el mismo número de espacios en blanco, con la misma sangría.
   - **Clave:** Pregunta oficial #51 (TAI LI 2019). Clave: respuesta oficial verificada «Cada línea del bloque debe estar precedida por el mismo número de espacios en blanco, con la misma sangría.» (repasar Tema III.2 en el Manual).

## Tema III.3: SQL, procedimientos almacenados y disparadores
**Frecuencia en exámenes INAP:** Muy alto (22 preguntas en 2019–2025: el tema rey del Bloque III)

Sublenguajes SQL (DDL, DML, DCL, TCL), consultas avanzadas (JOIN, GROUP BY, HAVING), transacciones ACID, procedimientos y triggers.

### Normativa y referencias oficiales
- Estándar ISO/IEC 9075 (SQL) (https://www.iso.org/)

### 1. Sublenguajes SQL y orden de evaluación
Memorizar qué sentencia pertenece a cada sublenguaje y la diferencia entre WHERE y HAVING da puntos seguros.

| Sublenguaje | Sentencias clave | Función |
| --- | --- | --- |
| DDL (Definición) | CREATE, ALTER, DROP, TRUNCATE | Define y modifica la estructura de tablas, vistas e índices |
| DML (Manipulación) | SELECT, INSERT, UPDATE, DELETE, MERGE | Consulta y modifica los datos de las tablas |
| DCL (Control) | GRANT, REVOKE | Concede y revoca permisos y roles |
| TCL (Transacciones) | COMMIT, ROLLBACK, SAVEPOINT | Confirma o deshace transacciones |

### 2. JOINs, agregación, ACID y disparadores
Orden lógico de ejecución de una consulta: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.

- WHERE filtra FILAS individuales antes de agrupar; HAVING filtra GRUPOS después de GROUP BY (admite COUNT, SUM, AVG).
- INNER JOIN: solo filas coincidentes. LEFT JOIN: todas las de la izquierda + coincidentes de la derecha (NULL si no hay). FULL OUTER JOIN: todas de ambas. CROSS JOIN: producto cartesiano.
- UNION elimina duplicados; UNION ALL mantiene todos los registros (y es más rápido).
- Propiedades ACID: Atomicidad (todo o nada), Consistencia (estado válido), Aislamiento (transacciones concurrentes no interfieren), Durabilidad (cambios confirmados persisten tras fallos).
- Procedimiento almacenado (invocado explícitamente con CALL/EXEC) vs. Disparador/Trigger (se ejecuta AUTOMÁTICAMENTE ante un evento INSERT, UPDATE o DELETE, BEFORE o AFTER).

### 3. Ejemplos resueltos de SQL típicos de examen INAP
Patrones exactos que caen en la 1.ª parte y en supuestos de Desarrollo:

| Consulta ejemplo | Qué hace / Regla clave |
| --- | --- |
| SELECT dept, COUNT(*) FROM emp WHERE activo=1 GROUP BY dept HAVING COUNT(*) > 5 ORDER BY 2 DESC; | Filtra filas activas (WHERE), agrupa por dept, filtra grupos >5 (HAVING) y ordena descendente |
| SELECT a.id FROM A a LEFT JOIN B b ON a.id=b.a_id WHERE b.a_id IS NULL; | Anti-join: devuelve filas de A que NO tienen coincidencia en B |
| SELECT COALESCE(tel, 'Sin teléfono') FROM clientes; | COALESCE devuelve el primer valor NO NULL de la lista (estándar ANSI SQL) |
| Nivel aislamiento Serializable vs. Read Committed | Read Uncommitted permite lecturas sucias; Read Committed las evita; Repeatable Read evita lecturas no repetibles; Serializable evita también lecturas fantasma |

### Trampas típicas del tribunal INAP
- TRUNCATE es DDL (vacía la tabla entera, no suele admitir WHERE ni disparar triggers de fila); DELETE es DML.
- GRANT y REVOKE son DCL, no DDL.
- Nunca uses funciones de agregación (SUM, COUNT) en un WHERE: van en HAVING.

### Preguntas oficiales reales INAP 2019-2025 (16 preguntas)
1. **[2025]** ¿A qué tipo de comandos SQL pertenece la instrucción DENY en Transact-SQL?
   - **Respuesta correcta:** DCL.
   - **Clave:** Pregunta oficial #42 (TAI LI 2025 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
2. **[2025]** En SQL, si se quiere restituir todas las modificaciones de datos realizadas desde el inicio de una transacción, o desde un punto de retorno, se debe usar la sentencia:
   - **Respuesta correcta:** ROLLBACK
   - **Clave:** Pregunta oficial #43 (TAI LI 2025 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
3. **[2025]** En una base de datos relacional existe una tabla "Departamento". Si lo que se quiere validar es un cambio antes del evento, indique cuál sería una forma válida de comenzar la creación de un Trigger en el estándar ANSI SQL:
   - **Respuesta correcta:** CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento
   - **Clave:** Pregunta oficial #44 (TAI LI 2025 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
4. **[2025]** ¿Qué tipos de disparadores o triggers contempla SQL Server?
   - **Respuesta correcta:** DML, DDL y LOGON.
   - **Clave:** Pregunta oficial #38 (TAI LI 2025 extraordinario). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
5. **[2025]** En relación a los niveles de aislamiento de transacción que se definen mediante ANSI SQL, indique cuál de las siguientes sentencias es correcta:
   - **Respuesta correcta:** La lectura repetible protege contra la lectura sucia y la lectura no repetible, pero no contra la lectura fantasma.
   - **Clave:** Pregunta oficial #39 (TAI LI 2025 extraordinario). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
6. **[2025]** En el sistema gestor de base de datos Oracle, indique qué valor numérico devolverá la ejecución de la siguiente sentencia: SELECT INSTR('Corporate Floor','or', 3, 2) "Prueba" FROM DUAL;
   - **Respuesta correcta:** 14
   - **Clave:** Pregunta oficial #40 (TAI LI 2025 extraordinario). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
7. **[2025]** ¿Cuáles son los tipos de procedimientos almacenados que se pueden usar en SQL Server?
   - **Respuesta correcta:** Definidos por el usuario, temporales, de sistema y extendidos.
   - **Clave:** Pregunta de reserva #4 (TAI LI 2025 extraordinario). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
8. **[2024]** Referente a los comandos DML del lenguaje SQL, señale la respuesta correcta:
   - **Respuesta correcta:** El comando SELECT es un comando DML.
   - **Clave:** Pregunta oficial #37 (TAI LI 2024 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
9. **[2024]** Referente al comando DROP de SQL, es correcto decir:
   - **Respuesta correcta:** Se utiliza para eliminar la estructura de una tabla junto con cualquier dato almacenado en ella.
   - **Clave:** Pregunta oficial #38 (TAI LI 2024 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
10. **[2024]** Señale la respuesta INCORRECTA referente a los disparadores o triggers de una base de datos:
   - **Respuesta correcta:** Un error durante la ejecución de cualquier trigger no cancela automáticamente la operación que lo disparó, la cancelación hay que programarla.
   - **Clave:** Pregunta oficial #39 (TAI LI 2024 modelo A). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
11. **[2023]** Con respecto a las sentencias del lenguaje SQL, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Sentencia DELETE sirve para borrar en forma sencilla distintos objetos como por ejemplo base de datos, tablas o índices.
   - **Clave:** Pregunta oficial #22 (TAI LI 2023 (OEP 2020-2022)). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
12. **[2023]** En SQL, ¿cómo se pueden eliminar los datos en una tabla, pero no la propia definición de la tabla?
   - **Respuesta correcta:** DELETE
   - **Clave:** Pregunta oficial #43 (TAI LI 2023 (OEP 2020-2022)). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
13. **[2023]** Señale qué paquete R en SQL Server Machine Learning Services permite realizar transformaciones y manipulaciones de datos, resúmenes estadísticos, visualizaciones y muchas formas de modelado:
   - **Respuesta correcta:** Revoscaler
   - **Clave:** Pregunta de reserva #3 (TAI LI 2023 (OEP 2020-2022)). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
14. **[2019]** Teniendo una base de datos relacional, con una tabla "Empleados" con campos {Id, Nombre, Puesto, Salario,....}, indique cuál sería una forma válida de comenzar la creación de un Trigger en ANSI SQL, si lo que se quiere validar es un cambio de valor del campo "Salario":
   - **Respuesta correcta:** CREATE TRIGGER Validar_salario BEFORE UPDATE OF Salario ON Empleados
   - **Clave:** Pregunta oficial #42 (TAI LI 2019). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
15. **[2019]** Si utilizamos el gestor de base de datos Oracle (v.10g), ¿qué podríamos hacer si dentro de una transacción de la base de datos se quiere establecer un punto de recuperación?
   - **Respuesta correcta:** Utilizar la sentencia SAVEPOINT y así definir un punto de salvaguarda dentro de una transacción.
   - **Clave:** Pregunta oficial #43 (TAI LI 2019). Clave: respuesta oficial verificada «Utilizar la sentencia SAVEPOINT y así definir un punto de salvaguarda dentro de una transacción.» (repasar Tema III.3 en el Manual).
16. **[2019]** En JAVA podemos utilizar el interface PreparedStatement para:
   - **Respuesta correcta:** Permitir ejecutar muchas veces una sentencia SQL.
   - **Clave:** Pregunta de reserva #3 (TAI LI 2019). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.

## Tema III.4: POO, patrones de diseño y UML
**Frecuencia en exámenes INAP:** Alto (11 preguntas en 2019–2025)

Principios de orientación a objetos, principios SOLID, patrones GoF (creacionales, estructurales y de comportamiento) y diagramas UML.

### Normativa y referencias oficiales
- OMG UML 2.5.1 Specification (https://www.omg.org/spec/UML/)

### 1. Pilares POO y Patrones GoF más preguntados
Los 4 pilares son encapsulamiento, abstracción, herencia y polimorfismo. En diseño se busca BAJO acoplamiento y ALTA cohesión.

| Categoría GoF | Patrones clave | Propósito resumido |
| --- | --- | --- |
| Creacionales | Singleton · Factory Method · Abstract Factory · Builder · Prototype | Singleton: una única instancia global. Factory: delega creación de objetos. Builder: construcción paso a paso |
| Estructurales | Adapter · Facade · Decorator · Proxy · Composite | Adapter: traduce interfaces incompatibles. Facade: interfaz simplificada a subsistema. Decorator: añade funcionalidad dinámica |
| Comportamiento | Observer · Strategy · Command · Iterator · Template Method | Observer: publicador-suscriptor (notifica cambios de estado). Strategy: intercambia algoritmos en tiempo de ejecución |

### 2. Diagramas UML 2.5
UML divide sus diagramas en dos grandes familias que caen constantemente en el test:

- Diagramas Estructurales (estáticos): Clases, Objetos, Componentes, Despliegue (nodos físicos/servidores), Paquetes, Estructura compuesta.
- Diagramas de Comportamiento (dinámicos): Casos de Uso, Secuencia (mensajes ordenados en el tiempo), Actividad (flujos), Máquina de Estados, Comunicación.

### Trampas típicas del tribunal INAP
- Secuencia, Casos de Uso y Actividad son de COMPORTAMIENTO; Clases, Componentes y Despliegue son ESTRUCTURALES.
- Composición (rombo relleno ◆) implica dependencia de ciclo de vida; Agregación (rombo hueco ◇) no.

### Preguntas oficiales reales INAP 2019-2025 (13 preguntas)
1. **[2025]** ¿Qué patrón de diseño de comportamiento se utiliza para notificar automáticamente a múltiples objetos sobre los cambios de estado de un sujeto, manteniendo un acoplamiento débil?
   - **Respuesta correcta:** Observer.
   - **Clave:** Pregunta oficial #45 (TAI LI 2025 modelo A). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).
2. **[2025]** En una arquitectura de herencia simple, si una subclase define un método con la misma lista de parámetros que un método de su superclase para especializar su comportamiento, ¿qué concepto se está aplicando?
   - **Respuesta correcta:** Sobrescritura (Overriding).
   - **Clave:** Pregunta oficial #46 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Sobrescritura (Overriding).» (repasar Tema III.4 en el Manual).
3. **[2025]** En un diagrama de clases UML, ¿qué significado tiene el símbolo de resta ( - ) colocado antes del nombre de un atributo o método?
   - **Respuesta correcta:** Indica que el elemento tiene una visibilidad de tipo private.
   - **Clave:** Pregunta oficial #42 (TAI LI 2025 extraordinario). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).
4. **[2025]** ¿Qué principio de diseño establece que las clases de alto nivel no deben depender de las de bajo nivel, sino que ambas deben depender de abstracciones?
   - **Respuesta correcta:** Dependency Inversion Principle (DIP).
   - **Clave:** Pregunta oficial #43 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Dependency Inversion Principle (DIP).».
5. **[2025]** Dentro de los patrones de diseño del "Gang of Four" (GoF), ¿cuál es la diferencia fundamental entre el patrón Factory Method y el patrón Abstract Factory?
   - **Respuesta correcta:** Factory Method sirve para crear objetos de un mismo tipo, mientras que Abstract Factory permite crear objetos de una misma familia.
   - **Clave:** Pregunta oficial #44 (TAI LI 2025 extraordinario). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).
6. **[2025]** En UML, ¿qué tipo de diagrama se utiliza para representar la interacción entre objetos o participantes mediante los mensajes que se intercambian entre ellos?
   - **Respuesta correcta:** Diagrama de secuencia.
   - **Clave:** Pregunta de reserva #5 (TAI LI 2025 extraordinario). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).
7. **[2024]** En diseño y programación orientada a objetos, una relación de generalización entre clases:
   - **Respuesta correcta:** Implica que la subclase hereda las propiedades, el comportamiento y las relaciones de la superclase, a la vez que puede añadir sus propias propiedades, relaciones y comportamiento.
   - **Clave:** Pregunta oficial #40 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Implica que la subclase hereda las propiedades, el comportamiento y las relaciones de la superclase, a la vez ».
8. **[2024]** Señale la respuesta INCORRECTA respecto al Lenguaje de Modelado Unificado (UML):
   - **Respuesta correcta:** Muestra únicamente el modelado estático de un sistema software, que puede utilizarse en las diferentes fases de su ciclo de desarrollo.
   - **Clave:** Pregunta oficial #41 (TAI LI 2024 modelo A). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).
9. **[2024]** Señale la respuesta INCORRECTA. El patrón de diseño “Composite”:
   - **Respuesta correcta:** Se recomienda su uso cuando se quiere añadir responsabilidades a objetos concretos de manera dinámica y transparente y sin afectar a otros objetos.
   - **Clave:** Pregunta oficial #42 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Se recomienda su uso cuando se quiere añadir responsabilidades a objetos concretos de manera dinámica y transp» (repasar Tema III.4 en el Manual).
10. **[2023]** ¿Cuál de los siguientes términos hace referencia a patrones generales de software para asignación de responsabilidades en el diseño orientado a objetos?
   - **Respuesta correcta:** GRASP
   - **Clave:** Pregunta oficial #44 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «GRASP».
11. **[2023]** Según METRICA v3, ¿cuál es diagrama que describe en detalle un determinado escenario de un caso de uso?
   - **Respuesta correcta:** Diagrama de Interacción.
   - **Clave:** Pregunta oficial #46 (TAI LI 2023 (OEP 2020-2022)). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
12. **[2019]** Respecto a los patrones de diseño GoF (Gang of Four), indique cuál de las siguientes definiciones se corresponde con el patrón Decorator:
   - **Respuesta correcta:** Proporciona el poder agregar una nueva funcionalidad a un objeto dinámicamente.
   - **Clave:** Pregunta oficial #44 (TAI LI 2019). Clave: respuesta oficial verificada «Proporciona el poder agregar una nueva funcionalidad a un objeto dinámicamente.» (repasar Tema III.4 en el Manual).
13. **[2019]** Cuál de las siguientes afirmaciones NO se corresponde con el lenguaje UML:
   - **Respuesta correcta:** Un tipo de asociación entre elementos estructurales es la dispersión.
   - **Clave:** Pregunta oficial #45 (TAI LI 2019). Clave: POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad).

## Tema III.5: Java EE / Jakarta EE y .NET
**Frecuencia en exámenes INAP:** Medio (especificaciones Jakarta EE, JVM/CLR y empaquetado)

Arquitectura y componentes de las dos grandes plataformas empresariales de la Administración del Estado.

### Normativa y referencias oficiales
- Jakarta EE (Eclipse Foundation) y .NET (Microsoft) (https://jakarta.ee/)

### 1. Comparativa Jakarta EE vs. .NET
Java EE fue donado por Oracle a la Eclipse Foundation pasando a llamarse Jakarta EE (paquetes jakarta.* en lugar de javax.*).

| Capa / Concepto | Java / Jakarta EE | .NET (C# / ASP.NET Core) |
| --- | --- | --- |
| Máquina virtual / Runtime | JVM (ejecuta bytecode .class) | CLR — Common Language Runtime (ejecuta CIL/MSIL) |
| Web / REST | Servlets, JSP/JSF (Faces), JAX-RS (REST) | ASP.NET Core MVC, Razor Pages, Web API |
| Persistencia ORM | JPA (Jakarta Persistence, ej. Hibernate) | Entity Framework Core (EF Core) |
| Empaquetado | JAR (librería), WAR (app web), EAR (app empresarial) | DLL / EXE, paquetes NuGet |
| Servidores | Tomcat (solo servlets/JSP), WildFly, Payara/GlassFish | Kestrel, IIS (Internet Information Services) |

### Trampas típicas del tribunal INAP
- Apache Tomcat es un contenedor de servlets/JSP, NO un servidor Jakarta EE completo (como WildFly o GlassFish).
- WAR = Web Application Archive; CLR = Common Language Runtime.

### Preguntas oficiales reales INAP 2019-2025 (17 preguntas)
1. **[2025]** ¿Cuál es el componente encargado de compilar el código intermedio a código máquina en tiempo de ejecución en la arquitectura Java EE/Jakarta EE?
   - **Respuesta correcta:** El JIT (Just-In-Time Compiler).
   - **Clave:** Pregunta oficial #47 (TAI LI 2025 modelo A). Clave: Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework).
2. **[2025]** Dentro de la plataforma .NET, ¿cómo se denomina el componente encargado de ejecutar el manejo de excepciones y la recolección de basura?
   - **Respuesta correcta:** CLR (Common Language Runtime).
   - **Clave:** Pregunta oficial #48 (TAI LI 2025 modelo A). Clave: Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework).
3. **[2025]** Los ensamblados son, entre otras cosas, las unidades fundamentales de implementación para aplicaciones basadas en la plataforma .NET. Señale cuál es una de sus características:
   - **Respuesta correcta:** Solo se cargan en memoria si son necesarios. Si no se usan, no se cargan.
   - **Clave:** Pregunta oficial #49 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Solo se cargan en memoria si son necesarios. Si no se usan, no se cargan.».
4. **[2025]** Las aplicaciones de .NET 10 se pueden escribir en los siguientes lenguajes de programación:
   - **Respuesta correcta:** C#, F# y Visual Basic.
   - **Clave:** Pregunta oficial #45 (TAI LI 2025 extraordinario). Clave: respuesta oficial verificada «C#, F# y Visual Basic.» (repasar Tema III.2 en el Manual).
5. **[2025]** ¿Qué especificación de la Arquitectura Jakarta EE es la homóloga funcional a 'Entity Framework Core' en la plataforma .NET para la gestión de la persistencia?
   - **Respuesta correcta:** Jakarta Persistence.
   - **Clave:** Pregunta oficial #46 (TAI LI 2025 extraordinario). Clave: Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework).
6. **[2024]** ¿Qué es .NET MAUI?
   - **Respuesta correcta:** .NET MAUI es un marco multiplataforma para crear aplicaciones móviles y de escritorio nativas con C# y XAML.
   - **Clave:** Pregunta oficial #43 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «.NET MAUI es un marco multiplataforma para crear aplicaciones móviles y de escritorio nativas con C# y XAML.» (repasar Tema II.3 en el Manual).
7. **[2024]** En el ámbito de ASP.NET Core, señale la respuesta correcta respecto a Razor:
   - **Respuesta correcta:** Razor es la sintaxis de plantillas utilizada en ASP.NET Core para crear vistas dinámicas en aplicaciones web.
   - **Clave:** Pregunta oficial #44 (TAI LI 2024 modelo A). Clave: Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework).
8. **[2024]** La persistencia en Jakarta EE se gestiona principalmente a través de la especificación Jakarta Persistence API (JPA). Indique la respuesta correcta:
   - **Respuesta correcta:** Normalmente, una entidad representa una tabla en una base de datos relacional y cada instancia de la entidad corresponde a una fila de esa tabla.
   - **Clave:** Pregunta oficial #45 (TAI LI 2024 modelo A). Clave: Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework).
9. **[2023]** Señale la respuesta correcta sobre los tipos de controladores (drivers) JDBC:
   - **Respuesta correcta:** Los drivers tipo 3 utilizan un protocolo de red y middleware para comunicarse con un servidor.
   - **Clave:** Pregunta oficial #41 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Los drivers tipo 3 utilizan un protocolo de red y middleware para comunicarse con un servidor.».
10. **[2023]** Indique cuál de las siguientes NO es una librería de Java proporcionada por la Apache Foundation:
   - **Respuesta correcta:** Mockete
   - **Clave:** Pregunta oficial #47 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Mockete» (repasar Tema IV.8 en el Manual).
11. **[2023]** Seleccione la respuesta correcta sobre .NET:
   - **Respuesta correcta:** .NET es un proyecto de código abierto.
   - **Clave:** Pregunta oficial #48 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «.NET es un proyecto de código abierto.» (repasar Tema III.2 en el Manual).
12. **[2023]** Señale la respuesta INCORRECTA referente al objeto POCO en .NET:
   - **Respuesta correcta:** Podrá contener miembros como: métodos. eventos y delegados.
   - **Clave:** Pregunta oficial #49 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Podrá contener miembros como: métodos. eventos y delegados.» (repasar Tema III.5 en el Manual).
13. **[2019]** ¿Cuál de los siguientes NO es un ORM (Mapeador Objeto-Relacional)?
   - **Respuesta correcta:** Ruby Hibernation
   - **Clave:** Pregunta oficial #33 (TAI LI 2019). Clave: respuesta oficial verificada «Ruby Hibernation» (repasar Tema III.5 en el Manual).
14. **[2019]** En Java, una clase declarada como 'abstract':
   - **Respuesta correcta:** Puede no estar implementada o estarlo de manera incompleta.
   - **Clave:** Pregunta oficial #40 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Puede no estar implementada o estarlo de manera incompleta.».
15. **[2019]** En la declaración de una clase en java, ¿mediante qué cláusula es posible definir un listado de uno o varios interfaces para la clase en cuestión?
   - **Respuesta correcta:** Mediante la cláusula 'implements'.
   - **Clave:** Pregunta oficial #41 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Mediante la cláusula 'implements'.».
16. **[2019]** En el entorno de programación .Net, indique que es un NuGet:
   - **Respuesta correcta:** Un administrador de paquetes.
   - **Clave:** Pregunta oficial #47 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Un administrador de paquetes.».
17. **[2019]** Indique cuál de las siguientes opciones corresponde a una API de Java para el procesamiento de documentos en formato XML.
   - **Respuesta correcta:** StAX
   - **Clave:** Pregunta oficial #48 (TAI LI 2019). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.

## Tema III.6: Cliente/servidor, servicios web, versiones, metodologías y pruebas
**Frecuencia en exámenes INAP:** Alto (14 preguntas en 2019–2025: REST, SOAP, Git y pruebas)

Arquitecturas multicapa, servicios web REST y SOAP, control de versiones Git, tipos de pruebas del software y Métrica v3.

### Normativa y referencias oficiales
- Métrica v3 (PAe) y estándares REST/SOAP/OpenAPI (https://administracionelectronica.gob.es/)

### 1. REST vs. SOAP y arquitectura multicapa
Una arquitectura en 3 capas separa: Presentación (UI), Lógica de negocio (aplicación) y Datos (SGBD).

| Aspecto | REST | SOAP |
| --- | --- | --- |
| Protocolo / Formato | Sobre HTTP/HTTPS; JSON (habitual) o XML | Protocolo independiente (HTTP/SMTP); SIEMPRE sobres XML |
| Contrato | OpenAPI / Swagger | WSDL (Web Services Description Language) |
| Métodos / Estado | GET (leer), POST (crear), PUT (reemplazar completo), PATCH (parcial), DELETE (borrar). Stateless | Operaciones definidas en WSDL; soporta WS-Security y transacciones distribuidas |

### 2. Pruebas de software y Control de versiones (Git)
Las pruebas verifican calidad desde la unidad mínima hasta la aceptación del usuario.

- Niveles de prueba: Unitarias (función/clase aislada) → Integración (interacción entre módulos) → Sistema (completo) → Regresión (verificar que un cambio no rompe lo previo) → Aceptación (cliente).
- Caja blanca (estructural: conoce el código, cobertura de sentencias/ramas) vs. Caja negra (funcional: particiones de equivalencia, valores límite).
- Git (distribuido): git init, clone, status, add, commit, branch, checkout/switch, merge (fusionar rama), rebase, fetch (descargar sin fusionar), pull (fetch + merge), push.
- Métrica v3 (AGE): procesos PSI (Planificación), EVS (Estudio Viabilidad), ASI (Análisis), DSI (Diseño), CSI (Construcción), IAS (Implantación y Aceptación) y MSI (Mantenimiento).

### Trampas típicas del tribunal INAP
- PUT reemplaza un recurso completo (y es idempotente); PATCH modifica parcialmente; POST crea (no idempotente).
- git fetch descarga cambios del remoto SIN mezclarlos; git pull hace fetch + merge.

### Preguntas oficiales reales INAP 2019-2025 (8 preguntas)
1. **[2025]** ¿Cuál es la finalidad de WSDL 2.0, según la especificación del W3C?
   - **Respuesta correcta:** Ser un lenguaje XML para describir servicios web, permitiendo describir el servicio a partir de un modelo abstracto de lo que ofrece.
   - **Clave:** Pregunta oficial #50 (TAI LI 2025 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
2. **[2025]** ¿Cuál es la última versión de SOAP (Simple Object Access Protocol)?
   - **Respuesta correcta:** SOAP 1.2
   - **Clave:** Pregunta oficial #47 (TAI LI 2025 extraordinario). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
3. **[2025]** Señale la afirmación correcta con respecto a REST:
   - **Respuesta correcta:** Es un conjunto de principios arquitectónicos que se ajusta a las necesidades de las aplicaciones móviles y los servicios web ligeros.
   - **Clave:** Pregunta oficial #49 (TAI LI 2025 extraordinario). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
4. **[2024]** ¿Cuál es una característica de los sistemas distribuidos?
   - **Respuesta correcta:** Escalabilidad: la capacidad computacional y de procesamiento puede escalarse hacia arriba según sea necesario cuando se añaden máquinas adicionales.
   - **Clave:** Pregunta oficial #46 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Escalabilidad: la capacidad computacional y de procesamiento puede escalarse hacia arriba según sea necesario » (repasar Tema I.4 en el Manual).
5. **[2024]** Señale la opción correcta sobre la arquitectura de servicios web REST:
   - **Respuesta correcta:** En la arquitectura REST, el servicio no almacena información sobre el estado del cliente entre peticiones.
   - **Clave:** Pregunta oficial #47 (TAI LI 2024 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
6. **[2023]** Señale cuál es un estándar OASIS que define los mecanismos para establecer y compartir contextos de seguridad, y para obtener claves de contextos de seguridad:
   - **Respuesta correcta:** WS-SecureConversation
   - **Clave:** Pregunta oficial #51 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «WS-SecureConversation».
7. **[2023]** Señale la afirmación correcta con respecto a WSIL:
   - **Respuesta correcta:** Es un método alternativo al descubrimiento de servicios Web.
   - **Clave:** Pregunta oficial #52 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Es un método alternativo al descubrimiento de servicios Web.» (repasar Tema III.2 en el Manual).
8. **[2019]** ¿Cuál NO es una característica de los servicios REST?
   - **Respuesta correcta:** Usa la especificación UDDI para publicar y encontrar información sobre los servicios web expuestos.
   - **Clave:** Pregunta oficial #49 (TAI LI 2019). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.

## Tema III.7: Desarrollo web front-end y servidor
**Frecuencia en exámenes INAP:** Alto (16 preguntas en 2019–2025: HTML5, CSS3, JS, DOM, XML/JSON)

Tecnologías web cliente (HTML5 semántico, CSS3, JavaScript, DOM, CORS) y formatos de intercambio (XML, XSD, XPath, XSLT, JSON).

### Normativa y referencias oficiales
- Estándares W3C (HTML5, CSS3, DOM, XML) (https://www.w3.org/)

### 1. Front-end y seguridad del navegador
El navegador construye el DOM (Document Object Model) a partir del HTML y el CSSOM a partir del CSS.

- HTML5 semántico: <header>, <nav>, <main>, <article>, <section>, <aside>, <footer> (frente a contenedores genéricos <div> y <span>).
- CSS3: especificidad (inline > #id > .clase/:pseudo > elemento). Layout moderno: Flexbox (1D) y CSS Grid (2D).
- JavaScript: eventos, Fetch API, Promesas y async/await. Almacenamiento cliente: localStorage (persistente) vs. sessionStorage (muere al cerrar pestaña) vs. cookies (viajan en cabeceras HTTP).
- Same-Origin Policy (SOP): restringe peticiones entre distinto esquema, dominio o puerto. CORS (Cross-Origin Resource Sharing) la flexibiliza mediante cabeceras como Access-Control-Allow-Origin.
- XML: bien formado (sintaxis válida) vs. válido (cumple DTD o XML Schema XSD). XPath navega nodos XML; XSLT transforma XML en HTML/texto.

### Trampas típicas del tribunal INAP
- CORS NO es un ataque (el ataque es CSRF o XSS): CORS es el mecanismo de cabeceras para autorizar peticiones entre orígenes distintos.
- <div> y <span> NO son etiquetas semánticas HTML5; <article> y <section> sí lo son.

### Preguntas oficiales reales INAP 2019-2025 (16 preguntas)
1. **[2025]** En JavaScript, siendo a = 10, b = 4 y c = 4, la expresión condicional (a + b) % 2 == 0 ? c + 4 : c - 2 da como resultado:
   - **Respuesta correcta:** 8
   - **Clave:** Pregunta oficial #40 (TAI LI 2025 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
2. **[2025]** Según el HTML Living Standard de WHATWG, ¿en qué posición debe aparecer la declaración DOCTYPE dentro de la estructura de un documento HTML?
   - **Respuesta correcta:** En la primera línea, antes del elemento raíz <html>.
   - **Clave:** Pregunta oficial #52 (TAI LI 2025 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
3. **[2025]** Según la especificación XML del W3C, ¿cuántos elementos raíz puede contener un documento XML bien formado?
   - **Respuesta correcta:** Solo uno: el elemento raíz, cuyas etiquetas de apertura y cierre no se encuentran dentro del contenido de ningún otro elemento.
   - **Clave:** Pregunta oficial #53 (TAI LI 2025 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
4. **[2025]** Indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** jQuery es un lenguaje de programación que permite la mejora de JavaScript.
   - **Clave:** Pregunta oficial #48 (TAI LI 2025 extraordinario). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
5. **[2025]** En JavaScript, cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** 123 == '123' devolverá falso.
   - **Clave:** Pregunta oficial #50 (TAI LI 2025 extraordinario). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
6. **[2025]** ¿Cuál de las siguientes afirmaciones es FALSA?
   - **Respuesta correcta:** El lenguaje de programación JavaScript forma parte de la plataforma Java.
   - **Clave:** Pregunta oficial #52 (TAI LI 2025 extraordinario). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
7. **[2024]** ¿Cuál de las siguientes es una diferencia entre HTML y XHTML?
   - **Respuesta correcta:** En XHTML es obligatoria la presencia del elemento <head>.
   - **Clave:** Pregunta oficial #48 (TAI LI 2024 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
8. **[2024]** ¿Qué evento de HTML utilizaría para producir un efecto al situar el puntero del ratón sobre un elemento?
   - **Respuesta correcta:** onmouseover.
   - **Clave:** Pregunta oficial #49 (TAI LI 2024 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
9. **[2024]** En CSS3, ¿cuál de las siguientes unidades de medida NO es relativa?
   - **Respuesta correcta:** Q
   - **Clave:** Pregunta de reserva #4 (TAI LI 2024 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
10. **[2023]** ¿Cuál es el motor web desarrollado por The Mozilla Foundation?
   - **Respuesta correcta:** Gecko
   - **Clave:** Pregunta oficial #53 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Gecko».
11. **[2023]** ¿Qué término está relacionado con XML-binary Optimized Packaging (XOP)?
   - **Respuesta correcta:** XOP Package
   - **Clave:** Pregunta oficial #54 (TAI LI 2023 (OEP 2020-2022)). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
12. **[2023]** ¿Cuál de los siguientes NO es un framework para javascript?
   - **Respuesta correcta:** JDBC
   - **Clave:** Pregunta oficial #55 (TAI LI 2023 (OEP 2020-2022)). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
13. **[2023]** ¿Cuál de los siguientes lenguajes está relacionado con el desarrollo en backend?
   - **Respuesta correcta:** GO
   - **Clave:** Pregunta de reserva #4 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «GO» (repasar Tema III.7 en el Manual).
14. **[2019]** Señale la respuesta correcta en relación a las tecnologías y herramientas de desarrollo front-end:
   - **Respuesta correcta:** Sass, Less y Stylus, son preprocesadores de CSS.
   - **Clave:** Pregunta oficial #39 (TAI LI 2019). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
15. **[2019]** En el lenguaje XML, ¿cuál de las siguientes sentencias sería correcta para añadir comentarios?
   - **Respuesta correcta:** <!-- Aquí va el comentario -->
   - **Clave:** Pregunta oficial #52 (TAI LI 2019). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
16. **[2019]** Indique cuál de las siguientes característica de JavaScript es INCORRECTA:
   - **Respuesta correcta:** Proporciona funciones de segunda clase.
   - **Clave:** Pregunta de reserva #5 (TAI LI 2019). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.

## Tema III.8: Accesibilidad, usabilidad y seguridad en el desarrollo
**Frecuencia en exámenes INAP:** Alto (11 preguntas en 2019–2025: RD 1112/2018, WCAG y OWASP)

Requisitos legales de accesibilidad web en las AAPP (UNE-EN 301549 / WCAG 2.1 AA), usabilidad y prevención de vulnerabilidades web (OWASP Top 10).

### Normativa y referencias oficiales
- RD 1112/2018, accesibilidad sitios web sector público (https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699)
- OWASP Top 10 (https://owasp.org/www-project-top-ten/)

### 1. Accesibilidad web en el sector público (RD 1112/2018)
Traspone la Directiva (UE) 2016/2102 y exige conformidad con la norma UNE-EN 301549 (equivalente a WCAG 2.1 nivel AA).

- 4 principios WCAG (POUR): Perceptible, Operable, Comprensible y Robusto.
- Niveles de conformidad: A (mínimo), AA (exigido al sector público) y AAA (máximo).
- Obligaciones RD 1112/2018: Declaración de Accesibilidad actualizada (revisión periódica), mecanismo de comunicación/quejas y Unidad Responsable de Accesibilidad (URA).
- WAI-ARIA: atributos (role, aria-label, aria-live) para mejorar accesibilidad en componentes dinámicos.

### 2. Seguridad en el desarrollo (OWASP Top 10)
Contramedidas exactas que pregunta el tribunal del TAI:

| Vulnerabilidad | En qué consiste | Defensa principal |
| --- | --- | --- |
| SQL Injection (SQLi) | Inyectar código SQL malicioso en entradas de usuario | Consultas parametrizadas / sentencias preparadas (PreparedStatement) |
| XSS (Cross-Site Scripting) | Inyectar JS malicioso que se ejecuta en el navegador de otros usuarios | Escapar siempre la salida según contexto (textContent) + cabecera CSP |
| CSRF (Cross-Site Request Forgery) | Forzar al navegador autenticado de la víctima a enviar una petición no deseada | Tokens anti-CSRF + atributo SameSite en cookies |
| Broken Access Control | Acceder a recursos de otros usuarios modificando IDs/URLs (IDOR) | Validar permisos SIEMPRE en el servidor (nunca confiar solo en el cliente) |

### Trampas típicas del tribunal INAP
- El nivel WCAG obligatorio para las webs públicas en España (RD 1112/2018) es AA (NO A ni AAA).
- La mejor defensa contra SQL Injection son las consultas parametrizadas (no ocultar errores ni usar HTTPS).

### Preguntas oficiales reales INAP 2019-2025 (10 preguntas)
1. **[2025]** De acuerdo con el artículo 3 del Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique la opción correcta acerca del contenido accesible de sitios web y apps móviles:
   - **Respuesta correcta:** Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.
   - **Clave:** Pregunta oficial #54 (TAI LI 2025 modelo A). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
2. **[2025]** ¿Qué práctica de seguridad en el desarrollo de software previene de forma directa las vulnerabilidades de inyección como SQLi o XSS?
   - **Respuesta correcta:** Validación y saneamiento de las entradas de usuario al sistema.
   - **Clave:** Pregunta oficial #53 (TAI LI 2025 extraordinario). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
3. **[2025]** Señale la respuesta correcta según la Directiva (UE) 2016/2102 del Parlamento Europeo y del Consejo, de 26 de octubre de 2016, sobre la accesibilidad de los sitios web y aplicaciones para dispositivos móviles de los organismos del sector público:
   - **Respuesta correcta:** El diseño universal debe permitir que todas las personas puedan usar productos o servicios, en la mayor medida posible, sin adaptación o diseño especializado, pero no excluye dispositivos de apoyo para ciertos grupos cuando sean necesarios.
   - **Clave:** Pregunta oficial #54 (TAI LI 2025 extraordinario). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
4. **[2024]** Con respecto a las solicitudes de información accesible y quejas, el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público establece que:
   - **Respuesta correcta:** Recibidas las solicitudes de información accesible y quejas, la entidad obligada deberá responder a la persona interesada en el plazo de veinte días hábiles.
   - **Clave:** Pregunta oficial #50 (TAI LI 2024 modelo A). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
5. **[2024]** Señale la respuesta correcta referente al término ATAG:
   - **Respuesta correcta:** Son un conjunto de normas que deben cumplir las herramientas de autor para ser accesibles y generar contenidos también accesibles.
   - **Clave:** Pregunta oficial #52 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Son un conjunto de normas que deben cumplir las herramientas de autor para ser accesibles y generar contenidos» (repasar Tema III.8 en el Manual).
6. **[2023]** ¿Qué es WCAG?
   - **Respuesta correcta:** Unas pautas de accesibilidad de contenidos web promovidas por el W3C.
   - **Clave:** Pregunta oficial #20 (TAI LI 2023 (OEP 2020-2022)). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
7. **[2023]** Para detectar, eliminar y/o mitigar las debilidades de una aplicación se pueden realizar diferentes análisis de seguridad durante el ciclo de vida del desarrollo de software, entre los que NO se encuentra:
   - **Respuesta correcta:** S-SDLC (Secure Software Development Liability Control).
   - **Clave:** Pregunta oficial #56 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «S-SDLC (Secure Software Development Liability Control).».
8. **[2023]** El principio de la accesibilidad web que exige que los componentes y la navegación de la interfaz de usuario se puedan utilizar por cualquier persona usuaria es:
   - **Respuesta correcta:** La operabilidad.
   - **Clave:** Pregunta oficial #57 (TAI LI 2023 (OEP 2020-2022)). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
9. **[2019]** En relación con el Real Decreto 1112/2018, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique qué respuesta es INCORRECTA:
   - **Respuesta correcta:** La primera revisión de accesibilidad deberá haberse realizado en el caso de las aplicaciones móviles, antes de dos años desde la entrada en vigor de este real decreto.
   - **Clave:** Pregunta oficial #53 (TAI LI 2019). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
10. **[2019]** Según las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, ¿cuál es el objetivo de que un contenido sea Distinguible?
   - **Respuesta correcta:** Facilitar a los usuarios ver y oír el contenido, incluyendo la separación entre el primer plano y el fondo.
   - **Clave:** Pregunta oficial #54 (TAI LI 2019). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.

## Tema III.9: Repositorios, documentación, metodologías ágiles, integración continua y colaboración
**Frecuencia en exámenes INAP:** Medio (Scrum, Kanban, DevOps y CI/CD)

Marco ágil (Scrum y Kanban), prácticas DevOps, pipelines de integración/entrega continua (CI/CD) y herramientas colaborativas.

### Normativa y referencias oficiales
- Guía de Scrum y Manifiesto Ágil (https://scrumguides.org/)

### 1. Scrum, Kanban y CI/CD
El Manifiesto Ágil prioriza individuos e interacciones, software funcionando, colaboración con el cliente y respuesta ante el cambio.

| Marco / Práctica | Elementos obligatorios de examen |
| --- | --- |
| Roles de Scrum (3) | Product Owner (maximiza valor, gestiona Product Backlog), Scrum Master (facilita el marco, elimina impedimentos) y Developers (construyen el incremento) |
| Eventos de Scrum (5) | Sprint (caja de tiempo fija de 1 a 4 semanas), Sprint Planning, Daily Scrum (15 min), Sprint Review y Sprint Retrospective |
| Artefactos de Scrum (3) | Product Backlog, Sprint Backlog e Incremento (con Definition of Done) |
| Kanban | Tablero visual de flujo continuo, limitación explícita del trabajo en curso (WIP) y medición de Lead Time / Cycle Time |
| CI / CD | Integración Continua (build + tests automáticos en cada commit), Entrega Continua (listo para producción) y Despliegue Continuo (automático a producción). Herramientas: Jenkins, GitHub Actions, GitLab CI, SonarQube |

### Trampas típicas del tribunal INAP
- El Product Owner es el responsable del Product Backlog y de maximizar el valor (NO el Scrum Master).
- En Scrum un Sprint tiene duración fija (máximo 1 mes) y no se alarga si no da tiempo.

### Preguntas oficiales reales INAP 2019-2025 (16 preguntas)
1. **[2025]** ¿Cuál de los siguientes NO es un producto orientado a las pruebas de software?
   - **Respuesta correcta:** OneTrust.
   - **Clave:** Pregunta oficial #56 (TAI LI 2025 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
2. **[2025]** En el contexto de una plataforma de desarrollo colaborativo, ¿qué describe mejor una “pull request”?
   - **Respuesta correcta:** Una propuesta para fusionar un conjunto de cambios de una rama en otra.
   - **Clave:** Pregunta oficial #57 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Una propuesta para fusionar un conjunto de cambios de una rama en otra.» (repasar Tema III.9 en el Manual).
3. **[2025]** Señala la respuesta correcta acerca de las pruebas de software:
   - **Respuesta correcta:** Las pruebas de regresión comprueban que los cambios sobre un componente de un sistema de información no introducen un comportamiento no deseado o errores adicionales en otros componentes no modificados.
   - **Clave:** Pregunta oficial #58 (TAI LI 2025 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
4. **[2025]** ¿Qué significan las siglas que dan nombre a una matriz RACI?
   - **Respuesta correcta:** Responsible, Accountable, Consulted, Informed.
   - **Clave:** Pregunta oficial #51 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Responsible, Accountable, Consulted, Informed.».
5. **[2025]** En Git, ¿qué significa el estado 'Staged'?
   - **Respuesta correcta:** Que los cambios han sido marcados para ser incluidos en el próximo 'commit'.
   - **Clave:** Pregunta oficial #55 (TAI LI 2025 extraordinario). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
6. **[2025]** En Git, ¿qué comando se utiliza para guardar en el repositorio local una instantánea de los cambios previamente preparados?
   - **Respuesta correcta:** git commit
   - **Clave:** Pregunta oficial #56 (TAI LI 2025 extraordinario). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
7. **[2025]** De acuerdo con la Guía de Scrum, ¿cuál de los siguientes es uno de los roles que compone el Equipo de Scrum?
   - **Respuesta correcta:** Scrum Master.
   - **Clave:** Pregunta oficial #57 (TAI LI 2025 extraordinario). Clave: Ágiles/CI-CD: Scrum (PO, SM, Developers; Sprint 1–4 sem.); Kanban limita WIP; CI/CD automatiza build, pruebas y despliegue.
8. **[2024]** ¿Cuál de las siguientes opciones se utilizan para el control de versiones?
   - **Respuesta correcta:** GitLab, GitHub y Apache Subversion.
   - **Clave:** Pregunta oficial #53 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «GitLab, GitHub y Apache Subversion.» (repasar Tema III.9 en el Manual).
9. **[2024]** Según establece Métrica V3, en la construcción de un sistema de información, las pruebas que permiten verificar que los componentes o subsistemas interactúan correctamente a través de sus interfaces, tanto internas como externas, cubren la funcionalidad establecida y se ajustan a los requisitos especificados en las verificaciones correspondientes son:
   - **Respuesta correcta:** Pruebas de integración.
   - **Clave:** Pregunta oficial #54 (TAI LI 2024 modelo A). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
10. **[2023]** Según METRICA v3, ¿qué tipo de pruebas son las que tienen como objetivo verificar el correcto ensamblaje entre los distintos componentes para comprobar que interactúan correctamente a través de sus interfaces, cubren la funcionalidad establecida y se ajustan a los requisitos no funcionales especificados?
   - **Respuesta correcta:** Pruebas de integración.
   - **Clave:** Pregunta oficial #58 (TAI LI 2023 (OEP 2020-2022)). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
11. **[2023]** Según establece METRICA v3, ¿qué participantes están presentes en la tarea de “Elaboración de los Manuales de Usuario”?
   - **Respuesta correcta:** Equipo de Proyecto.
   - **Clave:** Pregunta oficial #59 (TAI LI 2023 (OEP 2020-2022)). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
12. **[2023]** ¿Cuál de las siguientes herramientas NO es un software para el control de versiones?
   - **Respuesta correcta:** JMeter
   - **Clave:** Pregunta oficial #60 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «JMeter» (repasar Tema III.9 en el Manual).
13. **[2019]** Indique la definición correcta en referencia a los diagramas de flujo de datos de Métrica v3:
   - **Respuesta correcta:** Proceso de control: representa procesos que coordinan y sincronizan las actividades de otros procesos del diagrama de flujo de datos.
   - **Clave:** Pregunta oficial #35 (TAI LI 2019). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
14. **[2019]** Según Métrica v3, ¿qué tipo de pruebas consiste en determinar que los tiempos de respuesta están dentro de los intervalos establecidos en las especificaciones del sistema?
   - **Respuesta correcta:** Pruebas de rendimiento.
   - **Clave:** Pregunta oficial #55 (TAI LI 2019). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
15. **[2019]** En el software para control de versiones GIT, hacer un 'commit' es:
   - **Respuesta correcta:** La acción de almacenar una nueva instantánea (snapshot) del estado del proyecto en el historial de GIT.
   - **Clave:** Pregunta oficial #56 (TAI LI 2019). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
16. **[2019]** Señale cuál de las siguientes herramientas de software libre se utiliza para realizar pruebas de carga y de estrés, permitiendo simular escenarios de concurrencia de usuarios:
   - **Respuesta correcta:** JMeter
   - **Clave:** Pregunta oficial #57 (TAI LI 2019). Clave: Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación.
