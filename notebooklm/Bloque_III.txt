# TAI 2027 · Bloque III: Desarrollo de Sistemas (Temas 1 a 9)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema III.1: Modelización de datos: entidades, atributos y relaciones; diseño lógico y físico; modelo relacional y normalización

Fases del diseño de bases de datos; modelo Entidad/Relación y su extensión (Métrica v3): entidades, atributos, relaciones, cardinalidades, entidades débiles y jerarquías; paso al modelo relacional; álgebra relacional; dependencias funcionales y formas normales; anomalías; desnormalización y diseño físico.

### Ideas clave para el examen
- Diseño de BD: conceptual (E/R, independiente del SGBD) → lógico (modelo relacional) → físico (índices, particiones, almacenamiento).
- Cardinalidad de una relación: 1:1, 1:N o N:M; cardinalidad mínima/máxima (participación) de cada entidad: (0,1), (1,1), (0,N), (1,N).
- N:M → nueva tabla con las claves de ambas; 1:N → clave ajena en el lado N.
- 1FN atómicos · 2FN sin dependencias parciales · 3FN sin dependencias transitivas · FNBC todo determinante es clave candidata.
- Anomalías que evita la normalización: de inserción, de modificación (actualización) y de borrado.

### Normativa y referencias oficiales
- Métrica v3 · Técnicas y prácticas (PAe) (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html)
- P. Chen (1976): The Entity-Relationship Model
- E. F. Codd (1970): A Relational Model of Data (https://dl.acm.org/doi/10.1145/362384.362685)

### 1. Proceso de diseño de una base de datos
En Métrica v3 el modelo conceptual de datos se elabora en el proceso ASI (Análisis del Sistema de Información) y el modelo físico de datos en el DSI (Diseño del Sistema de Información). Las técnicas de «Modelo Entidad/Relación extendido» y «Normalización» forman parte de su catálogo de técnicas.

| Fase | Resultado | Herramientas |
| --- | --- | --- |
| Análisis de requisitos | Qué datos y procesos necesita la organización | Entrevistas, catálogo de requisitos |
| Diseño conceptual | Esquema conceptual independiente del SGBD | Modelo Entidad/Relación (extendido) |
| Diseño lógico | Esquema lógico en el modelo del SGBD elegido | Modelo relacional, reglas de transformación y normalización |
| Diseño físico | Estructuras de almacenamiento y métodos de acceso | Índices, particionamiento, agrupamiento (clusters), espacios de tablas, desnormalización controlada |

### 2. El modelo Entidad/Relación
| Elemento | Definición | Representación |
| --- | --- | --- |
| Entidad | Objeto real o abstracto de interés para la organización del que se desea guardar información (ALUMNO, CURSO) | Rectángulo |
| Entidad débil | Su existencia depende de otra entidad (dependencia en existencia) y, a veces, también su identificación (dependencia en identificación). Ej.: LÍNEA de una FACTURA | Rectángulo doble |
| Atributo | Propiedad o característica de una entidad o relación. Tipos: simple o compuesto, monovaluado o multivaluado, obligatorio u opcional, almacenado o derivado (calculable) | Elipse u óvalo (el derivado, discontinuo; el multivaluado, doble) |
| Dominio | Conjunto de valores que puede tomar un atributo | — |
| Identificador (clave) | Atributo o conjunto mínimo de atributos que distingue cada ocurrencia de la entidad; puede haber identificadores alternativos | Subrayado |
| Relación (interrelación) | Asociación entre entidades. Grado: número de entidades que participan (unaria o reflexiva, binaria, ternaria…) | Rombo |
| Cardinalidad de la relación | Número máximo de ocurrencias relacionadas: 1:1, 1:N, N:M | Etiqueta en el rombo |
| Cardinalidad de participación | Mínimo y máximo de ocurrencias de una entidad que participan en la relación: (0,1), (1,1), (0,N), (1,N). Mínimo 0 = participación opcional; mínimo 1 = obligatoria | Pares (mín, máx) junto a la entidad |

- Un atributo es una propiedad de una entidad o de una relación (las relaciones N:M suelen tener atributos propios, como la NOTA en ALUMNO-ASIGNATURA).
- Las relaciones reflexivas (unarias) asocian una entidad consigo misma (EMPLEADO dirige a EMPLEADO).

### 3. Modelo E/R extendido (Métrica v3)
- Generalización/especialización (jerarquía «es un»): un supertipo (PERSONA) y subtipos (EMPLEADO, CLIENTE) que heredan sus atributos. Puede ser total (toda ocurrencia del supertipo pertenece a algún subtipo) o parcial, y exclusiva o disjunta (pertenece a un solo subtipo) o solapada (puede pertenecer a varios).
- Agregación: una relación se trata como una entidad para poder relacionarla con otras.
- Restricciones entre relaciones: exclusividad (una ocurrencia participa en una relación o en otra, no en ambas), inclusión, exclusión e inclusividad.
- Métrica v3 denomina «cardinalidad» al número de ocurrencias de una entidad que pueden participar en la relación con una ocurrencia de la otra, y «tipo de correspondencia» al máximo de ocurrencias en cada sentido (1:1, 1:N, N:M).

### 4. El modelo relacional
- Propuesto por E. F. Codd (IBM, 1970). Los datos se organizan en relaciones (tablas); cada relación tiene un esquema (nombre y atributos con sus dominios) y una extensión (conjunto de tuplas).
- Propiedades de una relación: no hay tuplas duplicadas, el orden de tuplas y atributos no es significativo y cada valor es atómico (1FN).
- Grado: número de atributos (columnas). Cardinalidad: número de tuplas (filas). Una tabla de 4 columnas y 7 filas tiene grado 4 y cardinalidad 7.
- Claves: superclave; clave candidata (superclave mínima); clave primaria (la candidata elegida, no admite nulos: integridad de entidad); claves alternativas; clave ajena o foránea (atributo que referencia la clave primaria de otra relación: integridad referencial; puede ser nula y repetirse).
- Acciones ante borrado o modificación de la tupla referenciada: NO ACTION/RESTRICT (se impide), CASCADE (se propaga), SET NULL y SET DEFAULT.
- Valor nulo: ausencia de valor (desconocido o no aplicable); se trata con lógica de tres valores.

### 5. Transformación del modelo E/R al relacional
| Elemento del E/R | Transformación |
| --- | --- |
| Entidad | Tabla con sus atributos; el identificador pasa a clave primaria |
| Atributo multivaluado | Tabla aparte con la clave de la entidad y el atributo |
| Atributo compuesto | Se descompone en sus atributos simples |
| Relación 1:N | La clave primaria del lado 1 se propaga como clave ajena a la tabla del lado N (los atributos de la relación también) |
| Relación 1:1 | Propagación de clave en uno de los sentidos (normalmente hacia la entidad con participación obligatoria) o fusión en una tabla si ambas son obligatorias |
| Relación N:M | Nueva tabla cuya clave primaria combina las claves de las entidades participantes, más los atributos de la relación |
| Relación ternaria | Nueva tabla con las claves de las tres entidades |
| Entidad débil | Tabla cuya clave incluye la clave de la entidad fuerte (si hay dependencia en identificación) |
| Jerarquía | Tres opciones: una sola tabla con todos los atributos y un discriminador; una tabla por subtipo; o una tabla para el supertipo y otra por subtipo con la misma clave |

### 6. Álgebra y cálculo relacional
Operadores primitivos: selección, proyección, unión, diferencia, producto cartesiano y renombrado; el resto (intersección, join, división) se derivan de ellos. El cálculo relacional (de tuplas o de dominios) es declarativo y tiene la misma potencia expresiva (completitud relacional).

| Operador | Resultado | Equivalente SQL |
| --- | --- | --- |
| Selección σ | Tuplas que cumplen una condición (filas) | WHERE |
| Proyección π | Atributos indicados (columnas), sin duplicados | SELECT DISTINCT columnas |
| Unión ∪, diferencia −, intersección ∩ | Operan sobre relaciones compatibles (mismo grado y dominios) | UNION, EXCEPT/MINUS, INTERSECT |
| Producto cartesiano × | Todas las combinaciones de tuplas | CROSS JOIN |
| Combinación (join) ⋈ | Producto + selección por una condición; natural: igualdad de atributos comunes | JOIN … ON |
| División ÷ | Tuplas relacionadas con TODAS las de otra relación | NOT EXISTS anidados |
| Renombrado ρ | Cambia nombres | AS |

### 7. Dependencias funcionales y formas normales
Hay dependencia funcional X → Y cuando cada valor de X determina un único valor de Y. Es completa si Y depende de todo X y no de una parte; es transitiva si X → Z y Z → Y (sin que Z → X). La normalización descompone las relaciones para eliminar redundancias y anomalías sin perder información ni dependencias.

| Forma normal | Condición | Ejemplo de violación |
| --- | --- | --- |
| 1FN | Todos los atributos son atómicos; no hay grupos repetitivos | Una columna TELÉFONOS con varios números |
| 2FN | 1FN y cada atributo no clave depende de la clave completa (no hay dependencias parciales). Solo puede violarse con claves compuestas | En (alumno, asignatura) → nota, nombre_alumno depende solo de alumno |
| 3FN | 2FN y ningún atributo no clave depende transitivamente de la clave | empleado → departamento → nombre_departamento |
| FNBC (Boyce-Codd) | Todo determinante (atributo del que otro depende) es clave candidata. Más estricta que la 3FN | Determinantes que no son clave en relaciones con claves candidatas solapadas |
| 4FN | FNBC y sin dependencias multivaluadas no triviales | Profesor con varias asignaturas y varios idiomas independientes en la misma tabla |
| 5FN | Sin dependencias de combinación (join) que no se deriven de las claves | Casos de descomposición en tres o más proyecciones |

- Anomalías de una relación no normalizada: de inserción (no se puede guardar un dato sin otro), de modificación o actualización (hay que cambiar el mismo dato en varias filas) y de borrado (al borrar una fila se pierde información de otro hecho).
- Desnormalización: en el diseño físico se puede reintroducir redundancia controlada para mejorar el rendimiento (lecturas frecuentes, data warehouses). Métrica v3 la recoge al optimizar el modelo físico.

### 8. Diseño físico
- Índices: estructuras (normalmente árboles B+) que aceleran las búsquedas a costa de espacio y de lentitud en inserciones y actualizaciones. Índice primario (sobre la clave), secundarios, únicos, compuestos (orden de columnas relevante), agrupados (clustered: ordenan físicamente la tabla) y de mapa de bits (bitmap: columnas de baja cardinalidad, entornos analíticos).
- Particionamiento: horizontal (por rangos de filas, listas o hash) o vertical (por columnas).
- Otros: vistas materializadas, espacios de tablas, tamaño de bloque, réplicas e índices de texto completo.
- Integridad: restricciones NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY y CHECK; disparadores para reglas complejas (tema III.3).

### Trampas típicas del tribunal INAP
- Un atributo puede pertenecer a una entidad o a una RELACIÓN (no solo a entidades).
- Grado = número de atributos; cardinalidad = número de tuplas. En el E/R, «grado» de una relación es el número de entidades que participan.
- La 2FN solo puede incumplirse cuando la clave primaria es compuesta.
- Toda relación en FNBC está en 3FN, pero no al revés.
- Una relación N:M siempre genera una tabla nueva; una 1:N, una clave ajena en el lado N.
- La proyección elimina duplicados en el álgebra relacional (en SQL hay que poner DISTINCT).
- Entidad débil: dependencia en existencia (siempre) y, a veces, en identificación.
- La desnormalización es una decisión de diseño FÍSICO para ganar rendimiento.
- Jerarquía total/parcial se refiere a la cobertura; exclusiva/solapada, a si una ocurrencia puede estar en varios subtipos.

### Preguntas oficiales reales INAP 2019-2025 (37 preguntas)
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
12. **[2023]** Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son:
   - **Respuesta correcta:** Lecturas hundidas.
   - **Clave:** Las anomalías de concurrencia son las lecturas sucias, las lecturas no repetibles y las lecturas fantasma. Las «lecturas hundidas» no existen.
13. **[2019]** Una tabla se encuentra en Tercera Forma Normal (3FN) si:
   - **Respuesta correcta:** Está en 2FN y no existe ninguna dependencia transitiva de atributos no principales respecto de las claves.
   - **Clave:** Una tabla está en 3FN si está en 2FN y ningún atributo no principal depende transitivamente de la clave. La a) define la 2FN y la c), la 5FN.
14. **[2019]** Según Métrica v3, en la teoría de la normalización se define el término de Dependencia Funcional como:
   - **Respuesta correcta:** Un atributo Y se dice que depende funcionalmente de otro X si, y sólo si, a cada valor de X le corresponde un único valor de Y.
   - **Clave:** Y depende funcionalmente de X si a cada valor de X le corresponde un único valor de Y (X → Y). La a) describe la dependencia funcional completa y la c), la transitiva.
15. **[2018]** Según Métrica v3, en el modelo Entidad/Relación extendido las relaciones se definen por:
   - **Respuesta correcta:** Cardinalidad, nombre, tipo de correspondencia.
   - **Clave:** Según la plantilla oficial, en el modelo E/R extendido de Métrica v3 las relaciones se definen por su cardinalidad, su nombre y su tipo de correspondencia.
16. **[2018]** En un Diagrama de Flujo de Datos (DFD), indique cuál de las siguientes afirmaciones es FALSA:
   - **Respuesta correcta:** Un almacén no puede aparecer varias veces en el diagrama.
   - **Clave:** En un DFD un almacén sí puede repetirse en el diagrama para mejorar su legibilidad.
17. **[2018]** Señale la INCORRECTA con respecto a la comprobación de la consistencia de un DFD resultado de una explosión:
   - **Respuesta correcta:** Las entidades externas deben descomponerse en cada explosión del DFD al igual que el resto de los elementos.
   - **Clave:** Las entidades externas no se descomponen en las explosiones; solo se descomponen los procesos.
18. **[2018]** En la teoría de normalización cuando una relación puede ser reconstruida sin pérdida de información a partir de una combinación de algunas de sus proyecciones se dice que tiene una:
   - **Respuesta correcta:** Dependencia de reunión.
   - **Clave:** La dependencia de reunión (base de la 5FN) se da cuando la relación puede reconstruirse sin pérdida a partir de algunas de sus proyecciones.
19. **[2018]** En el contexto del modelo relacional, ¿qué regla de integridad determina que los atributos de la clave primaria de una relación no puedan tener valores nulos?
   - **Respuesta correcta:** Integridad de entidad.
   - **Clave:** La integridad de entidad impide valores nulos en la clave primaria; la referencial exige que las claves ajenas apunten a valores existentes.
20. **[2025]** En una entidad de base de datos con 4 columnas y 7 filas:
   - **Respuesta correcta:** El grado es 4 y la cardinalidad 7.
   - **Clave:** En el modelo relacional, el grado es el número de atributos (columnas) y la cardinalidad, el número de tuplas (filas).
21. **[2025]** Un atributo representado con una elipse discontinua en un diagrama entidad-relación significa que es un atributo:
   - **Respuesta correcta:** Derivado.
   - **Clave:** En la notación E/R de Chen, la elipse discontinua representa un atributo derivado y la elipse doble, uno multivaluado; el atributo clave va subrayado.
22. **[2025]** En una base de datos relacional, la regla de integridad referencial establece que:
   - **Respuesta correcta:** Todo valor no nulo de la clave ajena debe existir en la clave referenciada.
   - **Clave:** La integridad referencial exige que todo valor no nulo de una clave ajena exista como valor de la clave referenciada en la otra tabla.
23. **[2024]** De acuerdo con Métrica v3, en el Modelo Entidad/Relación Extendido, ¿cuál es el término que representa la participación en la relación de cada una de las entidades afectadas?
   - **Respuesta correcta:** Cardinalidad.
   - **Clave:** En Métrica v3, la cardinalidad de una entidad en una relación indica su participación (mínima y máxima). El tipo de correspondencia es el número máximo de ocurrencias relacionadas (1:1, 1:N o N:M).
24. **[2024]** En CSS3, ¿cuál de las siguientes unidades de medida NO es relativa?
   - **Respuesta correcta:** Q
   - **Clave:** Q (cuartos de milímetro) es una unidad absoluta de CSS, como cm, mm, in, pt, pc y px. vw, ex y ch son relativas.
25. **[2024]** Señale la respuesta correcta sobre la normalización de bases de datos en Métrica v3:
   - **Respuesta correcta:** Una entidad está en 2FN si está en 1FN y todos los atributos que no forman parte de las claves candidatas tienen dependencia funcional completa respecto de éstas.
   - **Clave:** 2FN: estar en 1FN y que los atributos no clave tengan dependencia funcional completa de las claves candidatas. Depender «a través de otro atributo» es una dependencia transitiva, la 1FN prohíbe los grupos repetitivos y toda relación en 3FN está también en 2FN y 1FN.
26. **[2022]** Según describe METRICA v3 referente al Modelo Entidad/Relación Extendido, el número máximo de ocurrencias de cada tipo de entidad que pueden intervenir en una ocurrencia de la relación que se está tratando se llama:
   - **Respuesta correcta:** Tipo de correspondencia.
   - **Clave:** En el modelo E/R de Métrica v3, el tipo de correspondencia es el número máximo de ocurrencias de cada entidad que pueden intervenir en una ocurrencia de la relación (1:1, 1:N, N:M). La cardinalidad indica el mínimo y el máximo de una entidad respecto a la otra.
27. **[2022]** Señale la respuesta correcta relativa al Modelo Entidad/Relación Extendido según establece METRICA v3:
   - **Respuesta correcta:** La entidad es aquel objeto, real o abstracto, acerca del cual se desea almacenar información en la base de datos.
   - **Clave:** En el modelo E/R extendido de Métrica v3, una entidad es un objeto, real o abstracto, sobre el que se quiere almacenar información. Cada atributo se define sobre un único dominio y el dominio tiene existencia propia.
28. **[2022]** Relacionado con las bases de datos, cuál es el significado del término CRUD:
   - **Respuesta correcta:** Create, Read, Update and Delete.
   - **Clave:** CRUD son las cuatro operaciones básicas sobre datos: Create, Read, Update y Delete. En SQL corresponden a INSERT, SELECT, UPDATE y DELETE.
