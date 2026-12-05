# TAI 2027 · Bloque II: Tecnología Básica (Temas 1 a 4)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema II.1: Arquitectura de equipos, componentes y periféricos
**Frecuencia en exámenes INAP:** Alto (12 preguntas en 2019–2025)

Fundamentos de arquitectura de computadores (Von Neumann vs. Harvard), jerarquía de memoria, buses, representación numérica y periféricos actuales.

### Normativa y referencias oficiales
- Estándares IEEE 754, Unicode/UTF-8, PCIe/NVMe, USB-IF (https://standards.ieee.org/)

### 1. Arquitecturas y CPU
La CPU integra Unidad de Control (UC), Unidad Aritmético-Lógica (ALU) y registros internos (PC, IR, acumulador).

| Modelo / Tipo | Característica principal | Ventaja / Uso |
| --- | --- | --- |
| Von Neumann | Memoria única y bus compartido para datos e instrucciones | Diseño simple y flexible; sufre «cuello de botella de Von Neumann» |
| Harvard | Memorias y buses independientes para datos e instrucciones | Acceso simultáneo; típico en microcontroladores y cachés L1 separadas |
| RISC vs. CISC | RISC: instrucciones simples, tamaño fijo, muchos registros (ARM, RISC-V). CISC: instrucciones complejas y variables (x86-64) | RISC optimiza consumo y pipelining; CISC reduce número de instrucciones |

### 2. Jerarquía de memoria, buses y representación
A medida que bajamos en la pirámide aumenta la capacidad y baja el coste por GB, pero aumenta la latencia.

- Volátiles: Registros → Caché L1/L2/L3 (SRAM, rápida sin refresco) → RAM principal (DRAM/DDR4/DDR5, requiere refresco periódico).
- No volátiles: ROM, EEPROM/Flash NAND (SSD SATA vs. SSD NVMe sobre bus PCIe con colas paralelas y baja latencia), HDD magnético.
- Buses: datos (bidireccional), direcciones (unidireccional; n bits direccionan 2^n posiciones) y control. DMA (Direct Memory Access) transfiere bloques E/S ↔ RAM sin ocupar la CPU.
- Representación: binario (base 2), octal (base 8), hexadecimal (base 16: 0xFF = 255). Enteros con signo: complemento a dos (un solo cero). Coma flotante: IEEE 754 (signo, exponente, mantisa).
- Periféricos y vídeo: Full HD (1920×1080), QHD (2560×1440), 4K UHD (3840×2160). Interfaces: DisplayPort, HDMI, USB-C / USB4 / Thunderbolt.

### Trampas típicas del tribunal INAP
- DRAM es VOLÁTIL y necesita refresco; SRAM es volátil pero NO necesita refresco (caché); Flash NAND es NO volátil.
- NVMe NO es un tipo de memoria RAM: es un protocolo de acceso a SSD sobre PCIe.

### Preguntas oficiales reales INAP 2019-2025 (12 preguntas)
1. **[2025]** En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?
   - **Respuesta correcta:** Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
   - **Clave:** Pregunta oficial #24 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.» (repasar Tema II.1 en el Manual).
2. **[2025]** ¿Cuál es el ancho de banda máximo de la especificación HDMI 2.1?
   - **Respuesta correcta:** 48 Gbps.
   - **Clave:** Pregunta oficial #26 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «48 Gbps.» (repasar Tema II.1 en el Manual).
3. **[2025]** Para recorrer un árbol binario no vacío en preorden se deben realizar las siguientes operaciones recursivamente en cada nodo:
   - **Respuesta correcta:** Visitar el nodo raíz, recorrer el subárbol izquierdo y recorrer el subárbol derecho.
   - **Clave:** Pregunta oficial #22 (TAI LI 2025 extraordinario). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
4. **[2025]** ¿Cuál de los siguientes algoritmos de planificación de CPU asigna un quantum de tiempo de CPU a cada proceso?
   - **Respuesta correcta:** Round Robin.
   - **Clave:** Pregunta oficial #25 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
5. **[2025]** Considerando el nodo raíz como nivel 1, ¿cuál es el número máximo de nodos en un árbol binario que tiene 4 niveles?
   - **Respuesta correcta:** 15
   - **Clave:** Pregunta oficial #26 (TAI LI 2025 extraordinario). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
6. **[2024]** Indique, de las siguientes palabras, cuál indica además un número hexadecimal válido:
   - **Respuesta correcta:** ACCEDA
   - **Clave:** Pregunta oficial #20 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «ACCEDA» (repasar Tema II.1 en el Manual).
7. **[2024]** Con respecto a los árboles 2-3-4, señale la respuesta correcta:
   - **Respuesta correcta:** Los nodos pueden tener 2, 3 o 4 hijos (2-nodo, 3-nodo o 4-nodo).
   - **Clave:** Pregunta oficial #23 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Los nodos pueden tener 2, 3 o 4 hijos (2-nodo, 3-nodo o 4-nodo).» (repasar Tema II.1 en el Manual).
8. **[2024]** Sobre tipos de transferencia de archivos en el servicio FTP (File Transfer Protocol), es CORRECTO decir que:
   - **Respuesta correcta:** El tipo ASCII es adecuado para transferir archivos de texto plano.
   - **Clave:** Pregunta oficial #77 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «El tipo ASCII es adecuado para transferir archivos de texto plano.» (repasar Tema II.1 en el Manual).
9. **[2023]** La ALU es una parte de:
   - **Respuesta correcta:** La CPU.
   - **Clave:** Pregunta oficial #24 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «La CPU.» (repasar Tema II.1 en el Manual).
10. **[2023]** Indica, de las siguientes afirmaciones, cuál es verdadera:
   - **Respuesta correcta:** Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde cada elemento se almacena de forma consecutiva en memoria.
   - **Clave:** Pregunta oficial #40 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Un array o vector es un tipo de dato estructurado que permite almacenar un conjunto de datos homogéneo donde c» (repasar Tema II.1 en el Manual).
11. **[2019]** Si un árbol binario lo recorremos siguiendo el orden siguiente: raíz, subárbol izquierdo, subárbol derecho, ¿cuál de los siguientes tipos de recorrido estamos utilizando?
   - **Respuesta correcta:** Preorden
   - **Clave:** Pregunta oficial #30 (TAI LI 2019). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
12. **[2019]** La arquitectura de ordenadores Harvard:
   - **Respuesta correcta:** Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
   - **Clave:** Pregunta de reserva #1 (TAI LI 2019). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.

## Tema II.2: Tipos abstractos y estructuras de datos, ficheros y algoritmos
**Frecuencia en exámenes INAP:** Medio (complejidad Big-O, pilas/colas, árboles y ordenación)

Estructuras lineales y no lineales, análisis asintótico (notación Big-O), algoritmos de ordenación y búsqueda, y organización de ficheros.

### Normativa y referencias oficiales
- Algoritmia y estructuras de datos clásicas (https://es.wikipedia.org/wiki/Estructura_de_datos)

### 1. Estructuras de datos y complejidades clave
Conocer la política de acceso y el coste asintótico en caso medio y peor resuelve casi todas las preguntas de este tema.

| Estructura / Algoritmo | Política / Propiedad | Complejidad clave |
| --- | --- | --- |
| Pila (Stack) | LIFO (Last In, First Out): push / pop | O(1) |
| Cola (Queue) | FIFO (First In, First Out): enqueue / dequeue | O(1) |
| Tabla Hash | Clave → función hash → cubo (colisiones: encadenamiento o direccionamiento abierto) | O(1) medio · O(n) peor |
| Árbol binario equilibrado (AVL, Rojo-Negro) | Altura acotada a O(log n) | Búsqueda/inserción/borrado: O(log n) |
| Búsqueda binaria | Requiere vector ORDENADO; divide a la mitad en cada paso | O(log n) |
| Burbuja / Inserción / Selección | Ordenación elemental | O(n²) peor y medio |
| Mergesort / Heapsort | Ordenación eficiente garantizada | O(n log n) SIEMPRE (incl. peor caso) |
| Quicksort | Divide y vencerás con pivote | O(n log n) medio · O(n²) peor caso |

### 2. Recorridos de árboles y organización de ficheros
Los árboles binarios se recorren en profundidad (Preorden: Raíz-Izq-Der; Inorden: Izq-Raíz-Der, devuelve ordenado en ABB; Postorden: Izq-Der-Raíz) o en anchura (por niveles, usando cola).

- Ficheros secuenciales: registros uno tras otro; acceso rápido en recorrido completo, lento en búsqueda puntual.
- Ficheros directos / relativos: la posición se calcula mediante clave o función hash.
- Ficheros indexados (y árboles B / B+): mantienen un índice clave→puntero que permite acceso directo y por rangos (base de los SGBD).

### Trampas típicas del tribunal INAP
- Quicksort es O(n²) en el PEOR caso; el que garantiza O(n log n) en el peor caso es Mergesort (y Heapsort).
- La búsqueda binaria exige que los datos estén previamente ordenados.

### Preguntas oficiales reales INAP 2019-2025 (3 preguntas)
1. **[2025]** ¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?
   - **Respuesta correcta:** Radix.
   - **Clave:** Pregunta de reserva #4 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Radix.» (repasar Tema II.2 en el Manual).
2. **[2024]** Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Cola:
   - **Respuesta correcta:** Se pude implementar usando una estructura dinámica.
   - **Clave:** Pregunta oficial #24 (TAI LI 2024 modelo A). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
3. **[2023]** En teoría de grafos, el algoritmo para la determinación del camino más corto, dado un vértice origen, hacia el resto de los vértices en un grafo que tiene pesos en cada arista se denomina:
   - **Respuesta correcta:** Algoritmo de Dijkstra.
   - **Clave:** Pregunta oficial #29 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Algoritmo de Dijkstra.» (repasar Tema II.2 en el Manual).

## Tema II.3: Sistemas operativos (Windows, Unix/Linux, móviles)
**Frecuencia en exámenes INAP:** Alto (11 preguntas en 2019–2025: procesos, memoria, permisos Linux)

Núcleo del sistema operativo: planificación de procesos, gestión de memoria virtual, sistemas de archivos, permisos POSIX y sistemas móviles.

### Normativa y referencias oficiales
- Estándar POSIX (IEEE 1003.1) (https://standards.ieee.org/)

### 1. Procesos, planificación e interbloqueo
Un proceso es un programa en ejecución con su espacio de direcciones; un hilo (thread) comparte memoria con otros hilos del mismo proceso.

| Planificador | Mecanismo | Características |
| --- | --- | --- |
| FCFS (FIFO) | Orden de llegada, no expulsivo | Simple; efecto convoy |
| SJF / SRTF | Trabajo más corto primero (SRTF es expulsivo) | Tiempo medio de espera mínimo; riesgo de inanición |
| Round Robin | Quantum fijo de CPU de forma rotatoria (expulsivo) | Justo para sistemas interactivos de tiempo compartido |
| Prioridades | Ejecuta el de mayor prioridad | Solución a inanición: envejecimiento (aging) |

### 2. Memoria, sistemas de archivos y permisos
Para que exista interbloqueo (deadlock) deben darse simultáneamente las 4 condiciones de Coffman: exclusión mutua, retención y espera, no expulsión y espera circular.

- Memoria virtual: paginación (marcos y páginas de tamaño fijo, evita fragmentación externa) y segmentación. Reemplazo de páginas: FIFO (anomalía de Belady), LRU (Least Recently Used) y Óptimo. Exceso de fallos de página = thrashing (hiperpaginación).
- Sistemas de archivos: NTFS y ReFS (Windows), ext4 / XFS / Btrfs (Linux), APFS (macOS/iOS).
- Permisos Linux: propietario (u), grupo (g), otros (o). Valores octales: r=4, w=2, x=1 (ej. 754 = rwxr-xr--, 640 = rw-r-----). Permisos especiales: SUID (4), SGID (2), Sticky bit (1, ej. /tmp).
- Móviles: Android usa kernel Linux + runtime ART; iOS usa kernel XNU (Darwin).

### Trampas típicas del tribunal INAP
- 754 en Linux = rwxr-xr-- (7=4+2+1, 5=4+1, 4=4). Practica la suma 4-2-1 para no dudar nunca.
- Android se basa en el kernel Linux; iOS se basa en XNU.

### Preguntas oficiales reales INAP 2019-2025 (11 preguntas)
1. **[2025]** ¿Cuál es el kernel sobre el que se basa Android?
   - **Respuesta correcta:** Kernel de Linux.
   - **Clave:** Pregunta oficial #31 (TAI LI 2025 modelo A). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
2. **[2025]** En el contexto de iOS, ¿cómo se denomina la técnica que garantiza que las aplicaciones solo accedan a sus propios recursos y datos, mejorando la seguridad del sistema?
   - **Respuesta correcta:** Sandboxing.
   - **Clave:** Pregunta oficial #32 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Sandboxing.» (repasar Tema II.3 en el Manual).
3. **[2025]** El framework de Wi-Fi en Android 14 y superior tiene tres HAL de Wi-Fi. Señale cuál es uno de ellos:
   - **Respuesta correcta:** HAL de Hostapd.
   - **Clave:** Pregunta oficial #31 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
4. **[2025]** Según las recomendaciones del CCN-CERT sobre seguridad en redes privadas virtuales, ¿qué nombre recibe el túnel de red seguro que opera en la capa de red y que se implementa como un kernel de interfaz virtual de red para Linux?
   - **Respuesta correcta:** WireGuard.
   - **Clave:** Pregunta oficial #77 (TAI LI 2025 extraordinario). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
5. **[2025]** En el sistema operativo Android, ¿qué extensión tienen los archivos ejecutables Dalvik?
   - **Respuesta correcta:** .dex
   - **Clave:** Pregunta de reserva #1 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
6. **[2024]** ¿Cuál es la función del kernel en un sistema operativo Unix/Linux?
   - **Respuesta correcta:** Controlar los procesos, la memoria y la administración de dispositivos.
   - **Clave:** Pregunta oficial #26 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Controlar los procesos, la memoria y la administración de dispositivos.» (repasar Tema II.3 en el Manual).
7. **[2024]** Señale la respuesta INCORRECTA. Android NDK:
   - **Respuesta correcta:** No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
   - **Clave:** Pregunta oficial #27 (TAI LI 2024 modelo A). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
8. **[2024]** ¿Qué es .NET MAUI?
   - **Respuesta correcta:** .NET MAUI es un marco multiplataforma para crear aplicaciones móviles y de escritorio nativas con C# y XAML.
   - **Clave:** Pregunta oficial #43 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «.NET MAUI es un marco multiplataforma para crear aplicaciones móviles y de escritorio nativas con C# y XAML.» (repasar Tema II.3 en el Manual).
9. **[2024]** ¿Cuál de los siguientes conceptos permite que un proceso ejecute múltiples tareas de manera simultánea o concurrente en un sistema operativo?
   - **Respuesta correcta:** Hilos.
   - **Clave:** Pregunta oficial #55 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Hilos.» (repasar Tema II.3 en el Manual).
10. **[2023]** Señale la respuesta INCORRECTA sobre el kernel de un Sistema Operativo:
   - **Respuesta correcta:** Es el núcleo del procesador.
   - **Clave:** Pregunta oficial #61 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Es el núcleo del procesador.» (repasar Tema II.3 en el Manual).
11. **[2023]** Dentro de los dispositivos Android, es posible encontrar un gran número de capas de personalización. Señale cuál NO es una de ellas:
   - **Respuesta correcta:** PenPoint OS
   - **Clave:** Pregunta de reserva #2 (TAI LI 2023 (OEP 2020-2022)). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.

## Tema II.4: Fundamentos de IA, inteligencia de negocio, cuadros de mando, OLTP y OLAP
**Frecuencia en exámenes INAP:** Medio-Alto (tema reforzado en el programa 2026)

Diferencias entre sistemas transaccionales (OLTP) y analíticos (OLAP), Data Warehouse, cuadros de mando e inteligencia artificial moderna (ML y LLMs).

### Normativa y referencias oficiales
- Conceptos BI, Data Warehouse y Machine Learning (https://es.wikipedia.org/wiki/Inteligencia_empresarial)

### 1. OLTP vs. OLAP y Data Warehouse
Comparativa clásica de examen entre bases de datos operacionales y analíticas.

| Característica | OLTP (Transaccional) | OLAP (Analítico / BI) |
| --- | --- | --- |
| Uso principal | Operación diaria (altas, bajas, pagos) | Análisis histórico y toma de decisiones |
| Tipo de consultas | Muchas transacciones cortas R/W | Pocas consultas complejas de agregación (solo lectura) |
| Modelo de datos | Relacional muy normalizado (3FN) | Multidimensional desnormalizado (estrella / copo de nieve) |
| Operaciones típicas | CRUD + ACID | Drill-down, Roll-up, Slice, Dice, Pivot |

### 2. Inteligencia de negocio e Inteligencia Artificial
El Data Warehouse consolida datos mediante procesos ETL (Extract, Transform, Load) o ELT. Un Data Mart es un subconjunto departamental.

- Esquema en estrella: una tabla central de HECHOS (métricas numéricas + claves ajenas) rodeada de tablas de DIMENSIONES (tiempo, producto, territorio) desnormalizadas. En copo de nieve las dimensiones se normalizan.
- Cuadro de Mando Integral (Balanced Scorecard): visualiza KPIs en 4 perspectivas (financiera, clientes, procesos internos, aprendizaje/crecimiento).
- Machine Learning: supervisado (datos etiquetados: clasificación y regresión), no supervisado (sin etiquetas: clustering K-means, PCA) y aprendizaje por refuerzo (recompensas).
- IA generativa / LLMs: arquitectura Transformer, embeddings vectoriales, fine-tuning y RAG (Retrieval-Augmented Generation: combina un LLM con búsqueda en documentos propios para reducir alucinaciones).

### Trampas típicas del tribunal INAP
- En un esquema en estrella, la tabla central es SIEMPRE la de HECHOS (nunca la de dimensiones).
- RAG significa Retrieval-Augmented Generation (generación aumentada por recuperación).
