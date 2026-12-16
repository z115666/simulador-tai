window.TAI_TEMARIO = window.TAI_TEMARIO || {};
/* Bloque III · Desarrollo de sistemas — 9 temas (Anexo V, BOE-A-2026-24839).
   Revisión 2026-12-09: temario ampliado a nivel de academia (ideas clave, desarrollo, tablas, trampas). */
window.TAI_TEMARIO.III = [
 {
  "b": "III",
  "t": 1,
  "tit": "Modelización de datos: entidades, atributos y relaciones; diseño lógico y físico; modelo relacional y normalización",
  "normas": [
   {
    "nombre": "Métrica v3 · Técnicas y prácticas (PAe)",
    "url": "https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html"
   },
   {
    "nombre": "P. Chen (1976): The Entity-Relationship Model"
   },
   {
    "nombre": "E. F. Codd (1970): A Relational Model of Data",
    "url": "https://dl.acm.org/doi/10.1145/362384.362685"
   }
  ],
  "resumen": "Fases del diseño de bases de datos; modelo Entidad/Relación y su extensión (Métrica v3): entidades, atributos, relaciones, cardinalidades, entidades débiles y jerarquías; paso al modelo relacional; álgebra relacional; dependencias funcionales y formas normales; anomalías; desnormalización y diseño físico.",
  "clave": [
   "Diseño de BD: conceptual (E/R, independiente del SGBD) → lógico (modelo relacional) → físico (índices, particiones, almacenamiento).",
   "Cardinalidad de una relación: 1:1, 1:N o N:M; cardinalidad mínima/máxima (participación) de cada entidad: (0,1), (1,1), (0,N), (1,N).",
   "N:M → nueva tabla con las claves de ambas; 1:N → clave ajena en el lado N.",
   "1FN atómicos · 2FN sin dependencias parciales · 3FN sin dependencias transitivas · FNBC todo determinante es clave candidata.",
   "Anomalías que evita la normalización: de inserción, de modificación (actualización) y de borrado."
  ],
  "secciones": [
   {
    "h": "1. Proceso de diseño de una base de datos",
    "tabla": {
     "cols": [
      "Fase",
      "Resultado",
      "Herramientas"
     ],
     "rows": [
      [
       "Análisis de requisitos",
       "Qué datos y procesos necesita la organización",
       "Entrevistas, catálogo de requisitos"
      ],
      [
       "Diseño conceptual",
       "Esquema conceptual independiente del SGBD",
       "Modelo Entidad/Relación (extendido)"
      ],
      [
       "Diseño lógico",
       "Esquema lógico en el modelo del SGBD elegido",
       "Modelo relacional, reglas de transformación y normalización"
      ],
      [
       "Diseño físico",
       "Estructuras de almacenamiento y métodos de acceso",
       "Índices, particionamiento, agrupamiento (clusters), espacios de tablas, desnormalización controlada"
      ]
     ]
    },
    "p": "En Métrica v3 el modelo conceptual de datos se elabora en el proceso ASI (Análisis del Sistema de Información) y el modelo físico de datos en el DSI (Diseño del Sistema de Información). Las técnicas de «Modelo Entidad/Relación extendido» y «Normalización» forman parte de su catálogo de técnicas."
   },
   {
    "h": "2. El modelo Entidad/Relación",
    "tabla": {
     "cols": [
      "Elemento",
      "Definición",
      "Representación"
     ],
     "rows": [
      [
       "Entidad",
       "Objeto real o abstracto de interés para la organización del que se desea guardar información (ALUMNO, CURSO)",
       "Rectángulo"
      ],
      [
       "Entidad débil",
       "Su existencia depende de otra entidad (dependencia en existencia) y, a veces, también su identificación (dependencia en identificación). Ej.: LÍNEA de una FACTURA",
       "Rectángulo doble"
      ],
      [
       "Atributo",
       "Propiedad o característica de una entidad o relación. Tipos: simple o compuesto, monovaluado o multivaluado, obligatorio u opcional, almacenado o derivado (calculable)",
       "Elipse u óvalo (el derivado, discontinuo; el multivaluado, doble)"
      ],
      [
       "Dominio",
       "Conjunto de valores que puede tomar un atributo",
       "—"
      ],
      [
       "Identificador (clave)",
       "Atributo o conjunto mínimo de atributos que distingue cada ocurrencia de la entidad; puede haber identificadores alternativos",
       "Subrayado"
      ],
      [
       "Relación (interrelación)",
       "Asociación entre entidades. Grado: número de entidades que participan (unaria o reflexiva, binaria, ternaria…)",
       "Rombo"
      ],
      [
       "Cardinalidad de la relación",
       "Número máximo de ocurrencias relacionadas: 1:1, 1:N, N:M",
       "Etiqueta en el rombo"
      ],
      [
       "Cardinalidad de participación",
       "Mínimo y máximo de ocurrencias de una entidad que participan en la relación: (0,1), (1,1), (0,N), (1,N). Mínimo 0 = participación opcional; mínimo 1 = obligatoria",
       "Pares (mín, máx) junto a la entidad"
      ]
     ]
    },
    "lista": [
     "Un atributo es una propiedad de una entidad o de una relación (las relaciones N:M suelen tener atributos propios, como la NOTA en ALUMNO-ASIGNATURA).",
     "Las relaciones reflexivas (unarias) asocian una entidad consigo misma (EMPLEADO dirige a EMPLEADO)."
    ]
   },
   {
    "h": "3. Modelo E/R extendido (Métrica v3)",
    "lista": [
     "Generalización/especialización (jerarquía «es un»): un supertipo (PERSONA) y subtipos (EMPLEADO, CLIENTE) que heredan sus atributos. Puede ser total (toda ocurrencia del supertipo pertenece a algún subtipo) o parcial, y exclusiva o disjunta (pertenece a un solo subtipo) o solapada (puede pertenecer a varios).",
     "Agregación: una relación se trata como una entidad para poder relacionarla con otras.",
     "Restricciones entre relaciones: exclusividad (una ocurrencia participa en una relación o en otra, no en ambas), inclusión, exclusión e inclusividad.",
     "Métrica v3 denomina «cardinalidad» al número de ocurrencias de una entidad que pueden participar en la relación con una ocurrencia de la otra, y «tipo de correspondencia» al máximo de ocurrencias en cada sentido (1:1, 1:N, N:M)."
    ]
   },
   {
    "h": "4. El modelo relacional",
    "lista": [
     "Propuesto por E. F. Codd (IBM, 1970). Los datos se organizan en relaciones (tablas); cada relación tiene un esquema (nombre y atributos con sus dominios) y una extensión (conjunto de tuplas).",
     "Propiedades de una relación: no hay tuplas duplicadas, el orden de tuplas y atributos no es significativo y cada valor es atómico (1FN).",
     "Grado: número de atributos (columnas). Cardinalidad: número de tuplas (filas). Una tabla de 4 columnas y 7 filas tiene grado 4 y cardinalidad 7.",
     "Claves: superclave; clave candidata (superclave mínima); clave primaria (la candidata elegida, no admite nulos: integridad de entidad); claves alternativas; clave ajena o foránea (atributo que referencia la clave primaria de otra relación: integridad referencial; puede ser nula y repetirse).",
     "Acciones ante borrado o modificación de la tupla referenciada: NO ACTION/RESTRICT (se impide), CASCADE (se propaga), SET NULL y SET DEFAULT.",
     "Valor nulo: ausencia de valor (desconocido o no aplicable); se trata con lógica de tres valores."
    ]
   },
   {
    "h": "5. Transformación del modelo E/R al relacional",
    "tabla": {
     "cols": [
      "Elemento del E/R",
      "Transformación"
     ],
     "rows": [
      [
       "Entidad",
       "Tabla con sus atributos; el identificador pasa a clave primaria"
      ],
      [
       "Atributo multivaluado",
       "Tabla aparte con la clave de la entidad y el atributo"
      ],
      [
       "Atributo compuesto",
       "Se descompone en sus atributos simples"
      ],
      [
       "Relación 1:N",
       "La clave primaria del lado 1 se propaga como clave ajena a la tabla del lado N (los atributos de la relación también)"
      ],
      [
       "Relación 1:1",
       "Propagación de clave en uno de los sentidos (normalmente hacia la entidad con participación obligatoria) o fusión en una tabla si ambas son obligatorias"
      ],
      [
       "Relación N:M",
       "Nueva tabla cuya clave primaria combina las claves de las entidades participantes, más los atributos de la relación"
      ],
      [
       "Relación ternaria",
       "Nueva tabla con las claves de las tres entidades"
      ],
      [
       "Entidad débil",
       "Tabla cuya clave incluye la clave de la entidad fuerte (si hay dependencia en identificación)"
      ],
      [
       "Jerarquía",
       "Tres opciones: una sola tabla con todos los atributos y un discriminador; una tabla por subtipo; o una tabla para el supertipo y otra por subtipo con la misma clave"
      ]
     ]
    }
   },
   {
    "h": "6. Álgebra y cálculo relacional",
    "tabla": {
     "cols": [
      "Operador",
      "Resultado",
      "Equivalente SQL"
     ],
     "rows": [
      [
       "Selección σ",
       "Tuplas que cumplen una condición (filas)",
       "WHERE"
      ],
      [
       "Proyección π",
       "Atributos indicados (columnas), sin duplicados",
       "SELECT DISTINCT columnas"
      ],
      [
       "Unión ∪, diferencia −, intersección ∩",
       "Operan sobre relaciones compatibles (mismo grado y dominios)",
       "UNION, EXCEPT/MINUS, INTERSECT"
      ],
      [
       "Producto cartesiano ×",
       "Todas las combinaciones de tuplas",
       "CROSS JOIN"
      ],
      [
       "Combinación (join) ⋈",
       "Producto + selección por una condición; natural: igualdad de atributos comunes",
       "JOIN … ON"
      ],
      [
       "División ÷",
       "Tuplas relacionadas con TODAS las de otra relación",
       "NOT EXISTS anidados"
      ],
      [
       "Renombrado ρ",
       "Cambia nombres",
       "AS"
      ]
     ]
    },
    "p": "Operadores primitivos: selección, proyección, unión, diferencia, producto cartesiano y renombrado; el resto (intersección, join, división) se derivan de ellos. El cálculo relacional (de tuplas o de dominios) es declarativo y tiene la misma potencia expresiva (completitud relacional)."
   },
   {
    "h": "7. Dependencias funcionales y formas normales",
    "p": "Hay dependencia funcional X → Y cuando cada valor de X determina un único valor de Y. Es completa si Y depende de todo X y no de una parte; es transitiva si X → Z y Z → Y (sin que Z → X). La normalización descompone las relaciones para eliminar redundancias y anomalías sin perder información ni dependencias.",
    "tabla": {
     "cols": [
      "Forma normal",
      "Condición",
      "Ejemplo de violación"
     ],
     "rows": [
      [
       "1FN",
       "Todos los atributos son atómicos; no hay grupos repetitivos",
       "Una columna TELÉFONOS con varios números"
      ],
      [
       "2FN",
       "1FN y cada atributo no clave depende de la clave completa (no hay dependencias parciales). Solo puede violarse con claves compuestas",
       "En (alumno, asignatura) → nota, nombre_alumno depende solo de alumno"
      ],
      [
       "3FN",
       "2FN y ningún atributo no clave depende transitivamente de la clave",
       "empleado → departamento → nombre_departamento"
      ],
      [
       "FNBC (Boyce-Codd)",
       "Todo determinante (atributo del que otro depende) es clave candidata. Más estricta que la 3FN",
       "Determinantes que no son clave en relaciones con claves candidatas solapadas"
      ],
      [
       "4FN",
       "FNBC y sin dependencias multivaluadas no triviales",
       "Profesor con varias asignaturas y varios idiomas independientes en la misma tabla"
      ],
      [
       "5FN",
       "Sin dependencias de combinación (join) que no se deriven de las claves",
       "Casos de descomposición en tres o más proyecciones"
      ]
     ]
    },
    "lista": [
     "Anomalías de una relación no normalizada: de inserción (no se puede guardar un dato sin otro), de modificación o actualización (hay que cambiar el mismo dato en varias filas) y de borrado (al borrar una fila se pierde información de otro hecho).",
     "Desnormalización: en el diseño físico se puede reintroducir redundancia controlada para mejorar el rendimiento (lecturas frecuentes, data warehouses). Métrica v3 la recoge al optimizar el modelo físico."
    ]
   },
   {
    "h": "8. Diseño físico",
    "lista": [
     "Índices: estructuras (normalmente árboles B+) que aceleran las búsquedas a costa de espacio y de lentitud en inserciones y actualizaciones. Índice primario (sobre la clave), secundarios, únicos, compuestos (orden de columnas relevante), agrupados (clustered: ordenan físicamente la tabla) y de mapa de bits (bitmap: columnas de baja cardinalidad, entornos analíticos).",
     "Particionamiento: horizontal (por rangos de filas, listas o hash) o vertical (por columnas).",
     "Otros: vistas materializadas, espacios de tablas, tamaño de bloque, réplicas e índices de texto completo.",
     "Integridad: restricciones NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY y CHECK; disparadores para reglas complejas (tema III.3)."
    ]
   }
  ],
  "trampas": [
   "Un atributo puede pertenecer a una entidad o a una RELACIÓN (no solo a entidades).",
   "Grado = número de atributos; cardinalidad = número de tuplas. En el E/R, «grado» de una relación es el número de entidades que participan.",
   "La 2FN solo puede incumplirse cuando la clave primaria es compuesta.",
   "Toda relación en FNBC está en 3FN, pero no al revés.",
   "Una relación N:M siempre genera una tabla nueva; una 1:N, una clave ajena en el lado N.",
   "La proyección elimina duplicados en el álgebra relacional (en SQL hay que poner DISTINCT).",
   "Entidad débil: dependencia en existencia (siempre) y, a veces, en identificación.",
   "La desnormalización es una decisión de diseño FÍSICO para ganar rendimiento.",
   "Jerarquía total/parcial se refiere a la cobertura; exclusiva/solapada, a si una ocurrencia puede estar en varios subtipos."
  ]
 },
 {
  "b": "III",
  "t": 2,
  "tit": "Lenguajes de programación: tipos de datos, operadores, estructuras de control, recursividad, subprogramas y estructura de un programa",
  "normas": [
   {
    "nombre": "ISO/IEC 9899 (C), ISO/IEC 14882 (C++), Java Language Specification",
    "url": "https://docs.oracle.com/javase/specs/"
   },
   {
    "nombre": "Documentación oficial de Python",
    "url": "https://docs.python.org/es/3/"
   }
  ],
  "resumen": "Clasificación de los lenguajes (generaciones, paradigmas, nivel, traducción y tipado), tipos de datos simples y estructurados, operadores y precedencia, estructuras de control, subprogramas y paso de parámetros, recursividad, ámbito y gestión de memoria, estructura de un programa, programación estructurada y diseño modular (acoplamiento y cohesión), con ejemplos en Java, C/C++ y Python.",
  "clave": [
   "Generaciones: 1.ª máquina · 2.ª ensamblador · 3.ª alto nivel (C, C++, Java, Python) · 4.ª orientados a problema (SQL) · 5.ª lógicos/IA (Prolog).",
   "Compilador: traduce todo antes de ejecutar. Intérprete: traduce y ejecuta sentencia a sentencia. Java y C# compilan a código intermedio (bytecode, CIL) que ejecuta una máquina virtual con JIT.",
   "Paso por valor (copia) frente a paso por referencia (dirección).",
   "do…while se ejecuta al menos una vez; while, cero o más veces.",
   "Acoplamiento: mejor el de datos y peor el de contenido; el común comparte datos globales. Cohesión: mejor la funcional, peor la coincidental."
  ],
  "secciones": [
   {
    "h": "1. Clasificación de los lenguajes",
    "tabla": {
     "cols": [
      "Criterio",
      "Tipos"
     ],
     "rows": [
      [
       "Generación",
       "1GL lenguaje máquina (binario) · 2GL ensamblador (mnemotécnicos) · 3GL alto nivel imperativos (Fortran, COBOL, C, Pascal, C++, Java, Python) · 4GL orientados al problema, declarativos (SQL, generadores de informes) · 5GL basados en restricciones y lógica (Prolog)"
      ],
      [
       "Paradigma",
       "Imperativo o procedural (C, Pascal), orientado a objetos (Java, C#, Smalltalk), funcional (Haskell, Lisp, Erlang, F#), lógico (Prolog), declarativo (SQL, HTML), orientado a eventos y multiparadigma (C++, Python, JavaScript, Kotlin, Scala)"
      ],
      [
       "Nivel",
       "Bajo nivel (cercanos al hardware) y alto nivel (cercanos al lenguaje humano)"
      ],
      [
       "Traducción",
       "Compilados (C, C++, Go, Rust), interpretados (Python, JavaScript, PHP en su forma clásica) y mixtos con código intermedio y máquina virtual (Java → bytecode en la JVM; C# → CIL en el CLR), normalmente con compilación JIT"
      ],
      [
       "Tipado",
       "Estático (los tipos se comprueban al compilar: Java, C, C#) o dinámico (en ejecución: Python, JavaScript); fuerte (no hay conversiones implícitas inseguras: Python, Java) o débil (JavaScript, C)"
      ]
     ]
    },
    "lista": [
     "Proceso de compilación: análisis léxico (tokens), sintáctico (árbol), semántico (tipos), generación de código intermedio, optimización y generación de código objeto; el enlazador (linker) une los módulos y bibliotecas y genera el ejecutable.",
     "Errores: de compilación (sintaxis, tipos), de ejecución (división por cero, desbordamiento, null) y lógicos (el programa funciona pero da un resultado incorrecto)."
    ]
   },
   {
    "h": "2. Tipos de datos",
    "tabla": {
     "cols": [
      "Categoría",
      "Ejemplos",
      "Notas"
     ],
     "rows": [
      [
       "Simples o primitivos",
       "Enteros (byte 8 bits, short 16, int 32, long 64 en Java), reales (float 32, double 64), carácter (char: 16 bits Unicode en Java, 8 bits en C), lógico (boolean/bool)",
       "En Java los tipos primitivos tienen tamaño fijo en todas las plataformas"
      ],
      [
       "Enumerados",
       "enum Color { ROJO, VERDE }",
       "Conjunto finito de valores con nombre"
      ],
      [
       "Estructurados homogéneos",
       "Vector o array (unidimensional), matriz (bidimensional), cadena (string)",
       "Elementos del mismo tipo, en posiciones consecutivas de memoria y acceso por índice (desde 0 en C, Java y Python)"
      ],
      [
       "Estructurados heterogéneos",
       "Registro (struct en C, record en Pascal y Java), clase, tupla",
       "Campos de distinto tipo"
      ],
      [
       "Punteros y referencias",
       "int *p en C; referencias a objetos en Java",
       "Guardan direcciones de memoria"
      ],
      [
       "Colecciones dinámicas",
       "Listas, conjuntos, diccionarios o mapas",
       "Tamaño variable (ArrayList, HashMap, list, dict)"
      ]
     ]
    },
    "lista": [
     "Variables y constantes: una variable tiene nombre, tipo, valor, ámbito y tiempo de vida; las constantes no cambian (final en Java, const en C/C++).",
     "Conversión de tipos: implícita o promoción (int → long) y explícita o cast ((int) 3.7 = 3, trunca).",
     "Declaración de arrays: en Java int[] v = new int[10]; o int[] v = {1, 2, 3}; en C int v[] = {1, 2, 3}; (el compilador calcula el tamaño); en Python las listas son dinámicas: v = [1, 2, 3]."
    ]
   },
   {
    "h": "3. Operadores y expresiones",
    "tabla": {
     "cols": [
      "Tipo",
      "Operadores (sintaxis C/Java)",
      "Observaciones"
     ],
     "rows": [
      [
       "Aritméticos",
       "+  −  *  /  % (resto)",
       "Entre enteros, / es división entera (7/2 = 3); en Python // es la entera y / la real"
      ],
      [
       "Incremento",
       "++ y −−",
       "Prefijo (++i: incrementa y luego usa) o sufijo (i++: usa y luego incrementa)"
      ],
      [
       "Relacionales",
       "==  !=  <  >  <=  >=",
       "Devuelven un booleano. En Java, == entre objetos compara referencias; para el contenido, equals()"
      ],
      [
       "Lógicos",
       "&& (y), || (o), ! (no)",
       "Evaluación en cortocircuito: si el primer operando decide, no se evalúa el segundo"
      ],
      [
       "A nivel de bits",
       "& (AND), | (OR), ^ (XOR), ~ (NOT), << y >> (desplazamientos)",
       "En Java 6 ^ 3 = 5 (110 XOR 011 = 101); el operador de potencia NO es ^ (en Python es **)"
      ],
      [
       "Asignación",
       "=  +=  −=  *=  /=",
       "a += 2 equivale a a = a + 2"
      ],
      [
       "Condicional (ternario)",
       "condición ? valor1 : valor2",
       "Expresión que devuelve un valor"
      ]
     ]
    },
    "p": "Precedencia habitual (de mayor a menor): paréntesis, unarios (!, ++, −−), multiplicativos (* / %), aditivos (+ −), desplazamientos, relacionales, igualdad, AND de bits, XOR, OR de bits, AND lógico (&&), OR lógico (||), ternario y asignación. Ejemplo: con a=1, b=2, c=3, d=1, la expresión (a == d) && (b < c) es true."
   },
   {
    "h": "4. Estructuras de control (programación estructurada)",
    "p": "Teorema de Böhm-Jacopini (1966): todo algoritmo puede expresarse con solo tres estructuras: secuencia, selección e iteración. La programación estructurada evita el salto incondicional (goto).",
    "tabla": {
     "cols": [
      "Estructura",
      "Formas",
      "Comportamiento"
     ],
     "rows": [
      [
       "Secuencial",
       "Instrucciones una tras otra",
       "Ejecución en orden"
      ],
      [
       "Selectiva o condicional",
       "if, if-else, if-else if; switch/case (selección múltiple)",
       "En switch, sin break se «cae» al caso siguiente"
      ],
      [
       "Repetitiva: while",
       "while (cond) { … }",
       "Evalúa la condición ANTES: puede ejecutarse 0 veces"
      ],
      [
       "Repetitiva: do…while",
       "do { … } while (cond);",
       "Evalúa DESPUÉS: se ejecuta al menos 1 vez"
      ],
      [
       "Repetitiva: for",
       "for (inicio; condición; incremento); for-each (for (x : lista) en Java, for x in lista en Python)",
       "Número de iteraciones conocido"
      ],
      [
       "Control de bucles",
       "break (sale del bucle), continue (salta a la siguiente iteración), return",
       "—"
      ]
     ]
    }
   },
   {
    "h": "5. Subprogramas y paso de parámetros",
    "lista": [
     "Subprograma: bloque de código con nombre que resuelve una tarea y puede reutilizarse. Función: devuelve un valor. Procedimiento: no devuelve valor (en C/Java, función void). En POO se llaman métodos.",
     "Parámetros formales (en la definición) y reales o argumentos (en la llamada).",
     "Paso por valor: el subprograma recibe una copia; los cambios no afectan al original. Paso por referencia: recibe la dirección de la variable; los cambios sí afectan. En C se simula con punteros; en C++ existen referencias (int &x); en Java TODO se pasa por valor, pero el valor de una variable objeto es una referencia (se puede modificar el objeto, no reasignar la variable del llamador).",
     "Sobrecarga: varias funciones con el mismo nombre y distinta lista de parámetros en el mismo ámbito (C++, Java, C#). Se resuelve en compilación.",
     "Ámbito (scope): local (dentro del bloque o función), global y de clase. Tiempo de vida: automático (pila), estático y dinámico (montículo o heap, con new/malloc).",
     "Gestión de memoria: manual (malloc/free en C, new/delete en C++) o automática con recolector de basura (Java, C#, Python). Fugas de memoria y punteros colgantes son errores típicos de la gestión manual."
    ]
   },
   {
    "h": "6. Recursividad",
    "lista": [
     "Un subprograma es recursivo cuando se llama a sí mismo directa o indirectamente. Necesita un caso base (que termina sin recursión) y un caso recursivo que se acerque al caso base.",
     "Ejemplo: factorial(n) = 1 si n = 0; n · factorial(n − 1) si n > 0. Fibonacci recursivo ingenuo tiene coste exponencial; con memoización, lineal.",
     "Cada llamada ocupa un marco en la pila de llamadas; una recursión sin caso base provoca desbordamiento de pila (StackOverflowError en Java).",
     "Recursividad de cola: la llamada recursiva es la última operación; algunos compiladores la optimizan como un bucle. Toda recursión puede transformarse en iteración (usando una pila explícita)."
    ]
   },
   {
    "h": "7. Estructura de un programa y diseño modular",
    "lista": [
     "Estructura típica: cabecera o declaración del paquete/módulo, importaciones de bibliotecas, declaraciones de constantes, tipos y variables globales, subprogramas y programa principal (main en C, C++ y Java; en Python, el bloque if __name__ == \"__main__\").",
     "Ejemplo Java: package; import; public class Programa { public static void main(String[] args) { … } }.",
     "Diseño modular: dividir el sistema en módulos con alta cohesión y bajo acoplamiento, ocultación de información y una interfaz bien definida."
    ],
    "tabla": {
     "cols": [
      "Acoplamiento (de peor a mejor)",
      "Descripción"
     ],
     "rows": [
      [
       "De contenido",
       "Un módulo accede o modifica el interior de otro"
      ],
      [
       "Común",
       "Varios módulos comparten una estructura de datos GLOBAL"
      ],
      [
       "Externo",
       "Comparten un formato o protocolo impuesto externamente"
      ],
      [
       "De control",
       "Un módulo pasa a otro un indicador que controla su lógica"
      ],
      [
       "De marca o estampado",
       "Se pasa una estructura de datos completa de la que solo se usa una parte"
      ],
      [
       "De datos",
       "Solo se pasan los parámetros elementales necesarios (el deseable)"
      ]
     ]
    }
   },
   {
    "h": "8. Cohesión y lenguajes más preguntados",
    "lista": [
     "Cohesión (de mejor a peor): funcional (el módulo hace una sola tarea), secuencial, comunicacional, procedimental, temporal, lógica y coincidental (elementos sin relación).",
     "C: imperativo y de bajo/medio nivel; punteros; sin clases. C++: C con orientación a objetos, plantillas (templates), sobrecarga de operadores y herencia múltiple. Ambos son lenguajes de tercera generación.",
     "Java: orientado a objetos, compilado a bytecode, «escribe una vez, ejecuta en cualquier lugar», recolector de basura, sin herencia múltiple de clases (sí de interfaces). La concatenación masiva de cadenas en bucles debe hacerse con StringBuilder (String es inmutable).",
     "Python: interpretado, tipado dinámico y fuerte, sangrado significativo, listas, tuplas (inmutables), diccionarios y conjuntos; muy usado en datos e IA (NumPy, pandas, scikit-learn, TensorFlow, PyTorch).",
     "JavaScript: lenguaje de script del navegador y del servidor (Node.js), tipado dinámico y débil; no tiene relación con Java (tema III.7)."
    ]
   }
  ],
  "trampas": [
   "C++ es un lenguaje de TERCERA generación (no de segunda).",
   "Bytecode es código intermedio, no código máquina binario nativo.",
   "En Java, ^ es XOR: 6 ^ 3 = 5 (no 216).",
   "do…while siempre se ejecuta al menos una vez.",
   "Java pasa siempre por valor (también las referencias a objetos).",
   "Acoplamiento común = datos globales compartidos; de contenido = el peor.",
   "Cohesión funcional es la mejor; coincidental la peor.",
   "La sobrecarga se resuelve en compilación; la sobrescritura (polimorfismo), en ejecución.",
   "int vector2[] = {1,2,3}; es una declaración CORRECTA en C/C++.",
   "Un array almacena datos homogéneos en posiciones consecutivas de memoria."
  ]
 },
 {
  "b": "III",
  "t": 3,
  "tit": "Lenguajes de interrogación de bases de datos: estándar ANSI SQL, procedimientos almacenados, eventos y disparadores",
  "normas": [
   {
    "nombre": "ISO/IEC 9075 (SQL), última revisión SQL:2023"
   },
   {
    "nombre": "Documentación de PostgreSQL (SQL estándar)",
    "url": "https://www.postgresql.org/docs/current/sql.html"
   },
   {
    "nombre": "Oracle Database SQL Language Reference",
    "url": "https://docs.oracle.com/en/database/oracle/oracle-database/"
   }
  ],
  "resumen": "Historia y sublenguajes de SQL; DDL (tablas, restricciones, vistas, índices), DML (consultas con filtros, agregación, combinaciones, subconsultas y operaciones de conjunto; inserción, modificación y borrado), DCL y control de transacciones; SQL procedimental (PL/SQL, T-SQL), procedimientos almacenados, funciones, cursores, disparadores y eventos programados, con ejemplos al estilo del supuesto práctico.",
  "clave": [
   "DDL: CREATE, ALTER, DROP, TRUNCATE · DML: SELECT, INSERT, UPDATE, DELETE, MERGE · DCL: GRANT, REVOKE · TCL: COMMIT, ROLLBACK, SAVEPOINT.",
   "Orden lógico de un SELECT: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
   "WHERE filtra filas; HAVING filtra grupos.",
   "COUNT(*) cuenta filas; COUNT(col) ignora NULL; los demás agregados ignoran NULL.",
   "Disparador: se ejecuta automáticamente ante INSERT, UPDATE o DELETE (BEFORE/AFTER/INSTEAD OF, por fila o por sentencia)."
  ],
  "secciones": [
   {
    "h": "1. SQL: origen y sublenguajes",
    "p": "SQL (Structured Query Language) nació en IBM en los años 70 (SEQUEL, para System R) y es estándar ANSI desde 1986 e ISO desde 1987 (ISO/IEC 9075). Revisiones relevantes: SQL-92, SQL:1999 (disparadores, recursividad, tipos de objeto), SQL:2003 (funciones de ventana, MERGE, XML), SQL:2011 (tablas temporales), SQL:2016 (JSON) y SQL:2023 (tipo JSON y grafos de propiedades). Es declarativo: se indica qué se quiere, no cómo obtenerlo.",
    "tabla": {
     "cols": [
      "Sublenguaje",
      "Sentencias",
      "Uso"
     ],
     "rows": [
      [
       "DDL (definición)",
       "CREATE, ALTER, DROP, TRUNCATE, RENAME",
       "Crear y modificar objetos: tablas, vistas, índices, esquemas, secuencias"
      ],
      [
       "DML (manipulación)",
       "SELECT, INSERT, UPDATE, DELETE, MERGE",
       "Consultar y modificar datos (a veces SELECT se clasifica como DQL)"
      ],
      [
       "DCL (control)",
       "GRANT, REVOKE",
       "Conceder y retirar privilegios"
      ],
      [
       "TCL (transacciones)",
       "COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION",
       "Confirmar o deshacer transacciones y fijar el nivel de aislamiento"
      ]
     ]
    }
   },
   {
    "h": "2. DDL: tablas, restricciones, vistas e índices",
    "lista": [
     "CREATE TABLE alumno (id INTEGER PRIMARY KEY, dni CHAR(9) NOT NULL UNIQUE, nombre VARCHAR(80) NOT NULL, fecha_alta DATE DEFAULT CURRENT_DATE, curso_id INTEGER REFERENCES curso(id) ON DELETE SET NULL, edad INTEGER CHECK (edad >= 16));",
     "Restricciones: NOT NULL, UNIQUE, PRIMARY KEY (única y no nula), FOREIGN KEY … REFERENCES (integridad referencial con ON DELETE / ON UPDATE CASCADE, SET NULL, SET DEFAULT, RESTRICT o NO ACTION), CHECK (condición) y DEFAULT.",
     "ALTER TABLE alumno ADD CONSTRAINT dni_unico UNIQUE (dni); ALTER TABLE alumno ADD telefono VARCHAR(15); ALTER TABLE alumno DROP COLUMN telefono;",
     "DROP TABLE elimina la estructura y los datos; TRUNCATE vacía la tabla (DDL, rápido, normalmente sin disparadores ni posibilidad de ROLLBACK en algunos SGBD); DELETE sin WHERE borra todas las filas como DML (sí admite ROLLBACK y activa disparadores).",
     "Vistas: CREATE VIEW v_aprobados AS SELECT … ; tabla virtual basada en una consulta; simplifica y protege (seguridad por vistas). Vistas materializadas: guardan físicamente el resultado.",
     "Índices: CREATE [UNIQUE] INDEX idx_dni ON alumno(dni); aceleran búsquedas y combinaciones, penalizan escrituras. Una restricción UNIQUE o PRIMARY KEY crea normalmente un índice único.",
     "Tipos de datos estándar: CHAR(n) (longitud fija), VARCHAR(n) (variable), INTEGER, SMALLINT, BIGINT, DECIMAL/NUMERIC(p,s), FLOAT, REAL, DATE, TIME, TIMESTAMP, BOOLEAN, BLOB/CLOB. Oracle usa VARCHAR2 y NUMBER."
    ]
   },
   {
    "h": "3. Consultas con SELECT",
    "p": "Sintaxis: SELECT [DISTINCT] columnas FROM tablas [WHERE condición] [GROUP BY columnas] [HAVING condición de grupo] [ORDER BY columnas [ASC|DESC]] [LIMIT n / FETCH FIRST n ROWS ONLY].",
    "tabla": {
     "cols": [
      "Elemento",
      "Ejemplo y claves"
     ],
     "rows": [
      [
       "Predicados de WHERE",
       "=, <>, <, >, BETWEEN a AND b (incluye los extremos), IN (lista), LIKE 'A%' (% cualquier cadena, _ un carácter), IS NULL / IS NOT NULL (nunca = NULL), EXISTS, ANY/SOME, ALL"
      ],
      [
       "Funciones de agregado",
       "COUNT, SUM, AVG, MIN, MAX. Ignoran los NULL salvo COUNT(*)"
      ],
      [
       "GROUP BY y HAVING",
       "SELECT curso_id, COUNT(*) FROM alumno GROUP BY curso_id HAVING COUNT(*) > 20; las columnas del SELECT no agregadas deben estar en el GROUP BY"
      ],
      [
       "Alias",
       "SELECT a.nombre AS alumno FROM alumno a"
      ],
      [
       "Ordenación",
       "ORDER BY nombre ASC, fecha DESC (es la última cláusula lógica)"
      ],
      [
       "Expresiones",
       "CASE WHEN … THEN … ELSE … END; COALESCE(x, 0) devuelve el primer no nulo; funciones de cadena (UPPER, SUBSTRING/SUBSTR, TRIM, CONCAT o ||, INSTR en Oracle devuelve la posición de una subcadena) y de fecha"
      ]
     ]
    },
    "lista": [
     "Subconsultas: en WHERE (… WHERE nota > (SELECT AVG(nota) FROM notas)), en FROM (tabla derivada) o correlacionadas (referencian la consulta exterior). EXISTS devuelve verdadero si la subconsulta tiene filas.",
     "Operaciones de conjunto: UNION (elimina duplicados), UNION ALL (los conserva), INTERSECT y EXCEPT (MINUS en Oracle). Requieren el mismo número de columnas y tipos compatibles.",
     "Funciones de ventana (SQL:2003): ROW_NUMBER(), RANK(), DENSE_RANK(), SUM() OVER (PARTITION BY … ORDER BY …): calculan sobre un conjunto de filas sin agruparlas.",
     "Consultas recursivas: WITH RECURSIVE (expresiones de tabla comunes, CTE) para jerarquías; en Oracle también CONNECT BY."
    ]
   },
   {
    "h": "4. Combinaciones (JOIN)",
    "tabla": {
     "cols": [
      "Tipo",
      "Resultado"
     ],
     "rows": [
      [
       "INNER JOIN",
       "Solo las filas con coincidencia en ambas tablas"
      ],
      [
       "LEFT [OUTER] JOIN",
       "Todas las filas de la tabla izquierda y las coincidentes de la derecha (NULL donde no hay coincidencia)"
      ],
      [
       "RIGHT [OUTER] JOIN",
       "Todas las de la derecha y las coincidentes de la izquierda"
      ],
      [
       "FULL [OUTER] JOIN",
       "Todas las filas de ambas tablas"
      ],
      [
       "CROSS JOIN",
       "Producto cartesiano (todas las combinaciones)"
      ],
      [
       "NATURAL JOIN",
       "Combina por igualdad todas las columnas con el mismo nombre"
      ],
      [
       "SELF JOIN",
       "Una tabla combinada consigo misma (empleado y su jefe)"
      ]
     ]
    },
    "p": "Ejemplo: SELECT a.nombre, c.titulo FROM alumno a LEFT JOIN curso c ON a.curso_id = c.id; muestra también los alumnos sin curso. Para encontrar filas sin correspondencia: LEFT JOIN … WHERE c.id IS NULL, o NOT EXISTS."
   },
   {
    "h": "5. Modificación de datos, privilegios y transacciones",
    "lista": [
     "INSERT INTO alumno (id, dni, nombre) VALUES (1, '12345678Z', 'Ana'); también INSERT INTO … SELECT …",
     "UPDATE alumno SET curso_id = 3 WHERE id = 1; (sin WHERE afecta a todas las filas).",
     "DELETE FROM alumno WHERE fecha_alta < DATE '2020-01-01';",
     "MERGE (upsert): inserta o actualiza según exista coincidencia.",
     "GRANT SELECT, INSERT ON alumno TO usuario [WITH GRANT OPTION]; REVOKE INSERT ON alumno FROM usuario; los roles agrupan privilegios. CREATE USER educa_user IDENTIFIED BY 'contraseña'; en Oracle (GRANT CREATE SESSION para poder conectarse).",
     "Transacciones: una unidad lógica de trabajo que cumple ACID. COMMIT confirma, ROLLBACK deshace, SAVEPOINT marca un punto intermedio (ROLLBACK TO SAVEPOINT). Las sentencias DDL suelen provocar un COMMIT implícito (en Oracle).",
     "Niveles de aislamiento: READ UNCOMMITTED, READ COMMITTED (por defecto en Oracle, SQL Server y PostgreSQL), REPEATABLE READ (por defecto en MySQL InnoDB) y SERIALIZABLE (tema II.5). Con alta concurrencia se elige el menor nivel que garantice la corrección."
    ]
   },
   {
    "h": "6. SQL procedimental, procedimientos almacenados y funciones",
    "p": "Los SGBD amplían SQL con lenguajes procedimentales: PL/SQL (Oracle), T-SQL (SQL Server), PL/pgSQL (PostgreSQL) y SQL/PSM (estándar, MySQL). Permiten variables, condicionales, bucles, cursores y control de excepciones.",
    "tabla": {
     "cols": [
      "Objeto",
      "Características"
     ],
     "rows": [
      [
       "Procedimiento almacenado",
       "Programa guardado y compilado en la base de datos; se invoca con CALL o EXEC; parámetros IN, OUT e IN OUT; puede ejecutar varias sentencias y transacciones. Ventajas: rendimiento, menos tráfico de red, reutilización y seguridad (se concede EXECUTE sin dar acceso a las tablas)"
      ],
      [
       "Función",
       "Devuelve un valor (RETURN) y puede usarse dentro de expresiones y de un SELECT; no debería modificar datos"
      ],
      [
       "Paquete (Oracle)",
       "Agrupa procedimientos, funciones, tipos y variables con especificación y cuerpo"
      ],
      [
       "Cursor",
       "Permite recorrer fila a fila el resultado de una consulta: DECLARE, OPEN, FETCH, CLOSE. Implícitos (los gestiona el SGBD) y explícitos"
      ],
      [
       "Excepciones",
       "EXCEPTION WHEN NO_DATA_FOUND / TOO_MANY_ROWS / OTHERS THEN … en PL/SQL; TRY … CATCH en T-SQL"
      ]
     ]
    },
    "lista": [
     "Ejemplo PL/SQL: CREATE OR REPLACE PROCEDURE alta_alumno(p_dni IN VARCHAR2, p_nombre IN VARCHAR2) IS BEGIN INSERT INTO alumno(dni, nombre) VALUES (p_dni, p_nombre); COMMIT; END;",
     "Ejemplo de llamada: EXEC alta_alumno('12345678Z', 'Ana'); o CALL alta_alumno(…);"
    ]
   },
   {
    "h": "7. Disparadores (triggers) y eventos",
    "lista": [
     "Disparador: bloque de código asociado a una tabla (o vista) que se ejecuta automáticamente cuando se produce un evento de modificación (INSERT, UPDATE, DELETE). Usos: reglas de negocio complejas, auditoría, integridad derivada, valores calculados y replicación.",
     "Momento: BEFORE (antes de la operación; puede modificar o validar los nuevos valores), AFTER (después) e INSTEAD OF (en lugar de la operación, típico sobre vistas).",
     "Nivel: FOR EACH ROW (una vez por cada fila afectada; acceso a :OLD y :NEW en Oracle, o OLD y NEW) o por sentencia (una vez por sentencia). Condición opcional WHEN.",
     "Ejemplo: CREATE TRIGGER auditar_nota AFTER UPDATE OF nota ON notas FOR EACH ROW BEGIN INSERT INTO auditoria VALUES (:OLD.id, :OLD.nota, :NEW.nota, SYSDATE); END;",
     "Disparadores de sistema o DDL (Oracle: ON LOGON, ON DATABASE STARTUP, AFTER CREATE…) y de eventos de servidor.",
     "Riesgos: lógica oculta, disparadores en cascada y tablas mutantes (Oracle impide consultar en un disparador de fila la tabla que se está modificando).",
     "Eventos programados: tareas que el SGBD ejecuta según un calendario. MySQL: CREATE EVENT … ON SCHEDULE EVERY 1 DAY DO …; Oracle: DBMS_SCHEDULER; SQL Server: trabajos del SQL Server Agent."
    ]
   },
   {
    "h": "8. Resolución tipo supuesto práctico",
    "tabla": {
     "cols": [
      "Necesidad",
      "Sentencia"
     ],
     "rows": [
      [
       "Impedir duplicados en el DNI con buen rendimiento de búsqueda",
       "ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni); (crea un índice único)"
      ],
      [
       "Añadir un registro",
       "INSERT INTO CuerpoBecado (col1, col2) VALUES (…);"
      ],
      [
       "Número de alumnos por curso con más de 20",
       "SELECT curso_id, COUNT(*) FROM alumno GROUP BY curso_id HAVING COUNT(*) > 20;"
      ],
      [
       "Alumnos cuyo apellido contiene «GAR»",
       "SELECT * FROM alumno WHERE apellido1 LIKE '%GAR%';"
      ],
      [
       "Usuarios sin pedidos",
       "SELECT u.* FROM usuario u LEFT JOIN pedido p ON p.usuario_id = u.id WHERE p.id IS NULL;"
      ],
      [
       "Dar permiso de solo lectura",
       "GRANT SELECT ON alumno TO consulta;"
      ],
      [
       "Nota media por asignatura ordenada",
       "SELECT asignatura, AVG(nota) AS media FROM notas GROUP BY asignatura ORDER BY media DESC;"
      ]
     ]
    }
   }
  ],
  "trampas": [
   "HAVING filtra grupos (después del GROUP BY); WHERE filtra filas antes.",
   "La comparación con nulos se hace con IS NULL, nunca con = NULL.",
   "BETWEEN incluye ambos extremos.",
   "UNION elimina duplicados; UNION ALL no.",
   "TRUNCATE es DDL; DELETE es DML.",
   "COUNT(columna) no cuenta los NULL; COUNT(*) cuenta todas las filas.",
   "Una función devuelve un valor y se puede usar en un SELECT; un procedimiento se invoca con CALL/EXEC.",
   "Un disparador FOR EACH ROW se ejecuta una vez por cada fila afectada.",
   "INSTEAD OF se usa típicamente sobre vistas.",
   "GRANT … WITH GRANT OPTION permite al receptor conceder el privilegio a otros."
  ]
 },
 {
  "b": "III",
  "t": 4,
  "tit": "Diseño y programación orientada a objetos, patrones de diseño y lenguaje de modelado unificado (UML)",
  "normas": [
   {
    "nombre": "OMG Unified Modeling Language 2.5.1",
    "url": "https://www.omg.org/spec/UML/"
   },
   {
    "nombre": "Gamma, Helm, Johnson y Vlissides (1994): Design Patterns (GoF)"
   },
   {
    "nombre": "C. Larman: Applying UML and Patterns (GRASP)"
   }
  ],
  "resumen": "Conceptos de la orientación a objetos (clase, objeto, atributos, métodos, mensajes), principios (abstracción, encapsulamiento, herencia, polimorfismo), sobrecarga y sobrescritura, clases abstractas e interfaces, ventajas e inconvenientes; principios SOLID y GRASP; patrones de diseño GoF y arquitectónicos; y UML 2.5: los 14 diagramas, relaciones entre clases y notación.",
  "clave": [
   "Pilares: abstracción, encapsulamiento, herencia y polimorfismo.",
   "Sobrecarga: mismo nombre y distinta firma (compilación). Sobrescritura (override): la subclase redefine el método (ejecución, ligadura dinámica).",
   "SOLID: responsabilidad única, abierto/cerrado, sustitución de Liskov, segregación de interfaces e inversión de dependencias.",
   "GoF: 23 patrones en 3 familias: creacionales (5), estructurales (7) y de comportamiento (11).",
   "UML 2.5: 14 diagramas (7 de estructura y 7 de comportamiento, de los que 4 son de interacción)."
  ],
  "secciones": [
   {
    "h": "1. Conceptos básicos",
    "tabla": {
     "cols": [
      "Concepto",
      "Definición"
     ],
     "rows": [
      [
       "Clase",
       "Plantilla o molde que define los atributos (estado) y métodos (comportamiento) comunes de un conjunto de objetos"
      ],
      [
       "Objeto (instancia)",
       "Entidad concreta creada a partir de una clase, con estado propio, comportamiento e identidad"
      ],
      [
       "Atributo",
       "Variable que forma parte del estado del objeto (de instancia) o de la clase (estático, compartido por todas las instancias)"
      ],
      [
       "Método",
       "Operación que puede realizar el objeto. Constructor: inicializa el objeto; destructor o finalizador: libera recursos"
      ],
      [
       "Mensaje",
       "Invocación de un método de un objeto por parte de otro"
      ],
      [
       "Visibilidad",
       "public (+), private (−), protected (#: la clase y sus subclases) y de paquete (~). En Java, sin modificador = paquete"
      ]
     ]
    }
   },
   {
    "h": "2. Los cuatro pilares",
    "lista": [
     "Abstracción: representar solo las características esenciales de un objeto, ignorando los detalles irrelevantes.",
     "Encapsulamiento (ocultación de información): el estado interno se protege (atributos privados) y solo se accede mediante métodos públicos (getters y setters). Reduce el acoplamiento.",
     "Herencia: una subclase (clase hija o derivada) hereda atributos y métodos de una superclase (padre o base) y puede añadir o redefinir. Relación «es un». Simple (Java, C#: una sola superclase) o múltiple (C++; Java y C# la permiten solo entre interfaces).",
     "Polimorfismo: un mismo mensaje produce comportamientos distintos según el objeto que lo recibe. Polimorfismo de inclusión o subtipo (una referencia de la superclase apunta a objetos de subclases; ligadura dinámica), paramétrico (genéricos: List<T>) y ad hoc (sobrecarga)."
    ],
    "tabla": {
     "cols": [
      "",
      "Sobrecarga (overloading)",
      "Sobrescritura (overriding)"
     ],
     "rows": [
      [
       "Dónde",
       "Misma clase (o jerarquía)",
       "Subclase respecto de su superclase"
      ],
      [
       "Firma",
       "Mismo nombre, DISTINTOS parámetros",
       "Misma firma"
      ],
      [
       "Resolución",
       "En compilación (ligadura estática)",
       "En ejecución (ligadura dinámica)"
      ],
      [
       "Ejemplo",
       "sumar(int, int) y sumar(double, double)",
       "toString() redefinido con @Override"
      ]
     ]
    }
   },
   {
    "h": "3. Clases abstractas, interfaces y otros elementos",
    "lista": [
     "Clase abstracta: no puede instanciarse; puede tener métodos abstractos (sin implementación) y concretos. Sirve de base a subclases concretas.",
     "Interfaz: contrato que define métodos que deben implementar las clases (desde Java 8 puede tener métodos default y static). Una clase Java extiende una sola clase (extends) pero puede implementar varias interfaces (implements).",
     "Clase final (Java) o sealed (C#): no puede heredarse. Método final: no puede sobrescribirse.",
     "Clase genérica: parametrizada por tipos (List<String>). Clase interna y anónima. Miembros estáticos (de clase).",
     "Ventajas de la POO: reutilización, modularidad, mantenimiento y extensibilidad, correspondencia con el mundo real, encapsulamiento. Inconvenientes: curva de aprendizaje, posible sobrecarga de rendimiento y memoria, riesgo de jerarquías complejas (herencia frágil).",
     "Principio «composición mejor que herencia»: favorecer la composición de objetos frente a la herencia para reducir el acoplamiento."
    ]
   },
   {
    "h": "4. Principios de diseño: SOLID y GRASP",
    "tabla": {
     "cols": [
      "Principio SOLID",
      "Enunciado"
     ],
     "rows": [
      [
       "S · Responsabilidad única",
       "Una clase debe tener una sola razón para cambiar"
      ],
      [
       "O · Abierto/cerrado",
       "Las entidades deben estar abiertas a la extensión y cerradas a la modificación"
      ],
      [
       "L · Sustitución de Liskov",
       "Los objetos de una subclase deben poder sustituir a los de la superclase sin alterar el comportamiento correcto"
      ],
      [
       "I · Segregación de interfaces",
       "Mejor muchas interfaces específicas que una general; ningún cliente debe depender de métodos que no usa"
      ],
      [
       "D · Inversión de dependencias",
       "Los módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones. Las abstracciones no dependen de los detalles"
      ]
     ]
    },
    "lista": [
     "GRASP (General Responsibility Assignment Software Patterns, Craig Larman): patrones generales de asignación de responsabilidades: Experto en información, Creador, Controlador, Bajo acoplamiento, Alta cohesión, Polimorfismo, Fabricación pura, Indirección y Variaciones protegidas.",
     "Otros principios: DRY (no te repitas), KISS (mantenlo simple), YAGNI (no lo vas a necesitar), ley de Demeter (habla solo con tus amigos inmediatos).",
     "Inyección de dependencias: las dependencias se suministran desde fuera (constructor, setter) en lugar de crearlas dentro; facilita las pruebas y aplica la inversión de dependencias (Spring, CDI, contenedor de .NET)."
    ]
   },
   {
    "h": "5. Patrones de diseño GoF",
    "p": "Un patrón de diseño es una solución probada y reutilizable a un problema recurrente de diseño en un contexto. El catálogo de la «Banda de los Cuatro» (Gang of Four, 1994) recoge 23 patrones.",
    "tabla": {
     "cols": [
      "Familia",
      "Patrón",
      "Propósito"
     ],
     "rows": [
      [
       "Creacionales",
       "Singleton",
       "Garantiza una única instancia de una clase con un punto de acceso global"
      ],
      [
       "Creacionales",
       "Factory Method",
       "Delega en las subclases la decisión de qué clase instanciar"
      ],
      [
       "Creacionales",
       "Abstract Factory",
       "Crea familias de objetos relacionados sin especificar sus clases concretas"
      ],
      [
       "Creacionales",
       "Builder",
       "Construye objetos complejos paso a paso"
      ],
      [
       "Creacionales",
       "Prototype",
       "Crea objetos clonando un prototipo"
      ],
      [
       "Estructurales",
       "Adapter",
       "Convierte la interfaz de una clase en otra que esperan los clientes"
      ],
      [
       "Estructurales",
       "Bridge",
       "Separa una abstracción de su implementación para que varíen de forma independiente"
      ],
      [
       "Estructurales",
       "Composite",
       "Compone objetos en estructuras de árbol y trata igual a hojas y compuestos"
      ],
      [
       "Estructurales",
       "Decorator",
       "Añade responsabilidades a un objeto dinámicamente, sin herencia"
      ],
      [
       "Estructurales",
       "Facade",
       "Interfaz simplificada a un subsistema complejo"
      ],
      [
       "Estructurales",
       "Flyweight",
       "Comparte objetos para soportar eficientemente gran número de ellos"
      ],
      [
       "Estructurales",
       "Proxy",
       "Sustituto que controla el acceso a otro objeto (remoto, virtual, de protección)"
      ],
      [
       "Comportamiento",
       "Observer",
       "Al cambiar el estado de un objeto se notifica a todos sus dependientes (publicación/suscripción)"
      ],
      [
       "Comportamiento",
       "Strategy",
       "Familia de algoritmos intercambiables encapsulados"
      ],
      [
       "Comportamiento",
       "Command",
       "Encapsula una petición como objeto (deshacer, colas)"
      ],
      [
       "Comportamiento",
       "Iterator",
       "Recorre una colección sin exponer su representación"
      ],
      [
       "Comportamiento",
       "State",
       "El objeto cambia su comportamiento al cambiar su estado interno"
      ],
      [
       "Comportamiento",
       "Template Method",
       "Define el esqueleto de un algoritmo y deja pasos a las subclases"
      ],
      [
       "Comportamiento",
       "Chain of Responsibility, Mediator, Memento, Visitor, Interpreter",
       "Cadena de manejadores, mediador entre objetos, guardar y restaurar estado, operaciones sobre estructuras, gramáticas"
      ]
     ]
    },
    "lista": [
     "Patrones arquitectónicos: Modelo-Vista-Controlador (MVC: el modelo contiene los datos y la lógica, la vista los presenta y el controlador gestiona la interacción), MVVM, MVP, capas, inyección de dependencias, repositorio, DAO (Data Access Object: abstrae el acceso a datos) y DTO (objeto de transferencia de datos).",
     "Antipatrones: soluciones habituales pero contraproducentes (objeto Dios o God Object, código espagueti, martillo de oro)."
    ]
   },
   {
    "h": "6. UML 2.5: diagramas",
    "p": "UML (Unified Modeling Language) es un lenguaje gráfico estándar del OMG (también ISO/IEC 19505) para especificar, visualizar, construir y documentar sistemas. Lo crearon Booch, Rumbaugh y Jacobson («los tres amigos»). No es una metodología: es una notación (la metodología asociada es el Proceso Unificado, RUP).",
    "tabla": {
     "cols": [
      "Tipo",
      "Diagramas"
     ],
     "rows": [
      [
       "Estructura (7)",
       "Clases, objetos, componentes, despliegue (nodos físicos y artefactos), paquetes, estructura compuesta y perfiles"
      ],
      [
       "Comportamiento (3)",
       "Casos de uso, actividades y máquina de estados"
      ],
      [
       "Interacción (4, subtipo de comportamiento)",
       "Secuencia (orden temporal de los mensajes con líneas de vida), comunicación (antes «de colaboración»: enlaces entre objetos), tiempos y visión global de la interacción"
      ]
     ]
    },
    "lista": [
     "Diagrama de casos de uso: actores (roles externos), casos de uso y relaciones: asociación actor-caso, «include» (el caso base SIEMPRE incluye el comportamiento del incluido), «extend» (el caso extendido añade comportamiento OPCIONAL o condicional en puntos de extensión) y generalización.",
     "Diagrama de secuencia: líneas de vida, mensajes síncronos y asíncronos, retornos, activaciones y fragmentos combinados (alt, opt, loop, par).",
     "Diagrama de estados: estados, transiciones disparadas por eventos con condiciones de guarda y acciones, estado inicial y final.",
     "Diagrama de actividades: flujo de control y de objetos, decisiones, bifurcaciones (fork) y uniones (join), calles (swimlanes)."
    ]
   },
   {
    "h": "7. Relaciones en el diagrama de clases",
    "tabla": {
     "cols": [
      "Relación",
      "Significado",
      "Notación"
     ],
     "rows": [
      [
       "Asociación",
       "Vínculo estructural entre clases, con multiplicidad (1, 0..1, *, 1..*) y navegabilidad",
       "Línea continua (con flecha si es navegable)"
      ],
      [
       "Agregación",
       "Todo-parte débil: las partes pueden existir sin el todo y compartirse",
       "Línea con rombo HUECO en el lado del todo"
      ],
      [
       "Composición",
       "Todo-parte fuerte: las partes nacen y mueren con el todo y pertenecen a un solo todo",
       "Línea con rombo RELLENO en el lado del todo"
      ],
      [
       "Generalización (herencia)",
       "Relación «es un» entre subclase y superclase",
       "Línea continua con triángulo hueco apuntando a la superclase"
      ],
      [
       "Realización",
       "Una clase implementa una interfaz",
       "Línea discontinua con triángulo hueco"
      ],
      [
       "Dependencia",
       "Una clase usa a otra de forma temporal (parámetro, variable local)",
       "Línea discontinua con flecha abierta"
      ]
     ]
    },
    "lista": [
     "Clase en UML: rectángulo con tres compartimentos (nombre, atributos y operaciones). Las clases abstractas se escriben en cursiva o con {abstract}; los miembros estáticos, subrayados; las interfaces, con el estereotipo «interface».",
     "Clase asociación: una asociación con atributos propios. Restricciones entre llaves {ordered}, {xor}. Estereotipos entre comillas angulares «entity», «control», «boundary»."
    ]
   }
  ],
  "trampas": [
   "Sobrecarga ≠ sobrescritura: la sobrecarga cambia los parámetros; la sobrescritura mantiene la firma en la subclase.",
   "Java no tiene herencia múltiple de clases, pero una clase puede implementar varias interfaces.",
   "Una clase abstracta no puede instanciarse, aunque puede tener constructores y métodos concretos.",
   "Una generalización en UML es una relación de herencia («es un»), no de composición.",
   "Composición: rombo RELLENO; agregación: rombo HUECO.",
   "«include» es obligatorio; «extend» es opcional o condicional.",
   "UML es una notación, no una metodología.",
   "GRASP son patrones de asignación de responsabilidades; GoF son patrones de diseño.",
   "Singleton es creacional; Adapter y Decorator, estructurales; Observer y Strategy, de comportamiento.",
   "La D de SOLID es la inversión de dependencias (no la inyección, aunque esta la aplica)."
  ]
 },
 {
  "b": "III",
  "t": 5,
  "tit": "Arquitectura Java EE / Jakarta EE y plataforma .NET: componentes, persistencia, seguridad e interfaces",
  "normas": [
   {
    "nombre": "Jakarta EE (Eclipse Foundation)",
    "url": "https://jakarta.ee/specifications/"
   },
   {
    "nombre": "Documentación de .NET (Microsoft Learn)",
    "url": "https://learn.microsoft.com/es-es/dotnet/"
   },
   {
    "nombre": "Spring Framework",
    "url": "https://spring.io/projects/spring-framework"
   }
  ],
  "resumen": "Plataforma Java (JVM, JDK, JRE, ediciones) y evolución de Java EE a Jakarta EE; arquitectura multicapa, contenedores y especificaciones (Servlets, Pages, Faces, CDI, EJB, Persistence/JPA, REST, Messaging, Transactions, Security); JDBC; frameworks (Spring, Hibernate) y herramientas (Maven, Gradle); plataforma .NET (CLR, CIL, ensamblados, BCL, lenguajes, versiones), ASP.NET Core, Entity Framework, interfaces de escritorio y multiplataforma, NuGet y seguridad.",
  "clave": [
   "Java EE pasó en 2017 a la Eclipse Foundation y se renombró Jakarta EE; desde Jakarta EE 9 los paquetes son jakarta.* en lugar de javax.*.",
   "Persistencia en Jakarta EE: JPA (Jakarta Persistence), ORM con entidades, EntityManager y JPQL; implementaciones: Hibernate, EclipseLink.",
   "JDBC: 4 tipos de driver; el tipo 4 es Java puro (thin).",
   ".NET: el compilador genera CIL; el CLR lo compila con JIT a código nativo. Ensamblado = unidad de despliegue, versionado y seguridad.",
   "NuGet: gestor de paquetes de .NET. Maven y Gradle: construcción y dependencias en Java. .NET MAUI: interfaces multiplataforma."
  ],
  "secciones": [
   {
    "h": "1. La plataforma Java",
    "lista": [
     "Java (Sun Microsystems, 1995; Oracle desde 2010): lenguaje orientado a objetos compilado a bytecode (.class) que ejecuta la Máquina Virtual de Java (JVM) con compilación JIT. Principio WORA: «escribe una vez, ejecuta en cualquier lugar».",
     "JDK (kit de desarrollo: compilador javac, herramientas, JRE) y JRE (entorno de ejecución: JVM y bibliotecas). OpenJDK es la implementación de referencia libre.",
     "Ediciones: Java SE (estándar), Jakarta EE (empresarial) y Java ME (dispositivos). Versiones de soporte extendido (LTS): 8, 11, 17, 21 y 25 (2025); publicación cada 6 meses.",
     "Colecciones (java.util): List (ArrayList, LinkedList; admite duplicados y orden), Set (HashSet, TreeSet, LinkedHashSet; NO admite duplicados), Map (HashMap, TreeMap; pares clave-valor) y Queue/Deque.",
     "Fechas: java.time (LocalDate, LocalDateTime, Duration, Period) desde Java 8, sustituye a Date y Calendar.",
     "Bibliotecas de la Apache Software Foundation muy usadas: Commons, Log4j, POI (ficheros de Office), Tomcat, Struts, Kafka, Camel. Procesamiento XML: JAXP (DOM, SAX, StAX) y JAXB (enlace XML-objetos)."
    ]
   },
   {
    "h": "2. Jakarta EE: arquitectura y contenedores",
    "p": "Java EE (antes J2EE) es el conjunto de especificaciones para aplicaciones empresariales Java. En 2017 Oracle lo cedió a la Eclipse Foundation, que lo renombró Jakarta EE; desde Jakarta EE 9 (2020) los paquetes cambian de javax.* a jakarta.*. Versiones recientes: Jakarta EE 10 (2022) y 11 (2025).",
    "lista": [
     "Arquitectura multicapa: capa cliente (navegador o aplicación), capa web (Servlets, Pages, Faces), capa de negocio (EJB, CDI) y capa de sistemas de información (bases de datos, sistemas heredados).",
     "Contenedores: el servidor de aplicaciones proporciona contenedores que gestionan el ciclo de vida, la seguridad, las transacciones y la concurrencia de los componentes: contenedor web (Servlets/JSP) y contenedor EJB.",
     "Servidores de aplicaciones completos: WildFly / JBoss EAP (Red Hat), Payara/GlassFish, Open Liberty / WebSphere (IBM) y WebLogic (Oracle). Contenedores web (solo Servlets/JSP): Apache Tomcat y Jetty.",
     "Perfiles: Platform (completo), Web Profile y Core Profile (microservicios). MicroProfile complementa para microservicios.",
     "Empaquetado: JAR (bibliotecas y módulos), WAR (aplicación web, con WEB-INF/web.xml opcional) y EAR (aplicación empresarial que agrupa módulos)."
    ]
   },
   {
    "h": "3. Especificaciones principales de Jakarta EE",
    "tabla": {
     "cols": [
      "Especificación",
      "Antes",
      "Función"
     ],
     "rows": [
      [
       "Jakarta Servlet",
       "Servlet",
       "Clases Java que atienden peticiones HTTP (doGet, doPost) y generan respuestas"
      ],
      [
       "Jakarta Server Pages",
       "JSP",
       "Páginas HTML con código Java que se compilan a servlets; JSTL y Expression Language"
      ],
      [
       "Jakarta Faces",
       "JSF",
       "Framework de interfaces web basado en componentes y eventos (Facelets, PrimeFaces)"
      ],
      [
       "Jakarta Contexts and Dependency Injection",
       "CDI",
       "Inyección de dependencias y gestión de contextos (@Inject, @RequestScoped)"
      ],
      [
       "Jakarta Enterprise Beans",
       "EJB",
       "Componentes de negocio: de sesión sin estado (@Stateless), con estado (@Stateful), singleton y dirigidos por mensajes (MDB)"
      ],
      [
       "Jakarta Persistence",
       "JPA",
       "Correspondencia objeto-relacional (ORM)"
      ],
      [
       "Jakarta RESTful Web Services",
       "JAX-RS",
       "Servicios REST con anotaciones (@Path, @GET, @Produces); implementaciones Jersey, RESTEasy"
      ],
      [
       "Jakarta XML Web Services",
       "JAX-WS",
       "Servicios web SOAP; wsimport genera el cliente a partir del WSDL"
      ],
      [
       "Jakarta Messaging",
       "JMS",
       "Mensajería asíncrona: colas (punto a punto) y temas (publicación/suscripción)"
      ],
      [
       "Jakarta Transactions",
       "JTA",
       "Transacciones distribuidas"
      ],
      [
       "Jakarta Bean Validation",
       "Bean Validation",
       "Validación declarativa (@NotNull, @Size)"
      ],
      [
       "Jakarta JSON Processing / Binding",
       "JSON-P / JSON-B",
       "Procesar y enlazar JSON"
      ],
      [
       "Jakarta Security, Authentication y Authorization",
       "JASPIC, JACC",
       "Autenticación y autorización basadas en roles"
      ],
      [
       "JNDI",
       "JNDI",
       "Servicio de nombres y directorio para localizar recursos (fuentes de datos, colas)"
      ]
     ]
    }
   },
   {
    "h": "4. Persistencia en Java: JDBC y JPA",
    "tabla": {
     "cols": [
      "Driver JDBC",
      "Funcionamiento"
     ],
     "rows": [
      [
       "Tipo 1 · Puente JDBC-ODBC",
       "Traduce a llamadas ODBC; obsoleto (eliminado en Java 8)"
      ],
      [
       "Tipo 2 · API nativa",
       "Parte Java y parte código nativo del cliente del SGBD"
      ],
      [
       "Tipo 3 · Protocolo de red (middleware)",
       "Java puro que habla con un servidor intermedio que traduce al SGBD"
      ],
      [
       "Tipo 4 · Protocolo nativo (thin)",
       "Java puro que habla directamente el protocolo de red del SGBD; el más utilizado"
      ]
     ]
    },
    "lista": [
     "JDBC (java.sql y javax.sql): DriverManager o DataSource → Connection → Statement / PreparedStatement (precompilada y con parámetros: evita la inyección SQL) / CallableStatement (procedimientos almacenados) → ResultSet. Gestión de transacciones con setAutoCommit(false), commit() y rollback(). Pool de conexiones.",
     "JPA (Jakarta Persistence): entidades (@Entity, @Table, @Id, @GeneratedValue, @Column), relaciones (@OneToOne, @OneToMany, @ManyToOne, @ManyToMany), unidad de persistencia (persistence.xml), EntityManager (persist, find, merge, remove), JPQL (consultas sobre entidades), Criteria API, carga perezosa (LAZY) o ansiosa (EAGER), ciclo de vida de las entidades (new, managed, detached, removed).",
     "Implementaciones de JPA: Hibernate (la más extendida), EclipseLink (referencia) y OpenJPA. Spring Data JPA genera repositorios a partir de interfaces.",
     "Mapeo de herencia en JPA: SINGLE_TABLE, JOINED y TABLE_PER_CLASS."
    ]
   },
   {
    "h": "5. Ecosistema Java: Spring, herramientas e interfaces",
    "lista": [
     "Spring Framework: contenedor de inversión de control e inyección de dependencias, programación orientada a aspectos, Spring MVC, Spring Data, Spring Security (autenticación, autorización, OAuth2) y Spring Boot (configuración automática y servidor embebido; se arranca con mvn spring-boot:run o java -jar).",
     "Construcción y dependencias: Maven (pom.xml, ciclo de vida: validate, compile, test, package, verify, install, deploy; repositorio central) y Gradle (scripts Groovy o Kotlin). Ant es la herramienta histórica.",
     "Pruebas: JUnit 5, Mockito (objetos simulados), Selenium. Registro: SLF4J con Logback o Log4j 2.",
     "Interfaces de usuario: web (Faces, JSP, Thymeleaf, frontales en Angular o React que consumen REST); escritorio (Swing, JavaFX); móvil (Android con Java/Kotlin).",
     "Generación de PDF: bibliotecas iText y Apache PDFBox. Clientes de servicios web: JAX-WS (wsimport) para SOAP; JAX-RS Client, Spring RestClient/WebClient o java.net.http.HttpClient para REST."
    ]
   },
   {
    "h": "6. La plataforma .NET",
    "tabla": {
     "cols": [
      "Elemento",
      "Descripción"
     ],
     "rows": [
      [
       "CLR (Common Language Runtime)",
       "Entorno de ejecución: compilación JIT (o AOT), gestión de memoria con recolector de basura, seguridad de tipos, excepciones e hilos"
      ],
      [
       "CIL / MSIL",
       "Lenguaje intermedio común al que compilan todos los lenguajes .NET"
      ],
      [
       "CTS y CLS",
       "Sistema común de tipos y especificación común de lenguajes: permiten la interoperabilidad entre lenguajes"
      ],
      [
       "BCL / bibliotecas",
       "Biblioteca de clases base (colecciones, E/S, red, LINQ…)"
      ],
      [
       "Ensamblado",
       "Unidad fundamental de implementación, control de versiones, reutilización y seguridad (.dll o .exe) con código CIL, metadatos y manifiesto. Puede firmarse con nombre seguro. Global Assembly Cache (GAC) en .NET Framework"
      ],
      [
       "Lenguajes",
       "C# (el principal), F# (funcional) y Visual Basic .NET; también C++/CLI"
      ],
      [
       "NuGet",
       "Gestor de paquetes de .NET (nuget.org)"
      ],
      [
       "CLI de .NET",
       "dotnet new, build, run, test, publish, add package"
      ]
     ]
    },
    "lista": [
     "Evolución: .NET Framework (2002, solo Windows, última versión 4.8.x) → .NET Core (2016, multiplataforma y de código abierto) → .NET 5 (2020, unificación) y versiones anuales: las pares son LTS (.NET 8 en 2023, .NET 10 en noviembre de 2025) y las impares de soporte estándar.",
     ".NET Standard: especificación de API común para compartir bibliotecas entre implementaciones (Framework, Core, Xamarin)."
    ]
   },
   {
    "h": "7. Desarrollo web, datos e interfaces en .NET",
    "lista": [
     "ASP.NET Core: framework web multiplataforma con servidor Kestrel. Modelos: MVC (Modelo-Vista-Controlador), Razor Pages, Web API (servicios REST; API mínimas), Blazor (componentes web con C#, en servidor o en WebAssembly) y SignalR (tiempo real).",
     "Razor: sintaxis que combina C# con HTML en las vistas (.cshtml) mediante el símbolo @.",
     "Inyección de dependencias integrada (AddSingleton, AddScoped, AddTransient), middleware en canalización (pipeline), configuración (appsettings.json) y registro (ILogger).",
     "Acceso a datos: ADO.NET (Connection, Command, DataReader, DataSet; SqlConnection con using para llamar a Dispose y liberar recursos) y Entity Framework Core (ORM: DbContext, DbSet, migraciones, enfoques code-first y database-first). LINQ: consultas integradas en el lenguaje (from x in … where … select …).",
     "Interfaces de escritorio Windows: Windows Forms y WPF (XAML); WinUI 3. Multiplataforma: .NET MAUI (Multi-platform App UI, sucesor de Xamarin.Forms: Android, iOS, macOS y Windows con C# y XAML).",
     "Pruebas: xUnit, NUnit y MSTest; asincronía con async/await y Task.",
     "Generación de PDF en .NET: iText (iText 7 para .NET), QuestPDF, PdfSharp."
    ]
   },
   {
    "h": "8. Seguridad en Jakarta EE y .NET",
    "lista": [
     "Autenticación: formularios, básica, certificados de cliente, OpenID Connect y OAuth 2.0 con tokens JWT; integración con proveedores de identidad (Keycloak, Microsoft Entra ID) y con Cl@ve mediante pasarelas.",
     "Autorización basada en roles: @RolesAllowed (Jakarta), [Authorize(Roles = \"…\")] en ASP.NET Core, políticas y claims.",
     "Protección frente a OWASP Top 10: consultas parametrizadas, validación, codificación de salida, tokens antifalsificación (CSRF), cabeceras de seguridad, gestión de secretos (Azure Key Vault, almacén de secretos de usuario), HTTPS obligatorio y HSTS.",
     "Criptografía: Java Cryptography Architecture (JCA/JCE) y System.Security.Cryptography en .NET; almacenes de claves (keystore JKS/PKCS#12)."
    ]
   }
  ],
  "trampas": [
   "Jakarta EE es la continuación de Java EE bajo la Eclipse Foundation; los paquetes pasaron de javax.* a jakarta.*.",
   "Tomcat es un contenedor de servlets, no un servidor de aplicaciones Jakarta EE completo.",
   "JPA es una especificación; Hibernate es una implementación.",
   "El driver JDBC tipo 4 es Java puro; el tipo 1 es el puente JDBC-ODBC.",
   "PreparedStatement precompila y evita la inyección SQL.",
   "Set no admite duplicados; List sí.",
   "Ensamblado .NET: unidad de despliegue, versionado y seguridad (.dll/.exe).",
   "NuGet es el gestor de paquetes de .NET; Maven y Gradle, los de Java.",
   ".NET MAUI es para interfaces multiplataforma nativas; Blazor para la web con C#.",
   "Los lenguajes oficiales de .NET son C#, F# y Visual Basic."
  ]
 },
 {
  "b": "III",
  "t": 6,
  "tit": "Arquitectura cliente/servidor y multicapa; arquitecturas de servicios web y protocolos asociados",
  "normas": [
   {
    "nombre": "W3C · SOAP 1.2 y WSDL 2.0",
    "url": "https://www.w3.org/TR/soap12/"
   },
   {
    "nombre": "R. Fielding (2000): Architectural Styles… (REST)",
    "url": "https://ics.uci.edu/~fielding/pubs/dissertation/top.htm"
   },
   {
    "nombre": "OpenAPI Specification",
    "url": "https://spec.openapis.org/oas/latest.html"
   },
   {
    "nombre": "OASIS · WS-Security, SAML",
    "url": "https://www.oasis-open.org/standards/"
   }
  ],
  "resumen": "Modelo cliente/servidor (componentes, tipos de cliente, reparto de la lógica), arquitecturas de dos, tres y n capas y sus componentes (servidores web, de aplicaciones y de bases de datos, middleware), sistemas distribuidos, SOA y microservicios; servicios web SOAP (WSDL, UDDI, pila WS-*), REST (principios, métodos, códigos, OpenAPI), GraphQL, gRPC, mensajería y protocolos de seguridad e identidad (WS-Security, SAML, OAuth 2.0, OpenID Connect, JWT).",
  "clave": [
   "Tres capas: presentación, lógica de negocio y datos.",
   "SOAP: mensajes XML (sobre, cabecera y cuerpo); WSDL describe el servicio; UDDI es el registro.",
   "REST: recursos con URI, interfaz uniforme con los verbos HTTP, sin estado, cacheable y en capas.",
   "Idempotentes: GET, PUT, DELETE, HEAD, OPTIONS. Seguros (no modifican): GET, HEAD, OPTIONS. POST no es idempotente.",
   "WS-SecureConversation (OASIS) establece contextos de seguridad compartidos; SAML intercambia aserciones de autenticación; OAuth 2.0 autoriza; OpenID Connect autentica sobre OAuth."
  ],
  "secciones": [
   {
    "h": "1. El modelo cliente/servidor",
    "p": "Arquitectura en la que los clientes solicitan servicios y los servidores los prestan, comunicándose a través de una red mediante un protocolo. El servidor espera peticiones de forma pasiva; el cliente toma la iniciativa.",
    "tabla": {
     "cols": [
      "Concepto",
      "Descripción"
     ],
     "rows": [
      [
       "Cliente ligero (thin)",
       "Solo presentación; la lógica está en el servidor (navegador web)"
      ],
      [
       "Cliente pesado (fat/rich)",
       "Contiene gran parte de la lógica (aplicaciones de escritorio clásicas)"
      ],
      [
       "Cliente híbrido o enriquecido",
       "Aplicaciones web enriquecidas (SPA) que ejecutan lógica en el navegador"
      ],
      [
       "Servidor",
       "Atiende peticiones concurrentes; puede ser iterativo (una a la vez) o concurrente (procesos o hilos por petición, o asíncrono por eventos)"
      ],
      [
       "Middleware",
       "Software intermedio que oculta la heterogeneidad y facilita la comunicación (RPC, ORB/CORBA, mensajería MOM, servidores de aplicaciones, ESB)"
      ]
     ]
    },
    "lista": [
     "Ventajas: centralización del control y de los datos, escalabilidad, mantenimiento más sencillo, seguridad. Inconvenientes: el servidor puede ser cuello de botella o punto único de fallo, y la red introduce latencia.",
     "Modelo alternativo: entre iguales (peer-to-peer, P2P), donde cada nodo es cliente y servidor."
    ]
   },
   {
    "h": "2. Arquitecturas de dos, tres y n capas",
    "tabla": {
     "cols": [
      "Arquitectura",
      "Reparto"
     ],
     "rows": [
      [
       "Dos capas",
       "Cliente (presentación y lógica) + servidor de base de datos. Sencilla, pero escala mal y la lógica está distribuida en los clientes"
      ],
      [
       "Tres capas",
       "Presentación (interfaz) + lógica de negocio (servidor de aplicaciones) + datos (SGBD). Cada capa solo se comunica con la adyacente"
      ],
      [
       "N capas",
       "Se añaden capas (servidor web, servicios, integración, caché, balanceo…); mayor escalabilidad y separación de responsabilidades"
      ]
     ]
    },
    "lista": [
     "Capa (tier) física frente a nivel (layer) lógico: varias capas lógicas pueden residir en la misma máquina.",
     "Componentes típicos: balanceador de carga, servidor web (Apache httpd, Nginx, IIS: contenido estático y proxy inverso), servidor de aplicaciones (Tomcat, WildFly, Kestrel), servidor de bases de datos, caché (Redis) y colas de mensajes.",
     "Escalabilidad vertical (más recursos a la máquina) y horizontal (más máquinas detrás de un balanceador). Alta disponibilidad mediante redundancia y sesiones sin estado o compartidas."
    ]
   },
   {
    "h": "3. Sistemas distribuidos, SOA y microservicios",
    "lista": [
     "Sistema distribuido: conjunto de computadores independientes que se comunican por red y se coordinan para aparecer ante el usuario como un sistema único. Características: transparencia (de acceso, ubicación, replicación, fallos…), concurrencia, ausencia de reloj global, fallos independientes y escalabilidad. Teorema CAP (tema II.5).",
     "SOA (arquitectura orientada a servicios): la funcionalidad se expone como servicios reutilizables, débilmente acoplados y con contratos estándar; suele usar un bus de servicios empresarial (ESB) para orquestar, transformar y enrutar mensajes.",
     "Microservicios: aplicación compuesta por servicios pequeños, desplegables de forma independiente, cada uno con su propia base de datos, comunicados por API ligeras (REST, gRPC) o mensajería. Patrones: API Gateway, descubrimiento de servicios, circuit breaker, configuración centralizada, sagas para transacciones distribuidas. Se despliegan en contenedores (tema IV.3).",
     "Comunicación síncrona (petición-respuesta: REST, gRPC) frente a asíncrona (mensajería y eventos: colas JMS, RabbitMQ con AMQP, Apache Kafka, MQTT para IoT). Orquestación (un coordinador central) frente a coreografía (cada servicio reacciona a eventos).",
     "RPC (llamada a procedimiento remoto) y sus evoluciones: Java RMI, CORBA (ORB e IDL, del OMG), DCOM, XML-RPC, JSON-RPC y gRPC."
    ]
   },
   {
    "h": "4. Servicios web SOAP",
    "p": "Un servicio web es un componente software que ofrece funcionalidad a través de la red mediante protocolos estándar e interoperables, con independencia de la plataforma y del lenguaje.",
    "tabla": {
     "cols": [
      "Estándar",
      "Función"
     ],
     "rows": [
      [
       "SOAP (W3C)",
       "Protocolo de mensajería basado en XML. Mensaje: Envelope (sobre), Header (cabecera opcional: seguridad, transacciones) y Body (cuerpo), con elemento Fault para errores. Transporte habitual HTTP (también SMTP o JMS)"
      ],
      [
       "WSDL (W3C)",
       "Lenguaje XML que describe el servicio: tipos, mensajes, operaciones (portType/interface), enlaces (binding) y puntos de acceso (service/port). Es el contrato"
      ],
      [
       "UDDI (OASIS)",
       "Registro para publicar y descubrir servicios (páginas blancas, amarillas y verdes); hoy en desuso"
      ],
      [
       "WSIL (Web Services Inspection Language)",
       "Permite inspeccionar un sitio para descubrir los servicios que ofrece, de forma descentralizada"
      ],
      [
       "XML Schema (XSD)",
       "Define los tipos de datos de los mensajes"
      ]
     ]
    },
    "lista": [
     "Estilos: documento/literal (el recomendado por WS-I) y RPC/encoded. Enfoques de desarrollo: contract-first (primero el WSDL) o code-first.",
     "Pila WS-*: WS-Security (OASIS: firma y cifrado XML de los mensajes y tokens de seguridad: usuario/contraseña, X.509, SAML), WS-Trust (emisión de tokens por un STS), WS-SecureConversation (establecer y compartir contextos de seguridad y derivar claves de sesión), WS-Policy, WS-Addressing, WS-ReliableMessaging, WS-AtomicTransaction y WS-I Basic Profile (interoperabilidad).",
     "Ejemplos en la Administración: la Plataforma de Intermediación de Datos y los servicios SCSP, SIR, Notific@ y @firma exponen servicios web SOAP firmados con WS-Security (y cada vez más REST)."
    ]
   },
   {
    "h": "5. REST y API web",
    "p": "REST (Representational State Transfer) es un estilo arquitectónico definido por Roy Fielding en su tesis doctoral (2000). Una API REST expone recursos identificados por URI que se manipulan mediante representaciones (JSON, XML) con los métodos de HTTP.",
    "lista": [
     "Restricciones: cliente-servidor; sin estado (stateless: cada petición contiene toda la información necesaria); cacheable; interfaz uniforme (identificación de recursos, manipulación mediante representaciones, mensajes autodescriptivos e hipermedia como motor del estado, HATEOAS); sistema en capas; y código bajo demanda (opcional).",
     "Modelo de madurez de Richardson: nivel 0 (un único punto final), 1 (recursos), 2 (verbos HTTP y códigos de estado) y 3 (hipermedia).",
     "Diseño: sustantivos en plural en las URI (/alumnos/25/notas), filtrado y paginación con parámetros de consulta (?curso=3&page=2), versionado (/v1/) y códigos de estado coherentes (200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Internal Server Error).",
     "Documentación y contratos: OpenAPI (antes Swagger) en YAML o JSON; generación de clientes y servidores. Llamada desde JavaScript: fetch('/api/alumnos').then(r => r.json()).",
     "Otras API: GraphQL (lenguaje de consulta en el que el cliente pide exactamente los campos que necesita, con un único punto final y un esquema tipado), gRPC (Google: HTTP/2, Protocol Buffers, streaming bidireccional) y WebSocket (comunicación bidireccional persistente)."
    ],
    "tabla": {
     "cols": [
      "Método HTTP",
      "Uso en REST",
      "Seguro",
      "Idempotente"
     ],
     "rows": [
      [
       "GET",
       "Obtener un recurso o colección",
       "Sí",
       "Sí"
      ],
      [
       "POST",
       "Crear un recurso subordinado o ejecutar una acción",
       "No",
       "No"
      ],
      [
       "PUT",
       "Sustituir completamente un recurso (o crearlo en una URI conocida)",
       "No",
       "Sí"
      ],
      [
       "PATCH",
       "Modificar parcialmente un recurso",
       "No",
       "No necesariamente"
      ],
      [
       "DELETE",
       "Eliminar un recurso",
       "No",
       "Sí"
      ],
      [
       "HEAD / OPTIONS",
       "Cabeceras sin cuerpo / métodos permitidos (CORS)",
       "Sí",
       "Sí"
      ]
     ]
    }
   },
   {
    "h": "6. SOAP frente a REST",
    "tabla": {
     "cols": [
      "Aspecto",
      "SOAP",
      "REST"
     ],
     "rows": [
      [
       "Naturaleza",
       "Protocolo",
       "Estilo arquitectónico"
      ],
      [
       "Formato",
       "Solo XML",
       "JSON (habitual), XML, texto, binario"
      ],
      [
       "Contrato",
       "WSDL obligatorio",
       "Opcional (OpenAPI)"
      ],
      [
       "Transporte",
       "HTTP, SMTP, JMS…",
       "HTTP"
      ],
      [
       "Estado",
       "Puede mantener contexto",
       "Sin estado"
      ],
      [
       "Seguridad",
       "WS-Security a nivel de mensaje",
       "TLS a nivel de transporte, OAuth 2.0 y JWT"
      ],
      [
       "Uso típico",
       "Integraciones empresariales con requisitos formales (transacciones, firma de mensajes)",
       "API web y móviles, microservicios"
      ]
     ]
    }
   },
   {
    "h": "7. Seguridad e identidad en servicios",
    "lista": [
     "SAML 2.0 (OASIS): estándar XML para intercambiar aserciones de autenticación y autorización entre un proveedor de identidad (IdP) y un proveedor de servicios (SP); base del inicio de sesión único (SSO) federado. Cl@ve usa SAML para las pasarelas de identificación.",
     "OAuth 2.0 (RFC 6749): marco de AUTORIZACIÓN delegada. Roles: propietario del recurso, cliente, servidor de autorización y servidor de recursos. Flujos: código de autorización (con PKCE para aplicaciones públicas), credenciales de cliente y dispositivo; tokens de acceso y de refresco.",
     "OpenID Connect: capa de AUTENTICACIÓN sobre OAuth 2.0; emite un ID token en formato JWT.",
     "JWT (JSON Web Token, RFC 7519): cabecera, carga útil (claims) y firma, codificados en Base64URL y separados por puntos. Firmado (JWS), no necesariamente cifrado (JWE).",
     "Buenas prácticas: TLS siempre, autenticación mutua con certificados en integraciones entre organismos, limitación de peticiones (rate limiting) frente a la denegación de servicio, pasarela de API, validación de esquemas y registro de auditoría."
    ]
   }
  ],
  "trampas": [
   "WSDL describe el servicio; UDDI es el registro; SOAP es el protocolo de mensajes.",
   "REST es un estilo arquitectónico, no un protocolo ni un estándar.",
   "PUT es idempotente; POST no.",
   "REST es SIN ESTADO: el servidor no guarda el contexto de sesión del cliente entre peticiones.",
   "OAuth 2.0 es de autorización; OpenID Connect añade la autenticación.",
   "Un JWT firmado no está cifrado: su contenido es legible.",
   "WS-SecureConversation establece contextos de seguridad compartidos; WS-Security firma y cifra mensajes.",
   "En tres capas, la presentación no accede directamente a los datos.",
   "GraphQL usa un único punto final y el cliente define los campos de la respuesta."
  ]
 },
 {
  "b": "III",
  "t": 7,
  "tit": "Aplicaciones web de front-end y de servidor, multiplataforma y multidispositivo. HTML, XML, navegadores y lenguajes de script",
  "normas": [
   {
    "nombre": "WHATWG · HTML Living Standard",
    "url": "https://html.spec.whatwg.org/"
   },
   {
    "nombre": "W3C · CSS (especificaciones vigentes)",
    "url": "https://www.w3.org/Style/CSS/"
   },
   {
    "nombre": "ECMAScript (ECMA-262, edición anual)",
    "url": "https://tc39.es/ecma262/"
   },
   {
    "nombre": "W3C · XML 1.0, XML Schema, XPath y XSLT",
    "url": "https://www.w3.org/XML/"
   },
   {
    "nombre": "RFC 8259 · JSON",
    "url": "https://www.rfc-editor.org/rfc/rfc8259"
   },
   {
    "nombre": "RFC 9110 · Semántica de HTTP",
    "url": "https://www.rfc-editor.org/rfc/rfc9110"
   },
   {
    "nombre": "MDN Web Docs (referencia práctica)",
    "url": "https://developer.mozilla.org/es/"
   }
  ],
  "resumen": "Es el segundo tema más preguntado del examen (78 preguntas oficiales entre 2018 y 2025, muchas en el supuesto del Bloque III). Cubre la arquitectura de las aplicaciones web (cliente-servidor, SPA, SSR, APIs); HTTP (métodos, códigos y cabeceras); HTML5 (estructura, semántica, formularios, multimedia y APIs); CSS3 (especificidad, modelo de caja, Flexbox, Grid, unidades y diseño adaptable); JavaScript y TypeScript (tipos, ámbito, asincronía, DOM, JSON); los frameworks de front-end (Angular, React, Vue); los navegadores y sus motores; XML con DTD, XSD, XPath y XSLT; el desarrollo de servidor y las sesiones (PHP, Java, .NET, Python, Node.js), la seguridad web básica y las aplicaciones multiplataforma (nativas, híbridas, multiplataforma y PWA).",
  "clave": [
   "Motores de renderizado: Blink (Chrome, Edge, Opera), Gecko (Firefox) y WebKit (Safari). Motores JavaScript: V8, SpiderMonkey y JavaScriptCore.",
   "Especificidad CSS (id-clase-tipo): estilo en línea > id (1-0-0) > clase, atributo o pseudoclase (0-1-0) > elemento o pseudoelemento (0-0-1). !important lo anula todo.",
   "JavaScript: === compara valor y tipo; let y const tienen ámbito de bloque; typeof null es \"object\"; NaN !== NaN; JSON.parse convierte texto en objeto y JSON.stringify, al revés.",
   "XML bien formado = sintaxis correcta (raíz única, etiquetas cerradas y bien anidadas, distingue mayúsculas, atributos entre comillas). Válido = además cumple su DTD o XSD.",
   "xs:sequence obliga al orden; xs:all, cualquier orden; xs:choice, solo uno. XPath: / raíz, // en cualquier nivel, @ atributo.",
   "Cookies: Secure (solo HTTPS), HttpOnly (no accesible desde JavaScript) y SameSite (Strict o Lax, mitiga CSRF).",
   "PWA = HTTPS + manifiesto web + service worker: instalable y con funcionamiento sin conexión.",
   "Angular (Google, TypeScript, framework completo), React (Meta, biblioteca, JSX y DOM virtual) y Vue (progresivo). Angular: {{ }} interpolación, [prop], (evento) y [(ngModel)] doble enlace."
  ],
  "secciones": [
   {
    "h": "1. Arquitectura de las aplicaciones web",
    "p": "Una aplicación web se ejecuta repartida entre un cliente (el navegador, el front-end, que se ocupa de la presentación y la interacción) y uno o varios servidores (el back-end, con la lógica de negocio, el acceso a datos y la seguridad), que se comunican por HTTP(S). El front-end usa HTML (estructura), CSS (presentación) y JavaScript (comportamiento).",
    "tabla": {
     "cols": [
      "Modelo",
      "Cómo funciona",
      "Ventajas e inconvenientes"
     ],
     "rows": [
      [
       "MPA (multipágina, clásico)",
       "Cada navegación pide una página HTML completa al servidor",
       "Sencillo y bueno para SEO; recargas completas"
      ],
      [
       "SPA (aplicación de página única)",
       "Se carga una vez y después JavaScript pide datos (JSON) y actualiza el DOM; el enrutado es del cliente",
       "Experiencia fluida; primera carga pesada y SEO más difícil"
      ],
      [
       "CSR (renderizado en cliente)",
       "El HTML se genera en el navegador con JavaScript",
       "Menos carga para el servidor; peor tiempo hasta el primer contenido"
      ],
      [
       "SSR (renderizado en servidor)",
       "El servidor genera el HTML de cada petición y el cliente lo «hidrata» para hacerlo interactivo",
       "Mejor SEO y primera carga; más trabajo de servidor (Next.js, Nuxt, Angular SSR)"
      ],
      [
       "SSG (generación estática)",
       "Las páginas se generan al compilar y se sirven como ficheros",
       "Muy rápido y barato (CDN); contenido que cambia poco"
      ]
     ]
    },
    "lista": [
     "APIs: REST (recursos con URI, métodos HTTP, sin estado, normalmente JSON), SOAP (mensajes XML con WSDL), GraphQL (el cliente pide exactamente los campos que necesita, un único endpoint) y gRPC (binario sobre HTTP/2 con Protocol Buffers).",
     "Comunicación en tiempo real: AJAX y fetch (peticiones asíncronas), WebSocket (canal bidireccional y persistente, ws:// y wss://) y Server-Sent Events (SSE, flujo solo del servidor al cliente).",
     "Capas habituales: presentación, lógica de negocio y datos (arquitectura en tres capas, tema III.6). Patrones de presentación: MVC, MVVM y MVP."
    ]
   },
   {
    "h": "2. HTTP para el desarrollador web",
    "tabla": {
     "cols": [
      "Método",
      "Uso",
      "Seguro / idempotente"
     ],
     "rows": [
      [
       "GET",
       "Obtener un recurso (los parámetros van en la URL)",
       "Sí / sí"
      ],
      [
       "HEAD",
       "Como GET pero solo devuelve las cabeceras",
       "Sí / sí"
      ],
      [
       "POST",
       "Crear un recurso o enviar datos a procesar",
       "No / no"
      ],
      [
       "PUT",
       "Sustituir un recurso completo",
       "No / sí"
      ],
      [
       "PATCH",
       "Modificar parcialmente un recurso",
       "No / no (en general)"
      ],
      [
       "DELETE",
       "Eliminar un recurso",
       "No / sí"
      ],
      [
       "OPTIONS",
       "Consultar las opciones del recurso (se usa en la comprobación previa de CORS)",
       "Sí / sí"
      ]
     ]
    },
    "lista": [
     "Códigos de estado: 1xx informativos; 2xx éxito (200 OK, 201 Created, 204 No Content); 3xx redirección (301 permanente, 302 temporal, 304 Not Modified); 4xx error del cliente (400 Bad Request, 401 Unauthorized, falta autenticarse; 403 Forbidden, sin permiso; 404 Not Found; 405 Method Not Allowed; 409 Conflict; 429 Too Many Requests); 5xx error del servidor (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).",
     "Cabeceras clave: Content-Type (tipo MIME, por ejemplo application/json o text/html; charset=utf-8), Accept, Authorization (Bearer token), Cache-Control y ETag (caché), Set-Cookie y Cookie, Location (redirecciones), User-Agent.",
     "Cabeceras de seguridad: Content-Security-Policy (de dónde puede cargar recursos la página), Strict-Transport-Security (HSTS, obliga a usar HTTPS), X-Content-Type-Options: nosniff, frame-ancestors o X-Frame-Options (contra el clickjacking) y Referrer-Policy.",
     "CORS: el navegador aplica la política del mismo origen (esquema, host y puerto). Para permitir peticiones de otro origen, el servidor responde con Access-Control-Allow-Origin y, en peticiones no simples, el navegador hace antes una comprobación previa con OPTIONS.",
     "Versiones: HTTP/1.1 (conexiones persistentes, cabecera Host obligatoria), HTTP/2 (binario, multiplexado, compresión de cabeceras) y HTTP/3 (sobre QUIC/UDP). HTTP es sin estado: el estado se mantiene con cookies, tokens o sesiones del servidor."
    ]
   },
   {
    "h": "3. HTML5: estructura y semántica",
    "lista": [
     "HTML lo mantiene hoy el WHATWG como «HTML Living Standard» (estándar vivo, sin versiones numeradas). Un documento empieza por <!DOCTYPE html> y tiene <html lang=\"es\">, <head> (metadatos: <meta charset=\"utf-8\">, <title>, <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">, <link> a hojas de estilo) y <body>.",
     "Elementos semánticos nuevos de HTML5: <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>, <figure> y <figcaption>, <time>, <mark>, <details> y <summary>, <dialog>, <progress>, <meter>, <output>, <canvas>, <audio>, <video>, <source> y <track>.",
     "Elementos eliminados u obsoletos por ser de presentación: <big>, <center>, <font>, <strike>, <tt>, <acronym>, <applet>, <frame> y <frameset>. <caption> NO es nuevo: ya existía en HTML 4 (título de una tabla).",
     "Hipervínculos con <a href>; <link> enlaza recursos externos en el <head> (por ejemplo, CSS). Listas: <ul> (no ordenada), <ol> (ordenada), <li> y <dl>, <dt>, <dd>; una lista anidada va dentro de un <li>.",
     "Tablas: <table>, <caption>, <thead>, <tbody>, <tfoot>, <tr>, <th> (celda de encabezado, en negrita y centrada por defecto, con scope=\"col\" o \"row\") y <td>; colspan y rowspan combinan celdas.",
     "Atributos globales: id, class, style, title, lang, hidden (oculta el elemento), data-* (datos propios), tabindex, contenteditable, draggable, accesskey y los atributos ARIA.",
     "XHTML: es HTML con las reglas de XML: etiquetas en minúscula, todos los elementos cerrados (también los vacíos, <br />), anidamiento correcto, atributos entre comillas y sin minimizar, y <head> obligatorio."
    ]
   },
   {
    "h": "4. HTML5: formularios, multimedia y APIs",
    "tabla": {
     "cols": [
      "Elemento o atributo",
      "Para qué sirve"
     ],
     "rows": [
      [
       "<form action method>",
       "Envía los datos por GET (en la URL) o POST (en el cuerpo); enctype=\"multipart/form-data\" para subir ficheros"
      ],
      [
       "Tipos de input de HTML5",
       "email, url, tel, number, range, date, time, datetime-local, month, week, color, search; además text, password, checkbox, radio, file, hidden y submit"
      ],
      [
       "required",
       "Campo obligatorio: el navegador no envía el formulario si está vacío"
      ],
      [
       "pattern",
       "Expresión regular que debe cumplir el valor"
      ],
      [
       "placeholder / autocomplete / autofocus",
       "Texto de ayuda, autocompletado y foco inicial"
      ],
      [
       "min, max, step / maxlength, minlength",
       "Límites de valores numéricos y de fecha / de longitud del texto (size solo fija el ancho visible)"
      ],
      [
       "multiple / readonly / disabled",
       "Varios valores / solo lectura (sí se envía) / desactivado (no se envía)"
      ],
      [
       "<label for> y <fieldset>/<legend>",
       "Asocian etiquetas a campos y agrupan controles: imprescindibles para la accesibilidad"
      ],
      [
       "<datalist>, <select>, <textarea>, <button>",
       "Sugerencias, listas desplegables, texto multilínea y botones (type submit, reset o button)"
      ],
      [
       "novalidate",
       "Desactiva la validación nativa del navegador"
      ]
     ]
    },
    "lista": [
     "La validación en el navegador mejora la experiencia, pero NO sustituye a la validación en el servidor, porque el cliente se puede manipular.",
     "Multimedia: <video controls> y <audio controls> con varios <source> (el navegador usa el primer formato que soporta: MP4/H.264, WebM/VP9 o AV1, Ogg) y <track> para subtítulos (WebVTT). El texto dentro del elemento solo se ve si el navegador no lo soporta.",
     "Gráficos: <canvas> (mapa de bits que se dibuja con JavaScript) y SVG (gráficos vectoriales en XML, accesibles y escalables).",
     "APIs del navegador: Web Storage (localStorage, persistente por origen, y sessionStorage, por pestaña; unos 5 MB, solo texto), IndexedDB (base de datos NoSQL en el navegador), Geolocation, History (pushState para las SPA), Fetch, Web Workers (JavaScript en segundo plano), Service Workers (proxy programable para caché y funcionamiento sin conexión), Notifications y Push, Drag and Drop, WebRTC (audio, vídeo y datos entre navegadores) y WebAssembly (código compilado de alto rendimiento)."
    ]
   },
   {
    "h": "5. CSS3: selectores, especificidad y modelo de caja",
    "lista": [
     "Formas de aplicar CSS: en línea (atributo style), interna (<style>) y externa (<link rel=\"stylesheet\">, la recomendada). Cascada: importancia (!important), especificidad y, a igualdad, la última regla declarada.",
     "Selectores: de tipo (p), clase (.nota), id (#menu), universal (*), atributo ([type=\"email\"]), descendiente (nav a), hijo directo (ul > li), hermano adyacente (h2 + p), hermanos generales (h2 ~ p), pseudoclases (:hover, :focus, :required, :nth-child(2n), :not(), :has()) y pseudoelementos (::before, ::after, ::first-line, ::placeholder).",
     "Especificidad como (id, clase, tipo): #menu a = (1,0,1); .btn:hover = (0,2,0); input:required = (0,1,1); ul li a = (0,0,3). El estilo en línea gana a todos y !important gana incluso al en línea.",
     "Modelo de caja: content + padding + border + margin. Con box-sizing: content-box (por defecto) el width solo incluye el contenido; con border-box incluye padding y borde. Los márgenes verticales adyacentes colapsan.",
     "display: block, inline, inline-block, none (no ocupa espacio), flex, grid. visibility: hidden oculta pero mantiene el espacio.",
     "position: static (por defecto), relative (respecto a su posición normal), absolute (respecto al ancestro posicionado más cercano), fixed (respecto a la ventana) y sticky (relativo hasta un umbral de desplazamiento y luego fijo). z-index ordena las capas."
    ]
   },
   {
    "h": "6. CSS3: maquetación, unidades y diseño adaptable",
    "tabla": {
     "cols": [
      "Técnica",
      "Claves"
     ],
     "rows": [
      [
       "Flexbox (una dimensión)",
       "display: flex en el contenedor; flex-direction (row, column), justify-content (eje principal), align-items (eje transversal), flex-wrap, gap; en los hijos, flex-grow, flex-shrink, flex-basis y order"
      ],
      [
       "Grid (dos dimensiones)",
       "display: grid; grid-template-columns: repeat(3, 1fr) (fr = fracción del espacio libre), grid-template-areas, gap; en los hijos, grid-column y grid-row"
      ],
      [
       "Unidades absolutas",
       "px, pt, pc, cm, mm, Q (cuartos de milímetro) e in"
      ],
      [
       "Unidades relativas",
       "em (tamaño de fuente del elemento), rem (del elemento raíz), %, vw y vh (1 % del ancho y alto de la ventana), ch (ancho del «0»), ex (altura de la «x»), lh"
      ],
      [
       "Media queries",
       "@media (max-width: 600px) { … }: estilos según el ancho, la orientación, la resolución, prefers-color-scheme (modo oscuro) o prefers-reduced-motion"
      ],
      [
       "Variables CSS",
       "--color-marca: #b3262e; y var(--color-marca); se heredan y se pueden cambiar en tiempo de ejecución"
      ]
     ]
    },
    "lista": [
     "Diseño adaptable (responsive design, Ethan Marcotte, 2010): rejillas fluidas, imágenes flexibles (max-width: 100%, srcset y <picture>) y media queries. El enfoque mobile first diseña primero para el móvil y amplía con min-width.",
     "Preprocesadores: Sass/SCSS, Less y Stylus (variables, anidamiento, mixins) que compilan a CSS. Frameworks: Bootstrap (rejilla de 12 columnas y componentes CSS y JS) y Tailwind (clases de utilidad). Metodología de nombres BEM (bloque__elemento--modificador).",
     "Rendimiento y accesibilidad: contraste mínimo de 4,5:1 para el texto normal (WCAG AA), foco visible y no transmitir información solo con el color (tema III.8)."
    ]
   },
   {
    "h": "7. JavaScript: el lenguaje",
    "lista": [
     "JavaScript (Brendan Eich, Netscape, 1995) está estandarizado como ECMAScript (ECMA-262). Desde ES2015 (ES6) se publica una edición al año, cada junio; ES6 trajo let y const, funciones flecha, clases, módulos, promesas, plantillas de cadena, desestructuración y el operador spread. No tiene relación con Java.",
     "Es interpretado con compilación JIT, de tipado dinámico y débil, multiparadigma (imperativo, funcional y orientado a objetos basado en prototipos) y con funciones de primera clase (se asignan a variables, se pasan como argumento y se devuelven).",
     "Tipos primitivos: string, number (coma flotante IEEE 754 de 64 bits), bigint, boolean, undefined, null y symbol; todo lo demás es object (también arrays y funciones). typeof null devuelve \"object\" (un error histórico) y typeof function devuelve \"function\".",
     "Declaraciones: var (ámbito de función, se eleva con hoisting y vale undefined antes de asignarse), let (ámbito de bloque, reasignable) y const (ámbito de bloque, no reasignable, aunque el objeto al que apunta sí puede cambiar).",
     "Igualdad: == compara tras convertir tipos (\"10\" == 10 es true) y === compara valor y tipo (\"10\" === 10 es false). NaN no es igual a nada, ni a sí mismo: se comprueba con Number.isNaN(); isNaN(\"hola\") devuelve true porque convierte antes.",
     "Valores falsy: false, 0, -0, 0n, \"\", null, undefined y NaN; todo lo demás es truthy.",
     "Funciones: declaraciones, expresiones y flecha (no tienen this propio). Closures: una función recuerda las variables del ámbito donde se creó.",
     "Asincronía: un único hilo con bucle de eventos (event loop). Callbacks, promesas (then, catch, Promise.all) y async/await. setTimeout no bloquea.",
     "Estructuras: arrays con map, filter, reduce, forEach, find, some, every, push, pop, slice (no modifica) y splice (modifica); objetos, Map, Set; desestructuración y operador ?. (encadenamiento opcional) y ?? (fusión de nulos).",
     "Errores: try/catch/finally y throw. Modo estricto con \"use strict\" (implícito en las clases y los módulos)."
    ]
   },
   {
    "h": "8. JavaScript en el navegador, TypeScript y Node.js",
    "lista": [
     "DOM: document.getElementById, querySelector y querySelectorAll; textContent (texto), innerHTML (HTML, con riesgo de XSS si se insertan datos sin depurar), nodeValue (valor de un nodo de texto, por ejemplo firstChild.nodeValue); createElement, appendChild y remove; classList.add y toggle; addEventListener('click', fn). JavaScript distingue mayúsculas: InnerHTML no existe.",
     "Eventos: click, dblclick, input, change, submit, keydown, load, DOMContentLoaded, mouseover y mouseout (entrar y salir), focus y blur. Propagación en fase de captura y de burbuja; event.preventDefault() y event.stopPropagation().",
     "JSON: JSON.parse(texto) devuelve un valor u objeto JavaScript y JSON.stringify(objeto) lo convierte en texto. fetch(url) devuelve una promesa; response.json() obtiene el cuerpo.",
     "Módulos ES: export e import, y <script type=\"module\">. En el navegador también se usan <script defer> (se ejecuta tras analizar el HTML, en orden) y <script async> (en cuanto se descarga).",
     "TypeScript (Microsoft, 2012): superconjunto de JavaScript con tipado estático opcional, interfaces, genéricos y enumeraciones; se transpila a JavaScript (un transpilador traduce de código fuente a código fuente). Babel transpila JavaScript moderno a versiones antiguas.",
     "Node.js (2009): entorno de ejecución de JavaScript en el servidor basado en el motor V8, orientado a eventos y con E/S no bloqueante; gestor de paquetes npm (package.json). Alternativas: Deno y Bun. Frameworks de servidor: Express y NestJS.",
     "Herramientas: Vite y Webpack (empaquetado), ESLint (linter) y Prettier (formato). Pruebas: Jest y Vitest (unitarias), Cypress, Playwright y Selenium WebDriver (de extremo a extremo)."
    ]
   },
   {
    "h": "9. Frameworks y bibliotecas de front-end",
    "tabla": {
     "cols": [
      "Tecnología",
      "Origen y tipo",
      "Claves para el examen"
     ],
     "rows": [
      [
       "Angular",
       "Google; framework completo en TypeScript (sucesor de AngularJS)",
       "Componentes con plantilla, estilos y clase; inyección de dependencias; servicios; enrutador; formularios; RxJS. Enlace: {{ }} interpolación, [propiedad], (evento) y [(ngModel)] doble enlace. Directivas *ngIf y *ngFor, y el control de flujo @if y @for de las versiones recientes. Angular CLI (ng new, ng serve)"
      ],
      [
       "React",
       "Meta; biblioteca de código abierto para interfaces",
       "JSX, componentes funcionales, props (de padre a hijo, flujo unidireccional) y estado; hooks (useState, useEffect, useContext); DOM virtual y reconciliación. Frameworks sobre React: Next.js (SSR). React Native para móviles"
      ],
      [
       "Vue.js",
       "Evan You; framework progresivo",
       "Plantillas con directivas v-if, v-for, v-bind (:) y v-on (@); v-model para el doble enlace; Single File Components (.vue). Nuxt para SSR"
      ],
      [
       "Svelte",
       "Compilador",
       "Genera JavaScript optimizado sin DOM virtual en tiempo de ejecución"
      ],
      [
       "jQuery",
       "Biblioteca de JavaScript (2006)",
       "Selección del DOM con $(), eventos y AJAX simplificados; NO es un lenguaje"
      ],
      [
       "Bootstrap",
       "Framework CSS (creado en Twitter)",
       "Rejilla adaptable de 12 columnas y componentes (modales, desplegables, carruseles)"
      ]
     ]
    },
    "lista": [
     "Diseño de interfaces: Material Design (sistema de diseño de Google) y las Human Interface Guidelines de Apple."
    ]
   },
   {
    "h": "10. Navegadores",
    "tabla": {
     "cols": [
      "Navegador",
      "Motor de renderizado",
      "Motor JavaScript"
     ],
     "rows": [
      [
       "Chrome, Edge, Opera, Brave",
       "Blink (derivado de WebKit en 2013)",
       "V8"
      ],
      [
       "Firefox",
       "Gecko",
       "SpiderMonkey"
      ],
      [
       "Safari (y todos los navegadores de iOS hasta la apertura de la UE)",
       "WebKit",
       "JavaScriptCore"
      ]
     ]
    },
    "lista": [
     "Proceso de renderizado: análisis del HTML (árbol DOM) y del CSS (CSSOM), árbol de renderizado, maquetación (layout), pintado y composición. El JavaScript síncrono bloquea el análisis del HTML: por eso se usan defer y async.",
     "Herramientas de desarrollo (F12): inspector de elementos, consola, red, rendimiento, almacenamiento y Lighthouse (auditorías de rendimiento, accesibilidad, buenas prácticas y SEO).",
     "Compatibilidad: comprobar el soporte (Can I use), detección de características, polyfills y transpilación. User-Agent como cadena de identificación (no fiable para detectar funciones).",
     "Seguridad del navegador: política del mismo origen, CORS, aislamiento de sitios y gestión de cookies de terceros, que los navegadores restringen cada vez más."
    ]
   },
   {
    "h": "11. XML y tecnologías asociadas",
    "lista": [
     "XML (eXtensible Markup Language, W3C, 1998) es un metalenguaje para estructurar e intercambiar datos. Prólogo opcional: <?xml version=\"1.0\" encoding=\"UTF-8\"?>.",
     "Bien formado: un único elemento raíz, todas las etiquetas cerradas (o vacías con />), anidamiento correcto, distingue mayúsculas de minúsculas (<Nota1>…</nota1> es un error), valores de los atributos entre comillas y sin atributos repetidos en el mismo elemento.",
     "Entidades predefinidas: &lt; (<), &gt; (>), &amp; (&), &quot; (\") y &apos; ('). Las secciones <![CDATA[ … ]]> no se analizan. Comentarios <!-- … --> (no pueden contener «--»). Espacios de nombres con xmlns:prefijo=\"URI\".",
     "DTD: <!ELEMENT libro (titulo, autor+, isbn?)> con cardinalidades ? (0 o 1), * (0 o más) y + (1 o más), #PCDATA para texto, EMPTY y ANY; <!ATTLIST libro id ID #REQUIRED> con #REQUIRED, #IMPLIED, #FIXED o un valor por defecto. No admite tipos de datos ni espacios de nombres.",
     "XML Schema (XSD): está escrito en XML, admite tipos de datos (xs:string, xs:integer, xs:date, xs:boolean…), espacios de nombres, minOccurs y maxOccurs, tipos simples con restricciones (facetas pattern, enumeration, minInclusive, maxLength…) y tipos complejos con xs:sequence (orden fijo), xs:all (cualquier orden) o xs:choice (solo uno). Permite reutilizar esquemas con import e include.",
     "XPath: lenguaje para seleccionar nodos: /libreria/libro (ruta absoluta), //autor (en cualquier nivel), @id (atributo), libro[precio>20] (predicado), text(), count() y position().",
     "XSLT: transforma XML en otro XML, HTML o texto mediante plantillas (xsl:template match, xsl:value-of select, xsl:for-each, xsl:apply-templates, xsl:if, xsl:choose). XQuery consulta colecciones XML. XSL-FO da formato para impresión.",
     "Procesamiento: DOM (carga el árbol completo en memoria, permite navegar y modificar), SAX (lectura secuencial por eventos, push, poca memoria) y StAX (streaming pull, el programa pide el siguiente evento). En Java, JAXP es la API de procesamiento y JAXB enlaza XML con objetos.",
     "JSON (RFC 8259): objetos {}, arrays [], cadenas entre comillas DOBLES, números, true, false y null; las claves siempre van entre comillas dobles; no admite comentarios ni comas finales. Es más ligero que XML y es el formato habitual de las API REST. JSON Schema valida su estructura. YAML es otro formato de datos legible, basado en la sangría, muy usado en configuración."
    ]
   },
   {
    "h": "12. Desarrollo de servidor y sesiones",
    "tabla": {
     "cols": [
      "Tecnología",
      "Lenguaje",
      "Claves"
     ],
     "rows": [
      [
       "Jakarta EE / Spring",
       "Java",
       "Servlets, JSP/JSF, JAX-RS, JPA; Spring Boot; servidores Tomcat, WildFly o Payara (tema III.5)"
      ],
      [
       "ASP.NET Core",
       "C#",
       "MVC, Razor Pages, Web API y Blazor; servidor Kestrel; IIS como proxy inverso"
      ],
      [
       "PHP",
       "PHP",
       "Interpretado y embebido en HTML; superglobales $_GET, $_POST, $_REQUEST, $_COOKIE, $_SESSION (tras session_start()), $_SERVER, $_FILES y $GLOBALS; === igualdad estricta; frameworks Laravel y Symfony"
      ],
      [
       "Python",
       "Python",
       "Django (patrón MTV, ORM y panel de administración), Flask (microframework) y FastAPI (APIs asíncronas con tipado)"
      ],
      [
       "Node.js",
       "JavaScript/TypeScript",
       "Express y NestJS; E/S no bloqueante"
      ],
      [
       "Ruby on Rails",
       "Ruby",
       "MVC y convención sobre configuración (David Heinemeier Hansson)"
      ]
     ]
    },
    "lista": [
     "Servidores web (Apache HTTP Server, Nginx, IIS) frente a servidores de aplicaciones (Tomcat, WildFly, WebLogic). Nginx se usa mucho como proxy inverso y balanceador.",
     "Sesiones: HTTP no tiene estado. El servidor crea una sesión con un identificador que viaja en una cookie (por ejemplo, JSESSIONID o PHPSESSID) y guarda los datos en el servidor. Alternativa sin estado: un token JWT firmado (cabecera, carga útil y firma) enviado en la cabecera Authorization.",
     "Buenas prácticas con las cookies de sesión: Secure, HttpOnly y SameSite; regenerar el identificador al iniciar sesión (contra la fijación de sesión) y caducidad por inactividad.",
     "Motores de plantillas: JSP y Thymeleaf (Java), Razor (.NET), Blade (Laravel) y Jinja2 (Python)."
    ]
   },
   {
    "h": "13. Seguridad básica de las aplicaciones web",
    "tabla": {
     "cols": [
      "Ataque",
      "Qué es",
      "Defensa principal"
     ],
     "rows": [
      [
       "Inyección SQL",
       "Datos del usuario que se interpretan como parte de una consulta (por ejemplo, añadir ' OR 1=1)",
       "Consultas parametrizadas (PreparedStatement), ORM, validación y mínimo privilegio"
      ],
      [
       "XSS (Cross-Site Scripting)",
       "Inyección de JavaScript que se ejecuta en el navegador de otros usuarios (reflejado, almacenado o basado en el DOM)",
       "Codificar la salida según el contexto, CSP, cookies HttpOnly y evitar innerHTML con datos no fiables"
      ],
      [
       "CSRF (falsificación de peticiones)",
       "El navegador de un usuario autenticado envía, sin saberlo, una petición a la aplicación",
       "Tokens anti-CSRF, cookies SameSite y comprobar el origen"
      ],
      [
       "Clickjacking",
       "La página se carga en un marco invisible para engañar al usuario",
       "frame-ancestors en la CSP o X-Frame-Options"
      ],
      [
       "Fijación y robo de sesión",
       "Reutilizar o capturar el identificador de sesión",
       "HTTPS, HttpOnly, Secure y regenerar el identificador"
      ]
     ]
    },
    "lista": [
     "Referencias: OWASP Top 10 (los riesgos más críticos de las aplicaciones web), OWASP ASVS (requisitos de verificación) y las guías del CCN-CERT. Las pruebas SAST analizan el código y las DAST, la aplicación en ejecución (temas III.9 y IV.5)."
    ]
   },
   {
    "h": "14. Aplicaciones multiplataforma y multidispositivo",
    "tabla": {
     "cols": [
      "Enfoque",
      "Tecnologías",
      "Ventajas e inconvenientes"
     ],
     "rows": [
      [
       "Nativas",
       "iOS: Swift con SwiftUI o UIKit (Xcode). Android: Kotlin con Jetpack Compose (Android Studio)",
       "Máximo rendimiento y acceso al dispositivo; un desarrollo por plataforma"
      ],
      [
       "Multiplataforma con interfaz nativa o propia",
       "React Native (JavaScript), Flutter (Dart, Google), .NET MAUI (C#, sucesor de Xamarin desde 2024) y Kotlin Multiplatform",
       "Un código para varias plataformas con rendimiento casi nativo"
      ],
      [
       "Híbridas",
       "Apache Cordova (antes PhoneGap), Ionic y Capacitor: una web dentro de una WebView",
       "Reutilizan la web; menos rendimiento"
      ],
      [
       "PWA (aplicación web progresiva)",
       "HTTPS + manifiesto web (nombre, iconos, display standalone) + service worker (caché y sin conexión)",
       "Instalables desde el navegador, sin tienda y con una sola base de código; acceso al hardware más limitado"
      ]
     ]
    },
    "lista": [
     "Multidispositivo: diseño adaptable, puntos de corte, imágenes adaptables (srcset), objetivos táctiles de al menos 44 px y entrada por teclado, ratón, táctil y voz.",
     "Las notificaciones push nativas usan los servicios de cada plataforma: APNs (Apple) y FCM (Google). Una WebView muestra contenido web dentro de una app nativa.",
     "Escritorio: Electron y Tauri (aplicaciones con tecnologías web) y .NET MAUI o WinUI."
    ]
   },
   {
    "h": "15. Cómo lo pregunta el tribunal",
    "lista": [
     "Primera parte: motor de cada navegador (Gecko es de Firefox), qué es jQuery o React, isNaN, === en PHP y JavaScript, requisitos de XHTML, eventos (onmouseover), unidades CSS absolutas y relativas, etiquetas nuevas y eliminadas de HTML5 (la plantilla de PI 2019 sobre <caption> fue discutible), etiquetas de tabla (<th>), atributos de formularios (required, maxlength), JSON frente a XML, PWA y frameworks multiplataforma (Xamarin, .NET MAUI).",
     "Supuesto del Bloque III: código HTML, CSS o JavaScript para completar (selector correcto, especificidad, getElementById(...).firstChild.nodeValue, JSON.parse), XML bien formado, XSD (xs:sequence), JSON válido, cookies seguras (HttpOnly, SameSite) y su relación con XSS y CSRF, $_SESSION, Bootstrap, Django, Jest, <video> con varios <source>, inyección SQL.",
     "Consejo: en las preguntas de código, sigue la ejecución línea a línea en un papel y comprueba mayúsculas, comillas y puntos y comas: el tribunal suele poner opciones con un error mínimo de sintaxis."
    ]
   }
  ],
  "trampas": [
   "Firefox usa Gecko; Safari, WebKit; Chrome y Edge, Blink. V8 es el motor JavaScript de Chrome y Node.js.",
   "jQuery es una BIBLIOTECA y React también; Angular es un framework. Ninguno es un lenguaje.",
   "JavaScript no tiene relación con Java; TypeScript es un superconjunto de JavaScript, no al revés.",
   "== convierte tipos y === no: \"10\" === 10 es false.",
   "typeof null es \"object\" y NaN === NaN es false; isNaN(\"hola\") es true.",
   "let y const tienen ámbito de bloque; var, de función.",
   "En XML se distingue mayúsculas de minúsculas y debe haber un único elemento raíz. Bien formado no es lo mismo que válido.",
   "xs:sequence fija el orden; xs:all no; xs:choice permite solo uno.",
   "En JSON las claves y cadenas van entre comillas DOBLES; las simples no son válidas y no hay comentarios.",
   "HttpOnly impide leer la cookie desde JavaScript; Secure obliga a HTTPS; SameSite mitiga CSRF. Ninguna sustituye a validar los datos.",
   "required hace obligatorio un campo; maxlength limita los caracteres; size solo es el ancho visible.",
   "<caption> ya existía en HTML 4; <article>, <nav>, <details> y <mark> son nuevos en HTML5; <big> se eliminó.",
   "Especificidad: un id (1-0-0) gana a cualquier número de clases; :required cuenta como clase.",
   "Q, cm, mm, in, pt, pc y px son unidades absolutas; em, rem, %, vw, vh, ch y ex son relativas.",
   "readonly envía el valor del campo; disabled no lo envía.",
   "PUT y DELETE son idempotentes; POST no lo es.",
   "401 = falta autenticarse; 403 = autenticado pero sin permiso; 405 = método no permitido.",
   "Xamarin está retirado desde mayo de 2024: su sucesor es .NET MAUI."
  ],
  "flashcards": [
   {
    "f": "Motores de renderizado de los navegadores",
    "b": "Blink (Chrome, Edge, Opera), Gecko (Firefox) y WebKit (Safari)."
   },
   {
    "f": "Especificidad de #menu a y de input:required",
    "b": "(1,0,1) y (0,1,1)."
   },
   {
    "f": "Diferencia entre box-sizing content-box y border-box",
    "b": "En content-box el width solo incluye el contenido; en border-box incluye también el padding y el borde."
   },
   {
    "f": "Flexbox frente a Grid",
    "b": "Flexbox maqueta en una dimensión (fila o columna); Grid, en dos (filas y columnas)."
   },
   {
    "f": "Tipos primitivos de JavaScript",
    "b": "string, number, bigint, boolean, undefined, null y symbol."
   },
   {
    "f": "Valores falsy de JavaScript",
    "b": "false, 0, -0, 0n, \"\", null, undefined y NaN."
   },
   {
    "f": "Leer el texto del primer hijo de un elemento con id «titulo»",
    "b": "document.getElementById('titulo').firstChild.nodeValue (o textContent)."
   },
   {
    "f": "Requisitos de un XML bien formado",
    "b": "Raíz única, etiquetas cerradas y bien anidadas, distingue mayúsculas, atributos entre comillas y sin repetir."
   },
   {
    "f": "Cardinalidades de una DTD",
    "b": "? (0 o 1), * (0 o más) y + (1 o más)."
   },
   {
    "f": "Parsers XML",
    "b": "DOM (árbol en memoria), SAX (eventos push secuenciales) y StAX (streaming pull)."
   },
   {
    "f": "Componentes de una PWA",
    "b": "HTTPS, manifiesto web y service worker."
   },
   {
    "f": "Enlace de datos en Angular",
    "b": "{{ }} interpolación, [propiedad], (evento) y [(ngModel)] doble enlace."
   },
   {
    "f": "Superglobal de PHP para la sesión",
    "b": "$_SESSION, tras session_start()."
   },
   {
    "f": "Atributos de seguridad de las cookies",
    "b": "Secure, HttpOnly y SameSite (Strict o Lax)."
   },
   {
    "f": "Sucesor de Xamarin",
    "b": ".NET MAUI (Xamarin dejó de tener soporte en mayo de 2024)."
   }
  ]
 },
 {
  "b": "III",
  "t": 8,
  "tit": "Accesibilidad, diseño universal y usabilidad; confidencialidad y disponibilidad en puestos de usuario; seguridad en el desarrollo",
  "normas": [
   {
    "nombre": "RD 1112/2018, accesibilidad de sitios web y aplicaciones móviles del sector público",
    "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699"
   },
   {
    "nombre": "W3C · WCAG 2.2",
    "url": "https://www.w3.org/TR/WCAG22/"
   },
   {
    "nombre": "Portal de Accesibilidad (PAe) y Observatorio de Accesibilidad Web",
    "url": "https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Accesibilidad.html"
   },
   {
    "nombre": "OWASP Top 10",
    "url": "https://owasp.org/www-project-top-ten/"
   }
  ],
  "resumen": "Marco normativo de la accesibilidad digital (Directiva 2016/2102, RD 1112/2018, norma UNE-EN 301 549, Ley 11/2023), pautas WCAG (principios, niveles, criterios), diseño universal y técnicas de accesibilidad; usabilidad (ISO 9241, heurísticas de Nielsen, diseño centrado en el usuario y pruebas); protección de la confidencialidad y la disponibilidad en el puesto de usuario; y seguridad en el ciclo de desarrollo (principios, modelado de amenazas, OWASP Top 10, SAST, DAST, IAST, SCA y pruebas de penetración).",
  "clave": [
   "RD 1112/2018: sitios web y apps del sector público deben cumplir la UNE-EN 301 549 (equivalente a WCAG 2.1 nivel AA) y publicar una declaración de accesibilidad.",
   "WCAG: principios perceptible, operable, comprensible y robusto (POUR); niveles A, AA y AAA.",
   "Usabilidad (ISO 9241-11): grado en que un producto puede ser usado por usuarios específicos para lograr objetivos con eficacia, eficiencia y satisfacción en un contexto de uso.",
   "SAST: código fuente, caja blanca, sin ejecutar. DAST: aplicación en ejecución, caja negra. IAST: instrumentación en ejecución. SCA: dependencias de terceros.",
   "OWASP Top 10 (2021): el primer riesgo es la pérdida de control de acceso; la inyección es el tercero."
  ],
  "secciones": [
   {
    "h": "1. Marco normativo de la accesibilidad digital",
    "lista": [
     "Directiva (UE) 2016/2102, sobre la accesibilidad de los sitios web y aplicaciones para dispositivos móviles de los organismos del sector público, transpuesta por el Real Decreto 1112/2018, de 7 de septiembre.",
     "Ámbito del RD 1112/2018: todo el sector público (AGE, CCAA, entidades locales, sector público institucional, universidades) y otras entidades financiadas mayoritariamente con fondos públicos. Exclusiones y excepciones: documentos ofimáticos publicados antes del 20-9-2018 (salvo necesarios para procesos administrativos activos), contenidos multimedia pregrabados anteriores al 23-9-2020, multimedia en directo, mapas en línea (si se da alternativa), contenidos de terceros no financiados ni controlados por el organismo, archivos que no se actualizan y extranets o intranets anteriores al 23-9-2019 hasta su revisión sustancial.",
     "Requisitos: cumplir la norma armonizada UNE-EN 301 549 (requisitos de accesibilidad de productos y servicios TIC), que para la web incorpora los criterios de nivel A y AA de las WCAG 2.1. Carga desproporcionada: puede alegarse motivadamente.",
     "Declaración de accesibilidad: obligatoria, en formato accesible, con la situación de cumplimiento, el contenido no accesible y sus alternativas, la fecha y un mecanismo de comunicación (consultas, quejas y solicitudes de información accesible). Se revisa y actualiza periódicamente (al menos una vez al año).",
     "Comunicaciones y quejas de los usuarios: respuesta en el plazo de 20 días hábiles; si no es satisfactoria, procedimiento de reclamación.",
     "Seguimiento: cada Administración designa una Unidad responsable de accesibilidad; el Observatorio de Accesibilidad Web (SGAD) realiza revisiones periódicas, y España informa a la Comisión Europea.",
     "Otras normas: Ley General de derechos de las personas con discapacidad (RDL 1/2013) y Ley 11/2023 (transposición del Acta Europea de Accesibilidad, Directiva 2019/882, para productos y servicios del sector privado: aplicable desde el 28-6-2025)."
    ]
   },
   {
    "h": "2. Pautas WCAG",
    "p": "Las Pautas de Accesibilidad para el Contenido Web (WCAG) son la recomendación de la Iniciativa de Accesibilidad Web (WAI) del W3C. Versiones: WCAG 1.0 (1999), 2.0 (2008, norma ISO/IEC 40500), 2.1 (2018, añade criterios para móviles y discapacidad cognitiva y baja visión) y 2.2 (2023, añade 9 criterios, como el tamaño mínimo de los objetivos táctiles y el foco no oculto). WCAG 3.0 está en desarrollo.",
    "tabla": {
     "cols": [
      "Principio",
      "Significado",
      "Ejemplos de criterios"
     ],
     "rows": [
      [
       "Perceptible",
       "La información y la interfaz deben presentarse de forma que los usuarios puedan percibirlas",
       "Texto alternativo en imágenes (1.1.1), subtítulos y audiodescripción, contenido adaptable, contraste mínimo 4,5:1 para texto normal y 3:1 para texto grande (1.4.3, nivel AA), redimensionado al 200 %, ajuste del contenido sin desplazamiento horizontal"
      ],
      [
       "Operable",
       "Los componentes y la navegación deben poder utilizarse",
       "Todo accesible por teclado (2.1.1), sin trampas de teclado, tiempo suficiente, no provocar convulsiones (no más de 3 destellos por segundo), saltar bloques, títulos de página, orden del foco, propósito de los enlaces, foco visible"
      ],
      [
       "Comprensible",
       "La información y el manejo deben ser comprensibles",
       "Idioma de la página (lang), comportamiento predecible, identificación de errores, etiquetas e instrucciones, sugerencias ante errores"
      ],
      [
       "Robusto",
       "El contenido debe poder interpretarse por diversos agentes de usuario, incluidas las tecnologías de apoyo",
       "Nombre, función y valor de los componentes (ARIA), mensajes de estado"
      ]
     ]
    },
    "lista": [
     "Niveles de conformidad: A (mínimo), AA (el exigido por la normativa) y AAA (máximo). Cada pauta tiene criterios de conformidad verificables.",
     "WAI-ARIA: atributos para dotar de semántica accesible a componentes dinámicos (role, aria-label, aria-expanded, aria-live). Primera regla de ARIA: usar HTML nativo siempre que sea posible.",
     "Tecnologías de apoyo: lectores de pantalla (JAWS, NVDA, VoiceOver, TalkBack), magnificadores, líneas braille, control por voz y conmutadores.",
     "Evaluación: herramientas automáticas (WAVE, axe, Lighthouse, TAW, Access Monitor del Observatorio) que solo detectan una parte de los problemas, más revisión manual y pruebas con usuarios."
    ]
   },
   {
    "h": "3. Diseño universal",
    "lista": [
     "Diseño universal o diseño para todas las personas: diseñar entornos, productos y servicios para que puedan utilizarlos todas las personas, en la mayor extensión posible, sin necesidad de adaptación ni diseño especializado (RDL 1/2013). No excluye los productos de apoyo cuando se necesiten.",
     "Los 7 principios del diseño universal (Center for Universal Design, 1997): uso equitativo; flexibilidad en el uso; uso simple e intuitivo; información perceptible; tolerancia al error; mínimo esfuerzo físico; y tamaño y espacio adecuados para el acercamiento y el uso.",
     "Accesibilidad universal: condición que deben cumplir entornos, productos y servicios para ser comprensibles, utilizables y practicables por todas las personas de forma segura, cómoda, autónoma y natural.",
     "Lectura fácil y lenguaje claro: técnicas para que los contenidos sean comprensibles por personas con dificultades de comprensión lectora (norma UNE 153101 EX de lectura fácil)."
    ]
   },
   {
    "h": "4. Usabilidad",
    "lista": [
     "Definición (ISO 9241-11): grado en que un producto puede ser usado por usuarios específicos para conseguir objetivos específicos con eficacia, eficiencia y satisfacción en un contexto de uso especificado. Jakob Nielsen la descompone en facilidad de aprendizaje, eficiencia, facilidad de recuerdo, pocos errores y satisfacción.",
     "Diseño centrado en las personas (ISO 9241-210): proceso iterativo que entiende el contexto de uso, especifica requisitos de usuario, produce soluciones de diseño y las evalúa con usuarios.",
     "Métodos de evaluación: evaluación heurística por expertos, recorrido cognitivo, pruebas con usuarios (con 5 usuarios se detectan la mayoría de problemas según Nielsen), test A/B, ordenación de tarjetas (card sorting) para la arquitectura de la información, seguimiento ocular (eye tracking), cuestionarios como SUS (System Usability Scale) y analítica web.",
     "Arquitectura de la información, diseño de interacción, prototipado (baja y alta fidelidad, wireframes), guías de estilo y sistemas de diseño (en la AGE, la guía de comunicación digital y las plantillas del PAe)."
    ],
    "tabla": {
     "cols": [
      "Las 10 heurísticas de Nielsen",
      ""
     ],
     "rows": [
      [
       "1. Visibilidad del estado del sistema",
       "6. Reconocer mejor que recordar"
      ],
      [
       "2. Coincidencia entre el sistema y el mundo real",
       "7. Flexibilidad y eficiencia de uso"
      ],
      [
       "3. Control y libertad del usuario",
       "8. Diseño estético y minimalista"
      ],
      [
       "4. Consistencia y estándares",
       "9. Ayudar a reconocer, diagnosticar y recuperarse de errores"
      ],
      [
       "5. Prevención de errores",
       "10. Ayuda y documentación"
      ]
     ]
    }
   },
   {
    "h": "5. Confidencialidad y disponibilidad en el puesto de usuario",
    "tabla": {
     "cols": [
      "Objetivo",
      "Medidas"
     ],
     "rows": [
      [
       "Confidencialidad",
       "Autenticación robusta (doble factor, Windows Hello, tarjeta), bloqueo automático de sesión por inactividad, política de puesto despejado y pantalla limpia, cifrado de disco (BitLocker, FileVault, LUKS) y de soportes extraíbles, control de dispositivos USB, prevención de fuga de datos (DLP), mínimo privilegio (usuarios sin derechos de administrador), clasificación y etiquetado de la información, borrado seguro y destrucción de soportes, filtros de privacidad y formación y concienciación"
      ],
      [
       "Integridad",
       "Antimalware y EDR, actualizaciones y parches, listas blancas de aplicaciones, configuraciones de seguridad bastionadas (guías CCN-STIC), control de cambios"
      ],
      [
       "Disponibilidad",
       "Copias de seguridad (carpetas redirigidas, sincronización con almacenamiento corporativo), redundancia, SAI, mantenimiento preventivo, inventario, imágenes de despliegue para restaurar rápidamente, soporte y gestión remota"
      ]
     ]
    },
    "lista": [
     "Medidas del ENS para el puesto de trabajo (grupo mp.eq): puesto de trabajo despejado, bloqueo del puesto de trabajo, protección de dispositivos portátiles y medios alternativos; y para soportes (mp.si): marcado, cifrado, custodia, transporte y borrado y destrucción.",
     "Teletrabajo: acceso por VPN o escritorio virtual, equipos corporativos gestionados (MDM/UEM), redes domésticas seguras y separación de usos personales y profesionales (tema IV.9)."
    ]
   },
   {
    "h": "6. Seguridad en el desarrollo de sistemas",
    "lista": [
     "Ciclo de vida de desarrollo seguro (S-SDLC): integrar la seguridad en todas las fases: requisitos de seguridad (y privacidad desde el diseño), diseño con modelado de amenazas, codificación segura, pruebas de seguridad, despliegue seguro y mantenimiento con gestión de vulnerabilidades. Marcos: Microsoft SDL, OWASP SAMM, NIST SSDF (SP 800-218) y la serie de guías del CCN. DevSecOps: seguridad automatizada en la integración continua.",
     "Principios de diseño seguro: mínimo privilegio, defensa en profundidad, fallo seguro (fail secure), seguridad por defecto, minimizar la superficie de ataque, separación de funciones, mediación completa, economía del mecanismo, no confiar en la seguridad por oscuridad y validar siempre las entradas.",
     "Modelado de amenazas STRIDE: suplantación (Spoofing), manipulación (Tampering), repudio (Repudiation), revelación de información (Information disclosure), denegación de servicio (Denial of service) y elevación de privilegios (Elevation of privilege).",
     "Codificación segura: consultas parametrizadas, validación de entradas por lista blanca, codificación de salida según el contexto, gestión segura de sesiones, almacenamiento de contraseñas con funciones de derivación lentas y sal (bcrypt, scrypt, Argon2, PBKDF2), criptografía estándar, gestión de secretos fuera del código, gestión de errores sin revelar información y registro de eventos de seguridad.",
     "Referencias: OWASP ASVS (estándar de verificación de seguridad de aplicaciones), CWE (catálogo de debilidades; CWE Top 25), CVE (vulnerabilidades concretas) y CVSS (puntuación de gravedad)."
    ]
   },
   {
    "h": "7. OWASP Top 10 y análisis de seguridad",
    "tabla": {
     "cols": [
      "OWASP Top 10 (2021)",
      "Mitigación principal"
     ],
     "rows": [
      [
       "A01 Pérdida de control de acceso",
       "Denegar por defecto, controles en el servidor, comprobar la propiedad de los recursos"
      ],
      [
       "A02 Fallos criptográficos",
       "TLS, cifrado de datos sensibles en reposo, algoritmos robustos"
      ],
      [
       "A03 Inyección (SQL, comandos, LDAP; incluye XSS)",
       "Consultas parametrizadas, validación y codificación de salida"
      ],
      [
       "A04 Diseño inseguro",
       "Modelado de amenazas y patrones de diseño seguro"
      ],
      [
       "A05 Configuración de seguridad incorrecta",
       "Bastionado, eliminar valores por defecto y funciones innecesarias"
      ],
      [
       "A06 Componentes vulnerables y desactualizados",
       "Inventario de dependencias (SBOM), SCA y actualización"
      ],
      [
       "A07 Fallos de identificación y autenticación",
       "Doble factor, protección contra fuerza bruta, gestión segura de sesiones"
      ],
      [
       "A08 Fallos de integridad del software y de los datos",
       "Firmas, cadenas de suministro y CI/CD seguras, deserialización segura"
      ],
      [
       "A09 Fallos en el registro y la monitorización",
       "Registrar eventos de seguridad y alertar"
      ],
      [
       "A10 Falsificación de peticiones del lado del servidor (SSRF)",
       "Listas blancas de destinos y segmentación"
      ]
     ]
    },
    "lista": [
     "Otros ataques frecuentes: XSS (Cross-Site Scripting: inyección de scripts en el navegador de la víctima; reflejado, almacenado y basado en DOM), CSRF (falsificación de petición en sitios cruzados: tokens antifalsificación y SameSite) y clickjacking (cabecera X-Frame-Options o frame-ancestors).",
     "SAST (Static Application Security Testing): analiza el código fuente o binario SIN ejecutarlo (caja blanca), en fases tempranas (SonarQube, Fortify, Checkmarx, Semgrep).",
     "DAST (Dynamic Application Security Testing): ataca la aplicación EN EJECUCIÓN desde fuera (caja negra) (OWASP ZAP, Burp Suite).",
     "IAST: agentes dentro de la aplicación en ejecución que combinan ambos enfoques. RASP: protección en tiempo de ejecución. SCA (Software Composition Analysis): detecta vulnerabilidades y licencias en las dependencias de terceros (OWASP Dependency-Check, Dependabot).",
     "Pruebas de penetración (pentesting), fuzzing (entradas aleatorias o malformadas) y revisión manual de código complementan los análisis automáticos."
    ]
   }
  ],
  "trampas": [
   "El RD 1112/2018 exige el nivel AA (no AAA).",
   "La norma técnica de referencia es la UNE-EN 301 549.",
   "Contraste mínimo AA: 4,5:1 para texto normal y 3:1 para texto grande.",
   "Las quejas sobre accesibilidad se responden en 20 días hábiles.",
   "WCAG = pautas del W3C (WAI); sus principios son POUR.",
   "Usabilidad (ISO 9241-11): eficacia, eficiencia y satisfacción en un contexto de uso.",
   "SAST no ejecuta la aplicación; DAST sí.",
   "SCA analiza dependencias de terceros, no el código propio.",
   "En OWASP 2021, XSS se agrupa dentro de A03 Inyección.",
   "Las contraseñas se almacenan con funciones de derivación lentas y sal (bcrypt, Argon2), nunca con MD5 o SHA-1 a secas."
  ]
 },
 {
  "b": "III",
  "t": 9,
  "tit": "Repositorios y control de versiones, generación de código y documentación, metodologías de desarrollo, pruebas, integración continua y plataformas colaborativas",
  "normas": [
   {
    "nombre": "Métrica v3 (PAe)",
    "url": "https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Metrica_v3.html"
   },
   {
    "nombre": "Guía de Scrum (2020)",
    "url": "https://scrumguides.org/"
   },
   {
    "nombre": "Manifiesto Ágil",
    "url": "https://agilemanifesto.org/iso/es/manifesto.html"
   },
   {
    "nombre": "Documentación de Git",
    "url": "https://git-scm.com/book/es/v2"
   }
  ],
  "resumen": "Sistemas de control de versiones (centralizados y distribuidos), Git (estados, comandos, ramas, flujos de trabajo) y repositorios de artefactos; generación de código y documentación; metodologías clásicas (cascada, espiral, Proceso Unificado, Métrica v3) y ágiles (Manifiesto, Scrum, Kanban, XP); tipos y niveles de pruebas; integración, entrega y despliegue continuos; y plataformas colaborativas.",
  "clave": [
   "Git es distribuido: cada clon contiene el historial completo. Estados: modificado → preparado (staged, git add) → confirmado (committed, git commit).",
   "Métrica v3: procesos PSI, EVS, ASI, DSI, CSI, IAS y MSI; interfaces de Gestión de Proyectos, Seguridad, Aseguramiento de la Calidad y Gestión de la Configuración.",
   "Scrum: Product Owner, Scrum Master y Developers; Sprint de 1 mes como máximo; Daily de 15 minutos; artefactos: Product Backlog, Sprint Backlog e Incremento.",
   "Pruebas: unitarias → integración → sistema → implantación → aceptación; regresión tras cada cambio.",
   "CI: integrar y probar automáticamente en cada cambio (Jenkins, GitLab CI, GitHub Actions en .github/workflows)."
  ],
  "secciones": [
   {
    "h": "1. Control de versiones",
    "lista": [
     "Un sistema de control de versiones (VCS) registra los cambios de los ficheros a lo largo del tiempo, permite volver a versiones anteriores, trabajar en paralelo en ramas y saber quién cambió qué y cuándo. Es parte de la gestión de la configuración del software.",
     "Centralizados (CVCS): un único servidor con el repositorio (CVS, Subversion/SVN). Distribuidos (DVCS): cada desarrollador tiene una copia completa del repositorio con todo el historial (Git, Mercurial). Git fue creado por Linus Torvalds en 2005 para el desarrollo del núcleo Linux.",
     "Conceptos: repositorio, rama (branch), confirmación (commit) con identificador hash, etiqueta (tag) para versiones, fusión (merge), conflicto, cabecera (HEAD), versión base (trunk/main).",
     "Versionado semántico (SemVer): MAYOR.MENOR.PARCHE (2.4.1): cambios incompatibles, nuevas funcionalidades compatibles y correcciones."
    ]
   },
   {
    "h": "2. Git en la práctica",
    "tabla": {
     "cols": [
      "Comando",
      "Función"
     ],
     "rows": [
      [
       "git init / git clone URL",
       "Crear un repositorio / copiar uno remoto (con todo su historial)"
      ],
      [
       "git status",
       "Estado de los ficheros (modificados, preparados, sin seguimiento)"
      ],
      [
       "git add fichero",
       "Pasar cambios al área de preparación (staging area o índice): estado «staged»"
      ],
      [
       "git commit -m \"mensaje\"",
       "Guardar en el repositorio LOCAL una instantánea de los cambios preparados"
      ],
      [
       "git log / git diff / git blame",
       "Historial de confirmaciones / diferencias / autor de cada línea"
      ],
      [
       "git branch / git switch (checkout)",
       "Crear y listar ramas / cambiar de rama"
      ],
      [
       "git merge rama / git rebase",
       "Fusionar ramas / reaplicar confirmaciones sobre otra base (historial lineal)"
      ],
      [
       "git fetch / git pull / git push",
       "Traer cambios del remoto sin fusionar / traer y fusionar / enviar confirmaciones locales al remoto"
      ],
      [
       "git stash",
       "Guardar temporalmente cambios sin confirmar"
      ],
      [
       "git revert / git reset",
       "Crear una confirmación que deshace otra (seguro en ramas compartidas) / mover la rama a otra confirmación (reescribe historial)"
      ],
      [
       "git tag v1.0",
       "Marcar una versión"
      ],
      [
       "git cherry-pick hash",
       "Aplicar una confirmación concreta en la rama actual"
      ]
     ]
    },
    "lista": [
     "Tres áreas: directorio de trabajo, área de preparación (índice) y repositorio (.git). Estados de un fichero: sin seguimiento (untracked), modificado, preparado (staged) y confirmado (committed).",
     "El fichero .gitignore indica qué no se versiona (binarios, dependencias, secretos). Tras clonar un proyecto hay que restaurar las dependencias (npm install, mvn install, dotnet restore).",
     "Flujos de trabajo: GitFlow (ramas main, develop, feature, release y hotfix), GitHub Flow (main siempre desplegable y ramas de funcionalidad con pull request) y desarrollo basado en tronco (trunk-based) con integraciones frecuentes.",
     "Solicitud de incorporación (pull request en GitHub, merge request en GitLab): propuesta de fusión con revisión de código y verificación automática.",
     "Para localizar el commit que introdujo un error: git bisect (búsqueda binaria en el historial)."
    ]
   },
   {
    "h": "3. Repositorios de artefactos, generación de código y documentación",
    "lista": [
     "Repositorios de artefactos y paquetes: Maven Central, npm, NuGet, PyPI y repositorios corporativos (Nexus, Artifactory, GitLab Package Registry); registros de imágenes de contenedores (Docker Hub, Harbor). Garantizan versiones reproducibles.",
     "Generación de código: herramientas CASE (ingeniería del software asistida por ordenador), generadores a partir de modelos (MDA/MDE desde UML), andamiaje de frameworks (Angular CLI, Spring Initializr, dotnet new), generación de clientes a partir de contratos (WSDL, OpenAPI) y asistentes de IA.",
     "Documentación del código: comentarios estructurados que generan documentación automática: Javadoc (Java, etiquetas @param, @return), Doxygen (C/C++ y otros), Sphinx (Python), documentación XML en C#, JSDoc. Documentación de API con OpenAPI/Swagger.",
     "Documentación del proyecto: README (incorporación de nuevos desarrolladores), CONTRIBUTING, CHANGELOG, licencias, wikis, manuales de usuario y de explotación, y diagramas (UML, C4). Docs as code: la documentación se versiona con el código (Markdown, AsciiDoc).",
     "Formateadores y analizadores estáticos: Prettier, Black, ESLint, Checkstyle; calidad y deuda técnica: SonarQube."
    ]
   },
   {
    "h": "4. Metodologías clásicas y Métrica v3",
    "tabla": {
     "cols": [
      "Modelo",
      "Características"
     ],
     "rows": [
      [
       "Cascada (Royce, 1970)",
       "Fases secuenciales: requisitos, análisis, diseño, codificación, pruebas y mantenimiento. Simple y documentado, pero rígido y con entregas tardías"
      ],
      [
       "Modelo en V",
       "Cascada que asocia cada fase de desarrollo con su nivel de pruebas"
      ],
      [
       "Incremental e iterativo",
       "Se entrega el sistema en incrementos funcionales sucesivos"
      ],
      [
       "Espiral (Boehm, 1986)",
       "Iteraciones guiadas por el análisis de RIESGOS: planificación, análisis de riesgos, ingeniería y evaluación"
      ],
      [
       "Prototipado",
       "Se construyen prototipos para validar requisitos con el usuario"
      ],
      [
       "Proceso Unificado (RUP)",
       "Dirigido por casos de uso, centrado en la arquitectura, iterativo e incremental. Fases: inicio, elaboración, construcción y transición; usa UML"
      ]
     ]
    },
    "lista": [
     "Métrica v3: metodología de planificación, desarrollo y mantenimiento de sistemas de información promovida por el Consejo Superior de Administración Electrónica (versión 3, 2001). Basada en ISO/IEC 12207 y aplicable a desarrollos estructurados y orientados a objetos.",
     "Procesos principales: Planificación de Sistemas de Información (PSI); Desarrollo de Sistemas de Información, que comprende Estudio de Viabilidad (EVS), Análisis (ASI), Diseño (DSI), Construcción (CSI) e Implantación y Aceptación (IAS); y Mantenimiento de Sistemas de Información (MSI).",
     "Interfaces: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).",
     "Participantes por perfiles: directivo, jefe de proyecto, consultor, analista y programador. Cada tarea define sus participantes, productos de entrada y salida y las técnicas y prácticas aplicables.",
     "Técnicas de Métrica v3: diagramas de flujo de datos (DFD: procesos, flujos, almacenes de datos y entidades externas, con niveles de descomposición y balanceo), modelo E/R extendido, normalización, casos de uso, diagramas de clases, de interacción, de transición de estados, matrices, análisis coste-beneficio, factores críticos de éxito; prácticas como sesiones JAD (diseño conjunto), JRP y pruebas.",
     "Optimización del modelo físico de datos en DSI: desnormalización controlada para reducir o simplificar el número de accesos."
    ]
   },
   {
    "h": "5. Metodologías ágiles",
    "lista": [
     "Manifiesto Ágil (2001): valoramos más a los individuos y su interacción que los procesos y las herramientas; el software funcionando que la documentación exhaustiva; la colaboración con el cliente que la negociación contractual; y la respuesta ante el cambio que seguir un plan. Lo acompañan 12 principios.",
     "Scrum (Guía de Scrum 2020): marco empírico (transparencia, inspección y adaptación). Equipo Scrum: Product Owner (maximiza el valor y gestiona el Product Backlog), Scrum Master (facilita y elimina impedimentos; líder al servicio del equipo) y Developers. Eventos: Sprint (iteración de duración fija de 1 mes o menos), Sprint Planning (máximo 8 h para un sprint de un mes), Daily Scrum (15 minutos), Sprint Review (máximo 4 h) y Sprint Retrospective (máximo 3 h). Artefactos con sus compromisos: Product Backlog (objetivo del producto), Sprint Backlog (objetivo del sprint) e Incremento (definición de terminado).",
     "Kanban: flujo continuo visualizado en un tablero (por hacer, en curso, hecho), límites al trabajo en curso (WIP), gestión del flujo y mejora continua; métricas como el tiempo de ciclo y el lead time.",
     "XP (Programación Extrema, Kent Beck): programación en parejas, desarrollo guiado por pruebas (TDD), integración continua, refactorización, entregas pequeñas, diseño simple y propiedad colectiva del código.",
     "Otras: Lean, DSDM, Crystal, FDD; marcos escalados (SAFe, LeSS). Prácticas: historias de usuario (como… quiero… para…; criterios INVEST), estimación con puntos y planning poker, gráfico de trabajo pendiente (burndown), BDD (desarrollo guiado por el comportamiento) y DevOps."
    ]
   },
   {
    "h": "6. Pruebas del software",
    "tabla": {
     "cols": [
      "Nivel (Métrica v3)",
      "Objetivo"
     ],
     "rows": [
      [
       "Unitarias",
       "Verificar cada componente aislado (JUnit, NUnit, xUnit, pytest), con objetos simulados (mocks)"
      ],
      [
       "De integración",
       "Verificar el correcto ensamblaje y la interacción entre componentes o subsistemas (enfoques ascendente, descendente o big bang)"
      ],
      [
       "Del sistema",
       "Verificar el sistema completo frente a los requisitos: funcionales, de rendimiento, de seguridad, de volumen, de sobrecarga, de usabilidad, de operación…"
      ],
      [
       "De implantación",
       "Verificar el funcionamiento en el entorno de operación real"
      ],
      [
       "De aceptación",
       "Validación por el usuario de que el sistema cumple sus necesidades, para su aceptación"
      ],
      [
       "De regresión",
       "Comprobar que los cambios no han introducido errores en lo que ya funcionaba"
      ]
     ]
    },
    "lista": [
     "Técnicas: caja blanca o estructurales (cobertura de sentencias, decisiones, caminos; complejidad ciclomática de McCabe) y caja negra o funcionales (particiones de equivalencia, valores límite, tablas de decisión).",
     "Pruebas no funcionales: de rendimiento (tiempos de respuesta dentro de los intervalos establecidos), de carga y estrés (Apache JMeter, Gatling, k6), de seguridad (tema III.8) y de usabilidad y accesibilidad.",
     "Automatización: Selenium WebDriver (automatiza acciones en el navegador para pruebas funcionales de interfaz), Cypress y Playwright (extremo a extremo), Postman (API), Cucumber (BDD con Gherkin), Jasmine y Karma o Jest (JavaScript/Angular). Pirámide de pruebas: muchas unitarias, menos de integración y pocas de extremo a extremo.",
     "TDD: escribir primero la prueba que falla, después el código mínimo para pasarla y refactorizar (rojo-verde-refactorizar).",
     "Productos de prueba y calidad frente a otros: JUnit, NUnit, Selenium, JMeter, SoapUI y SonarQube son de pruebas o calidad; Git, Jenkins o Maven no son productos de pruebas en sí."
    ]
   },
   {
    "h": "7. Integración, entrega y despliegue continuos",
    "lista": [
     "Integración continua (CI): los desarrolladores integran su código en la rama principal con frecuencia (varias veces al día) y cada cambio dispara automáticamente la compilación, las pruebas y el análisis de calidad.",
     "Entrega continua (CD): el software está siempre listo para desplegarse en producción tras superar el pipeline; el paso a producción es manual. Despliegue continuo: el paso a producción también es automático.",
     "Pipeline típico: obtener código → compilar → pruebas unitarias → análisis estático y de seguridad (SAST, SCA) → empaquetado (artefacto o imagen) → despliegue en preproducción → pruebas de integración y aceptación → despliegue en producción.",
     "Herramientas: Jenkins (Jenkinsfile), GitLab CI/CD (.gitlab-ci.yml), GitHub Actions (workflows en ficheros YAML dentro de .github/workflows), Azure DevOps Pipelines, Tekton, Argo CD (GitOps). Los secretos se guardan en el almacén de secretos de la plataforma, nunca en el código.",
     "Estrategias de despliegue: azul-verde (blue-green), canario (canary), despliegue progresivo y conmutadores de funcionalidad (feature flags). Infraestructura como código (Terraform, Ansible).",
     "DevOps: cultura y prácticas que unen desarrollo y operaciones (automatización, medición, colaboración); DevSecOps incorpora la seguridad."
    ]
   },
   {
    "h": "8. Plataformas colaborativas",
    "lista": [
     "Forjas y plataformas de desarrollo: GitHub, GitLab, Bitbucket y Azure DevOps (repositorios, incidencias, revisiones de código, CI/CD, wikis). En la Administración: el Centro de Transferencia de Tecnología (CTT) y forjas corporativas.",
     "Gestión de proyectos e incidencias: Jira, Redmine, GitLab Issues, Trello; gestión de conocimiento: Confluence, wikis.",
     "Comunicación y trabajo en equipo: Microsoft Teams, Slack, Mattermost; ofimática colaborativa en la nube (Microsoft 365, Google Workspace; en la AGE, soluciones propias o en la nube SARA).",
     "Gestión de responsabilidades: matriz RACI (Responsable: quien hace el trabajo; Aprobador o Accountable: quien rinde cuentas y aprueba, solo uno por tarea; Consultado; Informado).",
     "Monitorización y observabilidad de aplicaciones en producción (APM): Datadog, New Relic, Dynatrace, Prometheus y Grafana, ELK/OpenSearch."
    ]
   }
  ],
  "trampas": [
   "«Staged» es el estado de los cambios preparados con git add, aún no confirmados.",
   "git commit guarda en el repositorio LOCAL; git push lo envía al remoto.",
   "git fetch no fusiona; git pull = fetch + merge.",
   "Git es distribuido; Subversion es centralizado.",
   "Métrica v3: el estudio de viabilidad es EVS; la construcción, CSI; la implantación y aceptación, IAS.",
   "Las pruebas que verifican el ensamblaje entre componentes son las de INTEGRACIÓN.",
   "Scrum: el Sprint dura como máximo un mes; la Daily, 15 minutos; el Scrum Master no es jefe del equipo.",
   "En RACI la «A» es Accountable (aprobador), no «asistente».",
   "Entrega continua: paso manual a producción; despliegue continuo: automático.",
   "JMeter es de pruebas de carga; Selenium automatiza el navegador."
  ]
 }
];