29. **[2019]** Entre las restricciones aplicables al modelo relacional de datos, "la integridad de la entidad" hace referencia a que:
   - **Respuesta correcta:** Una clave primaria no puede ser nula, ni ninguno de los atributos que la componen.
   - **Clave:** La integridad de entidad exige que ningún atributo de la clave primaria sea nulo. La regla de integridad referencial es la que se refiere a las claves ajenas.
30. **[2019]** Según Métrica v3, en un diagrama de flujo de datos, ¿qué componente representa una funcionalidad que tiene que llevar a cabo el sistema para transformar o manipular datos?
   - **Respuesta correcta:** Proceso.
   - **Clave:** En un DFD, el proceso transforma los datos de entrada en datos de salida. Las entidades externas son el origen o el destino de los datos y los almacenes, datos en reposo.
31. **[2019]** En diseño de bases de datos, al conjunto de valores que puede tomar un atributo se le denomina:
   - **Respuesta correcta:** Dominio
   - **Clave:** El dominio es el conjunto de valores válidos que puede tomar un atributo.
32. **[2019]** ¿Cuál es uno de los motivos para aplicar la desnormalización en una base de datos?
   - **Respuesta correcta:** Mejorar el rendimiento.
   - **Clave:** La desnormalización introduce redundancia de forma controlada para mejorar el rendimiento de las consultas, porque evita joins. A cambio aumentan el tamaño y el riesgo de anomalías.
33. **[2019]** Indique cuál de las siguientes NO es una de las Reglas de Codd:
   - **Respuesta correcta:** Regla de la inserción, actualización y supresión de bajo nivel.
   - **Clave:** La regla 7 de Codd es la de inserción, actualización y borrado de alto nivel (sobre conjuntos de filas), no de bajo nivel. Las demás opciones sí son reglas de Codd.
34. **[2018]** Respecto a la descomposición en niveles de un DFD podemos decir que:
   - **Respuesta correcta:** El diagrama de contexto es el nivel más alto y delimita la frontera entre el sistema y el mundo exterior.
   - **Clave:** Los DFD se descomponen de arriba abajo (top-down): el diagrama de contexto (nivel 0) es el más alto y delimita la frontera del sistema con las entidades externas, y cada nivel siguiente detalla los procesos del anterior hasta los procesos primitivos.
35. **[2018]** Según Métrica v3, en el modelo Entidad/Relación extendido las relaciones se definen por:
   - **Respuesta correcta:** Cardinalidad, nombre, tipo de correspondencia.
   - **Clave:** Según la plantilla oficial, en el modelo E/R extendido de Métrica v3 las relaciones se definen por su cardinalidad, su nombre y su tipo de correspondencia.
36. **[2018]** En un diagrama de flujo de datos, una entidad externa:
   - **Respuesta correcta:** Representa un ente ajeno al sistema que proporciona o recibe información del mismo. Puede hacer referencia a departamentos, personas, máquinas, recursos u otros sistemas.
   - **Clave:** Una entidad externa es algo ajeno al sistema (persona, departamento, otro sistema) que envía o recibe información. La a) describe un almacén, la b) un proceso y la c), un proceso de control.
37. **[2018]** Según Métrica v3, en el diagrama entidad relación extendido, para representar una jerarquía con subtipos que pueden solaparse, en el triángulo invertido hay que incluir el texto:
   - **Respuesta correcta:** O
   - **Clave:** Según la plantilla oficial, en la notación de Métrica v3 la jerarquía con subtipos que pueden solaparse se indica con una «O» (overlapping, solapada) dentro del triángulo invertido. Los subtipos exclusivos (disjuntos) se marcan de otra forma.

## Tema III.2: Lenguajes de programación: tipos de datos, operadores, estructuras de control, recursividad, subprogramas y estructura de un programa

Clasificación de los lenguajes (generaciones, paradigmas, nivel, traducción y tipado), tipos de datos simples y estructurados, operadores y precedencia, estructuras de control, subprogramas y paso de parámetros, recursividad, ámbito y gestión de memoria, estructura de un programa, programación estructurada y diseño modular (acoplamiento y cohesión), con ejemplos en Java, C/C++ y Python.

### Ideas clave para el examen
- Generaciones: 1.ª máquina · 2.ª ensamblador · 3.ª alto nivel (C, C++, Java, Python) · 4.ª orientados a problema (SQL) · 5.ª lógicos/IA (Prolog).
- Compilador: traduce todo antes de ejecutar. Intérprete: traduce y ejecuta sentencia a sentencia. Java y C# compilan a código intermedio (bytecode, CIL) que ejecuta una máquina virtual con JIT.
- Paso por valor (copia) frente a paso por referencia (dirección).
- do…while se ejecuta al menos una vez; while, cero o más veces.
- Acoplamiento: mejor el de datos y peor el de contenido; el común comparte datos globales. Cohesión: mejor la funcional, peor la coincidental.

