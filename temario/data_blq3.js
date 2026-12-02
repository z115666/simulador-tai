window.TAI_TEMARIO = window.TAI_TEMARIO || {};
window.TAI_TEMARIO.III = [
  {
    b: 'III', t: 1,
    tit: 'Modelado de datos y normalización',
    peso_inap: 'Alto (preguntas fijas de E/R, claves y formas normales)',
    normas: [{ nombre: 'Modelo relacional (E. F. Codd) y Modelo E/R (P. Chen)', url: 'https://es.wikipedia.org/wiki/Normalizaci%C3%B3n_de_bases_de_datos' }],
    resumen: 'Diseño conceptual (Entidad-Relación), paso al modelo relacional, reglas de integridad y normalización paso a paso (1FN, 2FN, 3FN, BCNF).',
    secciones: [
      {
        h: '1. Modelo E/R y transformación al modelo relacional',
        p: 'El diseño pasa por tres niveles: conceptual (E/R), lógico (relacional) y físico (tablas e índices en el SGBD).',
        lista: [
          'Cardinalidad 1:N → la clave primaria del lado 1 se propaga como clave ajena (FK) al lado N.',
          'Cardinalidad N:M → SIEMPRE genera una NUEVA tabla intermedia cuya clave primaria combina las claves primarias de ambas entidades (más los atributos propios de la relación).',
          'Integridad de entidad: ningún atributo de la clave primaria puede ser NULL.',
          'Integridad referencial: todo valor de clave ajena debe existir como clave primaria en la tabla referenciada o ser NULL.'
        ]
      },
      {
        h: '2. Formas normales (imprescindible para examen)',
        p: 'La normalización elimina redundancias y anomalías de inserción, actualización y borrado.',
        tabla: {
          cols: ['Forma normal', 'Requisito exacto', 'Qué elimina'],
          rows: [
            ['1FN', 'Todos los atributos son atómicos (indivisibles)', 'Grupos repetitivos y atributos multivaluados'],
            ['2FN', 'Está en 1FN y todo atributo no clave depende de TODA la clave primaria', 'Dependencias funcionales PARCIALES (solo aplica con claves compuestas)'],
            ['3FN', 'Está en 2FN y ningún atributo no clave depende de otro atributo no clave', 'Dependencias TRANSITIVAS'],
            ['BCNF (Boyce-Codd)', 'Todo determinante funcional es una clave candidata', 'Anomalías entre claves candidatas solapadas']
          ]
        }
      }
    ],
    trampas: [
      '2FN elimina dependencias PARCIALES; 3FN elimina dependencias TRANSITIVAS. No las cruces.',
      'Una relación N:M siempre crea una tabla intermedia.'
    ]
  },
  {
    b: 'III', t: 2,
    tit: 'Lenguajes de programación',
    peso_inap: 'Alto (14 preguntas en 2019–2025)',
    normas: [{ nombre: 'Paradigmas y teoría de lenguajes de programación', url: 'https://es.wikipedia.org/wiki/Lenguaje_de_programaci%C3%B3n' }],
    resumen: 'Clasificación de lenguajes (compilados, interpretados, bytecode), tipado, paso de parámetros, recursividad y paradigmas.',
    secciones: [
      {
        h: '1. Traducción, tipado y parámetros',
        p: 'Conceptos básicos que aparecen tanto en la 1.ª parte como en los supuestos de Desarrollo.',
        tabla: {
          cols: ['Concepto', 'Opciones', 'Ejemplos / Notas'],
          rows: [
            ['Ejecución', 'Compilado (código máquina) · Interpretado (línea a línea) · Intermedio (bytecode + VM/JIT)', 'Compilado: C/C++/Go/Rust · Interpretado: Bash/Python · Bytecode: Java (JVM), C# (CLR)'],
            ['Tipado', 'Estático (compilación) vs. Dinámico (ejecución); Fuerte vs. Débil', 'Java/C#/TypeScript: estático y fuerte · Python: dinámico y fuerte · JS: dinámico y débil'],
            ['Paso de parámetros', 'Por valor (copia; no altera original) vs. Por referencia (dirección; puede modificar el original)', 'En Java los primitivos y referencias de objeto se pasan por valor'],
            ['Recursividad', 'Función que se llama a sí misma', 'Requiere obligatoriamente un CASO BASE para evitar desbordamiento de pila (StackOverflow)']
          ]
        }
      }
    ],
    trampas: [
      'HTML y CSS NO son lenguajes de programación (son lenguajes de marcado y de hojas de estilo).',
      'Toda función recursiva necesita un caso base de parada.'
    ]
  },
  {
    b: 'III', t: 3,
    tit: 'SQL, procedimientos almacenados y disparadores',
    peso_inap: 'Muy alto (22 preguntas en 2019–2025: el tema rey del Bloque III)',
    normas: [{ nombre: 'Estándar ISO/IEC 9075 (SQL)', url: 'https://www.iso.org/' }],
    resumen: 'Sublenguajes SQL (DDL, DML, DCL, TCL), consultas avanzadas (JOIN, GROUP BY, HAVING), transacciones ACID, procedimientos y triggers.',
    secciones: [
      {
        h: '1. Sublenguajes SQL y orden de evaluación',
        p: 'Memorizar qué sentencia pertenece a cada sublenguaje y la diferencia entre WHERE y HAVING da puntos seguros.',
        tabla: {
          cols: ['Sublenguaje', 'Sentencias clave', 'Función'],
          rows: [
            ['DDL (Definición)', 'CREATE, ALTER, DROP, TRUNCATE', 'Define y modifica la estructura de tablas, vistas e índices'],
            ['DML (Manipulación)', 'SELECT, INSERT, UPDATE, DELETE, MERGE', 'Consulta y modifica los datos de las tablas'],
            ['DCL (Control)', 'GRANT, REVOKE', 'Concede y revoca permisos y roles'],
            ['TCL (Transacciones)', 'COMMIT, ROLLBACK, SAVEPOINT', 'Confirma o deshace transacciones']
          ]
        }
      },
      {
        h: '2. JOINs, agregación, ACID y disparadores',
        p: 'Orden lógico de ejecución de una consulta: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
        lista: [
          'WHERE filtra FILAS individuales antes de agrupar; HAVING filtra GRUPOS después de GROUP BY (admite COUNT, SUM, AVG).',
          'INNER JOIN: solo filas coincidentes. LEFT JOIN: todas las de la izquierda + coincidentes de la derecha (NULL si no hay). FULL OUTER JOIN: todas de ambas. CROSS JOIN: producto cartesiano.',
          'UNION elimina duplicados; UNION ALL mantiene todos los registros (y es más rápido).',
          'Propiedades ACID: Atomicidad (todo o nada), Consistencia (estado válido), Aislamiento (transacciones concurrentes no interfieren), Durabilidad (cambios confirmados persisten tras fallos).',
          'Procedimiento almacenado (invocado explícitamente con CALL/EXEC) vs. Disparador/Trigger (se ejecuta AUTOMÁTICAMENTE ante un evento INSERT, UPDATE o DELETE, BEFORE o AFTER).'
        ]
      },
      {
        h: '3. Ejemplos resueltos de SQL típicos de examen INAP',
        p: 'Patrones exactos que caen en la 1.ª parte y en supuestos de Desarrollo:',
        tabla: {
          cols: ['Consulta ejemplo', 'Qué hace / Regla clave'],
          rows: [
            ['SELECT dept, COUNT(*) FROM emp WHERE activo=1 GROUP BY dept HAVING COUNT(*) > 5 ORDER BY 2 DESC;', 'Filtra filas activas (WHERE), agrupa por dept, filtra grupos >5 (HAVING) y ordena descendente'],
            ['SELECT a.id FROM A a LEFT JOIN B b ON a.id=b.a_id WHERE b.a_id IS NULL;', 'Anti-join: devuelve filas de A que NO tienen coincidencia en B'],
            ['SELECT COALESCE(tel, \'Sin teléfono\') FROM clientes;', 'COALESCE devuelve el primer valor NO NULL de la lista (estándar ANSI SQL)'],
            ['Nivel aislamiento Serializable vs. Read Committed', 'Read Uncommitted permite lecturas sucias; Read Committed las evita; Repeatable Read evita lecturas no repetibles; Serializable evita también lecturas fantasma']
          ]
        }
      }
    ],
    trampas: [
      'TRUNCATE es DDL (vacía la tabla entera, no suele admitir WHERE ni disparar triggers de fila); DELETE es DML.',
      'GRANT y REVOKE son DCL, no DDL.',
      'Nunca uses funciones de agregación (SUM, COUNT) en un WHERE: van en HAVING.'
    ]
  },
  {
    b: 'III', t: 4,
    tit: 'POO, patrones de diseño y UML',
    peso_inap: 'Alto (11 preguntas en 2019–2025)',
    normas: [{ nombre: 'OMG UML 2.5.1 Specification', url: 'https://www.omg.org/spec/UML/' }],
    resumen: 'Principios de orientación a objetos, principios SOLID, patrones GoF (creacionales, estructurales y de comportamiento) y diagramas UML.',
    secciones: [
      {
        h: '1. Pilares POO y Patrones GoF más preguntados',
        p: 'Los 4 pilares son encapsulamiento, abstracción, herencia y polimorfismo. En diseño se busca BAJO acoplamiento y ALTA cohesión.',
        tabla: {
          cols: ['Categoría GoF', 'Patrones clave', 'Propósito resumido'],
          rows: [
            ['Creacionales', 'Singleton · Factory Method · Abstract Factory · Builder · Prototype', 'Singleton: una única instancia global. Factory: delega creación de objetos. Builder: construcción paso a paso'],
            ['Estructurales', 'Adapter · Facade · Decorator · Proxy · Composite', 'Adapter: traduce interfaces incompatibles. Facade: interfaz simplificada a subsistema. Decorator: añade funcionalidad dinámica'],
            ['Comportamiento', 'Observer · Strategy · Command · Iterator · Template Method', 'Observer: publicador-suscriptor (notifica cambios de estado). Strategy: intercambia algoritmos en tiempo de ejecución']
          ]
        }
      },
      {
        h: '2. Diagramas UML 2.5',
        p: 'UML divide sus diagramas en dos grandes familias que caen constantemente en el test:',
        lista: [
          'Diagramas Estructurales (estáticos): Clases, Objetos, Componentes, Despliegue (nodos físicos/servidores), Paquetes, Estructura compuesta.',
          'Diagramas de Comportamiento (dinámicos): Casos de Uso, Secuencia (mensajes ordenados en el tiempo), Actividad (flujos), Máquina de Estados, Comunicación.'
        ]
      }
    ],
    trampas: [
      'Secuencia, Casos de Uso y Actividad son de COMPORTAMIENTO; Clases, Componentes y Despliegue son ESTRUCTURALES.',
      'Composición (rombo relleno ◆) implica dependencia de ciclo de vida; Agregación (rombo hueco ◇) no.'
    ]
  },
  {
    b: 'III', t: 5,
    tit: 'Java EE / Jakarta EE y .NET',
    peso_inap: 'Medio (especificaciones Jakarta EE, JVM/CLR y empaquetado)',
    normas: [{ nombre: 'Jakarta EE (Eclipse Foundation) y .NET (Microsoft)', url: 'https://jakarta.ee/' }],
    resumen: 'Arquitectura y componentes de las dos grandes plataformas empresariales de la Administración del Estado.',
    secciones: [
      {
        h: '1. Comparativa Jakarta EE vs. .NET',
        p: 'Java EE fue donado por Oracle a la Eclipse Foundation pasando a llamarse Jakarta EE (paquetes jakarta.* en lugar de javax.*).',
        tabla: {
          cols: ['Capa / Concepto', 'Java / Jakarta EE', '.NET (C# / ASP.NET Core)'],
          rows: [
            ['Máquina virtual / Runtime', 'JVM (ejecuta bytecode .class)', 'CLR — Common Language Runtime (ejecuta CIL/MSIL)'],
            ['Web / REST', 'Servlets, JSP/JSF (Faces), JAX-RS (REST)', 'ASP.NET Core MVC, Razor Pages, Web API'],
            ['Persistencia ORM', 'JPA (Jakarta Persistence, ej. Hibernate)', 'Entity Framework Core (EF Core)'],
            ['Empaquetado', 'JAR (librería), WAR (app web), EAR (app empresarial)', 'DLL / EXE, paquetes NuGet'],
            ['Servidores', 'Tomcat (solo servlets/JSP), WildFly, Payara/GlassFish', 'Kestrel, IIS (Internet Information Services)']
          ]
        }
      }
    ],
    trampas: [
      'Apache Tomcat es un contenedor de servlets/JSP, NO un servidor Jakarta EE completo (como WildFly o GlassFish).',
      'WAR = Web Application Archive; CLR = Common Language Runtime.'
    ]
  },
  {
    b: 'III', t: 6,
    tit: 'Cliente/servidor, servicios web, versiones, metodologías y pruebas',
    peso_inap: 'Alto (14 preguntas en 2019–2025: REST, SOAP, Git y pruebas)',
    normas: [{ nombre: 'Métrica v3 (PAe) y estándares REST/SOAP/OpenAPI', url: 'https://administracionelectronica.gob.es/' }],
    resumen: 'Arquitecturas multicapa, servicios web REST y SOAP, control de versiones Git, tipos de pruebas del software y Métrica v3.',
    secciones: [
      {
        h: '1. REST vs. SOAP y arquitectura multicapa',
        p: 'Una arquitectura en 3 capas separa: Presentación (UI), Lógica de negocio (aplicación) y Datos (SGBD).',
        tabla: {
          cols: ['Aspecto', 'REST', 'SOAP'],
          rows: [
            ['Protocolo / Formato', 'Sobre HTTP/HTTPS; JSON (habitual) o XML', 'Protocolo independiente (HTTP/SMTP); SIEMPRE sobres XML'],
            ['Contrato', 'OpenAPI / Swagger', 'WSDL (Web Services Description Language)'],
            ['Métodos / Estado', 'GET (leer), POST (crear), PUT (reemplazar completo), PATCH (parcial), DELETE (borrar). Stateless', 'Operaciones definidas en WSDL; soporta WS-Security y transacciones distribuidas']
          ]
        }
      },
      {
        h: '2. Pruebas de software y Control de versiones (Git)',
        p: 'Las pruebas verifican calidad desde la unidad mínima hasta la aceptación del usuario.',
        lista: [
          'Niveles de prueba: Unitarias (función/clase aislada) → Integración (interacción entre módulos) → Sistema (completo) → Regresión (verificar que un cambio no rompe lo previo) → Aceptación (cliente).',
          'Caja blanca (estructural: conoce el código, cobertura de sentencias/ramas) vs. Caja negra (funcional: particiones de equivalencia, valores límite).',
          'Git (distribuido): git init, clone, status, add, commit, branch, checkout/switch, merge (fusionar rama), rebase, fetch (descargar sin fusionar), pull (fetch + merge), push.',
          'Métrica v3 (AGE): procesos PSI (Planificación), EVS (Estudio Viabilidad), ASI (Análisis), DSI (Diseño), CSI (Construcción), IAS (Implantación y Aceptación) y MSI (Mantenimiento).'
        ]
      }
    ],
    trampas: [
      'PUT reemplaza un recurso completo (y es idempotente); PATCH modifica parcialmente; POST crea (no idempotente).',
      'git fetch descarga cambios del remoto SIN mezclarlos; git pull hace fetch + merge.'
    ]
  },
  {
    b: 'III', t: 7,
    tit: 'Desarrollo web front-end y servidor',
    peso_inap: 'Alto (16 preguntas en 2019–2025: HTML5, CSS3, JS, DOM, XML/JSON)',
    normas: [{ nombre: 'Estándares W3C (HTML5, CSS3, DOM, XML)', url: 'https://www.w3.org/' }],
    resumen: 'Tecnologías web cliente (HTML5 semántico, CSS3, JavaScript, DOM, CORS) y formatos de intercambio (XML, XSD, XPath, XSLT, JSON).',
    secciones: [
      {
        h: '1. Front-end y seguridad del navegador',
        p: 'El navegador construye el DOM (Document Object Model) a partir del HTML y el CSSOM a partir del CSS.',
        lista: [
          'HTML5 semántico: <header>, <nav>, <main>, <article>, <section>, <aside>, <footer> (frente a contenedores genéricos <div> y <span>).',
          'CSS3: especificidad (inline > #id > .clase/:pseudo > elemento). Layout moderno: Flexbox (1D) y CSS Grid (2D).',
          'JavaScript: eventos, Fetch API, Promesas y async/await. Almacenamiento cliente: localStorage (persistente) vs. sessionStorage (muere al cerrar pestaña) vs. cookies (viajan en cabeceras HTTP).',
          'Same-Origin Policy (SOP): restringe peticiones entre distinto esquema, dominio o puerto. CORS (Cross-Origin Resource Sharing) la flexibiliza mediante cabeceras como Access-Control-Allow-Origin.',
          'XML: bien formado (sintaxis válida) vs. válido (cumple DTD o XML Schema XSD). XPath navega nodos XML; XSLT transforma XML en HTML/texto.'
        ]
      }
    ],
    trampas: [
      'CORS NO es un ataque (el ataque es CSRF o XSS): CORS es el mecanismo de cabeceras para autorizar peticiones entre orígenes distintos.',
      '<div> y <span> NO son etiquetas semánticas HTML5; <article> y <section> sí lo son.'
    ]
  },
  {
    b: 'III', t: 8,
    tit: 'Accesibilidad, usabilidad y seguridad en el desarrollo',
    peso_inap: 'Alto (11 preguntas en 2019–2025: RD 1112/2018, WCAG y OWASP)',
    normas: [
      { nombre: 'RD 1112/2018, accesibilidad sitios web sector público', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699' },
      { nombre: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' }
    ],
    resumen: 'Requisitos legales de accesibilidad web en las AAPP (UNE-EN 301549 / WCAG 2.1 AA), usabilidad y prevención de vulnerabilidades web (OWASP Top 10).',
    secciones: [
      {
        h: '1. Accesibilidad web en el sector público (RD 1112/2018)',
        p: 'Traspone la Directiva (UE) 2016/2102 y exige conformidad con la norma UNE-EN 301549 (equivalente a WCAG 2.1 nivel AA).',
        lista: [
          '4 principios WCAG (POUR): Perceptible, Operable, Comprensible y Robusto.',
          'Niveles de conformidad: A (mínimo), AA (exigido al sector público) y AAA (máximo).',
          'Obligaciones RD 1112/2018: Declaración de Accesibilidad actualizada (revisión periódica), mecanismo de comunicación/quejas y Unidad Responsable de Accesibilidad (URA).',
          'WAI-ARIA: atributos (role, aria-label, aria-live) para mejorar accesibilidad en componentes dinámicos.'
        ]
      },
      {
        h: '2. Seguridad en el desarrollo (OWASP Top 10)',
        p: 'Contramedidas exactas que pregunta el tribunal del TAI:',
        tabla: {
          cols: ['Vulnerabilidad', 'En qué consiste', 'Defensa principal'],
          rows: [
            ['SQL Injection (SQLi)', 'Inyectar código SQL malicioso en entradas de usuario', 'Consultas parametrizadas / sentencias preparadas (PreparedStatement)'],
            ['XSS (Cross-Site Scripting)', 'Inyectar JS malicioso que se ejecuta en el navegador de otros usuarios', 'Escapar siempre la salida según contexto (textContent) + cabecera CSP'],
            ['CSRF (Cross-Site Request Forgery)', 'Forzar al navegador autenticado de la víctima a enviar una petición no deseada', 'Tokens anti-CSRF + atributo SameSite en cookies'],
            ['Broken Access Control', 'Acceder a recursos de otros usuarios modificando IDs/URLs (IDOR)', 'Validar permisos SIEMPRE en el servidor (nunca confiar solo en el cliente)']
          ]
        }
      }
    ],
    trampas: [
      'El nivel WCAG obligatorio para las webs públicas en España (RD 1112/2018) es AA (NO A ni AAA).',
      'La mejor defensa contra SQL Injection son las consultas parametrizadas (no ocultar errores ni usar HTTPS).'
    ]
  },
  {
    b: 'III', t: 9,
    tit: 'Repositorios, documentación, metodologías ágiles, integración continua y colaboración',
    peso_inap: 'Medio (Scrum, Kanban, DevOps y CI/CD)',
    normas: [{ nombre: 'Guía de Scrum y Manifiesto Ágil', url: 'https://scrumguides.org/' }],
    resumen: 'Marco ágil (Scrum y Kanban), prácticas DevOps, pipelines de integración/entrega continua (CI/CD) y herramientas colaborativas.',
    secciones: [
      {
        h: '1. Scrum, Kanban y CI/CD',
        p: 'El Manifiesto Ágil prioriza individuos e interacciones, software funcionando, colaboración con el cliente y respuesta ante el cambio.',
        tabla: {
          cols: ['Marco / Práctica', 'Elementos obligatorios de examen'],
          rows: [
            ['Roles de Scrum (3)', 'Product Owner (maximiza valor, gestiona Product Backlog), Scrum Master (facilita el marco, elimina impedimentos) y Developers (construyen el incremento)'],
            ['Eventos de Scrum (5)', 'Sprint (caja de tiempo fija de 1 a 4 semanas), Sprint Planning, Daily Scrum (15 min), Sprint Review y Sprint Retrospective'],
            ['Artefactos de Scrum (3)', 'Product Backlog, Sprint Backlog e Incremento (con Definition of Done)'],
            ['Kanban', 'Tablero visual de flujo continuo, limitación explícita del trabajo en curso (WIP) y medición de Lead Time / Cycle Time'],
            ['CI / CD', 'Integración Continua (build + tests automáticos en cada commit), Entrega Continua (listo para producción) y Despliegue Continuo (automático a producción). Herramientas: Jenkins, GitHub Actions, GitLab CI, SonarQube']
          ]
        }
      }
    ],
    trampas: [
      'El Product Owner es el responsable del Product Backlog y de maximizar el valor (NO el Scrum Master).',
      'En Scrum un Sprint tiene duración fija (máximo 1 mes) y no se alarga si no da tiempo.'
    ]
  }
];
