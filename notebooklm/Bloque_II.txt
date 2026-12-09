# TAI 2027 · Bloque II: Tecnología Básica (Temas 1 a 6)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema II.1: Informática básica y arquitectura de equipos

Qué es un sistema de información y cómo se representa la información dentro del ordenador (numeración, enteros, coma flotante y caracteres), cómo se comunica y detectan errores, y cómo está construido un equipo: CPU, memoria, buses, E/S y componentes de la placa base.

### Ideas clave para el examen
- El contador de programa (PC) apunta a la siguiente instrucción; el registro de instrucción (IR) guarda la que se ejecuta.
- Complemento a 2 con n bits: de −2ⁿ⁻¹ a 2ⁿ⁻¹−1 (8 bits: −128 a 127), con un solo cero.
- IEEE 754 simple: 1 bit de signo, 8 de exponente (sesgo 127) y 23 de mantisa; doble: 1, 11 y 52.
- Von Neumann: memoria y bus únicos; Harvard: separados para datos e instrucciones.
- Caché L1: dentro del núcleo, la más rápida y pequeña; SRAM no necesita refresco, DRAM sí.
- Flynn: SISD, SIMD, MISD y MIMD. RISC (ARM, RISC-V) frente a CISC (x86).

### Normativa y referencias oficiales
- IEEE 754-2019 (coma flotante) (https://standards.ieee.org/ieee/754/6210/)
- Unicode Standard (https://www.unicode.org/standard/standard.html)
- Prefijos binarios IEC 80000-13 (KiB, MiB…)

### 1. Informática y sistema de información
Informática: tratamiento automático de la información mediante ordenadores. Un dato es un hecho sin interpretar; la información es el dato procesado con significado para quien lo recibe.

Elementos constitutivos de un sistema de información (SI): hardware, software, datos, procedimientos (normas de uso), personas (usuarios y técnicos) y comunicaciones/redes. Un sistema informático es la parte tecnológica (hardware + software + datos) del SI.

- Comunicación de la información: emisor → codificador → canal (con ruido) → decodificador → receptor; el mensaje se transmite con un código común.
- Detección de errores: bit de paridad (detecta errores de un número impar de bits), suma de comprobación (checksum) y CRC (polinómico, muy usado en Ethernet y almacenamiento).
- Corrección de errores: código Hamming (corrige 1 bit y detecta 2 en su versión extendida SECDED), códigos Reed-Solomon (CD, DVD, QR) y memoria ECC en servidores.

### 2. Sistemas de numeración y unidades
Sistema posicional en base b: cada dígito vale d·b^posición. Para pasar de binario a octal se agrupan 3 bits; a hexadecimal, 4 bits (un nibble). Hexadecimal usa 0-9 y A-F (A=10 … F=15).

| Decimal | Binario | Octal | Hexadecimal |
| --- | --- | --- | --- |
| 10 | 1010 | 12 | A |
| 15 | 1111 | 17 | F |
| 16 | 1 0000 | 20 | 10 |
| 255 | 1111 1111 | 377 | FF |
| 256 | 1 0000 0000 | 400 | 100 |

### 3. Representación de enteros, reales y caracteres
| Método | Cómo funciona | Rango con n bits / clave de examen |
| --- | --- | --- |
| Signo-magnitud | Bit más significativo = signo; resto = valor absoluto | −(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1). Dos ceros (+0 y −0) |
| Complemento a 1 | Negativo = invertir todos los bits | Mismo rango; también dos ceros |
| Complemento a 2 | Negativo = C1 + 1. Es el que usan las CPU | −2ⁿ⁻¹ … 2ⁿ⁻¹−1. Un único cero. Con 8 bits: −128 … 127 |
| Exceso a 2ⁿ⁻¹ | Se suma un sesgo fijo | Se usa en el exponente de IEEE 754 |
| BCD | Cada dígito decimal en 4 bits | Calculadoras, banca; desperdicia combinaciones 1010-1111 |
| IEEE 754 simple (32 b) | 1 bit signo · 8 exponente (sesgo 127) · 23 mantisa | ≈ 7 dígitos decimales significativos |
| IEEE 754 doble (64 b) | 1 signo · 11 exponente (sesgo 1023) · 52 mantisa | ≈ 15-16 dígitos; define también ±∞ y NaN |

- ASCII: 7 bits, 128 caracteres (0-31 de control; «A»=65, «a»=97, «0»=48). ASCII extendido / ISO-8859-1 (Latin-1) e ISO-8859-15 (añade €): 8 bits.
- Unicode asigna un punto de código a cada carácter (U+0000 a U+10FFFF). Codificaciones: UTF-8 (1 a 4 bytes, compatible con ASCII, la estándar en web), UTF-16 (2 o 4 bytes, con pares sustitutos) y UTF-32 (4 bytes fijos).
- Unidades: bit, nibble (4 bits), byte u octeto (8 bits). Prefijos SI decimales (1 kB = 1000 B, 1 MB = 10⁶ B) frente a prefijos binarios IEC (1 KiB = 1024 B, 1 MiB = 2²⁰ B, 1 GiB = 2³⁰ B).

### 4. Arquitectura del ordenador: CPU
Arquitectura Von Neumann: programa almacenado en una memoria única compartida por datos e instrucciones a través del mismo bus (de ahí el «cuello de botella de Von Neumann»). Arquitectura Harvard: memorias y buses separados para instrucciones y datos, lo que permite acceder a ambos a la vez (microcontroladores, DSP y cachés L1 divididas).

| Elemento de la CPU | Función |
| --- | --- |
| Unidad de Control (UC) | Busca, decodifica y ordena la ejecución de las instrucciones; genera las señales de control. Incluye el reloj y el decodificador |
| Contador de programa (PC) | Dirección de la SIGUIENTE instrucción a ejecutar |
| Registro de instrucción (IR / RI) | Guarda la instrucción que se está ejecutando para que la UC la decodifique |
| RDM (MAR) y RIM (MDR) | Registro de dirección de memoria y registro de datos/intercambio de memoria |
| ALU (Unidad Aritmético-Lógica) | Operaciones aritméticas y lógicas. Usa el acumulador y el registro de estado (flags: cero, signo, acarreo, desbordamiento). Forma parte de la CPU |
| Registros de propósito general | Memoria más rápida del sistema, dentro del propio procesador |

- Ciclo de instrucción: búsqueda (fetch) → decodificación → ejecución (→ escritura del resultado). La segmentación (pipeline) solapa fases de varias instrucciones; una CPU superescalar lanza varias por ciclo.
- RISC: pocas instrucciones simples de longitud fija, muchos registros, arquitectura load/store, ideal para pipeline y bajo consumo (ARM, RISC-V, MIPS). CISC: muchas instrucciones complejas de longitud variable, modos de direccionamiento variados y microcódigo (x86, x86-64).
- Multinúcleo: varios núcleos en un mismo chip. SMT / Hyper-Threading: un núcleo físico ejecuta dos hilos lógicos.
- Taxonomía de Flynn (instrucciones × datos): SISD (monoprocesador clásico), SIMD (una instrucción sobre muchos datos: GPU, extensiones AVX/NEON), MISD (raro, sistemas tolerantes a fallos) y MIMD (multiprocesadores y clústeres).

### 5. Memoria, buses y entrada/salida
| Nivel de la jerarquía | Tecnología | Características |
| --- | --- | --- |
| Registros | Biestables dentro de la CPU | Lo más rápido y pequeño |
| Caché L1 | SRAM, dentro de cada núcleo | La más rápida y pequeña de las cachés; suele dividirse en instrucciones y datos (Harvard modificada) |
| Caché L2 | SRAM, normalmente por núcleo | Mayor capacidad, algo más lenta |
| Caché L3 | SRAM, compartida entre núcleos | La más grande y lenta de las cachés |
| Memoria principal | DRAM (DDR4, DDR5, LPDDR5) | Volátil; los condensadores necesitan refresco periódico |
| Almacenamiento | SSD, HDD, cinta | No volátil, gran capacidad, mayor latencia |

- La caché funciona por el principio de localidad: temporal (lo usado volverá a usarse) y espacial (se usarán posiciones vecinas). Políticas de escritura: write-through (escribe en caché y memoria) y write-back (solo en caché hasta que se expulsa el bloque).
- SRAM (biestables) es volátil pero NO necesita refresco; DRAM es volátil y SÍ necesita refresco. ROM, PROM (programable una vez), EPROM (se borra con luz ultravioleta), EEPROM (borrado eléctrico byte a byte) y Flash (borrado eléctrico por bloques; NOR para firmware y NAND para SSD/USB) son no volátiles.
- Bus del sistema: conjunto de líneas que interconecta CPU, memoria y E/S. Bus de datos (bidireccional), bus de direcciones (unidireccional; n líneas direccionan 2ⁿ posiciones) y bus de control (lectura/escritura, interrupciones, reloj).
- PCI Express (PCIe): bus serie punto a punto por carriles (x1, x4, x8, x16). Aprox. por carril y sentido: 3.0 ≈ 1 GB/s, 4.0 ≈ 2 GB/s, 5.0 ≈ 4 GB/s, 6.0 ≈ 8 GB/s (cada generación duplica).
- Técnicas de E/S: programada o por sondeo (polling; la CPU espera), por interrupciones (el periférico avisa) y DMA (el controlador DMA transfiere bloques entre memoria y periférico sin ocupar a la CPU).

### 6. Componentes internos del equipo microinformático
- Placa base: socket del procesador, zócalos de memoria (DIMM; SO-DIMM en portátiles), chipset (controla la comunicación con E/S), ranuras PCIe y M.2, conectores SATA, USB y audio. Factores de forma: ATX, micro-ATX y mini-ITX.
- Firmware: BIOS (heredado, tablas de particiones MBR) frente a UEFI (discos GPT de más de 2 TiB, arranque seguro Secure Boot, interfaz gráfica). El chip TPM 2.0 guarda claves (BitLocker, arranque medido) y es requisito de Windows 11.
- Fuente de alimentación (eficiencia certificada 80 PLUS), refrigeración (disipador, ventiladores, refrigeración líquida), tarjeta gráfica o GPU (dedicada o integrada en la CPU), tarjeta de red (NIC) y controladores de almacenamiento.
- Procesadores actuales: x86-64 de Intel y AMD; ARM en móviles, tabletas, Apple Silicon (M1 a M5) y servidores (Graviton, Ampere); RISC-V como juego de instrucciones abierto.

### Trampas típicas del tribunal INAP
- El PC (contador de programa) apunta a la SIGUIENTE instrucción; la instrucción en curso está en el registro de instrucción (IR).
- La ALU es parte de la CPU (no de la memoria ni de la unidad de control).
- Caché L1: dentro del núcleo, la más rápida y la de MENOR capacidad. La L3 es la mayor y suele ser compartida.
- Complemento a 2 tiene un solo cero y un rango asimétrico: con 8 bits va de −128 a +127.
- Harvard separa memorias y buses de datos e instrucciones; Von Neumann los comparte.
- n líneas en el bus de direcciones permiten direccionar 2ⁿ posiciones (32 bits → 4 GiB).
- 1 KiB = 1024 bytes (IEC); 1 kB = 1000 bytes (SI). El tribunal pregunta la diferencia.

### Flashcards de memorización rápida
- **P:** ¿Qué contiene el contador de programa (PC)? **R:** La dirección de memoria de la siguiente instrucción que se va a ejecutar.
- **P:** Función del registro de instrucción (IR) **R:** Almacena la instrucción en ejecución para que la unidad de control la decodifique.
- **P:** Rango de un entero de 8 bits en complemento a 2 **R:** −128 a +127 (−2⁷ a 2⁷−1), con un único cero.
- **P:** Formato IEEE 754 de simple precisión **R:** 32 bits: 1 de signo, 8 de exponente (sesgo 127) y 23 de mantisa.
- **P:** FF en hexadecimal equivale en decimal a… **R:** 255 (15·16 + 15). En binario 1111 1111.
- **P:** Diferencia Von Neumann / Harvard **R:** Von Neumann: una memoria y un bus para datos e instrucciones. Harvard: memorias y buses separados, acceso simultáneo.
- **P:** ¿Qué memoria es volátil y no necesita refresco? **R:** La SRAM (se usa en cachés). La DRAM sí necesita refresco.
- **P:** Taxonomía de Flynn: ¿qué es SIMD? **R:** Una única instrucción aplicada a múltiples datos a la vez (GPU, AVX, NEON).
- **P:** ¿Qué técnica de E/S libera a la CPU en transferencias de bloques? **R:** DMA (acceso directo a memoria).
- **P:** UTF-8: tamaño de cada carácter **R:** Variable, de 1 a 4 bytes; los caracteres ASCII ocupan 1 byte.
- **P:** RISC frente a CISC **R:** RISC: instrucciones simples de longitud fija, muchos registros, load/store (ARM, RISC-V). CISC: instrucciones complejas de longitud variable (x86).
- **P:** ¿Qué aporta UEFI frente a BIOS? **R:** Discos GPT mayores de 2 TiB, Secure Boot, arranque más rápido e interfaz gráfica.

### Preguntas oficiales reales INAP 2019-2025 (22 preguntas)
1. **[2025]** ¿Qué nivel de caché está integrado físicamente dentro del núcleo del procesador, es el más rápido y tiene la menor capacidad de almacenamiento?
   - **Respuesta correcta:** Caché L1.
   - **Clave:** Pregunta oficial #23 (TAI LI 2025 modelo A). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.
2. **[2025]** En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?
   - **Respuesta correcta:** Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
   - **Clave:** Pregunta oficial #24 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.» (repasar Tema II.1 en el Manual).
3. **[2025]** ¿Cuál es la función del registro de instrucción dentro de la unidad de control?
   - **Respuesta correcta:** Almacenar la instrucción que está siendo ejecutada.
   - **Clave:** Pregunta oficial #21 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Almacenar la instrucción que está siendo ejecutada.».
4. **[2025]** Para recorrer un árbol binario no vacío en preorden se deben realizar las siguientes operaciones recursivamente en cada nodo:
   - **Respuesta correcta:** Visitar el nodo raíz, recorrer el subárbol izquierdo y recorrer el subárbol derecho.
   - **Clave:** Pregunta oficial #22 (TAI LI 2025 extraordinario). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
5. **[2024]** ¿Qué es la taxonomía de Flynn?
   - **Respuesta correcta:** Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones en un sistema.
   - **Clave:** Pregunta oficial #19 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones» (repasar Tema III.4 en el Manual).
6. **[2024]** Indique, de las siguientes palabras, cuál indica además un número hexadecimal válido:
   - **Respuesta correcta:** ACCEDA
   - **Clave:** Pregunta oficial #20 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «ACCEDA» (repasar Tema II.1 en el Manual).
7. **[2024]** Sobre tipos de transferencia de archivos en el servicio FTP (File Transfer Protocol), es CORRECTO decir que:
   - **Respuesta correcta:** El tipo ASCII es adecuado para transferir archivos de texto plano.
   - **Clave:** Pregunta oficial #77 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «El tipo ASCII es adecuado para transferir archivos de texto plano.» (repasar Tema II.1 en el Manual).
8. **[2023]** La ALU es una parte de:
   - **Respuesta correcta:** La CPU.
   - **Clave:** Pregunta oficial #24 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «La CPU.» (repasar Tema II.1 en el Manual).
9. **[2023]** Señale la respuesta correcta sobre el modelo CISC:
   - **Respuesta correcta:** La microprogramación es una característica esencial.
   - **Clave:** Pregunta oficial #25 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «La microprogramación es una característica esencial.».
10. **[2019]** ¿Qué es la arquitectura ARM?
   - **Respuesta correcta:** Una arquitectura avanzada para microprocesadores RISC.
   - **Clave:** Pregunta oficial #25 (TAI LI 2019). Clave: respuesta oficial verificada «Una arquitectura avanzada para microprocesadores RISC.» (repasar Tema IV.3 en el Manual).
11. **[2019]** La arquitectura de ordenadores Harvard:
   - **Respuesta correcta:** Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
   - **Clave:** Pregunta de reserva #1 (TAI LI 2019). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.
12. **[2018]** En relación con las funciones lógicas básicas. Suponiendo que a=0 y b=1, ¿cuál de las siguientes sentencias es INCORRECTA?
   - **Respuesta correcta:** a NOR b = 1
   - **Clave:** Con a=0 y b=1: XOR=1, XNOR=0, NOR=0 y NAND=1. Es incorrecta la que afirma que a NOR b = 1.
13. **[2018]** Indique cuál de las siguientes unidades de medida de almacenamiento tiene mayor capacidad:
   - **Respuesta correcta:** Yottabyte.
   - **Clave:** Orden creciente: petabyte, exabyte, zettabyte y yottabyte (10²⁴ bytes).
14. **[2018]** De entre los siguientes, ¿cuál NO es un componentes de la placa base de un ordenador?
   - **Respuesta correcta:** Chip EAC.
   - **Clave:** Zócalo, chipset y reloj son componentes de la placa base; «Chip EAC» no existe como componente.
15. **[2018]** En cuanto al proceso de digitalización de la información, señale la información correcta:
   - **Respuesta correcta:** En cuanto a la profundidad de color, si tenemos un 1 bit para describir el color de cada pixel podremos elegir 2 colores.
   - **Clave:** Con 1 bit por píxel se representan 2¹ = 2 colores. HSB es tono, saturación y brillo; CMYK, cian, magenta, amarillo y negro; la resolución es la cantidad de píxeles, no su profundidad de color.
16. **[2018]** En una transmisión se envían secuencialmente dos tramas (A:0111011 ; B:0011100). Para incorporar un mecanismo de detección de errores se va a añadir un bit de paridad impar a cada una. ¿Cuáles serían los bits de paridad impar en cada caso?
   - **Respuesta correcta:** A:0 ; B:0
   - **Clave:** Paridad impar: el total de unos debe ser impar. A tiene cinco unos (bit 0) y B tiene tres (bit 0).
17. **[2024]** Según el estándar IEEE 754-2008, un número en coma flotante de doble precisión es:
   - **Respuesta correcta:** Una aproximación de 64 bits de un número real.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Una aproximación de 64 bits de un número real.
18. **[2024]** ¿Cuál de las siguientes respuestas se corresponden con el número 450 estando este representado en base decimal?
   - **Respuesta correcta:** 111000010 en binario.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) 111000010 en binario.
19. **[2022]** La unidad de medida de la potencia de un microprocesador, FLOPS, indica:
   - **Respuesta correcta:** El número de operaciones de coma flotante por segundo que puede realizar.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) El número de operaciones de coma flotante por segundo que puede realizar.
