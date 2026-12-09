/* Programa oficial TAI (C1) ingreso libre · Anexo V · Resolución de 24-11-2026 (BOE-A-2026-24839, BOE núm. 294 de 26-11-2026).
   Fuente única de verdad de la app: 34 temas (I: 9 · II: 6 · III: 9 · IV: 10).
   «enun» resume el contenido del epígrafe oficial; para el texto literal, consultar el BOE. */
window.TAI_PROGRAMA = {
  boe: 'BOE-A-2026-24839',
  boeUrl: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839',
  convocatoria: 'Resolución de 24 de noviembre de 2026 · Cuerpo de Técnicos Auxiliares de Informática (C1) · ingreso libre · 1.103 plazas (183 reserva discapacidad)',
  examen: {
    partes: [
      { n: 1, nombre: 'Primera parte · Cuestionario', preguntas: 80, reserva: 5, max: 50, min: 25, desc: 'Preguntas de respuesta alternativa sobre los bloques I a IV.' },
      { n: 2, nombre: 'Segunda parte · Supuesto práctico', preguntas: 20, reserva: 5, max: 50, min: 25, desc: 'Un supuesto a elegir entre dos (bloques II y III, o II y IV).' }
    ],
    minutos: 120,
    penalizacion: 1 / 3,
    notas: 'Ejercicio único con dos partes obligatorias y eliminatorias que se realizan en la misma sesión (120 min en total). Cada error resta 1/3 de un acierto; las respuestas en blanco no penalizan. Desempate: 2.ª parte, luego 1.ª parte.'
  },
  bloques: {
    I: { nombre: 'Organización del Estado y Administración electrónica', corto: 'Organización y AE' },
    II: { nombre: 'Tecnología básica', corto: 'Tecnología básica' },
    III: { nombre: 'Desarrollo de sistemas', corto: 'Desarrollo' },
    IV: { nombre: 'Sistemas y comunicaciones', corto: 'Sistemas y redes' }
  },
  /* Reparto orientativo del simulacro (media de los exámenes 2023-2025 reclasificados al programa actual). */
  reparto: { I: 20, II: 15, III: 22, IV: 23 },
  temas: [
    { b: 'I', t: 1, tit: 'La Constitución Española de 1978', enun: 'Estructura y contenido. Derechos y deberes fundamentales, su garantía y suspensión. La Corona.' },
    { b: 'I', t: 2, tit: 'Cortes Generales y Tribunal Constitucional', enun: 'Las Cortes Generales: composición y atribuciones del Congreso y del Senado. El Tribunal Constitucional. El Defensor del Pueblo.' },
    { b: 'I', t: 3, tit: 'El Gobierno y la Administración', enun: 'El Gobierno: composición, nombramiento y cese, funciones. Relaciones entre el Gobierno y las Cortes Generales. La Administración General del Estado.' },
    { b: 'I', t: 4, tit: 'TREBEP, transparencia y Agenda 2030', enun: 'El Estatuto Básico del Empleado Público. La Ley 19/2013 de transparencia, acceso a la información pública y buen gobierno. Gobierno abierto. La Agenda 2030 y los ODS.' },
    { b: 'I', t: 5, tit: 'Igualdad, violencia de género, LGTBI y discapacidad', enun: 'Políticas de igualdad de género y contra la violencia de género. Igualdad real y efectiva de las personas trans y derechos LGTBI. Discapacidad y dependencia.' },
    { b: 'I', t: 6, tit: 'Sociedad de la información, firma electrónica y DNIe', enun: 'La sociedad de la información. Identidad y firma electrónica: régimen jurídico (eIDAS, Ley 6/2020). El DNI electrónico. La Agenda Digital (España Digital).' },
    { b: 'I', t: 7, tit: 'Protección de datos, derechos digitales e IA', enun: 'Protección de datos personales y garantía de los derechos digitales (RGPD y LO 3/2018). El Reglamento europeo de inteligencia artificial.' },
    { b: 'I', t: 8, tit: 'Acceso electrónico, ENS e interoperabilidad', enun: 'Acceso electrónico de los ciudadanos a los servicios públicos y gestión electrónica de procedimientos. Esquema Nacional de Seguridad, Esquema Nacional de Interoperabilidad y guías CCN-STIC serie 800.' },
    { b: 'I', t: 9, tit: 'Sedes, identificación e infraestructuras comunes', enun: 'Sedes electrónicas, canales y puntos de acceso. Identificación y autenticación. Infraestructuras y servicios comunes de administración electrónica.' },
    { b: 'II', t: 1, tit: 'Informática básica y arquitectura de equipos', enun: 'Informática básica. Representación y comunicación de la información: elementos constitutivos de un sistema de información. Arquitectura de ordenadores. Componentes internos de los equipos microinformáticos.' },
    { b: 'II', t: 2, tit: 'Periféricos, impresión y almacenamiento', enun: 'Periféricos: conectividad y administración. Elementos de impresión. Elementos de almacenamiento. Elementos de visualización y digitalización. Videoconferencia.' },
    { b: 'II', t: 3, tit: 'Estructuras de datos, ficheros y algoritmos', enun: 'Tipos abstractos y estructuras de datos. Organizaciones de ficheros. Algoritmos. Formatos de información y ficheros.' },
    { b: 'II', t: 4, tit: 'Sistemas operativos', enun: 'Sistemas operativos: características y elementos constitutivos. Sistemas Windows. Sistemas Unix y Linux. Sistemas operativos para dispositivos móviles.' },
    { b: 'II', t: 5, tit: 'Sistemas de gestión de bases de datos', enun: 'Sistemas de gestión de bases de datos relacionales, orientados a objetos y NoSQL: características y componentes.' },
    { b: 'II', t: 6, tit: 'Inteligencia artificial e inteligencia de negocio', enun: 'Fundamentos de inteligencia artificial, tecnologías asociadas y áreas de aplicación; uso responsable y riesgos. Inteligencia de negocio: cuadros de mando, OLTP y OLAP.' },
    { b: 'III', t: 1, tit: 'Modelado de datos y normalización', enun: 'Modelización de datos: entidades, atributos y relaciones. Diseño lógico y físico de bases de datos. Modelo relacional y normalización.' },
    { b: 'III', t: 2, tit: 'Lenguajes de programación', enun: 'Lenguajes de programación: tipos de datos, operadores, estructuras de control, recursividad, subprogramas, vectores y registros. Estructura de un programa.' },
    { b: 'III', t: 3, tit: 'SQL, procedimientos, eventos y disparadores', enun: 'Lenguajes de interrogación de bases de datos. Estándar ANSI SQL. Procedimientos almacenados. Eventos y disparadores.' },
    { b: 'III', t: 4, tit: 'Orientación a objetos, patrones y UML', enun: 'Diseño y programación orientada a objetos: elementos, herencia, sobrecarga, ventajas e inconvenientes. Patrones de diseño. Lenguaje de modelado unificado (UML).' },
    { b: 'III', t: 5, tit: 'Java EE / Jakarta EE y .NET', enun: 'Arquitectura Java EE/Jakarta EE y plataforma .NET: componentes, persistencia, seguridad e interfaces.' },
    { b: 'III', t: 6, tit: 'Cliente/servidor, multicapa y servicios web', enun: 'Arquitectura cliente/servidor y multicapa: componentes y operación. Arquitecturas de servicios web y protocolos asociados.' },
    { b: 'III', t: 7, tit: 'Aplicaciones web front-end y servidor', enun: 'Aplicaciones web de front-end y de servidor, multiplataforma y multidispositivo. HTML, XML, navegadores y lenguajes de script.' },
    { b: 'III', t: 8, tit: 'Accesibilidad, usabilidad y seguridad en el desarrollo', enun: 'Accesibilidad, diseño universal y usabilidad. Confidencialidad y disponibilidad de la información en puestos de usuario. Conceptos de seguridad en el desarrollo de sistemas.' },
    { b: 'III', t: 9, tit: 'Repositorios, metodologías e integración continua', enun: 'Repositorios: estructura y control de versiones. Generación de código y documentación. Metodologías de desarrollo clásicas y ágiles. Pruebas. Integración continua. Plataformas colaborativas.' },
    { b: 'IV', t: 1, tit: 'Administración del sistema operativo', enun: 'Administración del sistema operativo y del software de base. Actualización, mantenimiento y reparación.' },
    { b: 'IV', t: 2, tit: 'Administración de BBDD, almacenamiento y virtualización', enun: 'Administración de bases de datos. Sistemas de almacenamiento y su virtualización. Políticas de copias de seguridad y recuperación. Virtualización de sistemas y de puestos.' },
    { b: 'IV', t: 3, tit: 'Correo, contenedores, microservicios y cloud', enun: 'Administración de servidores de correo electrónico y sus protocolos. Contenedores y microservicios. Cloud computing: IaaS, PaaS, SaaS y modelos de despliegue.' },
    { b: 'IV', t: 4, tit: 'Administración de redes de área local', enun: 'Administración de redes de área local. Gestión de usuarios y de dispositivos. Monitorización y control de tráfico.' },
    { b: 'IV', t: 5, tit: 'Seguridad de los sistemas de información', enun: 'Conceptos de seguridad de los sistemas de información. Seguridad física y lógica. Amenazas. Criptografía y firma digital. Infraestructura física de un CPD. Gestión de incidencias. Control remoto de puestos.' },
    { b: 'IV', t: 6, tit: 'Comunicaciones y redes móviles', enun: 'Comunicaciones: medios de transmisión, modos de comunicación, equipos terminales y de interconexión, redes de conmutación y de difusión, comunicaciones móviles e inalámbricas.' },
    { b: 'IV', t: 7, tit: 'Modelos TCP/IP y OSI', enun: 'El modelo TCP/IP y el modelo de referencia OSI de ISO. Protocolos TCP/IP.' },
    { b: 'IV', t: 8, tit: 'Internet, HTTP, HTTPS y SSL/TLS', enun: 'Internet: arquitectura, origen, evolución y servicios. Protocolos HTTP, HTTPS y SSL/TLS.' },
    { b: 'IV', t: 9, tit: 'Seguridad perimetral, acceso remoto y VPN', enun: 'Seguridad en redes. Seguridad perimetral. Acceso remoto seguro. Redes privadas virtuales (VPN). Seguridad en el puesto de usuario.' },
    { b: 'IV', t: 10, tit: 'Redes locales: tipología e interconexión', enun: 'Redes locales: tipología, técnicas de transmisión, métodos de acceso y dispositivos de interconexión.' }
  ]
};
