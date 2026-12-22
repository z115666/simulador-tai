window.TAI_TEMARIO = window.TAI_TEMARIO || {};
/* Bloque II · Tecnología básica — 6 temas según el Anexo V (BOE-A-2026-24839).
   Revisión 2026-12-09: el bloque pasa de 4 a 6 temas (nuevos II.2 Periféricos y II.5 SGBD). */
window.TAI_TEMARIO.II = [
 {
  "b": "II",
  "t": 1,
  "tit": "Informática básica y arquitectura de equipos",
  "normas": [
   {
    "nombre": "IEEE 754-2019 (coma flotante)",
    "url": "https://standards.ieee.org/ieee/754/6210/"
   },
   {
    "nombre": "Unicode Standard",
    "url": "https://www.unicode.org/standard/standard.html"
   },
   {
    "nombre": "Prefijos binarios IEC 80000-13 (KiB, MiB…)"
   }
  ],
  "resumen": "Qué es un sistema de información y cómo se representa la información dentro del ordenador (numeración, enteros, coma flotante y caracteres), cómo se comunica y detectan errores, y cómo está construido un equipo: CPU, memoria, buses, E/S y componentes de la placa base.",
  "clave": [
   "El contador de programa (PC) apunta a la siguiente instrucción; el registro de instrucción (IR) guarda la que se ejecuta.",
   "Complemento a 2 con n bits: de −2ⁿ⁻¹ a 2ⁿ⁻¹−1 (8 bits: −128 a 127), con un solo cero.",
   "IEEE 754 simple: 1 bit de signo, 8 de exponente (sesgo 127) y 23 de mantisa; doble: 1, 11 y 52.",
   "Von Neumann: memoria y bus únicos; Harvard: separados para datos e instrucciones.",
   "Caché L1: dentro del núcleo, la más rápida y pequeña; SRAM no necesita refresco, DRAM sí.",
   "Flynn: SISD, SIMD, MISD y MIMD. RISC (ARM, RISC-V) frente a CISC (x86)."
  ],
  "secciones": [
   {
    "h": "1. Informática y sistema de información",
    "p": [
     "Informática: tratamiento automático de la información mediante ordenadores. Un dato es un hecho sin interpretar; la información es el dato procesado con significado para quien lo recibe.",
     "Elementos constitutivos de un sistema de información (SI): hardware, software, datos, procedimientos (normas de uso), personas (usuarios y técnicos) y comunicaciones/redes. Un sistema informático es la parte tecnológica (hardware + software + datos) del SI."
    ],
    "lista": [
     "Comunicación de la información: emisor → codificador → canal (con ruido) → decodificador → receptor; el mensaje se transmite con un código común.",
     "Detección de errores: bit de paridad (detecta errores de un número impar de bits), suma de comprobación (checksum) y CRC (polinómico, muy usado en Ethernet y almacenamiento).",
     "Corrección de errores: código Hamming (corrige 1 bit y detecta 2 en su versión extendida SECDED), códigos Reed-Solomon (CD, DVD, QR) y memoria ECC en servidores."
    ]
   },
   {
    "h": "2. Sistemas de numeración y unidades",
    "p": "Sistema posicional en base b: cada dígito vale d·b^posición. Para pasar de binario a octal se agrupan 3 bits; a hexadecimal, 4 bits (un nibble). Hexadecimal usa 0-9 y A-F (A=10 … F=15).",
    "tabla": {
     "cols": [
      "Decimal",
      "Binario",
      "Octal",
      "Hexadecimal"
     ],
     "rows": [
      [
       "10",
       "1010",
       "12",
       "A"
      ],
      [
       "15",
       "1111",
       "17",
       "F"
      ],
      [
       "16",
       "1 0000",
       "20",
       "10"
      ],
      [
       "255",
       "1111 1111",
       "377",
       "FF"
      ],
      [
       "256",
       "1 0000 0000",
       "400",
       "100"
      ]
     ]
    }
   },
   {
    "h": "3. Representación de enteros, reales y caracteres",
    "tabla": {
     "cols": [
      "Método",
      "Cómo funciona",
      "Rango con n bits / clave de examen"
     ],
     "rows": [
      [
       "Signo-magnitud",
       "Bit más significativo = signo; resto = valor absoluto",
       "−(2ⁿ⁻¹−1) … +(2ⁿ⁻¹−1). Dos ceros (+0 y −0)"
      ],
      [
       "Complemento a 1",
       "Negativo = invertir todos los bits",
       "Mismo rango; también dos ceros"
      ],
      [
       "Complemento a 2",
       "Negativo = C1 + 1. Es el que usan las CPU",
       "−2ⁿ⁻¹ … 2ⁿ⁻¹−1. Un único cero. Con 8 bits: −128 … 127"
      ],
      [
       "Exceso a 2ⁿ⁻¹",
       "Se suma un sesgo fijo",
       "Se usa en el exponente de IEEE 754"
      ],
      [
       "BCD",
       "Cada dígito decimal en 4 bits",
       "Calculadoras, banca; desperdicia combinaciones 1010-1111"
      ],
      [
       "IEEE 754 simple (32 b)",
       "1 bit signo · 8 exponente (sesgo 127) · 23 mantisa",
       "≈ 7 dígitos decimales significativos"
      ],
      [
       "IEEE 754 doble (64 b)",
       "1 signo · 11 exponente (sesgo 1023) · 52 mantisa",
       "≈ 15-16 dígitos; define también ±∞ y NaN"
      ]
     ]
    },
    "lista": [
     "ASCII: 7 bits, 128 caracteres (0-31 de control; «A»=65, «a»=97, «0»=48). ASCII extendido / ISO-8859-1 (Latin-1) e ISO-8859-15 (añade €): 8 bits.",
     "Unicode asigna un punto de código a cada carácter (U+0000 a U+10FFFF). Codificaciones: UTF-8 (1 a 4 bytes, compatible con ASCII, la estándar en web), UTF-16 (2 o 4 bytes, con pares sustitutos) y UTF-32 (4 bytes fijos).",
     "Unidades: bit, nibble (4 bits), byte u octeto (8 bits). Prefijos SI decimales (1 kB = 1000 B, 1 MB = 10⁶ B) frente a prefijos binarios IEC (1 KiB = 1024 B, 1 MiB = 2²⁰ B, 1 GiB = 2³⁰ B)."
    ]
   },
   {
    "h": "4. Arquitectura del ordenador: CPU",
    "p": "Arquitectura Von Neumann: programa almacenado en una memoria única compartida por datos e instrucciones a través del mismo bus (de ahí el «cuello de botella de Von Neumann»). Arquitectura Harvard: memorias y buses separados para instrucciones y datos, lo que permite acceder a ambos a la vez (microcontroladores, DSP y cachés L1 divididas).",
    "tabla": {
     "cols": [
      "Elemento de la CPU",
      "Función"
     ],
     "rows": [
      [
       "Unidad de Control (UC)",
       "Busca, decodifica y ordena la ejecución de las instrucciones; genera las señales de control. Incluye el reloj y el decodificador"
      ],
      [
       "Contador de programa (PC)",
       "Dirección de la SIGUIENTE instrucción a ejecutar"
      ],
      [
       "Registro de instrucción (IR / RI)",
       "Guarda la instrucción que se está ejecutando para que la UC la decodifique"
      ],
      [
       "RDM (MAR) y RIM (MDR)",
       "Registro de dirección de memoria y registro de datos/intercambio de memoria"
      ],
      [
       "ALU (Unidad Aritmético-Lógica)",
       "Operaciones aritméticas y lógicas. Usa el acumulador y el registro de estado (flags: cero, signo, acarreo, desbordamiento). Forma parte de la CPU"
      ],
      [
       "Registros de propósito general",
       "Memoria más rápida del sistema, dentro del propio procesador"
      ]
     ]
    },
    "lista": [
     "Ciclo de instrucción: búsqueda (fetch) → decodificación → ejecución (→ escritura del resultado). La segmentación (pipeline) solapa fases de varias instrucciones; una CPU superescalar lanza varias por ciclo.",
     "RISC: pocas instrucciones simples de longitud fija, muchos registros, arquitectura load/store, ideal para pipeline y bajo consumo (ARM, RISC-V, MIPS). CISC: muchas instrucciones complejas de longitud variable, modos de direccionamiento variados y microcódigo (x86, x86-64).",
     "Multinúcleo: varios núcleos en un mismo chip. SMT / Hyper-Threading: un núcleo físico ejecuta dos hilos lógicos.",
     "Taxonomía de Flynn (instrucciones × datos): SISD (monoprocesador clásico), SIMD (una instrucción sobre muchos datos: GPU, extensiones AVX/NEON), MISD (raro, sistemas tolerantes a fallos) y MIMD (multiprocesadores y clústeres)."
    ]
   },
   {
    "h": "5. Memoria, buses y entrada/salida",
    "tabla": {
     "cols": [
      "Nivel de la jerarquía",
      "Tecnología",
      "Características"
     ],
     "rows": [
      [
       "Registros",
       "Biestables dentro de la CPU",
       "Lo más rápido y pequeño"
      ],
      [
       "Caché L1",
       "SRAM, dentro de cada núcleo",
       "La más rápida y pequeña de las cachés; suele dividirse en instrucciones y datos (Harvard modificada)"
      ],
      [
       "Caché L2",
       "SRAM, normalmente por núcleo",
       "Mayor capacidad, algo más lenta"
      ],
      [
       "Caché L3",
       "SRAM, compartida entre núcleos",
       "La más grande y lenta de las cachés"
      ],
      [
       "Memoria principal",
       "DRAM (DDR4, DDR5, LPDDR5)",
       "Volátil; los condensadores necesitan refresco periódico"
      ],
      [
       "Almacenamiento",
       "SSD, HDD, cinta",
       "No volátil, gran capacidad, mayor latencia"
      ]
     ]
    },
    "lista": [
     "La caché funciona por el principio de localidad: temporal (lo usado volverá a usarse) y espacial (se usarán posiciones vecinas). Políticas de escritura: write-through (escribe en caché y memoria) y write-back (solo en caché hasta que se expulsa el bloque).",
     "SRAM (biestables) es volátil pero NO necesita refresco; DRAM es volátil y SÍ necesita refresco. ROM, PROM (programable una vez), EPROM (se borra con luz ultravioleta), EEPROM (borrado eléctrico byte a byte) y Flash (borrado eléctrico por bloques; NOR para firmware y NAND para SSD/USB) son no volátiles.",
     "Bus del sistema: conjunto de líneas que interconecta CPU, memoria y E/S. Bus de datos (bidireccional), bus de direcciones (unidireccional; n líneas direccionan 2ⁿ posiciones) y bus de control (lectura/escritura, interrupciones, reloj).",
     "PCI Express (PCIe): bus serie punto a punto por carriles (x1, x4, x8, x16). Aprox. por carril y sentido: 3.0 ≈ 1 GB/s, 4.0 ≈ 2 GB/s, 5.0 ≈ 4 GB/s, 6.0 ≈ 8 GB/s (cada generación duplica).",
     "Técnicas de E/S: programada o por sondeo (polling; la CPU espera), por interrupciones (el periférico avisa) y DMA (el controlador DMA transfiere bloques entre memoria y periférico sin ocupar a la CPU)."
    ]
   },
   {
    "h": "6. Componentes internos del equipo microinformático",
    "lista": [
     "Placa base: socket del procesador, zócalos de memoria (DIMM; SO-DIMM en portátiles), chipset (controla la comunicación con E/S), ranuras PCIe y M.2, conectores SATA, USB y audio. Factores de forma: ATX, micro-ATX y mini-ITX.",
     "Firmware: BIOS (heredado, tablas de particiones MBR) frente a UEFI (discos GPT de más de 2 TiB, arranque seguro Secure Boot, interfaz gráfica). El chip TPM 2.0 guarda claves (BitLocker, arranque medido) y es requisito de Windows 11.",
     "Fuente de alimentación (eficiencia certificada 80 PLUS), refrigeración (disipador, ventiladores, refrigeración líquida), tarjeta gráfica o GPU (dedicada o integrada en la CPU), tarjeta de red (NIC) y controladores de almacenamiento.",
     "Procesadores actuales: x86-64 de Intel y AMD; ARM en móviles, tabletas, Apple Silicon (M1 a M5) y servidores (Graviton, Ampere); RISC-V como juego de instrucciones abierto."
    ]
   }
  ],
  "trampas": [
   "El PC (contador de programa) apunta a la SIGUIENTE instrucción; la instrucción en curso está en el registro de instrucción (IR).",
   "La ALU es parte de la CPU (no de la memoria ni de la unidad de control).",
   "Caché L1: dentro del núcleo, la más rápida y la de MENOR capacidad. La L3 es la mayor y suele ser compartida.",
   "Complemento a 2 tiene un solo cero y un rango asimétrico: con 8 bits va de −128 a +127.",
   "Harvard separa memorias y buses de datos e instrucciones; Von Neumann los comparte.",
   "n líneas en el bus de direcciones permiten direccionar 2ⁿ posiciones (32 bits → 4 GiB).",
   "1 KiB = 1024 bytes (IEC); 1 kB = 1000 bytes (SI). El tribunal pregunta la diferencia."
  ],
  "flashcards": [
   {
    "f": "¿Qué contiene el contador de programa (PC)?",
    "b": "La dirección de memoria de la siguiente instrucción que se va a ejecutar."
   },
   {
    "f": "Función del registro de instrucción (IR)",
    "b": "Almacena la instrucción en ejecución para que la unidad de control la decodifique."
   },
   {
    "f": "Rango de un entero de 8 bits en complemento a 2",
    "b": "−128 a +127 (−2⁷ a 2⁷−1), con un único cero."
   },
   {
    "f": "Formato IEEE 754 de simple precisión",
    "b": "32 bits: 1 de signo, 8 de exponente (sesgo 127) y 23 de mantisa."
   },
   {
    "f": "FF en hexadecimal equivale en decimal a…",
    "b": "255 (15·16 + 15). En binario 1111 1111."
   },
   {
    "f": "Diferencia Von Neumann / Harvard",
    "b": "Von Neumann: una memoria y un bus para datos e instrucciones. Harvard: memorias y buses separados, acceso simultáneo."
   },
   {
    "f": "¿Qué memoria es volátil y no necesita refresco?",
    "b": "La SRAM (se usa en cachés). La DRAM sí necesita refresco."
   },
   {
    "f": "Taxonomía de Flynn: ¿qué es SIMD?",
    "b": "Una única instrucción aplicada a múltiples datos a la vez (GPU, AVX, NEON)."
   },
   {
    "f": "¿Qué técnica de E/S libera a la CPU en transferencias de bloques?",
    "b": "DMA (acceso directo a memoria)."
   },
   {
    "f": "UTF-8: tamaño de cada carácter",
    "b": "Variable, de 1 a 4 bytes; los caracteres ASCII ocupan 1 byte."
   },
   {
    "f": "RISC frente a CISC",
    "b": "RISC: instrucciones simples de longitud fija, muchos registros, load/store (ARM, RISC-V). CISC: instrucciones complejas de longitud variable (x86)."
   },
   {
    "f": "¿Qué aporta UEFI frente a BIOS?",
    "b": "Discos GPT mayores de 2 TiB, Secure Boot, arranque más rápido e interfaz gráfica."
   }
  ]
 },
 {
  "b": "II",
  "t": 2,
  "tit": "Periféricos, impresión, almacenamiento, visualización y videoconferencia",
  "normas": [
   {
    "nombre": "USB-IF: especificaciones USB y USB4",
    "url": "https://www.usb.org/documents"
   },
   {
    "nombre": "NTI de Digitalización de Documentos (Resolución de 19-07-2011)",
    "url": "https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Interoperabilidad_Inicio/pae_Normas_tecnicas_de_interoperabilidad.html"
   },
   {
    "nombre": "IETF RFC 8011 · Internet Printing Protocol/1.1",
    "url": "https://www.rfc-editor.org/rfc/rfc8011"
   }
  ],
  "resumen": "Interfaces y administración de periféricos, tecnologías de impresión y sus protocolos, dispositivos de almacenamiento (HDD, SSD, NVMe, RAID, cinta), pantallas y resoluciones, digitalización de documentos y videoconferencia.",
  "clave": [
   "USB 2.0: 480 Mbit/s · USB 3.2 Gen 1/2/2x2: 5/10/20 Gbit/s · USB4: 40 (v2: 80). HDMI 2.1: 48 Gbit/s. DisplayPort 2.1: 80 Gbit/s.",
   "NVMe es un protocolo sobre PCIe, no un tipo de memoria.",
   "Latencia rotacional: espera a que el sector pase bajo el cabezal (media vuelta: 4,17 ms a 7200 rpm).",
   "RAID 5: mínimo 3 discos y 1 fallo; RAID 6: mínimo 4 y 2 fallos; RAID 10: mínimo 4.",
   "IPP: impresión en red, puerto 631. NTI de Digitalización: mínimo 200 ppp.",
   "H.323 (UIT): H.225 señalización y H.245 control; SIP (IETF) y WebRTC."
  ],
  "secciones": [
   {
    "h": "1. Periféricos: clasificación, conectividad y administración",
    "p": "Los periféricos se clasifican en dispositivos de entrada (teclado, ratón, escáner, micrófono, lector de tarjetas), de salida (monitor, impresora, altavoces), de entrada/salida (pantalla táctil, multifunción), de almacenamiento y de comunicación (tarjeta de red, módem).",
    "tabla": {
     "cols": [
      "Interfaz",
      "Velocidad máxima",
      "Notas de examen"
     ],
     "rows": [
      [
       "USB 1.1 / 2.0",
       "12 Mbit/s (Full Speed) / 480 Mbit/s (High Speed)",
       "Conectores tipo A, B, mini y micro"
      ],
      [
       "USB 3.2 Gen 1 / Gen 2 / Gen 2x2",
       "5 / 10 / 20 Gbit/s",
       "USB 3.0 y 3.1 Gen 1 se renombraron como USB 3.2 Gen 1"
      ],
      [
       "USB4 (v1) / USB4 v2",
       "40 Gbit/s / 80 Gbit/s (hasta 120 en modo asimétrico)",
       "Solo con conector USB-C; basado en Thunderbolt 3"
      ],
      [
       "USB Power Delivery",
       "Hasta 100 W (PD 3.0) y 240 W (PD 3.1, EPR 48 V)",
       "Carga de portátiles por USB-C"
      ],
      [
       "Thunderbolt 3 / 4 / 5",
       "40 / 40 / 80 Gbit/s (120 Gbit/s en modo Bandwidth Boost)",
       "Intel; conector USB-C; transporta PCIe y DisplayPort"
      ],
      [
       "HDMI 2.0 / 2.1 / 2.2",
       "18 / 48 / 96 Gbit/s",
       "HDMI 2.1 permite 4K a 120 Hz y 8K a 60 Hz"
      ],
      [
       "DisplayPort 1.4 / 2.1",
       "32,4 / 80 Gbit/s (UHBR20)",
       "Estándar VESA; admite encadenamiento MST"
      ],
      [
       "Lightning",
       "Velocidad USB 2.0 en la mayoría de modelos",
       "Conector propietario de Apple de 8 pines para carga y datos; sustituido por USB-C desde el iPhone 15 (2023)"
      ],
      [
       "SATA III",
       "6 Gbit/s (≈ 600 MB/s)",
       "Bus serie para discos; SAS (serial attached SCSI) llega a 12-24 Gbit/s en servidores"
      ]
     ]
    },
    "lista": [
     "Administración: el sistema operativo usa controladores (drivers) y Plug and Play para reconocer el dispositivo. Windows: Administrador de dispositivos (devmgmt.msc). Linux: lsusb, lspci, dmesg y udev. Inventario y políticas de bloqueo de USB por GPO o MDM.",
     "Inalámbricos: Bluetooth (corto alcance, 2,4 GHz; perfiles HID, A2DP), NFC (pocos centímetros, pagos y DNIe 3.0/4.0) y Wi-Fi Direct."
    ]
   },
   {
    "h": "2. Elementos de impresión",
    "tabla": {
     "cols": [
      "Tecnología",
      "Funcionamiento",
      "Uso típico"
     ],
     "rows": [
      [
       "Matricial (impacto)",
       "Agujas golpean una cinta entintada",
       "Formularios autocopiativos; ruidosa"
      ],
      [
       "Inyección de tinta",
       "Gotas de tinta por cabezal térmico o piezoeléctrico",
       "Doméstico, fotografía, gran formato (plóter)"
      ],
      [
       "Láser / LED",
       "Tambor fotoconductor cargado electrostáticamente, tóner en polvo y fusor por calor",
       "Oficina, alto volumen; lo normal en la Administración"
      ],
      [
       "Térmica",
       "Papel termosensible (directa) o cinta (transferencia)",
       "Tiques, etiquetas, códigos de barras"
      ],
      [
       "Sublimación",
       "La tinta pasa de sólido a gas",
       "Fotografía y tarjetas"
      ],
      [
       "3D",
       "Fabricación aditiva: FDM (filamento), SLA (resina con láser UV)",
       "Prototipos"
      ]
     ]
    },
    "lista": [
     "Métricas: resolución en ppp/dpi (puntos por pulgada), velocidad en ppm (páginas por minuto), ciclo de trabajo mensual y coste por página.",
     "Color: impresión en CMYK (cian, magenta, amarillo y negro; síntesis sustractiva); las pantallas usan RGB (síntesis aditiva).",
     "Lenguajes de descripción de página: PCL (HP), PostScript (Adobe) y PDF.",
     "Protocolos de impresión en red: IPP (Internet Printing Protocol, sobre HTTP, puerto TCP 631; IPPS con TLS), LPD/LPR (puerto 515), impresión directa RAW/JetDirect (puerto 9100) y SMB en entornos Windows. CUPS (Linux y macOS) se basa en IPP; IPP Everywhere y AirPrint permiten imprimir sin controlador.",
     "Gestión: servidores de impresión, colas, cuotas, impresión segura con PIN o tarjeta (follow-me) y monitorización por SNMP."
    ]
   },
   {
    "h": "3. Elementos de almacenamiento",
    "tabla": {
     "cols": [
      "Dispositivo",
      "Características clave"
     ],
     "rows": [
      [
       "HDD (disco duro magnético)",
       "Platos que giran (5400, 7200, 10 000 o 15 000 rpm) y cabezales. Tiempo de acceso = tiempo de búsqueda (mover el cabezal a la pista) + latencia rotacional (esperar a que el sector pase bajo el cabezal; de media, media vuelta: ≈ 4,17 ms a 7200 rpm) + transferencia"
      ],
      [
       "SSD (estado sólido)",
       "Memoria flash NAND sin partes móviles: menor latencia, más resistente a golpes y menor consumo. Celdas SLC (1 bit), MLC (2), TLC (3) y QLC (4): más bits por celda = más capacidad pero menos durabilidad. Usa TRIM y nivelación de desgaste (wear leveling)"
      ],
      [
       "NVMe",
       "PROTOCOLO de acceso a SSD sobre PCIe con hasta 64K colas de 64K comandos (frente a 1 cola de 32 en AHCI/SATA). No es un tipo de memoria"
      ],
      [
       "Formatos de SSD",
       "2,5\" SATA, M.2 (SATA o NVMe; ranuras con llave B o M), U.2 en servidores, mSATA (antiguo)"
      ],
      [
       "Ópticos",
       "CD 700 MB · DVD 4,7 GB (una capa) / 8,5 GB (doble) · Blu-ray 25 GB por capa (láser azul-violeta de 405 nm)"
      ],
      [
       "Cinta LTO",
       "Copias de seguridad y archivo a largo plazo; LTO-9: 18 TB nativos (45 TB comprimidos); permite WORM y cifrado"
      ],
      [
       "Memorias USB y tarjetas",
       "Flash; SD, SDHC (hasta 32 GB), SDXC (hasta 2 TB), microSD"
      ]
     ]
    },
    "lista": [
     "RAID 0 (striping): reparte datos sin redundancia, mínimo 2 discos, NO tolera fallos. RAID 1 (espejo): mínimo 2, tolera la caída de un disco, capacidad útil 50 %.",
     "RAID 5: paridad distribuida, mínimo 3 discos, tolera el fallo de 1 disco, capacidad útil (n−1)·disco. RAID 6: doble paridad, mínimo 4, tolera 2 fallos, capacidad (n−2)·disco.",
     "RAID 10 (1+0): espejos agrupados en banda, mínimo 4 discos, alto rendimiento y tolera 1 fallo por espejo. El RAID no sustituye a la copia de seguridad.",
     "Sistemas de ficheros para soportes extraíbles: FAT32 (máximo 4 GiB por fichero), exFAT (sin ese límite, nativo en Windows y macOS) y NTFS."
    ]
   },
   {
    "h": "4. Visualización y digitalización",
    "tabla": {
     "cols": [
      "Resolución",
      "Píxeles",
      "Relación de aspecto"
     ],
     "rows": [
      [
       "HD (720p)",
       "1280 × 720",
       "16:9"
      ],
      [
       "Full HD (1080p)",
       "1920 × 1080",
       "16:9"
      ],
      [
       "WUXGA",
       "1920 × 1200",
       "16:10"
      ],
      [
       "QHD / 2K (1440p)",
       "2560 × 1440",
       "16:9"
      ],
      [
       "4K UHD",
       "3840 × 2160",
       "16:9 (DCI 4K de cine: 4096 × 2160)"
      ],
      [
       "8K UHD",
       "7680 × 4320",
       "16:9"
      ]
     ]
    },
    "lista": [
     "Paneles LCD: TN (rápido, peores ángulos y color), IPS (mejor color y ángulos de visión) y VA (mejor contraste). OLED: cada píxel emite su luz (negros puros, sin retroiluminación). Mini-LED: LCD con miles de zonas de retroiluminación. Tinta electrónica (e-ink): bajo consumo, lectores.",
     "Parámetros: tamaño en pulgadas (diagonal), densidad (ppp), tasa de refresco (Hz), tiempo de respuesta (ms), brillo (nits), contraste, profundidad de color y HDR.",
     "Escáneres: plano, con alimentador automático (ADF), de documentos dúplex, de rodillo y de libros. Sensores CCD (más calidad y profundidad de campo) y CIS (más compactos). Resolución óptica real frente a interpolada. El OCR convierte la imagen en texto.",
     "NTI de Digitalización de Documentos: resolución mínima de 200 píxeles por pulgada, tanto en blanco y negro como en color o escala de grises; formatos según la NTI de Catálogo de estándares; la imagen se acompaña de metadatos mínimos obligatorios y, si procede, de firma electrónica (copia auténtica)."
    ]
   },
   {
    "h": "5. Videoconferencia",
    "lista": [
     "Componentes: cámara, micrófono y altavoces (o barra de videoconferencia), códec, red y, para varias salas, una MCU (Multipoint Control Unit) o un servidor en la nube que mezcla o reenvía los flujos (SFU).",
     "H.323 (UIT-T): familia de protocolos de videoconferencia sobre redes IP. Incluye H.225 (señalización de llamada y RAS con el gatekeeper), H.245 (control: negociación de capacidades y apertura de canales lógicos) y transporte RTP/RTCP.",
     "SIP (IETF, RFC 3261): protocolo de señalización de sesiones (inicio, modificación y fin), base de VoIP y de muchas plataformas. El medio viaja por RTP o SRTP (cifrado).",
     "WebRTC: videoconferencia en el navegador sin plugins; cifra siempre con DTLS-SRTP y atraviesa NAT con ICE, STUN y TURN.",
     "Códecs de vídeo: H.264/AVC, H.265/HEVC, VP8, VP9 y AV1. De audio: G.711, G.722 (banda ancha) y Opus.",
     "Seguridad: salas con contraseña o sala de espera, cifrado extremo a extremo cuando se trate información sensible, y cumplimiento del ENS en las soluciones corporativas."
    ]
   }
  ],
  "trampas": [
   "NVMe es un PROTOCOLO sobre PCIe, no un tipo de memoria ni un conector (el conector suele ser M.2 o U.2).",
   "Latencia rotacional ≠ tiempo de búsqueda: la búsqueda mueve el cabezal; la latencia rotacional es la espera por el giro del plato.",
   "HDMI 2.1 = 48 Gbit/s; DisplayPort 2.1 = 80 Gbit/s; USB4 = 40 Gbit/s (USB4 v2: 80).",
   "Lightning es de Apple; USB-C es un CONECTOR, no una velocidad (puede ir a USB 2.0 o a USB4).",
   "RAID 5 tolera 1 fallo (mínimo 3 discos); RAID 6 tolera 2 (mínimo 4). RAID 0 no tolera ninguno.",
   "IPP usa el puerto 631; el 9100 es impresión RAW/JetDirect; LPD usa el 515.",
   "NTI de Digitalización: resolución mínima 200 ppp.",
   "H.245 es el protocolo de CONTROL de H.323 (negocia capacidades y canales lógicos); la señalización de llamada es H.225."
  ],
  "flashcards": [
   {
    "f": "Velocidad de USB 2.0 y de USB4",
    "b": "USB 2.0: 480 Mbit/s. USB4: 40 Gbit/s (USB4 v2: 80 Gbit/s)."
   },
   {
    "f": "Ancho de banda de HDMI 2.1",
    "b": "48 Gbit/s (4K a 120 Hz y 8K a 60 Hz)."
   },
   {
    "f": "¿Qué es el Internet Printing Protocol (IPP)?",
    "b": "Protocolo estándar de impresión en red sobre HTTP (puerto TCP 631) para enviar y gestionar trabajos; base de CUPS y de la impresión sin controlador."
   },
   {
    "f": "Latencia rotacional de un HDD",
    "b": "Tiempo que tarda el sector buscado en pasar bajo el cabezal por el giro del plato; de media, media vuelta (≈ 4,17 ms a 7200 rpm)."
   },
   {
    "f": "¿Qué es NVMe?",
    "b": "Un protocolo de acceso a SSD sobre PCIe, con muchas colas paralelas y baja latencia."
   },
   {
    "f": "RAID 5: discos mínimos y fallos tolerados",
    "b": "Mínimo 3 discos; tolera el fallo de 1. Capacidad útil (n−1) discos."
   },
   {
    "f": "Resolución 4K UHD",
    "b": "3840 × 2160 píxeles (16:9)."
   },
   {
    "f": "Resolución mínima de la NTI de Digitalización",
    "b": "200 píxeles por pulgada (ppp), en B/N, color o escala de grises."
   },
   {
    "f": "Conector de Apple para carga y datos (hasta el iPhone 14)",
    "b": "Lightning (8 pines). Desde el iPhone 15 se usa USB-C."
   },
   {
    "f": "Función de H.245",
    "b": "Protocolo de control de H.323: negociación de capacidades y apertura y cierre de canales lógicos multimedia."
   },
   {
    "f": "Panel LCD con mejor color y ángulos de visión",
    "b": "IPS. TN es más rápido y barato; VA ofrece más contraste."
   },
   {
    "f": "Límite de tamaño de fichero en FAT32",
    "b": "4 GiB por fichero. exFAT lo supera y es nativo en Windows y macOS."
   }
  ]
 },
 {
  "b": "II",
  "t": 3,
  "tit": "Tipos abstractos, estructuras de datos, ficheros, algoritmos y formatos",
  "normas": [
   {
    "nombre": "RFC 4180 · Formato CSV",
    "url": "https://www.rfc-editor.org/rfc/rfc4180"
   },
   {
    "nombre": "RFC 8259 · Formato JSON",
    "url": "https://www.rfc-editor.org/rfc/rfc8259"
   },
   {
    "nombre": "NTI de Catálogo de estándares (Resolución de 2012, act. 2023)",
    "url": "https://administracionelectronica.gob.es/pae_Home/pae_Estrategias/pae_Interoperabilidad_Inicio/pae_Normas_tecnicas_de_interoperabilidad.html"
   }
  ],
  "resumen": "Tipos abstractos de datos, estructuras lineales (pilas, colas, listas) y no lineales (árboles y grafos), tablas hash, análisis de complejidad, algoritmos de búsqueda y ordenación, esquemas algorítmicos, organización de ficheros y formatos de información.",
  "clave": [
   "Pila LIFO; cola FIFO. Un TAD no impone la implementación.",
   "Recorridos: preorden R-I-D, inorden I-R-D (ordenado en un ABB), postorden I-D-R.",
   "Árbol binario de h niveles: como máximo 2^h − 1 nodos.",
   "Quicksort O(n²) en el peor caso; mergesort y heapsort O(n log n); counting/radix/bucket, lineales.",
   "Dijkstra: caminos mínimos con pesos no negativos (voraz).",
   "CSV (RFC 4180) y JSON (RFC 8259); PDF/A prohíbe cifrado y JavaScript; AV1 es un códec abierto."
  ],
  "secciones": [
   {
    "h": "1. Tipos abstractos de datos (TAD) y estructuras lineales",
    "p": "Un TAD define un conjunto de valores y las operaciones que se pueden hacer con ellos, con independencia de cómo se implementen (encapsulamiento y ocultación de la representación). Ejemplo: el TAD Cola se puede implementar con un vector circular o con una lista enlazada.",
    "tabla": {
     "cols": [
      "Estructura",
      "Política / acceso",
      "Operaciones y coste"
     ],
     "rows": [
      [
       "Vector (array)",
       "Acceso directo por índice; tamaño fijo y elementos contiguos",
       "Acceso O(1); insertar en medio O(n)"
      ],
      [
       "Lista enlazada (simple, doble, circular)",
       "Nodos con puntero al siguiente (y al anterior)",
       "Insertar/borrar con referencia O(1); buscar O(n)"
      ],
      [
       "Pila (stack)",
       "LIFO: el último en entrar es el primero en salir",
       "push, pop, top/cima: O(1). Llamadas recursivas, deshacer, evaluar expresiones"
      ],
      [
       "Cola (queue)",
       "FIFO: se inserta por el final y se extrae por el frente",
       "encolar, desencolar: O(1). Colas de impresión, BFS"
      ],
      [
       "Bicola (deque)",
       "Inserción y extracción por ambos extremos",
       "O(1) en los extremos"
      ],
      [
       "Cola de prioridad",
       "Sale primero el de mayor prioridad",
       "Con montículo (heap): insertar y extraer O(log n)"
      ]
     ]
    }
   },
   {
    "h": "2. Árboles",
    "lista": [
     "Conceptos: raíz, nodo hoja, grado (número de hijos), nivel (la raíz es el nivel 1, o 0 según el convenio que fije el enunciado) y altura.",
     "Árbol binario: cada nodo tiene como máximo 2 hijos. Máximo de nodos en el nivel k: 2^(k−1). Con h niveles (raíz = nivel 1): como máximo 2^h − 1 nodos (4 niveles → 15 nodos).",
     "Recorridos en profundidad: preorden (raíz → izquierdo → derecho), inorden (izquierdo → raíz → derecho; en un árbol binario de búsqueda devuelve los elementos ordenados) y postorden (izquierdo → derecho → raíz). En anchura: por niveles, usando una cola.",
     "Árbol binario de búsqueda (ABB): a la izquierda los menores y a la derecha los mayores. Búsqueda O(log n) si está equilibrado y O(n) si degenera en lista.",
     "AVL: equilibrado por altura; el factor de equilibrio de cada nodo es −1, 0 o +1 y se corrige con rotaciones simples o dobles.",
     "Rojo-negro: cada nodo es rojo o negro; la raíz y las hojas nulas son negras; un nodo rojo no puede tener hijos rojos; todos los caminos de un nodo a sus hojas tienen el mismo número de nodos negros. Garantiza altura O(log n) (Java TreeMap, C++ std::map).",
     "Árbol 2-3-4: nodos con 2, 3 o 4 hijos (1, 2 o 3 claves); todas las hojas están al mismo nivel; es equivalente a un rojo-negro.",
     "Árbol B de orden m: nodos con varias claves, todas las hojas al mismo nivel; minimiza los accesos a disco. Árbol B+: los datos solo están en las hojas, enlazadas entre sí para recorridos por rango. Son la base de los índices de los SGBD.",
     "Montículo (heap): árbol binario completo en el que cada padre es ≥ (max-heap) o ≤ (min-heap) que sus hijos. Trie: árbol de prefijos para cadenas (autocompletado)."
    ]
   },
   {
    "h": "3. Grafos y tablas hash",
    "lista": [
     "Grafo G = (V, A): vértices y aristas; dirigido o no dirigido; ponderado; conexo; un DAG es un grafo dirigido acíclico.",
     "Representación: matriz de adyacencia (espacio O(V²), ideal para grafos densos) o listas de adyacencia (O(V + A), ideal para grafos dispersos).",
     "Recorridos: en anchura BFS (usa cola; da el camino más corto en número de aristas) y en profundidad DFS (usa pila o recursión).",
     "Caminos mínimos: Dijkstra (desde un vértice origen al resto, pesos NO negativos, voraz), Bellman-Ford (admite pesos negativos y detecta ciclos negativos) y Floyd-Warshall (entre todos los pares, programación dinámica).",
     "Árbol de expansión mínima: Prim y Kruskal (ambos voraces). Ordenación topológica: solo en DAG.",
     "Tabla hash: una función hash transforma la clave en una posición; acceso medio O(1). Colisiones: encadenamiento (listas por posición) o direccionamiento abierto (sondeo lineal, cuadrático o doble hash). El factor de carga mide su ocupación."
    ]
   },
   {
    "h": "4. Algoritmos: complejidad, búsqueda y ordenación",
    "p": "La notación O grande expresa cómo crece el coste con el tamaño n. Orden de mejor a peor: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!). Búsqueda secuencial O(n); búsqueda binaria O(log n), pero exige el vector ORDENADO.",
    "tabla": {
     "cols": [
      "Algoritmo",
      "Caso medio",
      "Peor caso",
      "Estable / memoria"
     ],
     "rows": [
      [
       "Burbuja",
       "O(n²)",
       "O(n²)",
       "Estable; O(1) memoria"
      ],
      [
       "Inserción",
       "O(n²)",
       "O(n²) (mejor caso O(n) si ya está ordenado)",
       "Estable; in situ"
      ],
      [
       "Selección",
       "O(n²)",
       "O(n²)",
       "No estable; in situ"
      ],
      [
       "Shell",
       "≈ O(n^1,3)",
       "Depende de la secuencia de saltos",
       "No estable"
      ],
      [
       "Mergesort (mezcla)",
       "O(n log n)",
       "O(n log n)",
       "Estable; necesita O(n) de memoria extra"
      ],
      [
       "Quicksort (rápido)",
       "O(n log n)",
       "O(n²) con mal pivote",
       "No estable; in situ"
      ],
      [
       "Heapsort (montículo)",
       "O(n log n)",
       "O(n log n)",
       "No estable; in situ"
      ],
      [
       "Counting, Radix, Bucket sort",
       "O(n + k)",
       "Tiempo LINEAL",
       "No comparan elementos; requieren claves acotadas"
      ]
     ]
    },
    "lista": [
     "Divide y vencerás: dividir el problema, resolver las partes y combinar (mergesort, quicksort, búsqueda binaria).",
     "Voraz (greedy): elige en cada paso la mejor opción local sin volver atrás (Dijkstra, Prim, Kruskal, cambio de monedas). No siempre da el óptimo global.",
     "Programación dinámica: guarda las soluciones de los subproblemas solapados (Floyd, mochila 0/1, Fibonacci con memoria).",
     "Vuelta atrás (backtracking): explora el árbol de soluciones y retrocede al llegar a un callejón sin salida (N reinas, sudoku). Ramificación y poda: igual, pero acota y descarta ramas que no mejoran la mejor solución.",
     "Recursividad: la función se llama a sí misma; necesita un caso base que detenga la recursión. Cada llamada ocupa la pila (riesgo de desbordamiento)."
    ]
   },
   {
    "h": "5. Organizaciones de ficheros",
    "tabla": {
     "cols": [
      "Organización",
      "Cómo se localiza un registro",
      "Ventajas e inconvenientes"
     ],
     "rows": [
      [
       "Secuencial",
       "Uno tras otro, en orden de grabación o de clave",
       "Muy eficiente para procesos por lotes; búsqueda puntual lenta; altas en medio costosas"
      ],
      [
       "Relativa / directa (hash)",
       "La posición se calcula a partir de la clave",
       "Acceso directo muy rápido; colisiones y huecos"
      ],
      [
       "Indexada",
       "Un índice clave → dirección",
       "Acceso directo y por rango; mantener el índice tiene coste"
      ],
      [
       "Secuencial indexada (ISAM)",
       "Fichero secuencial ordenado + índice + zona de desbordamiento",
       "Admite acceso secuencial y directo; precisa reorganizaciones periódicas"
      ]
     ]
    },
    "lista": [
     "Registro lógico (el que ve el programa) frente a registro físico o bloque (el que se lee del disco); el factor de bloqueo es el número de registros lógicos por bloque.",
     "Modos de acceso: secuencial (en orden) y directo o aleatorio (por posición o por clave)."
    ]
   },
   {
    "h": "6. Formatos de información y ficheros",
    "tabla": {
     "cols": [
      "Formato",
      "Claves para el examen"
     ],
     "rows": [
      [
       "CSV (RFC 4180)",
       "Registros separados por saltos de línea CRLF y campos por comas; la cabecera es opcional; los campos con comas, comillas dobles o saltos de línea van entre comillas dobles, y una comilla dentro del campo se escapa duplicándola (\"\")"
      ],
      [
       "JSON (RFC 8259)",
       "Valores posibles: objeto, array, número, cadena, true, false y null. Los nombres van entre comillas dobles; no admite comentarios; entre sistemas abiertos debe codificarse en UTF-8"
      ],
      [
       "XML / YAML",
       "XML: etiquetas, validable con DTD o XSD. YAML: basado en sangrado, superconjunto de JSON (configuración, Kubernetes)"
      ],
      [
       "PDF (ISO 32000) y PDF/A (ISO 19005)",
       "PDF/A para archivo a largo plazo: fuentes incrustadas y PROHÍBE cifrado, JavaScript, audio/vídeo y contenido externo. PDF/UA: accesible. PAdES: PDF firmado"
      ],
      [
       "ODF (ISO/IEC 26300) y OOXML (ISO/IEC 29500)",
       "Formatos ofimáticos abiertos: .odt/.ods/.odp y .docx/.xlsx/.pptx"
      ],
      [
       "Imagen",
       "JPEG (compresión con pérdida, fotografía), PNG (sin pérdida, con transparencia), GIF (256 colores, animación), TIFF (digitalización y archivo), SVG (vectorial en XML), WebP y AVIF"
      ],
      [
       "Audio",
       "MP3 y AAC (con pérdida), FLAC (sin pérdida), WAV (sin comprimir), Opus (voz y música en tiempo real)"
      ],
      [
       "Vídeo",
       "Contenedores: MP4, MKV, WebM. Códecs: H.264/AVC, H.265/HEVC, VP9 y AV1 (códec de vídeo abierto y sin regalías de la Alliance for Open Media, 2018)"
      ],
      [
       "Compresión y empaquetado",
       "ZIP, 7z, gzip y bzip2 comprimen; tar solo empaqueta (tar.gz = empaqueta y comprime)"
      ]
     ]
    }
   }
  ],
  "trampas": [
   "Pila = LIFO; cola = FIFO. Una cola se puede implementar con un vector circular o con una lista: el TAD no impone la implementación.",
   "Preorden = raíz primero (R-I-D); inorden = raíz en medio; postorden = raíz al final.",
   "Árbol binario de 4 niveles (raíz = nivel 1): como máximo 2⁴ − 1 = 15 nodos.",
   "Quicksort es O(n²) en el peor caso; mergesort y heapsort garantizan O(n log n).",
   "Los únicos que ordenan en tiempo LINEAL son los no comparativos: counting sort, radix sort y bucket sort.",
   "Dijkstra no admite pesos negativos (para eso, Bellman-Ford).",
   "La búsqueda binaria exige datos ordenados.",
   "AV1 es un CÓDEC de vídeo (abierto), no un contenedor ni un formato de audio.",
   "JSON no tiene tipo «fecha» ni admite comentarios; true, false y null van en minúsculas."
  ],
  "flashcards": [
   {
    "f": "Recorrido raíz → subárbol izquierdo → subárbol derecho",
    "b": "Preorden."
   },
   {
    "f": "Máximo de nodos de un árbol binario de 4 niveles (raíz = nivel 1)",
    "b": "2⁴ − 1 = 15 nodos."
   },
   {
    "f": "¿Qué algoritmos ordenan en tiempo lineal?",
    "b": "Los no basados en comparaciones: counting sort, radix sort y bucket sort (O(n + k))."
   },
   {
    "f": "Complejidad de quicksort en el peor caso",
    "b": "O(n²). En el caso medio, O(n log n)."
   },
   {
    "f": "Algoritmo de camino mínimo desde un origen con pesos no negativos",
    "b": "Dijkstra (voraz). Con pesos negativos: Bellman-Ford. Todos los pares: Floyd-Warshall."
   },
   {
    "f": "Propiedad del árbol rojo-negro sobre los nodos rojos",
    "b": "Un nodo rojo no puede tener hijos rojos; además, todos los caminos tienen el mismo número de nodos negros."
   },
   {
    "f": "Árbol 2-3-4",
    "b": "Nodos con 2, 3 o 4 hijos y todas las hojas al mismo nivel; equivale a un árbol rojo-negro."
   },
   {
    "f": "TAD Cola: política",
    "b": "FIFO: se inserta por el final y se extrae por el frente."
   },
   {
    "f": "CSV (RFC 4180): ¿cómo se escribe una comilla dentro de un campo?",
    "b": "El campo va entre comillas dobles y la comilla interior se duplica (\"\")."
   },
   {
    "f": "Tipos de valor de JSON (RFC 8259)",
    "b": "Objeto, array, número, cadena y los literales true, false y null."
   },
   {
    "f": "¿Qué prohíbe PDF/A?",
    "b": "Cifrado, JavaScript, audio/vídeo y dependencias externas; obliga a incrustar las fuentes."
   },
   {
    "f": "¿Qué es AV1?",
    "b": "Un códec de vídeo abierto y sin regalías de la Alliance for Open Media (2018)."
   },
   {
    "f": "Esquema algorítmico de Prim, Kruskal y Dijkstra",
    "b": "Voraz (greedy)."
   }
  ]
 },
 {
  "b": "II",
  "t": 4,
  "tit": "Sistemas operativos: Windows, Unix/Linux y móviles",
  "normas": [
   {
    "nombre": "POSIX · IEEE Std 1003.1",
    "url": "https://pubs.opengroup.org/onlinepubs/9799919799/"
   },
   {
    "nombre": "Filesystem Hierarchy Standard 3.0",
    "url": "https://refspecs.linuxfoundation.org/fhs.shtml"
   },
   {
    "nombre": "Android · arquitectura de la plataforma",
    "url": "https://developer.android.com/guide/platform"
   }
  ],
  "resumen": "Funciones y elementos de un sistema operativo, gestión de procesos e hilos, concurrencia e interbloqueo, planificación, memoria virtual y sistemas de ficheros. Particularidades de Windows, Unix/Linux, macOS y de los sistemas para móviles (Android, iOS).",
  "clave": [
   "El PCB guarda la información de cada proceso (PID, estado, PC, registros…).",
   "Round Robin: quantum de CPU rotatorio y expulsivo.",
   "Interbloqueo: exclusión mutua, retención y espera, no expulsión y espera circular (Coffman).",
   "Linux: /etc configuración, /var/log registros; mv renombra; permisos r=4, w=2, x=1.",
   "Android: núcleo Linux, ART y ficheros .dex; iOS: XNU y sandboxing.",
   "exFAT: soportes grandes en Windows y macOS; FAT32 limita los ficheros a 4 GiB."
  ],
  "secciones": [
   {
    "h": "1. Concepto, funciones y elementos constitutivos",
    "p": "El sistema operativo gestiona los recursos del equipo (CPU, memoria, E/S, ficheros) y ofrece una interfaz a usuarios y programas. Funciona en dos modos: núcleo o supervisor (acceso total al hardware) y usuario (restringido). Los programas piden servicios al núcleo mediante llamadas al sistema.",
    "tabla": {
     "cols": [
      "Tipo de núcleo (kernel)",
      "Descripción",
      "Ejemplos"
     ],
     "rows": [
      [
       "Monolítico",
       "Todos los servicios (drivers, ficheros, red) se ejecutan en modo núcleo; rápido pero menos aislado",
       "Linux (con módulos cargables), Unix clásicos"
      ],
      [
       "Microkernel",
       "Núcleo mínimo (IPC, planificación, memoria); el resto, como servidores en modo usuario",
       "Minix, QNX, seL4"
      ],
      [
       "Híbrido",
       "Mezcla de ambos",
       "Windows NT (Windows 10/11, Server), XNU de macOS e iOS"
      ]
     ]
    },
    "lista": [
     "Funciones del kernel: gestión de procesos y planificación, gestión de memoria, controladores de E/S, sistema de ficheros, comunicación entre procesos (IPC), red y seguridad.",
     "Shell o intérprete de órdenes: interfaz de texto (bash, zsh, PowerShell, cmd). La interfaz gráfica es otra capa (GNOME, KDE, el Explorador de Windows).",
     "Clasificación: monousuario/multiusuario, monotarea/multitarea, de tiempo real, distribuidos, embebidos y móviles."
    ]
   },
   {
    "h": "2. Procesos, hilos y concurrencia",
    "lista": [
     "Proceso: programa en ejecución con su propio espacio de direcciones. Estados: nuevo → listo → en ejecución → bloqueado (esperando E/S) → terminado.",
     "PCB (bloque de control de proceso): estructura del SO con toda la información de un proceso: PID, estado, contador de programa, registros, prioridad, memoria asignada, ficheros abiertos y E/S. Se guarda y se restaura en cada cambio de contexto.",
     "Hilo (thread): unidad de ejecución dentro de un proceso; los hilos de un mismo proceso comparten memoria y recursos. El multihilo permite que un proceso ejecute varias tareas de forma concurrente.",
     "Sección crítica y exclusión mutua: semáforos (Dijkstra, operaciones P/wait y V/signal), mutex, monitores y variables de condición. Problemas clásicos: productor-consumidor, lectores-escritores, filósofos comensales.",
     "Interbloqueo (deadlock): exige las 4 condiciones de Coffman a la vez: exclusión mutua, retención y espera, no expulsión (no apropiación) y espera circular. Estrategias: prevención (romper una condición), evitación (algoritmo del banquero), detección y recuperación, o ignorarlo («algoritmo del avestruz»).",
     "Inanición (starvation): un proceso nunca obtiene el recurso; se soluciona con envejecimiento (aging)."
    ]
   },
   {
    "h": "3. Planificación de la CPU",
    "tabla": {
     "cols": [
      "Algoritmo",
      "Funcionamiento",
      "Observaciones"
     ],
     "rows": [
      [
       "FCFS / FIFO",
       "Por orden de llegada; no expulsivo",
       "Simple; sufre efecto convoy"
      ],
      [
       "SJF",
       "Primero el trabajo más corto; no expulsivo",
       "Tiempo medio de espera mínimo; inanición de los largos"
      ],
      [
       "SRTF",
       "Versión expulsiva de SJF (menor tiempo restante)",
       "Requiere estimar duraciones"
      ],
      [
       "Round Robin (turno rotatorio)",
       "Cada proceso recibe un QUANTUM de CPU; al agotarlo vuelve al final de la cola",
       "Expulsivo; propio de sistemas de tiempo compartido. Quantum muy pequeño = demasiados cambios de contexto"
      ],
      [
       "Prioridades",
       "Se ejecuta el de mayor prioridad (expulsivo o no)",
       "Inanición → envejecimiento"
      ],
      [
       "Colas multinivel (con realimentación)",
       "Varias colas con distintas políticas; los procesos pueden cambiar de cola",
       "Lo usan los SO de propósito general"
      ]
     ]
    }
   },
   {
    "h": "4. Memoria y sistemas de ficheros",
    "lista": [
     "Memoria virtual: cada proceso ve un espacio de direcciones propio y mayor que la RAM física; la MMU traduce direcciones lógicas a físicas y la TLB es la caché de esa traducción.",
     "Paginación: páginas lógicas de tamaño fijo en marcos físicos; elimina la fragmentación externa (puede haber interna). Segmentación: segmentos de tamaño variable con significado lógico (código, datos, pila).",
     "Algoritmos de reemplazo de páginas: FIFO (sufre la anomalía de Belady: más marcos pueden dar más fallos), LRU (la menos usada recientemente), reloj o segunda oportunidad y Óptimo (teórico). Hiperpaginación (thrashing): el sistema pasa más tiempo paginando que ejecutando.",
     "Sistemas de ficheros: FAT32 (ficheros de hasta 4 GiB), exFAT (soportes extraíbles grandes, nativo en Windows y macOS), NTFS (journaling, ACL, cifrado EFS, compresión, cuotas), ReFS (servidores Windows), ext4, XFS y Btrfs (Linux), ZFS y APFS (macOS, iOS; instantáneas y cifrado)."
    ]
   },
   {
    "h": "5. Sistemas Windows",
    "lista": [
     "Familia NT de núcleo híbrido. Cliente: Windows 10 (fin de soporte el 14-10-2025, salvo ESU) y Windows 11 (requiere UEFI con Secure Boot y TPM 2.0). Servidor: Windows Server 2019, 2022 y 2025.",
     "Ediciones de Windows 11: Home, Pro, Enterprise, Education. Pro/Enterprise añaden unión a dominio, BitLocker completo, Hyper-V y directivas de grupo.",
     "Registro de Windows: base de datos jerárquica de configuración (HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER, HKEY_CLASSES_ROOT, HKEY_USERS, HKEY_CURRENT_CONFIG).",
     "Servicios (services.msc), Administrador de tareas, Visor de eventos, consola MMC, PowerShell (cmdlets verbo-sustantivo: Get-Service, Get-Process) y Windows Terminal. La administración avanzada (Active Directory, GPO, sfc, DISM) se estudia en el tema IV.1."
    ]
   },
   {
    "h": "6. Sistemas Unix y Linux",
    "lista": [
     "Unix nació en 1969 en los Bell Labs (Ken Thompson y Dennis Ritchie; reescrito en C en 1973). Linux es un núcleo creado por Linus Torvalds en 1991 (licencia GPLv2); junto con las herramientas GNU forma GNU/Linux. POSIX estandariza la interfaz.",
     "Distribuciones: Debian, Ubuntu (paquetes .deb, gestor apt), Red Hat Enterprise Linux, Fedora, Rocky y Alma (.rpm, gestor dnf/yum), SUSE (zypper).",
     "Jerarquía FHS: / (raíz), /bin y /sbin (binarios), /etc (ficheros de configuración del sistema), /home (usuarios), /root (administrador), /var (datos variables: /var/log para registros), /tmp (temporales), /usr (programas y bibliotecas), /boot (arranque), /dev (dispositivos), /proc y /sys (sistemas de ficheros virtuales del kernel), /opt (software adicional), /mnt y /media (montajes).",
     "Todo es un fichero: también los dispositivos. Permisos u/g/o con r=4, w=2, x=1 (754 = rwxr-xr--); especiales SUID (4), SGID (2) y sticky bit (1, en /tmp).",
     "Órdenes básicas: ls, cd, pwd, cp, mv (mover y también RENOMBRAR: mv PAGOS RECIBOS), rm, mkdir, cat, less, grep, find, ps, top, kill, chmod, chown, df, du. El arranque y los servicios los gestiona systemd (systemctl) en la mayoría de distribuciones.",
     "macOS es un Unix certificado con núcleo XNU (Darwin). Versiones recientes: 13 Ventura, 14 Sonoma, 15 Sequoia y, desde 2025, macOS 26 Tahoe (Apple numera todos sus sistemas por el año)."
    ]
   },
   {
    "h": "7. Sistemas operativos para dispositivos móviles",
    "tabla": {
     "cols": [
      "Aspecto",
      "Android",
      "iOS / iPadOS"
     ],
     "rows": [
      [
       "Núcleo",
       "Linux (modificado)",
       "XNU (Darwin), el mismo de macOS"
      ],
      [
       "Ejecución de apps",
       "ART (Android Runtime) desde Android 5.0; sustituyó a la máquina virtual Dalvik. Bytecode en ficheros .dex (Dalvik Executable)",
       "Código nativo compilado (Swift, Objective-C)"
      ],
      [
       "Paquetes y tiendas",
       "APK y AAB (Android App Bundle); Google Play y otras tiendas",
       "IPA; App Store (y tiendas alternativas en la UE por la DMA)"
      ],
      [
       "Arquitectura",
       "Kernel Linux → HAL (capa de abstracción del hardware) → bibliotecas nativas y ART → framework Java/Kotlin → apps",
       "Core OS → Core Services → Media → Cocoa Touch"
      ],
      [
       "Seguridad",
       "Sandbox por UID de Linux, SELinux, permisos en tiempo de ejecución, cifrado basado en ficheros",
       "Sandboxing de apps (cada app solo accede a sus propios recursos), firma de código, Secure Enclave, cifrado de datos"
      ],
      [
       "Desarrollo",
       "Android SDK (Java/Kotlin); NDK para código nativo C/C++",
       "Xcode, Swift/SwiftUI"
      ]
     ]
    },
    "lista": [
     "Capas de personalización de Android: One UI (Samsung), HyperOS y antes MIUI (Xiaomi), OxygenOS (OnePlus), ColorOS (Oppo), EMUI (Huawei). Pixel UI es la de Google.",
     "Gestión corporativa de móviles mediante MDM/UEM (Intune, Workspace ONE, Jamf, Apple Business/School Manager) y modelos BYOD, COPE y COBO (tema IV.4)."
    ]
   }
  ],
  "trampas": [
   "El PCB es la estructura de datos que contiene la información de cada proceso.",
   "Round Robin es el planificador del quantum; es expulsivo.",
   "Las 4 condiciones de Coffman deben darse A LA VEZ para que haya interbloqueo.",
   "FIFO de reemplazo de páginas sufre la anomalía de Belady; LRU no.",
   "En Linux, renombrar un fichero es mv (no existe la orden «rename» estándar POSIX con esa sintaxis).",
   "/etc guarda la CONFIGURACIÓN del sistema; los registros están en /var/log.",
   "Android usa el kernel LINUX; iOS usa XNU. Los ejecutables Dalvik tienen extensión .dex.",
   "exFAT es el formato nativo de Windows y macOS para unidades grandes; FAT32 limita los ficheros a 4 GiB."
  ],
  "flashcards": [
   {
    "f": "¿Qué es el PCB?",
    "b": "Bloque de control de proceso: estructura con PID, estado, contador de programa, registros, memoria y E/S de un proceso."
   },
   {
    "f": "Planificador que asigna un quantum de CPU de forma rotatoria",
    "b": "Round Robin (expulsivo)."
   },
   {
    "f": "Condiciones de Coffman",
    "b": "Exclusión mutua, retención y espera, no expulsión y espera circular."
   },
   {
    "f": "Algoritmo para evitar el interbloqueo",
    "b": "Algoritmo del banquero (Dijkstra)."
   },
   {
    "f": "Anomalía de Belady",
    "b": "Con reemplazo FIFO, aumentar los marcos puede aumentar los fallos de página."
   },
   {
    "f": "Contenido del directorio /etc",
    "b": "Ficheros de configuración del sistema y de los servicios."
   },
   {
    "f": "Renombrar en Linux el fichero PAGOS como RECIBOS",
    "b": "mv PAGOS RECIBOS"
   },
   {
    "f": "Núcleo de Android y de iOS",
    "b": "Android: Linux. iOS: XNU (Darwin)."
   },
   {
    "f": "Extensión de los ejecutables Dalvik",
    "b": ".dex (Dalvik Executable). Hoy los ejecuta ART."
   },
   {
    "f": "¿Para qué sirve el Android NDK?",
    "b": "Para desarrollar partes de la app en código nativo C/C++."
   },
   {
    "f": "Tipo de núcleo de Windows NT",
    "b": "Híbrido."
   },
   {
    "f": "Requisitos de seguridad de hardware de Windows 11",
    "b": "UEFI con Secure Boot y TPM 2.0."
   },
   {
    "f": "Versión de macOS de 2025",
    "b": "macOS 26 Tahoe (Apple numera por año)."
   }
  ]
 },
 {
  "b": "II",
  "t": 5,
  "tit": "Sistemas de gestión de bases de datos relacionales, orientados a objetos y NoSQL",
  "normas": [
   {
    "nombre": "E. F. Codd (1970): A Relational Model of Data for Large Shared Data Banks",
    "url": "https://dl.acm.org/doi/10.1145/362384.362685"
   },
   {
    "nombre": "ODMG 3.0 · Object Data Standard",
    "url": "https://www.odbms.org/odmg-standard/"
   },
   {
    "nombre": "ISO/IEC 9075 (SQL) e ISO/IEC 39075:2024 (GQL)"
   }
  ],
  "resumen": "Qué es un SGBD, sus objetivos, la arquitectura ANSI/SPARC de tres niveles y sus componentes; transacciones ACID y niveles de aislamiento; modelo relacional; bases de datos orientadas a objetos (manifiesto, OID, ODMG/OQL) y objeto-relacionales; y bases de datos NoSQL (CAP, BASE y sus cuatro familias).",
  "clave": [
   "ACID: atomicidad, consistencia, aislamiento y durabilidad.",
   "ANSI/SPARC: niveles externo, conceptual e interno (independencia lógica y física).",
   "Grado = número de columnas; cardinalidad = número de filas.",
   "OID: generado por el sistema, único, inmutable e independiente de los valores.",
   "ODMG: ODL y OQL; colecciones set, bag, list, array y dictionary (struct no es colección).",
   "NoSQL: clave-valor (Redis), documental (MongoDB), columnar (Cassandra) y grafos (Neo4j con Cypher). CAP y BASE."
  ],
  "secciones": [
   {
    "h": "1. SGBD: objetivos, arquitectura y componentes",
    "p": "Un sistema gestor de bases de datos (SGBD) es el software que permite definir, crear, mantener y consultar una base de datos controlando el acceso concurrente, la integridad, la seguridad y la recuperación ante fallos.",
    "lista": [
     "Objetivos: independencia de los datos (física: cambiar el almacenamiento sin afectar al esquema; lógica: cambiar el esquema conceptual sin afectar a las aplicaciones), integridad, seguridad, concurrencia, recuperación, redundancia controlada y acceso eficiente.",
     "Arquitectura ANSI/SPARC de tres niveles: externo (vistas de cada usuario), conceptual (esquema lógico global) e interno (almacenamiento físico). Las correspondencias entre niveles dan la independencia de datos.",
     "Lenguajes: DDL (definición: CREATE, ALTER, DROP), DML (manipulación: SELECT, INSERT, UPDATE, DELETE) y DCL (control: GRANT, REVOKE); TCL (COMMIT, ROLLBACK).",
     "Componentes: diccionario de datos o catálogo (metadatos: tablas, columnas, usuarios, privilegios), procesador y optimizador de consultas (plan de ejecución), gestor de transacciones, gestor de concurrencia (bloqueos o MVCC), gestor de recuperación (registro o log, puntos de control, rehacer/deshacer), gestor de almacenamiento y búferes, y gestor de seguridad y autorización.",
     "Evolución de modelos: jerárquico (IMS de IBM), en red (CODASYL), relacional (Codd, 1970), orientado a objetos, objeto-relacional, NoSQL y NewSQL."
    ]
   },
   {
    "h": "2. Transacciones: ACID y aislamiento",
    "tabla": {
     "cols": [
      "Propiedad ACID",
      "Significado"
     ],
     "rows": [
      [
       "Atomicidad",
       "La transacción se ejecuta entera o no se ejecuta (todo o nada)"
      ],
      [
       "Consistencia",
       "Lleva la base de datos de un estado válido a otro válido, respetando las restricciones"
      ],
      [
       "Aislamiento (Isolation)",
       "Las transacciones concurrentes no interfieren entre sí"
      ],
      [
       "Durabilidad",
       "Una vez confirmada (COMMIT), el cambio persiste aunque falle el sistema"
      ]
     ]
    },
    "lista": [
     "Niveles de aislamiento de SQL (de menor a mayor): READ UNCOMMITTED (permite lecturas sucias), READ COMMITTED (evita lecturas sucias), REPEATABLE READ (evita además lecturas no repetibles) y SERIALIZABLE (evita también los fantasmas).",
     "Anomalías: lectura sucia (leer datos no confirmados), lectura no repetible (el mismo dato cambia entre dos lecturas) y fantasma (aparecen o desaparecen filas que cumplen la condición).",
     "Control de concurrencia: bloqueo en dos fases (2PL), bloqueos compartidos y exclusivos, marcas de tiempo y MVCC (multiversión: PostgreSQL, Oracle). Los interbloqueos se detectan con el grafo de espera."
    ]
   },
   {
    "h": "3. SGBD relacionales",
    "lista": [
     "Relación = tabla; tupla = fila; atributo = columna; dominio = conjunto de valores permitidos. Grado = número de atributos (columnas); cardinalidad = número de tuplas (filas). Una tabla de 4 columnas y 7 filas tiene grado 4 y cardinalidad 7.",
     "Claves: superclave (identifica la tupla), clave candidata (superclave mínima), clave primaria (la candidata elegida; única y no nula), claves alternativas y clave ajena o foránea (atributos que referencian la clave primaria de otra tabla: pueden repetirse y, salvo restricción, ser nulos; garantizan la integridad referencial).",
     "Restricciones de integridad: de entidad (la clave primaria no admite nulos), referencial (ON DELETE/UPDATE CASCADE, SET NULL, RESTRICT), de dominio y reglas de negocio (CHECK, disparadores).",
     "Las 12 reglas de Codd (numeradas de 0 a 12): fundamento, información (todo en tablas), acceso garantizado, tratamiento sistemático de nulos, catálogo dinámico relacional, sublenguaje completo, actualización de vistas, inserción/actualización/borrado de alto nivel, independencia física, independencia lógica, independencia de integridad, independencia de distribución y no subversión.",
     "Productos: Oracle Database, Microsoft SQL Server, PostgreSQL, MySQL, MariaDB, IBM Db2, SQLite (embebida). El diseño relacional y la normalización se estudian en el tema III.1 y SQL en el III.3."
    ]
   },
   {
    "h": "4. Bases de datos orientadas a objetos y objeto-relacionales",
    "p": "Un SGBD orientado a objetos (SGBDOO) almacena objetos con su estado y comportamiento, eliminando el «desajuste de impedancia» entre el modelo de objetos de la aplicación y las tablas relacionales.",
    "lista": [
     "Manifiesto de las BDOO (Atkinson y otros, 1989). Características obligatorias: objetos complejos, identidad de objeto, encapsulamiento, tipos o clases, herencia (jerarquías), sobrescritura y sobrecarga con ligadura tardía, completitud computacional, extensibilidad, persistencia, gestión del almacenamiento secundario, concurrencia, recuperación y consultas ad hoc. Opcionales: herencia múltiple, comprobación e inferencia de tipos, distribución, transacciones de diseño y versiones.",
     "OID (identificador de objeto): lo genera el sistema, es único, inmutable durante toda la vida del objeto, no se reutiliza, es independiente de los valores de sus atributos y normalmente no es visible para el usuario.",
     "Constructores de tipos: atómicos, tupla o struct (constructor de TIPO ESTRUCTURADO, no de colección) y colecciones: set (conjunto sin duplicados), bag (multiconjunto con duplicados), list (ordenada), array y dictionary (pares clave-valor).",
     "Estándar ODMG 3.0: modelo de objetos, ODL (lenguaje de definición de objetos), OQL (lenguaje de consulta de objetos declarativo, con sintaxis inspirada en SQL) y enlaces con C++, Java y Smalltalk.",
     "Productos: ObjectDB, db4o, Versant, ObjectStore, GemStone/S, InterSystems IRIS/Caché (multimodelo).",
     "Objeto-relacionales: extienden el modelo relacional con tipos definidos por el usuario, herencia de tablas, tipos estructurados y colecciones (SQL:1999 y posteriores): PostgreSQL, Oracle, Db2. En la práctica, los ORM (Hibernate/JPA, Entity Framework) hacen la correspondencia objeto-tabla."
    ]
   },
   {
    "h": "5. Bases de datos NoSQL",
    "p": "NoSQL («not only SQL») agrupa SGBD no relacionales pensados para escalar horizontalmente (sharding y replicación), con esquema flexible y grandes volúmenes de datos distribuidos.",
    "tabla": {
     "cols": [
      "Familia",
      "Modelo de datos",
      "Ejemplos"
     ],
     "rows": [
      [
       "Clave-valor",
       "Diccionario distribuido; el valor es opaco para el SGBD",
       "Redis, Riak, Amazon DynamoDB, Voldemort, Memcached (caché)"
      ],
      [
       "Documental",
       "Documentos JSON/BSON/XML autodescriptivos y anidados",
       "MongoDB (BSON), CouchDB (JSON por HTTP), Couchbase, Firestore"
      ],
      [
       "Columnar / familias de columnas",
       "Filas con columnas dinámicas agrupadas en familias",
       "Apache Cassandra (CQL), HBase, Google Bigtable, ScyllaDB"
      ],
      [
       "Grafos",
       "Nodos, relaciones y propiedades",
       "Neo4j (lenguaje Cypher), JanusGraph, Amazon Neptune, ArangoDB; lenguajes Gremlin y GQL (ISO/IEC 39075:2024)"
      ]
     ]
    },
    "lista": [
     "Teorema CAP (Brewer): un sistema distribuido no puede garantizar a la vez Consistencia, Disponibilidad (Availability) y Tolerancia a particiones; ante una partición hay que elegir entre C y A (sistemas CP como HBase o MongoDB; AP como Cassandra o CouchDB).",
     "BASE frente a ACID: Basically Available, Soft state, Eventual consistency (consistencia eventual).",
     "Otros tipos: series temporales (InfluxDB, TimescaleDB), búsqueda (Elasticsearch, OpenSearch), vectoriales para IA (Milvus, Qdrant, pgvector) y multimodelo (ArangoDB, Azure Cosmos DB).",
     "NewSQL: escalabilidad horizontal manteniendo SQL y ACID (Google Spanner, CockroachDB, TiDB)."
    ]
   }
  ],
  "trampas": [
   "Grado = número de COLUMNAS (atributos); cardinalidad = número de FILAS (tuplas).",
   "Una clave ajena PUEDE repetirse y, salvo NOT NULL, tomar valor nulo; la primaria no.",
   "El OID es independiente de los valores de los atributos y no cambia aunque cambie el estado del objeto.",
   "Tuple/struct es un constructor de tipo estructurado, NO de colección (las colecciones son set, bag, list, array y dictionary).",
   "OQL es el lenguaje de consulta de ODMG; Cypher es el de Neo4j (grafos); CQL es el de Cassandra.",
   "MongoDB es documental (BSON); Cassandra es de familias de columnas; Redis es clave-valor; Neo4j es de grafos.",
   "ACID: la «I» es Aislamiento (Isolation) y la «C», Consistencia.",
   "CAP: ante una partición de red no se pueden tener a la vez consistencia y disponibilidad."
  ],
  "flashcards": [
   {
    "f": "Significado de ACID",
    "b": "Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad."
   },
   {
    "f": "Niveles de la arquitectura ANSI/SPARC",
    "b": "Externo (vistas), conceptual (esquema global) e interno (físico)."
   },
   {
    "f": "Tabla de 4 columnas y 7 filas: grado y cardinalidad",
    "b": "Grado 4 (columnas) y cardinalidad 7 (filas)."
   },
   {
    "f": "Nivel de aislamiento que evita lecturas fantasma",
    "b": "SERIALIZABLE."
   },
   {
    "f": "¿Qué es el diccionario de datos?",
    "b": "El catálogo de metadatos del SGBD: tablas, columnas, restricciones, usuarios y privilegios."
   },
   {
    "f": "Características del OID",
    "b": "Generado por el sistema, único, inmutable, no reutilizable e independiente de los valores de los atributos."
   },
   {
    "f": "¿Qué es OQL?",
    "b": "Object Query Language: lenguaje declarativo de consulta de BDOO del estándar ODMG, inspirado en SQL."
   },
   {
    "f": "Constructores de colección en BDOO",
    "b": "set, bag, list, array y dictionary (tuple/struct NO es de colección)."
   },
   {
    "f": "Lenguaje de consulta de Neo4j",
    "b": "Cypher."
   },
   {
    "f": "Cuatro familias NoSQL",
    "b": "Clave-valor, documental, de familias de columnas y de grafos."
   },
   {
    "f": "Teorema CAP",
    "b": "Consistencia, Disponibilidad y Tolerancia a particiones: un sistema distribuido solo puede garantizar dos a la vez."
   },
   {
    "f": "Qué significa BASE en NoSQL",
    "b": "Basically Available, Soft state, Eventual consistency."
   },
   {
    "f": "Ejemplos de SGBD orientados a objetos",
    "b": "ObjectDB, db4o, Versant, ObjectStore, GemStone; InterSystems IRIS/Caché es multimodelo."
   }
  ]
 },
 {
  "b": "II",
  "t": 6,
  "tit": "Inteligencia artificial e inteligencia de negocio (cuadros de mando, OLTP y OLAP)",
  "normas": [
   {
    "nombre": "Reglamento (UE) 2024/1689 de Inteligencia Artificial (RIA)",
    "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=es"
   },
   {
    "nombre": "Reglamento (UE) 2026/1744, Ómnibus digital sobre IA (modifica el RIA)",
    "url": "https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=es"
   },
   {
    "nombre": "Real Decreto 729/2023, Estatuto de la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA)",
    "url": "https://www.boe.es/eli/es/rd/2023/08/22/729"
   },
   {
    "nombre": "Reglamento (UE) 2016/679 (RGPD), art. 22: decisiones individuales automatizadas",
    "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es"
   },
   {
    "nombre": "Directrices éticas para una IA fiable (Comisión Europea, 2019)",
    "url": "https://digital-strategy.ec.europa.eu/es/library/ethics-guidelines-trustworthy-ai"
   },
   {
    "nombre": "ISO/IEC 42001:2023, sistema de gestión de la IA",
    "url": "https://www.iso.org/standard/81230.html"
   },
   {
    "nombre": "NIST AI Risk Management Framework (AI RMF 1.0)",
    "url": "https://www.nist.gov/itl/ai-risk-management-framework"
   },
   {
    "nombre": "OWASP Top 10 para aplicaciones de LLM",
    "url": "https://genai.owasp.org/llm-top-10/"
   }
  ],
  "resumen": "Tema nuevo del programa de 2026 que mezcla dos mundos. Por un lado, la inteligencia artificial: conceptos y evolución, aprendizaje automático, redes neuronales, IA generativa y grandes modelos de lenguaje (LLM), evaluación de modelos, aplicaciones en la Administración, riesgos y uso responsable, y el marco normativo (Reglamento europeo de IA con el Ómnibus de 2026, AESIA, RGPD, ISO/IEC 42001). Por otro, la inteligencia de negocio: data warehouse (Inmon y Kimball), modelado dimensional, ETL, big data, OLTP frente a OLAP y cuadros de mando. El tribunal ya pregunta por Kimball (dimensión outrigger) y Machine Learning Services de SQL Server, y la IA aparece en los supuestos de 2025.",
  "clave": [
   "Aprendizaje supervisado = datos etiquetados (clasificación si la salida es una categoría; regresión si es un número). No supervisado = sin etiquetas (clustering, reducción de dimensionalidad, reglas de asociación). Por refuerzo = un agente aprende con recompensas.",
   "Los LLM se basan en la arquitectura Transformer (mecanismo de atención, 2017) y predicen el siguiente token. RAG recupera documentos propios y los usa para responder: no reentrena el modelo. El ajuste fino (fine-tuning) sí modifica los pesos.",
   "Métricas: exactitud = (VP+VN)/total; precisión = VP/(VP+FP); exhaustividad o sensibilidad (recall) = VP/(VP+FN); F1 = media armónica de precisión y recall. Sobreajuste = aprende de memoria y generaliza mal.",
   "Reglamento de IA (UE) 2024/1689: en vigor desde el 1-8-2024; prohibiciones y alfabetización en IA desde el 2-2-2025; modelos de uso general desde el 2-8-2025. El Ómnibus (Reglamento (UE) 2026/1744, en vigor el 27-7-2026) aplaza el alto riesgo al 2-12-2027 (anexo III) y al 2-8-2028 (anexo I) y añade prohibiciones desde el 2-12-2026.",
   "Niveles de riesgo del RIA: inaceptable (prohibido), alto (requisitos estrictos), limitado (transparencia) y mínimo. Multas de hasta 35 millones de euros o el 7 % del volumen de negocio mundial por prácticas prohibidas.",
   "AESIA (A Coruña; Estatuto: RD 729/2023) es la autoridad española de supervisión de la IA. ISO/IEC 42001:2023 es la norma de sistema de gestión de la IA.",
   "Inmon: top-down, DW corporativo normalizado (3FN); DW = orientado a temas, integrado, no volátil y variante en el tiempo. Kimball: bottom-up, data marts dimensionales (estrella) unidos por dimensiones conformadas.",
   "Tabla de HECHOS (medidas) en el centro; DIMENSIONES alrededor. Estrella = dimensiones desnormalizadas; copo de nieve = normalizadas; outrigger = dimensión enlazada desde otra dimensión. SCD tipo 1 sobrescribe, tipo 2 añade fila con histórico, tipo 3 añade columna.",
   "OLTP = transaccional, normalizado, muchas escrituras cortas. OLAP = analítico, desnormalizado, consultas de agregación. MOLAP (cubo multidimensional), ROLAP (sobre relacional), HOLAP (híbrido). Operaciones: drill-down, roll-up, slice, dice y pivot."
  ],
  "secciones": [
   {
    "h": "1. Concepto, evolución y enfoques de la inteligencia artificial",
    "p": [
     "La inteligencia artificial (IA) es la rama de la informática que desarrolla sistemas capaces de realizar tareas que asociamos con la inteligencia humana: percibir, razonar, aprender, comprender y generar lenguaje o tomar decisiones. El Reglamento europeo de IA define el sistema de IA como un sistema basado en máquinas que, con distintos niveles de autonomía, infiere de la información que recibe cómo generar resultados (predicciones, contenidos, recomendaciones o decisiones) que pueden influir en entornos físicos o virtuales.",
     "Hitos que conviene conocer: Alan Turing propone en 1950 el test que lleva su nombre; el término «inteligencia artificial» nace en la conferencia de Dartmouth (1956); los sistemas expertos dominan los años 70 y 80; el aprendizaje profundo despega hacia 2012 gracias a los datos masivos y a las GPU; en 2017 se publica la arquitectura Transformer, base de los grandes modelos de lenguaje que popularizan la IA generativa desde 2022."
    ],
    "tabla": {
     "cols": [
      "Concepto",
      "Qué es",
      "Ejemplo"
     ],
     "rows": [
      [
       "IA débil o estrecha",
       "Especializada en una tarea concreta: es toda la IA real actual",
       "Clasificar correos, traducir, reconocer caras"
      ],
      [
       "IA general (AGI) o fuerte",
       "Capacidad cognitiva general comparable a la humana; objetivo de investigación, no existe hoy",
       "—"
      ],
      [
       "IA simbólica",
       "Conocimiento explícito con reglas y lógica",
       "Sistema experto: base de conocimiento + motor de inferencia (encadenamiento hacia delante, guiado por datos, o hacia atrás, guiado por objetivos)"
      ],
      [
       "IA conexionista o estadística",
       "Aprende patrones a partir de datos",
       "Redes neuronales, aprendizaje automático"
      ],
      [
       "IA generativa",
       "Crea contenido nuevo (texto, imagen, audio, código) a partir de lo aprendido",
       "Asistentes conversacionales, generadores de imágenes"
      ]
     ]
    }
   },
   {
    "h": "2. Aprendizaje automático (machine learning)",
    "p": "El aprendizaje automático permite que un sistema mejore su rendimiento en una tarea a partir de la experiencia (datos) sin programar explícitamente cada regla. Es el núcleo de la IA moderna.",
    "tabla": {
     "cols": [
      "Tipo",
      "Datos",
      "Problemas típicos",
      "Algoritmos"
     ],
     "rows": [
      [
       "Supervisado",
       "Etiquetados (cada ejemplo tiene la respuesta correcta)",
       "Clasificación (spam / no spam) y regresión (predecir un importe)",
       "Regresión lineal y logística, árboles de decisión, random forest, gradient boosting (XGBoost), SVM, k-NN, Naive Bayes, redes neuronales"
      ],
      [
       "No supervisado",
       "Sin etiquetas",
       "Agrupamiento (clustering), reducción de dimensionalidad, detección de anomalías, reglas de asociación (cesta de la compra)",
       "k-means, DBSCAN, clustering jerárquico, PCA, Apriori"
      ],
      [
       "Por refuerzo",
       "Interacción con un entorno: el agente recibe recompensas o penalizaciones",
       "Juegos, robótica, control, optimización de decisiones secuenciales",
       "Q-learning, gradiente de políticas"
      ],
      [
       "Semisupervisado y autosupervisado",
       "Pocos datos etiquetados o etiquetas generadas a partir de los propios datos",
       "Preentrenamiento de los grandes modelos de lenguaje (predecir la palabra siguiente)",
       "Modelos fundacionales"
      ]
     ]
    },
    "lista": [
     "Clasificación frente a regresión: si la salida es una categoría es clasificación (aunque la categoría sea un número de clase); si es un valor continuo es regresión. La regresión LOGÍSTICA, pese a su nombre, es un algoritmo de clasificación.",
     "Ingeniería de características: elegir y transformar las variables de entrada (normalización, codificación de categorías, tratamiento de valores ausentes) suele mejorar más un modelo que cambiar de algoritmo.",
     "Aprendizaje por transferencia (transfer learning): reutilizar un modelo preentrenado y adaptarlo a una tarea nueva con pocos datos."
    ]
   },
   {
    "h": "3. Redes neuronales y aprendizaje profundo",
    "p": "Una red neuronal artificial está formada por neuronas organizadas en capas (entrada, ocultas y salida). Cada neurona calcula una suma ponderada de sus entradas y aplica una función de activación (sigmoide, tanh, ReLU). El entrenamiento ajusta los pesos minimizando una función de pérdida mediante descenso del gradiente y retropropagación (backpropagation). El aprendizaje profundo (deep learning) usa redes con muchas capas ocultas.",
    "tabla": {
     "cols": [
      "Arquitectura",
      "Idea clave",
      "Uso típico"
     ],
     "rows": [
      [
       "Perceptrón (Rosenblatt, 1958)",
       "Una sola neurona; solo separa clases linealmente separables (no resuelve XOR)",
       "Origen histórico de las redes"
      ],
      [
       "Perceptrón multicapa (MLP)",
       "Capas totalmente conectadas",
       "Datos tabulares, clasificación general"
      ],
      [
       "Red convolucional (CNN)",
       "Filtros que detectan patrones locales; capas de convolución y agrupamiento (pooling)",
       "Visión artificial: imágenes, OCR, diagnóstico por imagen"
      ],
      [
       "Red recurrente (RNN, LSTM, GRU)",
       "Memoria de pasos anteriores; LSTM evita el desvanecimiento del gradiente",
       "Secuencias: series temporales, voz (hoy desplazadas por Transformer en texto)"
      ],
      [
       "Transformer (2017)",
       "Mecanismo de atención (self-attention) que relaciona todos los elementos de la secuencia en paralelo",
       "Grandes modelos de lenguaje, traducción, también visión"
      ],
      [
       "GAN",
       "Dos redes compiten: generador y discriminador",
       "Generación de imágenes sintéticas"
      ],
      [
       "Modelos de difusión",
       "Aprenden a eliminar ruido paso a paso",
       "Generación de imágenes a partir de texto"
      ],
      [
       "Autoencoder",
       "Comprime la entrada y la reconstruye",
       "Reducción de dimensionalidad, detección de anomalías"
      ]
     ]
    }
   },
   {
    "h": "4. IA generativa y grandes modelos de lenguaje (LLM)",
    "lista": [
     "Un LLM es un modelo Transformer preentrenado con enormes cantidades de texto para predecir el siguiente token (fragmento de palabra). Después se ajusta para seguir instrucciones y se alinea con preferencias humanas (por ejemplo, con aprendizaje por refuerzo a partir de retroalimentación humana, RLHF).",
     "Conceptos: prompt (instrucción de entrada), token, ventana de contexto (cuánto texto puede tener en cuenta a la vez), temperatura (más alta = respuestas más variadas; más baja = más deterministas), embeddings (vectores numéricos que representan el significado y permiten buscar por similitud en bases de datos vectoriales) y modelos multimodales (texto, imagen y audio).",
     "Formas de adaptar un modelo: ingeniería de prompts (instrucciones claras, ejemplos o few-shot, pedir razonamiento paso a paso), RAG (Retrieval-Augmented Generation: busca documentos relevantes en una base propia y los añade al prompt para responder con fuentes y reducir alucinaciones; NO reentrena el modelo) y ajuste fino (fine-tuning: reentrena parte de los pesos con datos propios).",
     "Agentes: sistemas basados en un LLM que planifican y usan herramientas (búsquedas, APIs, ejecución de código) para completar tareas de varios pasos.",
     "Alucinación: respuesta falsa pero verosímil. Se mitiga con RAG, citas a las fuentes, temperatura baja y revisión humana.",
     "Modelos abiertos frente a cerrados: los de pesos abiertos pueden ejecutarse en infraestructura propia (útil para datos sensibles); los cerrados se usan como servicio en la nube."
    ]
   },
   {
    "h": "5. Ciclo de vida de un modelo y evaluación",
    "p": "Un proyecto de aprendizaje automático sigue un ciclo: definir el problema, obtener y preparar los datos, entrenar, evaluar, desplegar y monitorizar. MLOps aplica las prácticas DevOps a este ciclo (versionado de datos y modelos, despliegue automatizado y vigilancia de la degradación o «deriva» del modelo).",
    "tabla": {
     "cols": [
      "Métrica",
      "Fórmula o definición",
      "Cuándo importa"
     ],
     "rows": [
      [
       "Exactitud (accuracy)",
       "(VP + VN) / total",
       "Clases equilibradas; engaña con clases desequilibradas"
      ],
      [
       "Precisión (precision)",
       "VP / (VP + FP): de lo que marco como positivo, cuánto acierto",
       "Cuando un falso positivo es caro (bloquear un correo legítimo)"
      ],
      [
       "Exhaustividad, sensibilidad (recall)",
       "VP / (VP + FN): de los positivos reales, cuántos encuentro",
       "Cuando un falso negativo es caro (no detectar un fraude o una enfermedad)"
      ],
      [
       "Especificidad",
       "VN / (VN + FP)",
       "Capacidad de reconocer los negativos"
      ],
      [
       "F1",
       "2 · precisión · recall / (precisión + recall)",
       "Equilibrio entre precisión y recall"
      ],
      [
       "AUC-ROC",
       "Área bajo la curva ROC (tasa de verdaderos frente a falsos positivos)",
       "Comparar clasificadores con independencia del umbral"
      ],
      [
       "MAE, RMSE",
       "Error absoluto medio; raíz del error cuadrático medio",
       "Problemas de regresión"
      ]
     ]
    },
    "lista": [
     "Datos de entrenamiento, validación (ajustar hiperparámetros) y prueba (evaluación final, nunca vista en el entrenamiento). La validación cruzada (k-fold) divide los datos en k partes y rota la de prueba.",
     "Sobreajuste (overfitting): el modelo memoriza el entrenamiento y falla con datos nuevos (error bajo en entrenamiento y alto en prueba). Subajuste (underfitting): demasiado simple, falla en ambos. Remedios del sobreajuste: más datos, regularización, simplificar el modelo, parada temprana (early stopping) y dropout en redes.",
     "Sesgo y varianza: un modelo simple tiene mucho sesgo; uno muy complejo, mucha varianza."
    ]
   },
   {
    "h": "6. Tecnologías asociadas y áreas de aplicación",
    "lista": [
     "Procesamiento del lenguaje natural (PLN): traducción automática, resumen, clasificación de textos, análisis de sentimiento, extracción de entidades, asistentes conversacionales.",
     "Visión artificial: reconocimiento y clasificación de imágenes, detección de objetos, OCR inteligente y lectura de documentos.",
     "Voz: reconocimiento (voz a texto) y síntesis (texto a voz).",
     "Otros: sistemas de recomendación, detección de anomalías y fraude, mantenimiento predictivo, robótica, optimización y planificación.",
     "En la Administración: asistentes de atención a la ciudadanía, clasificación y extracción de datos de documentos y expedientes, detección de fraude en subvenciones y prestaciones, traducción a lenguas cooficiales, apoyo a la redacción, análisis de grandes volúmenes de datos, ciberseguridad (detección de anomalías en registros) y ayuda a la programación.",
     "Herramientas: Python (scikit-learn, PyTorch, TensorFlow/Keras, pandas), notebooks Jupyter, R. Machine Learning Services de SQL Server ejecuta scripts de Python y R dentro de la propia base de datos, sin sacar los datos (preguntado en 2023). Plataformas en la nube de los grandes proveedores para entrenar y desplegar modelos."
    ]
   },
   {
    "h": "7. Uso responsable y riesgos de la IA",
    "tabla": {
     "cols": [
      "Riesgo",
      "Descripción",
      "Medidas"
     ],
     "rows": [
      [
       "Sesgo y discriminación",
       "El modelo reproduce sesgos de los datos de entrenamiento",
       "Datos representativos, auditorías de equidad, supervisión humana"
      ],
      [
       "Opacidad («caja negra»)",
       "No se sabe por qué el modelo decide",
       "IA explicable (XAI), documentación, transparencia algorítmica"
      ],
      [
       "Alucinaciones",
       "Respuestas falsas pero verosímiles",
       "RAG con fuentes, revisión humana, no usar para decisiones sin verificación"
      ],
      [
       "Privacidad",
       "Uso indebido de datos personales o fuga de información introducida en el prompt",
       "RGPD, minimización, no introducir datos personales o confidenciales en servicios no autorizados, modelos en infraestructura propia"
      ],
      [
       "Seguridad",
       "Inyección de instrucciones (prompt injection), envenenamiento de datos, ejemplos adversarios, robo del modelo, salida insegura",
       "OWASP Top 10 para LLM, validar entradas y salidas, mínimo privilegio para los agentes"
      ],
      [
       "Desinformación y deepfakes",
       "Contenido sintético engañoso",
       "Marcado y etiquetado del contenido generado (obligación del RIA)"
      ],
      [
       "Otros",
       "Propiedad intelectual, dependencia tecnológica, impacto laboral y consumo energético",
       "Evaluación de impacto, gobernanza, formación"
      ]
     ]
    },
    "lista": [
     "Directrices de la Comisión Europea para una IA fiable (2019): debe ser lícita, ética y robusta, con siete requisitos: acción y supervisión humanas; solidez técnica y seguridad; gestión de la privacidad y de los datos; transparencia; diversidad, no discriminación y equidad; bienestar social y ambiental; y rendición de cuentas.",
     "RGPD, artículo 22: derecho a no ser objeto de una decisión basada únicamente en un tratamiento automatizado que produzca efectos jurídicos o afecte significativamente a la persona, salvo excepciones y con garantías (intervención humana, expresar su punto de vista e impugnar la decisión).",
     "Buenas prácticas en la Administración: supervisión humana de las decisiones, evaluación de impacto (también de protección de datos), registro de los sistemas usados, transparencia algorítmica, formación del personal (alfabetización en IA) y cumplimiento del ENS."
    ]
   },
   {
    "h": "8. Marco normativo y de gobernanza de la IA (diciembre de 2026)",
    "tabla": {
     "cols": [
      "Fecha",
      "Hito del Reglamento de IA (UE) 2024/1689, con las modificaciones del Ómnibus"
     ],
     "rows": [
      [
       "1-8-2024",
       "Entrada en vigor del Reglamento de IA"
      ],
      [
       "2-2-2025",
       "Prácticas prohibidas (riesgo inaceptable) y obligación de alfabetización en IA"
      ],
      [
       "2-8-2025",
       "Obligaciones de los modelos de IA de uso general (GPAI), gobernanza y sanciones"
      ],
      [
       "27-7-2026",
       "Entrada en vigor del Reglamento (UE) 2026/1744 (Ómnibus digital sobre IA), publicado en el DOUE el 24-7-2026"
      ],
      [
       "2-12-2026",
       "Nuevas prohibiciones añadidas por el Ómnibus (contenido sexual íntimo no consentido generado con IA y material de abuso sexual de menores) y plazo para que los sistemas generativos ya comercializados marquen su contenido"
      ],
      [
       "2-12-2027",
       "Obligaciones de los sistemas de alto riesgo del anexo III (empleo, educación, biometría, servicios esenciales, migración, justicia…)"
      ],
      [
       "2-8-2028",
       "Obligaciones de los sistemas de alto riesgo integrados en productos regulados (anexo I)"
      ]
     ]
    },
    "lista": [
     "Enfoque basado en el riesgo: riesgo inaceptable (prácticas prohibidas, como la puntuación social, la manipulación subliminal o la explotación de vulnerabilidades), alto riesgo (gestión de riesgos, calidad de los datos, documentación técnica, registro de actividad, transparencia, supervisión humana, precisión y ciberseguridad, evaluación de la conformidad y, para ciertos responsables del despliegue, evaluación de impacto en los derechos fundamentales), riesgo limitado (transparencia: informar de que se interactúa con una IA y marcar el contenido sintético) y riesgo mínimo (sin obligaciones específicas).",
     "Sanciones máximas: hasta 35 millones de euros o el 7 % del volumen de negocios mundial por prácticas prohibidas; hasta 15 millones o el 3 % por otros incumplimientos; hasta 7,5 millones o el 1 % por facilitar información incorrecta.",
     "Agentes: proveedor (desarrolla el sistema y lo comercializa) y responsable del despliegue (lo usa bajo su autoridad, por ejemplo una Administración pública).",
     "España: AESIA (Agencia Española de Supervisión de la Inteligencia Artificial, con sede en A Coruña; Estatuto aprobado por el RD 729/2023) es la autoridad de vigilancia del mercado; la Estrategia de Inteligencia Artificial 2024 orienta las políticas públicas. El proyecto de ley española de IA decayó con la disolución de las Cortes en 2026.",
     "Normas y marcos: ISO/IEC 42001:2023 (sistema de gestión de la IA, certificable), ISO/IEC 23894 (gestión del riesgo de la IA) y NIST AI RMF 1.0 (2023: funciones gobernar, mapear, medir y gestionar).",
     "El detalle jurídico de protección de datos se estudia en el tema I.7; comprueba siempre el calendario en el texto consolidado del Reglamento."
    ]
   },
   {
    "h": "9. Inteligencia de negocio y almacén de datos (data warehouse)",
    "p": [
     "La inteligencia de negocio (Business Intelligence, BI) es el conjunto de procesos, arquitecturas y herramientas que transforman los datos de la organización en información útil para tomar decisiones. Arquitectura típica: fuentes operacionales → proceso ETL o ELT → almacén de datos (data warehouse) y data marts → servidor OLAP → informes, cuadros de mando y análisis.",
     "Bill Inmon define el data warehouse como una colección de datos orientada a temas, integrada, no volátil y variante en el tiempo, que sirve de apoyo a la toma de decisiones."
    ],
    "tabla": {
     "cols": [
      "Enfoque",
      "Bill Inmon",
      "Ralph Kimball"
     ],
     "rows": [
      [
       "Estrategia",
       "Top-down: primero el DW corporativo",
       "Bottom-up: data marts por procesos de negocio integrados mediante el «bus» de dimensiones conformadas"
      ],
      [
       "Modelo del DW",
       "Normalizado (3FN), CIF (Corporate Information Factory)",
       "Modelado dimensional (esquemas en estrella)"
      ],
      [
       "Definición de DW",
       "Colección de datos orientada a temas, integrada, no volátil y variante en el tiempo",
       "Copia de los datos transaccionales estructurada para consulta y análisis"
      ]
     ]
    },
    "lista": [
     "Orientado a temas: se organiza por áreas de negocio (ciudadanos, expedientes), no por aplicaciones. Integrado: unifica formatos y códigos de varias fuentes. No volátil: los datos se cargan y consultan, no se modifican. Variante en el tiempo: guarda el histórico.",
     "Data mart: subconjunto del DW para un departamento o proceso. Dependiente (se alimenta del DW, enfoque Inmon) o independiente.",
     "ODS (Operational Data Store): almacén intermedio con datos operativos integrados y casi en tiempo real.",
     "Metadatos: describen el origen, la transformación y el significado de cada dato (linaje)."
    ]
   },
   {
    "h": "10. Modelado dimensional (Kimball)",
    "tabla": {
     "cols": [
      "Elemento",
      "Qué es",
      "Ejemplo"
     ],
     "rows": [
      [
       "Tabla de hechos",
       "Centro del esquema: medidas numéricas de un proceso y claves ajenas a las dimensiones; define un grano (nivel de detalle)",
       "Ventas: importe, unidades"
      ],
      [
       "Dimensión",
       "Contexto descriptivo para filtrar y agrupar",
       "Tiempo, producto, territorio, cliente"
      ],
      [
       "Esquema en estrella",
       "Dimensiones desnormalizadas unidas directamente a los hechos",
       "Consulta sencilla y rápida"
      ],
      [
       "Copo de nieve",
       "Dimensiones normalizadas en varias tablas",
       "Menos redundancia, más JOIN"
      ],
      [
       "Constelación o galaxia",
       "Varias tablas de hechos que comparten dimensiones",
       "Ventas y devoluciones con fecha y producto comunes"
      ],
      [
       "Dimensión conformada",
       "Compartida con el mismo significado por varios data marts (bus de Kimball)",
       "Fecha, cliente"
      ],
      [
       "Dimensión degenerada",
       "Atributo de dimensión sin tabla propia, guardado en los hechos",
       "Número de factura"
      ],
      [
       "Dimensión basura (junk)",
       "Agrupa indicadores y banderas sueltas de baja cardinalidad",
       "Tipo de pago, urgente sí/no"
      ],
      [
       "Dimensión de rol (role-playing)",
       "Una misma dimensión usada con papeles distintos",
       "Fecha de pedido y fecha de envío"
      ],
      [
       "Dimensión outrigger",
       "Dimensión secundaria referenciada desde OTRA dimensión, no desde la tabla de hechos (preguntado en 2025)",
       "Cliente → fecha de alta del cliente"
      ]
     ]
    },
    "lista": [
     "Tipos de medidas: aditivas (se suman por todas las dimensiones: importe), semiaditivas (no se suman en el tiempo: saldos, existencias) y no aditivas (porcentajes, ratios).",
     "Tipos de tablas de hechos: transaccionales (un evento por fila), de instantánea periódica (situación al cierre de cada periodo) e instantánea acumulativa (seguimiento de un proceso con varias fechas, como un expediente) y sin hechos (factless: registra que algo ocurrió, como una asistencia).",
     "Dimensiones lentamente cambiantes (SCD): tipo 0 (no cambia), tipo 1 (sobrescribe: pierde el histórico), tipo 2 (añade una fila nueva con fechas de vigencia y clave subrogada: conserva el histórico), tipo 3 (añade una columna con el valor anterior). Las claves subrogadas son identificadores propios del DW, independientes de las claves de origen."
    ]
   },
   {
    "h": "11. ETL, big data y nuevas arquitecturas de datos",
    "lista": [
     "ETL: extracción de las fuentes, transformación (limpieza, homogeneización, cálculo, deduplicación) en un área intermedia (staging) y carga en el DW. ELT: se carga primero en bruto y se transforma dentro del destino (habitual en la nube). Carga completa frente a incremental; captura de cambios (CDC).",
     "Calidad de datos: exactitud, completitud, coherencia, actualidad y unicidad. Gobierno del dato: responsables, catálogo, linaje y políticas.",
     "Big data, las «V»: volumen, velocidad, variedad (las tres originales), veracidad y valor. Procesamiento por lotes (batch) frente a flujo en tiempo real (streaming).",
     "Ecosistema: Hadoop (HDFS como sistema de ficheros distribuido y MapReduce como modelo de procesamiento; YARN gestiona los recursos), Apache Spark (procesamiento en memoria, más rápido que MapReduce), Kafka (flujos de eventos), Hive (SQL sobre Hadoop) y bases NoSQL (tema II.5).",
     "Data lake: almacena datos en bruto de cualquier formato con esquema en lectura (schema-on-read), frente al esquema en escritura (schema-on-write) del DW. Lakehouse: combina el data lake con las capacidades transaccionales y de rendimiento del DW. Data mesh: enfoque organizativo que reparte la propiedad de los datos por dominios.",
     "Minería de datos: descubrir patrones en grandes volúmenes (clasificación, agrupamiento, asociación, detección de anomalías). Metodología CRISP-DM, seis fases: comprensión del negocio, comprensión de los datos, preparación de los datos, modelado, evaluación y despliegue."
    ]
   },
   {
    "h": "12. OLTP, OLAP y operaciones sobre cubos",
    "tabla": {
     "cols": [
      "Característica",
      "OLTP (transaccional)",
      "OLAP (analítico)"
     ],
     "rows": [
      [
       "Finalidad",
       "Operativa diaria (altas, pagos, registros)",
       "Análisis histórico y toma de decisiones"
      ],
      [
       "Operaciones",
       "Muchas transacciones cortas de lectura y escritura",
       "Pocas consultas complejas de agregación, casi solo lectura"
      ],
      [
       "Datos",
       "Actuales y detallados",
       "Históricos, integrados y agregados"
      ],
      [
       "Modelo",
       "Relacional normalizado (3FN), ACID",
       "Multidimensional desnormalizado (cubos, estrella)"
      ],
      [
       "Usuarios",
       "Muchos usuarios operativos",
       "Analistas y directivos"
      ]
     ]
    },
    "lista": [
     "Cubo OLAP: estructura multidimensional con medidas en las celdas y dimensiones como ejes, organizadas en jerarquías (año → trimestre → mes → día).",
     "Operaciones: drill-down (bajar de nivel de detalle, de año a mes), roll-up o drill-up (subir agregando), slice (fijar UN valor de una dimensión: corte), dice (seleccionar un subcubo con condiciones sobre VARIAS dimensiones), pivot (rotar ejes) y drill-across (combinar hechos de varios cubos con dimensiones conformadas).",
     "Implementaciones: MOLAP (cubo multidimensional precalculado: consultas muy rápidas, más almacenamiento), ROLAP (sobre tablas relacionales con SQL: escala mejor, más lento) y HOLAP (híbrido: agregados en MOLAP y detalle en ROLAP). DOLAP: OLAP de escritorio."
    ]
   },
   {
    "h": "13. Cuadros de mando, indicadores y herramientas",
    "lista": [
     "Cuadro de mando (dashboard): presentación visual y resumida de los indicadores clave para seguir el cumplimiento de objetivos. Operativo (día a día), táctico (departamental) o estratégico (dirección).",
     "Cuadro de mando integral (Balanced Scorecard, Kaplan y Norton, 1992): traduce la estrategia en objetivos e indicadores desde cuatro perspectivas: financiera, clientes, procesos internos, y aprendizaje y crecimiento. En el sector público la perspectiva de clientes suele ser la de la ciudadanía.",
     "KPI (indicador clave de rendimiento): debe ser específico, medible, alcanzable, relevante y acotado en el tiempo (SMART), con valor objetivo, umbrales (semáforo) y responsable. Indicadores de resultado (lagging) frente a indicadores de impulso o tendencia (leading).",
     "Herramientas de BI: Microsoft Power BI, Tableau, Qlik, Looker Studio, Oracle Analytics, SAP BusinessObjects; y de código abierto, Apache Superset y Metabase. Informes estáticos, análisis ad hoc y autoservicio (self-service BI).",
     "Visualización: elegir el gráfico según el mensaje (barras para comparar, líneas para tendencias, mapas para territorio), evitar adornos que distorsionen y garantizar la accesibilidad de los informes."
    ]
   },
   {
    "h": "14. Cómo lo pregunta el tribunal",
    "lista": [
     "Primera parte: preguntas cortas de definición: tipos de aprendizaje, métricas (precisión frente a recall), qué es RAG o un LLM, niveles de riesgo y fechas del Reglamento de IA, Kimball frente a Inmon, tipos de dimensiones (outrigger, conformada, degenerada), OLTP frente a OLAP y operaciones OLAP. Ya han caído la dimensión outrigger (2025) y Machine Learning Services de SQL Server (2023).",
     "Supuestos: en los de 2025 aparece la IA aplicada a un sistema de la Administración (uso de modelos, protección de datos y supervisión humana). Razona siempre con el Reglamento de IA y el RGPD y desconfía de las opciones que permitan decisiones totalmente automatizadas sin garantías.",
     "Trampas típicas: confundir clasificación y regresión, precisión y exactitud, slice y dice, estrella y copo de nieve, o pensar que RAG reentrena el modelo. En las fechas del RIA, recuerda que el Ómnibus de 2026 aplazó el alto riesgo."
    ]
   }
  ],
  "trampas": [
   "Supervisado = datos ETIQUETADOS (clasificación y regresión); no supervisado = sin etiquetas (clustering).",
   "RAG = Retrieval-Augmented Generation: recupera documentos y luego genera; no reentrena el modelo.",
   "Precisión (precision) = VP/(VP+FP); exhaustividad (recall) = VP/(VP+FN). No las confundas con la exactitud (accuracy).",
   "En el esquema en estrella, la tabla central es la de HECHOS.",
   "Inmon = top-down y normalizado; Kimball = bottom-up y dimensional.",
   "Una dimensión outrigger es una dimensión secundaria referenciada desde otra dimensión (no desde la tabla de hechos).",
   "OLTP está normalizado y orientado a transacciones; OLAP está desnormalizado y orientado al análisis.",
   "Slice fija UNA dimensión; dice selecciona un subcubo sobre varias.",
   "Las prácticas prohibidas del Reglamento de IA se aplican desde el 2-2-2025.",
   "La regresión LOGÍSTICA es un algoritmo de CLASIFICACIÓN, no de regresión.",
   "El perceptrón simple no puede resolver XOR porque no es linealmente separable.",
   "El ajuste fino (fine-tuning) modifica los pesos del modelo; RAG y la ingeniería de prompts no.",
   "Sobreajuste = error bajo en entrenamiento y alto en prueba; se combate con más datos, regularización o simplificando el modelo, no añadiendo complejidad.",
   "El alto riesgo del anexo III del Reglamento de IA se aplica desde el 2-12-2027 (no el 2-8-2026 del texto original): lo aplazó el Ómnibus (Reglamento (UE) 2026/1744).",
   "AESIA tiene su sede en A Coruña; su Estatuto es el RD 729/2023.",
   "El DW de Inmon es no volátil: los datos no se modifican, se añaden.",
   "SCD tipo 2 conserva el histórico añadiendo filas; el tipo 1 lo pierde al sobrescribir.",
   "Los saldos y las existencias son medidas SEMIADITIVAS: no se suman a lo largo del tiempo.",
   "Las 3 V originales del big data son volumen, velocidad y variedad; veracidad y valor se añadieron después.",
   "Las cuatro perspectivas del Balanced Scorecard son financiera, clientes, procesos internos y aprendizaje y crecimiento."
  ],
  "flashcards": [
   {
    "f": "Tipos de aprendizaje automático",
    "b": "Supervisado (datos etiquetados: clasificación y regresión), no supervisado (sin etiquetas: clustering), por refuerzo (recompensas) y semi/autosupervisado."
   },
   {
    "f": "Precisión frente a exhaustividad (recall)",
    "b": "Precisión = VP/(VP+FP); recall = VP/(VP+FN)."
   },
   {
    "f": "F1",
    "b": "Media armónica de precisión y recall: 2·P·R/(P+R)."
   },
   {
    "f": "Qué es RAG",
    "b": "Generación aumentada por recuperación: busca documentos propios y los incluye en el prompt; no reentrena el modelo."
   },
   {
    "f": "Arquitectura de los LLM",
    "b": "Transformer (2017), basada en el mecanismo de atención; predicen el siguiente token."
   },
   {
    "f": "Sobreajuste",
    "b": "El modelo memoriza el entrenamiento y generaliza mal: error bajo en entrenamiento y alto en prueba."
   },
   {
    "f": "Niveles de riesgo del Reglamento de IA",
    "b": "Inaceptable (prohibido), alto, limitado (transparencia) y mínimo."
   },
   {
    "f": "Calendario del alto riesgo tras el Ómnibus",
    "b": "Anexo III: 2-12-2027. Anexo I (productos regulados): 2-8-2028."
   },
   {
    "f": "Autoridad española de supervisión de la IA",
    "b": "AESIA, con sede en A Coruña (Estatuto: RD 729/2023)."
   },
   {
    "f": "Definición de DW según Inmon",
    "b": "Orientado a temas, integrado, no volátil y variante en el tiempo."
   },
   {
    "f": "Dimensión outrigger",
    "b": "Dimensión secundaria referenciada desde otra dimensión, no desde la tabla de hechos."
   },
   {
    "f": "SCD tipos 1, 2 y 3",
    "b": "1 sobrescribe; 2 añade fila con vigencia (histórico); 3 añade columna con el valor anterior."
   },
   {
    "f": "MOLAP, ROLAP y HOLAP",
    "b": "Cubo multidimensional; sobre relacional; híbrido."
   },
   {
    "f": "Slice frente a dice",
    "b": "Slice fija un valor de una dimensión; dice selecciona un subcubo con condiciones en varias dimensiones."
   },
   {
    "f": "Fases de CRISP-DM",
    "b": "Comprensión del negocio, comprensión de los datos, preparación, modelado, evaluación y despliegue."
   }
  ]
 }
];