20. **[2022]** ¿Cómo se denomina a la agrupación de 4 bits?
   - **Respuesta correcta:** Nibble
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Nibble
21. **[2019]** La arquitectura de ordenadores Harvard:
   - **Respuesta correcta:** Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
22. **[2018]** Indique qué ordenación es correcta respecto a la velocidad de acceso a los datos en distintos tipos de memoria de más rápida a menos rápida:
   - **Respuesta correcta:** Registros de la CPU, Memoria Caché, Memoria Principal (RAM), Discos magnéticos.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Registros de la CPU, Memoria Caché, Memoria Principal (RAM), Discos magnéticos.

## Tema II.2: Periféricos, impresión, almacenamiento, visualización y videoconferencia

Interfaces y administración de periféricos, tecnologías de impresión y sus protocolos, dispositivos de almacenamiento (HDD, SSD, NVMe, RAID, cinta), pantallas y resoluciones, digitalización de documentos y videoconferencia.

### Ideas clave para el examen
- USB 2.0: 480 Mbit/s · USB 3.2 Gen 1/2/2x2: 5/10/20 Gbit/s · USB4: 40 (v2: 80). HDMI 2.1: 48 Gbit/s. DisplayPort 2.1: 80 Gbit/s.
- NVMe es un protocolo sobre PCIe, no un tipo de memoria.
- Latencia rotacional: espera a que el sector pase bajo el cabezal (media vuelta: 4,17 ms a 7200 rpm).
- RAID 5: mínimo 3 discos y 1 fallo; RAID 6: mínimo 4 y 2 fallos; RAID 10: mínimo 4.
- IPP: impresión en red, puerto 631. NTI de Digitalización: mínimo 200 ppp.
- H.323 (UIT): H.225 señalización y H.245 control; SIP (IETF) y WebRTC.