### Normativa y referencias oficiales
- ISO/IEC 9899 (C), ISO/IEC 14882 (C++), Java Language Specification (https://docs.oracle.com/javase/specs/)
- Documentación oficial de Python (https://docs.python.org/es/3/)

### 1. Clasificación de los lenguajes
| Criterio | Tipos |
| --- | --- |
| Generación | 1GL lenguaje máquina (binario) · 2GL ensamblador (mnemotécnicos) · 3GL alto nivel imperativos (Fortran, COBOL, C, Pascal, C++, Java, Python) · 4GL orientados al problema, declarativos (SQL, generadores de informes) · 5GL basados en restricciones y lógica (Prolog) |
| Paradigma | Imperativo o procedural (C, Pascal), orientado a objetos (Java, C#, Smalltalk), funcional (Haskell, Lisp, Erlang, F#), lógico (Prolog), declarativo (SQL, HTML), orientado a eventos y multiparadigma (C++, Python, JavaScript, Kotlin, Scala) |
| Nivel | Bajo nivel (cercanos al hardware) y alto nivel (cercanos al lenguaje humano) |
| Traducción | Compilados (C, C++, Go, Rust), interpretados (Python, JavaScript, PHP en su forma clásica) y mixtos con código intermedio y máquina virtual (Java → bytecode en la JVM; C# → CIL en el CLR), normalmente con compilación JIT |
| Tipado | Estático (los tipos se comprueban al compilar: Java, C, C#) o dinámico (en ejecución: Python, JavaScript); fuerte (no hay conversiones implícitas inseguras: Python, Java) o débil (JavaScript, C) |

- Proceso de compilación: análisis léxico (tokens), sintáctico (árbol), semántico (tipos), generación de código intermedio, optimización y generación de código objeto; el enlazador (linker) une los módulos y bibliotecas y genera el ejecutable.
- Errores: de compilación (sintaxis, tipos), de ejecución (división por cero, desbordamiento, null) y lógicos (el programa funciona pero da un resultado incorrecto).

### 2. Tipos de datos
| Categoría | Ejemplos | Notas |
| --- | --- | --- |
| Simples o primitivos | Enteros (byte 8 bits, short 16, int 32, long 64 en Java), reales (float 32, double 64), carácter (char: 16 bits Unicode en Java, 8 bits en C), lógico (boolean/bool) | En Java los tipos primitivos tienen tamaño fijo en todas las plataformas |
| Enumerados | enum Color { ROJO, VERDE } | Conjunto finito de valores con nombre |
| Estructurados homogéneos | Vector o array (unidimensional), matriz (bidimensional), cadena (string) | Elementos del mismo tipo, en posiciones consecutivas de memoria y acceso por índice (desde 0 en C, Java y Python) |
| Estructurados heterogéneos | Registro (struct en C, record en Pascal y Java), clase, tupla | Campos de distinto tipo |
| Punteros y referencias | int *p en C; referencias a objetos en Java | Guardan direcciones de memoria |
| Colecciones dinámicas | Listas, conjuntos, diccionarios o mapas | Tamaño variable (ArrayList, HashMap, list, dict) |

- Variables y constantes: una variable tiene nombre, tipo, valor, ámbito y tiempo de vida; las constantes no cambian (final en Java, const en C/C++).
- Conversión de tipos: implícita o promoción (int → long) y explícita o cast ((int) 3.7 = 3, trunca).
- Declaración de arrays: en Java int[] v = new int[10]; o int[] v = {1, 2, 3}; en C int v[] = {1, 2, 3}; (el compilador calcula el tamaño); en Python las listas son dinámicas: v = [1, 2, 3].

### 3. Operadores y expresiones
Precedencia habitual (de mayor a menor): paréntesis, unarios (!, ++, −−), multiplicativos (* / %), aditivos (+ −), desplazamientos, relacionales, igualdad, AND de bits, XOR, OR de bits, AND lógico (&&), OR lógico (||), ternario y asignación. Ejemplo: con a=1, b=2, c=3, d=1, la expresión (a == d) && (b < c) es true.

| Tipo | Operadores (sintaxis C/Java) | Observaciones |
| --- | --- | --- |
| Aritméticos | +  −  *  /  % (resto) | Entre enteros, / es división entera (7/2 = 3); en Python // es la entera y / la real |
| Incremento | ++ y −− | Prefijo (++i: incrementa y luego usa) o sufijo (i++: usa y luego incrementa) |
| Relacionales | ==  !=  <  >  <=  >= | Devuelven un booleano. En Java, == entre objetos compara referencias; para el contenido, equals() |
| Lógicos | && (y), // (o), ! (no) | Evaluación en cortocircuito: si el primer operando decide, no se evalúa el segundo |
| A nivel de bits | & (AND), / (OR), ^ (XOR), ~ (NOT), << y >> (desplazamientos) | En Java 6 ^ 3 = 5 (110 XOR 011 = 101); el operador de potencia NO es ^ (en Python es **) |
| Asignación | =  +=  −=  *=  /= | a += 2 equivale a a = a + 2 |
| Condicional (ternario) | condición ? valor1 : valor2 | Expresión que devuelve un valor |

### 4. Estructuras de control (programación estructurada)
Teorema de Böhm-Jacopini (1966): todo algoritmo puede expresarse con solo tres estructuras: secuencia, selección e iteración. La programación estructurada evita el salto incondicional (goto).

| Estructura | Formas | Comportamiento |
| --- | --- | --- |
| Secuencial | Instrucciones una tras otra | Ejecución en orden |
| Selectiva o condicional | if, if-else, if-else if; switch/case (selección múltiple) | En switch, sin break se «cae» al caso siguiente |
| Repetitiva: while | while (cond) { … } | Evalúa la condición ANTES: puede ejecutarse 0 veces |
| Repetitiva: do…while | do { … } while (cond); | Evalúa DESPUÉS: se ejecuta al menos 1 vez |
| Repetitiva: for | for (inicio; condición; incremento); for-each (for (x : lista) en Java, for x in lista en Python) | Número de iteraciones conocido |
| Control de bucles | break (sale del bucle), continue (salta a la siguiente iteración), return | — |

### 5. Subprogramas y paso de parámetros
- Subprograma: bloque de código con nombre que resuelve una tarea y puede reutilizarse. Función: devuelve un valor. Procedimiento: no devuelve valor (en C/Java, función void). En POO se llaman métodos.
- Parámetros formales (en la definición) y reales o argumentos (en la llamada).
- Paso por valor: el subprograma recibe una copia; los cambios no afectan al original. Paso por referencia: recibe la dirección de la variable; los cambios sí afectan. En C se simula con punteros; en C++ existen referencias (int &x); en Java TODO se pasa por valor, pero el valor de una variable objeto es una referencia (se puede modificar el objeto, no reasignar la variable del llamador).
- Sobrecarga: varias funciones con el mismo nombre y distinta lista de parámetros en el mismo ámbito (C++, Java, C#). Se resuelve en compilación.
- Ámbito (scope): local (dentro del bloque o función), global y de clase. Tiempo de vida: automático (pila), estático y dinámico (montículo o heap, con new/malloc).
- Gestión de memoria: manual (malloc/free en C, new/delete en C++) o automática con recolector de basura (Java, C#, Python). Fugas de memoria y punteros colgantes son errores típicos de la gestión manual.

### 6. Recursividad
- Un subprograma es recursivo cuando se llama a sí mismo directa o indirectamente. Necesita un caso base (que termina sin recursión) y un caso recursivo que se acerque al caso base.
- Ejemplo: factorial(n) = 1 si n = 0; n · factorial(n − 1) si n > 0. Fibonacci recursivo ingenuo tiene coste exponencial; con memoización, lineal.
- Cada llamada ocupa un marco en la pila de llamadas; una recursión sin caso base provoca desbordamiento de pila (StackOverflowError en Java).
- Recursividad de cola: la llamada recursiva es la última operación; algunos compiladores la optimizan como un bucle. Toda recursión puede transformarse en iteración (usando una pila explícita).

### 7. Estructura de un programa y diseño modular
| Acoplamiento (de peor a mejor) | Descripción |
| --- | --- |
| De contenido | Un módulo accede o modifica el interior de otro |
| Común | Varios módulos comparten una estructura de datos GLOBAL |
| Externo | Comparten un formato o protocolo impuesto externamente |
| De control | Un módulo pasa a otro un indicador que controla su lógica |
| De marca o estampado | Se pasa una estructura de datos completa de la que solo se usa una parte |
| De datos | Solo se pasan los parámetros elementales necesarios (el deseable) |

- Estructura típica: cabecera o declaración del paquete/módulo, importaciones de bibliotecas, declaraciones de constantes, tipos y variables globales, subprogramas y programa principal (main en C, C++ y Java; en Python, el bloque if __name__ == "__main__").
- Ejemplo Java: package; import; public class Programa { public static void main(String[] args) { … } }.
- Diseño modular: dividir el sistema en módulos con alta cohesión y bajo acoplamiento, ocultación de información y una interfaz bien definida.

### 8. Cohesión y lenguajes más preguntados
- Cohesión (de mejor a peor): funcional (el módulo hace una sola tarea), secuencial, comunicacional, procedimental, temporal, lógica y coincidental (elementos sin relación).
- C: imperativo y de bajo/medio nivel; punteros; sin clases. C++: C con orientación a objetos, plantillas (templates), sobrecarga de operadores y herencia múltiple. Ambos son lenguajes de tercera generación.
- Java: orientado a objetos, compilado a bytecode, «escribe una vez, ejecuta en cualquier lugar», recolector de basura, sin herencia múltiple de clases (sí de interfaces). La concatenación masiva de cadenas en bucles debe hacerse con StringBuilder (String es inmutable).
- Python: interpretado, tipado dinámico y fuerte, sangrado significativo, listas, tuplas (inmutables), diccionarios y conjuntos; muy usado en datos e IA (NumPy, pandas, scikit-learn, TensorFlow, PyTorch).
- JavaScript: lenguaje de script del navegador y del servidor (Node.js), tipado dinámico y débil; no tiene relación con Java (tema III.7).

### Trampas típicas del tribunal INAP
- C++ es un lenguaje de TERCERA generación (no de segunda).
- Bytecode es código intermedio, no código máquina binario nativo.
- En Java, ^ es XOR: 6 ^ 3 = 5 (no 216).
- do…while siempre se ejecuta al menos una vez.
- Java pasa siempre por valor (también las referencias a objetos).
- Acoplamiento común = datos globales compartidos; de contenido = el peor.
- Cohesión funcional es la mejor; coincidental la peor.
- La sobrecarga se resuelve en compilación; la sobrescritura (polimorfismo), en ejecución.
- int vector2[] = {1,2,3}; es una declaración CORRECTA en C/C++.
- Un array almacena datos homogéneos en posiciones consecutivas de memoria.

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
19. **[2024]** Suponga el siguiente programa escrito en un lenguaje de programación estándar:
integer x=0; while x<100 do (x=x+1; print x; x=x-1;)
   - **Respuesta correcta:** Este programa es un bucle infinito.
   - **Clave:** En cada vuelta x pasa a 1, se imprime 1 y vuelve a 0, así que la condición x<100 siempre se cumple: bucle infinito que imprime 1.
20. **[2024]** Indique la respuesta correcta respecto al lenguaje de programación F#:
   - **Respuesta correcta:** La palabra clave let enlaza un nombre a un valor o función.
   - **Clave:** En F#, let enlaza un nombre a un valor o a una función, que son inmutables por defecto; para hacerlos mutables se usa let mutable. sbyte es un entero de 8 bits con signo y los comentarios multilínea van entre (* y *).
21. **[2022]** Indique, de las siguientes afirmaciones, cuál es verdadera:
   - **Respuesta correcta:** Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde cada elemento se almacena de forma consecutiva en memoria.
   - **Clave:** Un array guarda elementos del mismo tipo en posiciones de memoria consecutivas. El bytecode de Java es un código intermedio para la JVM, no código máquina, C++ es un lenguaje de tercera generación y esa declaración del array es válida.
22. **[2022]** Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son:
   - **Respuesta correcta:** Lecturas hundidas.
   - **Clave:** Las anomalías de concurrencia son las lecturas sucias, las lecturas no repetibles y las lecturas fantasma. Las «lecturas hundidas» no existen.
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

## Tema III.3: Lenguajes de interrogación de bases de datos: estándar ANSI SQL, procedimientos almacenados, eventos y disparadores

Historia y sublenguajes de SQL; DDL (tablas, restricciones, vistas, índices), DML (consultas con filtros, agregación, combinaciones, subconsultas y operaciones de conjunto; inserción, modificación y borrado), DCL y control de transacciones; SQL procedimental (PL/SQL, T-SQL), procedimientos almacenados, funciones, cursores, disparadores y eventos programados, con ejemplos al estilo del supuesto práctico.

### Ideas clave para el examen
- DDL: CREATE, ALTER, DROP, TRUNCATE · DML: SELECT, INSERT, UPDATE, DELETE, MERGE · DCL: GRANT, REVOKE · TCL: COMMIT, ROLLBACK, SAVEPOINT.
- Orden lógico de un SELECT: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- WHERE filtra filas; HAVING filtra grupos.
- COUNT(*) cuenta filas; COUNT(col) ignora NULL; los demás agregados ignoran NULL.
- Disparador: se ejecuta automáticamente ante INSERT, UPDATE o DELETE (BEFORE/AFTER/INSTEAD OF, por fila o por sentencia).

### Normativa y referencias oficiales
- ISO/IEC 9075 (SQL), última revisión SQL:2023
- Documentación de PostgreSQL (SQL estándar) (https://www.postgresql.org/docs/current/sql.html)
- Oracle Database SQL Language Reference (https://docs.oracle.com/en/database/oracle/oracle-database/)

### 1. SQL: origen y sublenguajes
SQL (Structured Query Language) nació en IBM en los años 70 (SEQUEL, para System R) y es estándar ANSI desde 1986 e ISO desde 1987 (ISO/IEC 9075). Revisiones relevantes: SQL-92, SQL:1999 (disparadores, recursividad, tipos de objeto), SQL:2003 (funciones de ventana, MERGE, XML), SQL:2011 (tablas temporales), SQL:2016 (JSON) y SQL:2023 (tipo JSON y grafos de propiedades). Es declarativo: se indica qué se quiere, no cómo obtenerlo.

| Sublenguaje | Sentencias | Uso |
| --- | --- | --- |
| DDL (definición) | CREATE, ALTER, DROP, TRUNCATE, RENAME | Crear y modificar objetos: tablas, vistas, índices, esquemas, secuencias |
| DML (manipulación) | SELECT, INSERT, UPDATE, DELETE, MERGE | Consultar y modificar datos (a veces SELECT se clasifica como DQL) |
| DCL (control) | GRANT, REVOKE | Conceder y retirar privilegios |
| TCL (transacciones) | COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION | Confirmar o deshacer transacciones y fijar el nivel de aislamiento |

### 2. DDL: tablas, restricciones, vistas e índices
- CREATE TABLE alumno (id INTEGER PRIMARY KEY, dni CHAR(9) NOT NULL UNIQUE, nombre VARCHAR(80) NOT NULL, fecha_alta DATE DEFAULT CURRENT_DATE, curso_id INTEGER REFERENCES curso(id) ON DELETE SET NULL, edad INTEGER CHECK (edad >= 16));
- Restricciones: NOT NULL, UNIQUE, PRIMARY KEY (única y no nula), FOREIGN KEY … REFERENCES (integridad referencial con ON DELETE / ON UPDATE CASCADE, SET NULL, SET DEFAULT, RESTRICT o NO ACTION), CHECK (condición) y DEFAULT.
- ALTER TABLE alumno ADD CONSTRAINT dni_unico UNIQUE (dni); ALTER TABLE alumno ADD telefono VARCHAR(15); ALTER TABLE alumno DROP COLUMN telefono;
- DROP TABLE elimina la estructura y los datos; TRUNCATE vacía la tabla (DDL, rápido, normalmente sin disparadores ni posibilidad de ROLLBACK en algunos SGBD); DELETE sin WHERE borra todas las filas como DML (sí admite ROLLBACK y activa disparadores).
- Vistas: CREATE VIEW v_aprobados AS SELECT … ; tabla virtual basada en una consulta; simplifica y protege (seguridad por vistas). Vistas materializadas: guardan físicamente el resultado.
- Índices: CREATE [UNIQUE] INDEX idx_dni ON alumno(dni); aceleran búsquedas y combinaciones, penalizan escrituras. Una restricción UNIQUE o PRIMARY KEY crea normalmente un índice único.
- Tipos de datos estándar: CHAR(n) (longitud fija), VARCHAR(n) (variable), INTEGER, SMALLINT, BIGINT, DECIMAL/NUMERIC(p,s), FLOAT, REAL, DATE, TIME, TIMESTAMP, BOOLEAN, BLOB/CLOB. Oracle usa VARCHAR2 y NUMBER.

### 3. Consultas con SELECT
Sintaxis: SELECT [DISTINCT] columnas FROM tablas [WHERE condición] [GROUP BY columnas] [HAVING condición de grupo] [ORDER BY columnas [ASC|DESC]] [LIMIT n / FETCH FIRST n ROWS ONLY].

| Elemento | Ejemplo y claves |
| --- | --- |
| Predicados de WHERE | =, <>, <, >, BETWEEN a AND b (incluye los extremos), IN (lista), LIKE 'A%' (% cualquier cadena, _ un carácter), IS NULL / IS NOT NULL (nunca = NULL), EXISTS, ANY/SOME, ALL |
| Funciones de agregado | COUNT, SUM, AVG, MIN, MAX. Ignoran los NULL salvo COUNT(*) |
| GROUP BY y HAVING | SELECT curso_id, COUNT(*) FROM alumno GROUP BY curso_id HAVING COUNT(*) > 20; las columnas del SELECT no agregadas deben estar en el GROUP BY |
| Alias | SELECT a.nombre AS alumno FROM alumno a |
| Ordenación | ORDER BY nombre ASC, fecha DESC (es la última cláusula lógica) |
| Expresiones | CASE WHEN … THEN … ELSE … END; COALESCE(x, 0) devuelve el primer no nulo; funciones de cadena (UPPER, SUBSTRING/SUBSTR, TRIM, CONCAT o //, INSTR en Oracle devuelve la posición de una subcadena) y de fecha |

- Subconsultas: en WHERE (… WHERE nota > (SELECT AVG(nota) FROM notas)), en FROM (tabla derivada) o correlacionadas (referencian la consulta exterior). EXISTS devuelve verdadero si la subconsulta tiene filas.
- Operaciones de conjunto: UNION (elimina duplicados), UNION ALL (los conserva), INTERSECT y EXCEPT (MINUS en Oracle). Requieren el mismo número de columnas y tipos compatibles.
- Funciones de ventana (SQL:2003): ROW_NUMBER(), RANK(), DENSE_RANK(), SUM() OVER (PARTITION BY … ORDER BY …): calculan sobre un conjunto de filas sin agruparlas.
- Consultas recursivas: WITH RECURSIVE (expresiones de tabla comunes, CTE) para jerarquías; en Oracle también CONNECT BY.

### 4. Combinaciones (JOIN)
Ejemplo: SELECT a.nombre, c.titulo FROM alumno a LEFT JOIN curso c ON a.curso_id = c.id; muestra también los alumnos sin curso. Para encontrar filas sin correspondencia: LEFT JOIN … WHERE c.id IS NULL, o NOT EXISTS.

| Tipo | Resultado |
| --- | --- |
| INNER JOIN | Solo las filas con coincidencia en ambas tablas |
| LEFT [OUTER] JOIN | Todas las filas de la tabla izquierda y las coincidentes de la derecha (NULL donde no hay coincidencia) |
| RIGHT [OUTER] JOIN | Todas las de la derecha y las coincidentes de la izquierda |
| FULL [OUTER] JOIN | Todas las filas de ambas tablas |
| CROSS JOIN | Producto cartesiano (todas las combinaciones) |
| NATURAL JOIN | Combina por igualdad todas las columnas con el mismo nombre |
| SELF JOIN | Una tabla combinada consigo misma (empleado y su jefe) |

### 5. Modificación de datos, privilegios y transacciones
- INSERT INTO alumno (id, dni, nombre) VALUES (1, '12345678Z', 'Ana'); también INSERT INTO … SELECT …
- UPDATE alumno SET curso_id = 3 WHERE id = 1; (sin WHERE afecta a todas las filas).
- DELETE FROM alumno WHERE fecha_alta < DATE '2020-01-01';
- MERGE (upsert): inserta o actualiza según exista coincidencia.
- GRANT SELECT, INSERT ON alumno TO usuario [WITH GRANT OPTION]; REVOKE INSERT ON alumno FROM usuario; los roles agrupan privilegios. CREATE USER educa_user IDENTIFIED BY 'contraseña'; en Oracle (GRANT CREATE SESSION para poder conectarse).
- Transacciones: una unidad lógica de trabajo que cumple ACID. COMMIT confirma, ROLLBACK deshace, SAVEPOINT marca un punto intermedio (ROLLBACK TO SAVEPOINT). Las sentencias DDL suelen provocar un COMMIT implícito (en Oracle).
- Niveles de aislamiento: READ UNCOMMITTED, READ COMMITTED (por defecto en Oracle, SQL Server y PostgreSQL), REPEATABLE READ (por defecto en MySQL InnoDB) y SERIALIZABLE (tema II.5). Con alta concurrencia se elige el menor nivel que garantice la corrección.

### 6. SQL procedimental, procedimientos almacenados y funciones
Los SGBD amplían SQL con lenguajes procedimentales: PL/SQL (Oracle), T-SQL (SQL Server), PL/pgSQL (PostgreSQL) y SQL/PSM (estándar, MySQL). Permiten variables, condicionales, bucles, cursores y control de excepciones.

| Objeto | Características |
| --- | --- |
| Procedimiento almacenado | Programa guardado y compilado en la base de datos; se invoca con CALL o EXEC; parámetros IN, OUT e IN OUT; puede ejecutar varias sentencias y transacciones. Ventajas: rendimiento, menos tráfico de red, reutilización y seguridad (se concede EXECUTE sin dar acceso a las tablas) |
| Función | Devuelve un valor (RETURN) y puede usarse dentro de expresiones y de un SELECT; no debería modificar datos |
| Paquete (Oracle) | Agrupa procedimientos, funciones, tipos y variables con especificación y cuerpo |
| Cursor | Permite recorrer fila a fila el resultado de una consulta: DECLARE, OPEN, FETCH, CLOSE. Implícitos (los gestiona el SGBD) y explícitos |
| Excepciones | EXCEPTION WHEN NO_DATA_FOUND / TOO_MANY_ROWS / OTHERS THEN … en PL/SQL; TRY … CATCH en T-SQL |

- Ejemplo PL/SQL: CREATE OR REPLACE PROCEDURE alta_alumno(p_dni IN VARCHAR2, p_nombre IN VARCHAR2) IS BEGIN INSERT INTO alumno(dni, nombre) VALUES (p_dni, p_nombre); COMMIT; END;
- Ejemplo de llamada: EXEC alta_alumno('12345678Z', 'Ana'); o CALL alta_alumno(…);

### 7. Disparadores (triggers) y eventos
- Disparador: bloque de código asociado a una tabla (o vista) que se ejecuta automáticamente cuando se produce un evento de modificación (INSERT, UPDATE, DELETE). Usos: reglas de negocio complejas, auditoría, integridad derivada, valores calculados y replicación.
- Momento: BEFORE (antes de la operación; puede modificar o validar los nuevos valores), AFTER (después) e INSTEAD OF (en lugar de la operación, típico sobre vistas).
- Nivel: FOR EACH ROW (una vez por cada fila afectada; acceso a :OLD y :NEW en Oracle, o OLD y NEW) o por sentencia (una vez por sentencia). Condición opcional WHEN.
- Ejemplo: CREATE TRIGGER auditar_nota AFTER UPDATE OF nota ON notas FOR EACH ROW BEGIN INSERT INTO auditoria VALUES (:OLD.id, :OLD.nota, :NEW.nota, SYSDATE); END;
- Disparadores de sistema o DDL (Oracle: ON LOGON, ON DATABASE STARTUP, AFTER CREATE…) y de eventos de servidor.
- Riesgos: lógica oculta, disparadores en cascada y tablas mutantes (Oracle impide consultar en un disparador de fila la tabla que se está modificando).
- Eventos programados: tareas que el SGBD ejecuta según un calendario. MySQL: CREATE EVENT … ON SCHEDULE EVERY 1 DAY DO …; Oracle: DBMS_SCHEDULER; SQL Server: trabajos del SQL Server Agent.

### 8. Resolución tipo supuesto práctico
| Necesidad | Sentencia |
| --- | --- |
| Impedir duplicados en el DNI con buen rendimiento de búsqueda | ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni); (crea un índice único) |
| Añadir un registro | INSERT INTO CuerpoBecado (col1, col2) VALUES (…); |
| Número de alumnos por curso con más de 20 | SELECT curso_id, COUNT(*) FROM alumno GROUP BY curso_id HAVING COUNT(*) > 20; |
| Alumnos cuyo apellido contiene «GAR» | SELECT * FROM alumno WHERE apellido1 LIKE '%GAR%'; |
| Usuarios sin pedidos | SELECT u.* FROM usuario u LEFT JOIN pedido p ON p.usuario_id = u.id WHERE p.id IS NULL; |
| Dar permiso de solo lectura | GRANT SELECT ON alumno TO consulta; |
| Nota media por asignatura ordenada | SELECT asignatura, AVG(nota) AS media FROM notas GROUP BY asignatura ORDER BY media DESC; |

### Trampas típicas del tribunal INAP
- HAVING filtra grupos (después del GROUP BY); WHERE filtra filas antes.
- La comparación con nulos se hace con IS NULL, nunca con = NULL.
- BETWEEN incluye ambos extremos.
- UNION elimina duplicados; UNION ALL no.
- TRUNCATE es DDL; DELETE es DML.
- COUNT(columna) no cuenta los NULL; COUNT(*) cuenta todas las filas.
- Una función devuelve un valor y se puede usar en un SELECT; un procedimiento se invoca con CALL/EXEC.
- Un disparador FOR EACH ROW se ejecuta una vez por cada fila afectada.
- INSTEAD OF se usa típicamente sobre vistas.
- GRANT … WITH GRANT OPTION permite al receptor conceder el privilegio a otros.

### Preguntas oficiales reales INAP 2019-2025 (30 preguntas)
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
13. **[2023]** Señale qué paquete R en SQL Server Machine Learning Services permite realizar transformaciones y manipulaciones de datos, resúmenes estadísticos, visualizaciones y muchas formas de modelado:
   - **Respuesta correcta:** Revoscaler
   - **Clave:** RevoScaleR es el paquete de R para transformar datos, hacer estadística, visualizar y modelar a escala en SQL Server ML Services. revoscalepy es su equivalente en Python y MicrosoftML aporta algoritmos de machine learning.
14. **[2019]** Teniendo una base de datos relacional, con una tabla "Empleados" con campos {Id, Nombre, Puesto, Salario,....}, indique cuál sería una forma válida de comenzar la creación de un Trigger en ANSI SQL, si lo que se quiere validar es un cambio de valor del campo "Salario":
   - **Respuesta correcta:** CREATE TRIGGER Validar_salario BEFORE UPDATE OF Salario ON Empleados
   - **Clave:** La sintaxis es CREATE TRIGGER nombre {BEFORE|AFTER} UPDATE OF columna ON tabla.
15. **[2019]** Si utilizamos el gestor de base de datos Oracle (v.10g), ¿qué podríamos hacer si dentro de una transacción de la base de datos se quiere establecer un punto de recuperación?
   - **Respuesta correcta:** Utilizar la sentencia SAVEPOINT y así definir un punto de salvaguarda dentro de una transacción.
   - **Clave:** SAVEPOINT nombre define un punto intermedio dentro de una transacción, y ROLLBACK TO SAVEPOINT nombre deshace los cambios hasta ese punto.
16. **[2019]** En JAVA podemos utilizar el interface PreparedStatement para:
   - **Respuesta correcta:** Permitir ejecutar muchas veces una sentencia SQL.
   - **Clave:** PreparedStatement precompila una sentencia SQL con parámetros (?) para ejecutarla muchas veces con valores distintos, y además protege frente a la inyección SQL.
17. **[2018]** Dada una tabla 'Personal' con una columna 'lugar', se quiere obtener el número de personas en cada lugar, cuando haya más de 10 personas en el mismo. Señale la sentencia SQL correcta:
   - **Respuesta correcta:** SELECT lugar, Count(*) AS numPersonas FROM Personal GROUP BY lugar HAVING Count(*)>10
   - **Clave:** El filtro sobre un agregado se hace con HAVING tras GROUP BY; WHERE no admite funciones de agregado.
18. **[2018]** En relación a las sentencias utilizadas en SQL y su tipología, indique la afirmación INCORRECTA:
   - **Respuesta correcta:** Las sentencias de tipo DCL permiten la definición de estructuras de datos mediante CREATE TABLE o DROP TABLE.
   - **Clave:** CREATE y DROP son DDL (definición de datos); DCL son GRANT y REVOKE.
19. **[2018]** Dado un procedimiento almacenado en SQL Server con la cabecera
CREATE PROCEDURE getEmployees @LastName varchar(50), @FirstName nvarchar(50)
¿Cuál NO sería una instrucción válida para ejecutar dicho procedimiento?
   - **Respuesta correcta:** EXEC getEmployees @LastName = N'Rojas', N'Pilar';
   - **Clave:** En T-SQL, si un parámetro se pasa por nombre (@param = valor), los siguientes también deben pasarse por nombre. Mezclarlos como en d) no es válido.
20. **[2025]** Una cola se caracteriza por:
   - **Respuesta correcta:** Tener cabecera y cola.
   - **Clave:** Una cola tiene una cabecera, por donde salen los elementos, y un final, por donde entran, y sigue la política FIFO. LIFO es la pila.
21. **[2025]** En relación a SQL, indique cuál de los siguientes comandos permite asignar permisos a las tablas:
   - **Respuesta correcta:** GRANT
   - **Clave:** GRANT concede permisos (SELECT, INSERT, UPDATE…) sobre tablas y otros objetos y REVOKE los retira. Ambos pertenecen al DCL.
22. **[2025]** En SQL, si se quiere restituir todas las modificaciones de datos realizadas desde el inicio de una transacción, o desde un punto de retorno, se debe usar la sentencia:
   - **Respuesta correcta:** ROLLBACK
   - **Clave:** ROLLBACK deshace los cambios de la transacción, completa o hasta un SAVEPOINT (ROLLBACK TO SAVEPOINT). SAVEPOINT solo marca el punto.
23. **[2025]** En una base de datos relacional existe una tabla "Departamento". Si lo que se quiere validar es un cambio antes del evento, indique cuál sería una forma válida de comenzar la creación de un Trigger en el estándar ANSI SQL:
   - **Respuesta correcta:** CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento
   - **Clave:** Sintaxis estándar: CREATE TRIGGER nombre {BEFORE | AFTER} {INSERT | UPDATE [OF columnas] | DELETE} ON tabla. La palabra TABLE no va antes del nombre de la tabla y «OF» se usa para listar columnas, no la tabla.
24. **[2024]** Señale la respuesta INCORRECTA referente a los eventos en SQL:
   - **Respuesta correcta:** Una vez que el evento se ha ejecutado hay que eliminarlo manualmente.
   - **Clave:** La afirmación incorrecta es la d): en MySQL, un evento puntual se elimina solo tras ejecutarse (ON COMPLETION NOT PRESERVE, la opción por defecto). Se crea con CREATE EVENT … ON SCHEDULE … DO ….
25. **[2022]** La cláusula que se utiliza para especificar el criterio de ordenación de la respuesta a una consulta en SQL es:
   - **Respuesta correcta:** ORDER BY
   - **Clave:** ORDER BY columna [ASC|DESC] ordena el resultado de una consulta y va al final de la sentencia SELECT.
26. **[2019]** En SQL, ¿cuál es la sentencia correcta para actualizar la columna 'City' de la tabla 'Customers' con el valor 'PARIS'?
   - **Respuesta correcta:** UPDATE Customers SET City='PARIS'
   - **Clave:** La sintaxis es UPDATE tabla SET columna = valor [WHERE condición]; sin WHERE afecta a todas las filas.
27. **[2019]** En relación al lenguaje SQL, ¿cuál de las siguientes afirmaciones es verdadera?
   - **Respuesta correcta:** GRANT es una sentencia de Lenguaje de Control de Datos (DCL).
   - **Clave:** GRANT y REVOKE son DCL. CREATE, ALTER y DROP son DDL e INSERT, UPDATE y DELETE son DML.
28. **[2019]** Indique cuáles de las siguientes etiquetas NO fueron introducidas como novedad en HTML5.
   - **Respuesta correcta:** <details> y <mark>
   - **Clave:** La plantilla definitiva del INAP da la c), aunque <details> y <mark> sí son etiquetas nuevas de HTML5. Técnicamente, la única etiqueta que no es nueva es <caption> (de la opción d), que ya existía en HTML 4. <footer>, <header> y <nav> también son nuevas. Para el examen, cuenta la plantilla oficial.
29. **[2018]** En el estándar ANSI SQL, la cláusula HAVING:
   - **Respuesta correcta:** Permite incluir condiciones en las consultas a los grupos definidos.
   - **Clave:** HAVING filtra los grupos que forma GROUP BY y puede usar funciones de agregado. DISTINCT elimina duplicados y WHERE filtra filas antes de agrupar.
30. **[2018]** En ANSI SQL. De entre los siguientes, ¿qué privilegio NO es posible asignar utilizando el comando GRANT?
   - **Respuesta correcta:** RESOURCES
   - **Clave:** Con GRANT se conceden privilegios sobre objetos como SELECT, INSERT, UPDATE, DELETE, REFERENCES o EXECUTE. RESOURCE es un rol predefinido de Oracle, no un privilegio de ANSI SQL.

## Tema III.4: Diseño y programación orientada a objetos, patrones de diseño y lenguaje de modelado unificado (UML)

Conceptos de la orientación a objetos (clase, objeto, atributos, métodos, mensajes), principios (abstracción, encapsulamiento, herencia, polimorfismo), sobrecarga y sobrescritura, clases abstractas e interfaces, ventajas e inconvenientes; principios SOLID y GRASP; patrones de diseño GoF y arquitectónicos; y UML 2.5: los 14 diagramas, relaciones entre clases y notación.

### Ideas clave para el examen
- Pilares: abstracción, encapsulamiento, herencia y polimorfismo.
- Sobrecarga: mismo nombre y distinta firma (compilación). Sobrescritura (override): la subclase redefine el método (ejecución, ligadura dinámica).
- SOLID: responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces e inversión de dependencias.
- GoF: 23 patrones en 3 familias: creacionales (5), estructurales (7) y de comportamiento (11).
- UML 2.5: 14 diagramas (7 de estructura y 7 de comportamiento, de los que 4 son de interacción).

### Normativa y referencias oficiales
- OMG Unified Modeling Language 2.5.1 (https://www.omg.org/spec/UML/)
- Gamma, Helm, Johnson y Vlissides (1994): Design Patterns (GoF)
- C. Larman: Applying UML and Patterns (GRASP)

### 1. Conceptos básicos
| Concepto | Definición |
| --- | --- |
| Clase | Plantilla o molde que define los atributos (estado) y métodos (comportamiento) comunes de un conjunto de objetos |
| Objeto (instancia) | Entidad concreta creada a partir de una clase, con estado propio, comportamiento e identidad |
| Atributo | Variable que forma parte del estado del objeto (de instancia) o de la clase (estático, compartido por todas las instancias) |
| Método | Operación que puede realizar el objeto. Constructor: inicializa el objeto; destructor o finalizador: libera recursos |
| Mensaje | Invocación de un método de un objeto por parte de otro |
| Visibilidad | public (+), private (−), protected (#: la clase y sus subclases) y de paquete (~). En Java, sin modificador = paquete |

### 2. Los cuatro pilares
|  | Sobrecarga (overloading) | Sobrescritura (overriding) |
| --- | --- | --- |
| Dónde | Misma clase (o jerarquía) | Subclase respecto de su superclase |
| Firma | Mismo nombre, DISTINTOS parámetros | Misma firma |
| Resolución | En compilación (ligadura estática) | En ejecución (ligadura dinámica) |
| Ejemplo | sumar(int, int) y sumar(double, double) | toString() redefinido con @Override |

- Abstracción: representar solo las características esenciales de un objeto, ignorando los detalles irrelevantes.
- Encapsulamiento (ocultación de información): el estado interno se protege (atributos privados) y solo se accede mediante métodos públicos (getters y setters). Reduce el acoplamiento.
- Herencia: una subclase (clase hija o derivada) hereda atributos y métodos de una superclase (padre o base) y puede añadir o redefinir. Relación «es un». Simple (Java, C#: una sola superclase) o múltiple (C++; Java y C# la permiten solo entre interfaces).
- Polimorfismo: un mismo mensaje produce comportamientos distintos según el objeto que lo recibe. Polimorfismo de inclusión o subtipo (una referencia de la superclase apunta a objetos de subclases; ligadura dinámica), paramétrico (genéricos: List<T>) y ad hoc (sobrecarga).

### 3. Clases abstractas, interfaces y otros elementos
- Clase abstracta: no puede instanciarse; puede tener métodos abstractos (sin implementación) y concretos. Sirve de base a subclases concretas.
- Interfaz: contrato que define métodos que deben implementar las clases (desde Java 8 puede tener métodos default y static). Una clase Java extiende una sola clase (extends) pero puede implementar varias interfaces (implements).
- Clase final (Java) o sealed (C#): no puede heredarse. Método final: no puede sobrescribirse.
- Clase genérica: parametrizada por tipos (List<String>). Clase interna y anónima. Miembros estáticos (de clase).
- Ventajas de la POO: reutilización, modularidad, mantenimiento y extensibilidad, correspondencia con el mundo real, encapsulamiento. Inconvenientes: curva de aprendizaje, posible sobrecarga de rendimiento y memoria, riesgo de jerarquías complejas (herencia frágil).
- Principio «composición mejor que herencia»: favorecer la composición de objetos frente a la herencia para reducir el acoplamiento.

### 4. Principios de diseño: SOLID y GRASP
| Principio SOLID | Enunciado |
| --- | --- |
| S · Responsabilidad única | Una clase debe tener una sola razón para cambiar |
| O · Abierto/cerrado | Las entidades deben estar abiertas a la extensión y cerradas a la modificación |
| L · Sustitución de Liskov | Los objetos de una subclase deben poder sustituir a los de la superclase sin alterar el comportamiento correcto |
| I · Segregación de interfaces | Mejor muchas interfaces específicas que una general; ningún cliente debe depender de métodos que no usa |
| D · Inversión de dependencias | Los módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones. Las abstracciones no dependen de los detalles |

- GRASP (General Responsibility Assignment Software Patterns, Craig Larman): patrones generales de asignación de responsabilidades: Experto en información, Creador, Controlador, Bajo acoplamiento, Alta cohesión, Polimorfismo, Fabricación pura, Indirección y Variaciones protegidas.
- Otros principios: DRY (no te repitas), KISS (mantenlo simple), YAGNI (no lo vas a necesitar), ley de Demeter (habla solo con tus amigos inmediatos).
- Inyección de dependencias: las dependencias se suministran desde fuera (constructor, setter) en lugar de crearlas dentro; facilita las pruebas y aplica la inversión de dependencias (Spring, CDI, contenedor de .NET).

### 5. Patrones de diseño GoF
Un patrón de diseño es una solución probada y reutilizable a un problema recurrente de diseño en un contexto. El catálogo de la «Banda de los Cuatro» (Gang of Four, 1994) recoge 23 patrones.

| Familia | Patrón | Propósito |
| --- | --- | --- |
| Creacionales | Singleton | Garantiza una única instancia de una clase con un punto de acceso global |
| Creacionales | Factory Method | Delega en las subclases la decisión de qué clase instanciar |
| Creacionales | Abstract Factory | Crea familias de objetos relacionados sin especificar sus clases concretas |
| Creacionales | Builder | Construye objetos complejos paso a paso |
| Creacionales | Prototype | Crea objetos clonando un prototipo |
| Estructurales | Adapter | Convierte la interfaz de una clase en otra que esperan los clientes |
| Estructurales | Bridge | Separa una abstracción de su implementación para que varíen de forma independiente |
| Estructurales | Composite | Compone objetos en estructuras de árbol y trata igual a hojas y compuestos |
| Estructurales | Decorator | Añade responsabilidades a un objeto dinámicamente, sin herencia |
| Estructurales | Facade | Interfaz simplificada a un subsistema complejo |
| Estructurales | Flyweight | Comparte objetos para soportar eficientemente gran número de ellos |
| Estructurales | Proxy | Sustituto que controla el acceso a otro objeto (remoto, virtual, de protección) |
| Comportamiento | Observer | Al cambiar el estado de un objeto se notifica a todos sus dependientes (publicación/suscripción) |
| Comportamiento | Strategy | Familia de algoritmos intercambiables encapsulados |
| Comportamiento | Command | Encapsula una petición como objeto (deshacer, colas) |
| Comportamiento | Iterator | Recorre una colección sin exponer su representación |
| Comportamiento | State | El objeto cambia su comportamiento al cambiar su estado interno |
| Comportamiento | Template Method | Define el esqueleto de un algoritmo y deja pasos a las subclases |
| Comportamiento | Chain of Responsibility, Mediator, Memento, Visitor, Interpreter | Cadena de manejadores, mediador entre objetos, guardar y restaurar estado, operaciones sobre estructuras, gramáticas |

- Patrones arquitectónicos: Modelo-Vista-Controlador (MVC: el modelo contiene los datos y la lógica, la vista los presenta y el controlador gestiona la interacción), MVVM, MVP, capas, inyección de dependencias, repositorio, DAO (Data Access Object: abstrae el acceso a datos) y DTO (objeto de transferencia de datos).
- Antipatrones: soluciones habituales pero contraproducentes (objeto Dios o God Object, código espagueti, martillo de oro).

### 6. UML 2.5: diagramas
UML (Unified Modeling Language) es un lenguaje gráfico estándar del OMG (también ISO/IEC 19505) para especificar, visualizar, construir y documentar sistemas. Lo crearon Booch, Rumbaugh y Jacobson («los tres amigos»). No es una metodología: es una notación (la metodología asociada es el Proceso Unificado, RUP).

| Tipo | Diagramas |
| --- | --- |
| Estructura (7) | Clases, objetos, componentes, despliegue (nodos físicos y artefactos), paquetes, estructura compuesta y perfiles |
| Comportamiento (3) | Casos de uso, actividades y máquina de estados |
| Interacción (4, subtipo de comportamiento) | Secuencia (orden temporal de los mensajes con líneas de vida), comunicación (antes «de colaboración»: enlaces entre objetos), tiempos y visión global de la interacción |

- Diagrama de casos de uso: actores (roles externos), casos de uso y relaciones: asociación actor-caso, «include» (el caso base SIEMPRE incluye el comportamiento del incluido), «extend» (el caso extendido añade comportamiento OPCIONAL o condicional en puntos de extensión) y generalización.
- Diagrama de secuencia: líneas de vida, mensajes síncronos y asíncronos, retornos, activaciones y fragmentos combinados (alt, opt, loop, par).
- Diagrama de estados: estados, transiciones disparadas por eventos con condiciones de guarda y acciones, estado inicial y final.
- Diagrama de actividades: flujo de control y de objetos, decisiones, bifurcaciones (fork) y uniones (join), calles (swimlanes).

### 7. Relaciones en el diagrama de clases
| Relación | Significado | Notación |
| --- | --- | --- |
| Asociación | Vínculo estructural entre clases, con multiplicidad (1, 0..1, *, 1..*) y navegabilidad | Línea continua (con flecha si es navegable) |
| Agregación | Todo-parte débil: las partes pueden existir sin el todo y compartirse | Línea con rombo HUECO en el lado del todo |
| Composición | Todo-parte fuerte: las partes nacen y mueren con el todo y pertenecen a un solo todo | Línea con rombo RELLENO en el lado del todo |
| Generalización (herencia) | Relación «es un» entre subclase y superclase | Línea continua con triángulo hueco apuntando a la superclase |
| Realización | Una clase implementa una interfaz | Línea discontinua con triángulo hueco |
| Dependencia | Una clase usa a otra de forma temporal (parámetro, variable local) | Línea discontinua con flecha abierta |

- Clase en UML: rectángulo con tres compartimentos (nombre, atributos y operaciones). Las clases abstractas se escriben en cursiva o con {abstract}; los miembros estáticos, subrayados; las interfaces, con el estereotipo «interface».
- Clase asociación: una asociación con atributos propios. Restricciones entre llaves {ordered}, {xor}. Estereotipos entre comillas angulares «entity», «control», «boundary».

### Trampas típicas del tribunal INAP
- Sobrecarga ≠ sobrescritura: la sobrecarga cambia los parámetros; la sobrescritura mantiene la firma en la subclase.
- Java no tiene herencia múltiple de clases, pero una clase puede implementar varias interfaces.
- Una clase abstracta no puede instanciarse, aunque puede tener constructores y métodos concretos.
- Una generalización en UML es una relación de herencia («es un»), no de composición.
- Composición: rombo RELLENO; agregación: rombo HUECO.
- «include» es obligatorio; «extend» es opcional o condicional.
- UML es una notación, no una metodología.
- GRASP son patrones de asignación de responsabilidades; GoF son patrones de diseño.
- Singleton es creacional; Adapter y Decorator, estructurales; Observer y Strategy, de comportamiento.
- La D de SOLID es la inversión de dependencias (no la inyección, aunque esta la aplica).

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

## Tema III.5: Arquitectura Java EE / Jakarta EE y plataforma .NET: componentes, persistencia, seguridad e interfaces

Plataforma Java (JVM, JDK, JRE, ediciones) y evolución de Java EE a Jakarta EE; arquitectura multicapa, contenedores y especificaciones (Servlets, Pages, Faces, CDI, EJB, Persistence/JPA, REST, Messaging, Transactions, Security); JDBC; frameworks (Spring, Hibernate) y herramientas (Maven, Gradle); plataforma .NET (CLR, CIL, ensamblados, BCL, lenguajes, versiones), ASP.NET Core, Entity Framework, interfaces de escritorio y multiplataforma, NuGet y seguridad.

### Ideas clave para el examen
- Java EE pasó en 2017 a la Eclipse Foundation y se renombró Jakarta EE; desde Jakarta EE 9 los paquetes son jakarta.* en lugar de javax.*.
- Persistencia en Jakarta EE: JPA (Jakarta Persistence), ORM con entidades, EntityManager y JPQL; implementaciones: Hibernate, EclipseLink.
- JDBC: 4 tipos de driver; el tipo 4 es Java puro (thin).
- .NET: el compilador genera CIL; el CLR lo compila con JIT a código nativo. Ensamblado = unidad de despliegue, versionado y seguridad.
- NuGet: gestor de paquetes de .NET. Maven y Gradle: construcción y dependencias en Java. .NET MAUI: interfaces multiplataforma.

### Normativa y referencias oficiales
- Jakarta EE (Eclipse Foundation) (https://jakarta.ee/specifications/)
- Documentación de .NET (Microsoft Learn) (https://learn.microsoft.com/es-es/dotnet/)
- Spring Framework (https://spring.io/projects/spring-framework)

### 1. La plataforma Java
- Java (Sun Microsystems, 1995; Oracle desde 2010): lenguaje orientado a objetos compilado a bytecode (.class) que ejecuta la Máquina Virtual de Java (JVM) con compilación JIT. Principio WORA: «escribe una vez, ejecuta en cualquier lugar».
- JDK (kit de desarrollo: compilador javac, herramientas, JRE) y JRE (entorno de ejecución: JVM y bibliotecas). OpenJDK es la implementación de referencia libre.
- Ediciones: Java SE (estándar), Jakarta EE (empresarial) y Java ME (dispositivos). Versiones de soporte extendido (LTS): 8, 11, 17, 21 y 25 (2025); publicación cada 6 meses.
- Colecciones (java.util): List (ArrayList, LinkedList; admite duplicados y orden), Set (HashSet, TreeSet, LinkedHashSet; NO admite duplicados), Map (HashMap, TreeMap; pares clave-valor) y Queue/Deque.
- Fechas: java.time (LocalDate, LocalDateTime, Duration, Period) desde Java 8, sustituye a Date y Calendar.
- Bibliotecas de la Apache Software Foundation muy usadas: Commons, Log4j, POI (ficheros de Office), Tomcat, Struts, Kafka, Camel. Procesamiento XML: JAXP (DOM, SAX, StAX) y JAXB (enlace XML-objetos).

### 2. Jakarta EE: arquitectura y contenedores
Java EE (antes J2EE) es el conjunto de especificaciones para aplicaciones empresariales Java. En 2017 Oracle lo cedió a la Eclipse Foundation, que lo renombró Jakarta EE; desde Jakarta EE 9 (2020) los paquetes cambian de javax.* a jakarta.*. Versiones recientes: Jakarta EE 10 (2022) y 11 (2025).

- Arquitectura multicapa: capa cliente (navegador o aplicación), capa web (Servlets, Pages, Faces), capa de negocio (EJB, CDI) y capa de sistemas de información (bases de datos, sistemas heredados).
- Contenedores: el servidor de aplicaciones proporciona contenedores que gestionan el ciclo de vida, la seguridad, las transacciones y la concurrencia de los componentes: contenedor web (Servlets/JSP) y contenedor EJB.
- Servidores de aplicaciones completos: WildFly / JBoss EAP (Red Hat), Payara/GlassFish, Open Liberty / WebSphere (IBM) y WebLogic (Oracle). Contenedores web (solo Servlets/JSP): Apache Tomcat y Jetty.
- Perfiles: Platform (completo), Web Profile y Core Profile (microservicios). MicroProfile complementa para microservicios.
- Empaquetado: JAR (bibliotecas y módulos), WAR (aplicación web, con WEB-INF/web.xml opcional) y EAR (aplicación empresarial que agrupa módulos).

### 3. Especificaciones principales de Jakarta EE
| Especificación | Antes | Función |
| --- | --- | --- |
| Jakarta Servlet | Servlet | Clases Java que atienden peticiones HTTP (doGet, doPost) y generan respuestas |
| Jakarta Server Pages | JSP | Páginas HTML con código Java que se compilan a servlets; JSTL y Expression Language |
| Jakarta Faces | JSF | Framework de interfaces web basado en componentes y eventos (Facelets, PrimeFaces) |
| Jakarta Contexts and Dependency Injection | CDI | Inyección de dependencias y gestión de contextos (@Inject, @RequestScoped) |
| Jakarta Enterprise Beans | EJB | Componentes de negocio: de sesión sin estado (@Stateless), con estado (@Stateful), singleton y dirigidos por mensajes (MDB) |
| Jakarta Persistence | JPA | Correspondencia objeto-relacional (ORM) |
| Jakarta RESTful Web Services | JAX-RS | Servicios REST con anotaciones (@Path, @GET, @Produces); implementaciones Jersey, RESTEasy |
| Jakarta XML Web Services | JAX-WS | Servicios web SOAP; wsimport genera el cliente a partir del WSDL |
| Jakarta Messaging | JMS | Mensajería asíncrona: colas (punto a punto) y temas (publicación/suscripción) |
| Jakarta Transactions | JTA | Transacciones distribuidas |
| Jakarta Bean Validation | Bean Validation | Validación declarativa (@NotNull, @Size) |
| Jakarta JSON Processing / Binding | JSON-P / JSON-B | Procesar y enlazar JSON |
| Jakarta Security, Authentication y Authorization | JASPIC, JACC | Autenticación y autorización basadas en roles |
| JNDI | JNDI | Servicio de nombres y directorio para localizar recursos (fuentes de datos, colas) |

### 4. Persistencia en Java: JDBC y JPA
| Driver JDBC | Funcionamiento |
| --- | --- |
| Tipo 1 · Puente JDBC-ODBC | Traduce a llamadas ODBC; obsoleto (eliminado en Java 8) |
| Tipo 2 · API nativa | Parte Java y parte código nativo del cliente del SGBD |
| Tipo 3 · Protocolo de red (middleware) | Java puro que habla con un servidor intermedio que traduce al SGBD |
| Tipo 4 · Protocolo nativo (thin) | Java puro que habla directamente el protocolo de red del SGBD; el más utilizado |

- JDBC (java.sql y javax.sql): DriverManager o DataSource → Connection → Statement / PreparedStatement (precompilada y con parámetros: evita la inyección SQL) / CallableStatement (procedimientos almacenados) → ResultSet. Gestión de transacciones con setAutoCommit(false), commit() y rollback(). Pool de conexiones.
- JPA (Jakarta Persistence): entidades (@Entity, @Table, @Id, @GeneratedValue, @Column), relaciones (@OneToOne, @OneToMany, @ManyToOne, @ManyToMany), unidad de persistencia (persistence.xml), EntityManager (persist, find, merge, remove), JPQL (consultas sobre entidades), Criteria API, carga perezosa (LAZY) o ansiosa (EAGER), ciclo de vida de las entidades (new, managed, detached, removed).
- Implementaciones de JPA: Hibernate (la más extendida), EclipseLink (referencia) y OpenJPA. Spring Data JPA genera repositorios a partir de interfaces.
- Mapeo de herencia en JPA: SINGLE_TABLE, JOINED y TABLE_PER_CLASS.

### 5. Ecosistema Java: Spring, herramientas e interfaces
- Spring Framework: contenedor de inversión de control e inyección de dependencias, programación orientada a aspectos, Spring MVC, Spring Data, Spring Security (autenticación, autorización, OAuth2) y Spring Boot (configuración automática y servidor embebido; se arranca con mvn spring-boot:run o java -jar).
- Construcción y dependencias: Maven (pom.xml, ciclo de vida: validate, compile, test, package, verify, install, deploy; repositorio central) y Gradle (scripts Groovy o Kotlin). Ant es la herramienta histórica.
- Pruebas: JUnit 5, Mockito (objetos simulados), Selenium. Registro: SLF4J con Logback o Log4j 2.
- Interfaces de usuario: web (Faces, JSP, Thymeleaf, frontales en Angular o React que consumen REST); escritorio (Swing, JavaFX); móvil (Android con Java/Kotlin).
- Generación de PDF: bibliotecas iText y Apache PDFBox. Clientes de servicios web: JAX-WS (wsimport) para SOAP; JAX-RS Client, Spring RestClient/WebClient o java.net.http.HttpClient para REST.

### 6. La plataforma .NET
| Elemento | Descripción |
| --- | --- |
| CLR (Common Language Runtime) | Entorno de ejecución: compilación JIT (o AOT), gestión de memoria con recolector de basura, seguridad de tipos, excepciones e hilos |
| CIL / MSIL | Lenguaje intermedio común al que compilan todos los lenguajes .NET |
| CTS y CLS | Sistema común de tipos y especificación común de lenguajes: permiten la interoperabilidad entre lenguajes |
| BCL / bibliotecas | Biblioteca de clases base (colecciones, E/S, red, LINQ…) |
| Ensamblado | Unidad fundamental de implementación, control de versiones, reutilización y seguridad (.dll o .exe) con código CIL, metadatos y manifiesto. Puede firmarse con nombre seguro. Global Assembly Cache (GAC) en .NET Framework |
| Lenguajes | C# (el principal), F# (funcional) y Visual Basic .NET; también C++/CLI |
| NuGet | Gestor de paquetes de .NET (nuget.org) |
| CLI de .NET | dotnet new, build, run, test, publish, add package |

- Evolución: .NET Framework (2002, solo Windows, última versión 4.8.x) → .NET Core (2016, multiplataforma y de código abierto) → .NET 5 (2020, unificación) y versiones anuales: las pares son LTS (.NET 8 en 2023, .NET 10 en noviembre de 2025) y las impares de soporte estándar.
- .NET Standard: especificación de API común para compartir bibliotecas entre implementaciones (Framework, Core, Xamarin).

### 7. Desarrollo web, datos e interfaces en .NET
- ASP.NET Core: framework web multiplataforma con servidor Kestrel. Modelos: MVC (Modelo-Vista-Controlador), Razor Pages, Web API (servicios REST; API mínimas), Blazor (componentes web con C#, en servidor o en WebAssembly) y SignalR (tiempo real).
- Razor: sintaxis que combina C# con HTML en las vistas (.cshtml) mediante el símbolo @.
- Inyección de dependencias integrada (AddSingleton, AddScoped, AddTransient), middleware en canalización (pipeline), configuración (appsettings.json) y registro (ILogger).
- Acceso a datos: ADO.NET (Connection, Command, DataReader, DataSet; SqlConnection con using para llamar a Dispose y liberar recursos) y Entity Framework Core (ORM: DbContext, DbSet, migraciones, enfoques code-first y database-first). LINQ: consultas integradas en el lenguaje (from x in … where … select …).
- Interfaces de escritorio Windows: Windows Forms y WPF (XAML); WinUI 3. Multiplataforma: .NET MAUI (Multi-platform App UI, sucesor de Xamarin.Forms: Android, iOS, macOS y Windows con C# y XAML).
- Pruebas: xUnit, NUnit y MSTest; asincronía con async/await y Task.
- Generación de PDF en .NET: iText (iText 7 para .NET), QuestPDF, PdfSharp.

### 8. Seguridad en Jakarta EE y .NET
- Autenticación: formularios, básica, certificados de cliente, OpenID Connect y OAuth 2.0 con tokens JWT; integración con proveedores de identidad (Keycloak, Microsoft Entra ID) y con Cl@ve mediante pasarelas.
- Autorización basada en roles: @RolesAllowed (Jakarta), [Authorize(Roles = "…")] en ASP.NET Core, políticas y claims.
- Protección frente a OWASP Top 10: consultas parametrizadas, validación, codificación de salida, tokens antifalsificación (CSRF), cabeceras de seguridad, gestión de secretos (Azure Key Vault, almacén de secretos de usuario), HTTPS obligatorio y HSTS.
- Criptografía: Java Cryptography Architecture (JCA/JCE) y System.Security.Cryptography en .NET; almacenes de claves (keystore JKS/PKCS#12).

### Trampas típicas del tribunal INAP
- Jakarta EE es la continuación de Java EE bajo la Eclipse Foundation; los paquetes pasaron de javax.* a jakarta.*.
- Tomcat es un contenedor de servlets, no un servidor de aplicaciones Jakarta EE completo.
- JPA es una especificación; Hibernate es una implementación.
- El driver JDBC tipo 4 es Java puro; el tipo 1 es el puente JDBC-ODBC.
- PreparedStatement precompila y evita la inyección SQL.
- Set no admite duplicados; List sí.
- Ensamblado .NET: unidad de despliegue, versionado y seguridad (.dll/.exe).
- NuGet es el gestor de paquetes de .NET; Maven y Gradle, los de Java.
- .NET MAUI es para interfaces multiplataforma nativas; Blazor para la web con C#.
- Los lenguajes oficiales de .NET son C#, F# y Visual Basic.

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
18. **[2018]** En el contexto de Java EE (ahora Jakarta EE), ¿en qué paquete se encuentran las clases e interfaces de Enterprise JavaBeans?
   - **Respuesta correcta:** javax.ejb
   - **Clave:** Las clases e interfaces EJB estaban en javax.ejb (en Jakarta EE 9 y posteriores, jakarta.ejb).
19. **[2018]** ¿Cuál de las siguientes opciones sobre ADO.NET y los proveedores de datos del framework .NET es FALSA?
   - **Respuesta correcta:** El objeto Operation permite invocar peticiones para recuperación y/o modificación de información sobre la fuente de datos.
   - **Clave:** En ADO.NET el objeto que ejecuta peticiones contra la fuente de datos es Command; «Operation» no existe.
20. **[2018]** Spring Boot es:
   - **Respuesta correcta:** Una plataforma que permite el desarrollo de aplicaciones web "autocontenidas" que llevan embebido el contenedor de servlets.
   - **Clave:** Spring Boot crea aplicaciones autocontenidas con el contenedor de servlets (Tomcat, Jetty…) embebido.
21. **[2025]** Dentro de la plataforma .NET, ¿cómo se denomina el componente encargado de ejecutar el manejo de excepciones y la recolección de basura (Garbage Collection)?
   - **Respuesta correcta:** CLR (Common Language Runtime).
   - **Clave:** El CLR (Common Language Runtime) es la máquina virtual de .NET: compila JIT y gestiona la memoria (recolección de basura), las excepciones y la seguridad de tipos. Kestrel es el servidor web de ASP.NET Core y MSBuild, el sistema de compilación.
22. **[2024]** ¿Cuál es la última versión de .NET con soporte a largo plazo?
   - **Respuesta correcta:** .NET 8.0
   - **Clave:** En la fecha del examen, la versión LTS más reciente era .NET 8 (noviembre de 2023). Las versiones LTS son las pares y tienen 3 años de soporte; después ha salido .NET 10 (noviembre de 2025), también LTS.
23. **[2024]** ¿Qué hará el siguiente código de JavaScript console.log(10 === ‘10')?
   - **Respuesta correcta:** Imprimirá false.
   - **Clave:** === es la igualdad estricta: compara valor y tipo sin convertirlos. 10 es un número y '10' una cadena, así que devuelve false. Con ==, que convierte tipos, daría true.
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
28. **[2019]** ¿Cuál es la funcionalidad de la herramienta "FACILITA"?
   - **Respuesta correcta:** Una herramienta de la Agencia Española de Protección de Datos para el tratamiento de datos personales de escaso riesgo.
   - **Clave:** FACILITA RGPD es una herramienta gratuita de la AEPD para empresas que tratan datos personales de escaso riesgo: genera la documentación básica para cumplir el RGPD.
29. **[2018]** En la plataforma .NET, ¿cuál es la unidad mínima de ejecución en el CLR?
   - **Respuesta correcta:** Assembly
   - **Clave:** El ensamblado (assembly, .dll o .exe) es la unidad mínima de despliegue, versionado y ejecución del CLR. Contiene el código MSIL y un manifiesto con sus metadatos.

## Tema III.6: Arquitectura cliente/servidor y multicapa; arquitecturas de servicios web y protocolos asociados

Modelo cliente/servidor (componentes, tipos de cliente, reparto de la lógica), arquitecturas de dos, tres y n capas y sus componentes (servidores web, de aplicaciones y de bases de datos, middleware), sistemas distribuidos, SOA y microservicios; servicios web SOAP (WSDL, UDDI, pila WS-*), REST (principios, métodos, códigos, OpenAPI), GraphQL, gRPC, mensajería y protocolos de seguridad e identidad (WS-Security, SAML, OAuth 2.0, OpenID Connect, JWT).

### Ideas clave para el examen
- Tres capas: presentación, lógica de negocio y datos.
- SOAP: mensajes XML (sobre, cabecera y cuerpo); WSDL describe el servicio; UDDI es el registro.
- REST: recursos con URI, interfaz uniforme con los verbos HTTP, sin estado, cacheable y en capas.
- Idempotentes: GET, PUT, DELETE, HEAD, OPTIONS. Seguros (no modifican): GET, HEAD, OPTIONS. POST no es idempotente.
- WS-SecureConversation (OASIS) establece contextos de seguridad compartidos; SAML intercambia aserciones de autenticación; OAuth 2.0 autoriza; OpenID Connect autentica sobre OAuth.

### Normativa y referencias oficiales
- W3C · SOAP 1.2 y WSDL 2.0 (https://www.w3.org/TR/soap12/)
- R. Fielding (2000): Architectural Styles… (REST) (https://ics.uci.edu/~fielding/pubs/dissertation/top.htm)
- OpenAPI Specification (https://spec.openapis.org/oas/latest.html)
- OASIS · WS-Security, SAML (https://www.oasis-open.org/standards/)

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

### 2. Arquitecturas de dos, tres y n capas
| Arquitectura | Reparto |
| --- | --- |
| Dos capas | Cliente (presentación y lógica) + servidor de base de datos. Sencilla, pero escala mal y la lógica está distribuida en los clientes |
| Tres capas | Presentación (interfaz) + lógica de negocio (servidor de aplicaciones) + datos (SGBD). Cada capa solo se comunica con la adyacente |
| N capas | Se añaden capas (servidor web, servicios, integración, caché, balanceo…); mayor escalabilidad y separación de responsabilidades |

- Capa (tier) física frente a nivel (layer) lógico: varias capas lógicas pueden residir en la misma máquina.
- Componentes típicos: balanceador de carga, servidor web (Apache httpd, Nginx, IIS: contenido estático y proxy inverso), servidor de aplicaciones (Tomcat, WildFly, Kestrel), servidor de bases de datos, caché (Redis) y colas de mensajes.
- Escalabilidad vertical (más recursos a la máquina) y horizontal (más máquinas detrás de un balanceador). Alta disponibilidad mediante redundancia y sesiones sin estado o compartidas.

### 3. Sistemas distribuidos, SOA y microservicios
- Sistema distribuido: conjunto de computadores independientes que se comunican por red y se coordinan para aparecer ante el usuario como un sistema único. Características: transparencia (de acceso, ubicación, replicación, fallos…), concurrencia, ausencia de reloj global, fallos independientes y escalabilidad. Teorema CAP (tema II.5).
- SOA (arquitectura orientada a servicios): la funcionalidad se expone como servicios reutilizables, débilmente acoplados y con contratos estándar; suele usar un bus de servicios empresarial (ESB) para orquestar, transformar y enrutar mensajes.
- Microservicios: aplicación compuesta por servicios pequeños, desplegables de forma independiente, cada uno con su propia base de datos, comunicados por API ligeras (REST, gRPC) o mensajería. Patrones: API Gateway, descubrimiento de servicios, circuit breaker, configuración centralizada, sagas para transacciones distribuidas. Se despliegan en contenedores (tema IV.3).
- Comunicación síncrona (petición-respuesta: REST, gRPC) frente a asíncrona (mensajería y eventos: colas JMS, RabbitMQ con AMQP, Apache Kafka, MQTT para IoT). Orquestación (un coordinador central) frente a coreografía (cada servicio reacciona a eventos).
- RPC (llamada a procedimiento remoto) y sus evoluciones: Java RMI, CORBA (ORB e IDL, del OMG), DCOM, XML-RPC, JSON-RPC y gRPC.

### 4. Servicios web SOAP
Un servicio web es un componente software que ofrece funcionalidad a través de la red mediante protocolos estándar e interoperables, con independencia de la plataforma y del lenguaje.

| Estándar | Función |
| --- | --- |
| SOAP (W3C) | Protocolo de mensajería basado en XML. Mensaje: Envelope (sobre), Header (cabecera opcional: seguridad, transacciones) y Body (cuerpo), con elemento Fault para errores. Transporte habitual HTTP (también SMTP o JMS) |
| WSDL (W3C) | Lenguaje XML que describe el servicio: tipos, mensajes, operaciones (portType/interface), enlaces (binding) y puntos de acceso (service/port). Es el contrato |
| UDDI (OASIS) | Registro para publicar y descubrir servicios (páginas blancas, amarillas y verdes); hoy en desuso |
| WSIL (Web Services Inspection Language) | Permite inspeccionar un sitio para descubrir los servicios que ofrece, de forma descentralizada |
| XML Schema (XSD) | Define los tipos de datos de los mensajes |

- Estilos: documento/literal (el recomendado por WS-I) y RPC/encoded. Enfoques de desarrollo: contract-first (primero el WSDL) o code-first.
- Pila WS-*: WS-Security (OASIS: firma y cifrado XML de los mensajes y tokens de seguridad: usuario/contraseña, X.509, SAML), WS-Trust (emisión de tokens por un STS), WS-SecureConversation (establecer y compartir contextos de seguridad y derivar claves de sesión), WS-Policy, WS-Addressing, WS-ReliableMessaging, WS-AtomicTransaction y WS-I Basic Profile (interoperabilidad).
- Ejemplos en la Administración: la Plataforma de Intermediación de Datos y los servicios SCSP, SIR, Notific@ y @firma exponen servicios web SOAP firmados con WS-Security (y cada vez más REST).

### 5. REST y API web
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

### 6. SOAP frente a REST
| Aspecto | SOAP | REST |
| --- | --- | --- |
| Naturaleza | Protocolo | Estilo arquitectónico |
| Formato | Solo XML | JSON (habitual), XML, texto, binario |
| Contrato | WSDL obligatorio | Opcional (OpenAPI) |
| Transporte | HTTP, SMTP, JMS… | HTTP |
| Estado | Puede mantener contexto | Sin estado |
| Seguridad | WS-Security a nivel de mensaje | TLS a nivel de transporte, OAuth 2.0 y JWT |
| Uso típico | Integraciones empresariales con requisitos formales (transacciones, firma de mensajes) | API web y móviles, microservicios |

### 7. Seguridad e identidad en servicios
- SAML 2.0 (OASIS): estándar XML para intercambiar aserciones de autenticación y autorización entre un proveedor de identidad (IdP) y un proveedor de servicios (SP); base del inicio de sesión único (SSO) federado. Cl@ve usa SAML para las pasarelas de identificación.
- OAuth 2.0 (RFC 6749): marco de AUTORIZACIÓN delegada. Roles: propietario del recurso, cliente, servidor de autorización y servidor de recursos. Flujos: código de autorización (con PKCE para aplicaciones públicas), credenciales de cliente y dispositivo; tokens de acceso y de refresco.
- OpenID Connect: capa de AUTENTICACIÓN sobre OAuth 2.0; emite un ID token en formato JWT.
- JWT (JSON Web Token, RFC 7519): cabecera, carga útil (claims) y firma, codificados en Base64URL y separados por puntos. Firmado (JWS), no necesariamente cifrado (JWE).
- Buenas prácticas: TLS siempre, autenticación mutua con certificados en integraciones entre organismos, limitación de peticiones (rate limiting) frente a la denegación de servicio, pasarela de API, validación de esquemas y registro de auditoría.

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

### Preguntas oficiales reales INAP 2019-2025 (16 preguntas)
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
8. **[2019]** ¿Cuál NO es una característica de los servicios REST?
   - **Respuesta correcta:** Usa la especificación UDDI para publicar y encontrar información sobre los servicios web expuestos.
   - **Clave:** UDDI pertenece al mundo SOAP/WSDL, no a REST. REST usa explícitamente los métodos HTTP, no guarda estado en el servidor y admite varios formatos, como JSON y XML.
9. **[2018]** En un documento WSDL, ¿cómo se denomina la operación que describe un servicio en el que se recibe un mensaje pero no se responde?
   - **Respuesta correcta:** One-way.
   - **Clave:** En WSDL 1.1 la operación one-way recibe un mensaje sin responder; notification es la inversa (el servicio envía sin recibir).
10. **[2018]** En cuanto a la tecnología REST utilizada para la construcción de sistemas con arquitectura orientada a servicios, indique la opción INCORRECTA:
   - **Respuesta correcta:** A pesar de la gran variedad de tipos de datos que podemos mandar con REST, no es posible utilizar el formato XML.
   - **Clave:** REST es independiente del formato: puede usar JSON, XML u otros.
11. **[2018]** ¿Cuál de los siguientes NO es un elemento en el esqueleto base de un mensaje SOAP 1.2?
   - **Respuesta correcta:** Title
   - **Clave:** Un mensaje SOAP tiene Envelope, Header (opcional) y Body (y Fault para errores); no existe Title.
12. **[2025]** En una arquitectura microservicios con Jakarta EE, ¿qué especificación se utiliza para crear servicios REST?
   - **Respuesta correcta:** Jakarta RESTful Web Services.
   - **Clave:** Jakarta RESTful Web Services (antes JAX-RS) es la especificación para crear servicios REST con anotaciones como @Path o @GET.
13. **[2022]** En una arquitectura cliente/servidor, cuál de las siguientes afirmaciones es INCORRECTA en el ámbito de las arquitecturas multinivel:
   - **Respuesta correcta:** Menor coste de comunicaciones ya que consumen menos ancho de banda.
   - **Clave:** La afirmación incorrecta es la d): al haber más niveles hay más comunicación entre ellos, así que el coste de comunicaciones no disminuye. Las ventajas son la flexibilidad, la escalabilidad y la extensibilidad.
14. **[2022]** Señale la afirmación correcta con respecto a WSIL:
   - **Respuesta correcta:** Es un método alternativo al descubrimiento de servicios Web.
   - **Clave:** WSIL (WS-Inspection Language) es un método alternativo a UDDI para descubrir servicios web, mediante documentos de inspección publicados en el propio sitio. La c) describe UDDI y la d), la organización WS-I.
15. **[2018]** La API de Java para la implementación de servicios web RestFul es:
   - **Respuesta correcta:** JAX-RS
   - **Clave:** JAX-RS (hoy Jakarta RESTful Web Services) es la API de Java para servicios REST. JTA es para transacciones, JPA para persistencia y JSTL, la librería de etiquetas de JSP.
16. **[2018]** De la pila de especificaciones de los servicios web, indique cuál de los siguientes lenguajes se utiliza para la descripción de los mismos:
   - **Respuesta correcta:** WSDL
   - **Clave:** WSDL describe un servicio web: sus operaciones, mensajes, tipos y puntos de acceso. SOAP es el protocolo de mensajes y UDDI, el registro de servicios.

## Tema III.7: Aplicaciones web de front-end y de servidor, multiplataforma y multidispositivo. HTML, XML, navegadores y lenguajes de script

Es el segundo tema más preguntado del examen (78 preguntas oficiales entre 2018 y 2025, muchas en el supuesto del Bloque III). Cubre la arquitectura de las aplicaciones web (cliente-servidor, SPA, SSR, APIs); HTTP (métodos, códigos y cabeceras); HTML5 (estructura, semántica, formularios, multimedia y APIs); CSS3 (especificidad, modelo de caja, Flexbox, Grid, unidades y diseño adaptable); JavaScript y TypeScript (tipos, ámbito, asincronía, DOM, JSON); los frameworks de front-end (Angular, React, Vue); los navegadores y sus motores; XML con DTD, XSD, XPath y XSLT; el desarrollo de servidor y las sesiones (PHP, Java, .NET, Python, Node.js), la seguridad web básica y las aplicaciones multiplataforma (nativas, híbridas, multiplataforma y PWA).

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

### 5. CSS3: selectores, especificidad y modelo de caja
- Formas de aplicar CSS: en línea (atributo style), interna (<style>) y externa (<link rel="stylesheet">, la recomendada). Cascada: importancia (!important), especificidad y, a igualdad, la última regla declarada.
- Selectores: de tipo (p), clase (.nota), id (#menu), universal (*), atributo ([type="email"]), descendiente (nav a), hijo directo (ul > li), hermano adyacente (h2 + p), hermanos generales (h2 ~ p), pseudoclases (:hover, :focus, :required, :nth-child(2n), :not(), :has()) y pseudoelementos (::before, ::after, ::first-line, ::placeholder).
- Especificidad como (id, clase, tipo): #menu a = (1,0,1); .btn:hover = (0,2,0); input:required = (0,1,1); ul li a = (0,0,3). El estilo en línea gana a todos y !important gana incluso al en línea.
- Modelo de caja: content + padding + border + margin. Con box-sizing: content-box (por defecto) el width solo incluye el contenido; con border-box incluye padding y borde. Los márgenes verticales adyacentes colapsan.
- display: block, inline, inline-block, none (no ocupa espacio), flex, grid. visibility: hidden oculta pero mantiene el espacio.
- position: static (por defecto), relative (respecto a su posición normal), absolute (respecto al ancestro posicionado más cercano), fixed (respecto a la ventana) y sticky (relativo hasta un umbral de desplazamiento y luego fijo). z-index ordena las capas.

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

### 9. Frameworks y bibliotecas de front-end
| Tecnología | Origen y tipo | Claves para el examen |
| --- | --- | --- |
| Angular | Google; framework completo en TypeScript (sucesor de AngularJS) | Componentes con plantilla, estilos y clase; inyección de dependencias; servicios; enrutador; formularios; RxJS. Enlace: {{ }} interpolación, [propiedad], (evento) y [(ngModel)] doble enlace. Directivas *ngIf y *ngFor, y el control de flujo @if y @for de las versiones recientes. Angular CLI (ng new, ng serve) |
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
| PHP | PHP | Interpretado y embebido en HTML; superglobales $_GET, $_POST, $_REQUEST, $_COOKIE, $_SESSION (tras session_start()), $_SERVER, $_FILES y $GLOBALS; === igualdad estricta; frameworks Laravel y Symfony |
| Python | Python | Django (patrón MTV, ORM y panel de administración), Flask (microframework) y FastAPI (APIs asíncronas con tipado) |
| Node.js | JavaScript/TypeScript | Express y NestJS; E/S no bloqueante |
| Ruby on Rails | Ruby | MVC y convención sobre configuración (David Heinemeier Hansson) |

- Servidores web (Apache HTTP Server, Nginx, IIS) frente a servidores de aplicaciones (Tomcat, WildFly, WebLogic). Nginx se usa mucho como proxy inverso y balanceador.
- Sesiones: HTTP no tiene estado. El servidor crea una sesión con un identificador que viaja en una cookie (por ejemplo, JSESSIONID o PHPSESSID) y guarda los datos en el servidor. Alternativa sin estado: un token JWT firmado (cabecera, carga útil y firma) enviado en la cabecera Authorization.
- Buenas prácticas con las cookies de sesión: Secure, HttpOnly y SameSite; regenerar el identificador al iniciar sesión (contra la fijación de sesión) y caducidad por inactividad.
- Motores de plantillas: JSP y Thymeleaf (Java), Razor (.NET), Blade (Laravel) y Jinja2 (Python).

### 13. Seguridad básica de las aplicaciones web
| Ataque | Qué es | Defensa principal |
| --- | --- | --- |
| Inyección SQL | Datos del usuario que se interpretan como parte de una consulta (por ejemplo, añadir ' OR 1=1) | Consultas parametrizadas (PreparedStatement), ORM, validación y mínimo privilegio |
| XSS (Cross-Site Scripting) | Inyección de JavaScript que se ejecuta en el navegador de otros usuarios (reflejado, almacenado o basado en el DOM) | Codificar la salida según el contexto, CSP, cookies HttpOnly y evitar innerHTML con datos no fiables |
| CSRF (falsificación de peticiones) | El navegador de un usuario autenticado envía, sin saberlo, una petición a la aplicación | Tokens anti-CSRF, cookies SameSite y comprobar el origen |
| Clickjacking | La página se carga en un marco invisible para engañar al usuario | frame-ancestors en la CSP o X-Frame-Options |
| Fijación y robo de sesión | Reutilizar o capturar el identificador de sesión | HTTPS, HttpOnly, Secure y regenerar el identificador |

- Referencias: OWASP Top 10 (los riesgos más críticos de las aplicaciones web), OWASP ASVS (requisitos de verificación) y las guías del CCN-CERT. Las pruebas SAST analizan el código y las DAST, la aplicación en ejecución (temas III.9 y IV.5).

### 14. Aplicaciones multiplataforma y multidispositivo
| Enfoque | Tecnologías | Ventajas e inconvenientes |
| --- | --- | --- |
| Nativas | iOS: Swift con SwiftUI o UIKit (Xcode). Android: Kotlin con Jetpack Compose (Android Studio) | Máximo rendimiento y acceso al dispositivo; un desarrollo por plataforma |
| Multiplataforma con interfaz nativa o propia | React Native (JavaScript), Flutter (Dart, Google), .NET MAUI (C#, sucesor de Xamarin desde 2024) y Kotlin Multiplatform | Un código para varias plataformas con rendimiento casi nativo |
| Híbridas | Apache Cordova (antes PhoneGap), Ionic y Capacitor: una web dentro de una WebView | Reutilizan la web; menos rendimiento |
| PWA (aplicación web progresiva) | HTTPS + manifiesto web (nombre, iconos, display standalone) + service worker (caché y sin conexión) | Instalables desde el navegador, sin tienda y con una sola base de código; acceso al hardware más limitado |

- Multidispositivo: diseño adaptable, puntos de corte, imágenes adaptables (srcset), objetivos táctiles de al menos 44 px y entrada por teclado, ratón, táctil y voz.
- Las notificaciones push nativas usan los servicios de cada plataforma: APNs (Apple) y FCM (Google). Una WebView muestra contenido web dentro de una app nativa.
- Escritorio: Electron y Tauri (aplicaciones con tecnologías web) y .NET MAUI o WinUI.

### 15. Cómo lo pregunta el tribunal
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

### Preguntas oficiales reales INAP 2019-2025 (25 preguntas)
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
11. **[2023]** ¿Qué término está relacionado con XML-binary Optimized Packaging (XOP)?
   - **Respuesta correcta:** XOP Package
   - **Clave:** XOP empaqueta los datos binarios de un documento XML fuera del infoset, en un «XOP Package» (normalmente MIME multipart, como en MTOM), y los referencia con xop:Include.
12. **[2023]** ¿Cuál de los siguientes NO es un framework para javascript?
   - **Respuesta correcta:** JDBC
   - **Clave:** JDBC es la API de Java para conectarse a bases de datos. Angular y React son frameworks o librerías de JavaScript y Bootstrap, un framework de CSS y JS.
13. **[2023]** ¿Cuál de los siguientes lenguajes está relacionado con el desarrollo en backend?
   - **Respuesta correcta:** GO
   - **Clave:** Go es un lenguaje muy usado en el backend (servicios y APIs). Sass es un preprocesador CSS, XML un lenguaje de marcado y Angular, un framework de frontend.
14. **[2019]** Señale la respuesta correcta en relación a las tecnologías y herramientas de desarrollo front-end:
   - **Respuesta correcta:** Sass, Less y Stylus, son preprocesadores de CSS.
   - **Clave:** Sass, Less y Stylus son preprocesadores de CSS. Postman sirve para probar APIs REST, Node.js está construido sobre el motor V8 de Chrome y Bootstrap es un framework de interfaz.
15. **[2019]** En el lenguaje XML, ¿cuál de las siguientes sentencias sería correcta para añadir comentarios?
   - **Respuesta correcta:** <!-- Aquí va el comentario -->
   - **Clave:** En XML los comentarios se escriben <!-- comentario --> y no pueden contener la secuencia «--».
16. **[2019]** Indique cuál de las siguientes característica de JavaScript es INCORRECTA:
   - **Respuesta correcta:** Proporciona funciones de segunda clase.
   - **Clave:** La afirmación incorrecta es la b): en JavaScript las funciones son de primera clase, es decir, se pueden asignar a variables, pasar como argumento y devolver.
17. **[2018]** Con respecto a JSON, señale la correcta:
   - **Respuesta correcta:** Es un formato de intercambio de datos.
   - **Clave:** JSON (JavaScript Object Notation) es un formato ligero de intercambio de datos, independiente del lenguaje.
18. **[2018]** Señale cuál NO es una opción a la hora de desarrollar una aplicación móvil:
   - **Respuesta correcta:** Desarrollo de aplicaciones web graduales.
   - **Clave:** Las apps móviles pueden ser nativas, híbridas o web progresivas (PWA). «Web graduales» no existe.
19. **[2018]** ¿Cuál de las siguientes opciones representa una de las nuevas etiquetas introducidas por HTML5?
   - **Respuesta correcta:** <progress>
   - **Clave:** <progress> es una etiqueta nueva de HTML5; <socialmedia>, <blog> y <navigation> no existen (la de navegación es <nav>).
20. **[2018]** Considerando como premisa la existencia del archivo foto.jpg en la misma ubicación que el archivo que contiene el código HTML indicado a continuación, ¿qué mostraría en pantalla el siguiente código?
<a href="https://www.boe.es"><img src="foto.jpg" alt="Acceso al BOE"/></a>
   - **Respuesta correcta:** Mostraría la imagen foto.jpg siendo esta un hipervínculo a la página https://www.boe.es
   - **Clave:** Si la imagen existe se muestra y actúa como enlace; el texto alt solo aparece si la imagen no carga o para tecnologías de apoyo.
21. **[2022]** ¿Cuál de estos elementos permiten definir la presentación y estilos de una página web?
   - **Respuesta correcta:** CSS
   - **Clave:** CSS (hojas de estilo en cascada) define la presentación de las páginas web. XSS es un ataque (Cross-Site Scripting).
22. **[2022]** Cuál es una de las restricciones básicas que introduce XHTML referente a la sintaxis de sus etiquetas:
   - **Respuesta correcta:** Para elementos vacíos, se requieren etiquetas finales.
   - **Clave:** XHTML exige cerrar todos los elementos, también los vacíos (<br />). Además, las etiquetas van en minúscula, el anidamiento debe ser correcto y los atributos no se pueden minimizar.
23. **[2019]** Señale la respuesta correcta en relación a las tecnologías y herramientas de desarrollo front-end:
   - **Respuesta correcta:** Sass, Less y Stylus, son preprocesadores de CSS.
   - **Clave:** Sass, Less y Stylus son preprocesadores de CSS. Postman sirve para probar APIs REST, Node.js está construido sobre el motor V8 de Chrome y Bootstrap es un framework de interfaz.
24. **[2019]** ¿Cuál de los siguientes registros DNS proporciona información sobre las características básicas del dominio y de la zona en la que se encuentra?
   - **Respuesta correcta:** SOA
   - **Clave:** El registro SOA (Start of Authority) contiene los datos básicos de la zona: servidor primario, correo del responsable, número de serie y temporizadores (refresh, retry, expire, TTL mínimo).
25. **[2018]** Señale cuál de las siguientes es una plataforma para el desarrollo de apps multiplataforma de Microsoft:
   - **Respuesta correcta:** Xamarin
   - **Clave:** Xamarin era la plataforma de Microsoft para crear apps multiplataforma en C#; su sucesora es .NET MAUI (el soporte de Xamarin terminó en mayo de 2024). PhoneGap, Titanium e Ionic no son de Microsoft.

## Tema III.8: Accesibilidad, diseño universal y usabilidad; confidencialidad y disponibilidad en puestos de usuario; seguridad en el desarrollo

Marco normativo de la accesibilidad digital (Directiva 2016/2102, RD 1112/2018, norma UNE-EN 301 549, Ley 11/2023), pautas WCAG (principios, niveles, criterios), diseño universal y técnicas de accesibilidad; usabilidad (ISO 9241, heurísticas de Nielsen, diseño centrado en el usuario y pruebas); protección de la confidencialidad y la disponibilidad en el puesto de usuario; y seguridad en el ciclo de desarrollo (principios, modelado de amenazas, OWASP Top 10, SAST, DAST, IAST, SCA y pruebas de penetración).

### Ideas clave para el examen
- RD 1112/2018: sitios web y apps del sector público deben cumplir la UNE-EN 301 549 (equivalente a WCAG 2.1 nivel AA) y publicar una declaración de accesibilidad.
- WCAG: principios perceptible, operable, comprensible y robusto (POUR); niveles A, AA y AAA.
- Usabilidad (ISO 9241-11): grado en que un producto puede ser usado por usuarios específicos para lograr objetivos con eficacia, eficiencia y satisfacción en un contexto de uso.
- SAST: código fuente, caja blanca, sin ejecutar. DAST: aplicación en ejecución, caja negra. IAST: instrumentación en ejecución. SCA: dependencias de terceros.
- OWASP Top 10 (2021): el primer riesgo es la pérdida de control de acceso; la inyección es el tercero.

### Normativa y referencias oficiales
- RD 1112/2018, accesibilidad de sitios web y aplicaciones móviles del sector público (https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699)
- W3C · WCAG 2.2 (https://www.w3.org/TR/WCAG22/)
- Portal de Accesibilidad (PAe) y Observatorio de Accesibilidad Web (https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Accesibilidad.html)
- OWASP Top 10 (https://owasp.org/www-project-top-ten/)

### 1. Marco normativo de la accesibilidad digital
- Directiva (UE) 2016/2102, sobre la accesibilidad de los sitios web y aplicaciones para dispositivos móviles de los organismos del sector público, transpuesta por el Real Decreto 1112/2018, de 7 de septiembre.
- Ámbito del RD 1112/2018: todo el sector público (AGE, CCAA, entidades locales, sector público institucional, universidades) y otras entidades financiadas mayoritariamente con fondos públicos. Exclusiones y excepciones: documentos ofimáticos publicados antes del 20-9-2018 (salvo necesarios para procesos administrativos activos), contenidos multimedia pregrabados anteriores al 23-9-2020, multimedia en directo, mapas en línea (si se da alternativa), contenidos de terceros no financiados ni controlados por el organismo, archivos que no se actualizan y extranets o intranets anteriores al 23-9-2019 hasta su revisión sustancial.
- Requisitos: cumplir la norma armonizada UNE-EN 301 549 (requisitos de accesibilidad de productos y servicios TIC), que para la web incorpora los criterios de nivel A y AA de las WCAG 2.1. Carga desproporcionada: puede alegarse motivadamente.
- Declaración de accesibilidad: obligatoria, en formato accesible, con la situación de cumplimiento, el contenido no accesible y sus alternativas, la fecha y un mecanismo de comunicación (consultas, quejas y solicitudes de información accesible). Se revisa y actualiza periódicamente (al menos una vez al año).
- Comunicaciones y quejas de los usuarios: respuesta en el plazo de 20 días hábiles; si no es satisfactoria, procedimiento de reclamación.
- Seguimiento: cada Administración designa una Unidad responsable de accesibilidad; el Observatorio de Accesibilidad Web (SGAD) realiza revisiones periódicas, y España informa a la Comisión Europea.
- Otras normas: Ley General de derechos de las personas con discapacidad (RDL 1/2013) y Ley 11/2023 (transposición del Acta Europea de Accesibilidad, Directiva 2019/882, para productos y servicios del sector privado: aplicable desde el 28-6-2025).

### 2. Pautas WCAG
Las Pautas de Accesibilidad para el Contenido Web (WCAG) son la recomendación de la Iniciativa de Accesibilidad Web (WAI) del W3C. Versiones: WCAG 1.0 (1999), 2.0 (2008, norma ISO/IEC 40500), 2.1 (2018, añade criterios para móviles y discapacidad cognitiva y baja visión) y 2.2 (2023, añade 9 criterios, como el tamaño mínimo de los objetivos táctiles y el foco no oculto). WCAG 3.0 está en desarrollo.

| Principio | Significado | Ejemplos de criterios |
| --- | --- | --- |
| Perceptible | La información y la interfaz deben presentarse de forma que los usuarios puedan percibirlas | Texto alternativo en imágenes (1.1.1), subtítulos y audiodescripción, contenido adaptable, contraste mínimo 4,5:1 para texto normal y 3:1 para texto grande (1.4.3, nivel AA), redimensionado al 200 %, ajuste del contenido sin desplazamiento horizontal |
| Operable | Los componentes y la navegación deben poder utilizarse | Todo accesible por teclado (2.1.1), sin trampas de teclado, tiempo suficiente, no provocar convulsiones (no más de 3 destellos por segundo), saltar bloques, títulos de página, orden del foco, propósito de los enlaces, foco visible |
| Comprensible | La información y el manejo deben ser comprensibles | Idioma de la página (lang), comportamiento predecible, identificación de errores, etiquetas e instrucciones, sugerencias ante errores |
| Robusto | El contenido debe poder interpretarse por diversos agentes de usuario, incluidas las tecnologías de apoyo | Nombre, función y valor de los componentes (ARIA), mensajes de estado |

- Niveles de conformidad: A (mínimo), AA (el exigido por la normativa) y AAA (máximo). Cada pauta tiene criterios de conformidad verificables.
- WAI-ARIA: atributos para dotar de semántica accesible a componentes dinámicos (role, aria-label, aria-expanded, aria-live). Primera regla de ARIA: usar HTML nativo siempre que sea posible.
- Tecnologías de apoyo: lectores de pantalla (JAWS, NVDA, VoiceOver, TalkBack), magnificadores, líneas braille, control por voz y conmutadores.
- Evaluación: herramientas automáticas (WAVE, axe, Lighthouse, TAW, Access Monitor del Observatorio) que solo detectan una parte de los problemas, más revisión manual y pruebas con usuarios.

### 3. Diseño universal
- Diseño universal o diseño para todas las personas: diseñar entornos, productos y servicios para que puedan utilizarlos todas las personas, en la mayor extensión posible, sin necesidad de adaptación ni diseño especializado (RDL 1/2013). No excluye los productos de apoyo cuando se necesiten.
- Los 7 principios del diseño universal (Center for Universal Design, 1997): uso equitativo; flexibilidad en el uso; uso simple e intuitivo; información perceptible; tolerancia al error; mínimo esfuerzo físico; y tamaño y espacio adecuados para el acercamiento y el uso.
- Accesibilidad universal: condición que deben cumplir entornos, productos y servicios para ser comprensibles, utilizables y practicables por todas las personas de forma segura, cómoda, autónoma y natural.
- Lectura fácil y lenguaje claro: técnicas para que los contenidos sean comprensibles por personas con dificultades de comprensión lectora (norma UNE 153101 EX de lectura fácil).

### 4. Usabilidad
| Las 10 heurísticas de Nielsen |  |
| --- | --- |
| 1. Visibilidad del estado del sistema | 6. Reconocer mejor que recordar |
| 2. Coincidencia entre el sistema y el mundo real | 7. Flexibilidad y eficiencia de uso |
| 3. Control y libertad del usuario | 8. Diseño estético y minimalista |
| 4. Consistencia y estándares | 9. Ayudar a reconocer, diagnosticar y recuperarse de errores |
| 5. Prevención de errores | 10. Ayuda y documentación |

- Definición (ISO 9241-11): grado en que un producto puede ser usado por usuarios específicos para conseguir objetivos específicos con eficacia, eficiencia y satisfacción en un contexto de uso especificado. Jakob Nielsen la descompone en facilidad de aprendizaje, eficiencia, facilidad de recuerdo, pocos errores y satisfacción.
- Diseño centrado en las personas (ISO 9241-210): proceso iterativo que entiende el contexto de uso, especifica requisitos de usuario, produce soluciones de diseño y las evalúa con usuarios.
- Métodos de evaluación: evaluación heurística por expertos, recorrido cognitivo, pruebas con usuarios (con 5 usuarios se detectan la mayoría de problemas según Nielsen), test A/B, ordenación de tarjetas (card sorting) para la arquitectura de la información, seguimiento ocular (eye tracking), cuestionarios como SUS (System Usability Scale) y analítica web.
- Arquitectura de la información, diseño de interacción, prototipado (baja y alta fidelidad, wireframes), guías de estilo y sistemas de diseño (en la AGE, la guía de comunicación digital y las plantillas del PAe).

### 5. Confidencialidad y disponibilidad en el puesto de usuario
| Objetivo | Medidas |
| --- | --- |
| Confidencialidad | Autenticación robusta (doble factor, Windows Hello, tarjeta), bloqueo automático de sesión por inactividad, política de puesto despejado y pantalla limpia, cifrado de disco (BitLocker, FileVault, LUKS) y de soportes extraíbles, control de dispositivos USB, prevención de fuga de datos (DLP), mínimo privilegio (usuarios sin derechos de administrador), clasificación y etiquetado de la información, borrado seguro y destrucción de soportes, filtros de privacidad y formación y concienciación |
| Integridad | Antimalware y EDR, actualizaciones y parches, listas blancas de aplicaciones, configuraciones de seguridad bastionadas (guías CCN-STIC), control de cambios |
| Disponibilidad | Copias de seguridad (carpetas redirigidas, sincronización con almacenamiento corporativo), redundancia, SAI, mantenimiento preventivo, inventario, imágenes de despliegue para restaurar rápidamente, soporte y gestión remota |

- Medidas del ENS para el puesto de trabajo (grupo mp.eq): puesto de trabajo despejado, bloqueo del puesto de trabajo, protección de dispositivos portátiles y medios alternativos; y para soportes (mp.si): marcado, cifrado, custodia, transporte y borrado y destrucción.
- Teletrabajo: acceso por VPN o escritorio virtual, equipos corporativos gestionados (MDM/UEM), redes domésticas seguras y separación de usos personales y profesionales (tema IV.9).

### 6. Seguridad en el desarrollo de sistemas
- Ciclo de vida de desarrollo seguro (S-SDLC): integrar la seguridad en todas las fases: requisitos de seguridad (y privacidad desde el diseño), diseño con modelado de amenazas, codificación segura, pruebas de seguridad, despliegue seguro y mantenimiento con gestión de vulnerabilidades. Marcos: Microsoft SDL, OWASP SAMM, NIST SSDF (SP 800-218) y la serie de guías del CCN. DevSecOps: seguridad automatizada en la integración continua.
- Principios de diseño seguro: mínimo privilegio, defensa en profundidad, fallo seguro (fail secure), seguridad por defecto, minimizar la superficie de ataque, separación de funciones, mediación completa, economía del mecanismo, no confiar en la seguridad por oscuridad y validar siempre las entradas.
- Modelado de amenazas STRIDE: suplantación (Spoofing), manipulación (Tampering), repudio (Repudiation), revelación de información (Information disclosure), denegación de servicio (Denial of service) y elevación de privilegios (Elevation of privilege).
- Codificación segura: consultas parametrizadas, validación de entradas por lista blanca, codificación de salida según el contexto, gestión segura de sesiones, almacenamiento de contraseñas con funciones de derivación lentas y sal (bcrypt, scrypt, Argon2, PBKDF2), criptografía estándar, gestión de secretos fuera del código, gestión de errores sin revelar información y registro de eventos de seguridad.
- Referencias: OWASP ASVS (estándar de verificación de seguridad de aplicaciones), CWE (catálogo de debilidades; CWE Top 25), CVE (vulnerabilidades concretas) y CVSS (puntuación de gravedad).

### 7. OWASP Top 10 y análisis de seguridad
| OWASP Top 10 (2021) | Mitigación principal |
| --- | --- |
| A01 Pérdida de control de acceso | Denegar por defecto, controles en el servidor, comprobar la propiedad de los recursos |
| A02 Fallos criptográficos | TLS, cifrado de datos sensibles en reposo, algoritmos robustos |
| A03 Inyección (SQL, comandos, LDAP; incluye XSS) | Consultas parametrizadas, validación y codificación de salida |
| A04 Diseño inseguro | Modelado de amenazas y patrones de diseño seguro |
| A05 Configuración de seguridad incorrecta | Bastionado, eliminar valores por defecto y funciones innecesarias |
| A06 Componentes vulnerables y desactualizados | Inventario de dependencias (SBOM), SCA y actualización |
| A07 Fallos de identificación y autenticación | Doble factor, protección contra fuerza bruta, gestión segura de sesiones |
| A08 Fallos de integridad del software y de los datos | Firmas, cadenas de suministro y CI/CD seguras, deserialización segura |
| A09 Fallos en el registro y la monitorización | Registrar eventos de seguridad y alertar |
| A10 Falsificación de peticiones del lado del servidor (SSRF) | Listas blancas de destinos y segmentación |

- Otros ataques frecuentes: XSS (Cross-Site Scripting: inyección de scripts en el navegador de la víctima; reflejado, almacenado y basado en DOM), CSRF (falsificación de petición en sitios cruzados: tokens antifalsificación y SameSite) y clickjacking (cabecera X-Frame-Options o frame-ancestors).
- SAST (Static Application Security Testing): analiza el código fuente o binario SIN ejecutarlo (caja blanca), en fases tempranas (SonarQube, Fortify, Checkmarx, Semgrep).
- DAST (Dynamic Application Security Testing): ataca la aplicación EN EJECUCIÓN desde fuera (caja negra) (OWASP ZAP, Burp Suite).
- IAST: agentes dentro de la aplicación en ejecución que combinan ambos enfoques. RASP: protección en tiempo de ejecución. SCA (Software Composition Analysis): detecta vulnerabilidades y licencias en las dependencias de terceros (OWASP Dependency-Check, Dependabot).
- Pruebas de penetración (pentesting), fuzzing (entradas aleatorias o malformadas) y revisión manual de código complementan los análisis automáticos.

### Trampas típicas del tribunal INAP
- El RD 1112/2018 exige el nivel AA (no AAA).
- La norma técnica de referencia es la UNE-EN 301 549.
- Contraste mínimo AA: 4,5:1 para texto normal y 3:1 para texto grande.
- Las quejas sobre accesibilidad se responden en 20 días hábiles.
- WCAG = pautas del W3C (WAI); sus principios son POUR.
- Usabilidad (ISO 9241-11): eficacia, eficiencia y satisfacción en un contexto de uso.
- SAST no ejecuta la aplicación; DAST sí.
- SCA analiza dependencias de terceros, no el código propio.
- En OWASP 2021, XSS se agrupa dentro de A03 Inyección.
- Las contraseñas se almacenan con funciones de derivación lentas y sal (bcrypt, Argon2), nunca con MD5 o SHA-1 a secas.

### Preguntas oficiales reales INAP 2019-2025 (18 preguntas)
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
11. **[2018]** Señale cuál NO es una pauta del Principio Perceptible de WCAG 2.1:
   - **Respuesta correcta:** Ataques epilépticos: No diseñar contenido que pueda causar ataques epilépticos.
   - **Clave:** El principio Perceptible tiene las pautas 1.1 Alternativas textuales, 1.2 Medios tempodependientes, 1.3 Adaptable y 1.4 Distinguible. «Convulsiones» (2.3) pertenece al principio Operable.
12. **[2018]** Con respecto a SonarQube, señale la INCORRECTA:
   - **Respuesta correcta:** Solución diseñada para realizar análisis dinámico del código fuente de manera automática.
   - **Clave:** SonarQube hace análisis estático, no dinámico, del código fuente.
13. **[2018]** Señale cuál de las siguientes descripciones se corresponde con la amenaza denominada "Clickjacking":
   - **Respuesta correcta:** Un usuario malicioso secuestra las pulsaciones de ratón dirigidas a un sitio aparentemente inocente y las redirige a otro sitio, engañando a usuarios de Internet.
   - **Clave:** El clickjacking oculta elementos de una web bajo otra aparentemente inocente para secuestrar los clics del usuario.
14. **[2018]** El estándar de accesibilidad para productos y servicios TIC que aplica a las Administraciones Públicas españolas es:
   - **Respuesta correcta:** UNE-EN 301549:2019
   - **Clave:** La norma armonizada para la accesibilidad TIC es la UNE-EN 301 549, que recoge los requisitos de WCAG para la web.
15. **[2024]** Uno de los expertos más reconocidos en usabilidad web, Jakob Nielsen, estableció 10 principios clave que todo diseñador web debe tener en cuenta. ¿Cuál de los siguientes NO es uno de ellos?
   - **Respuesta correcta:** Reconocimiento después que recuerdo.
   - **Clave:** El principio de Nielsen es «reconocimiento antes que recuerdo»: mostrar las opciones en lugar de obligar al usuario a recordarlas. La opción c) lo invierte.
16. **[2022]** Indique cuántos son los principios generales de usabilidad Web definidos por Jakob Nielsen:
   - **Respuesta correcta:** 10
   - **Clave:** Jakob Nielsen definió 10 heurísticas de usabilidad: visibilidad del estado del sistema, adecuación al mundo real, control y libertad, consistencia, prevención de errores, reconocimiento antes que recuerdo, flexibilidad, diseño minimalista, ayuda ante los errores y ayuda y documentación.
17. **[2019]** Según el WCAG 2.1, ¿qué pauta de las siguientes pertenece al principio Comprensible?
   - **Respuesta correcta:** Predecible
   - **Clave:** El principio Comprensible agrupa las pautas Legible, Predecible y Asistencia a la entrada de datos. Adaptable y Distinguible son del principio Perceptible y Navegable, del Operable.
18. **[2019]** Las siglas UI y UX hacen referencia a:
   - **Respuesta correcta:** Interfaz de usuario (User Interface) y experiencia de usuario (User eXperience).
   - **Clave:** UI (User Interface) es la interfaz visual con la que se interactúa y UX (User Experience), la experiencia global del usuario con el producto.

## Tema III.9: Repositorios y control de versiones, generación de código y documentación, metodologías de desarrollo, pruebas, integración continua y plataformas colaborativas

Sistemas de control de versiones (centralizados y distribuidos), Git (estados, comandos, ramas, flujos de trabajo) y repositorios de artefactos; generación de código y documentación; metodologías clásicas (cascada, espiral, Proceso Unificado, Métrica v3) y ágiles (Manifiesto, Scrum, Kanban, XP); tipos y niveles de pruebas; integración, entrega y despliegue continuos; y plataformas colaborativas.

### Ideas clave para el examen
- Git es distribuido: cada clon contiene el historial completo. Estados: modificado → preparado (staged, git add) → confirmado (committed, git commit).
- Métrica v3: procesos PSI, EVS, ASI, DSI, CSI, IAS y MSI; interfaces de Gestión de Proyectos, Seguridad, Aseguramiento de la Calidad y Gestión de la Configuración.
- Scrum: Product Owner, Scrum Master y Developers; Sprint de 1 mes como máximo; Daily de 15 minutos; artefactos: Product Backlog, Sprint Backlog e Incremento.
- Pruebas: unitarias → integración → sistema → implantación → aceptación; regresión tras cada cambio.
- CI: integrar y probar automáticamente en cada cambio (Jenkins, GitLab CI, GitHub Actions en .github/workflows).

### Normativa y referencias oficiales
- Métrica v3 (PAe) (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html)
- Guía de Scrum (2020) (https://scrumguides.org/)
- Manifiesto Ágil (https://agilemanifesto.org/iso/es/manifesto.html)
- Documentación de Git (https://git-scm.com/book/es/v2)

### 1. Control de versiones
- Un sistema de control de versiones (VCS) registra los cambios de los ficheros a lo largo del tiempo, permite volver a versiones anteriores, trabajar en paralelo en ramas y saber quién cambió qué y cuándo. Es parte de la gestión de la configuración del software.
- Centralizados (CVCS): un único servidor con el repositorio (CVS, Subversion/SVN). Distribuidos (DVCS): cada desarrollador tiene una copia completa del repositorio con todo el historial (Git, Mercurial). Git fue creado por Linus Torvalds en 2005 para el desarrollo del núcleo Linux.
- Conceptos: repositorio, rama (branch), confirmación (commit) con identificador hash, etiqueta (tag) para versiones, fusión (merge), conflicto, cabecera (HEAD), versión base (trunk/main).
- Versionado semántico (SemVer): MAYOR.MENOR.PARCHE (2.4.1): cambios incompatibles, nuevas funcionalidades compatibles y correcciones.

### 2. Git en la práctica
| Comando | Función |
| --- | --- |
| git init / git clone URL | Crear un repositorio / copiar uno remoto (con todo su historial) |
| git status | Estado de los ficheros (modificados, preparados, sin seguimiento) |
| git add fichero | Pasar cambios al área de preparación (staging area o índice): estado «staged» |
| git commit -m "mensaje" | Guardar en el repositorio LOCAL una instantánea de los cambios preparados |
| git log / git diff / git blame | Historial de confirmaciones / diferencias / autor de cada línea |
| git branch / git switch (checkout) | Crear y listar ramas / cambiar de rama |
| git merge rama / git rebase | Fusionar ramas / reaplicar confirmaciones sobre otra base (historial lineal) |
| git fetch / git pull / git push | Traer cambios del remoto sin fusionar / traer y fusionar / enviar confirmaciones locales al remoto |
| git stash | Guardar temporalmente cambios sin confirmar |
| git revert / git reset | Crear una confirmación que deshace otra (seguro en ramas compartidas) / mover la rama a otra confirmación (reescribe historial) |
| git tag v1.0 | Marcar una versión |
| git cherry-pick hash | Aplicar una confirmación concreta en la rama actual |

- Tres áreas: directorio de trabajo, área de preparación (índice) y repositorio (.git). Estados de un fichero: sin seguimiento (untracked), modificado, preparado (staged) y confirmado (committed).
- El fichero .gitignore indica qué no se versiona (binarios, dependencias, secretos). Tras clonar un proyecto hay que restaurar las dependencias (npm install, mvn install, dotnet restore).
- Flujos de trabajo: GitFlow (ramas main, develop, feature, release y hotfix), GitHub Flow (main siempre desplegable y ramas de funcionalidad con pull request) y desarrollo basado en tronco (trunk-based) con integraciones frecuentes.
- Solicitud de incorporación (pull request en GitHub, merge request en GitLab): propuesta de fusión con revisión de código y verificación automática.
- Para localizar el commit que introdujo un error: git bisect (búsqueda binaria en el historial).

### 3. Repositorios de artefactos, generación de código y documentación
- Repositorios de artefactos y paquetes: Maven Central, npm, NuGet, PyPI y repositorios corporativos (Nexus, Artifactory, GitLab Package Registry); registros de imágenes de contenedores (Docker Hub, Harbor). Garantizan versiones reproducibles.
- Generación de código: herramientas CASE (ingeniería del software asistida por ordenador), generadores a partir de modelos (MDA/MDE desde UML), andamiaje de frameworks (Angular CLI, Spring Initializr, dotnet new), generación de clientes a partir de contratos (WSDL, OpenAPI) y asistentes de IA.
- Documentación del código: comentarios estructurados que generan documentación automática: Javadoc (Java, etiquetas @param, @return), Doxygen (C/C++ y otros), Sphinx (Python), documentación XML en C#, JSDoc. Documentación de API con OpenAPI/Swagger.
- Documentación del proyecto: README (incorporación de nuevos desarrolladores), CONTRIBUTING, CHANGELOG, licencias, wikis, manuales de usuario y de explotación, y diagramas (UML, C4). Docs as code: la documentación se versiona con el código (Markdown, AsciiDoc).
- Formateadores y analizadores estáticos: Prettier, Black, ESLint, Checkstyle; calidad y deuda técnica: SonarQube.

### 4. Metodologías clásicas y Métrica v3
| Modelo | Características |
| --- | --- |
| Cascada (Royce, 1970) | Fases secuenciales: requisitos, análisis, diseño, codificación, pruebas y mantenimiento. Simple y documentado, pero rígido y con entregas tardías |
| Modelo en V | Cascada que asocia cada fase de desarrollo con su nivel de pruebas |
| Incremental e iterativo | Se entrega el sistema en incrementos funcionales sucesivos |
| Espiral (Boehm, 1986) | Iteraciones guiadas por el análisis de RIESGOS: planificación, análisis de riesgos, ingeniería y evaluación |
| Prototipado | Se construyen prototipos para validar requisitos con el usuario |
| Proceso Unificado (RUP) | Dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. Fases: inicio, elaboración, construcción y transición; usa UML |

- Métrica v3: metodología de planificación, desarrollo y mantenimiento de sistemas de información promovida por el Consejo Superior de Administración Electrónica (versión 3, 2001). Basada en ISO/IEC 12207 y aplicable a desarrollos estructurados y orientados a objetos.
- Procesos principales: Planificación de Sistemas de Información (PSI); Desarrollo de Sistemas de Información, que comprende Estudio de Viabilidad (EVS), Análisis (ASI), Diseño (DSI), Construcción (CSI) e Implantación y Aceptación (IAS); y Mantenimiento de Sistemas de Información (MSI).
- Interfaces: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).
- Participantes por perfiles: directivo, jefe de proyecto, consultor, analista y programador. Cada tarea define sus participantes, productos de entrada y salida y las técnicas y prácticas aplicables.
- Técnicas de Métrica v3: diagramas de flujo de datos (DFD: procesos, flujos, almacenes de datos y entidades externas, con niveles de descomposición y balanceo), modelo E/R extendido, normalización, casos de uso, diagramas de clases, de interacción, de transición de estados, matrices, análisis coste-beneficio, factores críticos de éxito; prácticas como sesiones JAD (diseño conjunto), JRP y pruebas.
- Optimización del modelo físico de datos en DSI: desnormalización controlada para reducir o simplificar el número de accesos.

### 5. Metodologías ágiles
- Manifiesto Ágil (2001): valoramos más a los individuos y su interacción que los procesos y las herramientas; el software funcionando que la documentación exhaustiva; la colaboración con el cliente que la negociación contractual; y la respuesta ante el cambio que seguir un plan. Lo acompañan 12 principios.
- Scrum (Guía de Scrum 2020): marco empírico (transparencia, inspección y adaptación). Equipo Scrum: Product Owner (maximiza el valor y gestiona el Product Backlog), Scrum Master (facilita y elimina impedimentos; líder al servicio del equipo) y Developers. Eventos: Sprint (iteración de duración fija de 1 mes o menos), Sprint Planning (máximo 8 h para un sprint de un mes), Daily Scrum (15 minutos), Sprint Review (máximo 4 h) y Sprint Retrospective (máximo 3 h). Artefactos con sus compromisos: Product Backlog (objetivo del producto), Sprint Backlog (objetivo del sprint) e Incremento (definición de terminado).
- Kanban: flujo continuo visualizado en un tablero (por hacer, en curso, hecho), límites al trabajo en curso (WIP), gestión del flujo y mejora continua; métricas como el tiempo de ciclo y el lead time.
- XP (Programación Extrema, Kent Beck): programación en parejas, desarrollo guiado por pruebas (TDD), integración continua, refactorización, entregas pequeñas, diseño simple y propiedad colectiva del código.
- Otras: Lean, DSDM, Crystal, FDD; marcos escalados (SAFe, LeSS). Prácticas: historias de usuario (como… quiero… para…; criterios INVEST), estimación con puntos y planning poker, gráfico de trabajo pendiente (burndown), BDD (desarrollo guiado por el comportamiento) y DevOps.

### 6. Pruebas del software
| Nivel (Métrica v3) | Objetivo |
| --- | --- |
| Unitarias | Verificar cada componente aislado (JUnit, NUnit, xUnit, pytest), con objetos simulados (mocks) |
| De integración | Verificar el correcto ensamblaje y la interacción entre componentes o subsistemas (enfoques ascendente, descendente o big bang) |
| Del sistema | Verificar el sistema completo frente a los requisitos: funcionales, de rendimiento, de seguridad, de volumen, de sobrecarga, de usabilidad, de operación… |
| De implantación | Verificar el funcionamiento en el entorno de operación real |
| De aceptación | Validación por el usuario de que el sistema cumple sus necesidades, para su aceptación |
| De regresión | Comprobar que los cambios no han introducido errores en lo que ya funcionaba |

- Técnicas: caja blanca o estructurales (cobertura de sentencias, decisiones, caminos; complejidad ciclomática de McCabe) y caja negra o funcionales (particiones de equivalencia, valores límite, tablas de decisión).
- Pruebas no funcionales: de rendimiento (tiempos de respuesta dentro de los intervalos establecidos), de carga y estrés (Apache JMeter, Gatling, k6), de seguridad (tema III.8) y de usabilidad y accesibilidad.
- Automatización: Selenium WebDriver (automatiza acciones en el navegador para pruebas funcionales de interfaz), Cypress y Playwright (extremo a extremo), Postman (API), Cucumber (BDD con Gherkin), Jasmine y Karma o Jest (JavaScript/Angular). Pirámide de pruebas: muchas unitarias, menos de integración y pocas de extremo a extremo.
- TDD: escribir primero la prueba que falla, después el código mínimo para pasarla y refactorizar (rojo-verde-refactorizar).
- Productos de prueba y calidad frente a otros: JUnit, NUnit, Selenium, JMeter, SoapUI y SonarQube son de pruebas o calidad; Git, Jenkins o Maven no son productos de pruebas en sí.

### 7. Integración, entrega y despliegue continuos
- Integración continua (CI): los desarrolladores integran su código en la rama principal con frecuencia (varias veces al día) y cada cambio dispara automáticamente la compilación, las pruebas y el análisis de calidad.
- Entrega continua (CD): el software está siempre listo para desplegarse en producción tras superar el pipeline; el paso a producción es manual. Despliegue continuo: el paso a producción también es automático.
- Pipeline típico: obtener código → compilar → pruebas unitarias → análisis estático y de seguridad (SAST, SCA) → empaquetado (artefacto o imagen) → despliegue en preproducción → pruebas de integración y aceptación → despliegue en producción.
- Herramientas: Jenkins (Jenkinsfile), GitLab CI/CD (.gitlab-ci.yml), GitHub Actions (workflows en ficheros YAML dentro de .github/workflows), Azure DevOps Pipelines, Tekton, Argo CD (GitOps). Los secretos se guardan en el almacén de secretos de la plataforma, nunca en el código.
- Estrategias de despliegue: azul-verde (blue-green), canario (canary), despliegue progresivo y conmutadores de funcionalidad (feature flags). Infraestructura como código (Terraform, Ansible).
- DevOps: cultura y prácticas que unen desarrollo y operaciones (automatización, medición, colaboración); DevSecOps incorpora la seguridad.

### 8. Plataformas colaborativas
- Forjas y plataformas de desarrollo: GitHub, GitLab, Bitbucket y Azure DevOps (repositorios, incidencias, revisiones de código, CI/CD, wikis). En la Administración: el Centro de Transferencia de Tecnología (CTT) y forjas corporativas.
- Gestión de proyectos e incidencias: Jira, Redmine, GitLab Issues, Trello; gestión de conocimiento: Confluence, wikis.
- Comunicación y trabajo en equipo: Microsoft Teams, Slack, Mattermost; ofimática colaborativa en la nube (Microsoft 365, Google Workspace; en la AGE, soluciones propias o en la nube SARA).
- Gestión de responsabilidades: matriz RACI (Responsable: quien hace el trabajo; Aprobador o Accountable: quien rinde cuentas y aprueba, solo uno por tarea; Consultado; Informado).
- Monitorización y observabilidad de aplicaciones en producción (APM): Datadog, New Relic, Dynatrace, Prometheus y Grafana, ELK/OpenSearch.

### Trampas típicas del tribunal INAP
- «Staged» es el estado de los cambios preparados con git add, aún no confirmados.
- git commit guarda en el repositorio LOCAL; git push lo envía al remoto.
- git fetch no fusiona; git pull = fetch + merge.
- Git es distribuido; Subversion es centralizado.
- Métrica v3: el estudio de viabilidad es EVS; la construcción, CSI; la implantación y aceptación, IAS.
- Las pruebas que verifican el ensamblaje entre componentes son las de INTEGRACIÓN.
- Scrum: el Sprint dura como máximo un mes; la Daily, 15 minutos; el Scrum Master no es jefe del equipo.
- En RACI la «A» es Accountable (aprobador), no «asistente».
- Entrega continua: paso manual a producción; despliegue continuo: automático.
- JMeter es de pruebas de carga; Selenium automatiza el navegador.

### Preguntas oficiales reales INAP 2019-2025 (27 preguntas)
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
22. **[2025]** ¿Cuál es la finalidad de WSDL 2.0, según la especificación del W3C?
   - **Respuesta correcta:** Ser un lenguaje XML para describir servicios web, permitiendo describir el servicio a partir de un modelo abstracto de lo que ofrece.
   - **Clave:** WSDL 2.0 es un lenguaje XML para describir servicios web a partir de un modelo abstracto (interfaces y operaciones) y su vinculación concreta. La opción b) describe SOAP, la c) HTTP/REST y la d) WebSocket.
23. **[2025]** En el ámbito de los sistemas de control de versiones como Git, ¿qué se entiende por un repositorio?
   - **Respuesta correcta:** Un espacio que contiene el conjunto de archivos de un proyecto y el historial completo de cambios de cada uno de ellos, permitiendo almacenar, versionar y gestionar su evolución a lo largo del tiempo.
   - **Clave:** Un repositorio contiene los ficheros del proyecto y el historial completo de sus cambios (commits, ramas y etiquetas). En Git cada clon local es un repositorio completo.
24. **[2025]** Según el HTML Living Standard de WHATWG, ¿en qué posición debe aparecer la declaración DOCTYPE dentro de la estructura de un documento HTML?
   - **Respuesta correcta:** En la primera línea, antes del elemento raíz <html>.
   - **Clave:** La declaración <!DOCTYPE html> va al principio del documento, antes del elemento raíz <html>.
25. **[2024]** En el contexto de las metodologías de desarrollo de software, ¿cuál de los siguientes es un principio del Manifiesto Ágil?
   - **Respuesta correcta:** Son bienvenidos los requisitos cambiantes, incluso si llegan tarde al desarrollo.
   - **Clave:** El segundo principio del Manifiesto Ágil dice que se aceptan los requisitos cambiantes, incluso en etapas tardías del desarrollo. La medida principal de progreso es el software que funciona y los mejores diseños surgen de equipos autoorganizados.
26. **[2024]** Indique la opción correcta sobre un "repositorio bare" en el sistema de control de versiones Git:
   - **Respuesta correcta:** Un repositorio bare se suele usar para crear un repositorio central de Git remoto.
   - **Clave:** Un repositorio bare (git init --bare) no tiene directorio de trabajo, solo el contenido de .git, y se usa como repositorio central o remoto al que se hace push. La a) describe los hooks.
27. **[2019]** ¿Cuál de los siguientes NO es un principio del Manifiesto Ágil?
   - **Respuesta correcta:** El arte de maximizar la cantidad de trabajo realizado es esencial.
   - **Clave:** El principio dice «la simplicidad, o el arte de maximizar la cantidad de trabajo no realizado, es esencial». La opción b) cambia «no realizado» por «realizado».
