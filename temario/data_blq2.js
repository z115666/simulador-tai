window.TAI_TEMARIO = window.TAI_TEMARIO || {};
window.TAI_TEMARIO.II = [
  {
    b: 'II', t: 1,
    tit: 'Arquitectura de equipos, componentes y periféricos',
    peso_inap: 'Alto (12 preguntas en 2019–2025)',
    normas: [{ nombre: 'Estándares IEEE 754, Unicode/UTF-8, PCIe/NVMe, USB-IF', url: 'https://standards.ieee.org/' }],
    resumen: 'Fundamentos de arquitectura de computadores (Von Neumann vs. Harvard), jerarquía de memoria, buses, representación numérica y periféricos actuales.',
    secciones: [
      {
        h: '1. Arquitecturas y CPU',
        p: 'La CPU integra Unidad de Control (UC), Unidad Aritmético-Lógica (ALU) y registros internos (PC, IR, acumulador).',
        tabla: {
          cols: ['Modelo / Tipo', 'Característica principal', 'Ventaja / Uso'],
          rows: [
            ['Von Neumann', 'Memoria única y bus compartido para datos e instrucciones', 'Diseño simple y flexible; sufre «cuello de botella de Von Neumann»'],
            ['Harvard', 'Memorias y buses independientes para datos e instrucciones', 'Acceso simultáneo; típico en microcontroladores y cachés L1 separadas'],
            ['RISC vs. CISC', 'RISC: instrucciones simples, tamaño fijo, muchos registros (ARM, RISC-V). CISC: instrucciones complejas y variables (x86-64)', 'RISC optimiza consumo y pipelining; CISC reduce número de instrucciones']
          ]
        }
      },
      {
        h: '2. Jerarquía de memoria, buses y representación',
        p: 'A medida que bajamos en la pirámide aumenta la capacidad y baja el coste por GB, pero aumenta la latencia.',
        lista: [
          'Volátiles: Registros → Caché L1/L2/L3 (SRAM, rápida sin refresco) → RAM principal (DRAM/DDR4/DDR5, requiere refresco periódico).',
          'No volátiles: ROM, EEPROM/Flash NAND (SSD SATA vs. SSD NVMe sobre bus PCIe con colas paralelas y baja latencia), HDD magnético.',
          'Buses: datos (bidireccional), direcciones (unidireccional; n bits direccionan 2^n posiciones) y control. DMA (Direct Memory Access) transfiere bloques E/S ↔ RAM sin ocupar la CPU.',
          'Representación: binario (base 2), octal (base 8), hexadecimal (base 16: 0xFF = 255). Enteros con signo: complemento a dos (un solo cero). Coma flotante: IEEE 754 (signo, exponente, mantisa).',
          'Periféricos y vídeo: Full HD (1920×1080), QHD (2560×1440), 4K UHD (3840×2160). Interfaces: DisplayPort, HDMI, USB-C / USB4 / Thunderbolt.'
        ]
      }
    ],
    trampas: [
      'DRAM es VOLÁTIL y necesita refresco; SRAM es volátil pero NO necesita refresco (caché); Flash NAND es NO volátil.',
      'NVMe NO es un tipo de memoria RAM: es un protocolo de acceso a SSD sobre PCIe.'
    ]
  },
  {
    b: 'II', t: 2,
    tit: 'Tipos abstractos y estructuras de datos, ficheros y algoritmos',
    peso_inap: 'Medio (complejidad Big-O, pilas/colas, árboles y ordenación)',
    normas: [{ nombre: 'Algoritmia y estructuras de datos clásicas', url: 'https://es.wikipedia.org/wiki/Estructura_de_datos' }],
    resumen: 'Estructuras lineales y no lineales, análisis asintótico (notación Big-O), algoritmos de ordenación y búsqueda, y organización de ficheros.',
    secciones: [
      {
        h: '1. Estructuras de datos y complejidades clave',
        p: 'Conocer la política de acceso y el coste asintótico en caso medio y peor resuelve casi todas las preguntas de este tema.',
        tabla: {
          cols: ['Estructura / Algoritmo', 'Política / Propiedad', 'Complejidad clave'],
          rows: [
            ['Pila (Stack)', 'LIFO (Last In, First Out): push / pop', 'O(1)'],
            ['Cola (Queue)', 'FIFO (First In, First Out): enqueue / dequeue', 'O(1)'],
            ['Tabla Hash', 'Clave → función hash → cubo (colisiones: encadenamiento o direccionamiento abierto)', 'O(1) medio · O(n) peor'],
            ['Árbol binario equilibrado (AVL, Rojo-Negro)', 'Altura acotada a O(log n)', 'Búsqueda/inserción/borrado: O(log n)'],
            ['Búsqueda binaria', 'Requiere vector ORDENADO; divide a la mitad en cada paso', 'O(log n)'],
            ['Burbuja / Inserción / Selección', 'Ordenación elemental', 'O(n²) peor y medio'],
            ['Mergesort / Heapsort', 'Ordenación eficiente garantizada', 'O(n log n) SIEMPRE (incl. peor caso)'],
            ['Quicksort', 'Divide y vencerás con pivote', 'O(n log n) medio · O(n²) peor caso']
          ]
        }
      },
      {
        h: '2. Recorridos de árboles y organización de ficheros',
        p: 'Los árboles binarios se recorren en profundidad (Preorden: Raíz-Izq-Der; Inorden: Izq-Raíz-Der, devuelve ordenado en ABB; Postorden: Izq-Der-Raíz) o en anchura (por niveles, usando cola).',
        lista: [
          'Ficheros secuenciales: registros uno tras otro; acceso rápido en recorrido completo, lento en búsqueda puntual.',
          'Ficheros directos / relativos: la posición se calcula mediante clave o función hash.',
          'Ficheros indexados (y árboles B / B+): mantienen un índice clave→puntero que permite acceso directo y por rangos (base de los SGBD).'
        ]
      }
    ],
    trampas: [
      'Quicksort es O(n²) en el PEOR caso; el que garantiza O(n log n) en el peor caso es Mergesort (y Heapsort).',
      'La búsqueda binaria exige que los datos estén previamente ordenados.'
    ]
  },
  {
    b: 'II', t: 3,
    tit: 'Sistemas operativos (Windows, Unix/Linux, móviles)',
    peso_inap: 'Alto (11 preguntas en 2019–2025: procesos, memoria, permisos Linux)',
    normas: [{ nombre: 'Estándar POSIX (IEEE 1003.1)', url: 'https://standards.ieee.org/' }],
    resumen: 'Núcleo del sistema operativo: planificación de procesos, gestión de memoria virtual, sistemas de archivos, permisos POSIX y sistemas móviles.',
    secciones: [
      {
        h: '1. Procesos, planificación e interbloqueo',
        p: 'Un proceso es un programa en ejecución con su espacio de direcciones; un hilo (thread) comparte memoria con otros hilos del mismo proceso.',
        tabla: {
          cols: ['Planificador', 'Mecanismo', 'Características'],
          rows: [
            ['FCFS (FIFO)', 'Orden de llegada, no expulsivo', 'Simple; efecto convoy'],
            ['SJF / SRTF', 'Trabajo más corto primero (SRTF es expulsivo)', 'Tiempo medio de espera mínimo; riesgo de inanición'],
            ['Round Robin', 'Quantum fijo de CPU de forma rotatoria (expulsivo)', 'Justo para sistemas interactivos de tiempo compartido'],
            ['Prioridades', 'Ejecuta el de mayor prioridad', 'Solución a inanición: envejecimiento (aging)']
          ]
        }
      },
      {
        h: '2. Memoria, sistemas de archivos y permisos',
        p: 'Para que exista interbloqueo (deadlock) deben darse simultáneamente las 4 condiciones de Coffman: exclusión mutua, retención y espera, no expulsión y espera circular.',
        lista: [
          'Memoria virtual: paginación (marcos y páginas de tamaño fijo, evita fragmentación externa) y segmentación. Reemplazo de páginas: FIFO (anomalía de Belady), LRU (Least Recently Used) y Óptimo. Exceso de fallos de página = thrashing (hiperpaginación).',
          'Sistemas de archivos: NTFS y ReFS (Windows), ext4 / XFS / Btrfs (Linux), APFS (macOS/iOS).',
          'Permisos Linux: propietario (u), grupo (g), otros (o). Valores octales: r=4, w=2, x=1 (ej. 754 = rwxr-xr--, 640 = rw-r-----). Permisos especiales: SUID (4), SGID (2), Sticky bit (1, ej. /tmp).',
          'Móviles: Android usa kernel Linux + runtime ART; iOS usa kernel XNU (Darwin).'
        ]
      }
    ],
    trampas: [
      '754 en Linux = rwxr-xr-- (7=4+2+1, 5=4+1, 4=4). Practica la suma 4-2-1 para no dudar nunca.',
      'Android se basa en el kernel Linux; iOS se basa en XNU.'
    ]
  },
  {
    b: 'II', t: 4,
    tit: 'Fundamentos de IA, inteligencia de negocio, cuadros de mando, OLTP y OLAP',
    peso_inap: 'Medio-Alto (tema reforzado en el programa 2026)',
    normas: [{ nombre: 'Conceptos BI, Data Warehouse y Machine Learning', url: 'https://es.wikipedia.org/wiki/Inteligencia_empresarial' }],
    resumen: 'Diferencias entre sistemas transaccionales (OLTP) y analíticos (OLAP), Data Warehouse, cuadros de mando e inteligencia artificial moderna (ML y LLMs).',
    secciones: [
      {
        h: '1. OLTP vs. OLAP y Data Warehouse',
        p: 'Comparativa clásica de examen entre bases de datos operacionales y analíticas.',
        tabla: {
          cols: ['Característica', 'OLTP (Transaccional)', 'OLAP (Analítico / BI)'],
          rows: [
            ['Uso principal', 'Operación diaria (altas, bajas, pagos)', 'Análisis histórico y toma de decisiones'],
            ['Tipo de consultas', 'Muchas transacciones cortas R/W', 'Pocas consultas complejas de agregación (solo lectura)'],
            ['Modelo de datos', 'Relacional muy normalizado (3FN)', 'Multidimensional desnormalizado (estrella / copo de nieve)'],
            ['Operaciones típicas', 'CRUD + ACID', 'Drill-down, Roll-up, Slice, Dice, Pivot']
          ]
        }
      },
      {
        h: '2. Inteligencia de negocio e Inteligencia Artificial',
        p: 'El Data Warehouse consolida datos mediante procesos ETL (Extract, Transform, Load) o ELT. Un Data Mart es un subconjunto departamental.',
        lista: [
          'Esquema en estrella: una tabla central de HECHOS (métricas numéricas + claves ajenas) rodeada de tablas de DIMENSIONES (tiempo, producto, territorio) desnormalizadas. En copo de nieve las dimensiones se normalizan.',
          'Cuadro de Mando Integral (Balanced Scorecard): visualiza KPIs en 4 perspectivas (financiera, clientes, procesos internos, aprendizaje/crecimiento).',
          'Machine Learning: supervisado (datos etiquetados: clasificación y regresión), no supervisado (sin etiquetas: clustering K-means, PCA) y aprendizaje por refuerzo (recompensas).',
          'IA generativa / LLMs: arquitectura Transformer, embeddings vectoriales, fine-tuning y RAG (Retrieval-Augmented Generation: combina un LLM con búsqueda en documentos propios para reducir alucinaciones).'
        ]
      }
    ],
    trampas: [
      'En un esquema en estrella, la tabla central es SIEMPRE la de HECHOS (nunca la de dimensiones).',
      'RAG significa Retrieval-Augmented Generation (generación aumentada por recuperación).'
    ]
  }
];