### Normativa y referencias oficiales
- USB-IF: especificaciones USB y USB4 (https://www.usb.org/documents)
- NTI de Digitalización de Documentos (Resolución de 19-07-2011) (https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Interoperabilidad_Inicio/pae_Normas_tecnicas_de_interoperabilidad.html)
- IETF RFC 8011 · Internet Printing Protocol/1.1 (https://www.rfc-editor.org/rfc/rfc8011)

### 1. Periféricos: clasificación, conectividad y administración
Los periféricos se clasifican en dispositivos de entrada (teclado, ratón, escáner, micrófono, lector de tarjetas), de salida (monitor, impresora, altavoces), de entrada/salida (pantalla táctil, multifunción), de almacenamiento y de comunicación (tarjeta de red, módem).

| Interfaz | Velocidad máxima | Notas de examen |
| --- | --- | --- |
| USB 1.1 / 2.0 | 12 Mbit/s (Full Speed) / 480 Mbit/s (High Speed) | Conectores tipo A, B, mini y micro |
| USB 3.2 Gen 1 / Gen 2 / Gen 2x2 | 5 / 10 / 20 Gbit/s | USB 3.0 y 3.1 Gen 1 se renombraron como USB 3.2 Gen 1 |
| USB4 (v1) / USB4 v2 | 40 Gbit/s / 80 Gbit/s (hasta 120 en modo asimétrico) | Solo con conector USB-C; basado en Thunderbolt 3 |
| USB Power Delivery | Hasta 100 W (PD 3.0) y 240 W (PD 3.1, EPR 48 V) | Carga de portátiles por USB-C |
| Thunderbolt 3 / 4 / 5 | 40 / 40 / 80 Gbit/s (120 Gbit/s en modo Bandwidth Boost) | Intel; conector USB-C; transporta PCIe y DisplayPort |
| HDMI 2.0 / 2.1 / 2.2 | 18 / 48 / 96 Gbit/s | HDMI 2.1 permite 4K a 120 Hz y 8K a 60 Hz |
| DisplayPort 1.4 / 2.1 | 32,4 / 80 Gbit/s (UHBR20) | Estándar VESA; admite encadenamiento MST |
| Lightning | Velocidad USB 2.0 en la mayoría de modelos | Conector propietario de Apple de 8 pines para carga y datos; sustituido por USB-C desde el iPhone 15 (2023) |
| SATA III | 6 Gbit/s (≈ 600 MB/s) | Bus serie para discos; SAS (serial attached SCSI) llega a 12-24 Gbit/s en servidores |

- Administración: el sistema operativo usa controladores (drivers) y Plug and Play para reconocer el dispositivo. Windows: Administrador de dispositivos (devmgmt.msc). Linux: lsusb, lspci, dmesg y udev. Inventario y políticas de bloqueo de USB por GPO o MDM.
- Inalámbricos: Bluetooth (corto alcance, 2,4 GHz; perfiles HID, A2DP), NFC (pocos centímetros, pagos y DNIe 3.0/4.0) y Wi-Fi Direct.

### 2. Elementos de impresión
| Tecnología | Funcionamiento | Uso típico |
| --- | --- | --- |
| Matricial (impacto) | Agujas golpean una cinta entintada | Formularios autocopiativos; ruidosa |
| Inyección de tinta | Gotas de tinta por cabezal térmico o piezoeléctrico | Doméstico, fotografía, gran formato (plóter) |
| Láser / LED | Tambor fotoconductor cargado electrostáticamente, tóner en polvo y fusor por calor | Oficina, alto volumen; lo normal en la Administración |
| Térmica | Papel termosensible (directa) o cinta (transferencia) | Tiques, etiquetas, códigos de barras |
| Sublimación | La tinta pasa de sólido a gas | Fotografía y tarjetas |
| 3D | Fabricación aditiva: FDM (filamento), SLA (resina con láser UV) | Prototipos |

- Métricas: resolución en ppp/dpi (puntos por pulgada), velocidad en ppm (páginas por minuto), ciclo de trabajo mensual y coste por página.
- Color: impresión en CMYK (cian, magenta, amarillo y negro; síntesis sustractiva); las pantallas usan RGB (síntesis aditiva).
- Lenguajes de descripción de página: PCL (HP), PostScript (Adobe) y PDF.
- Protocolos de impresión en red: IPP (Internet Printing Protocol, sobre HTTP, puerto TCP 631; IPPS con TLS), LPD/LPR (puerto 515), impresión directa RAW/JetDirect (puerto 9100) y SMB en entornos Windows. CUPS (Linux y macOS) se basa en IPP; IPP Everywhere y AirPrint permiten imprimir sin controlador.
- Gestión: servidores de impresión, colas, cuotas, impresión segura con PIN o tarjeta (follow-me) y monitorización por SNMP.

### 3. Elementos de almacenamiento
| Dispositivo | Características clave |
| --- | --- |
| HDD (disco duro magnético) | Platos que giran (5400, 7200, 10 000 o 15 000 rpm) y cabezales. Tiempo de acceso = tiempo de búsqueda (mover el cabezal a la pista) + latencia rotacional (esperar a que el sector pase bajo el cabezal; de media, media vuelta: ≈ 4,17 ms a 7200 rpm) + transferencia |
| SSD (estado sólido) | Memoria flash NAND sin partes móviles: menor latencia, más resistente a golpes y menor consumo. Celdas SLC (1 bit), MLC (2), TLC (3) y QLC (4): más bits por celda = más capacidad pero menos durabilidad. Usa TRIM y nivelación de desgaste (wear leveling) |
| NVMe | PROTOCOLO de acceso a SSD sobre PCIe con hasta 64K colas de 64K comandos (frente a 1 cola de 32 en AHCI/SATA). No es un tipo de memoria |
| Formatos de SSD | 2,5" SATA, M.2 (SATA o NVMe; ranuras con llave B o M), U.2 en servidores, mSATA (antiguo) |
| Ópticos | CD 700 MB · DVD 4,7 GB (una capa) / 8,5 GB (doble) · Blu-ray 25 GB por capa (láser azul-violeta de 405 nm) |
| Cinta LTO | Copias de seguridad y archivo a largo plazo; LTO-9: 18 TB nativos (45 TB comprimidos); permite WORM y cifrado |
| Memorias USB y tarjetas | Flash; SD, SDHC (hasta 32 GB), SDXC (hasta 2 TB), microSD |

- RAID 0 (striping): reparte datos sin redundancia, mínimo 2 discos, NO tolera fallos. RAID 1 (espejo): mínimo 2, tolera la caída de un disco, capacidad útil 50 %.
- RAID 5: paridad distribuida, mínimo 3 discos, tolera el fallo de 1 disco, capacidad útil (n−1)·disco. RAID 6: doble paridad, mínimo 4, tolera 2 fallos, capacidad (n−2)·disco.
- RAID 10 (1+0): espejos agrupados en banda, mínimo 4 discos, alto rendimiento y tolera 1 fallo por espejo. El RAID no sustituye a la copia de seguridad.
- Sistemas de ficheros para soportes extraíbles: FAT32 (máximo 4 GiB por fichero), exFAT (sin ese límite, nativo en Windows y macOS) y NTFS.

### 4. Visualización y digitalización
| Resolución | Píxeles | Relación de aspecto |
| --- | --- | --- |
| HD (720p) | 1280 × 720 | 16:9 |
| Full HD (1080p) | 1920 × 1080 | 16:9 |
| WUXGA | 1920 × 1200 | 16:10 |
| QHD / 2K (1440p) | 2560 × 1440 | 16:9 |
| 4K UHD | 3840 × 2160 | 16:9 (DCI 4K de cine: 4096 × 2160) |
| 8K UHD | 7680 × 4320 | 16:9 |

- Paneles LCD: TN (rápido, peores ángulos y color), IPS (mejor color y ángulos de visión) y VA (mejor contraste). OLED: cada píxel emite su luz (negros puros, sin retroiluminación). Mini-LED: LCD con miles de zonas de retroiluminación. Tinta electrónica (e-ink): bajo consumo, lectores.
- Parámetros: tamaño en pulgadas (diagonal), densidad (ppp), tasa de refresco (Hz), tiempo de respuesta (ms), brillo (nits), contraste, profundidad de color y HDR.
- Escáneres: plano, con alimentador automático (ADF), de documentos dúplex, de rodillo y de libros. Sensores CCD (más calidad y profundidad de campo) y CIS (más compactos). Resolución óptica real frente a interpolada. El OCR convierte la imagen en texto.
- NTI de Digitalización de Documentos: resolución mínima de 200 píxeles por pulgada, tanto en blanco y negro como en color o escala de grises; formatos según la NTI de Catálogo de estándares; la imagen se acompaña de metadatos mínimos obligatorios y, si procede, de firma electrónica (copia auténtica).

### 5. Videoconferencia
- Componentes: cámara, micrófono y altavoces (o barra de videoconferencia), códec, red y, para varias salas, una MCU (Multipoint Control Unit) o un servidor en la nube que mezcla o reenvía los flujos (SFU).
- H.323 (UIT-T): familia de protocolos de videoconferencia sobre redes IP. Incluye H.225 (señalización de llamada y RAS con el gatekeeper), H.245 (control: negociación de capacidades y apertura de canales lógicos) y transporte RTP/RTCP.
- SIP (IETF, RFC 3261): protocolo de señalización de sesiones (inicio, modificación y fin), base de VoIP y de muchas plataformas. El medio viaja por RTP o SRTP (cifrado).
- WebRTC: videoconferencia en el navegador sin plugins; cifra siempre con DTLS-SRTP y atraviesa NAT con ICE, STUN y TURN.
- Códecs de vídeo: H.264/AVC, H.265/HEVC, VP8, VP9 y AV1. De audio: G.711, G.722 (banda ancha) y Opus.
- Seguridad: salas con contraseña o sala de espera, cifrado extremo a extremo cuando se trate información sensible, y cumplimiento del ENS en las soluciones corporativas.

### Trampas típicas del tribunal INAP
- NVMe es un PROTOCOLO sobre PCIe, no un tipo de memoria ni un conector (el conector suele ser M.2 o U.2).
- Latencia rotacional ≠ tiempo de búsqueda: la búsqueda mueve el cabezal; la latencia rotacional es la espera por el giro del plato.
- HDMI 2.1 = 48 Gbit/s; DisplayPort 2.1 = 80 Gbit/s; USB4 = 40 Gbit/s (USB4 v2: 80).
- Lightning es de Apple; USB-C es un CONECTOR, no una velocidad (puede ir a USB 2.0 o a USB4).
- RAID 5 tolera 1 fallo (mínimo 3 discos); RAID 6 tolera 2 (mínimo 4). RAID 0 no tolera ninguno.
- IPP usa el puerto 631; el 9100 es impresión RAW/JetDirect; LPD usa el 515.
- NTI de Digitalización: resolución mínima 200 ppp.
- H.245 es el protocolo de CONTROL de H.323 (negocia capacidades y canales lógicos); la señalización de llamada es H.225.

### Flashcards de memorización rápida
- **P:** Velocidad de USB 2.0 y de USB4 **R:** USB 2.0: 480 Mbit/s. USB4: 40 Gbit/s (USB4 v2: 80 Gbit/s).
- **P:** Ancho de banda de HDMI 2.1 **R:** 48 Gbit/s (4K a 120 Hz y 8K a 60 Hz).
- **P:** ¿Qué es el Internet Printing Protocol (IPP)? **R:** Protocolo estándar de impresión en red sobre HTTP (puerto TCP 631) para enviar y gestionar trabajos; base de CUPS y de la impresión sin controlador.
- **P:** Latencia rotacional de un HDD **R:** Tiempo que tarda el sector buscado en pasar bajo el cabezal por el giro del plato; de media, media vuelta (≈ 4,17 ms a 7200 rpm).
- **P:** ¿Qué es NVMe? **R:** Un protocolo de acceso a SSD sobre PCIe, con muchas colas paralelas y baja latencia.
- **P:** RAID 5: discos mínimos y fallos tolerados **R:** Mínimo 3 discos; tolera el fallo de 1. Capacidad útil (n−1) discos.
- **P:** Resolución 4K UHD **R:** 3840 × 2160 píxeles (16:9).
- **P:** Resolución mínima de la NTI de Digitalización **R:** 200 píxeles por pulgada (ppp), en B/N, color o escala de grises.
- **P:** Conector de Apple para carga y datos (hasta el iPhone 14) **R:** Lightning (8 pines). Desde el iPhone 15 se usa USB-C.
- **P:** Función de H.245 **R:** Protocolo de control de H.323: negociación de capacidades y apertura y cierre de canales lógicos multimedia.
- **P:** Panel LCD con mejor color y ángulos de visión **R:** IPS. TN es más rápido y barato; VA ofrece más contraste.
- **P:** Límite de tamaño de fichero en FAT32 **R:** 4 GiB por fichero. exFAT lo supera y es nativo en Windows y macOS.

### Preguntas oficiales reales INAP 2019-2025 (29 preguntas)
1. **[2025]** ¿Cuál de las siguientes características describe correctamente una unidad de estado sólido (SSD)?
   - **Respuesta correcta:** Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.
   - **Clave:** Pregunta oficial #25 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.».
2. **[2025]** ¿Cuál es el ancho de banda máximo de la especificación HDMI 2.1?
   - **Respuesta correcta:** 48 Gbps.
   - **Clave:** Pregunta oficial #26 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «48 Gbps.» (repasar Tema II.1 en el Manual).
3. **[2025]** ¿Cuántos fallos de dispositivo puede tolerar un conjunto RAID 5 sin pérdida de datos?
   - **Respuesta correcta:** Un fallo de dispositivo.
   - **Clave:** Pregunta oficial #27 (TAI LI 2025 modelo A). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
4. **[2025]** ¿Qué es el Internet Printing Protocol (IPP)?
   - **Respuesta correcta:** Una colección de estándares abiertos que define un protocolo de impresión en red de alto nivel.
   - **Clave:** Pregunta oficial #28 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Una colección de estándares abiertos que define un protocolo de impresión en red de alto nivel.».
5. **[2025]** ¿Qué es la latencia rotacional en los discos duros HDD?
   - **Respuesta correcta:** El tiempo medio que tarda la aguja en situarse en el sector físico deseado.
   - **Clave:** Pregunta oficial #23 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «El tiempo medio que tarda la aguja en situarse en el sector físico deseado.».
6. **[2025]** Respecto a los sistemas RAID, señale la respuesta INCORRECTA:
   - **Respuesta correcta:** RAID 6 es una variante de RAID 5 que implementa un doble sistema de paridad distribuida, lo que le permite funcionar con un mínimo de tres discos y tolerar el fallo simultáneo de hasta un solo disco.
   - **Clave:** Pregunta oficial #24 (TAI LI 2025 extraordinario). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
7. **[2024]** Señale cuál de las siguientes es un formato de interfaz SSD:
   - **Respuesta correcta:** M.2
   - **Clave:** Pregunta oficial #21 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «M.2».
8. **[2024]** Señale cuál es una resolución válida para una pantalla:
   - **Respuesta correcta:** WQHD - 2560 x 1440 píxeles.
   - **Clave:** Pregunta de reserva #1 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «WQHD - 2560 x 1440 píxeles.».
9. **[2023]** ¿Cuál de los siguientes es el nombre de un conector usado para carga y datos creado por el fabricante Apple?
   - **Respuesta correcta:** Lightning
   - **Clave:** Pregunta oficial #21 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Lightning».
10. **[2023]** ¿Cuál de las siguientes es una tecnología de almacenamiento en disco mediante bus serie?
   - **Respuesta correcta:** SATA
   - **Clave:** Pregunta oficial #27 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «SATA».
11. **[2023]** Respecto a la norma USB indique la respuesta INCORRECTA:
   - **Respuesta correcta:** USB Type-C es lo mismo que USB 3.1
   - **Clave:** Pregunta oficial #28 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «USB Type-C es lo mismo que USB 3.1».
12. **[2019]** Indique la velocidad máxima de transferencia del USB 4.0:
   - **Respuesta correcta:** Hasta 40 Gbps.
   - **Clave:** Pregunta oficial #26 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Hasta 40 Gbps.».
13. **[2019]** Indique cuál de las siguientes es una tecnología de interfaz hardware:
   - **Respuesta correcta:** Thunderbolt
   - **Clave:** Pregunta oficial #27 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Thunderbolt».
14. **[2019]** En relación con el almacenamiento, ¿qué es un SSD?
   - **Respuesta correcta:** Solid State Drive. Es un dispositivo de almacenamiento de datos que utiliza memoria no volátil.
   - **Clave:** Pregunta oficial #28 (TAI LI 2019). Clave: respuesta oficial verificada «Solid State Drive. Es un dispositivo de almacenamiento de datos que utiliza memoria no volátil.» (repasar Tema IV.5 en el Manual).
15. **[2018]** En cuanto a las características del formato de imagen JPEG original, señale la opción correcta:
   - **Respuesta correcta:** Ofrece flexibilidad para ajustar el grado de compresión de la imagen.
   - **Clave:** JPEG comprime con pérdidas y permite ajustar el grado de compresión (calidad). Admite millones de colores (24 bits) pero no transparencias.
16. **[2018]** Indique cuál de las siguientes afirmaciones, respecto a los distintos tipos de conexión, es correcta:
   - **Respuesta correcta:** FireWire sirve tanto para conectar videocámaras digitales como para conectar discos duros externos.
   - **Clave:** FireWire (IEEE 1394) se usa para videocámaras digitales y discos externos. HDMI es digital y eSATA conecta almacenamiento externo.
17. **[2018]** ¿Cuál de las siguientes respuestas NO es una interfaz de conexión válida para discos SSD?
   - **Respuesta correcta:** DVI
   - **Clave:** SAS, SATA y PCIe (NVMe) conectan discos SSD; DVI es una interfaz de vídeo.
18. **[2018]** La tecnología Thunderbolt 3 permite transferencias de datos de hasta:
   - **Respuesta correcta:** 40 Gbps.
   - **Clave:** Thunderbolt 3 alcanza 40 Gbit/s sobre conector USB-C.
19. **[2025]** ¿Cuál de las siguientes características describe correctamente una unidad de estado sólido (SSD)?
   - **Respuesta correcta:** Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.
20. **[2025]** En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?
   - **Respuesta correcta:** Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
21. **[2024]** Señale la respuesta correcta en relación con la digitalización de imágenes:
   - **Respuesta correcta:** La resolución del escáner se mide en puntos por pulgada (ppp) o píxeles por pulgada (ppi).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) La resolución del escáner se mide en puntos por pulgada (ppp) o píxeles por pulgada (ppi).
22. **[2022]** ¿Cuál de estos tipos de cable NO ofrece ningún tipo de apantallamiento?
   - **Respuesta correcta:** UTP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) UTP
23. **[2019]** ¿Cuál de los siguientes es un tipo de almacenamiento de datos volátil?
   - **Respuesta correcta:** Memoria de acceso aleatorio dinámico.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Memoria de acceso aleatorio dinámico.
24. **[2019]** Indique la velocidad máxima de transferencia del USB 4.0:
   - **Respuesta correcta:** Hasta 40 Gbps.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Hasta 40 Gbps.
25. **[2019]** En tecnologías de almacenamiento, el término SAS se corresponde con:
   - **Respuesta correcta:** Serial Attached SCSI.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Serial Attached SCSI.
26. **[2019]** En el contexto de HTML5, si queremos ocultar una parte de la pantalla hasta que un usuario haya hecho "log in", utilizaremos:
   - **Respuesta correcta:** El atributo hidden.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) El atributo hidden.
27. **[2018]** La especificación USB 3.2:
   - **Respuesta correcta:** a NOR b = 1
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) a NOR b = 1
28. **[2018]** En relación con las funciones lógicas básicas. Suponiendo que a=1 y b=1, ¿cuál de las siguientes sentencias es correcta?
   - **Respuesta correcta:** aXxXNORb=1
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) aXxXNORb=1
29. **[2018]** Cuál de los siguientes sistemas de archivos, especialmente diseñado para optimizar dispositivos con memorias SSD, es el sucesor de HFS+
   - **Respuesta correcta:** APFS
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) APFS

## Tema II.3: Tipos abstractos, estructuras de datos, ficheros, algoritmos y formatos

Tipos abstractos de datos, estructuras lineales (pilas, colas, listas) y no lineales (árboles y grafos), tablas hash, análisis de complejidad, algoritmos de búsqueda y ordenación, esquemas algorítmicos, organización de ficheros y formatos de información.

### Ideas clave para el examen
- Pila LIFO; cola FIFO. Un TAD no impone la implementación.
- Recorridos: preorden R-I-D, inorden I-R-D (ordenado en un ABB), postorden I-D-R.
- Árbol binario de h niveles: como máximo 2^h − 1 nodos.
- Quicksort O(n²) en el peor caso; mergesort y heapsort O(n log n); counting/radix/bucket, lineales.
- Dijkstra: caminos mínimos con pesos no negativos (voraz).
- CSV (RFC 4180) y JSON (RFC 8259); PDF/A prohíbe cifrado y JavaScript; AV1 es un códec abierto.

### Normativa y referencias oficiales
- RFC 4180 · Formato CSV (https://www.rfc-editor.org/rfc/rfc4180)
- RFC 8259 · Formato JSON (https://www.rfc-editor.org/rfc/rfc8259)
- NTI de Catálogo de estándares (Resolución de 2012, act. 2023) (https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Interoperabilidad_Inicio/pae_Normas_tecnicas_de_interoperabilidad.html)

### 1. Tipos abstractos de datos (TAD) y estructuras lineales
Un TAD define un conjunto de valores y las operaciones que se pueden hacer con ellos, con independencia de cómo se implementen (encapsulamiento y ocultación de la representación). Ejemplo: el TAD Cola se puede implementar con un vector circular o con una lista enlazada.

| Estructura | Política / acceso | Operaciones y coste |
| --- | --- | --- |
| Vector (array) | Acceso directo por índice; tamaño fijo y elementos contiguos | Acceso O(1); insertar en medio O(n) |
| Lista enlazada (simple, doble, circular) | Nodos con puntero al siguiente (y al anterior) | Insertar/borrar con referencia O(1); buscar O(n) |
| Pila (stack) | LIFO: el último en entrar es el primero en salir | push, pop, top/cima: O(1). Llamadas recursivas, deshacer, evaluar expresiones |
| Cola (queue) | FIFO: se inserta por el final y se extrae por el frente | encolar, desencolar: O(1). Colas de impresión, BFS |
| Bicola (deque) | Inserción y extracción por ambos extremos | O(1) en los extremos |
| Cola de prioridad | Sale primero el de mayor prioridad | Con montículo (heap): insertar y extraer O(log n) |

### 2. Árboles
- Conceptos: raíz, nodo hoja, grado (número de hijos), nivel (la raíz es el nivel 1, o 0 según el convenio que fije el enunciado) y altura.
- Árbol binario: cada nodo tiene como máximo 2 hijos. Máximo de nodos en el nivel k: 2^(k−1). Con h niveles (raíz = nivel 1): como máximo 2^h − 1 nodos (4 niveles → 15 nodos).
- Recorridos en profundidad: preorden (raíz → izquierdo → derecho), inorden (izquierdo → raíz → derecho; en un árbol binario de búsqueda devuelve los elementos ordenados) y postorden (izquierdo → derecho → raíz). En anchura: por niveles, usando una cola.
- Árbol binario de búsqueda (ABB): a la izquierda los menores y a la derecha los mayores. Búsqueda O(log n) si está equilibrado y O(n) si degenera en lista.
- AVL: equilibrado por altura; el factor de equilibrio de cada nodo es −1, 0 o +1 y se corrige con rotaciones simples o dobles.
- Rojo-negro: cada nodo es rojo o negro; la raíz y las hojas nulas son negras; un nodo rojo no puede tener hijos rojos; todos los caminos de un nodo a sus hojas tienen el mismo número de nodos negros. Garantiza altura O(log n) (Java TreeMap, C++ std::map).
- Árbol 2-3-4: nodos con 2, 3 o 4 hijos (1, 2 o 3 claves); todas las hojas están al mismo nivel; es equivalente a un rojo-negro.
- Árbol B de orden m: nodos con varias claves, todas las hojas al mismo nivel; minimiza los accesos a disco. Árbol B+: los datos solo están en las hojas, enlazadas entre sí para recorridos por rango. Son la base de los índices de los SGBD.
- Montículo (heap): árbol binario completo en el que cada padre es ≥ (max-heap) o ≤ (min-heap) que sus hijos. Trie: árbol de prefijos para cadenas (autocompletado).

### 3. Grafos y tablas hash
- Grafo G = (V, A): vértices y aristas; dirigido o no dirigido; ponderado; conexo; un DAG es un grafo dirigido acíclico.
- Representación: matriz de adyacencia (espacio O(V²), ideal para grafos densos) o listas de adyacencia (O(V + A), ideal para grafos dispersos).
- Recorridos: en anchura BFS (usa cola; da el camino más corto en número de aristas) y en profundidad DFS (usa pila o recursión).
- Caminos mínimos: Dijkstra (desde un vértice origen al resto, pesos NO negativos, voraz), Bellman-Ford (admite pesos negativos y detecta ciclos negativos) y Floyd-Warshall (entre todos los pares, programación dinámica).
- Árbol de expansión mínima: Prim y Kruskal (ambos voraces). Ordenación topológica: solo en DAG.
- Tabla hash: una función hash transforma la clave en una posición; acceso medio O(1). Colisiones: encadenamiento (listas por posición) o direccionamiento abierto (sondeo lineal, cuadrático o doble hash). El factor de carga mide su ocupación.

### 4. Algoritmos: complejidad, búsqueda y ordenación
La notación O grande expresa cómo crece el coste con el tamaño n. Orden de mejor a peor: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!). Búsqueda secuencial O(n); búsqueda binaria O(log n), pero exige el vector ORDENADO.

| Algoritmo | Caso medio | Peor caso | Estable / memoria |
| --- | --- | --- | --- |
| Burbuja | O(n²) | O(n²) | Estable; O(1) memoria |
| Inserción | O(n²) | O(n²) (mejor caso O(n) si ya está ordenado) | Estable; in situ |
| Selección | O(n²) | O(n²) | No estable; in situ |
| Shell | ≈ O(n^1,3) | Depende de la secuencia de saltos | No estable |
| Mergesort (mezcla) | O(n log n) | O(n log n) | Estable; necesita O(n) de memoria extra |
| Quicksort (rápido) | O(n log n) | O(n²) con mal pivote | No estable; in situ |
| Heapsort (montículo) | O(n log n) | O(n log n) | No estable; in situ |
| Counting, Radix, Bucket sort | O(n + k) | Tiempo LINEAL | No comparan elementos; requieren claves acotadas |

- Divide y vencerás: dividir el problema, resolver las partes y combinar (mergesort, quicksort, búsqueda binaria).
- Voraz (greedy): elige en cada paso la mejor opción local sin volver atrás (Dijkstra, Prim, Kruskal, cambio de monedas). No siempre da el óptimo global.
- Programación dinámica: guarda las soluciones de los subproblemas solapados (Floyd, mochila 0/1, Fibonacci con memoria).
- Vuelta atrás (backtracking): explora el árbol de soluciones y retrocede al llegar a un callejón sin salida (N reinas, sudoku). Ramificación y poda: igual, pero acota y descarta ramas que no mejoran la mejor solución.
- Recursividad: la función se llama a sí misma; necesita un caso base que detenga la recursión. Cada llamada ocupa la pila (riesgo de desbordamiento).

### 5. Organizaciones de ficheros
| Organización | Cómo se localiza un registro | Ventajas e inconvenientes |
| --- | --- | --- |
| Secuencial | Uno tras otro, en orden de grabación o de clave | Muy eficiente para procesos por lotes; búsqueda puntual lenta; altas en medio costosas |
| Relativa / directa (hash) | La posición se calcula a partir de la clave | Acceso directo muy rápido; colisiones y huecos |
| Indexada | Un índice clave → dirección | Acceso directo y por rango; mantener el índice tiene coste |
| Secuencial indexada (ISAM) | Fichero secuencial ordenado + índice + zona de desbordamiento | Admite acceso secuencial y directo; precisa reorganizaciones periódicas |

- Registro lógico (el que ve el programa) frente a registro físico o bloque (el que se lee del disco); el factor de bloqueo es el número de registros lógicos por bloque.
- Modos de acceso: secuencial (en orden) y directo o aleatorio (por posición o por clave).

### 6. Formatos de información y ficheros
| Formato | Claves para el examen |
| --- | --- |
| CSV (RFC 4180) | Registros separados por saltos de línea CRLF y campos por comas; la cabecera es opcional; los campos con comas, comillas dobles o saltos de línea van entre comillas dobles, y una comilla dentro del campo se escapa duplicándola ("") |
| JSON (RFC 8259) | Valores posibles: objeto, array, número, cadena, true, false y null. Los nombres van entre comillas dobles; no admite comentarios; entre sistemas abiertos debe codificarse en UTF-8 |
| XML / YAML | XML: etiquetas, validable con DTD o XSD. YAML: basado en sangrado, superconjunto de JSON (configuración, Kubernetes) |
| PDF (ISO 32000) y PDF/A (ISO 19005) | PDF/A para archivo a largo plazo: fuentes incrustadas y PROHÍBE cifrado, JavaScript, audio/vídeo y contenido externo. PDF/UA: accesible. PAdES: PDF firmado |
| ODF (ISO/IEC 26300) y OOXML (ISO/IEC 29500) | Formatos ofimáticos abiertos: .odt/.ods/.odp y .docx/.xlsx/.pptx |
| Imagen | JPEG (compresión con pérdida, fotografía), PNG (sin pérdida, con transparencia), GIF (256 colores, animación), TIFF (digitalización y archivo), SVG (vectorial en XML), WebP y AVIF |
| Audio | MP3 y AAC (con pérdida), FLAC (sin pérdida), WAV (sin comprimir), Opus (voz y música en tiempo real) |
| Vídeo | Contenedores: MP4, MKV, WebM. Códecs: H.264/AVC, H.265/HEVC, VP9 y AV1 (códec de vídeo abierto y sin regalías de la Alliance for Open Media, 2018) |
| Compresión y empaquetado | ZIP, 7z, gzip y bzip2 comprimen; tar solo empaqueta (tar.gz = empaqueta y comprime) |

### Trampas típicas del tribunal INAP
- Pila = LIFO; cola = FIFO. Una cola se puede implementar con un vector circular o con una lista: el TAD no impone la implementación.
- Preorden = raíz primero (R-I-D); inorden = raíz en medio; postorden = raíz al final.
- Árbol binario de 4 niveles (raíz = nivel 1): como máximo 2⁴ − 1 = 15 nodos.
- Quicksort es O(n²) en el peor caso; mergesort y heapsort garantizan O(n log n).
- Los únicos que ordenan en tiempo LINEAL son los no comparativos: counting sort, radix sort y bucket sort.
- Dijkstra no admite pesos negativos (para eso, Bellman-Ford).
- La búsqueda binaria exige datos ordenados.
- AV1 es un CÓDEC de vídeo (abierto), no un contenedor ni un formato de audio.
- JSON no tiene tipo «fecha» ni admite comentarios; true, false y null van en minúsculas.

### Flashcards de memorización rápida
- **P:** Recorrido raíz → subárbol izquierdo → subárbol derecho **R:** Preorden.
- **P:** Máximo de nodos de un árbol binario de 4 niveles (raíz = nivel 1) **R:** 2⁴ − 1 = 15 nodos.
- **P:** ¿Qué algoritmos ordenan en tiempo lineal? **R:** Los no basados en comparaciones: counting sort, radix sort y bucket sort (O(n + k)).
- **P:** Complejidad de quicksort en el peor caso **R:** O(n²). En el caso medio, O(n log n).
- **P:** Algoritmo de camino mínimo desde un origen con pesos no negativos **R:** Dijkstra (voraz). Con pesos negativos: Bellman-Ford. Todos los pares: Floyd-Warshall.
- **P:** Propiedad del árbol rojo-negro sobre los nodos rojos **R:** Un nodo rojo no puede tener hijos rojos; además, todos los caminos tienen el mismo número de nodos negros.
- **P:** Árbol 2-3-4 **R:** Nodos con 2, 3 o 4 hijos y todas las hojas al mismo nivel; equivale a un árbol rojo-negro.
- **P:** TAD Cola: política **R:** FIFO: se inserta por el final y se extrae por el frente.
- **P:** CSV (RFC 4180): ¿cómo se escribe una comilla dentro de un campo? **R:** El campo va entre comillas dobles y la comilla interior se duplica ("").
- **P:** Tipos de valor de JSON (RFC 8259) **R:** Objeto, array, número, cadena y los literales true, false y null.
- **P:** ¿Qué prohíbe PDF/A? **R:** Cifrado, JavaScript, audio/vídeo y dependencias externas; obliga a incrustar las fuentes.
- **P:** ¿Qué es AV1? **R:** Un códec de vídeo abierto y sin regalías de la Alliance for Open Media (2018).
- **P:** Esquema algorítmico de Prim, Kruskal y Dijkstra **R:** Voraz (greedy).

### Preguntas oficiales reales INAP 2019-2025 (29 preguntas)
1. **[2025]** En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta?
   - **Respuesta correcta:** Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.
   - **Clave:** Pregunta oficial #29 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos».
2. **[2025]** Según la definición estándar de JSON, RFC 8259, un valor JSON debe pertenecer a uno de estos tipos o literales. ¿Cuál es el conjunto correcto?
   - **Respuesta correcta:** object, array, number, string, true, false y null.
   - **Clave:** Pregunta oficial #30 (TAI LI 2025 modelo A). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
3. **[2025]** Señale la opción correcta en relación a los árboles rojo-negro:
   - **Respuesta correcta:** La raíz es un nodo negro.
   - **Clave:** Pregunta oficial #41 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «La raíz es un nodo negro.».
4. **[2025]** ¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?
   - **Respuesta correcta:** Radix.
   - **Clave:** Pregunta de reserva #4 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Radix.» (repasar Tema II.2 en el Manual).
5. **[2025]** Considerando el nodo raíz como nivel 1, ¿cuál es el número máximo de nodos en un árbol binario que tiene 4 niveles?
   - **Respuesta correcta:** 15
   - **Clave:** Pregunta oficial #26 (TAI LI 2025 extraordinario). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
6. **[2025]** Según el estándar JSON (RFC 8259), ¿cuál de las siguientes afirmaciones es correcta?
   - **Respuesta correcta:** Un objeto JSON es una colección no ordenada de pares nombre/valor.
   - **Clave:** Pregunta oficial #28 (TAI LI 2025 extraordinario). Clave: Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT.
7. **[2024]** Con respecto a los árboles 2-3-4, señale la respuesta correcta:
   - **Respuesta correcta:** Los nodos pueden tener 2, 3 o 4 hijos (2-nodo, 3-nodo o 4-nodo).
   - **Clave:** Pregunta oficial #23 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Los nodos pueden tener 2, 3 o 4 hijos (2-nodo, 3-nodo o 4-nodo).» (repasar Tema II.1 en el Manual).
8. **[2024]** Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Cola:
   - **Respuesta correcta:** Se pude implementar usando una estructura dinámica.
   - **Clave:** Pregunta oficial #24 (TAI LI 2024 modelo A). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
9. **[2024]** Señale la respuesta INCORRECTA acerca de los tipos abstractos de datos (TAD):
   - **Respuesta correcta:** En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class).
   - **Clave:** Pregunta oficial #25 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class» (repasar Tema III.2 en el Manual).
10. **[2023]** En teoría de grafos, el algoritmo para la determinación del camino más corto, dado un vértice origen, hacia el resto de los vértices en un grafo que tiene pesos en cada arista se denomina:
   - **Respuesta correcta:** Algoritmo de Dijkstra.
   - **Clave:** Pregunta oficial #29 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Algoritmo de Dijkstra.» (repasar Tema II.2 en el Manual).
11. **[2023]** Con respecto a los estándares PDF, señale que afirmación NO es correcta:
   - **Respuesta correcta:** PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.
   - **Clave:** Pregunta oficial #30 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas pa» (repasar Tema III.8 en el Manual).
12. **[2019]** AV1 es un:
   - **Respuesta correcta:** Nuevo códec de vídeo.
   - **Clave:** Pregunta oficial #29 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Nuevo códec de vídeo.».
13. **[2019]** Si un árbol binario lo recorremos siguiendo el orden siguiente: raíz, subárbol izquierdo, subárbol derecho, ¿cuál de los siguientes tipos de recorrido estamos utilizando?
   - **Respuesta correcta:** Preorden
   - **Clave:** Pregunta oficial #30 (TAI LI 2019). Clave: Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso.
14. **[2018]** Dado un árbol binario no vacío, ¿cómo se denomina el recorrido que primero recorre el sub-árbol izquierdo, luego la raíz y, por último, el sub-árbol derecho?
   - **Respuesta correcta:** Recorrido INORDEN.
   - **Clave:** Inorden: subárbol izquierdo, raíz y subárbol derecho. En un árbol binario de búsqueda devuelve los elementos ordenados.
15. **[2018]** ¿Cuál es el grado de un árbol binario lleno de 15 nodos?
   - **Respuesta correcta:** 2
   - **Clave:** El grado de un árbol es el máximo número de hijos de sus nodos; en un árbol binario, 2.
16. **[2018]** En relación a las estructuras de datos, señale la INCORRECTA:
   - **Respuesta correcta:** Los vectores no son estructuras de datos contiguas.
   - **Clave:** Los vectores (arrays) sí son estructuras de datos contiguas en memoria.
17. **[2025]** En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta?
   - **Respuesta correcta:** Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.
18. **[2025]** Según la definición estándar de JSON, RFC 8259, un valor JSON debe pertenecer a uno de estos tipos o literales. ¿Cuál es el conjunto correcto?
   - **Respuesta correcta:** object, array, number, string, true, false y null.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) object, array, number, string, true, false y null.
19. **[2025]** ¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?
   - **Respuesta correcta:** Radix.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Radix.
20. **[2024]** Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Pila:
   - **Respuesta correcta:** Se puede implementar usando arrays.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Se puede implementar usando arrays.
21. **[2024]** Señale la respuesta INCORRECTA acerca de los tipos abstractos de datos (TAD):
   - **Respuesta correcta:** En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class).
22. **[2022]** Cuál es la respuesta correcta con respecto al formato de imagen JPG:
   - **Respuesta correcta:** Es un estándar internacional.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Es un estándar internacional.
23. **[2022]** Cuál de las siguientes afirmaciones NO es correcta:
   - **Respuesta correcta:** En una lista simple enlazada el primer y el último nodo están unidos juntos.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) En una lista simple enlazada el primer y el último nodo están unidos juntos.
24. **[2022]** OpenDocument V.1.0 (ODF) fue aprobado por las organizaciones ISO e IEC como estándar internacional:
   - **Respuesta correcta:** ISO/IEC 26300:2006
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) ISO/IEC 26300:2006
25. **[2022]** Con respecto a los estándares PDF, señale qué afirmación NO es correcta:
   - **Respuesta correcta:** PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.
26. **[2019]** Si un árbol binario lo recorremos siguiendo el orden siguiente: raíz, subárbol izquierdo, subárbol derecho, ¿cuál de los siguientes tipos de recorrido estamos utilizando?
   - **Respuesta correcta:** Preorden
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Preorden
27. **[2019]** El algoritmo de ordenación que consiste en comparar pares de elementos adyacentes e intercambiarlos entre sí, si no están en orden, hasta que todo el conjunto de elementos se encuentre ordenado, es conocido como:
   - **Respuesta correcta:** Burbuja
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Burbuja
28. **[2018]** En relación a la teoría de grafos, indique la afirmación correcta:
   - **Respuesta correcta:** El grado de un nodo es el número de aristas que inciden a ese nodo.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) El grado de un nodo es el número de aristas que inciden a ese nodo.
29. **[2018]** Un algoritmo de ordenación cuyo funcionamiento se basa en la elección de un elemento llamado pivote es:
   - **Respuesta correcta:** Quicksort.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Quicksort.

## Tema II.4: Sistemas operativos: Windows, Unix/Linux y móviles

Funciones y elementos de un sistema operativo, gestión de procesos e hilos, concurrencia e interbloqueo, planificación, memoria virtual y sistemas de ficheros. Particularidades de Windows, Unix/Linux, macOS y de los sistemas para móviles (Android, iOS).

### Ideas clave para el examen
- El PCB guarda la información de cada proceso (PID, estado, PC, registros…).
- Round Robin: quantum de CPU rotatorio y expulsivo.
- Interbloqueo: exclusión mutua, retención y espera, no expulsión y espera circular (Coffman).
- Linux: /etc configuración, /var/log registros; mv renombra; permisos r=4, w=2, x=1.
- Android: núcleo Linux, ART y ficheros .dex; iOS: XNU y sandboxing.
- exFAT: soportes grandes en Windows y macOS; FAT32 limita los ficheros a 4 GiB.

### Normativa y referencias oficiales
- POSIX · IEEE Std 1003.1 (https://pubs.opengroup.org/onlinepubs/9799919799/)
- Filesystem Hierarchy Standard 3.0 (https://refspecs.linuxfoundation.org/fhs.shtml)
- Android · arquitectura de la plataforma (https://developer.android.com/guide/platform)

### 1. Concepto, funciones y elementos constitutivos
El sistema operativo gestiona los recursos del equipo (CPU, memoria, E/S, ficheros) y ofrece una interfaz a usuarios y programas. Funciona en dos modos: núcleo o supervisor (acceso total al hardware) y usuario (restringido). Los programas piden servicios al núcleo mediante llamadas al sistema.

| Tipo de núcleo (kernel) | Descripción | Ejemplos |
| --- | --- | --- |
| Monolítico | Todos los servicios (drivers, ficheros, red) se ejecutan en modo núcleo; rápido pero menos aislado | Linux (con módulos cargables), Unix clásicos |
| Microkernel | Núcleo mínimo (IPC, planificación, memoria); el resto, como servidores en modo usuario | Minix, QNX, seL4 |
| Híbrido | Mezcla de ambos | Windows NT (Windows 10/11, Server), XNU de macOS e iOS |

- Funciones del kernel: gestión de procesos y planificación, gestión de memoria, controladores de E/S, sistema de ficheros, comunicación entre procesos (IPC), red y seguridad.
- Shell o intérprete de órdenes: interfaz de texto (bash, zsh, PowerShell, cmd). La interfaz gráfica es otra capa (GNOME, KDE, el Explorador de Windows).
- Clasificación: monousuario/multiusuario, monotarea/multitarea, de tiempo real, distribuidos, embebidos y móviles.

### 2. Procesos, hilos y concurrencia
- Proceso: programa en ejecución con su propio espacio de direcciones. Estados: nuevo → listo → en ejecución → bloqueado (esperando E/S) → terminado.
- PCB (bloque de control de proceso): estructura del SO con toda la información de un proceso: PID, estado, contador de programa, registros, prioridad, memoria asignada, ficheros abiertos y E/S. Se guarda y se restaura en cada cambio de contexto.
- Hilo (thread): unidad de ejecución dentro de un proceso; los hilos de un mismo proceso comparten memoria y recursos. El multihilo permite que un proceso ejecute varias tareas de forma concurrente.
- Sección crítica y exclusión mutua: semáforos (Dijkstra, operaciones P/wait y V/signal), mutex, monitores y variables de condición. Problemas clásicos: productor-consumidor, lectores-escritores, filósofos comensales.
- Interbloqueo (deadlock): exige las 4 condiciones de Coffman a la vez: exclusión mutua, retención y espera, no expulsión (no apropiación) y espera circular. Estrategias: prevención (romper una condición), evitación (algoritmo del banquero), detección y recuperación, o ignorarlo («algoritmo del avestruz»).
- Inanición (starvation): un proceso nunca obtiene el recurso; se soluciona con envejecimiento (aging).

### 3. Planificación de la CPU
| Algoritmo | Funcionamiento | Observaciones |
| --- | --- | --- |
| FCFS / FIFO | Por orden de llegada; no expulsivo | Simple; sufre efecto convoy |
| SJF | Primero el trabajo más corto; no expulsivo | Tiempo medio de espera mínimo; inanición de los largos |
| SRTF | Versión expulsiva de SJF (menor tiempo restante) | Requiere estimar duraciones |
| Round Robin (turno rotatorio) | Cada proceso recibe un QUANTUM de CPU; al agotarlo vuelve al final de la cola | Expulsivo; propio de sistemas de tiempo compartido. Quantum muy pequeño = demasiados cambios de contexto |
| Prioridades | Se ejecuta el de mayor prioridad (expulsivo o no) | Inanición → envejecimiento |
| Colas multinivel (con realimentación) | Varias colas con distintas políticas; los procesos pueden cambiar de cola | Lo usan los SO de propósito general |

### 4. Memoria y sistemas de ficheros
- Memoria virtual: cada proceso ve un espacio de direcciones propio y mayor que la RAM física; la MMU traduce direcciones lógicas a físicas y la TLB es la caché de esa traducción.
- Paginación: páginas lógicas de tamaño fijo en marcos físicos; elimina la fragmentación externa (puede haber interna). Segmentación: segmentos de tamaño variable con significado lógico (código, datos, pila).
- Algoritmos de reemplazo de páginas: FIFO (sufre la anomalía de Belady: más marcos pueden dar más fallos), LRU (la menos usada recientemente), reloj o segunda oportunidad y Óptimo (teórico). Hiperpaginación (thrashing): el sistema pasa más tiempo paginando que ejecutando.
- Sistemas de ficheros: FAT32 (ficheros de hasta 4 GiB), exFAT (soportes extraíbles grandes, nativo en Windows y macOS), NTFS (journaling, ACL, cifrado EFS, compresión, cuotas), ReFS (servidores Windows), ext4, XFS y Btrfs (Linux), ZFS y APFS (macOS, iOS; instantáneas y cifrado).

### 5. Sistemas Windows
- Familia NT de núcleo híbrido. Cliente: Windows 10 (fin de soporte el 14-10-2025, salvo ESU) y Windows 11 (requiere UEFI con Secure Boot y TPM 2.0). Servidor: Windows Server 2019, 2022 y 2025.
- Ediciones de Windows 11: Home, Pro, Enterprise, Education. Pro/Enterprise añaden unión a dominio, BitLocker completo, Hyper-V y directivas de grupo.
- Registro de Windows: base de datos jerárquica de configuración (HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER, HKEY_CLASSES_ROOT, HKEY_USERS, HKEY_CURRENT_CONFIG).
- Servicios (services.msc), Administrador de tareas, Visor de eventos, consola MMC, PowerShell (cmdlets verbo-sustantivo: Get-Service, Get-Process) y Windows Terminal. La administración avanzada (Active Directory, GPO, sfc, DISM) se estudia en el tema IV.1.

### 6. Sistemas Unix y Linux
- Unix nació en 1969 en los Bell Labs (Ken Thompson y Dennis Ritchie; reescrito en C en 1973). Linux es un núcleo creado por Linus Torvalds en 1991 (licencia GPLv2); junto con las herramientas GNU forma GNU/Linux. POSIX estandariza la interfaz.
- Distribuciones: Debian, Ubuntu (paquetes .deb, gestor apt), Red Hat Enterprise Linux, Fedora, Rocky y Alma (.rpm, gestor dnf/yum), SUSE (zypper).
- Jerarquía FHS: / (raíz), /bin y /sbin (binarios), /etc (ficheros de configuración del sistema), /home (usuarios), /root (administrador), /var (datos variables: /var/log para registros), /tmp (temporales), /usr (programas y bibliotecas), /boot (arranque), /dev (dispositivos), /proc y /sys (sistemas de ficheros virtuales del kernel), /opt (software adicional), /mnt y /media (montajes).
- Todo es un fichero: también los dispositivos. Permisos u/g/o con r=4, w=2, x=1 (754 = rwxr-xr--); especiales SUID (4), SGID (2) y sticky bit (1, en /tmp).
- Órdenes básicas: ls, cd, pwd, cp, mv (mover y también RENOMBRAR: mv PAGOS RECIBOS), rm, mkdir, cat, less, grep, find, ps, top, kill, chmod, chown, df, du. El arranque y los servicios los gestiona systemd (systemctl) en la mayoría de distribuciones.
- macOS es un Unix certificado con núcleo XNU (Darwin). Versiones recientes: 13 Ventura, 14 Sonoma, 15 Sequoia y, desde 2025, macOS 26 Tahoe (Apple numera todos sus sistemas por el año).

### 7. Sistemas operativos para dispositivos móviles
| Aspecto | Android | iOS / iPadOS |
| --- | --- | --- |
| Núcleo | Linux (modificado) | XNU (Darwin), el mismo de macOS |
| Ejecución de apps | ART (Android Runtime) desde Android 5.0; sustituyó a la máquina virtual Dalvik. Bytecode en ficheros .dex (Dalvik Executable) | Código nativo compilado (Swift, Objective-C) |
| Paquetes y tiendas | APK y AAB (Android App Bundle); Google Play y otras tiendas | IPA; App Store (y tiendas alternativas en la UE por la DMA) |
| Arquitectura | Kernel Linux → HAL (capa de abstracción del hardware) → bibliotecas nativas y ART → framework Java/Kotlin → apps | Core OS → Core Services → Media → Cocoa Touch |
| Seguridad | Sandbox por UID de Linux, SELinux, permisos en tiempo de ejecución, cifrado basado en ficheros | Sandboxing de apps (cada app solo accede a sus propios recursos), firma de código, Secure Enclave, cifrado de datos |
| Desarrollo | Android SDK (Java/Kotlin); NDK para código nativo C/C++ | Xcode, Swift/SwiftUI |

- Capas de personalización de Android: One UI (Samsung), HyperOS y antes MIUI (Xiaomi), OxygenOS (OnePlus), ColorOS (Oppo), EMUI (Huawei). Pixel UI es la de Google.
- Gestión corporativa de móviles mediante MDM/UEM (Intune, Workspace ONE, Jamf, Apple Business/School Manager) y modelos BYOD, COPE y COBO (tema IV.4).

### Trampas típicas del tribunal INAP
- El PCB es la estructura de datos que contiene la información de cada proceso.
- Round Robin es el planificador del quantum; es expulsivo.
- Las 4 condiciones de Coffman deben darse A LA VEZ para que haya interbloqueo.
- FIFO de reemplazo de páginas sufre la anomalía de Belady; LRU no.
- En Linux, renombrar un fichero es mv (no existe la orden «rename» estándar POSIX con esa sintaxis).
- /etc guarda la CONFIGURACIÓN del sistema; los registros están en /var/log.
- Android usa el kernel LINUX; iOS usa XNU. Los ejecutables Dalvik tienen extensión .dex.
- exFAT es el formato nativo de Windows y macOS para unidades grandes; FAT32 limita los ficheros a 4 GiB.

### Flashcards de memorización rápida
- **P:** ¿Qué es el PCB? **R:** Bloque de control de proceso: estructura con PID, estado, contador de programa, registros, memoria y E/S de un proceso.
- **P:** Planificador que asigna un quantum de CPU de forma rotatoria **R:** Round Robin (expulsivo).
- **P:** Condiciones de Coffman **R:** Exclusión mutua, retención y espera, no expulsión y espera circular.
- **P:** Algoritmo para evitar el interbloqueo **R:** Algoritmo del banquero (Dijkstra).
- **P:** Anomalía de Belady **R:** Con reemplazo FIFO, aumentar los marcos puede aumentar los fallos de página.
- **P:** Contenido del directorio /etc **R:** Ficheros de configuración del sistema y de los servicios.
- **P:** Renombrar en Linux el fichero PAGOS como RECIBOS **R:** mv PAGOS RECIBOS
- **P:** Núcleo de Android y de iOS **R:** Android: Linux. iOS: XNU (Darwin).
- **P:** Extensión de los ejecutables Dalvik **R:** .dex (Dalvik Executable). Hoy los ejecuta ART.
- **P:** ¿Para qué sirve el Android NDK? **R:** Para desarrollar partes de la app en código nativo C/C++.
- **P:** Tipo de núcleo de Windows NT **R:** Híbrido.
- **P:** Requisitos de seguridad de hardware de Windows 11 **R:** UEFI con Secure Boot y TPM 2.0.
- **P:** Versión de macOS de 2025 **R:** macOS 26 Tahoe (Apple numera por año).

### Preguntas oficiales reales INAP 2019-2025 (39 preguntas)
1. **[2025]** ¿Cuál es el kernel sobre el que se basa Android?
   - **Respuesta correcta:** Kernel de Linux.
   - **Clave:** Pregunta oficial #31 (TAI LI 2025 modelo A). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
2. **[2025]** En el contexto de iOS, ¿cómo se denomina la técnica que garantiza que las aplicaciones solo accedan a sus propios recursos y datos, mejorando la seguridad del sistema?
   - **Respuesta correcta:** Sandboxing.
   - **Clave:** Pregunta oficial #32 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Sandboxing.» (repasar Tema II.3 en el Manual).
3. **[2025]** ¿Qué formato de disco se puede usar de manera nativa tanto en sistemas operativos Windows, en volúmenes de más de 32 GB, como en macOS Tahoe?
   - **Respuesta correcta:** ExFAT
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) ExFAT
4. **[2025]** ¿Cuál de los siguientes algoritmos de planificación de CPU asigna un quantum de tiempo de CPU a cada proceso?
   - **Respuesta correcta:** Round Robin.
   - **Clave:** Pregunta oficial #25 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
5. **[2025]** ¿Qué es Active Directory Domain Services (AD DS) en el ecosistema Windows Server?
   - **Respuesta correcta:** Un servicio que almacena información sobre los objetos de la red y facilita a los administradores y usuarios la búsqueda y uso.
   - **Clave:** Pregunta oficial #27 (TAI LI 2025 extraordinario). Clave: Adm. SO: Linux /etc/shadow (hashes), /etc/fstab (montaje), systemd (systemctl); Windows AD DS, GPO (LSDOU), WSUS y PowerShell.
6. **[2025]** En un sistema Linux, el directorio /etc contiene:
   - **Respuesta correcta:** Los ficheros de configuración del sistema.
   - **Clave:** Pregunta oficial #29 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Los ficheros de configuración del sistema.».
7. **[2025]** En Linux si queremos renombrar el archivo denominado "PAGOS" con el nuevo nombre "RECIBOS", ejecutaremos el comando:
   - **Respuesta correcta:** mv PAGOS RECIBOS
   - **Clave:** Pregunta oficial #30 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «mv PAGOS RECIBOS».
8. **[2025]** El framework de Wi-Fi en Android 14 y superior tiene tres HAL de Wi-Fi. Señale cuál es uno de ellos:
   - **Respuesta correcta:** HAL de Hostapd.
   - **Clave:** Pregunta oficial #31 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
9. **[2025]** Dentro de los elementos constitutivos de un sistema operativo, ¿cómo se denomina a la estructura de datos que contiene información sobre un proceso?
   - **Respuesta correcta:** Bloque de control de proceso.
   - **Clave:** Pregunta oficial #32 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Bloque de control de proceso.».
10. **[2025]** En el sistema operativo Android, ¿qué extensión tienen los archivos ejecutables Dalvik?
   - **Respuesta correcta:** .dex
   - **Clave:** Pregunta de reserva #1 (TAI LI 2025 extraordinario). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
11. **[2024]** ¿Cuál es la función del kernel en un sistema operativo Unix/Linux?
   - **Respuesta correcta:** Controlar los procesos, la memoria y la administración de dispositivos.
   - **Clave:** Pregunta oficial #26 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Controlar los procesos, la memoria y la administración de dispositivos.» (repasar Tema II.3 en el Manual).
12. **[2024]** Señale la respuesta INCORRECTA. Android NDK:
   - **Respuesta correcta:** No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
   - **Clave:** Pregunta oficial #27 (TAI LI 2024 modelo A). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
13. **[2024]** ¿Cuál de los siguientes conceptos permite que un proceso ejecute múltiples tareas de manera simultánea o concurrente en un sistema operativo?
   - **Respuesta correcta:** Hilos.
   - **Clave:** Pregunta oficial #55 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Hilos.» (repasar Tema II.3 en el Manual).
14. **[2023]** ¿Cuál de las versiones siguientes es la más reciente del sistema operativo macOS?
   - **Respuesta correcta:** macOS Ventura
   - **Clave:** Pregunta oficial #31 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «macOS Ventura».
15. **[2023]** Cuál de las siguientes afirmaciones NO es correcta:
   - **Respuesta correcta:** En Windows de 64 bits se admiten llamadas a procedimientos remotos (RPC) entre procesos de 64 y 32 bits solo en el mismo equipo.
   - **Clave:** Pregunta oficial #32 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «En Windows de 64 bits se admiten llamadas a procedimientos remotos (RPC) entre procesos de 64 y 32 bits solo e».
16. **[2023]** Señale la respuesta INCORRECTA sobre el kernel de un Sistema Operativo:
   - **Respuesta correcta:** Es el núcleo del procesador.
   - **Clave:** Pregunta oficial #61 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Es el núcleo del procesador.» (repasar Tema II.3 en el Manual).
17. **[2023]** En un sistema UNIX, cuál es la respuesta INCORRECTA:
   - **Respuesta correcta:** El proceso init se refiere al proceso de arranque de un usuario.
   - **Clave:** Pregunta oficial #62 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «El proceso init se refiere al proceso de arranque de un usuario.».
18. **[2023]** Dentro de los dispositivos Android, es posible encontrar un gran número de capas de personalización. Señale cuál NO es una de ellas:
   - **Respuesta correcta:** PenPoint OS
   - **Clave:** Pregunta de reserva #2 (TAI LI 2023 (OEP 2020-2022)). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
19. **[2018]** Indique cuál de las siguientes opciones NO corresponde con un identificador vinculado a información sobre un proceso en Linux:
   - **Respuesta correcta:** TPID: identificador del hilo (thread) del proceso.
   - **Clave:** Según la plantilla oficial, «TPID» no es un identificador de proceso. Linux usa PID, PPID, UID/GID y TID para los hilos.
20. **[2018]** En un sistema operativo, indique el scheduler que decide qué proceso entra en el procesador para su ejecución:
   - **Respuesta correcta:** Short term scheduler.
   - **Clave:** El planificador a corto plazo (dispatcher) elige qué proceso listo pasa a la CPU; el de largo plazo admite trabajos y el de medio plazo gestiona la suspensión.
21. **[2018]** La versión Pie de Android se corresponde con la versión:
   - **Respuesta correcta:** 9.0
   - **Clave:** Android 9 se llamó Pie (2018). Android 8 fue Oreo y Android 7, Nougat.
22. **[2025]** ¿Cuál es el kernel sobre el que se basa Android?
   - **Respuesta correcta:** Kernel de Linux.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Kernel de Linux.
23. **[2025]** En el sistema operativo Linux, ¿cuál es la función principal del comando chmod?
   - **Respuesta correcta:** Cambiar los permisos de acceso de un archivo o directorio.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Cambiar los permisos de acceso de un archivo o directorio.
24. **[2024]** Señale la respuesta INCORRECTA sobre el lenguaje Swift:
   - **Respuesta correcta:** Se utiliza exclusivamente para la construcción de aplicaciones para iOS.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Se utiliza exclusivamente para la construcción de aplicaciones para iOS.
25. **[2024]** Señale la respuesta INCORRECTA. Android NDK:
   - **Respuesta correcta:** No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
26. **[2024]** Señale la opción correcta sobre la arquitectura de servicios web REST:
   - **Respuesta correcta:** En la arquitectura REST, el servicio no almacena información sobre el estado del cliente entre peticiones.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) En la arquitectura REST, el servicio no almacena información sobre el estado del cliente entre peticiones.
27. **[2024]** En sistemas operativos, cuando hablamos de Registro de Instrucción, ¿a qué nos estamos refiriendo?
   - **Respuesta correcta:** Al registro que contiene la última instrucción leída.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Al registro que contiene la última instrucción leída.
28. **[2022]** Entre las funciones de un Sistema Operativo NO se encuentra:
   - **Respuesta correcta:** Constituir el conjunto de software y hardware necesario para el funcionamiento del ordenador.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Constituir el conjunto de software y hardware necesario para el funcionamiento del ordenador.
29. **[2022]** ¿Cuál de los siguientes NO es un algoritmo de planificación utilizado en sistemas Windows y Linux?
   - **Respuesta correcta:** Algoritmo de agrupación
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Algoritmo de agrupación
30. **[2019]** ¿En Linux, qué tipo de proceso se corresponde con la característica de que, habiendo concluido, aún está presente en la tabla de procesos?
   - **Respuesta correcta:** Proceso zombie.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Proceso zombie.
31. **[2019]** En un entorno UNIX, tenemos los permisos "rwxr-x-r–" sobre un determinado fichero. ¿Qué acción o acciones puede hacer un usuario del grupo del propietario del fichero?
   - **Respuesta correcta:** Sólo leer y ejecutar.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Sólo leer y ejecutar.
32. **[2019]** ¿Qué comando se debe ejecutar para mostrar un listado de los servicios en ejecución en un ordenador con sistema operativo Windows 10?
   - **Respuesta correcta:** Net start
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Net start
33. **[2018]** La práctica de las notificaciones por medios electrónicos se realizará:
   - **Respuesta correcta:** Mediante comparecencia en la sede electrónica de la Administración, a través de la dirección electrónica habilitada única o mediante ambos sistemas.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Mediante comparecencia en la sede electrónica de la Administración, a través de la dirección electrónica habilitada única o mediante ambos sistemas.
34. **[2018]** Señale cuál de los siguientes formatos de archivo de configuración de inicialización de Windows 10:
   - **Respuesta correcta:** .ini
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) .ini
35. **[2018]** En Linux, el directorio /boot:
   - **Respuesta correcta:** Es el directorio que incluye todos los ejecutables y archivos necesarios en el proceso de arranque del sistema.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Es el directorio que incluye todos los ejecutables y archivos necesarios en el proceso de arranque del sistema.
36. **[2018]** La utilidad del comando 'tail' en UNIX es:
   - **Respuesta correcta:** Permite ver las últimas líneas de un fichero.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Permite ver las últimas líneas de un fichero.
37. **[2018]** La versión Pie de Android se corresponde con la versión:
   - **Respuesta correcta:** 9.0
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) 9.0
38. **[2018]** Respecto a la descomposición en niveles de un DFD podemos decir que:
   - **Respuesta correcta:** El diagrama de contexto es el nivel más alto y delimita la frontera entre el sistema y el mundo exterior.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) El diagrama de contexto es el nivel más alto y delimita la frontera entre el sistema y el mundo exterior.
39. **[2018]** El estándar de accesibilidad para productos y servicios TIC que aplica a las Administraciones Públicas españolas es:
   - **Respuesta correcta:** UNE-EN 301549:2019
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) UNE-EN 301549:2019

## Tema II.5: Sistemas de gestión de bases de datos relacionales, orientados a objetos y NoSQL

Qué es un SGBD, sus objetivos, la arquitectura ANSI/SPARC de tres niveles y sus componentes; transacciones ACID y niveles de aislamiento; modelo relacional; bases de datos orientadas a objetos (manifiesto, OID, ODMG/OQL) y objeto-relacionales; y bases de datos NoSQL (CAP, BASE y sus cuatro familias).

### Ideas clave para el examen
- ACID: atomicidad, consistencia, aislamiento y durabilidad.
- ANSI/SPARC: niveles externo, conceptual e interno (independencia lógica y física).
- Grado = número de columnas; cardinalidad = número de filas.
- OID: generado por el sistema, único, inmutable e independiente de los valores.
- ODMG: ODL y OQL; colecciones set, bag, list, array y dictionary (struct no es colección).
- NoSQL: clave-valor (Redis), documental (MongoDB), columnar (Cassandra) y grafos (Neo4j con Cypher). CAP y BASE.

### Normativa y referencias oficiales
- E. F. Codd (1970): A Relational Model of Data for Large Shared Data Banks (https://dl.acm.org/doi/10.1145/362384.362685)
- ODMG 3.0 · Object Data Standard (https://www.odbms.org/odmg-standard/)
- ISO/IEC 9075 (SQL) e ISO/IEC 39075:2024 (GQL)

### 1. SGBD: objetivos, arquitectura y componentes
Un sistema gestor de bases de datos (SGBD) es el software que permite definir, crear, mantener y consultar una base de datos controlando el acceso concurrente, la integridad, la seguridad y la recuperación ante fallos.

- Objetivos: independencia de los datos (física: cambiar el almacenamiento sin afectar al esquema; lógica: cambiar el esquema conceptual sin afectar a las aplicaciones), integridad, seguridad, concurrencia, recuperación, redundancia controlada y acceso eficiente.
- Arquitectura ANSI/SPARC de tres niveles: externo (vistas de cada usuario), conceptual (esquema lógico global) e interno (almacenamiento físico). Las correspondencias entre niveles dan la independencia de datos.
- Lenguajes: DDL (definición: CREATE, ALTER, DROP), DML (manipulación: SELECT, INSERT, UPDATE, DELETE) y DCL (control: GRANT, REVOKE); TCL (COMMIT, ROLLBACK).
- Componentes: diccionario de datos o catálogo (metadatos: tablas, columnas, usuarios, privilegios), procesador y optimizador de consultas (plan de ejecución), gestor de transacciones, gestor de concurrencia (bloqueos o MVCC), gestor de recuperación (registro o log, puntos de control, rehacer/deshacer), gestor de almacenamiento y búferes, y gestor de seguridad y autorización.
- Evolución de modelos: jerárquico (IMS de IBM), en red (CODASYL), relacional (Codd, 1970), orientado a objetos, objeto-relacional, NoSQL y NewSQL.

### 2. Transacciones: ACID y aislamiento
| Propiedad ACID | Significado |
| --- | --- |
| Atomicidad | La transacción se ejecuta entera o no se ejecuta (todo o nada) |
| Consistencia | Lleva la base de datos de un estado válido a otro válido, respetando las restricciones |
| Aislamiento (Isolation) | Las transacciones concurrentes no interfieren entre sí |
| Durabilidad | Una vez confirmada (COMMIT), el cambio persiste aunque falle el sistema |

- Niveles de aislamiento de SQL (de menor a mayor): READ UNCOMMITTED (permite lecturas sucias), READ COMMITTED (evita lecturas sucias), REPEATABLE READ (evita además lecturas no repetibles) y SERIALIZABLE (evita también los fantasmas).
- Anomalías: lectura sucia (leer datos no confirmados), lectura no repetible (el mismo dato cambia entre dos lecturas) y fantasma (aparecen o desaparecen filas que cumplen la condición).
- Control de concurrencia: bloqueo en dos fases (2PL), bloqueos compartidos y exclusivos, marcas de tiempo y MVCC (multiversión: PostgreSQL, Oracle). Los interbloqueos se detectan con el grafo de espera.

### 3. SGBD relacionales
- Relación = tabla; tupla = fila; atributo = columna; dominio = conjunto de valores permitidos. Grado = número de atributos (columnas); cardinalidad = número de tuplas (filas). Una tabla de 4 columnas y 7 filas tiene grado 4 y cardinalidad 7.
- Claves: superclave (identifica la tupla), clave candidata (superclave mínima), clave primaria (la candidata elegida; única y no nula), claves alternativas y clave ajena o foránea (atributos que referencian la clave primaria de otra tabla: pueden repetirse y, salvo restricción, ser nulos; garantizan la integridad referencial).
- Restricciones de integridad: de entidad (la clave primaria no admite nulos), referencial (ON DELETE/UPDATE CASCADE, SET NULL, RESTRICT), de dominio y reglas de negocio (CHECK, disparadores).
- Las 12 reglas de Codd (numeradas de 0 a 12): fundamento, información (todo en tablas), acceso garantizado, tratamiento sistemático de nulos, catálogo dinámico relacional, sublenguaje completo, actualización de vistas, inserción/actualización/borrado de alto nivel, independencia física, independencia lógica, independencia de integridad, independencia de distribución y no subversión.
- Productos: Oracle Database, Microsoft SQL Server, PostgreSQL, MySQL, MariaDB, IBM Db2, SQLite (embebida). El diseño relacional y la normalización se estudian en el tema III.1 y SQL en el III.3.

### 4. Bases de datos orientadas a objetos y objeto-relacionales
Un SGBD orientado a objetos (SGBDOO) almacena objetos con su estado y comportamiento, eliminando el «desajuste de impedancia» entre el modelo de objetos de la aplicación y las tablas relacionales.

- Manifiesto de las BDOO (Atkinson y otros, 1989). Características obligatorias: objetos complejos, identidad de objeto, encapsulamiento, tipos o clases, herencia (jerarquías), sobrescritura y sobrecarga con ligadura tardía, completitud computacional, extensibilidad, persistencia, gestión del almacenamiento secundario, concurrencia, recuperación y consultas ad hoc. Opcionales: herencia múltiple, comprobación e inferencia de tipos, distribución, transacciones de diseño y versiones.
- OID (identificador de objeto): lo genera el sistema, es único, inmutable durante toda la vida del objeto, no se reutiliza, es independiente de los valores de sus atributos y normalmente no es visible para el usuario.
- Constructores de tipos: atómicos, tupla o struct (constructor de TIPO ESTRUCTURADO, no de colección) y colecciones: set (conjunto sin duplicados), bag (multiconjunto con duplicados), list (ordenada), array y dictionary (pares clave-valor).
- Estándar ODMG 3.0: modelo de objetos, ODL (lenguaje de definición de objetos), OQL (lenguaje de consulta de objetos declarativo, con sintaxis inspirada en SQL) y enlaces con C++, Java y Smalltalk.
- Productos: ObjectDB, db4o, Versant, ObjectStore, GemStone/S, InterSystems IRIS/Caché (multimodelo).
- Objeto-relacionales: extienden el modelo relacional con tipos definidos por el usuario, herencia de tablas, tipos estructurados y colecciones (SQL:1999 y posteriores): PostgreSQL, Oracle, Db2. En la práctica, los ORM (Hibernate/JPA, Entity Framework) hacen la correspondencia objeto-tabla.

### 5. Bases de datos NoSQL
NoSQL («not only SQL») agrupa SGBD no relacionales pensados para escalar horizontalmente (sharding y replicación), con esquema flexible y grandes volúmenes de datos distribuidos.

| Familia | Modelo de datos | Ejemplos |
| --- | --- | --- |
| Clave-valor | Diccionario distribuido; el valor es opaco para el SGBD | Redis, Riak, Amazon DynamoDB, Voldemort, Memcached (caché) |
| Documental | Documentos JSON/BSON/XML autodescriptivos y anidados | MongoDB (BSON), CouchDB (JSON por HTTP), Couchbase, Firestore |
| Columnar / familias de columnas | Filas con columnas dinámicas agrupadas en familias | Apache Cassandra (CQL), HBase, Google Bigtable, ScyllaDB |
| Grafos | Nodos, relaciones y propiedades | Neo4j (lenguaje Cypher), JanusGraph, Amazon Neptune, ArangoDB; lenguajes Gremlin y GQL (ISO/IEC 39075:2024) |

- Teorema CAP (Brewer): un sistema distribuido no puede garantizar a la vez Consistencia, Disponibilidad (Availability) y Tolerancia a particiones; ante una partición hay que elegir entre C y A (sistemas CP como HBase o MongoDB; AP como Cassandra o CouchDB).
- BASE frente a ACID: Basically Available, Soft state, Eventual consistency (consistencia eventual).
- Otros tipos: series temporales (InfluxDB, TimescaleDB), búsqueda (Elasticsearch, OpenSearch), vectoriales para IA (Milvus, Qdrant, pgvector) y multimodelo (ArangoDB, Azure Cosmos DB).
- NewSQL: escalabilidad horizontal manteniendo SQL y ACID (Google Spanner, CockroachDB, TiDB).

### Trampas típicas del tribunal INAP
- Grado = número de COLUMNAS (atributos); cardinalidad = número de FILAS (tuplas).
- Una clave ajena PUEDE repetirse y, salvo NOT NULL, tomar valor nulo; la primaria no.
- El OID es independiente de los valores de los atributos y no cambia aunque cambie el estado del objeto.
- Tuple/struct es un constructor de tipo estructurado, NO de colección (las colecciones son set, bag, list, array y dictionary).
- OQL es el lenguaje de consulta de ODMG; Cypher es el de Neo4j (grafos); CQL es el de Cassandra.
- MongoDB es documental (BSON); Cassandra es de familias de columnas; Redis es clave-valor; Neo4j es de grafos.
- ACID: la «I» es Aislamiento (Isolation) y la «C», Consistencia.
- CAP: ante una partición de red no se pueden tener a la vez consistencia y disponibilidad.

### Flashcards de memorización rápida
- **P:** Significado de ACID **R:** Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad.
- **P:** Niveles de la arquitectura ANSI/SPARC **R:** Externo (vistas), conceptual (esquema global) e interno (físico).
- **P:** Tabla de 4 columnas y 7 filas: grado y cardinalidad **R:** Grado 4 (columnas) y cardinalidad 7 (filas).
- **P:** Nivel de aislamiento que evita lecturas fantasma **R:** SERIALIZABLE.
- **P:** ¿Qué es el diccionario de datos? **R:** El catálogo de metadatos del SGBD: tablas, columnas, restricciones, usuarios y privilegios.
- **P:** Características del OID **R:** Generado por el sistema, único, inmutable, no reutilizable e independiente de los valores de los atributos.
- **P:** ¿Qué es OQL? **R:** Object Query Language: lenguaje declarativo de consulta de BDOO del estándar ODMG, inspirado en SQL.
- **P:** Constructores de colección en BDOO **R:** set, bag, list, array y dictionary (tuple/struct NO es de colección).
- **P:** Lenguaje de consulta de Neo4j **R:** Cypher.
- **P:** Cuatro familias NoSQL **R:** Clave-valor, documental, de familias de columnas y de grafos.
- **P:** Teorema CAP **R:** Consistencia, Disponibilidad y Tolerancia a particiones: un sistema distribuido solo puede garantizar dos a la vez.
- **P:** Qué significa BASE en NoSQL **R:** Basically Available, Soft state, Eventual consistency.
- **P:** Ejemplos de SGBD orientados a objetos **R:** ObjectDB, db4o, Versant, ObjectStore, GemStone; InterSystems IRIS/Caché es multimodelo.

### Preguntas oficiales reales INAP 2019-2025 (14 preguntas)
1. **[2025]** ¿Cuál de las siguientes bases de datos utiliza Cypher como lenguaje de consulta de información?
   - **Respuesta correcta:** Neo4j.
   - **Clave:** Pregunta oficial #33 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Neo4j.».
2. **[2025]** En el contexto de las bases de datos orientadas a objetos, ¿cuál de los siguientes NO es considerado un constructor de tipo de colección?
   - **Respuesta correcta:** Columna.
   - **Clave:** Pregunta oficial #34 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Columna.».
3. **[2025]** En el contexto de las bases de datos orientadas a objetos, y en relación con el identificador de objeto único (OID), ¿cuál de las siguientes opciones es correcta?
   - **Respuesta correcta:** Está generado por el sistema.
   - **Clave:** Pregunta oficial #35 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Está generado por el sistema.».
4. **[2025]** Indique cuál de las siguientes opciones se corresponde con tipos de bases de datos NoSQL:
   - **Respuesta correcta:** Documentales y clave-valor.
   - **Clave:** Pregunta oficial #36 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Documentales y clave-valor.».
5. **[2025]** Señale cuál de las siguientes es una base datos orientada a grafos:
   - **Respuesta correcta:** JanusGraph.
   - **Clave:** Pregunta oficial #34 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «JanusGraph.».
6. **[2024]** ¿Cuál es la característica diferenciadora de las claves foráneas en una base de datos relacional?
   - **Respuesta correcta:** Un atributo que referencia la clave primaria de otra tabla.
   - **Clave:** Pregunta oficial #28 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Un atributo que referencia la clave primaria de otra tabla.» (repasar Tema III.1 en el Manual).
7. **[2024]** ¿Cuál de los siguientes es un Sistema de Gestión de Bases de Datos Orientadas a Objetos (SGDBOO)?
   - **Respuesta correcta:** Matisse.
   - **Clave:** Pregunta oficial #29 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Matisse.».
8. **[2024]** ¿Qué es el lenguaje OQL en el contexto de las bases de datos orientadas a objetos?
   - **Respuesta correcta:** Un lenguaje de consulta de datos.
   - **Clave:** Pregunta oficial #30 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Un lenguaje de consulta de datos.».
9. **[2023]** Las bases de datos relacionales ofrecen propiedades ACID. Dicho acrónimo se refiere a:
   - **Respuesta correcta:** Atomicidad, Consistencia, Aislamiento y Durabilidad.
   - **Clave:** Pregunta oficial #33 (TAI LI 2023 (OEP 2020-2022)). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
10. **[2023]** Entre las características obligatorias de un sistema gestor de bases de datos orientadas a objetos, NO se encuentra:
   - **Respuesta correcta:** El conjunto de tipos de datos debe ser fijo, consiguiendo así mayor eficiencia en las búsquedas.
   - **Clave:** Pregunta oficial #34 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «El conjunto de tipos de datos debe ser fijo, consiguiendo así mayor eficiencia en las búsquedas.».
11. **[2019]** ¿Cuál de las siguientes opciones NO se corresponde con una de las 12 Reglas de Codd?
   - **Respuesta correcta:** Dependencia de la distribución. Que la base de datos se almacene o gestione de forma distribuida en varios servidores afecta al uso de la misma y a la programación de las aplicaciones de usuario.
   - **Clave:** Pregunta oficial #34 (TAI LI 2019). Clave: RDL 1/2013 (discapacidad ≥33 %, accesibilidad universal) y Ley 39/2006 (dependencia: grados I, II y III).
12. **[2018]** ¿Cuál de las siguientes opciones NO es una Base de Datos NoSQL?
   - **Respuesta correcta:** Aurora.
   - **Clave:** Amazon Aurora es una base de datos relacional compatible con MySQL y PostgreSQL. Riak, DynamoDB y Redis son NoSQL.
13. **[2018]** De entre las siguientes, señale cuál NO es una regla de CODD del modelo relacional de Bases de Datos:
   - **Respuesta correcta:** Regla de la cardinalidad de las entidades.
   - **Clave:** Entre las 12 reglas de Codd están el acceso garantizado, el tratamiento sistemático de nulos y la independencia de la distribución; la «cardinalidad de las entidades» no es una de ellas.
14. **[2025]** En el contexto de las transacciones en bases de datos, la propiedad de aislamiento implica que:
   - **Respuesta correcta:** Las transacciones concurrentes no deben interferir entre sí de forma que se comprometa la consistencia de los datos.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Las transacciones concurrentes no deben interferir entre sí de forma que se comprometa la consistencia de los datos.

## Tema II.6: Inteligencia artificial e inteligencia de negocio (cuadros de mando, OLTP y OLAP)

Fundamentos de la IA (aprendizaje automático, redes neuronales, IA generativa y LLM), tecnologías y áreas de aplicación, evaluación de modelos, uso responsable y riesgos; e inteligencia de negocio: data warehouse, modelado dimensional (Kimball e Inmon), OLAP frente a OLTP, cuadros de mando, minería de datos y big data.

### Ideas clave para el examen
- Aprendizaje supervisado (clasificación y regresión), no supervisado (clustering) y por refuerzo.
- LLM sobre Transformer; RAG = recuperar documentos y generar con ellos.
- Precisión = VP/(VP+FP); exhaustividad (recall) = VP/(VP+FN).
- Reglamento de IA: riesgo inaceptable (prohibido), alto, limitado (transparencia) y mínimo.
- Inmon: top-down y normalizado; Kimball: bottom-up y dimensional (estrella, dimensiones conformadas, outrigger).
- OLTP transaccional y normalizado; OLAP analítico (MOLAP, ROLAP, HOLAP; drill-down, roll-up, slice, dice).

### Normativa y referencias oficiales
- Reglamento (UE) 2024/1689 de Inteligencia Artificial (https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1689)
- Directrices éticas para una IA fiable (Comisión Europea, 2019) (https://digital-strategy.ec.europa.eu/es/library/ethics-guidelines-trustworthy-ai)
- Estrategia de Inteligencia Artificial 2024 (Gobierno de España)

### 1. Fundamentos de inteligencia artificial
La IA es la disciplina que desarrolla sistemas capaces de realizar tareas que requieren inteligencia humana: percibir, razonar, aprender, comprender el lenguaje o decidir. La IA actual es «débil» o estrecha (especializada en tareas); la IA general (AGI) sigue siendo un objetivo de investigación.

- Enfoques: simbólico (reglas, lógica y sistemas expertos con base de conocimiento y motor de inferencia) y conexionista o estadístico (aprendizaje a partir de datos).
- Aprendizaje automático (machine learning): supervisado (datos etiquetados; clasificación si la salida es una categoría, regresión si es un número), no supervisado (sin etiquetas: clustering como k-means, reducción de dimensionalidad como PCA, reglas de asociación), por refuerzo (un agente aprende por recompensas y castigos) y semisupervisado o autosupervisado.
- Algoritmos clásicos: regresión lineal y logística, árboles de decisión, random forest, gradient boosting (XGBoost), SVM, k vecinos más próximos (k-NN), Naive Bayes.
- Redes neuronales: el perceptrón es la neurona artificial; el aprendizaje profundo (deep learning) usa muchas capas ocultas entrenadas con retropropagación. CNN (convolucionales: imagen), RNN y LSTM (secuencias), Transformer (mecanismo de atención, 2017: base de los LLM), GAN (generador frente a discriminador) y modelos de difusión (imagen).
- IA generativa: crea contenido nuevo (texto, imagen, audio, código). Un LLM (gran modelo de lenguaje) predice el siguiente token; conceptos: prompt, token, ventana de contexto, embeddings (vectores que representan significado), ajuste fino (fine-tuning), RAG (generación aumentada por recuperación: el modelo consulta documentos propios para responder con fuentes y reducir alucinaciones) y agentes que usan herramientas.
- Herramientas: Python con scikit-learn, TensorFlow/Keras y PyTorch; Machine Learning Services de SQL Server (ejecuta scripts de Python y R dentro de la base de datos).

### 2. Tecnologías asociadas, áreas de aplicación y evaluación
- Tecnologías: procesamiento del lenguaje natural (PLN: traducción, chatbots, análisis de sentimiento), visión artificial (reconocimiento de imágenes, OCR inteligente), reconocimiento y síntesis de voz, robótica, sistemas de recomendación, planificación y optimización.
- Aplicaciones en la Administración: asistentes virtuales de atención ciudadana, clasificación automática de documentos y expedientes, detección de fraude, análisis predictivo, traducción automática a lenguas cooficiales, ciberseguridad (detección de anomalías) y apoyo a la programación.
- Datos: conjuntos de entrenamiento, validación y prueba. Sobreajuste (overfitting): el modelo memoriza el entrenamiento y generaliza mal; subajuste (underfitting): el modelo es demasiado simple. Se mitigan con más datos, regularización y validación cruzada.
- Métricas de clasificación (matriz de confusión: VP, FP, VN, FN): exactitud o accuracy = (VP+VN)/total; precisión = VP/(VP+FP); exhaustividad o sensibilidad (recall) = VP/(VP+FN); F1 = media armónica de precisión y recall.

### 3. Uso responsable y riesgos de la IA
- Riesgos: sesgos y discriminación (datos de entrenamiento sesgados), opacidad o «caja negra» (frente a la IA explicable, XAI), alucinaciones (respuestas falsas pero verosímiles), privacidad y uso de datos personales, deepfakes y desinformación, propiedad intelectual, ataques específicos (inyección de instrucciones o prompt injection, envenenamiento de datos, ejemplos adversarios), dependencia tecnológica, impacto laboral y consumo energético.
- Principios de una IA fiable (Comisión Europea): lícita, ética y robusta. Siete requisitos: acción y supervisión humanas; solidez técnica y seguridad; gestión de la privacidad y de los datos; transparencia; diversidad, no discriminación y equidad; bienestar social y ambiental; y rendición de cuentas.
- Reglamento (UE) 2024/1689 (en vigor desde el 1-8-2024): enfoque basado en el riesgo. Riesgo inaceptable (prácticas PROHIBIDAS, como la puntuación social o la manipulación subliminal; aplicables desde el 2-2-2025), alto riesgo (requisitos estrictos: gestión de riesgos, datos de calidad, documentación, supervisión humana), riesgo limitado (obligaciones de transparencia: avisar de que se interactúa con una IA y etiquetar contenido generado) y riesgo mínimo. Obligaciones para modelos de uso general desde el 2-8-2025. El detalle jurídico se estudia en el tema I.7; comprueba siempre el calendario vigente en el texto consolidado.
- En España, la AESIA (Agencia Española de Supervisión de la Inteligencia Artificial, con sede en A Coruña) es la autoridad de vigilancia del mercado de la IA.
- Buenas prácticas en la Administración: supervisión humana de las decisiones, evaluación de impacto, no introducir datos personales o confidenciales en servicios no autorizados, transparencia algorítmica y cumplimiento del RGPD y del ENS.

### 4. Inteligencia de negocio y data warehouse
La inteligencia de negocio (BI) es el conjunto de procesos y herramientas que transforman los datos en información para la toma de decisiones. Arquitectura típica: fuentes operacionales → ETL/ELT (extracción, transformación y carga) → almacén de datos (data warehouse) y data marts → servidor OLAP → informes, cuadros de mando y análisis.

| Enfoque | Bill Inmon | Ralph Kimball |
| --- | --- | --- |
| Estrategia | Top-down: primero el DW corporativo | Bottom-up: data marts por procesos de negocio integrados mediante el «bus» de dimensiones conformadas |
| Modelo del DW | Normalizado (3FN), CIF (Corporate Information Factory) | Modelado dimensional (esquemas en estrella) |
| Definición de DW | Colección de datos orientada a temas, integrada, no volátil y variante en el tiempo | Copia de los datos transaccionales estructurada para consulta y análisis |

- Tabla de hechos: medidas numéricas del proceso (importe, unidades) y claves ajenas a las dimensiones. Medidas aditivas, semiaditivas (saldos: no se suman en el tiempo) y no aditivas (porcentajes).
- Tablas de dimensiones: contexto descriptivo (tiempo, producto, territorio, cliente). Esquema en estrella: dimensiones desnormalizadas alrededor de la tabla de hechos. Copo de nieve: dimensiones normalizadas en varias tablas. Constelación o galaxia: varias tablas de hechos que comparten dimensiones.
- Dimensiones especiales de Kimball: conformadas (compartidas por varios data marts), degeneradas (atributo sin tabla propia, como el número de factura), basura o junk (agrupa indicadores sueltos), de rol (role-playing: una misma dimensión fecha como fecha de pedido y de envío) y outrigger (dimensión secundaria a la que hace referencia otra dimensión).
- Dimensiones lentamente cambiantes (SCD): tipo 1 (se sobrescribe el valor), tipo 2 (nueva fila con vigencia: conserva el histórico) y tipo 3 (columna con el valor anterior).
- Data mart: subconjunto departamental del DW. Data lake: almacena datos brutos de cualquier formato (esquema en lectura). Lakehouse: combina data lake y DW.

### 5. OLTP, OLAP y cuadros de mando
| Característica | OLTP (transaccional) | OLAP (analítico) |
| --- | --- | --- |
| Finalidad | Operativa diaria (altas, pagos, registros) | Análisis histórico y toma de decisiones |
| Operaciones | Muchas transacciones cortas de lectura y escritura | Pocas consultas complejas de agregación, casi solo lectura |
| Datos | Actuales y detallados | Históricos, integrados y agregados |
| Modelo | Relacional normalizado (3FN), ACID | Multidimensional desnormalizado (cubos, estrella) |
| Usuarios | Muchos usuarios operativos | Analistas y directivos |

- Implementaciones OLAP: MOLAP (cubos multidimensionales precalculados: muy rápido), ROLAP (sobre tablas relacionales: más escalable) y HOLAP (híbrido).
- Operaciones sobre el cubo: drill-down (bajar al detalle), roll-up (agregar, subir de nivel), slice (fijar una dimensión: corte), dice (seleccionar un subcubo con varias dimensiones), pivot (rotar ejes), drill-across (entre cubos) y drill-through (hasta los datos de origen).
- Cuadro de mando (dashboard): presenta visualmente los indicadores clave (KPI) para el seguimiento. Tipos: operativo, táctico y estratégico. Los KPI deben ser SMART (específicos, medibles, alcanzables, relevantes y acotados en el tiempo).
- Cuadro de Mando Integral (Balanced Scorecard, Kaplan y Norton): cuatro perspectivas: financiera, de clientes, de procesos internos y de aprendizaje y crecimiento, enlazadas en un mapa estratégico.
- Minería de datos: descubrimiento de patrones (proceso KDD; metodología CRISP-DM: comprensión del negocio, comprensión de los datos, preparación, modelado, evaluación y despliegue).
- Big data (las «V»: volumen, velocidad, variedad, veracidad y valor): Hadoop (HDFS y MapReduce), Apache Spark (en memoria), Kafka (flujos de eventos). Herramientas de BI: Power BI, Tableau, Qlik, Looker, Pentaho, Apache Superset.

### Trampas típicas del tribunal INAP
- Supervisado = datos ETIQUETADOS (clasificación y regresión); no supervisado = sin etiquetas (clustering).
- RAG = Retrieval-Augmented Generation: recupera documentos y luego genera; no reentrena el modelo.
- Precisión (precision) = VP/(VP+FP); exhaustividad (recall) = VP/(VP+FN). No las confundas con la exactitud (accuracy).
- En el esquema en estrella, la tabla central es la de HECHOS.
- Inmon = top-down y normalizado; Kimball = bottom-up y dimensional.
- Una dimensión outrigger es una dimensión secundaria referenciada desde otra dimensión (no desde la tabla de hechos).
- OLTP está normalizado y orientado a transacciones; OLAP está desnormalizado y orientado al análisis.
- Slice fija UNA dimensión; dice selecciona un subcubo sobre varias.
- Las prácticas prohibidas del Reglamento de IA se aplican desde el 2-2-2025.

### Flashcards de memorización rápida
- **P:** Diferencia entre clasificación y regresión **R:** Ambas son aprendizaje supervisado: la clasificación predice una categoría y la regresión un valor numérico.
- **P:** ¿Qué es RAG? **R:** Retrieval-Augmented Generation: el LLM recupera documentos propios relevantes y genera la respuesta apoyándose en ellos.
- **P:** Arquitectura en que se basan los LLM **R:** Transformer (mecanismo de atención, 2017).
- **P:** Fórmula del recall (sensibilidad) **R:** VP / (VP + FN).
- **P:** Sobreajuste (overfitting) **R:** El modelo memoriza los datos de entrenamiento y generaliza mal con datos nuevos.
- **P:** Cuatro niveles de riesgo del Reglamento de IA **R:** Inaceptable (prohibido), alto, limitado (transparencia) y mínimo.
- **P:** Autoridad española de supervisión de la IA **R:** AESIA (Agencia Española de Supervisión de la Inteligencia Artificial), con sede en A Coruña.
- **P:** Definición de data warehouse según Inmon **R:** Colección de datos orientada a temas, integrada, no volátil y variante en el tiempo, para apoyar decisiones.
- **P:** Dimensión outrigger (Kimball) **R:** Dimensión secundaria a la que hace referencia otra dimensión, no la tabla de hechos.
- **P:** SCD tipo 2 **R:** Inserta una nueva fila con fechas de vigencia y conserva el histórico.
- **P:** MOLAP, ROLAP y HOLAP **R:** MOLAP: cubos multidimensionales. ROLAP: sobre tablas relacionales. HOLAP: híbrido.
- **P:** Perspectivas del Cuadro de Mando Integral **R:** Financiera, clientes, procesos internos y aprendizaje y crecimiento (Kaplan y Norton).
- **P:** Operación OLAP que desciende al detalle **R:** Drill-down (la inversa es roll-up).
- **P:** Fases de CRISP-DM **R:** Comprensión del negocio, comprensión de los datos, preparación, modelado, evaluación y despliegue.

### Preguntas oficiales reales INAP 2019-2025 (2 preguntas)
1. **[2025]** En el modelo de datos dimensional de Kimball, una dimensión outrigger es:
   - **Respuesta correcta:** Una tabla de dimensión enlazada en otra tabla de dimensión.
   - **Clave:** Pregunta oficial #37 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Una tabla de dimensión enlazada en otra tabla de dimensión.».
2. **[2023]** Señale qué es el Machine Learning Services para SQL Server:
   - **Respuesta correcta:** Es una característica de SQL Server que proporciona la capacidad de ejecutar scripts de Python y R con datos relacionales.
   - **Clave:** Pregunta oficial #35 (TAI LI 2023 (OEP 2020-2022)). Clave: SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID.
