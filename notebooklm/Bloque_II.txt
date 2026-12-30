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
- Informática: tratamiento automático de la información mediante ordenadores. Un dato es un hecho sin interpretar; la información es el dato procesado con significado para quien lo recibe.
- Elementos constitutivos de un sistema de información (SI): hardware, software, datos, procedimientos (normas de uso), personas (usuarios y técnicos) y comunicaciones/redes. Un sistema informático es la parte tecnológica (hardware + software + datos) del SI.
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

- ASCII: 7 bits, 128 caracteres (0-31 y 127, de control; «A»=65, «a»=97, «0»=48). ASCII extendido / ISO-8859-1 (Latin-1) e ISO-8859-15 (añade €): 8 bits.
- Unicode asigna un punto de código a cada carácter (U+0000 a U+10FFFF). Codificaciones: UTF-8 (1 a 4 bytes, compatible con ASCII, la estándar en web), UTF-16 (2 o 4 bytes, con pares sustitutos) y UTF-32 (4 bytes fijos).
- Unidades: bit, nibble (4 bits), byte u octeto (8 bits). Prefijos SI decimales (1 kB = 1000 B, 1 MB = 10⁶ B) frente a prefijos binarios IEC (1 KiB = 1024 B, 1 MiB = 2²⁰ B, 1 GiB = 2³⁰ B).
- EBCDIC: código de 8 bits de los grandes ordenadores de IBM, incompatible con ASCII.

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
- PCI Express (PCIe): bus serie punto a punto por carriles (x1, x4, x8, x16). Aprox. por carril y sentido: 3.0 ≈ 1 GB/s, 4.0 ≈ 2 GB/s, 5.0 ≈ 4 GB/s, 6.0 ≈ 8 GB/s, 7.0 ≈ 16 GB/s (cada generación duplica).
- Técnicas de E/S: programada o por sondeo (polling; la CPU espera), por interrupciones (el periférico avisa) y DMA (el controlador DMA transfiere bloques entre memoria y periférico sin ocupar a la CPU).

### 6. Componentes internos del equipo microinformático
- Placa base: socket del procesador, zócalos de memoria (DIMM; SO-DIMM en portátiles), chipset (controla la comunicación con E/S), ranuras PCIe y M.2, conectores SATA, USB y audio. Factores de forma: ATX, micro-ATX y mini-ITX.
- Firmware: BIOS (heredado, tablas de particiones MBR) frente a UEFI (discos GPT de más de 2 TiB, arranque seguro Secure Boot, interfaz gráfica). El chip TPM 2.0 guarda claves (BitLocker, arranque medido) y es requisito de Windows 11.
- Fuente de alimentación (eficiencia certificada 80 PLUS), refrigeración (disipador, ventiladores, refrigeración líquida), tarjeta gráfica o GPU (dedicada o integrada en la CPU), tarjeta de red (NIC) y controladores de almacenamiento.
- Procesadores actuales: x86-64 de Intel y AMD; ARM en móviles, tabletas, Apple Silicon (serie M) y servidores (Graviton, Ampere); RISC-V como juego de instrucciones abierto.
- Medidas de los factores de forma: ATX, 305 × 244 mm (12 × 9,6 pulgadas); micro-ATX, 244 × 244 mm; mini-ITX, 170 × 170 mm.
- RAM-CMOS: pequeña memoria alimentada por una pila que guardaba la configuración de la BIOS y mantiene el reloj en hora.

### 7. Aritmética binaria con ejemplos resueltos
- De decimal a binario: divisiones sucesivas entre 2, o descomposición en potencias. 450 = 256 + 128 + 64 + 2 → 111000010 en binario = 702 en octal = 1C2 en hexadecimal (preguntado en examen).
- De binario a hexadecimal: agrupa de 4 en 4 desde la derecha. 1 1100 0010 → 1C2. A octal, de 3 en 3: 111 000 010 → 702.
- Fracciones: multiplica por 2 y toma la parte entera. 0,625 → 0,625 × 2 = 1,25 (1); 0,25 × 2 = 0,5 (0); 0,5 × 2 = 1,0 (1) → 0,101.
- Complemento a 2 de −45 con 8 bits: 45 = 00101101; se invierte: 11010010; se suma 1: 11010011 (D3). Comprobación: 256 − 45 = 211 = D3.
- Resta como suma: A − B = A + C2(B), descartando el acarreo final. Hay DESBORDAMIENTO (overflow) si se suman dos números del mismo signo y el resultado sale con el signo contrario.
- Extensión de signo: para pasar de 8 a 16 bits en C2 se repite el bit de signo por la izquierda.
- IEEE 754 simple de −6,5: 6,5 = 110,1 = 1,101 × 2². Signo 1; exponente 2 + 127 = 129 = 10000001; mantisa 101000…0. Resultado: C0D00000 en hexadecimal.
- Valores especiales de IEEE 754: exponente todo ceros y mantisa 0 → cero; exponente todo ceros y mantisa distinta de 0 → subnormal; exponente todo unos y mantisa 0 → infinito; exponente todo unos y mantisa distinta de 0 → NaN.
- Los reales en coma flotante son una APROXIMACIÓN: 0,1 no tiene representación exacta en binario. Otros tamaños: media precisión (16 bits: 1, 5 y 10) y cuádruple (128 bits: 1, 15 y 112).
- Una palabra es número hexadecimal válido solo si usa 0-9 y A-F: «ACCEDA» lo es (preguntado en examen).
- Código Gray: dos valores consecutivos se diferencian en UN solo bit (0 = 000, 1 = 001, 2 = 011, 3 = 010, 4 = 110). Se obtiene con n XOR (n desplazado un bit a la derecha). Se usa en codificadores de posición y mapas de Karnaugh.

### 8. Lógica digital
| A | B | AND | OR | XOR | NAND | NOR | XNOR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- XOR vale 1 cuando las entradas son DISTINTAS; XNOR, cuando son IGUALES. Preguntado dos veces: con a=0 y b=1, «a NOR b = 1» es falso; con a=1 y b=1, «a XNOR b = 1» es correcto.
- Leyes de De Morgan: NOT (A AND B) = NOT A OR NOT B; NOT (A OR B) = NOT A AND NOT B.
- NAND y NOR son puertas universales: con cualquiera de las dos se puede construir cualquier función lógica.
- Circuitos combinacionales: la salida depende solo de las entradas (sumador, multiplexor, decodificador). Secuenciales: también del estado anterior (biestables, registros, contadores).
- Máscaras de bits: AND para borrar o consultar bits, OR para activarlos y XOR para invertirlos.

### 9. Detección y corrección de errores
| Técnica | Cómo funciona | Capacidad |
| --- | --- | --- |
| Paridad par o impar | Un bit que hace par o impar el número total de unos | Detecta un número IMPAR de bits erróneos; no corrige |
| Paridad cruzada (LRC + VRC) | Paridad por filas y por columnas | Localiza y corrige 1 bit |
| Checksum | Suma en complemento a 1 de los bloques | Detección; usado en IP, TCP y UDP |
| CRC | Resto de una división por un polinomio generador de grado r: añade r bits | Detecta todas las ráfagas de longitud menor o igual que r. Ethernet usa CRC-32 |
| Hamming | r bits de control tales que 2 elevado a r sea mayor o igual que m + r + 1 | Corrige 1 bit. Para 4 bits de datos, 3 de control; para 8, 4; para 64, 7 |
| SECDED | Hamming más un bit de paridad global | Corrige 1 y detecta 2. Memoria ECC: 64 + 8 bits |
| Reed-Solomon | Trabaja con símbolos, no con bits | Corrige ráfagas: CD, DVD, QR |

- Ejemplo de examen: paridad IMPAR de 0111011 (cinco unos) → bit 0; de 0011100 (tres unos) → bit 0. En ambos casos el total ya era impar.
- Distancia de Hamming: número de bits en que difieren dos palabras. Para DETECTAR d errores hace falta distancia mínima d + 1; para CORREGIR d errores, 2d + 1.

### 10. Digitalización de la información
- Pasos: muestreo, cuantificación y codificación. Teorema de Nyquist: la frecuencia de muestreo debe ser al menos el DOBLE de la frecuencia máxima de la señal.
- Audio de CD: 44.100 Hz × 16 bits × 2 canales = 1.411.200 bit/s. Voz telefónica: 8.000 Hz × 8 bits = 64 kbit/s.
- Imagen: tamaño = ancho × alto × profundidad de color. Full HD a 24 bits: 1920 × 1080 × 24 = 49.766.400 bits = 6.220.800 bytes ≈ 5,93 MiB sin comprimir.
- Profundidad de color: con n bits se representan 2ⁿ colores. 1 bit, 2 colores (preguntado); 8 bits, 256; 24 bits, 16,7 millones.
- Compresión sin pérdida: RLE, Huffman, LZ77 o LZW (ZIP, PNG). Con pérdida: elimina información poco perceptible (JPEG, MP3, H.264).
- Múltiplos: kilo, mega, giga, tera, peta, exa, zetta, yotta (10²⁴), ronna (10²⁷) y quetta (10³⁰); los dos últimos, desde 2022.

### 11. Rendimiento de la CPU y jerarquía de memoria
- Tiempo de CPU = número de instrucciones × CPI × periodo de reloj. Ejemplo: 10⁹ instrucciones con CPI 2 a 4 GHz → 0,5 segundos.
- Medidas: MIPS (millones de instrucciones por segundo), FLOPS (operaciones de COMA FLOTANTE por segundo, preguntado) e IPC (instrucciones por ciclo).
- Ley de Amdahl: aceleración = 1 / ((1 − p) + p/n). Con un 90 % paralelizable y 10 procesadores se obtiene 5,26, no 10.
- Riesgos de la segmentación: estructurales (dos etapas piden el mismo recurso), de datos (una instrucción necesita un resultado aún no escrito) y de control (saltos). Se mitigan con adelantamiento (forwarding), paradas, predicción de saltos y ejecución fuera de orden.
- Correspondencia de la caché: directa (cada bloque tiene una sola línea posible), totalmente asociativa (cualquier línea) y asociativa por conjuntos de n vías (cualquier línea dentro de su conjunto).
- Ejemplo: caché de 32 KiB, líneas de 64 bytes y 8 vías → 32.768 / (64 × 8) = 64 conjuntos: 6 bits de desplazamiento y 6 de índice.
- Tiempo medio de acceso = tiempo de acierto + tasa de fallos × penalización. Con 1 ns, 5 % y 100 ns: 6 ns.
- Tipos de fallo de caché: obligatorio (primer acceso), de capacidad y de conflicto. Coherencia entre núcleos: protocolo MESI (modificado, exclusivo, compartido, inválido).
- Orden de velocidad, de mayor a menor: registros, caché, memoria principal, SSD, disco magnético, cinta (preguntado).
- Orden de los bytes: big-endian guarda primero el byte más significativo (orden de red); little-endian, el menos significativo (x86). El valor 12345678h se guarda en little-endian como 78 56 34 12.
- Ley de Moore: observación de Gordon Moore sobre el número de transistores por chip. En 1965 habló de duplicación anual y en 1975 la corrigió a cada dos años aproximadamente. No es una ley física.

### 12. Instrucciones, direccionamiento, interrupciones y arranque
| Modo de direccionamiento | Dónde está el operando |
| --- | --- |
| Inmediato | En la propia instrucción |
| Directo o absoluto | En la dirección de memoria que indica la instrucción |
| Indirecto | La instrucción apunta a una posición que contiene la dirección del operando |
| Por registro | En un registro de la CPU |
| Indirecto por registro | En la dirección de memoria que contiene un registro |
| Relativo | En PC + desplazamiento (saltos) |
| Indexado o basado | En registro base o índice + desplazamiento (vectores) |

- Unidad de control CABLEADA: rápida y rígida, típica de RISC. MICROPROGRAMADA: más flexible, con memoria de control, esencial en el modelo CISC (preguntado).
- Interrupciones: hardware enmascarables, no enmascarables (NMI), software (llamadas al sistema) y excepciones (división por cero, fallo de página). La CPU guarda el contexto, consulta el vector de interrupciones y ejecuta la rutina de servicio.
- E/S mapeada en memoria: los periféricos comparten el espacio de direcciones con la memoria. E/S aislada: espacio propio e instrucciones específicas (IN y OUT en x86).
- Secuencia de arranque: encendido → firmware (UEFI o BIOS) → POST (autocomprobación) → selección del dispositivo → cargador de arranque → núcleo del sistema operativo.
- Módulos de memoria: DIMM de DDR4 y de DDR5, 288 contactos con la muesca en distinta posición (no son compatibles). SO-DIMM: 260 en DDR4 y 262 en DDR5. ECC y RDIMM se usan en servidores.
- Distractor de examen: el «Chip EAC» no es un componente de la placa base.

### 13. Ejercicios resueltos paso a paso
- Hamming (7,4) con paridad par para los datos 1011. Posiciones 1, 2 y 4: control; 3, 5, 6 y 7: datos (1, 0, 1, 1). P1 vigila 1, 3, 5, 7 → 0. P2 vigila 2, 3, 6, 7 → 1. P4 vigila 4, 5, 6, 7 → 0. Se envía 0110011.
- Corregir con Hamming: llega 0110111. P1 falla (1), P2 cumple (0), P4 falla (1): se lee P4 P2 P1 = 101 = 5. Está mal el bit 5; al invertirlo se recupera 0110011.
- CRC de los datos 1101 con el generador 1011 (grado 3): se añaden 3 ceros, 1101000, y se divide con XOR. Resto 001. Se envía 1101001. En recepción, resto 000 significa que no se detectan errores.
- De IEEE 754 a decimal: 41C80000 = 0 10000011 1001000… Signo positivo; exponente 131 − 127 = 4; mantisa 1,1001. Valor: 1,1001 × 2⁴ = 11001 en binario = 25.
- Desbordamiento con 8 bits en complemento a 2: 100 + 50 = 150, fuera del máximo 127. El resultado almacenado es 150 − 256 = −106: dos positivos dan un negativo.
- Memoria direccionable: con 36 líneas de dirección y un byte por posición, 2³⁶ bytes = 64 GiB.
- Ancho de banda: DDR5-5600 con canal de 64 bits: 5.600 millones de transferencias × 8 bytes = 44,8 GB/s por módulo; en doble canal, 89,6 GB/s.
- Segmentación: n instrucciones en k etapas tardan k + n − 1 ciclos sin riesgos. 100 instrucciones en 5 etapas: 104 ciclos frente a 500 sin segmentar; aceleración 4,81, cerca del límite teórico de 5.
- CPI medio: 60 % de instrucciones con 1 ciclo, 30 % con 2 y 10 % con 5 → 0,6 + 0,6 + 0,5 = 1,7. Mil millones de instrucciones a 3 GHz: 0,57 segundos.
- Caché de dos niveles: L1 de 1 ns con 5 % de fallos; L2 de 5 ns con 20 % de fallos; memoria de 80 ns. Tiempo medio = 1 + 0,05 × (5 + 0,20 × 80) = 2,05 ns.
- Fracciones exactas: 0,375 = 0,011 en binario (0,25 + 0,125). 0,1 es periódico en binario y por eso 0,1 + 0,2 no da exactamente 0,3 en coma flotante doble.

### 14. Cómo lo pregunta el tribunal
- Conceptos directos: caché L1, función del bus del sistema, registro de instrucción, ALU, Harvard, RISC (ARM) frente a CISC, y taxonomía de Flynn.
- Cálculo rápido: conversión de base, paridad, puertas lógicas y profundidad de color. Practícalos sin calculadora.
- Unidades: orden de los múltiplos (yotta como mayor), nibble y FLOPS.
- Coma flotante: la doble precisión es una APROXIMACIÓN de 64 bits de un número real.

### Trampas típicas del tribunal INAP
- El PC (contador de programa) apunta a la SIGUIENTE instrucción; la instrucción en curso está en el registro de instrucción (IR).
- La ALU es parte de la CPU (no de la memoria ni de la unidad de control).
- Caché L1: dentro del núcleo, la más rápida y la de MENOR capacidad. La L3 es la mayor y suele ser compartida.
- Complemento a 2 tiene un solo cero y un rango asimétrico: con 8 bits va de −128 a +127.
- Harvard separa memorias y buses de datos e instrucciones; Von Neumann los comparte.
- n líneas en el bus de direcciones permiten direccionar 2ⁿ posiciones (32 bits → 4 GiB).
- 1 KiB = 1024 bytes (IEC); 1 kB = 1000 bytes (SI). El tribunal pregunta la diferencia.
- XNOR vale 1 cuando las entradas son iguales; XOR, cuando son distintas.
- La paridad solo detecta un número impar de errores: dos bits cambiados pasan desapercibidos.
- Hamming corrige 1 bit; para corregir 1 y detectar 2 hace falta el bit adicional (SECDED).
- ARM es una arquitectura RISC; la microprogramación es propia de CISC.
- DMA no elimina a la CPU: esta programa la transferencia y recibe una interrupción al final.
- La memoria caché es SRAM; la memoria principal, DRAM.
- UEFI usa GPT y permite discos de más de 2 TiB; la BIOS heredada usa MBR.
- FLOPS mide operaciones de coma flotante por segundo; MIPS, instrucciones.
- En Hamming, las paridades que fallan forman en binario la posición del bit erróneo.
- La segmentación mejora la productividad, no el tiempo de cada instrucción.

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
- **P:** 450 en binario, octal y hexadecimal **R:** 111000010, 702 y 1C2.
- **P:** Regla de desbordamiento en complemento a 2 **R:** Se suman dos números del mismo signo y el resultado tiene el signo contrario.
- **P:** Condición de bits de control de Hamming **R:** 2 elevado a r ≥ m + r + 1, con m bits de datos y r de control.
- **P:** Teorema de Nyquist **R:** La frecuencia de muestreo debe ser al menos el doble de la frecuencia máxima de la señal.
- **P:** Ley de Amdahl **R:** Aceleración = 1 / ((1 − p) + p/n), con p la fracción paralelizable y n los procesadores.
- **P:** Bits de control en un código Hamming (7,4) **R:** Posiciones 1, 2 y 4 (potencias de 2).
- **P:** Ciclos de n instrucciones en k etapas **R:** k + n − 1, sin riesgos.
- **P:** Memoria direccionable con 36 líneas (1 byte por posición) **R:** 2³⁶ bytes = 64 GiB.

### Preguntas oficiales reales INAP 2019-2025 (24 preguntas)
1. **[2025]** ¿Qué nivel de caché está integrado físicamente dentro del núcleo del procesador, es el más rápido y tiene la menor capacidad de almacenamiento?
   - **Respuesta correcta:** Caché L1.
   - **Clave:** La caché L1 está dentro de cada núcleo: es la más rápida y la de menor capacidad. L2 suele ser por núcleo y L3, compartida.
2. **[2025]** En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?
   - **Respuesta correcta:** Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
   - **Clave:** El bus del sistema transporta datos, direcciones y señales de control entre la CPU, la memoria y la E/S. Ejecutar instrucciones es tarea de la CPU.
3. **[2025]** ¿Cuál es la función del registro de instrucción dentro de la unidad de control?
   - **Respuesta correcta:** Almacenar la instrucción que está siendo ejecutada.
   - **Clave:** El registro de instrucción (IR) guarda la instrucción que se está ejecutando. La dirección de la siguiente instrucción la contiene el contador de programa (PC).
4. **[2024]** ¿Qué es la taxonomía de Flynn?
   - **Respuesta correcta:** Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones en un sistema.
   - **Clave:** La taxonomía de Flynn clasifica las arquitecturas según los flujos de instrucciones y datos: SISD, SIMD, MISD y MIMD.
5. **[2024]** Indique, de las siguientes palabras, cuál indica además un número hexadecimal válido:
   - **Respuesta correcta:** ACCEDA
   - **Clave:** Los dígitos hexadecimales son 0-9 y A-F. ACCEDA solo usa A, C, D y E; las demás palabras contienen O, S o G.
6. **[2023]** La ALU es una parte de:
   - **Respuesta correcta:** La CPU.
   - **Clave:** La ALU (unidad aritmético-lógica) es una parte de la CPU, junto con la unidad de control y los registros.
7. **[2023]** Señale la respuesta correcta sobre el modelo CISC:
   - **Respuesta correcta:** La microprogramación es una característica esencial.
   - **Clave:** En CISC la microprogramación es esencial: las instrucciones complejas se ejecutan mediante microcódigo. Las opciones b), c) y d) describen RISC (por ejemplo, ARM en los móviles).
8. **[2019]** ¿Qué es la arquitectura ARM?
   - **Respuesta correcta:** Una arquitectura avanzada para microprocesadores RISC.
   - **Clave:** ARM (Advanced RISC Machines) es una arquitectura de procesadores RISC de bajo consumo, dominante en móviles y tabletas y presente también en ordenadores como los Mac con Apple Silicon.
9. **[2019]** La arquitectura de ordenadores Harvard:
   - **Respuesta correcta:** Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
   - **Clave:** La arquitectura Harvard separa la memoria y los buses de instrucciones y de datos. Von Neumann usa una memoria única para ambos.
10. **[2018]** En relación con las funciones lógicas básicas. Suponiendo que a=0 y b=1, ¿cuál de las siguientes sentencias es INCORRECTA?
   - **Respuesta correcta:** a NOR b = 1
   - **Clave:** Con a=0 y b=1: XOR=1, XNOR=0, NOR=0 y NAND=1. Es incorrecta la que afirma que a NOR b = 1.
11. **[2018]** Indique cuál de las siguientes unidades de medida de almacenamiento tiene mayor capacidad:
   - **Respuesta correcta:** Yottabyte.
   - **Clave:** Orden creciente: petabyte, exabyte, zettabyte y yottabyte (10²⁴ bytes).
12. **[2018]** De entre los siguientes, ¿cuál NO es un componentes de la placa base de un ordenador?
   - **Respuesta correcta:** Chip EAC.
   - **Clave:** Zócalo, chipset y reloj son componentes de la placa base; «Chip EAC» no existe como componente.
13. **[2018]** En una transmisión se envían secuencialmente dos tramas (A:0111011 ; B:0011100). Para incorporar un mecanismo de detección de errores se va a añadir un bit de paridad impar a cada una. ¿Cuáles serían los bits de paridad impar en cada caso?
   - **Respuesta correcta:** A:0 ; B:0
   - **Clave:** Paridad impar: el total de unos debe ser impar. A tiene cinco unos (bit 0) y B tiene tres (bit 0).
14. **[2025]** En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?
   - **Respuesta correcta:** Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.
   - **Clave:** El bus del sistema transporta datos, direcciones y señales de control entre la CPU, la memoria y la E/S. Ejecutar instrucciones es tarea de la CPU.
15. **[2024]** ¿Qué es la taxonomía de Flynn?
   - **Respuesta correcta:** Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones en un sistema.
   - **Clave:** La taxonomía de Flynn clasifica las arquitecturas según los flujos de instrucciones y datos: SISD, SIMD, MISD y MIMD.
16. **[2024]** Según el estándar IEEE 754-2008, un número en coma flotante de doble precisión es:
   - **Respuesta correcta:** Una aproximación de 64 bits de un número real.
   - **Clave:** En IEEE 754 la doble precisión (binary64) usa 64 bits: 1 de signo, 11 de exponente y 52 de mantisa. La simple precisión usa 32 bits.
17. **[2024]** En sistemas operativos, cuando hablamos de Registro de Instrucción, ¿a qué nos estamos refiriendo?
   - **Respuesta correcta:** Al registro que contiene la última instrucción leída.
   - **Clave:** El registro de instrucción (IR) contiene la instrucción que se acaba de leer de memoria y que se va a decodificar y ejecutar. El contador de programa (PC) contiene la dirección de la siguiente instrucción.
18. **[2024]** ¿Cuál de las siguientes respuestas se corresponden con el número 450 estando este representado en base decimal?
   - **Respuesta correcta:** 111000010 en binario.
   - **Clave:** 450 = 256 + 128 + 64 + 2 = 111000010₂. En octal es 702 y en hexadecimal, 1C2; 1F4 sería 500.
19. **[2022]** La unidad de medida de la potencia de un microprocesador, FLOPS, indica:
   - **Respuesta correcta:** El número de operaciones de coma flotante por segundo que puede realizar.
   - **Clave:** FLOPS son las operaciones de coma flotante por segundo; los supercomputadores se miden en petaFLOPS o exaFLOPS. Las instrucciones por segundo se miden en MIPS y la frecuencia de reloj, en Hz.
20. **[2022]** ¿Cómo se denomina a la agrupación de 4 bits?
   - **Respuesta correcta:** Nibble
   - **Clave:** Un nibble (o cuarteto) son 4 bits, medio byte, y equivale a un dígito hexadecimal.
21. **[2019]** La arquitectura de ordenadores Harvard:
   - **Respuesta correcta:** Tiene dos espacios de memoria separados, uno para datos y otro para instrucciones.
   - **Clave:** La arquitectura Harvard separa la memoria y los buses de instrucciones y de datos. Von Neumann usa una memoria única para ambos.
22. **[2018]** Indique qué ordenación es correcta respecto a la velocidad de acceso a los datos en distintos tipos de memoria de más rápida a menos rápida:
   - **Respuesta correcta:** Registros de la CPU, Memoria Caché, Memoria Principal (RAM), Discos magnéticos.
   - **Clave:** Orden de más rápida a más lenta: registros de la CPU, caché (L1, L2, L3), RAM, SSD y discos magnéticos. Cuanto más rápida es la memoria, más cara y de menor capacidad.
23. **[2018]** En relación con las funciones lógicas básicas. Suponiendo que a=1 y b=1, ¿cuál de las siguientes sentencias es correcta?
   - **Respuesta correcta:** a XNOR b = 1
   - **Clave:** XNOR vale 1 cuando las dos entradas son iguales, así que 1 XNOR 1 = 1. En cambio, 1 XOR 1 = 0, 1 NOR 1 = 0 y 1 NAND 1 = 0.
24. **[2018]** En una transmisión se envían secuencialmente dos tramas (A:0111011 ; B:0011100). Para incorporar un mecanismo de detección de errores se va a añadir un bit de paridad impar a cada una. ¿Cuáles serían los bits de paridad impar en cada caso?
   - **Respuesta correcta:** A:0 ; B:0
   - **Clave:** Paridad impar: el total de unos debe ser impar. A tiene cinco unos (bit 0) y B tiene tres (bit 0).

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
| USB4 (v1) / USB4 v2 | 40 Gbit/s / 80 Gbit/s (o 120 en un sentido y 40 en el otro, en modo asimétrico) | Solo con conector USB-C; basado en Thunderbolt 3 |
| USB Power Delivery | Hasta 100 W (PD 3.0) y 240 W (PD 3.1, EPR 48 V) | Carga de portátiles por USB-C |
| Thunderbolt 3 / 4 / 5 | 40 / 40 / 80 Gbit/s (120 Gbit/s en modo Bandwidth Boost) | Intel; conector USB-C; transporta PCIe y DisplayPort |
| HDMI 2.0 / 2.1 / 2.2 | 18 / 48 / 96 Gbit/s | HDMI 2.1 permite 4K a 120 Hz y 8K a 60 Hz |
| DisplayPort 1.4 / 2.1 | 32,4 / 80 Gbit/s (UHBR20) | Estándar VESA; admite encadenamiento MST |
| Lightning | Velocidad USB 2.0 en la mayoría de modelos | Conector propietario de Apple de 8 pines para carga y datos; sustituido por USB-C desde el iPhone 15 (2023) |
| SATA III | 6 Gbit/s (≈ 600 MB/s) | Bus serie para discos; SAS (Serial Attached SCSI) llega a 12 Gbit/s (SAS-3) y 24 Gbit/s nominales (24G SAS) en servidores. ATA o IDE era el bus PARALELO anterior |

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
| NVMe | PROTOCOLO de acceso a SSD, normalmente sobre PCIe, con hasta 65.535 colas de E/S de unos 64K comandos cada una (frente a 1 cola de 32 en AHCI/SATA). No es un tipo de memoria. NVMe over Fabrics (NVMe-oF) lo extiende a la red (TCP, RDMA o Fibre Channel) |
| Formatos de SSD | 2,5" SATA, M.2 (SATA o NVMe; ranuras con llave B o M), U.2 en servidores, mSATA (antiguo) |
| Ópticos | CD 700 MB · DVD 4,7 GB (una capa) / 8,5 GB (doble) · Blu-ray 25 GB por capa (láser azul-violeta de 405 nm) |
| Cinta LTO | Copias de seguridad y archivo a largo plazo; LTO-9: 18 TB nativos (45 TB comprimidos); LTO-10: cartuchos de 30 y de 40 TB nativos (75 y 100 TB comprimidos, relación 2,5:1) a 400 MB/s, sin compatibilidad con generaciones anteriores. Permite WORM y cifrado |
| Memorias USB y tarjetas | Flash; SD, SDHC (hasta 32 GB), SDXC (hasta 2 TB) y SDUC (hasta 128 TB); microSD es el formato físico pequeño |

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
| QHD o WQHD (1440p) | 2560 × 1440 | 16:9 |
| 4K UHD | 3840 × 2160 | 16:9 (DCI 4K de cine: 4096 × 2160) |
| 8K UHD | 7680 × 4320 | 16:9 |

- Paneles LCD: TN (rápido, peores ángulos y color), IPS (mejor color y ángulos de visión) y VA (mejor contraste). OLED: cada píxel emite su luz (negros puros, sin retroiluminación). Mini-LED: LCD con miles de zonas de retroiluminación. Tinta electrónica (e-ink): bajo consumo, lectores.
- Parámetros: tamaño en pulgadas (diagonal), densidad (ppp), tasa de refresco (Hz), tiempo de respuesta (ms), brillo (nits), contraste, profundidad de color y HDR.
- Escáneres: plano, con alimentador automático (ADF), de documentos dúplex, de rodillo y de libros. Sensores CCD (más calidad y profundidad de campo) y CIS (más compactos). Resolución óptica real frente a interpolada. El OCR convierte la imagen en texto.
- NTI de Digitalización de Documentos: resolución mínima de 200 píxeles por pulgada, tanto en blanco y negro como en color o escala de grises; formatos según la NTI de Catálogo de estándares; la imagen se acompaña de metadatos mínimos obligatorios y, si procede, de firma electrónica (copia auténtica).
- Profundidad de bit (o de color): número de bits por píxel. Con 1 bit, blanco y negro; con 8 bits, 256 tonos de gris o 256 colores; con 24 bits, unos 16,7 millones de colores. A más resolución o más profundidad, MÁS tamaño de fichero (preguntado). PDF, TIFF, PNG y JPEG pueden guardar una imagen digitalizada.
- NTI de Digitalización (BOE de 30-7-2011, sin modificaciones): un documento digitalizado se compone de imagen electrónica, metadatos mínimos obligatorios y, si procede, firma de la imagen. La imagen ha de ser fiel al original y se admite optimizarla para que sea legible (umbralización, reorientación, eliminación de bordes negros).

### 5. Videoconferencia
- Componentes: cámara, micrófono y altavoces (o barra de videoconferencia), códec, red y, para varias salas, una MCU (Multipoint Control Unit) o un servidor en la nube que mezcla o reenvía los flujos (SFU).
- H.323 (UIT-T): familia de protocolos de videoconferencia sobre redes IP. Incluye H.225 (señalización de llamada y RAS con el gatekeeper), H.245 (control: negociación de capacidades y apertura de canales lógicos) y transporte RTP/RTCP.
- SIP (IETF, RFC 3261): protocolo de señalización de sesiones (inicio, modificación y fin), base de VoIP y de muchas plataformas. El medio viaja por RTP o SRTP (cifrado).
- WebRTC: videoconferencia en el navegador sin plugins; cifra siempre con DTLS-SRTP y atraviesa NAT con ICE, STUN y TURN.
- Códecs de vídeo: H.264/AVC, H.265/HEVC, VP8, VP9 y AV1. De audio: G.711, G.722 (banda ancha) y Opus.
- Seguridad: salas con contraseña o sala de espera, cifrado extremo a extremo cuando se trate información sensible, y cumplimiento del ENS en las soluciones corporativas.

### 6. Interfaces en detalle y conectores antiguos
| Interfaz | Claves de examen |
| --- | --- |
| USB: topología | Estrella en niveles con un único anfitrión; hasta 127 dispositivos por controlador |
| USB: transferencias | De control, masivas (bulk: discos), por interrupción (teclado y ratón) e isócronas (audio y vídeo, sin reenvío) |
| USB-C | CONECTOR reversible de 24 contactos. No implica una velocidad: «USB Type-C es lo mismo que USB 3.1» es falso (preguntado) |
| FireWire (IEEE 1394) | Bus serie para videocámaras digitales y discos externos (preguntado). 400 Mbit/s (1394a) y 800 Mbit/s (1394b, que prevé también 1600 y 3200) |
| eSATA | SATA para discos externos |
| VGA | Vídeo ANALÓGICO, conector de 15 contactos |
| DVI | Vídeo: DVI-A analógico, DVI-D digital y DVI-I ambos. No sirve para conectar un SSD (preguntado) |
| PS/2, puerto serie RS-232 y paralelo | Conectores heredados de teclado y ratón, comunicaciones e impresoras |

- Un puerto físico USB-C puede transportar USB, DisplayPort (modo alternativo), Thunderbolt y alimentación. Hay que mirar las especificaciones del puerto y también las del CABLE.
- Ancho de banda de vídeo sin comprimir: ancho × alto × bits por píxel × fotogramas por segundo. 4K a 60 Hz y 24 bits: 3840 × 2160 × 24 × 60 ≈ 11,9 Gbit/s, sin contar intervalos ni codificación.

### 7. Discos: geometría, tiempos y cálculos
- Geometría: plato, cara, pista, cilindro (misma pista en todas las caras) y sector. Capacidad = cilindros × cabezas × sectores por pista × bytes por sector (direccionamiento CHS, hoy sustituido por LBA).
- Tamaño de sector: 512 bytes (clásico) o 4 KiB (formato avanzado; 512e emula sectores de 512 y 4Kn es nativo).
- Latencia rotacional media = media vuelta = 30 / rpm segundos. A 7.200 rpm, 4,17 ms; a 10.000 rpm, 3 ms; a 15.000 rpm, 2 ms.
- IOPS aproximadas de un HDD = 1.000 / (búsqueda + latencia en ms). Con 8,5 ms de búsqueda a 7.200 rpm: 1.000 / 12,67 ≈ 79. Un SSD NVMe alcanza cientos de miles.
- En un examen oficial la latencia rotacional se definió como el tiempo medio que tarda la aguja en situarse en el sector deseado. Elige esa opción si es la única que habla del SECTOR.
- Grabación magnética: CMR (pistas separadas) y SMR (pistas solapadas: más capacidad y peor escritura aleatoria). Supervisión del estado: S.M.A.R.T.
- SSD: se lee y escribe por PÁGINAS, pero se borra por BLOQUES. De ahí la amplificación de escritura, la recolección de basura, TRIM y la nivelación de desgaste. Durabilidad: TBW (terabytes escritos) y DWPD (escrituras completas por día).
- APFS es el sistema de ficheros de Apple optimizado para SSD y sucesor de HFS+ (preguntado).

### 8. RAID con cálculos
| Nivel | Mínimo de discos | Fallos tolerados | Capacidad útil con 6 discos de 4 TB |
| --- | --- | --- | --- |
| RAID 0 | 2 | 0 | 24 TB |
| RAID 5 | 3 | 1 | 20 TB |
| RAID 6 | 4 | 2 | 16 TB |
| RAID 10 | 4 | 1 por espejo | 12 TB |
| RAID 50 | 6 | 1 por grupo RAID 5 | 16 TB (dos grupos de 3) |
| RAID 60 | 8 | 2 por grupo RAID 6 | No es posible con 6 discos |

- RAID 1 con 2 discos de 4 TB da 4 TB útiles. RAID 2, 3 y 4 están en desuso: el 3 y el 4 usan un disco de paridad DEDICADO; el 5 la distribuye.
- Penalización de escritura aleatoria: RAID 0, 1; RAID 1 y 10, 2; RAID 5, 4; RAID 6, 6 operaciones por escritura.
- Disco de reserva (hot spare): entra en servicio automáticamente y se reconstruye el conjunto. Con discos grandes, la reconstrucción de un RAID 5 es larga y arriesgada; por eso se prefiere RAID 6.
- RAID 0+1 (espejo de bandas) tolera peor los fallos que RAID 1+0 (banda de espejos).
- RAID protege la disponibilidad, no frente a borrados, cifrado por ransomware o incendios: hace falta copia de seguridad (tema IV.2).

### 9. Impresión y digitalización: profundización
- Proceso láser: carga del tambor, exposición con láser o LED, revelado con tóner, transferencia al papel, FUSIÓN por calor y presión, y limpieza.
- Cola de impresión (spooling): los trabajos se guardan en disco y se envían a la impresora cuando está disponible.
- Órdenes de CUPS: lp y lpr (imprimir), lpstat y lpq (ver la cola), cancel y lprm (borrar). Administración web en el puerto 631.
- Tamaño de un A4 (210 × 297 mm) digitalizado a 200 ppp: 1.654 × 2.339 píxeles ≈ 3,87 millones. Sin comprimir: 0,48 MB en blanco y negro (1 bit), 3,87 MB en grises (8 bits) y 11,6 MB en color (24 bits). Duplicar la resolución multiplica el tamaño por 4.
- JPEG original: compresión con pérdida y ajustable, sin transparencia ni animación (preguntado). JPEG 2000 admite también compresión sin pérdida.
- OCR reconoce caracteres; ICR, escritura manual; OMR, marcas (hojas de respuestas de examen).
- Copia auténtica de un documento en papel: digitalización conforme a la NTI, metadatos y firma o sello del órgano competente (art. 27 de la Ley 39/2015).

### 10. Videoconferencia en detalle
| Elemento de H.323 | Función |
| --- | --- |
| Terminal | Extremo de usuario; audio obligatorio, vídeo y datos opcionales |
| Gateway | Pasarela hacia otras redes, como RDSI (H.320) o SIP |
| Gatekeeper | Traducción de direcciones, admisión y control del ancho de banda. Es OPCIONAL |
| MCU | Conferencias multipunto: controlador (MC, obligatorio) y procesador de medios (MP, opcional) |

- Familia UIT-T: H.320 (RDSI), H.323 (redes de paquetes), H.225 (señalización y RAS), H.245 (control), H.235 (seguridad), H.239 (segundo flujo para presentaciones) y T.120 (datos). Puerto de señalización H.323: TCP 1720.
- SIP: métodos INVITE, ACK, BYE, CANCEL, REGISTER y OPTIONS. Servidores proxy, de registro y de redirección. Puertos 5060 y 5061 (TLS). La sesión se describe con SDP. Respuestas parecidas a HTTP: 180 Ringing, 200 OK, 404 Not Found.
- RTP transporta el medio; RTCP informa de la calidad (pérdidas, jitter); SRTP cifra.
- MCU frente a SFU: la MCU decodifica, MEZCLA y envía un solo flujo (mucha CPU). La SFU REENVÍA los flujos sin mezclarlos (menos CPU en el servidor y más ancho de banda en el cliente).
- Calidad: la recomendación UIT-T G.114 aconseja un retardo en un sentido de hasta 150 ms; por encima de 400 ms se considera inaceptable en general. También importan el jitter y la pérdida de paquetes. Se prioriza con QoS (DSCP).
- Cancelación de eco, supresión de ruido y ubicación de cámara y micrófono influyen tanto como el códec.

### 11. Ejercicios resueltos
| Enunciado | Resolución |
| --- | --- |
| Disco de 10.000 rpm, búsqueda media de 4,5 ms y 200 MB/s. ¿Tiempo medio para leer 64 kB? | 4,5 + 3 (media vuelta) + 0,32 (64.000 / 200.000.000 s) = 7,82 ms. Casi todo es mecánico: por eso el SSD gana en accesos pequeños |
| Disco con 1.024 cilindros, 16 cabezas, 63 sectores por pista y 512 bytes por sector | 1.024 × 16 × 63 × 512 = 528.482.304 bytes = 504 MiB (unos 528 MB) |
| Densidad de una pantalla de 27" con resolución 2560 × 1440 | Diagonal en píxeles: √(2560² + 1440²) ≈ 2.937; 2.937 / 27 ≈ 109 ppp. Con 4K UHD y el mismo tamaño, 163 ppp |
| 500 páginas A4 en grises (8 bits) a 300 ppp, sin comprimir | 2.480 × 3.508 = 8,7 millones de píxeles = 8,7 MB por página; en total, 4,35 GB |
| Tiempo mínimo teórico para copiar 12 GB por USB 2.0 | 12 × 8 = 96 Gbit; 96.000 / 480 = 200 s. En la práctica, bastante más por la sobrecarga del protocolo |
| SSD de 1 TB con 600 TBW y garantía de 5 años: ¿DWPD? | 600 / (1 × 365 × 5) ≈ 0,33 escrituras completas al día |
| Grabación de una videoconferencia de 90 minutos a 4 Mbit/s | 4 × 5.400 s = 21.600 Mbit; entre 8, 2.700 MB = 2,7 GB |
| Ancho de banda IP de una llamada G.711 con un paquete cada 20 ms | 64 kbit/s × 20 ms = 160 bytes de voz + 40 de cabeceras (IP 20, UDP 8, RTP 12) = 200 bytes; × 50 paquetes/s × 8 = 80 kbit/s por sentido |

- Unidades: las velocidades de interfaz van en bits por segundo y los tamaños en bytes. Divide entre 8 antes de comparar. 1 GB = 10⁹ bytes; 1 GiB = 2³⁰.
- ¿Cabe 4K a 120 Hz con 10 bits por canal en HDMI 2.0? 3840 × 2160 × 30 × 120 ≈ 29,9 Gbit/s sin contar intervalos: supera los 18 Gbit/s de HDMI 2.0 y cabe en HDMI 2.1.

### 12. Cómo lo pregunta el tribunal
- Velocidades máximas: HDMI 2.1 (48 Gbit/s), USB4 (40 Gbit/s) y Thunderbolt 3 (40 Gbit/s).
- Pares nombre-significado: SAS (Serial Attached SCSI), SSD (Solid State Drive), M.2, Lightning, IPS, IPP.
- Resoluciones: WQHD es 2560 × 1440; WUXGA, 1920 × 1200.
- Preguntas de «cuál NO»: DVI no es interfaz de SSD; USB-C no equivale a una versión de USB.

### Trampas típicas del tribunal INAP
- NVMe es un PROTOCOLO sobre PCIe, no un tipo de memoria ni un conector (el conector suele ser M.2 o U.2).
- Latencia rotacional ≠ tiempo de búsqueda: la búsqueda mueve el cabezal; la latencia rotacional es la espera por el giro del plato.
- HDMI 2.1 = 48 Gbit/s; DisplayPort 2.1 = 80 Gbit/s; USB4 = 40 Gbit/s (USB4 v2: 80).
- Lightning es de Apple; USB-C es un CONECTOR, no una velocidad (puede ir a USB 2.0 o a USB4).
- RAID 5 tolera 1 fallo (mínimo 3 discos); RAID 6 tolera 2 (mínimo 4). RAID 0 no tolera ninguno.
- IPP usa el puerto 631; el 9100 es impresión RAW/JetDirect; LPD usa el 515.
- NTI de Digitalización: resolución mínima 200 ppp.
- H.245 es el protocolo de CONTROL de H.323 (negocia capacidades y canales lógicos); la señalización de llamada es H.225.
- FireWire sirve tanto para videocámaras como para discos externos.
- El disco se escribe por páginas y se borra por bloques si es SSD; el HDD puede sobrescribir directamente.
- RAID 3 y 4 usan un disco de paridad dedicado; RAID 5, paridad distribuida.
- El gatekeeper de H.323 es opcional.
- La MCU mezcla flujos; la SFU solo los reenvía.
- DVI-D es digital; VGA es analógico.
- ppp (puntos por pulgada) mide resolución; ppm, páginas por minuto.
- Doblar la resolución de un escaneo cuadruplica los píxeles.
- LTO-10 no lee ni escribe cartuchos de generaciones anteriores.
- Más profundidad de bit o más resolución dan un fichero más GRANDE, no más pequeño.
- SATA y SAS son buses SERIE; ATA (IDE) y el SCSI clásico, PARALELOS.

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
- **P:** Latencia rotacional media **R:** 30 / rpm segundos: 4,17 ms a 7.200 rpm; 2 ms a 15.000 rpm.
- **P:** Capacidad útil de RAID 5 y RAID 6 con n discos **R:** (n − 1) y (n − 2) discos.
- **P:** Tipos de transferencia USB **R:** Control, masiva (bulk), interrupción e isócrona.
- **P:** Elementos de H.323 **R:** Terminal, gateway, gatekeeper (opcional) y MCU.
- **P:** Puertos de SIP y H.323 **R:** SIP: 5060 y 5061 (TLS). H.323: TCP 1720.
- **P:** Fases de la impresión láser **R:** Carga, exposición, revelado, transferencia, fusión y limpieza.
- **P:** Capacidad nativa de LTO-9 y LTO-10 **R:** LTO-9: 18 TB. LTO-10: 30 y 40 TB, según el cartucho.
- **P:** ¿Qué es la profundidad de bit? **R:** Los bits por píxel: 1 (blanco y negro), 8 (256 tonos) o 24 (16,7 millones de colores).

### Preguntas oficiales reales INAP 2019-2025 (25 preguntas)
1. **[2025]** ¿Cuál de las siguientes características describe correctamente una unidad de estado sólido (SSD)?
   - **Respuesta correcta:** Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.
   - **Clave:** Un SSD guarda los datos en memoria flash no volátil y no tiene partes móviles.
2. **[2025]** ¿Cuál es el ancho de banda máximo de la especificación HDMI 2.1?
   - **Respuesta correcta:** 48 Gbps.
   - **Clave:** HDMI 2.1 llega a 48 Gbit/s (FRL); HDMI 2.0 se quedaba en 18 Gbit/s.
3. **[2025]** ¿Qué es el Internet Printing Protocol (IPP)?
   - **Respuesta correcta:** Una colección de estándares abiertos que define un protocolo de impresión en red de alto nivel.
   - **Clave:** IPP (Internet Printing Protocol) es un conjunto de estándares abiertos de impresión en red basado en HTTP; usa el puerto 631 y es el protocolo de CUPS.
4. **[2025]** ¿Qué es la latencia rotacional en los discos duros HDD?
   - **Respuesta correcta:** El tiempo medio que tarda la aguja en situarse en el sector físico deseado.
   - **Clave:** La latencia rotacional es el tiempo que tarda el sector deseado en pasar bajo el cabezal; de media, media vuelta. Mover el cabezal hasta el cilindro o pista es el tiempo de búsqueda (seek).
5. **[2024]** Señale cuál de las siguientes es un formato de interfaz SSD:
   - **Respuesta correcta:** M.2
   - **Clave:** M.2 es un formato de conexión y tarjeta para SSD, que pueden usar la interfaz SATA o PCIe/NVMe.
6. **[2024]** Señale cuál es una resolución válida para una pantalla:
   - **Respuesta correcta:** WQHD - 2560 x 1440 píxeles.
   - **Clave:** WQHD es 2560 × 1440. 8K UHD es 7680 × 4320 y 1920 × 1080 es Full HD; el HD es 1280 × 720.
7. **[2024]** ¿Cuál es un tipo de panel de una pantalla LCD?
   - **Respuesta correcta:** IPS (In-Plane Switching).
   - **Clave:** Los paneles LCD habituales son TN, VA e IPS (In-Plane Switching), este último con mejor color y ángulo de visión.
8. **[2023]** ¿Cuál de los siguientes es el nombre de un conector usado para carga y datos creado por el fabricante Apple?
   - **Respuesta correcta:** Lightning
   - **Clave:** Lightning es el conector propietario de Apple para carga y datos (2012). En los iPhone 15 y posteriores se sustituyó por USB-C.
9. **[2023]** ¿Cuál de las siguientes es una tecnología de almacenamiento en disco mediante bus serie?
   - **Respuesta correcta:** SATA
   - **Clave:** SATA (Serial ATA) es un bus serie. ATA (PATA) y el SCSI clásico son paralelos y DLT es una tecnología de cinta.
10. **[2023]** Respecto a la norma USB indique la respuesta INCORRECTA:
   - **Respuesta correcta:** USB Type-C es lo mismo que USB 3.1
   - **Clave:** La afirmación incorrecta es la a): USB Type-C es un tipo de conector, no una versión del estándar. Puede usarse con USB 2.0, 3.x o USB4.
11. **[2019]** Indique la velocidad máxima de transferencia del USB 4.0:
   - **Respuesta correcta:** Hasta 40 Gbps.
   - **Clave:** USB4 alcanza hasta 40 Gbps; la versión USB4 v2 llega a 80 Gbps.
12. **[2019]** Indique cuál de las siguientes es una tecnología de interfaz hardware:
   - **Respuesta correcta:** Thunderbolt
   - **Clave:** Thunderbolt es una interfaz hardware de Intel y Apple; Thunderbolt 3 y 4 usan el conector USB-C. Thunderbird es el cliente de correo de Mozilla y RISC, un tipo de arquitectura de procesador.
13. **[2019]** En relación con el almacenamiento, ¿qué es un SSD?
   - **Respuesta correcta:** Solid State Drive. Es un dispositivo de almacenamiento de datos que utiliza memoria no volátil.
   - **Clave:** SSD (Solid State Drive) es un dispositivo de almacenamiento sin partes móviles que usa memoria flash no volátil, normalmente NAND.
14. **[2018]** En cuanto a las características del formato de imagen JPEG original, señale la opción correcta:
   - **Respuesta correcta:** Ofrece flexibilidad para ajustar el grado de compresión de la imagen.
   - **Clave:** JPEG comprime con pérdidas y permite ajustar el grado de compresión (calidad). Admite millones de colores (24 bits) pero no transparencias.
15. **[2018]** Indique cuál de las siguientes afirmaciones, respecto a los distintos tipos de conexión, es correcta:
   - **Respuesta correcta:** FireWire sirve tanto para conectar videocámaras digitales como para conectar discos duros externos.
   - **Clave:** FireWire (IEEE 1394) se usa para videocámaras digitales y discos externos. HDMI es digital y eSATA conecta almacenamiento externo.
16. **[2018]** En cuanto al proceso de digitalización de la información, señale la información correcta:
   - **Respuesta correcta:** En cuanto a la profundidad de color, si tenemos un 1 bit para describir el color de cada pixel podremos elegir 2 colores.
   - **Clave:** Con 1 bit por píxel se representan 2¹ = 2 colores. HSB es tono, saturación y brillo; CMYK, cian, magenta, amarillo y negro; la resolución es la cantidad de píxeles, no su profundidad de color.
17. **[2018]** ¿Cuál de las siguientes respuestas NO es una interfaz de conexión válida para discos SSD?
   - **Respuesta correcta:** DVI
   - **Clave:** SAS, SATA y PCIe (NVMe) conectan discos SSD; DVI es una interfaz de vídeo.
18. **[2018]** La tecnología Thunderbolt 3 permite transferencias de datos de hasta:
   - **Respuesta correcta:** 40 Gbps.
   - **Clave:** Thunderbolt 3 alcanza 40 Gbit/s sobre conector USB-C.
19. **[2025]** ¿Cuál de las siguientes características describe correctamente una unidad de estado sólido (SSD)?
   - **Respuesta correcta:** Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.
   - **Clave:** Un SSD guarda los datos en memoria flash no volátil y no tiene partes móviles.
20. **[2024]** Señale la respuesta correcta en relación con la digitalización de imágenes:
   - **Respuesta correcta:** La resolución del escáner se mide en puntos por pulgada (ppp) o píxeles por pulgada (ppi).
   - **Clave:** La resolución del escáner se mide en ppp (ppi o dpi). Más píxeles dan más resolución pero ficheros más grandes. La profundidad de bit es el número de bits por píxel (niveles de color o de gris). Para guardar imágenes sirven muchos formatos, como PNG o PDF.
21. **[2019]** ¿Cuál de los siguientes es un tipo de almacenamiento de datos volátil?
   - **Respuesta correcta:** Memoria de acceso aleatorio dinámico.
   - **Clave:** La DRAM (memoria dinámica de acceso aleatorio) es volátil: pierde los datos sin alimentación. Las memorias USB y flash y los discos ópticos no son volátiles.
22. **[2019]** Indique la velocidad máxima de transferencia del USB 4.0:
   - **Respuesta correcta:** Hasta 40 Gbps.
   - **Clave:** USB4 alcanza hasta 40 Gbps; la versión USB4 v2 llega a 80 Gbps.
23. **[2019]** En tecnologías de almacenamiento, el término SAS se corresponde con:
   - **Respuesta correcta:** Serial Attached SCSI.
   - **Clave:** SAS significa Serial Attached SCSI: SCSI serie, punto a punto, compatible con discos SATA.
24. **[2018]** La especificación USB 3.2:
   - **Respuesta correcta:** Aumenta la velocidad de transferencia de datos sobre la versión anterior.
   - **Clave:** USB 3.2 (2017) aumenta la velocidad de transferencia: hasta 20 Gbps en el modo Gen 2x2, que usa los dos carriles del conector USB-C. Los 40 Gbps son de USB4/Thunderbolt 3.
25. **[2018]** Cuál de los siguientes sistemas de archivos, especialmente diseñado para optimizar dispositivos con memorias SSD, es el sucesor de HFS+
   - **Respuesta correcta:** APFS
   - **Clave:** APFS (Apple File System) sustituye a HFS+ desde macOS High Sierra e iOS 10.3 y está optimizado para SSD (copy-on-write, instantáneas, cifrado nativo).

## Tema II.3: Tipos abstractos, estructuras de datos, ficheros, algoritmos y formatos

Tipos abstractos de datos, estructuras lineales (pilas, colas, listas) y no lineales (árboles y grafos), tablas hash, análisis de complejidad, algoritmos de búsqueda y ordenación, esquemas algorítmicos, organización de ficheros y formatos de información.

### Ideas clave para el examen
- Pila LIFO; cola FIFO. Un TAD no impone la implementación.
- Recorridos: preorden R-I-D, inorden I-R-D (ordenado en un ABB), postorden I-D-R.
- Árbol binario de h niveles: como máximo 2^h − 1 nodos.
- Quicksort O(n²) en el peor caso; mergesort y heapsort O(n log n); counting y radix, lineales (bucket, solo de media).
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
- Árbol 2-3-4: nodos con 2, 3 o 4 hijos (1, 2 o 3 claves); todas las hojas están al mismo nivel; es equivalente a un rojo-negro. No es binario. Al insertar de forma descendente, los nodos llenos (3 claves) se dividen de la raíz hacia las hojas.
- Árbol B de orden m: nodos con varias claves y todas las hojas al mismo nivel; minimiza los accesos a disco. Árbol B+: los datos solo están en las hojas, enlazadas entre sí para recorridos por rango. Son la base de los índices de los SGBD.
- Montículo (heap): árbol binario completo en el que cada padre es ≥ (max-heap) o ≤ (min-heap) que sus hijos. Trie: árbol de prefijos para cadenas (autocompletado).

### 3. Grafos y tablas hash
- Grafo G = (V, A): vértices y aristas; dirigido o no dirigido; ponderado; conexo; un DAG es un grafo dirigido acíclico.
- Representación: matriz de adyacencia (espacio O(V²), ideal para grafos densos) o listas de adyacencia (O(V + A), ideal para grafos dispersos).
- Recorridos: en anchura BFS (usa cola; da el camino más corto en número de aristas) y en profundidad DFS (usa pila o recursión).
- Caminos mínimos: Dijkstra (desde un vértice origen al resto, pesos NO negativos, voraz), Bellman-Ford (admite pesos negativos y detecta ciclos negativos) y Floyd-Warshall (entre todos los pares, programación dinámica).
- Árbol de expansión mínima: Prim y Kruskal (ambos voraces). Ordenación topológica: solo en DAG.
- Tabla hash: una función hash transforma la clave en una posición; acceso medio O(1). Colisiones: encadenamiento (listas por posición) o direccionamiento abierto (sondeo lineal, cuadrático o doble hash). El factor de carga mide su ocupación.
- No los confundas (preguntado). CONEXO: hay un CAMINO entre cada par de vértices. COMPLETO: hay una ARISTA entre cada par. SIMPLE: sin bucles ni aristas múltiples. DIRIGIDO: cada arista es un par ORDENADO.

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
| Counting y Radix sort | O(n + k) | O(n + k): tiempo LINEAL | No comparan elementos; requieren claves acotadas. Radix hace una pasada por cada dígito |

- Divide y vencerás: dividir el problema, resolver las partes y combinar (mergesort, quicksort, búsqueda binaria).
- Voraz (greedy): elige en cada paso la mejor opción local sin volver atrás (Dijkstra, Prim, Kruskal, cambio de monedas). No siempre da el óptimo global.
- Programación dinámica: guarda las soluciones de los subproblemas solapados (Floyd, mochila 0/1, Fibonacci con memoria).
- Vuelta atrás (backtracking): explora el árbol de soluciones y retrocede al llegar a un callejón sin salida (N reinas, sudoku). Ramificación y poda: igual, pero acota y descarta ramas que no mejoran la mejor solución.
- Recursividad: la función se llama a sí misma; necesita un caso base que detenga la recursión. Cada llamada ocupa la pila (riesgo de desbordamiento).
- Bucket sort reparte los elementos en cubos y ordena cada cubo: O(n + k) de media si se reparten bien y O(n²) en el peor caso, si todos caen en el mismo.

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
| PDF (ISO 32000) y PDF/A (ISO 19005) | PDF/A para archivo a largo plazo: fuentes incrustadas y PROHÍBE cifrado, JavaScript, audio/vídeo y contenido externo (partes 1 a 3; matices de PDF/A-4 en el apartado 11). PDF/UA: accesible. PAdES: PDF firmado |
| ODF (ISO/IEC 26300) y OOXML (ISO/IEC 29500) | Formatos ofimáticos abiertos: .odt/.ods/.odp y .docx/.xlsx/.pptx |
| Imagen | JPEG (compresión con pérdida, fotografía), PNG (sin pérdida, con transparencia), GIF (256 colores, animación), TIFF (digitalización y archivo), SVG (vectorial en XML), WebP y AVIF |
| Audio | MP3 y AAC (con pérdida), FLAC (sin pérdida), WAV (sin comprimir), Opus (voz y música en tiempo real) |
| Vídeo | Contenedores: MP4, MKV, WebM. Códecs: H.264/AVC, H.265/HEVC, VP9 y AV1 (códec de vídeo abierto y sin regalías de la Alliance for Open Media, 2018; su sucesor, AV2, se publicó en junio de 2026) |
| Compresión y empaquetado | ZIP, 7z, gzip y bzip2 comprimen; tar solo empaqueta (tar.gz = empaqueta y comprime) |

### 7. Árboles y expresiones: ejemplos resueltos
- Inserta en un árbol binario de búsqueda vacío 50, 30, 70, 20, 40, 60, 80. Preorden: 50 30 20 40 70 60 80. Inorden: 20 30 40 50 60 70 80 (ordenado). Postorden: 20 40 30 60 80 70 50. Por niveles: 50 30 70 20 40 60 80.
- Borrado en un ABB: una hoja se elimina; con un hijo, se sustituye por él; con dos hijos, se sustituye por su sucesor inorden (el menor del subárbol derecho) o su predecesor.
- Notaciones de (3 + 4) × 5: infija la anterior; prefija o polaca, × + 3 4 5; POSTFIJA o polaca inversa, 3 4 + 5 ×. Son los recorridos inorden, preorden y postorden del árbol de la expresión. La postfija se evalúa con una PILA.
- Árbol LLENO: todos los niveles completos. COMPLETO: todos llenos salvo quizá el último, que se rellena por la izquierda. Un árbol binario lleno de 15 nodos tiene 4 niveles, 8 hojas y grado 2 (preguntado).
- En todo árbol, el número de aristas es el de nodos menos 1. En un árbol binario, las hojas son los nodos de grado 2 más 1.
- Montículo en vector (índices desde 1): hijos de i en 2i y 2i + 1; padre en i / 2 (parte entera).
- Rotaciones AVL: simple a la derecha (caso izquierda-izquierda), simple a la izquierda (derecha-derecha) y dobles (izquierda-derecha y derecha-izquierda).
- Árbol B de orden m: cada nodo tiene como máximo m hijos y m − 1 claves; salvo la raíz y las hojas, al menos m/2 hijos (redondeando hacia arriba).

### 8. Grafos y tablas hash: ejemplos resueltos
- Grado de un nodo: número de aristas que INCIDEN en él (preguntado). En grafos dirigidos se distinguen grado de entrada y de salida.
- La suma de los grados es el doble del número de aristas. Un grafo completo no dirigido de n vértices tiene n(n − 1)/2 aristas: con 5 vértices, 10.
- Camino euleriano: recorre todas las ARISTAS una vez. Camino hamiltoniano: pasa por todos los VÉRTICES una vez.
- Dijkstra, paso a paso: distancia 0 al origen e infinito al resto; se elige el vértice no visitado con menor distancia; se relajan sus aristas; se repite. Con montículo, coste O((V + A) log V).
- Prim hace crecer un único árbol desde un vértice. Kruskal ordena las aristas por peso y añade las que no forman ciclo.
- Hash con función clave mod 7 y sondeo lineal: 10, 17 y 24 dan 3 en los tres casos, y se colocan en las posiciones 3, 4 y 5.
- Factor de carga = elementos / posiciones. Con direccionamiento abierto no puede pasar de 1 y conviene redimensionar a partir de 0,7 aproximadamente. El peor caso de búsqueda es O(n).

### 9. Complejidad y ordenación: cómo resolver las preguntas
| Fragmento | Complejidad |
| --- | --- |
| Un bucle de 1 a n | O(n) |
| Dos bucles anidados de 1 a n | O(n²) |
| Un bucle que divide n entre 2 en cada vuelta | O(log n) |
| Bucle de 1 a n con otro que divide entre 2 | O(n log n) |
| Fibonacci recursivo sin memoria | Exponencial |
| Torres de Hanói con n discos | 2ⁿ − 1 movimientos |

- O grande es la cota superior; omega, la inferior; theta, la ajustada (ambas a la vez).
- Búsqueda binaria en 1.000 elementos: como máximo 10 comparaciones, porque 2¹⁰ = 1.024.
- Cómo reconocerlos por la descripción: BURBUJA compara pares ADYACENTES e intercambia; SELECCIÓN busca el mínimo y lo pone en su sitio; INSERCIÓN coloca cada elemento en la parte ya ordenada; QUICKSORT elige un PIVOTE; MERGESORT divide y mezcla; HEAPSORT usa un montículo; RADIX ordena por dígitos.
- Traza de burbuja con 5, 1, 4, 2: primera pasada 1, 4, 2, 5; segunda, 1, 2, 4, 5. Tras cada pasada, el mayor pendiente queda al final.
- Estable significa que los elementos con igual clave conservan su orden relativo.
- Una ordenación por COMPARACIONES no puede bajar de n log n en el peor caso; por eso las lineales (counting, radix y, de media, bucket) reparten por el valor de la clave.
- Ordenación externa: cuando los datos no caben en memoria se ordenan tramos y se mezclan (mezcla natural, polifásica).

### 10. Ficheros: cálculos y operaciones
- Factor de bloqueo = parte entera de (tamaño de bloque / tamaño de registro). Con bloques de 4.096 bytes y registros de 300: 13 registros por bloque y 196 bytes desaprovechados.
- Para 10.000 registros hacen falta 10.000 / 13 → 770 bloques. Búsqueda secuencial media: 385 accesos. Búsqueda binaria en un fichero ordenado: unos 10.
- Índice DENSO: una entrada por registro. Índice DISPERSO: una entrada por bloque (exige el fichero ordenado). Índice primario: sobre el campo de ordenación. Secundario: sobre otro campo.
- Ficheros maestros (datos permanentes), de movimientos o transacciones (cambios pendientes), históricos y de trabajo. La actualización por lotes mezcla el maestro antiguo y los movimientos ordenados para obtener el nuevo.
- Operaciones: creación, apertura, lectura, escritura, cierre, consulta, actualización, reorganización y borrado (lógico, marcando el registro, o físico).
- Registros de longitud fija (cálculo directo de la posición) o variable (con delimitadores o campo de longitud).

### 11. Formatos: lo que diferencia una respuesta de otra
- Familia PDF: PDF/A (archivo, ISO 19005), PDF/X (preimpresión, ISO 15930), PDF/E (ingeniería, ISO 24517), PDF/UA (accesibilidad, ISO 14289) y PDF/VT (impresión variable, ISO 16612). «PDF/I» NO existe: es el distractor repetido en examen; lo que describe es PDF/X.
- PDF/A: niveles de conformidad b (básico, aspecto visual), u (texto Unicode) y a (estructura accesible). PDF/A-3 permite adjuntar cualquier tipo de fichero. PDF/A-4 (ISO 19005-4:2020, basada en PDF 2.0) suprime los niveles a, b y u y crea los perfiles 4f (adjuntos de cualquier tipo) y 4e (ingeniería, con 3D); admite conservar JavaScript, pero sin que se ejecute solo.
- ODF 1.0 es ISO/IEC 26300:2006 (preguntado); ODF 1.2, ISO/IEC 26300:2015. La edición ISO de ODF 1.3 estaba en publicación en diciembre de 2026. OOXML es ISO/IEC 29500.
- JSON (RFC 8259): un OBJETO es una colección NO ORDENADA de pares nombre/valor; un ARRAY es una secuencia ORDENADA de valores (preguntado).
- XML: sensible a mayúsculas, un único elemento raíz y etiquetas cerradas. BIEN FORMADO: cumple la sintaxis. VÁLIDO: además cumple un DTD o un XSD.
- JPEG es un estándar internacional (ISO/IEC 10918) con compresión con pérdida ajustable. PNG (ISO/IEC 15948), sin pérdida y con canal alfa.
- Base64 codifica 3 bytes en 4 caracteres: aumenta el tamaño un 33 % aproximadamente. No es cifrado.
- Número mágico: los primeros bytes identifican el formato (PDF empieza por %PDF; ZIP, DOCX y ODT, por PK; PNG, por 89 50 4E 47).
- CSV: el tipo MIME registrado es text/csv, no «application/csv» (preguntado). La RFC 4180 (2005) es informativa, no un estándar de internet, y la actualiza la RFC 7111.

### 12. Más ejercicios resueltos
| Ejercicio | Resolución |
| --- | --- |
| Dijkstra desde A. Aristas: AB 4, AC 2, BC 1, BD 5, CD 8, CE 10, DE 2 | Se fijan por este orden: A 0, C 2, B 3 (por C), D 8 (por B) y E 10 (por D). Camino mínimo a E: A-C-B-D-E |
| Kruskal en el mismo grafo | Se eligen BC 1, AC 2 y DE 2; AB 4 se descarta porque cierra un ciclo; se añade BD 5. Peso total: 10, con 4 aristas para 5 vértices |
| Insertar 3, 1, 6, 5, 2, 4 en un montículo de máximos | Queda en el vector 6, 5, 4, 1, 2, 3. Al extraer el máximo sube el último a la raíz y se hunde: 5, 3, 4, 1, 2 |
| Tabla hash de 11 posiciones, clave mod 11 y sondeo lineal: 22, 33, 14, 25, 36, 3 | 22 en 0; 33 en 1; 14 en 3; 25 en 4; 36 en 5; 3 en 6, tras 3 colisiones. Las posiciones ocupadas se agrupan (agrupamiento primario) |
| Búsqueda binaria de 34 en 3, 8, 12, 17, 21, 29, 34, 40, 55, 61 | Se compara con 21, 40, 29 y 34: 4 comparaciones, tomando el elemento central inferior |
| Preorden A B D E C F e inorden D B E A F C. ¿Postorden? | La raíz es A; a su izquierda, D B E, y a su derecha, F C. Postorden: D E B F C A |
| Evaluar 5 1 2 + 4 × + 3 − | 1 + 2 = 3; 3 × 4 = 12; 5 + 12 = 17; 17 − 3 = 14 |
| Insertar 10, 20 y 30 en un AVL vacío | El nodo 10 queda desequilibrado por la derecha (caso derecha-derecha): rotación simple a la izquierda y 20 pasa a ser la raíz |
| Byte inicial del registro número 250 (el primero es el 1) con registros fijos de 80 bytes | (250 − 1) × 80 = 19.920 |
| Tamaño en Base64 de un fichero de 1.000 bytes | 4 × ⌈1.000 / 3⌉ = 4 × 334 = 1.336 caracteres, sin contar saltos de línea |

### 13. Formatos de datos masivos
- Por filas: CSV, JSON y Avro (binario, con el esquema incluido en el fichero; bueno para escribir y enviar mensajes). Por COLUMNAS: Parquet y ORC (binarios; comprimen mejor y leen solo las columnas que pide la consulta: buenos para análisis).
- JSON Lines (.jsonl): un objeto JSON por línea. Se puede leer sin cargar el fichero entero, a diferencia de un único JSON.

### 14. Cómo lo pregunta el tribunal
- Recorridos de árboles, nodos máximos por niveles, propiedades de los árboles rojo-negro (la raíz es negra) y 2-3-4.
- Identificar un algoritmo por su descripción: burbuja, quicksort, Dijkstra o voraz («siempre toma la decisión que parece mejor en el momento»).
- TAD: pila y cola pueden implementarse con vectores o con estructuras dinámicas. En Java, el TAD se corresponde con la INTERFACE y la estructura que lo implementa, con la CLASS: el examen los intercambió para crear la opción incorrecta.
- Formatos: reglas de CSV (CRLF y comillas dobles), tipos de JSON, PDF/A, ODF y AV1.

### Trampas típicas del tribunal INAP
- Pila = LIFO; cola = FIFO. Una cola se puede implementar con un vector circular o con una lista: el TAD no impone la implementación.
- Preorden = raíz primero (R-I-D); inorden = raíz en medio; postorden = raíz al final.
- Árbol binario de 4 niveles (raíz = nivel 1): como máximo 2⁴ − 1 = 15 nodos.
- Quicksort es O(n²) en el peor caso; mergesort y heapsort garantizan O(n log n).
- Solo los algoritmos no comparativos pueden ordenar en tiempo LINEAL: counting sort y radix sort; bucket sort, solo de media (O(n²) si todo cae en el mismo cubo).
- Dijkstra no admite pesos negativos (para eso, Bellman-Ford).
- La búsqueda binaria exige datos ordenados.
- AV1 es un CÓDEC de vídeo (abierto), no un contenedor ni un formato de audio.
- JSON no tiene tipo «fecha» ni admite comentarios; true, false y null van en minúsculas.
- El árbol 2-3-4 tiene nodos de 2, 3 o 4 HIJOS, es decir, 1, 2 o 3 claves.
- Los vectores SÍ son estructuras contiguas; las listas enlazadas, no.
- PDF/I no existe; la preimpresión es PDF/X.
- Un objeto JSON no está ordenado; un array, sí.
- Base64 no cifra: solo codifica.
- BFS usa una cola; DFS, una pila o recursión.
- En un índice disperso el fichero tiene que estar ordenado.
- Grafo conexo ≠ completo: conexo exige un camino entre cada par de vértices; completo, una arista.
- El tipo MIME de CSV es text/csv.
- PDF/A-4 no tiene niveles a, b y u.

### Flashcards de memorización rápida
- **P:** Recorrido raíz → subárbol izquierdo → subárbol derecho **R:** Preorden.
- **P:** Máximo de nodos de un árbol binario de 4 niveles (raíz = nivel 1) **R:** 2⁴ − 1 = 15 nodos.
- **P:** ¿Qué algoritmos ordenan en tiempo lineal? **R:** Los no basados en comparaciones: counting sort y radix sort (O(n + k) por pasada). Bucket sort lo es de media, pero llega a O(n²) si todo cae en un cubo.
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
- **P:** Notación postfija de (3 + 4) × 5 **R:** 3 4 + 5 ×; se evalúa con una pila.
- **P:** Aristas de un grafo completo de n vértices **R:** n(n − 1)/2 si es no dirigido.
- **P:** Condiciones de un árbol rojo-negro **R:** Raíz negra, hojas nulas negras, ningún rojo con hijos rojos y mismo número de negros en cada camino.
- **P:** ¿Qué algoritmo usa un pivote? **R:** Quicksort: O(n log n) de media y O(n²) en el peor caso.
- **P:** Factor de bloqueo **R:** Parte entera de tamaño de bloque / tamaño de registro.
- **P:** Diferencia entre XML bien formado y válido **R:** Bien formado cumple la sintaxis; válido cumple además un DTD o XSD.
- **P:** Grafo conexo y grafo completo **R:** Conexo: hay camino entre cada par de vértices. Completo: hay arista entre cada par.
- **P:** Tipo MIME de CSV **R:** text/csv (RFC 4180).
- **P:** Normas ISO de PDF, PDF/A, PDF/X y PDF/UA **R:** 32000, 19005, 15930 y 14289.

### Preguntas oficiales reales INAP 2019-2025 (31 preguntas)
1. **[2025]** En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta?
   - **Respuesta correcta:** Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.
   - **Clave:** RFC 4180: cada registro en una línea terminada en CRLF; los campos con comas, comillas dobles o saltos de línea van entre comillas dobles (las comillas internas se duplican). El tipo MIME es text/csv.
2. **[2025]** Según la definición estándar de JSON, RFC 8259, un valor JSON debe pertenecer a uno de estos tipos o literales. ¿Cuál es el conjunto correcto?
   - **Respuesta correcta:** object, array, number, string, true, false y null.
   - **Clave:** RFC 8259: un valor JSON es un objeto, un array, un número, una cadena o uno de los literales true, false y null. JSON no tiene fechas, undefined, funciones ni NaN.
3. **[2025]** Señale la opción correcta en relación a los árboles rojo-negro:
   - **Respuesta correcta:** La raíz es un nodo negro.
   - **Clave:** En un árbol rojo-negro la raíz es negra, los hijos de un nodo rojo son negros y todos los caminos de un nodo a sus hojas tienen el mismo número de nodos negros (no rojos).
4. **[2025]** ¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?
   - **Respuesta correcta:** Radix.
   - **Clave:** Radix sort ordena dígito a dígito sin comparar elementos y su coste es lineal, O(n·k). Heapsort, mergesort y quicksort son de comparación, O(n log n) en el caso medio.
5. **[2025]** Para recorrer un árbol binario no vacío en preorden se deben realizar las siguientes operaciones recursivamente en cada nodo:
   - **Respuesta correcta:** Visitar el nodo raíz, recorrer el subárbol izquierdo y recorrer el subárbol derecho.
   - **Clave:** Preorden: raíz, subárbol izquierdo y subárbol derecho. Inorden es izquierdo, raíz y derecho, y postorden, izquierdo, derecho y raíz.
6. **[2025]** Considerando el nodo raíz como nivel 1, ¿cuál es el número máximo de nodos en un árbol binario que tiene 4 niveles?
   - **Respuesta correcta:** 15
   - **Clave:** Un árbol binario de k niveles tiene como máximo 2ᵏ − 1 nodos: con 4 niveles, 15.
7. **[2025]** Según el estándar JSON (RFC 8259), ¿cuál de las siguientes afirmaciones es correcta?
   - **Respuesta correcta:** Un objeto JSON es una colección no ordenada de pares nombre/valor.
   - **Clave:** RFC 8259: un objeto JSON es una colección no ordenada de pares nombre/valor. JSON no admite comentarios ni tipos definidos por el usuario.
8. **[2024]** Con respecto a los árboles 2-3-4, señale la respuesta correcta:
   - **Respuesta correcta:** Los nodos pueden tener 2, 3 o 4 hijos (2-nodo, 3-nodo o 4-nodo).
   - **Clave:** En un árbol 2-3-4 cada nodo tiene 1, 2 o 3 claves y 2, 3 o 4 hijos, y todas las hojas están al mismo nivel. No es un árbol binario y se equilibra dividiendo los 4-nodos.
9. **[2024]** Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Cola:
   - **Respuesta correcta:** Se pude implementar usando una estructura dinámica.
   - **Clave:** Una cola es FIFO: se inserta por el final y se extrae por el principio. Se puede implementar con un array (circular) o con una estructura dinámica enlazada.
10. **[2024]** Señale la respuesta INCORRECTA acerca de los tipos abstractos de datos (TAD):
   - **Respuesta correcta:** En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class).
   - **Clave:** La opción d) intercambia los papeles: en Java el TAD se especifica con una interfaz y la estructura de datos concreta es una clase que la implementa.
11. **[2023]** En teoría de grafos, el algoritmo para la determinación del camino más corto, dado un vértice origen, hacia el resto de los vértices en un grafo que tiene pesos en cada arista se denomina:
   - **Respuesta correcta:** Algoritmo de Dijkstra.
   - **Clave:** Dijkstra calcula los caminos más cortos desde un vértice origen a todos los demás en un grafo con pesos no negativos. Kruskal y Prim obtienen árboles de expansión mínima y Floyd-Warshall calcula los caminos entre todos los pares de vértices.
12. **[2023]** Con respecto a los estándares PDF, señale que afirmación NO es correcta:
   - **Respuesta correcta:** PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.
   - **Clave:** La afirmación incorrecta es la d): el estándar para la preimpresión (artes finales para imprenta) es PDF/X. PDF/UA es para la accesibilidad, PDF/A para el archivo a largo plazo y PDF/E para documentos de ingeniería.
13. **[2019]** AV1 es un:
   - **Respuesta correcta:** Nuevo códec de vídeo.
   - **Clave:** AV1 es un códec de vídeo abierto y libre de regalías de la Alliance for Open Media, sucesor de VP9.
14. **[2019]** Si un árbol binario lo recorremos siguiendo el orden siguiente: raíz, subárbol izquierdo, subárbol derecho, ¿cuál de los siguientes tipos de recorrido estamos utilizando?
   - **Respuesta correcta:** Preorden
   - **Clave:** El recorrido preorden visita la raíz, luego el subárbol izquierdo y después el derecho. Inorden: izquierdo, raíz, derecho. Postorden: izquierdo, derecho, raíz.
15. **[2018]** Dado un árbol binario no vacío, ¿cómo se denomina el recorrido que primero recorre el sub-árbol izquierdo, luego la raíz y, por último, el sub-árbol derecho?
   - **Respuesta correcta:** Recorrido INORDEN.
   - **Clave:** Inorden: subárbol izquierdo, raíz y subárbol derecho. En un árbol binario de búsqueda devuelve los elementos ordenados.
16. **[2018]** ¿Cuál es el grado de un árbol binario lleno de 15 nodos?
   - **Respuesta correcta:** 2
   - **Clave:** El grado de un árbol es el máximo número de hijos de sus nodos; en un árbol binario, 2.
17. **[2018]** En relación a las estructuras de datos, señale la INCORRECTA:
   - **Respuesta correcta:** Los vectores no son estructuras de datos contiguas.
   - **Clave:** Los vectores (arrays) sí son estructuras de datos contiguas en memoria.
18. **[2025]** En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta?
   - **Respuesta correcta:** Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.
   - **Clave:** RFC 4180: cada registro en una línea terminada en CRLF; los campos con comas, comillas dobles o saltos de línea van entre comillas dobles (las comillas internas se duplican). El tipo MIME es text/csv.
19. **[2025]** Según la definición estándar de JSON, RFC 8259, un valor JSON debe pertenecer a uno de estos tipos o literales. ¿Cuál es el conjunto correcto?
   - **Respuesta correcta:** object, array, number, string, true, false y null.
   - **Clave:** RFC 8259: un valor JSON es un objeto, un array, un número, una cadena o uno de los literales true, false y null. JSON no tiene fechas, undefined, funciones ni NaN.
20. **[2025]** Una cola se caracteriza por:
   - **Respuesta correcta:** Tener cabecera y cola.
   - **Clave:** Una cola tiene una cabecera, por donde salen los elementos, y un final, por donde entran, y sigue la política FIFO. LIFO es la pila.
21. **[2025]** ¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?
   - **Respuesta correcta:** Radix.
   - **Clave:** Radix sort ordena dígito a dígito sin comparar elementos y su coste es lineal, O(n·k). Heapsort, mergesort y quicksort son de comparación, O(n log n) en el caso medio.
22. **[2024]** Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Pila:
   - **Respuesta correcta:** Se puede implementar usando arrays.
   - **Clave:** Una pila (LIFO) se puede implementar con un array o con una lista enlazada (estructura dinámica). push y pop actúan siempre sobre la cima.
23. **[2024]** Señale la respuesta INCORRECTA acerca de los tipos abstractos de datos (TAD):
   - **Respuesta correcta:** En JAVA, una estructura de datos (interface) debe implementar todas las operaciones definidas en su TAD (class).
   - **Clave:** La opción d) intercambia los papeles: en Java el TAD se especifica con una interfaz y la estructura de datos concreta es una clase que la implementa.
24. **[2022]** Cuál es la respuesta correcta con respecto al formato de imagen JPG:
   - **Respuesta correcta:** Es un estándar internacional.
   - **Clave:** JPEG es un estándar internacional (ISO/IEC 10918) con compresión con pérdida, que genera ficheros ligeros. Cada vez que se vuelve a guardar pierde calidad y no admite transparencias (PNG y GIF sí).
25. **[2022]** Cuál de las siguientes afirmaciones NO es correcta:
   - **Respuesta correcta:** En una lista simple enlazada el primer y el último nodo están unidos juntos.
   - **Clave:** La afirmación incorrecta es la d): unir el último nodo con el primero es propio de una lista circular, no de una lista simplemente enlazada, cuyo último nodo apunta a null.
26. **[2022]** OpenDocument V.1.0 (ODF) fue aprobado por las organizaciones ISO e IEC como estándar internacional:
   - **Respuesta correcta:** ISO/IEC 26300:2006
   - **Clave:** OpenDocument (ODF) 1.0 se aprobó como norma ISO/IEC 26300:2006. Más tarde se aprobaron ODF 1.2 (2015) y ODF 1.3.
27. **[2022]** Con respecto a los estándares PDF, señale qué afirmación NO es correcta:
   - **Respuesta correcta:** PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.
   - **Clave:** La afirmación incorrecta es la d): el estándar para la preimpresión (artes finales para imprenta) es PDF/X. PDF/UA es para la accesibilidad, PDF/A para el archivo a largo plazo y PDF/E para documentos de ingeniería.
28. **[2019]** Si un árbol binario lo recorremos siguiendo el orden siguiente: raíz, subárbol izquierdo, subárbol derecho, ¿cuál de los siguientes tipos de recorrido estamos utilizando?
   - **Respuesta correcta:** Preorden
   - **Clave:** El recorrido preorden visita la raíz, luego el subárbol izquierdo y después el derecho. Inorden: izquierdo, raíz, derecho. Postorden: izquierdo, derecho, raíz.
29. **[2019]** El algoritmo de ordenación que consiste en comparar pares de elementos adyacentes e intercambiarlos entre sí, si no están en orden, hasta que todo el conjunto de elementos se encuentre ordenado, es conocido como:
   - **Respuesta correcta:** Burbuja
   - **Clave:** El método de la burbuja compara pares de elementos adyacentes y los intercambia si están desordenados. Repite pasadas hasta que no hay intercambios y su coste es O(n²).
30. **[2018]** En relación a la teoría de grafos, indique la afirmación correcta:
   - **Respuesta correcta:** El grado de un nodo es el número de aristas que inciden a ese nodo.
   - **Clave:** El grado de un nodo es el número de aristas que inciden en él. Un grafo es completo si cada nodo es adyacente a todos los demás, es conexo si existe un camino entre cada par de nodos y es dirigido si sus aristas son pares ordenados.
31. **[2018]** Un algoritmo de ordenación cuyo funcionamiento se basa en la elección de un elemento llamado pivote es:
   - **Respuesta correcta:** Quicksort.
   - **Clave:** Quicksort elige un pivote, coloca a un lado los elementos menores y al otro los mayores, y ordena las dos partes de forma recursiva. Su coste medio es O(n log n).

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
| SJF | Primero el trabajo más corto; no expulsivo | Tiempo medio de espera mínimo si todos los trabajos están disponibles a la vez; inanición de los largos |
| SRTF | Versión expulsiva de SJF (menor tiempo restante) | Con llegadas escalonadas da la espera media mínima; requiere estimar duraciones |
| Round Robin (turno rotatorio) | Cada proceso recibe un QUANTUM de CPU; al agotarlo vuelve al final de la cola | Expulsivo; propio de sistemas de tiempo compartido. Quantum muy pequeño = demasiados cambios de contexto |
| Prioridades | Se ejecuta el de mayor prioridad (expulsivo o no) | Inanición → envejecimiento |
| Colas multinivel (con realimentación) | Varias colas con distintas políticas; los procesos pueden cambiar de cola | Lo usan los SO de propósito general |

### 4. Memoria y sistemas de ficheros
- Memoria virtual: cada proceso ve un espacio de direcciones propio y mayor que la RAM física; la MMU traduce direcciones lógicas a físicas y la TLB es la caché de esa traducción.
- Paginación: páginas lógicas de tamaño fijo en marcos físicos; elimina la fragmentación externa (puede haber interna). Segmentación: segmentos de tamaño variable con significado lógico (código, datos, pila).
- Algoritmos de reemplazo de páginas: FIFO (sufre la anomalía de Belady: más marcos pueden dar más fallos), LRU (la menos usada recientemente), reloj o segunda oportunidad y Óptimo (teórico). Hiperpaginación (thrashing): el sistema pasa más tiempo paginando que ejecutando.
- Sistemas de ficheros: FAT32 (ficheros de hasta 4 GiB), exFAT (soportes extraíbles grandes, nativo en Windows y macOS), NTFS (journaling, ACL, cifrado EFS, compresión, cuotas), ReFS (volúmenes de datos en Windows Server: sumas de comprobación y reparación en línea; no ofrece el cifrado EFS ni las cuotas de NTFS), ext4, XFS y Btrfs (Linux), ZFS y APFS (macOS, iOS y demás sistemas de Apple; pensado para SSD: copia en escritura, clones, instantáneas, espacio compartido entre volúmenes y cifrado).

### 5. Sistemas Windows
- Familia NT de núcleo híbrido. Cliente: Windows 10 (fin de soporte el 14-10-2025; las actualizaciones de seguridad extendidas, ESU, llegan en equipos particulares hasta el 12-10-2027, tras la prórroga de junio de 2026) y Windows 11 (requiere TPM 2.0, UEFI compatible con arranque seguro, 4 GB de RAM y 64 GB de disco). Servidor: Windows Server 2019, 2022 y 2025.
- Ediciones de Windows 11: Home, Pro, Enterprise, Education. Pro/Enterprise añaden unión a dominio, BitLocker completo, Hyper-V y directivas de grupo.
- Registro de Windows: base de datos jerárquica de configuración (HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER, HKEY_CLASSES_ROOT, HKEY_USERS, HKEY_CURRENT_CONFIG).
- Servicios (services.msc), Administrador de tareas, Visor de eventos, consola MMC, PowerShell (cmdlets verbo-sustantivo: Get-Service, Get-Process) y Windows Terminal. La administración avanzada (Active Directory, GPO, sfc, DISM) se estudia en el tema IV.1.

### 6. Sistemas Unix y Linux
- Unix nació en 1969 en los Bell Labs (Ken Thompson y Dennis Ritchie; reescrito en C en 1973). Linux es un núcleo creado por Linus Torvalds en 1991 (licencia GPLv2); junto con las herramientas GNU forma GNU/Linux. POSIX estandariza la interfaz.
- Distribuciones: Debian, Ubuntu (paquetes .deb, gestor apt), Red Hat Enterprise Linux, Fedora, Rocky y Alma (.rpm, gestor dnf/yum), SUSE (zypper).
- Jerarquía FHS: / (raíz), /bin y /sbin (binarios), /etc (ficheros de configuración del sistema), /home (usuarios), /root (administrador), /var (datos variables: /var/log para registros), /tmp (temporales), /usr (programas y bibliotecas), /boot (arranque), /dev (dispositivos), /proc y /sys (sistemas de ficheros virtuales del kernel), /opt (software adicional), /mnt y /media (montajes).
- Todo es un fichero: también los dispositivos. Permisos u/g/o con r=4, w=2, x=1 (754 = rwxr-xr--); especiales SUID (4), SGID (2) y sticky bit (1, en /tmp).
- Órdenes básicas: ls, cd, pwd, cp, mv (mover y también RENOMBRAR: mv PAGOS RECIBOS), rm, mkdir, cat, less, grep, find, ps, top, kill, chmod, chown, df, du. El arranque y los servicios los gestiona systemd (systemctl) en la mayoría de distribuciones.
- macOS es un sistema de tipo Unix con núcleo XNU (Darwin). Ha tenido la certificación UNIX 03 de The Open Group; la última registrada es la de macOS 26 Tahoe (29-8-2025). En octubre de 2026 dejó de figurar en la lista principal de productos certificados. Versiones recientes: 13 Ventura, 14 Sonoma, 15 Sequoia, 26 Tahoe (2025) y 27 Golden Gate (14-9-2026). Desde 2025 Apple numera todos sus sistemas por el año.

### 7. Sistemas operativos para dispositivos móviles
| Aspecto | Android | iOS / iPadOS |
| --- | --- | --- |
| Núcleo | Linux (modificado) | XNU (Darwin), el mismo de macOS |
| Ejecución de apps | ART (Android Runtime) desde Android 5.0; sustituyó a la máquina virtual Dalvik. Bytecode en ficheros .dex (Dalvik Executable) | Código nativo compilado (Swift, Objective-C) |
| Paquetes y tiendas | APK y AAB (Android App Bundle); Google Play y otras tiendas | IPA; App Store (y tiendas alternativas en la UE por la DMA) |
| Arquitectura | Kernel Linux → HAL (capa de abstracción del hardware) → bibliotecas nativas y ART → framework Java/Kotlin → apps | Core OS → Core Services → Media → Cocoa Touch |
| Seguridad | Sandbox por UID de Linux, SELinux, permisos en tiempo de ejecución, cifrado basado en ficheros | Sandboxing de apps (cada app solo accede a sus propios recursos), firma de código, Secure Enclave, cifrado de datos |
| Desarrollo | Android SDK (Java/Kotlin); NDK para código nativo C/C++ | Xcode, Swift/SwiftUI |

- Capas de personalización de Android: One UI (Samsung), HyperOS y antes MIUI (Xiaomi), OxygenOS (OnePlus), ColorOS (Oppo), OriginOS (Vivo), EMUI (Huawei). Pixel UI es la de Google.
- Gestión corporativa de móviles mediante MDM/UEM (Intune, Workspace ONE, Jamf, Apple Business/School Manager) y modelos BYOD, COPE y COBO (tema IV.4).
- Términos que aparecen como distractores: jailbreaking (iOS) y rooting (Android) eliminan las restricciones del sistema; sideloading es instalar aplicaciones fuera de la tienda oficial.

### 8. Procesos en Unix/Linux
| Identificador | Qué indica |
| --- | --- |
| PID | Identificador del proceso |
| PPID | Identificador del proceso PADRE |
| TID | Identificador del hilo. «TPID» como identificador de hilo es el distractor de examen |
| TGID | Grupo de hilos: el PID que ve el usuario |
| PGID y SID | Grupo de procesos y sesión |
| UID, EUID y GID | Usuario real, usuario efectivo y grupo |

- Creación: fork() duplica el proceso (devuelve 0 al hijo y el PID del hijo al padre) y exec() sustituye su programa. wait() recoge el estado de salida del hijo.
- Proceso ZOMBIE: ha terminado, pero sigue en la tabla de procesos porque su padre no ha recogido su estado (preguntado). HUÉRFANO: su padre ha terminado y lo adopta init o systemd. DEMONIO (daemon): se ejecuta en segundo plano, sin terminal.
- El proceso con PID 1 (init o systemd) es el primero que arranca y el antecesor de los demás. No es «el arranque de un usuario» (preguntado).
- Señales: SIGTERM (15, pide terminar), SIGKILL (9, no se puede capturar), SIGHUP (1, a menudo recarga la configuración), SIGINT (2, Ctrl+C), SIGSTOP y SIGCONT (detener y reanudar).
- Prioridad: nice va de −20 (más prioridad) a 19 (menos). Se cambia con nice y renice.
- Comunicación entre procesos (IPC): tuberías, colas de mensajes, memoria compartida, semáforos, señales y sockets.
- Estados en ps: R (en ejecución o listo), S (dormido interrumpible), D (dormido no interrumpible, E/S), T (detenido) y Z (zombie).

### 9. Planificación: niveles y ejemplo resuelto
Tres procesos llegan en el instante 0 en este orden: P1 (5 unidades), P2 (3) y P3 (1).

| Algoritmo | Orden de ejecución | Esperas P1, P2, P3 | Espera media |
| --- | --- | --- | --- |
| FCFS | P1, P2, P3 | 0, 5, 8 | 4,33 |
| SJF | P3, P2, P1 | 4, 1, 0 | 1,67 |
| Round Robin (quantum 2) | P1, P2, P3, P1, P2, P1 | 4, 5, 4 | 4,33 |

- Fórmulas: tiempo de retorno = fin − llegada; tiempo de espera = retorno − tiempo de CPU; tiempo de respuesta = primera ejecución − llegada.
- Planificador a LARGO plazo: decide qué trabajos se admiten. A MEDIO plazo: suspende y reanuda procesos (intercambio con disco). A CORTO plazo (short-term scheduler): decide qué proceso entra en la CPU (preguntado). El dispatcher realiza el cambio de contexto.
- Linux reparte la CPU de forma proporcional: CFS (tiempo virtual, árbol rojo-negro) y, desde el núcleo 6.6, EEVDF. Políticas de tiempo real: SCHED_FIFO, SCHED_RR y SCHED_DEADLINE. Windows usa 32 niveles de prioridad (0 a 31) con turno rotatorio en cada nivel.
- El «algoritmo de agrupación» no es un algoritmo de planificación (distractor de examen).

### 10. Memoria: ejemplos resueltos
- Dirección de 32 bits con páginas de 4 KiB: 12 bits de desplazamiento y 20 de número de página (2²⁰ páginas). La dirección 00403A7C corresponde a la página 00403 y al desplazamiento A7C.
- Fallo de página: la página no está en memoria; el sistema la trae del disco, actualiza la tabla de páginas y reintenta la instrucción.
- Anomalía de Belady con FIFO y la secuencia 1 2 3 4 1 2 5 1 2 3 4 5: 9 fallos con 3 marcos y 10 con 4. Con LRU, 10 y 8; con el óptimo, 7 y 6: en estos, más marcos nunca dan más fallos.
- Asignación contigua: primer ajuste (rápido), mejor ajuste (deja huecos muy pequeños) y peor ajuste (deja huecos grandes). Fragmentación EXTERNA: huecos libres dispersos. INTERNA: espacio sobrante dentro del bloque asignado.
- Tablas de páginas multinivel: reducen memoria (x86-64 usa 4 o 5 niveles). Bits habituales: presente, modificado (dirty), referenciado y permisos.
- Copia en escritura (copy-on-write): tras un fork, padre e hijo comparten páginas hasta que uno de los dos escribe.
- Algoritmo del banquero: concede un recurso solo si el estado resultante es SEGURO, es decir, si existe un orden en el que todos los procesos pueden terminar.

### 11. Ficheros y permisos en Unix/Linux
- Inodo: guarda los metadatos del fichero (tipo, permisos, propietario, tamaño, fechas y punteros a los bloques), pero NO su nombre, que está en el directorio.
- Enlace duro: otro nombre para el mismo inodo; no cruza sistemas de ficheros ni apunta a directorios. Enlace simbólico: fichero que contiene una ruta; puede quedar roto. Se crean con ln y ln -s.
- Permisos «rwxr-x-r--» se leen por ternas: propietario 7, grupo 5 y otros 4 (754). El grupo puede LEER Y EJECUTAR (preguntado). En un directorio, la x permite entrar en él y la w crear o borrar entradas.
- umask QUITA permisos a los de partida (666 en ficheros y 777 en directorios): con 022, los ficheros nuevos quedan en 644 y los directorios en 755. No es una resta aritmética, sino bit a bit: con 033, un fichero queda en 644.
- chmod cambia PERMISOS (preguntado), chown el propietario y chgrp el grupo. Ejemplos: chmod u+x script.sh; chmod 640 informe.txt.
- tail muestra las ÚLTIMAS líneas (preguntado) y con -f sigue el fichero en tiempo real; head, las primeras. wc cuenta, sort ordena, uniq elimina repetidas contiguas, cut extrae columnas, sed y awk transforman.
- Redirecciones: > sobrescribe, >> añade, < toma la entrada, 2> redirige errores y | conecta la salida de una orden con la entrada de otra.
- /boot contiene el núcleo y los archivos necesarios para arrancar (preguntado). /etc/passwd guarda los usuarios; /etc/shadow, los resúmenes de contraseñas; /etc/fstab, los montajes; /etc/hosts, nombres locales.

### 12. Windows: lo que añade el examen
- Arquitectura: modo usuario (subsistemas y servicios) y modo núcleo (ejecutivo, núcleo, controladores y HAL). El sistema reside en C:\Windows\System32.
- Los ficheros .ini son de configuración de inicialización en texto (preguntado). Otras extensiones: .exe, .dll (biblioteca), .sys (controlador), .msi (instalador), .reg, .ps1 (PowerShell) y .bat.
- Windows de 64 bits ejecuta programas de 32 bits con WOW64: C:\Program Files (x86) y SysWOW64 guardan lo de 32 bits. Un proceso no puede cargar bibliotecas de otra arquitectura. Las llamadas RPC entre 32 y 64 bits funcionan en el mismo equipo y también entre equipos distintos (preguntado).
- Sesión y seguridad: SID (identificador de usuario o grupo), token de acceso, control de cuentas de usuario (UAC) y listas de control de acceso.
- NTFS: permisos de control total, modificar, lectura y ejecución, lectura y escritura. La DENEGACIÓN explícita prevalece. En un acceso por red se aplica el más restrictivo entre los permisos NTFS y los del recurso compartido.
- Órdenes de consola: dir, copy, robocopy, ipconfig, netstat, tasklist, taskkill, chkdsk, sfc /scannow, diskpart y gpupdate.
- Arranque: UEFI → administrador de arranque (bootmgr) → winload → núcleo (ntoskrnl.exe) → servicios e inicio de sesión. La configuración se edita con bcdedit.

### 13. Android, iOS y macOS: versiones y detalles preguntados
| Versión de Android | Nombre |
| --- | --- |
| 8 | Oreo |
| 9 | Pie (preguntado) |
| 10 y 11 | Sin nombre comercial de postre |
| 12 | Snow Cone (interno) |
| 13 | Tiramisu (interno) |
| 14 | Upside Down Cake (interno) |
| 15 | Vanilla Ice Cream (interno) |
| 16 | Baklava (interno) |
| 17 | Sin nombre de postre en la documentación oficial. Publicada el 16-6-2026 (nivel de API 37) |

- ART compila con una combinación de compilación anticipada (AOT), en tiempo de ejecución (JIT) y guiada por perfiles. Los ficheros .dex contienen el bytecode.
- Android NDK: desarrollo en C y C++. SÍ permite reutilizar código y bibliotecas de otros desarrolladores (preguntado en negativo).
- HAL de Wi-Fi en Android 14 y posteriores: tres interfaces, Vendor HAL, Supplicant HAL y HOSTAPD HAL (preguntado).
- Componentes de una aplicación Android: actividades, servicios, receptores de difusión y proveedores de contenido; se declaran en AndroidManifest.xml (los receptores también se pueden registrar por código).
- PenPoint OS no es una capa de personalización de Android (distractor de examen).
- iOS: el sandboxing limita cada aplicación a sus propios recursos y datos (preguntado). El Secure Enclave protege las claves y los datos biométricos.
- Versiones de macOS: 11 Big Sur, 12 Monterey, 13 Ventura, 14 Sonoma, 15 Sequoia, 26 Tahoe y 27 Golden Gate (septiembre de 2026). Atención a la fecha del examen: la «más reciente» cambia cada año.

### 14. Más ejercicios resueltos
| Ejercicio | Resolución |
| --- | --- |
| SRTF con llegada y duración: A (0, 8), B (1, 4), C (2, 2), D (3, 5) | A 0-1, B 1-2, C 2-4, B 4-7, D 7-12, A 12-19. Esperas: A 11, B 2, C 0, D 4. Media: 4,25 |
| Los mismos procesos con SJF no expulsivo | A 0-8, C 8-10, B 10-14, D 14-19. Esperas: A 0, B 9, C 6, D 11. Media: 6,5 |
| Tabla de páginas de un nivel con direcciones de 32 bits, páginas de 4 KiB y entradas de 4 bytes | 2²⁰ entradas × 4 bytes = 4 MiB por proceso. Por eso se usan varios niveles |
| Tiempo efectivo con TLB de 1 ns, memoria de 100 ns y 98 % de aciertos | 0,98 × (1 + 100) + 0,02 × (1 + 100 + 100) = 103 ns, con una tabla de un solo nivel |
| Banquero con 11 recursos. Asignado y máximo: P1 4 de 8, P2 1 de 3, P3 3 de 7. ¿Es seguro? | Libres: 3. P2 necesita 2: termina y quedan 4. P1 necesita 4: termina y quedan 8. P3 necesita 4. Orden P2, P1, P3: SEGURO |
| En el caso anterior, P1 pide 2 más. ¿Se conceden? | Quedaría 1 libre y harían falta 2, 2 y 4: ningún proceso puede terminar. INSEGURO: se deniega y P1 espera |
| 5 procesos que necesitan 3 unidades cada uno del mismo recurso. ¿Cuántas unidades evitan siempre el interbloqueo? | 5 × (3 − 1) + 1 = 11: aunque cada uno retenga 2, sobra 1 y alguno puede terminar |
| Inodo con 12 punteros directos y 1 indirecto simple; bloques de 4 KiB y punteros de 4 bytes. ¿Tamaño máximo? | (12 + 1.024) × 4 KiB = 4.144 KiB, algo más de 4 MiB |

- Enlaces, comprobado en Linux: tras «ln o dur» y «ln -s o sim», «o» y «dur» comparten inodo con 2 enlaces. Al borrar «o», «cat dur» sigue mostrando el contenido y «cat sim» falla porque el enlace simbólico queda roto.
- uniq solo elimina repetidas CONTIGUAS: con las líneas a, a, b, a deja tres. Para quitar todas, sort | uniq o sort -u.
- tail sin opciones muestra las 10 últimas líneas; tail -n 3, las 3 últimas.

### 15. Guiones de shell y niveles de arranque
Leer un guion corto de bash y saber qué escribe. Los ejemplos están ejecutados.

| Elemento | Qué es | Ejemplo |
| --- | --- | --- |
| #!/bin/bash | Primera línea: qué intérprete ejecuta el guion | Hace falta permiso de ejecución: chmod +x s.sh y ./s.sh |
| $0, $1, $2… | Nombre del guion y argumentos | ./s.sh uno dos: $1 es uno |
| $#, "$@" | Número de argumentos; todos los argumentos | if [ $# -eq 0 ]; then echo "Falta el fichero" >&2; exit 1; fi |
| $? | Código de salida de la última orden | 0 es correcto; cualquier otro valor, error |
| $(orden) | Sustituye por la salida de la orden | hoy=$(date +%F) |
| [ … ] (test) | Comprueba una condición | -f existe y es fichero, -d directorio; números: -eq, -ne, -gt, -lt; textos: = y != |
| for y while | Bucles | for f in *.log; do gzip "$f"; done |
| && y // | Encadenar según el resultado | make && ./app ejecuta app solo si make acaba bien; con //, solo si falla |
| /dev/null | Descarta lo que se le envía | orden > /dev/null 2>&1 no muestra ni salida ni errores |
| xargs | Convierte la entrada en argumentos de otra orden | find . -name "*.tmp" / xargs rm. Equivale a find . -name "*.tmp" -exec rm {} \; |

- Niveles de ejecución de SysV y objetivos de systemd: 0, poweroff.target; 1, rescue.target (un solo usuario); 2, 3 y 4, multi-user.target (sin entorno gráfico); 5, graphical.target; 6, reboot.target. Se consulta con systemctl get-default.
- Entre [ y la condición hay que dejar un espacio, y en una asignación NO puede haberlos: n=5 es correcto; n = 5, un error.
- Entorno gráfico de Linux: X11 es el protocolo clásico y Wayland, el actual; GNOME y KDE Plasma son escritorios que funcionan encima.
- WSL 2 ejecuta un núcleo Linux real dentro de Windows, en una máquina virtual ligera. WSL 1 traducía las llamadas al sistema.

### 16. Cómo lo pregunta el tribunal
- Definiciones: PCB, kernel, hilo, proceso zombie, quantum y planificador a corto plazo.
- Órdenes y directorios de Linux: mv, chmod, tail, /etc y /boot.
- Lectura de permisos: separa siempre en tres ternas y localiza a quién se refiere el enunciado (propietario, grupo u otros).
- Móviles: núcleo Linux de Android, ficheros .dex, versiones, NDK y sandboxing de iOS.
- Preguntas en negativo: «el kernel es el núcleo del procesador» es falso; un sistema operativo es software y no incluye el hardware.

### Trampas típicas del tribunal INAP
- El PCB es la estructura de datos que contiene la información de cada proceso.
- Round Robin es el planificador del quantum; es expulsivo.
- Las 4 condiciones de Coffman deben darse A LA VEZ para que haya interbloqueo.
- FIFO de reemplazo de páginas sufre la anomalía de Belady; LRU no.
- En Linux, renombrar un fichero es mv (no existe la orden «rename» estándar POSIX con esa sintaxis).
- /etc guarda la CONFIGURACIÓN del sistema; los registros están en /var/log.
- Android usa el kernel LINUX; iOS usa XNU. Los ejecutables Dalvik tienen extensión .dex.
- exFAT es el formato nativo de Windows y macOS para unidades grandes; FAT32 limita los ficheros a 4 GiB.
- El kernel es el núcleo del SISTEMA OPERATIVO, no del procesador.
- Un proceso zombie ya ha terminado: no consume CPU, solo una entrada en la tabla de procesos.
- El inodo no contiene el nombre del fichero.
- SIGKILL (9) no se puede capturar ni ignorar; SIGTERM (15), sí.
- El planificador a corto plazo elige el proceso que entra en la CPU; el de largo plazo, los que se admiten.
- La paginación elimina la fragmentación externa, pero no la interna.
- Un valor de nice más bajo da más prioridad.
- El sticky bit en /tmp impide borrar ficheros ajenos.
- umask no es una resta aritmética: con 033, un fichero nace con 644.
- Borrar el fichero original no rompe un enlace duro; sí rompe uno simbólico.
- En un guion, el código de salida 0 significa que TODO ha ido bien.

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
- **P:** Requisitos de seguridad de hardware de Windows 11 **R:** TPM 2.0 y UEFI compatible con arranque seguro (Secure Boot).
- **P:** Versión más reciente de macOS (diciembre de 2026) **R:** macOS 27 Golden Gate, de septiembre de 2026 (la anterior, macOS 26 Tahoe). Apple numera por año.
- **P:** Proceso zombie **R:** Ha terminado, pero sigue en la tabla de procesos hasta que su padre recoge su estado.
- **P:** ¿Qué planificador decide el proceso que entra en la CPU? **R:** El de corto plazo (short-term scheduler).
- **P:** ¿Qué hace umask 022? **R:** Ficheros nuevos con 644 y directorios con 755.
- **P:** Desplazamiento con páginas de 4 KiB **R:** 12 bits, porque 2¹² = 4.096.
- **P:** Diferencia entre enlace duro y simbólico **R:** El duro comparte inodo; el simbólico es un fichero con una ruta y puede quedar roto.
- **P:** Capas de la arquitectura de Android **R:** Núcleo Linux, HAL, bibliotecas nativas y ART, framework y aplicaciones.
- **P:** Recursos mínimos para que n procesos que piden k unidades no se interbloqueen **R:** n × (k − 1) + 1.
- **P:** SRTF **R:** Versión expulsiva de SJF: ejecuta siempre el proceso con menor tiempo restante.
- **P:** En bash, ¿qué contienen $#, $? y "$@"? **R:** $#: número de argumentos. $?: código de salida de la última orden (0, correcto). "$@": todos los argumentos.
- **P:** ¿A qué objetivos de systemd equivalen los niveles 3 y 5? **R:** El 3, a multi-user.target (sin gráficos); el 5, a graphical.target.

### Preguntas oficiales reales INAP 2019-2025 (32 preguntas)
1. **[2025]** ¿Cuál es el kernel sobre el que se basa Android?
   - **Respuesta correcta:** Kernel de Linux.
   - **Clave:** Android usa un kernel de Linux modificado. Mach (XNU) es la base de macOS e iOS.
2. **[2025]** En el contexto de iOS, ¿cómo se denomina la técnica que garantiza que las aplicaciones solo accedan a sus propios recursos y datos, mejorando la seguridad del sistema?
   - **Respuesta correcta:** Sandboxing.
   - **Clave:** El sandboxing aísla cada app en su contenedor para que solo acceda a sus propios recursos. El jailbreak elimina esas restricciones y el sideloading instala apps fuera de la App Store.
3. **[2025]** ¿Qué formato de disco se puede usar de manera nativa tanto en sistemas operativos Windows, en volúmenes de más de 32 GB, como en macOS Tahoe?
   - **Respuesta correcta:** ExFAT
   - **Clave:** exFAT se lee y escribe de forma nativa en Windows y macOS sin el límite de 4 GiB por fichero de FAT32. APFS y HFS+ son de Apple y ReFS, de Windows Server.
4. **[2025]** ¿Cuál de los siguientes algoritmos de planificación de CPU asigna un quantum de tiempo de CPU a cada proceso?
   - **Respuesta correcta:** Round Robin.
   - **Clave:** Round Robin asigna a cada proceso un quantum de CPU y, al agotarlo, lo pasa al final de la cola de listos. FCFS, SJF y prioridades no usan quantum.
5. **[2025]** En un sistema Linux, el directorio /etc contiene:
   - **Respuesta correcta:** Los ficheros de configuración del sistema.
   - **Clave:** /etc contiene los ficheros de configuración del sistema. Los directorios de usuario están en /home y los binarios esenciales, en /bin y /sbin.
6. **[2025]** En Linux si queremos renombrar el archivo denominado "PAGOS" con el nuevo nombre "RECIBOS", ejecutaremos el comando:
   - **Respuesta correcta:** mv PAGOS RECIBOS
   - **Clave:** mv origen destino mueve o renombra: mv PAGOS RECIBOS.
7. **[2025]** El framework de Wi-Fi en Android 14 y superior tiene tres HAL de Wi-Fi. Señale cuál es uno de ellos:
   - **Respuesta correcta:** HAL de Hostapd.
   - **Clave:** En Android 14 y posteriores hay tres HAL de Wi-Fi: Vendor HAL, Supplicant HAL y Hostapd HAL.
8. **[2025]** Dentro de los elementos constitutivos de un sistema operativo, ¿cómo se denomina a la estructura de datos que contiene información sobre un proceso?
   - **Respuesta correcta:** Bloque de control de proceso.
   - **Clave:** El bloque de control de proceso (PCB) guarda el estado de cada proceso: PID, estado, registros, contador de programa, información de memoria y de E/S, etc.
9. **[2025]** En el sistema operativo Android, ¿qué extensión tienen los archivos ejecutables Dalvik?
   - **Respuesta correcta:** .dex
   - **Clave:** Los ejecutables de Android tienen formato Dalvik Executable (.dex) y van empaquetados dentro del .apk.
10. **[2024]** ¿Cuál es la función del kernel en un sistema operativo Unix/Linux?
   - **Respuesta correcta:** Controlar los procesos, la memoria y la administración de dispositivos.
   - **Clave:** El kernel gestiona los procesos (planificación), la memoria, los dispositivos y el sistema de ficheros, y ofrece las llamadas al sistema.
11. **[2024]** Señale la respuesta INCORRECTA. Android NDK:
   - **Respuesta correcta:** No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
   - **Clave:** El Android NDK permite escribir partes de la app en C/C++, invocadas mediante JNI, y reutilizar bibliotecas nativas existentes. Por eso es incorrecto que impida reutilizar código.
12. **[2024]** ¿Cuál de los siguientes conceptos permite que un proceso ejecute múltiples tareas de manera simultánea o concurrente en un sistema operativo?
   - **Respuesta correcta:** Hilos.
   - **Clave:** Los hilos (threads) permiten que un proceso ejecute varias tareas de forma concurrente compartiendo su espacio de memoria. La segmentación y la paginación son técnicas de gestión de memoria.
13. **[2023]** ¿Cuál de las versiones siguientes es la más reciente del sistema operativo macOS?
   - **Respuesta correcta:** macOS Ventura
   - **Clave:** El orden es Sierra (2016), Big Sur (2020), Monterey (2021) y Ventura (2022). De las opciones, la más reciente es Ventura.
14. **[2023]** Cuál de las siguientes afirmaciones NO es correcta:
   - **Respuesta correcta:** En Windows de 64 bits se admiten llamadas a procedimientos remotos (RPC) entre procesos de 64 y 32 bits solo en el mismo equipo.
   - **Clave:** La afirmación incorrecta es la c): en Windows de 64 bits las RPC entre procesos de 32 y 64 bits funcionan tanto en el mismo equipo como entre equipos distintos. Lo que no se puede es cargar una DLL de otra arquitectura en un proceso.
15. **[2023]** Señale la respuesta INCORRECTA sobre el kernel de un Sistema Operativo:
   - **Respuesta correcta:** Es el núcleo del procesador.
   - **Clave:** La afirmación incorrecta es la c): el kernel es el núcleo del sistema operativo, no del procesador. Gestiona el hardware, la planificación de procesos y las llamadas al sistema.
16. **[2023]** En un sistema UNIX, cuál es la respuesta INCORRECTA:
   - **Respuesta correcta:** El proceso init se refiere al proceso de arranque de un usuario.
   - **Clave:** La afirmación incorrecta es la d): init (o systemd) es el primer proceso del sistema (PID 1), arrancado por el kernel, y de él descienden los demás. No es el arranque de un usuario.
17. **[2023]** Dentro de los dispositivos Android, es posible encontrar un gran número de capas de personalización. Señale cuál NO es una de ellas:
   - **Respuesta correcta:** PenPoint OS
   - **Clave:** MIUI (Xiaomi), One UI (Samsung) y OriginOS (vivo) son capas de personalización de Android. PenPoint OS fue un sistema operativo para ordenadores con lápiz de los años 90.
18. **[2019]** En una distribución Linux, ¿qué directorio contiene, entre otros, los ficheros de configuración tanto a nivel de componentes del sistema operativo en sí, como de los programas y aplicaciones instaladas a posteriori?
   - **Respuesta correcta:** /etc
   - **Clave:** /etc contiene los ficheros de configuración del sistema y de las aplicaciones. /root es el directorio personal del superusuario, /bin contiene binarios básicos y /dev, los dispositivos.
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
   - **Clave:** Android usa un kernel de Linux modificado. Mach (XNU) es la base de macOS e iOS.
23. **[2025]** En el sistema operativo Linux, ¿cuál es la función principal del comando chmod?
   - **Respuesta correcta:** Cambiar los permisos de acceso de un archivo o directorio.
   - **Clave:** chmod cambia los permisos (lectura, escritura y ejecución) de ficheros y directorios. chown cambia el propietario, ln -s crea enlaces simbólicos y usermod -g modifica el grupo de un usuario.
24. **[2024]** Señale la respuesta INCORRECTA. Android NDK:
   - **Respuesta correcta:** No permite la reutilización de código, no pudiendo usar bibliotecas de otros desarrolladores.
   - **Clave:** El Android NDK permite escribir partes de la app en C/C++, invocadas mediante JNI, y reutilizar bibliotecas nativas existentes. Por eso es incorrecto que impida reutilizar código.
25. **[2022]** Entre las funciones de un Sistema Operativo NO se encuentra:
   - **Respuesta correcta:** Constituir el conjunto de software y hardware necesario para el funcionamiento del ordenador.
   - **Clave:** El sistema operativo es software: gestiona el hardware, pero no lo incluye. Sí son funciones suyas planificar la CPU, controlar los permisos de los usuarios y atender las interrupciones.
26. **[2022]** ¿Cuál de los siguientes NO es un algoritmo de planificación utilizado en sistemas Windows y Linux?
   - **Respuesta correcta:** Algoritmo de agrupación
   - **Clave:** FCFS, SJF y Round Robin son algoritmos de planificación de procesos; los sistemas reales usan variantes, como la planificación por prioridades con quantum. El «algoritmo de agrupación» no es un algoritmo de planificación.
27. **[2019]** ¿En Linux, qué tipo de proceso se corresponde con la característica de que, habiendo concluido, aún está presente en la tabla de procesos?
   - **Respuesta correcta:** Proceso zombie.
   - **Clave:** Un proceso zombi ya ha terminado, pero sigue en la tabla de procesos porque su padre no ha recogido su estado con wait(). Un huérfano es un proceso cuyo padre ha muerto y que adopta init.
28. **[2019]** En un entorno UNIX, tenemos los permisos "rwxr-x-r–" sobre un determinado fichero. ¿Qué acción o acciones puede hacer un usuario del grupo del propietario del fichero?
   - **Respuesta correcta:** Sólo leer y ejecutar.
   - **Clave:** Los permisos rwx r-x r-- dan al propietario lectura, escritura y ejecución, al grupo lectura y ejecución (r-x) y a los demás, solo lectura.
29. **[2018]** Señale cuál de los siguientes formatos de archivo de configuración de inicialización de Windows 10:
   - **Respuesta correcta:** .ini
   - **Clave:** Los ficheros .ini son ficheros de configuración de inicialización en Windows, con secciones [sección] y pares clave=valor, como desktop.ini. Hoy la mayor parte de la configuración está en el Registro. Los .msi son paquetes de instalación.
30. **[2018]** En Linux, el directorio /boot:
   - **Respuesta correcta:** Es el directorio que incluye todos los ejecutables y archivos necesarios en el proceso de arranque del sistema.
   - **Clave:** /boot contiene lo necesario para arrancar el sistema: el núcleo (vmlinuz), el initramfs y la configuración del gestor de arranque (GRUB). La a) describe /etc, la c) /root y la d) /proc.
31. **[2018]** La utilidad del comando 'tail' en UNIX es:
   - **Respuesta correcta:** Permite ver las últimas líneas de un fichero.
   - **Clave:** tail muestra las últimas líneas de un fichero (10 por defecto, o -n N); tail -f sigue el fichero en tiempo real, algo muy útil con los logs.
32. **[2018]** La versión Pie de Android se corresponde con la versión:
   - **Respuesta correcta:** 9.0
   - **Clave:** Android 9 se llamó Pie (2018). Android 8 fue Oreo y Android 7, Nougat.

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

- Anomalías: lectura sucia (leer datos no confirmados), lectura no repetible (el mismo dato cambia entre dos lecturas) y fantasma (aparecen o desaparecen filas que cumplen la condición).

### 3. SGBD relacionales
- Relación = tabla; tupla = fila; atributo = columna; dominio = conjunto de valores permitidos. Grado = número de atributos (columnas); cardinalidad = número de tuplas (filas). Una tabla de 4 columnas y 7 filas tiene grado 4 y cardinalidad 7.
- Claves: superclave (identifica la tupla), clave candidata (superclave mínima), clave primaria (la candidata elegida; única y no nula), claves alternativas y clave ajena o foránea (atributos que referencian la clave primaria de otra tabla: pueden repetirse y, salvo restricción, ser nulos; garantizan la integridad referencial).
- Restricciones de integridad: de entidad (la clave primaria no admite nulos), referencial (ON DELETE/UPDATE CASCADE, SET NULL, RESTRICT), de dominio y reglas de negocio (CHECK, disparadores).
- Productos: Oracle Database, Microsoft SQL Server, PostgreSQL, MySQL, MariaDB, IBM Db2, SQLite (embebida). El diseño relacional y la normalización se estudian en el tema III.1 y SQL en el III.3.

### 4. Bases de datos orientadas a objetos y objeto-relacionales
Un SGBD orientado a objetos (SGBDOO) almacena objetos con su estado y comportamiento, eliminando el «desajuste de impedancia» entre el modelo de objetos de la aplicación y las tablas relacionales.

- Manifiesto de las BDOO (Atkinson y otros, 1989). 13 características obligatorias: objetos complejos, identidad de objeto, encapsulamiento, tipos o clases, herencia (jerarquías), sobrescritura y sobrecarga con ligadura tardía, completitud computacional, extensibilidad, persistencia, gestión del almacenamiento secundario, concurrencia, recuperación y consultas ad hoc. Opcionales: herencia múltiple, comprobación e inferencia de tipos, distribución, transacciones de diseño y versiones. El conjunto de tipos debe ser EXTENSIBLE: «debe ser fijo» es la opción falsa del examen.
- OID (identificador de objeto): lo genera el sistema, es único, inmutable durante toda la vida del objeto, no se reutiliza, es independiente de los valores de sus atributos y normalmente no es visible para el usuario.
- Constructores de tipos: atómicos, tupla o struct (constructor de TIPO ESTRUCTURADO, no de colección) y colecciones: set (conjunto sin duplicados), bag (multiconjunto con duplicados), list (ordenada), array y dictionary (pares clave-valor). «Columna» no es un constructor de colección (preguntado).
- Estándar ODMG 3.0: modelo de objetos, ODL (lenguaje de definición de objetos), OQL (lenguaje de consulta de objetos declarativo, con sintaxis inspirada en SQL) y enlaces con C++, Java y Smalltalk.
- Productos: MATISSE (preguntado), ObjectDB, db4o, Versant, Objectivity/DB, O2, ObjectStore, GemStone/S e InterSystems IRIS/Caché (multimodelo).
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

### 6. Niveles de aislamiento y control de concurrencia
| Nivel | Lectura sucia | Lectura no repetible | Fantasma |
| --- | --- | --- | --- |
| READ UNCOMMITTED | Posible | Posible | Posible |
| READ COMMITTED | No | Posible | Posible |
| REPEATABLE READ | No | No | Posible |
| SERIALIZABLE | No | No | No |

- Bloqueo compartido (S, lectura): compatible con otros compartidos. Exclusivo (X, escritura): incompatible con todos.
- Bloqueo en dos fases (2PL): fase de crecimiento (solo adquiere) y de decrecimiento (solo libera). Garantiza la SERIALIZABILIDAD, pero no evita los interbloqueos, que se detectan con el grafo de espera. En la variante estricta, los bloqueos exclusivos se mantienen hasta el final.
- Granularidad: fila, página, tabla o base de datos. A menor granularidad, más concurrencia y más coste de gestión.
- Control pesimista: bloquea antes de operar. Optimista: trabaja sin bloquear y valida al confirmar; adecuado cuando hay pocos conflictos.
- MVCC (multiversión: PostgreSQL, Oracle): cada escritura crea una versión; los lectores no bloquean a los escritores ni al revés. Otra técnica: las marcas de tiempo.
- Actualización perdida: dos transacciones leen el mismo valor y la segunda escritura pisa la primera.
- Estados de una transacción: activa, parcialmente confirmada, confirmada, fallida y abortada. SAVEPOINT permite deshacer solo una parte.
- Transacciones distribuidas: confirmación en dos fases (2PC), con preparación y confirmación. Si cae el coordinador, los participantes pueden quedar bloqueados.

### 7. Recuperación ante fallos
- Escritura anticipada en el registro (WAL): el cambio se anota en el log ANTES de escribirse en los ficheros de datos. Es la base de la durabilidad y la atomicidad.
- REDO rehace las transacciones confirmadas que no llegaron al disco. UNDO deshace las que no estaban confirmadas.
- Punto de control (checkpoint): vuelca los búferes a disco y acota la parte del log que hay que revisar tras un fallo.
- Tipos de fallo: de transacción, de sistema (se pierde la memoria) y de soporte (se pierde el disco; exige copia de seguridad y log).
- Las copias, el modelo de recuperación y la alta disponibilidad se estudian en el tema IV.2.

### 8. Las reglas de Codd y el modelo relacional en detalle
| Regla | Contenido |
| --- | --- |
| 0 · Fundamento | El sistema gestiona la base de datos íntegramente con sus capacidades relacionales |
| 1 · Información | Toda la información se representa con valores en tablas |
| 2 · Acceso garantizado | Todo dato es accesible con tabla + clave primaria + columna |
| 3 · Valores nulos | Tratamiento sistemático de los nulos, distintos del cero o la cadena vacía |
| 4 · Catálogo dinámico | La descripción de la base se consulta con el mismo lenguaje relacional |
| 5 · Sublenguaje completo | Al menos un lenguaje cubre definición, manipulación, integridad, autorización y transacciones |
| 6 · Actualización de vistas | Las vistas teóricamente actualizables lo son también en el sistema |
| 7 · Alto nivel | Inserción, modificación y borrado por conjuntos |
| 8 · Independencia física | Los cambios de almacenamiento no afectan a las aplicaciones |
| 9 · Independencia lógica | Los cambios de esquema que conservan la información no afectan a las aplicaciones |
| 10 · Independencia de integridad | Las restricciones se definen en el catálogo, no en los programas |
| 11 · INDEPENDENCIA de distribución | La distribución de los datos no afecta al uso ni a la programación |
| 12 · No subversión | Un lenguaje de bajo nivel no puede saltarse las reglas de integridad |

- Distractores usados en examen: «DEPENDENCIA de la distribución» y «Regla de la cardinalidad de las entidades». Ninguna es una regla de Codd.
- Propiedades de una relación: no hay tuplas repetidas, las tuplas y los atributos no tienen orden y los valores son atómicos.
- Esquema o intensión: la estructura, estable. Instancia o extensión: los datos en un momento dado.
- Índices: agrupado (clustered, los datos siguen el orden del índice; uno por tabla) y no agrupado. Tipos: árbol B+ (igualdad y rango), hash (solo igualdad), de mapa de bits (pocos valores distintos) y de texto completo.
- Vista: consulta con nombre que no almacena datos. Vista MATERIALIZADA: sí guarda el resultado y hay que refrescarla.
- Usuarios del SGBD: administrador (ABD o DBA), diseñadores, programadores y usuarios finales. El ABD define esquemas, permisos, copias y rendimiento.

### 9. Orientación a objetos: lo que se pregunta
- OID lógico (independiente de la ubicación) u OID físico (basado en ella). Siempre lo genera el SISTEMA (preguntado).
- Identidad frente a igualdad: dos objetos IDÉNTICOS tienen el mismo OID; dos objetos IGUALES tienen los mismos valores.
- Persistencia: por clase, por creación, por marcado o por ALCANCE (un objeto es persistente si se llega a él desde una raíz persistente).
- Ejemplo de OQL: SELECT e.nombre FROM e IN Empleados WHERE e.departamento.nombre = «TIC». Navega por referencias sin escribir una reunión (join).
- Desajuste de impedancia: diferencias entre objetos y tablas en identidad, herencia, asociaciones y navegación. Los ORM lo reducen en bases relacionales.

### 10. NoSQL en profundidad
| Familia | Cuándo elegirla | Consulta de ejemplo |
| --- | --- | --- |
| Clave-valor | Sesiones, caché, contadores | SET usuario:7 «Ana»; GET usuario:7 (Redis) |
| Documental | Catálogos, contenidos, datos con estructura variable | db.libros.find({autor: «Cervantes»}) (MongoDB) |
| Familias de columnas | Escritura masiva, telemetría, series por clave | SELECT * FROM lecturas WHERE sensor = 12 (CQL) |
| Grafos | Relaciones: fraude, redes, recomendaciones | MATCH (p:Persona)-[:CONOCE]->(a) RETURN a (Cypher) |

- Escalado vertical: más recursos en un servidor. Horizontal: más servidores. NoSQL se diseña para el horizontal.
- Fragmentación (sharding): por rango, por hash o por directorio. Una clave mal elegida crea nodos sobrecargados.
- Replicación: con líder (maestro y réplicas), con varios líderes o sin líder (Cassandra, DynamoDB).
- Quórum: con N réplicas, si R + W es MAYOR que N la lectura ve la última escritura confirmada. Con N = 3, R = 2 y W = 2 se cumple.
- PACELC amplía CAP: si hay partición (P), se elige entre A y C; si no la hay (E), entre latencia (L) y consistencia (C).
- Esquema en lectura (schema on read) frente a esquema en escritura (relacional). Se suele desnormalizar y modelar según las consultas.
- MongoDB admite transacciones ACID multidocumento desde la versión 4.0: no todo NoSQL renuncia a ACID.
- Amazon Aurora es RELACIONAL (compatible con MySQL y PostgreSQL): fue la respuesta correcta a «cuál NO es NoSQL». JanusGraph es de grafos (preguntado).
- Columnar puede significar dos cosas: familias de columnas (Cassandra, HBase) o almacenamiento por columnas para análisis (ClickHouse, Redshift).
- Seguridad: autenticación activada, TLS, no exponer el puerto a internet y cuidado con la inyección NoSQL mediante operadores.

### 11. El estándar frente a los productos: aislamiento comprobado
Dos sesiones a la vez sobre la misma tabla, en PostgreSQL 16 y MariaDB 10.11. La tabla del apartado 6 es la del estándar SQL, que es la que se pregunta; los productos pueden ser más estrictos.

| Nivel pedido | PostgreSQL | MariaDB (InnoDB) |
| --- | --- | --- |
| READ UNCOMMITTED | No deja lecturas sucias: se comporta como READ COMMITTED | Lecturas sucias, no repetibles y fantasmas |
| READ COMMITTED | No repetibles y fantasmas | No repetibles y fantasmas |
| REPEATABLE READ | Ninguna de las tres, tampoco fantasmas | Sin fantasmas en lecturas normales, gracias a MVCC |
| Nivel por defecto | READ COMMITTED | REPEATABLE READ |

- Si la pregunta dice «según el estándar SQL», REPEATABLE READ admite fantasmas. Si nombra PostgreSQL, no.
- Interbloqueo provocado: la sesión A modifica la fila 1 y la B la fila 2; después A pide la 2 y B la 1. PostgreSQL lo detecta, cancela una con «deadlock detected» y la otra continúa.
- Cómo evitar interbloqueos: acceder siempre a los recursos en el mismo orden, transacciones cortas y reintentar la que se cancela.

### 12. Ejercicios resueltos
- Grado y cardinalidad: a una tabla de grado 5 y cardinalidad 200 se le añade una columna y se le borran 30 filas → grado 6 y cardinalidad 170.
- Quórum con N = 5: para que la lectura vea siempre la última escritura hace falta R + W > 5. R = 3 y W = 3 cumple; R = 2 y W = 3 no (suma 5, que no es mayor). Con R = 1 y W = 5 también cumple, pero basta con que caiga una réplica para no poder escribir.
- Recuperación: el log contiene T1 inicio, T1 cambia A, T1 COMMIT, T2 inicio, T2 cambia B y se produce el fallo. T1 se REHACE (REDO), porque estaba confirmada; T2 se DESHACE (UNDO), porque no lo estaba.
- Actualización perdida: saldo 100. T1 y T2 leen 100; T1 escribe 150 y T2 escribe 120. El final es 120 en vez de 170. Se evita con SELECT … FOR UPDATE, con control optimista por versión o haciendo la suma en el propio UPDATE.
- Independencia de datos: crear un índice no obliga a tocar las aplicaciones (independencia FÍSICA); añadir una columna que una vista no usa tampoco (independencia LÓGICA).
- Elegir familia: carrito de sesión, clave-valor; historia clínica con campos variables, documental; millones de lecturas de sensores, familias de columnas; detectar tramas de fraude, grafos; contabilidad con transacciones, relacional.
- Fragmentación por fecha: todas las escrituras de hoy van al mismo nodo y lo saturan. Con hash del identificador se reparten, a costa de que las consultas por rango pregunten a todos los nodos.

### 13. Cómo lo pregunta el tribunal
- ACID: significado de cada letra y qué implica el aislamiento (que las transacciones concurrentes no interfieran).
- Reglas de Codd: se da una lista y se pide la que NO es.
- Orientación a objetos: OID, OQL, colecciones, manifiesto y productos (Matisse).
- NoSQL: asociar producto y familia, y Cypher con Neo4j.

### Trampas típicas del tribunal INAP
- Grado = número de COLUMNAS (atributos); cardinalidad = número de FILAS (tuplas).
- Una clave ajena PUEDE repetirse y, salvo NOT NULL, tomar valor nulo; la primaria no.
- El OID es independiente de los valores de los atributos y no cambia aunque cambie el estado del objeto.
- Tuple/struct es un constructor de tipo estructurado, NO de colección (las colecciones son set, bag, list, array y dictionary).
- OQL es el lenguaje de consulta de ODMG; Cypher es el de Neo4j (grafos); CQL es el de Cassandra.
- MongoDB es documental (BSON); Cassandra es de familias de columnas; Redis es clave-valor; Neo4j es de grafos.
- ACID: la «I» es Aislamiento (Isolation) y la «C», Consistencia.
- CAP: ante una partición de red no se pueden tener a la vez consistencia y disponibilidad.
- La regla 11 de Codd es INDEPENDENCIA de distribución, no dependencia.
- 2PL garantiza serializabilidad, pero no evita interbloqueos.
- Aurora es relacional, aunque sea un servicio en la nube.
- La vista materializada almacena datos; la vista normal, no.
- Objetos idénticos comparten OID; objetos iguales, solo valores.
- REPEATABLE READ todavía admite fantasmas según el estándar SQL.
- WAL: primero el log, después los datos.
- R + W > N asegura lecturas consistentes en sistemas con quórum.
- PostgreSQL acepta READ UNCOMMITTED, pero se comporta como READ COMMITTED: nunca muestra datos sin confirmar.
- R + W debe ser MAYOR que N: si es igual, no se garantiza leer lo último.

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
- **P:** Anomalía que solo evita SERIALIZABLE **R:** La lectura fantasma (según el estándar SQL).
- **P:** ¿Qué es WAL? **R:** Escritura anticipada en el registro: el cambio se anota en el log antes de llegar a los datos.
- **P:** Diferencia entre REDO y UNDO **R:** REDO rehace lo confirmado que no llegó a disco; UNDO deshace lo no confirmado.
- **P:** Condición de quórum para lecturas consistentes **R:** R + W > N.
- **P:** SGBD orientado a objetos preguntado en examen **R:** Matisse.
- **P:** Regla 11 de Codd **R:** Independencia de distribución.
- **P:** Nivel de aislamiento por defecto en PostgreSQL y en MySQL/MariaDB (InnoDB) **R:** PostgreSQL: READ COMMITTED. MySQL y MariaDB: REPEATABLE READ.
- **P:** Tras un fallo, ¿qué se hace con una transacción confirmada y con otra sin confirmar? **R:** La confirmada se rehace (REDO); la otra se deshace (UNDO).
- **P:** Cómo prevenir interbloqueos **R:** Mismo orden de acceso, transacciones cortas y reintento.

### Preguntas oficiales reales INAP 2019-2025 (15 preguntas)
1. **[2025]** ¿Cuál de las siguientes bases de datos utiliza Cypher como lenguaje de consulta de información?
   - **Respuesta correcta:** Neo4j.
   - **Clave:** Cypher es el lenguaje de consulta de Neo4j, base de datos de grafos. MongoDB y CouchDB son documentales y Cassandra, de familias de columnas.
2. **[2025]** En el contexto de las bases de datos orientadas a objetos, ¿cuál de los siguientes NO es considerado un constructor de tipo de colección?
   - **Respuesta correcta:** Columna.
   - **Clave:** Los constructores de colección del modelo de objetos (ODMG) son set, bag (bolsa), list, array y dictionary. «Columna» no lo es.
3. **[2025]** En el contexto de las bases de datos orientadas a objetos, y en relación con el identificador de objeto único (OID), ¿cuál de las siguientes opciones es correcta?
   - **Respuesta correcta:** Está generado por el sistema.
   - **Clave:** El OID lo genera el sistema, es único e inmutable, no depende del valor de los atributos y normalmente no es visible para el usuario.
4. **[2025]** Indique cuál de las siguientes opciones se corresponde con tipos de bases de datos NoSQL:
   - **Respuesta correcta:** Documentales y clave-valor.
   - **Clave:** Tipos de bases de datos NoSQL: clave-valor, documentales, de familias de columnas y de grafos. «Sistemáticas» y «metodológicas» no existen.
5. **[2025]** Señale cuál de las siguientes es una base datos orientada a grafos:
   - **Respuesta correcta:** JanusGraph.
   - **Clave:** JanusGraph es una base de datos de grafos distribuida (usa Gremlin). DynamoDB es clave-valor y documental, CouchDB documental y HBase, de familias de columnas.
6. **[2024]** ¿Cuál de los siguientes es un Sistema de Gestión de Bases de Datos Orientadas a Objetos (SGDBOO)?
   - **Respuesta correcta:** Matisse.
   - **Clave:** Matisse es un SGBD orientado a objetos (posrelacional). Las demás opciones son solo nombres de pintores.
7. **[2024]** ¿Qué es el lenguaje OQL en el contexto de las bases de datos orientadas a objetos?
   - **Respuesta correcta:** Un lenguaje de consulta de datos.
   - **Clave:** OQL (Object Query Language) es el lenguaje de consulta del estándar ODMG para bases de datos orientadas a objetos; ODL es el de definición.
8. **[2023]** Las bases de datos relacionales ofrecen propiedades ACID. Dicho acrónimo se refiere a:
   - **Respuesta correcta:** Atomicidad, Consistencia, Aislamiento y Durabilidad.
   - **Clave:** ACID son las siglas de Atomicidad, Consistencia, Aislamiento (Isolation) y Durabilidad, las propiedades de las transacciones.
9. **[2023]** Entre las características obligatorias de un sistema gestor de bases de datos orientadas a objetos, NO se encuentra:
   - **Respuesta correcta:** El conjunto de tipos de datos debe ser fijo, consiguiendo así mayor eficiencia en las búsquedas.
   - **Clave:** El Manifiesto de las BDOO exige un sistema de tipos extensible, en el que el usuario pueda definir nuevos tipos. Un conjunto de tipos fijo no es una característica obligatoria.
10. **[2023]** Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son:
   - **Respuesta correcta:** Lecturas hundidas.
   - **Clave:** Las anomalías de concurrencia son las lecturas sucias, las lecturas no repetibles y las lecturas fantasma. Las «lecturas hundidas» no existen.
11. **[2019]** ¿Cuál de las siguientes opciones NO se corresponde con una de las 12 Reglas de Codd?
   - **Respuesta correcta:** Dependencia de la distribución. Que la base de datos se almacene o gestione de forma distribuida en varios servidores afecta al uso de la misma y a la programación de las aplicaciones de usuario.
   - **Clave:** La regla de Codd es la independencia de la distribución: que la base de datos esté distribuida no debe afectar a los usuarios ni a las aplicaciones. La opción c) dice lo contrario.
12. **[2018]** ¿Cuál de las siguientes opciones NO es una Base de Datos NoSQL?
   - **Respuesta correcta:** Aurora.
   - **Clave:** Amazon Aurora es una base de datos relacional compatible con MySQL y PostgreSQL. Riak, DynamoDB y Redis son NoSQL.
13. **[2018]** De entre las siguientes, señale cuál NO es una regla de CODD del modelo relacional de Bases de Datos:
   - **Respuesta correcta:** Regla de la cardinalidad de las entidades.
   - **Clave:** Entre las 12 reglas de Codd están el acceso garantizado, el tratamiento sistemático de nulos y la independencia de la distribución; la «cardinalidad de las entidades» no es una de ellas.
14. **[2025]** En el contexto de las transacciones en bases de datos, la propiedad de aislamiento implica que:
   - **Respuesta correcta:** Las transacciones concurrentes no deben interferir entre sí de forma que se comprometa la consistencia de los datos.
   - **Clave:** El aislamiento (la I de ACID) impide que las transacciones concurrentes interfieran entre sí. La a) describe la atomicidad, la b) la durabilidad y la d) la consistencia.
15. **[2022]** Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son:
   - **Respuesta correcta:** Lecturas hundidas.
   - **Clave:** Las anomalías de concurrencia son las lecturas sucias, las lecturas no repetibles y las lecturas fantasma. Las «lecturas hundidas» no existen.

## Tema II.6: Inteligencia artificial e inteligencia de negocio (cuadros de mando, OLTP y OLAP)

Tema nuevo del programa de 2026 que mezcla dos mundos. Por un lado, la inteligencia artificial: conceptos y evolución, aprendizaje automático, redes neuronales, IA generativa y grandes modelos de lenguaje (LLM), evaluación de modelos, aplicaciones en la Administración, riesgos y uso responsable, y el marco normativo (Reglamento europeo de IA con el Ómnibus de 2026, AESIA, RGPD, ISO/IEC 42001). Por otro, la inteligencia de negocio: data warehouse (Inmon y Kimball), modelado dimensional, ETL, big data, OLTP frente a OLAP y cuadros de mando. El tribunal ya pregunta por Kimball (dimensión outrigger) y Machine Learning Services de SQL Server, y la IA aparece en los supuestos de 2025.

### Ideas clave para el examen
- Aprendizaje supervisado = datos etiquetados (clasificación si la salida es una categoría; regresión si es un número). No supervisado = sin etiquetas (clustering, reducción de dimensionalidad, reglas de asociación). Por refuerzo = un agente aprende con recompensas.
- Los LLM se basan en la arquitectura Transformer (mecanismo de atención, 2017) y predicen el siguiente token. RAG recupera documentos propios y los usa para responder: no reentrena el modelo. El ajuste fino (fine-tuning) sí modifica los pesos.
- Métricas: exactitud = (VP+VN)/total; precisión = VP/(VP+FP); exhaustividad o sensibilidad (recall) = VP/(VP+FN); F1 = media armónica de precisión y recall. Sobreajuste = aprende de memoria y generaliza mal.
- Reglamento de IA (UE) 2024/1689: en vigor desde el 1-8-2024; prohibiciones y alfabetización en IA desde el 2-2-2025; modelos de uso general desde el 2-8-2025. El Ómnibus (Reglamento (UE) 2026/1744, en vigor el 27-7-2026) aplaza el alto riesgo al 2-12-2027 (anexo III) y al 2-8-2028 (anexo I) y añade prohibiciones desde el 2-12-2026.
- Niveles de riesgo del RIA: inaceptable (prohibido), alto (requisitos estrictos), limitado (transparencia) y mínimo. Multas de hasta 35 millones de euros o el 7 % del volumen de negocio mundial por prácticas prohibidas.
- AESIA (A Coruña; Estatuto: RD 729/2023) es la agencia estatal creada para supervisar la IA (falta la norma que la designe autoridad de vigilancia del mercado, ver I.7). ISO/IEC 42001:2023 es la norma de sistema de gestión de la IA.
- Inmon: top-down, DW corporativo normalizado (3FN); DW = orientado a temas, integrado, no volátil y variante en el tiempo. Kimball: bottom-up, data marts dimensionales (estrella) unidos por dimensiones conformadas.
- Tabla de HECHOS (medidas) en el centro; DIMENSIONES alrededor. Estrella = dimensiones desnormalizadas; copo de nieve = normalizadas; outrigger = dimensión enlazada desde otra dimensión. SCD tipo 1 sobrescribe, tipo 2 añade fila con histórico, tipo 3 añade columna.
- OLTP = transaccional, normalizado, muchas escrituras cortas. OLAP = analítico, desnormalizado, consultas de agregación. MOLAP (cubo multidimensional), ROLAP (sobre relacional), HOLAP (híbrido). Operaciones: drill-down, roll-up, slice, dice y pivot.

### Normativa y referencias oficiales
- Reglamento (UE) 2024/1689 de Inteligencia Artificial (RIA) (https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=es)
- Reglamento (UE) 2026/1744, Ómnibus digital sobre IA (modifica el RIA) (https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=es)
- Real Decreto 729/2023, Estatuto de la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA) (https://www.boe.es/eli/es/rd/2023/08/22/729)
- Reglamento (UE) 2016/679 (RGPD), art. 22: decisiones individuales automatizadas (https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es)
- Directrices éticas para una IA fiable (Comisión Europea, 2019) (https://digital-strategy.ec.europa.eu/es/library/ethics-guidelines-trustworthy-ai)
- ISO/IEC 42001:2023, sistema de gestión de la IA (https://www.iso.org/standard/81230.html)
- NIST AI Risk Management Framework (AI RMF 1.0) (https://www.nist.gov/itl/ai-risk-management-framework)
- OWASP Top 10 para aplicaciones de LLM (https://genai.owasp.org/llm-top-10/)

### 1. Concepto, evolución y enfoques de la inteligencia artificial
La inteligencia artificial (IA) es la rama de la informática que desarrolla sistemas capaces de realizar tareas que asociamos con la inteligencia humana: percibir, razonar, aprender, comprender y generar lenguaje o tomar decisiones. El Reglamento europeo de IA define el sistema de IA como un sistema basado en máquinas que, con distintos niveles de autonomía y, a veces, capacidad de adaptación tras su despliegue, infiere de la información que recibe cómo generar resultados (predicciones, contenidos, recomendaciones o decisiones) que pueden influir en entornos físicos o virtuales.

Hitos que conviene conocer: Alan Turing propone en 1950 el test que lleva su nombre; el término «inteligencia artificial» nace en la propuesta (agosto de 1955) de la conferencia de Dartmouth (verano de 1956; McCarthy, Minsky, Rochester y Shannon); los sistemas expertos dominan los años 70 y 80; el aprendizaje profundo despega hacia 2012 gracias a los datos masivos y a las GPU; en 2017 se publica la arquitectura Transformer, base de los grandes modelos de lenguaje que popularizan la IA generativa desde 2022.

| Concepto | Qué es | Ejemplo |
| --- | --- | --- |
| IA débil o estrecha | Especializada en una tarea concreta: es toda la IA real actual | Clasificar correos, traducir, reconocer caras |
| IA general (AGI) o fuerte | Capacidad cognitiva general comparable a la humana; objetivo de investigación, no existe hoy | — |
| IA simbólica | Conocimiento explícito con reglas y lógica | Sistema experto: base de conocimiento + motor de inferencia (encadenamiento hacia delante, guiado por datos, o hacia atrás, guiado por objetivos) |
| IA conexionista o estadística | Aprende patrones a partir de datos | Redes neuronales, aprendizaje automático |
| IA generativa | Crea contenido nuevo (texto, imagen, audio, código) a partir de lo aprendido | Asistentes conversacionales, generadores de imágenes |

### 2. Aprendizaje automático (machine learning)
El aprendizaje automático permite que un sistema mejore su rendimiento en una tarea a partir de la experiencia (datos) sin programar explícitamente cada regla. Es el núcleo de la IA moderna.

| Tipo | Datos | Problemas típicos | Algoritmos |
| --- | --- | --- | --- |
| Supervisado | Etiquetados (cada ejemplo tiene la respuesta correcta) | Clasificación (spam / no spam) y regresión (predecir un importe) | Regresión lineal y logística, árboles de decisión, random forest, gradient boosting (XGBoost), SVM, k-NN, Naive Bayes, redes neuronales |
| No supervisado | Sin etiquetas | Agrupamiento (clustering), reducción de dimensionalidad, detección de anomalías, reglas de asociación (cesta de la compra) | k-means, DBSCAN, clustering jerárquico, PCA, Apriori |
| Por refuerzo | Interacción con un entorno: el agente recibe recompensas o penalizaciones | Juegos, robótica, control, optimización de decisiones secuenciales | Q-learning, gradiente de políticas |
| Semisupervisado y autosupervisado | Pocos datos etiquetados o etiquetas generadas a partir de los propios datos | Preentrenamiento de los grandes modelos de lenguaje (predecir la palabra siguiente) | Modelos fundacionales |

- Clasificación frente a regresión: si la salida es una categoría es clasificación (aunque la categoría sea un número de clase); si es un valor continuo es regresión. La regresión LOGÍSTICA, pese a su nombre, es un algoritmo de clasificación.
- Ingeniería de características: elegir y transformar las variables de entrada (normalización, codificación de categorías, tratamiento de valores ausentes) suele mejorar más un modelo que cambiar de algoritmo.
- Aprendizaje por transferencia (transfer learning): reutilizar un modelo preentrenado y adaptarlo a una tarea nueva con pocos datos.

### 3. Redes neuronales y aprendizaje profundo
Una red neuronal artificial está formada por neuronas organizadas en capas (entrada, ocultas y salida). Cada neurona calcula una suma ponderada de sus entradas y aplica una función de activación (sigmoide, tanh, ReLU). El entrenamiento ajusta los pesos minimizando una función de pérdida mediante descenso del gradiente y retropropagación (backpropagation). El aprendizaje profundo (deep learning) usa redes con muchas capas ocultas.

| Arquitectura | Idea clave | Uso típico |
| --- | --- | --- |
| Perceptrón (Rosenblatt, 1958) | Una sola neurona; solo separa clases linealmente separables (no resuelve XOR) | Origen histórico de las redes |
| Perceptrón multicapa (MLP) | Capas totalmente conectadas | Datos tabulares, clasificación general |
| Red convolucional (CNN) | Filtros que detectan patrones locales; capas de convolución y agrupamiento (pooling) | Visión artificial: imágenes, OCR, diagnóstico por imagen |
| Red recurrente (RNN, LSTM, GRU) | Memoria de pasos anteriores; LSTM reduce el desvanecimiento del gradiente | Secuencias: series temporales, voz (hoy desplazadas por Transformer en texto) |
| Transformer (2017) | Mecanismo de atención (self-attention) que relaciona todos los elementos de la secuencia en paralelo | Grandes modelos de lenguaje, traducción, también visión |
| GAN | Dos redes compiten: generador y discriminador | Generación de imágenes sintéticas |
| Modelos de difusión | Aprenden a eliminar ruido paso a paso | Generación de imágenes a partir de texto |
| Autoencoder | Comprime la entrada y la reconstruye | Reducción de dimensionalidad, detección de anomalías |

### 4. IA generativa y grandes modelos de lenguaje (LLM)
- Un LLM es un modelo Transformer preentrenado con enormes cantidades de texto para predecir el siguiente token (fragmento de palabra). Después se ajusta para seguir instrucciones y se alinea con preferencias humanas (por ejemplo, con aprendizaje por refuerzo a partir de retroalimentación humana, RLHF).
- Conceptos: prompt (instrucción de entrada), token, ventana de contexto (cuánto texto puede tener en cuenta a la vez), temperatura (más alta = respuestas más variadas; más baja = más deterministas), embeddings (vectores numéricos que representan el significado y permiten buscar por similitud en bases de datos vectoriales) y modelos multimodales (texto, imagen y audio).
- Formas de adaptar un modelo: ingeniería de prompts (instrucciones claras, ejemplos o few-shot, pedir razonamiento paso a paso), RAG (Retrieval-Augmented Generation: busca documentos relevantes en una base propia y los añade al prompt para responder con fuentes y reducir alucinaciones; NO reentrena el modelo) y ajuste fino (fine-tuning: reentrena parte de los pesos con datos propios).
- Agentes: sistemas basados en un LLM que planifican y usan herramientas (búsquedas, APIs, ejecución de código) para completar tareas de varios pasos.
- Alucinación: respuesta falsa pero verosímil. Se mitiga con RAG, citas a las fuentes, temperatura baja y revisión humana.
- Modelos abiertos frente a cerrados: los de pesos abiertos pueden ejecutarse en infraestructura propia (útil para datos sensibles); los cerrados se usan como servicio en la nube.
- MCP (Model Context Protocol): protocolo abierto para conectar modelos de lenguaje y agentes con herramientas y datos externos.

### 5. Ciclo de vida de un modelo y evaluación
Un proyecto de aprendizaje automático sigue un ciclo: definir el problema, obtener y preparar los datos, entrenar, evaluar, desplegar y monitorizar. MLOps aplica las prácticas DevOps a este ciclo (versionado de datos y modelos, despliegue automatizado y vigilancia de la degradación o «deriva» del modelo).

| Métrica | Fórmula o definición | Cuándo importa |
| --- | --- | --- |
| Exactitud (accuracy) | (VP + VN) / total | Clases equilibradas; engaña con clases desequilibradas |
| Precisión (precision) | VP / (VP + FP): de lo que marco como positivo, cuánto acierto | Cuando un falso positivo es caro (bloquear un correo legítimo) |
| Exhaustividad, sensibilidad (recall) | VP / (VP + FN): de los positivos reales, cuántos encuentro | Cuando un falso negativo es caro (no detectar un fraude o una enfermedad) |
| Especificidad | VN / (VN + FP) | Capacidad de reconocer los negativos |
| F1 | 2 · precisión · recall / (precisión + recall) | Equilibrio entre precisión y recall |
| AUC-ROC | Área bajo la curva ROC (tasa de verdaderos frente a falsos positivos) | Comparar clasificadores con independencia del umbral |
| MAE, RMSE | Error absoluto medio; raíz del error cuadrático medio | Problemas de regresión |

- Datos de entrenamiento, validación (ajustar hiperparámetros) y prueba (evaluación final, nunca vista en el entrenamiento). La validación cruzada (k-fold) divide los datos en k partes y rota la de prueba.
- Sobreajuste (overfitting): el modelo memoriza el entrenamiento y falla con datos nuevos (error bajo en entrenamiento y alto en prueba). Subajuste (underfitting): demasiado simple, falla en ambos. Remedios del sobreajuste: más datos, regularización, simplificar el modelo, parada temprana (early stopping) y dropout en redes.
- Sesgo y varianza: un modelo simple tiene mucho sesgo; uno muy complejo, mucha varianza.
- Matriz de confusión: tabla que cruza la clase real con la que predice el modelo. De ella salen VP (acierto en positivo), VN (acierto en negativo), FP (falsa alarma, error de tipo I) y FN (positivo que se escapa, error de tipo II), y todas las métricas de clasificación.

### 6. Tecnologías asociadas y áreas de aplicación
- Procesamiento del lenguaje natural (PLN): traducción automática, resumen, clasificación de textos, análisis de sentimiento, extracción de entidades, asistentes conversacionales.
- Visión artificial: reconocimiento y clasificación de imágenes, detección de objetos, OCR inteligente y lectura de documentos.
- Voz: reconocimiento (voz a texto) y síntesis (texto a voz).
- Otros: sistemas de recomendación, detección de anomalías y fraude, mantenimiento predictivo, robótica, optimización y planificación.
- En la Administración: asistentes de atención a la ciudadanía, clasificación y extracción de datos de documentos y expedientes, detección de fraude en subvenciones y prestaciones, traducción a lenguas cooficiales, apoyo a la redacción, análisis de grandes volúmenes de datos, ciberseguridad (detección de anomalías en registros) y ayuda a la programación.
- Herramientas: Python (scikit-learn, PyTorch, TensorFlow/Keras, pandas), notebooks Jupyter, R. Machine Learning Services de SQL Server (con los paquetes de Microsoft RevoScaleR para R, preguntado en 2023, y revoscalepy para Python, que transforman, resumen y modelan grandes volúmenes de datos) ejecuta scripts de Python y R dentro de la propia base de datos, sin sacar los datos (preguntado en 2023). Desde SQL Server 2022 el instalador ya no incluye los entornos de R y Python: se instalan aparte. Plataformas en la nube de los grandes proveedores para entrenar y desplegar modelos.

### 7. Uso responsable y riesgos de la IA
| Riesgo | Descripción | Medidas |
| --- | --- | --- |
| Sesgo y discriminación | El modelo reproduce sesgos de los datos de entrenamiento | Datos representativos, auditorías de equidad, supervisión humana |
| Opacidad («caja negra») | No se sabe por qué el modelo decide | IA explicable (XAI), documentación, transparencia algorítmica |
| Alucinaciones | Respuestas falsas pero verosímiles | RAG con fuentes, revisión humana, no usar para decisiones sin verificación |
| Privacidad | Uso indebido de datos personales o fuga de información introducida en el prompt | RGPD, minimización, no introducir datos personales o confidenciales en servicios no autorizados, modelos en infraestructura propia |
| Seguridad | Inyección de instrucciones (prompt injection), envenenamiento de datos, ejemplos adversarios, robo del modelo, salida insegura | OWASP Top 10 para LLM, validar entradas y salidas, mínimo privilegio para los agentes |
| Desinformación y deepfakes | Contenido sintético engañoso | Marcado y etiquetado del contenido generado (obligación del RIA) |
| Otros | Propiedad intelectual, dependencia tecnológica, impacto laboral y consumo energético | Evaluación de impacto, gobernanza, formación |

- Directrices de la Comisión Europea para una IA fiable (2019): debe ser lícita, ética y robusta, con siete requisitos: acción y supervisión humanas; solidez técnica y seguridad; gestión de la privacidad y de los datos; transparencia; diversidad, no discriminación y equidad; bienestar social y ambiental; y rendición de cuentas.
- RGPD, artículo 22: derecho a no ser objeto de una decisión basada únicamente en un tratamiento automatizado que produzca efectos jurídicos o afecte significativamente a la persona, salvo excepciones y con garantías (intervención humana, expresar su punto de vista e impugnar la decisión).
- Buenas prácticas en la Administración: supervisión humana de las decisiones, evaluación de impacto (también de protección de datos), registro de los sistemas usados, transparencia algorítmica, formación del personal (alfabetización en IA) y cumplimiento del ENS.

### 8. Marco normativo y de gobernanza de la IA (diciembre de 2026)
| Fecha | Hito del Reglamento de IA (UE) 2024/1689, con las modificaciones del Ómnibus |
| --- | --- |
| 1-8-2024 | Entrada en vigor del Reglamento de IA |
| 2-2-2025 | Prácticas prohibidas (riesgo inaceptable) y alfabetización en IA (art. 4). Desde el Ómnibus, proveedores y responsables del despliegue deben adoptar medidas para apoyarla, sin que se exija un nivel concreto |
| 2-8-2025 | Obligaciones de los modelos de IA de uso general (GPAI), gobernanza y sanciones |
| 27-7-2026 | Entrada en vigor del Reglamento (UE) 2026/1744 (Ómnibus digital sobre IA), publicado en el DOUE el 24-7-2026 |
| 2-8-2026 | Fecha general de aplicación, con las obligaciones de transparencia del art. 50. El alto riesgo queda aplazado |
| 2-12-2026 | Nuevas prohibiciones añadidas por el Ómnibus (contenido sexual íntimo no consentido generado con IA y material de abuso sexual de menores) y plazo para que los sistemas generativos ya comercializados marquen su contenido |
| 2-8-2027 | Cada Estado debe tener operativo al menos un espacio controlado de pruebas (sandbox, art. 57) |
| 2-12-2027 | Obligaciones de los sistemas de alto riesgo del anexo III (empleo, educación, biometría, servicios esenciales, migración, justicia…) |
| 2-8-2028 | Obligaciones de los sistemas de alto riesgo integrados en productos regulados (anexo I) |
| 2-8-2030 | Límite para adaptar los sistemas de alto riesgo que ya usaban las autoridades públicas (art. 111) |

- Enfoque basado en el riesgo: riesgo inaceptable (prácticas prohibidas del art. 5: manipulación subliminal, explotación de vulnerabilidades, puntuación social, predecir delitos solo por el perfil de una persona, crear bases de reconocimiento facial con imágenes captadas masivamente de Internet o de cámaras, inferir emociones en el trabajo o en la escuela, categorizar por biometría para deducir raza o ideología e identificación biométrica remota en tiempo real con fines policiales, salvo excepciones), alto riesgo (gestión de riesgos, calidad de los datos, documentación técnica, registro de actividad, transparencia, supervisión humana, precisión y ciberseguridad, evaluación de la conformidad y evaluación de impacto en los derechos fundamentales, que hacen los organismos públicos y las entidades privadas que prestan servicios públicos, art. 27), riesgo limitado (transparencia: informar de que se interactúa con una IA y marcar el contenido sintético) y riesgo mínimo (sin obligaciones específicas).
- Sanciones máximas: hasta 35 millones de euros o el 7 % del volumen de negocios mundial por prácticas prohibidas; hasta 15 millones o el 3 % por otros incumplimientos; hasta 7,5 millones o el 1 % por facilitar información incorrecta. Se aplica la cifra MAYOR; a las pymes, la MENOR (art. 99). A los proveedores de modelos de uso general los multa la Comisión: hasta 15 millones o el 3 % (art. 101).
- Agentes: proveedor (desarrolla el sistema y lo comercializa) y responsable del despliegue (lo usa bajo su autoridad, por ejemplo una Administración pública).
- España: AESIA (Agencia Española de Supervisión de la Inteligencia Artificial, con sede en A Coruña; Estatuto aprobado por el RD 729/2023) es la agencia estatal creada para supervisar la IA: inspecciona, instruye expedientes y asesora. España no ha aprobado todavía su propio régimen sancionador; la Estrategia de Inteligencia Artificial 2024 orienta las políticas públicas. El proyecto de ley orgánica de IA caducó con la disolución de las Cortes de octubre de 2026.
- Normas y marcos: ISO/IEC 42001:2023 (sistema de gestión de la IA, certificable), ISO/IEC 23894 (gestión del riesgo de la IA) y NIST AI RMF 1.0 (2023: funciones gobernar, mapear, medir y gestionar).
- El detalle jurídico de protección de datos se estudia en el tema I.7; comprueba siempre el calendario en el texto consolidado del Reglamento.

### 9. Inteligencia de negocio y almacén de datos (data warehouse)
La inteligencia de negocio (Business Intelligence, BI) es el conjunto de procesos, arquitecturas y herramientas que transforman los datos de la organización en información útil para tomar decisiones. Arquitectura típica: fuentes operacionales → proceso ETL o ELT → almacén de datos (data warehouse) y data marts → servidor OLAP → informes, cuadros de mando y análisis.

Bill Inmon define el data warehouse como una colección de datos orientada a temas, integrada, no volátil y variante en el tiempo, que sirve de apoyo a la toma de decisiones.

| Enfoque | Bill Inmon | Ralph Kimball |
| --- | --- | --- |
| Estrategia | Top-down: primero el DW corporativo | Bottom-up: data marts por procesos de negocio integrados mediante el «bus» de dimensiones conformadas |
| Modelo del DW | Normalizado (3FN), CIF (Corporate Information Factory) | Modelado dimensional (esquemas en estrella) |
| Definición de DW | Colección de datos orientada a temas, integrada, no volátil y variante en el tiempo | Copia de los datos transaccionales estructurada para consulta y análisis |

- Orientado a temas: se organiza por áreas de negocio (ciudadanos, expedientes), no por aplicaciones. Integrado: unifica formatos y códigos de varias fuentes. No volátil: los datos se cargan y consultan, no se modifican. Variante en el tiempo: guarda el histórico.
- Data mart: subconjunto del DW para un departamento o proceso. Dependiente (se alimenta del DW, enfoque Inmon) o independiente.
- ODS (Operational Data Store): almacén intermedio con datos operativos integrados y casi en tiempo real.
- Metadatos: describen el origen, la transformación y el significado de cada dato (linaje).

### 10. Modelado dimensional (Kimball)
| Elemento | Qué es | Ejemplo |
| --- | --- | --- |
| Tabla de hechos | Centro del esquema: medidas numéricas de un proceso y claves ajenas a las dimensiones; define un grano (nivel de detalle) | Ventas: importe, unidades |
| Dimensión | Contexto descriptivo para filtrar y agrupar | Tiempo, producto, territorio, cliente |
| Esquema en estrella | Dimensiones desnormalizadas unidas directamente a los hechos | Consulta sencilla y rápida |
| Copo de nieve | Dimensiones normalizadas en varias tablas | Menos redundancia, más JOIN |
| Constelación o galaxia | Varias tablas de hechos que comparten dimensiones | Ventas y devoluciones con fecha y producto comunes |
| Dimensión conformada | Compartida con el mismo significado por varios data marts (bus de Kimball) | Fecha, cliente |
| Dimensión degenerada | Atributo de dimensión sin tabla propia, guardado en los hechos | Número de factura |
| Dimensión basura (junk) | Agrupa indicadores y banderas sueltas de baja cardinalidad | Tipo de pago, urgente sí/no |
| Dimensión de rol (role-playing) | Una misma dimensión usada con papeles distintos | Fecha de pedido y fecha de envío |
| Dimensión outrigger | Dimensión secundaria referenciada desde OTRA dimensión, no desde la tabla de hechos (preguntado en 2025). Kimball aconseja usarla con moderación | Cliente → fecha de alta del cliente |

- Tipos de medidas: aditivas (se suman por todas las dimensiones: importe), semiaditivas (no se suman en el tiempo: saldos, existencias) y no aditivas (porcentajes, ratios).
- Tipos de tablas de hechos: transaccionales (un evento por fila), de instantánea periódica (situación al cierre de cada periodo) e instantánea acumulativa (seguimiento de un proceso con varias fechas, como un expediente) y sin hechos (factless: registra que algo ocurrió, como una asistencia).
- Dimensiones lentamente cambiantes (SCD): tipo 0 (no cambia), tipo 1 (sobrescribe: pierde el histórico), tipo 2 (añade una fila nueva con fechas de vigencia y clave subrogada: conserva el histórico), tipo 3 (añade una columna con el valor anterior). El tipo 4 separa en una minidimensión los atributos que cambian muy a menudo; el 5 añade a la dimensión una referencia (outrigger) a la fila actual de esa minidimensión; el 6 combina 1, 2 y 3 (1 + 2 + 3 = 6), y el 7 guarda en los hechos dos claves, para ver el valor histórico y el actual. Las claves subrogadas son identificadores propios del DW, independientes de las claves de origen.

### 11. ETL, big data y nuevas arquitecturas de datos
- ETL: extracción de las fuentes, transformación (limpieza, homogeneización, cálculo, deduplicación) en un área intermedia (staging) y carga en el DW. ELT: se carga primero en bruto y se transforma dentro del destino (habitual en la nube). Carga completa frente a incremental; captura de cambios (CDC).
- Calidad de datos: exactitud, completitud, coherencia, actualidad y unicidad. Gobierno del dato: responsables, catálogo, linaje y políticas.
- Big data, las «V»: volumen, velocidad, variedad (las tres originales, de Doug Laney, 2001), veracidad y valor. Procesamiento por lotes (batch) frente a flujo en tiempo real (streaming).
- Ecosistema: Hadoop (HDFS como sistema de ficheros distribuido y MapReduce como modelo de procesamiento; YARN gestiona los recursos), Apache Spark (procesamiento en memoria, más rápido que MapReduce), Kafka (flujos de eventos), Hive (SQL sobre Hadoop) y bases NoSQL (tema II.5).
- Data lake: almacena datos en bruto de cualquier formato con esquema en lectura (schema-on-read), frente al esquema en escritura (schema-on-write) del DW. Lakehouse: combina el data lake con las capacidades transaccionales y de rendimiento del DW. Data mesh: enfoque organizativo que reparte la propiedad de los datos por dominios.
- Minería de datos: descubrir patrones en grandes volúmenes (clasificación, agrupamiento, asociación, detección de anomalías). Metodología CRISP-DM, seis fases: comprensión del negocio, comprensión de los datos, preparación de los datos, modelado, evaluación y despliegue. El orden no es rígido: se puede volver atrás. La elección de la técnica y el diseño de las pruebas pertenecen al MODELADO, no a la evaluación.
- Gobierno del dato: quién decide y con qué reglas se usan los datos. Especificaciones UNE promovidas por la Oficina del Dato (2023): 0077, gobierno; 0078, gestión; 0079, gestión de la calidad; 0080, guía para evaluar la madurez de los tres anteriores; 0081, evaluación de la calidad de un conjunto de datos.
- Datos maestros: los que comparten muchos sistemas (personas, órganos, municipios); se mantiene una única versión buena. Metadatos: datos sobre los datos (origen, formato, responsable). Linaje: el recorrido de un dato desde su origen hasta el informe.

### 12. OLTP, OLAP y operaciones sobre cubos
| Característica | OLTP (transaccional) | OLAP (analítico) |
| --- | --- | --- |
| Finalidad | Operativa diaria (altas, pagos, registros) | Análisis histórico y toma de decisiones |
| Operaciones | Muchas transacciones cortas de lectura y escritura | Pocas consultas complejas de agregación, casi solo lectura |
| Datos | Actuales y detallados | Históricos, integrados y agregados |
| Modelo | Relacional normalizado (3FN), ACID | Multidimensional desnormalizado (cubos, estrella) |
| Usuarios | Muchos usuarios operativos | Analistas y directivos |

- Cubo OLAP: estructura multidimensional con medidas en las celdas y dimensiones como ejes, organizadas en jerarquías (año → trimestre → mes → día).
- Operaciones: drill-down (bajar de nivel de detalle, de año a mes), roll-up o drill-up (subir agregando), slice (fijar UN valor de una dimensión: corte), dice (seleccionar un subcubo con condiciones sobre VARIAS dimensiones), pivot (rotar ejes) y drill-across (combinar hechos de varios cubos con dimensiones conformadas).
- Implementaciones: MOLAP (cubo multidimensional precalculado: consultas muy rápidas, más almacenamiento), ROLAP (sobre tablas relacionales con SQL: escala mejor, más lento) y HOLAP (híbrido: agregados en MOLAP y detalle en ROLAP). DOLAP: OLAP de escritorio.

### 13. Cuadros de mando, indicadores y herramientas
- Cuadro de mando (dashboard): presentación visual y resumida de los indicadores clave para seguir el cumplimiento de objetivos. Operativo (día a día), táctico (departamental) o estratégico (dirección).
- Cuadro de mando integral (Balanced Scorecard, Kaplan y Norton, 1992): traduce la estrategia en objetivos e indicadores desde cuatro perspectivas: financiera, clientes, procesos internos, y aprendizaje y crecimiento (el artículo de 1992 llamaba a esta última «innovación y aprendizaje»). En el sector público la perspectiva de clientes suele ser la de la ciudadanía.
- KPI (indicador clave de rendimiento): debe ser específico, medible, alcanzable, relevante y acotado en el tiempo (SMART), con valor objetivo, umbrales (semáforo) y responsable. Indicadores de resultado (lagging) frente a indicadores de impulso o tendencia (leading).
- Herramientas de BI: Microsoft Power BI, Tableau, Qlik, Data Studio (de Google; se llamó Looker Studio hasta abril de 2026), Oracle Analytics, SAP BusinessObjects; y de código abierto, Apache Superset y Metabase. Informes estáticos, análisis ad hoc y autoservicio (self-service BI).
- Visualización: elegir el gráfico según el mensaje (barras para comparar, líneas para tendencias, mapas para territorio), evitar adornos que distorsionen y garantizar la accesibilidad de los informes.

### 14. Ejercicios resueltos de métricas, agrupamiento y modelado
Un modelo revisa 1.000 solicitudes para detectar fraude. Hay 50 fraudes reales: detecta 40 y se le escapan 10. Además, marca por error 20 solicitudes legítimas. Es decir: VP = 40, FN = 10, FP = 20 y VN = 930.

| Métrica | Cálculo | Resultado |
| --- | --- | --- |
| Exactitud | (40 + 930) / 1.000 | 97 % |
| Precisión | 40 / (40 + 20) | 66,7 % |
| Exhaustividad (recall) | 40 / (40 + 10) | 80 % |
| Especificidad | 930 / (930 + 20) | 97,9 % |
| F1 | 2 · 0,667 · 0,8 / (0,667 + 0,8) | 72,7 % |

- Por qué engaña la exactitud: un modelo que dijera siempre «no hay fraude» acertaría 950 de 1.000 (95 %) y no detectaría ninguno; su exhaustividad sería 0.
- Umbral de decisión: si se baja, el modelo marca más casos; sube la exhaustividad y suele bajar la precisión. Si se sube, al revés.
- k-means con k = 2, datos 2, 4, 10 y 12, y centroides iniciales 2 y 4. Paso 1: grupos {2} y {4, 10, 12}; centroides 2 y 8,67. Paso 2: el 4 queda más cerca del 2, así que los grupos son {2, 4} y {10, 12}; centroides 3 y 11. Paso 3: nada cambia y termina.
- k-NN no es k-means: k-NN es SUPERVISADO y clasifica por mayoría entre los k vecinos más próximos; k-means es NO supervisado y k es el número de grupos.
- SCD tipo 2. Un funcionario pasa de Madrid a Ávila el 1-3-2027. La fila antigua se cierra (clave 101, Madrid, fin 28-2-2027, vigente = no) y se crea otra (clave 245, Ávila, inicio 1-3-2027, vigente = sí). Los hechos anteriores siguen apuntando a la 101.
- Grano: «una fila por línea de factura» permite sumar por producto; «una fila por factura» ya no. El grano se decide antes que las dimensiones y los hechos.
- OLAP sobre ventas por año, provincia y producto. Fijar año = 2026 es slice; año 2025-2026 y provincia Madrid o Ávila es dice; pasar de año a trimestre es drill-down; de provincia a comunidad autónoma, roll-up; intercambiar filas y columnas, pivot.
- En SQL, GROUP BY ROLLUP (anio, mes) añade los subtotales por año y el total general; GROUP BY CUBE (anio, provincia) calcula además los subtotales de todas las combinaciones.
- Caso de la Administración: un sistema puntúa solicitudes de empleo público. Entra en el empleo del anexo III, así que es de ALTO riesgo. Un asistente que solo informa de horarios es de riesgo limitado: debe avisar de que es una IA.
- Regresión: valores reales 10, 20 y 30, y predichos 12, 20 y 24. Errores: 2, 0 y 6. MAE = 8 / 3 = 2,67. RMSE = raíz de (4 + 0 + 36) / 3 = 3,65. El RMSE castiga más los errores grandes: por eso es siempre mayor o igual que el MAE.

### 15. Cómo lo pregunta el tribunal
- Primera parte: preguntas cortas de definición: tipos de aprendizaje, métricas (precisión frente a recall), qué es RAG o un LLM, niveles de riesgo y fechas del Reglamento de IA, Kimball frente a Inmon, tipos de dimensiones (outrigger, conformada, degenerada), OLTP frente a OLAP y operaciones OLAP. Ya han caído la dimensión outrigger (2025) y Machine Learning Services de SQL Server (2023).
- Supuestos: en los de 2025 aparece la IA aplicada a un sistema de la Administración (uso de modelos, protección de datos y supervisión humana). Razona siempre con el Reglamento de IA y el RGPD y desconfía de las opciones que permitan decisiones totalmente automatizadas sin garantías.
- Trampas típicas: confundir clasificación y regresión, precisión y exactitud, slice y dice, estrella y copo de nieve, o pensar que RAG reentrena el modelo. En las fechas del RIA, recuerda que el Ómnibus de 2026 aplazó el alto riesgo.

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
- La regresión LOGÍSTICA es un algoritmo de CLASIFICACIÓN, no de regresión.
- El perceptrón simple no puede resolver XOR porque no es linealmente separable.
- El ajuste fino (fine-tuning) modifica los pesos del modelo; RAG y la ingeniería de prompts no.
- Sobreajuste = error bajo en entrenamiento y alto en prueba; se combate con más datos, regularización o simplificando el modelo, no añadiendo complejidad.
- El alto riesgo del anexo III del Reglamento de IA se aplica desde el 2-12-2027 (no el 2-8-2026 del texto original): lo aplazó el Ómnibus (Reglamento (UE) 2026/1744).
- AESIA tiene su sede en A Coruña; su Estatuto es el RD 729/2023.
- El DW de Inmon es no volátil: los datos no se modifican, se añaden.
- SCD tipo 2 conserva el histórico añadiendo filas; el tipo 1 lo pierde al sobrescribir.
- Los saldos y las existencias son medidas SEMIADITIVAS: no se suman a lo largo del tiempo.
- Las 3 V originales del big data son volumen, velocidad y variedad; veracidad y valor se añadieron después.
- Las cuatro perspectivas del Balanced Scorecard son financiera, clientes, procesos internos y aprendizaje y crecimiento.
- k-NN es supervisado (clasificación); k-means es no supervisado (agrupamiento).
- Con clases muy desequilibradas, una exactitud alta puede esconder un modelo inútil.
- Bajar el umbral de decisión sube la exhaustividad y suele bajar la precisión.
- Las multas del Reglamento de IA toman la cifra MAYOR (importe fijo o porcentaje); para las pymes, la MENOR.
- En CRISP-DM, elegir la técnica y diseñar las pruebas es MODELADO; EVALUACIÓN comprueba si el resultado cumple los objetivos del negocio.

### Flashcards de memorización rápida
- **P:** Tipos de aprendizaje automático **R:** Supervisado (datos etiquetados: clasificación y regresión), no supervisado (sin etiquetas: clustering), por refuerzo (recompensas) y semi/autosupervisado.
- **P:** Precisión frente a exhaustividad (recall) **R:** Precisión = VP/(VP+FP); recall = VP/(VP+FN).
- **P:** F1 **R:** Media armónica de precisión y recall: 2·P·R/(P+R).
- **P:** Qué es RAG **R:** Generación aumentada por recuperación: busca documentos propios y los incluye en el prompt; no reentrena el modelo.
- **P:** Arquitectura de los LLM **R:** Transformer (2017), basada en el mecanismo de atención; predicen el siguiente token.
- **P:** Sobreajuste **R:** El modelo memoriza el entrenamiento y generaliza mal: error bajo en entrenamiento y alto en prueba.
- **P:** Niveles de riesgo del Reglamento de IA **R:** Inaceptable (prohibido), alto, limitado (transparencia) y mínimo.
- **P:** Calendario del alto riesgo tras el Ómnibus **R:** Anexo III: 2-12-2027. Anexo I (productos regulados): 2-8-2028.
- **P:** Autoridad española de supervisión de la IA **R:** AESIA, con sede en A Coruña (Estatuto: RD 729/2023).
- **P:** Definición de DW según Inmon **R:** Orientado a temas, integrado, no volátil y variante en el tiempo.
- **P:** Dimensión outrigger **R:** Dimensión secundaria referenciada desde otra dimensión, no desde la tabla de hechos.
- **P:** SCD tipos 1, 2 y 3 **R:** 1 sobrescribe; 2 añade fila con vigencia (histórico); 3 añade columna con el valor anterior.
- **P:** MOLAP, ROLAP y HOLAP **R:** Cubo multidimensional; sobre relacional; híbrido.
- **P:** Slice frente a dice **R:** Slice fija un valor de una dimensión; dice selecciona un subcubo con condiciones en varias dimensiones.
- **P:** Fases de CRISP-DM **R:** Comprensión del negocio, comprensión de los datos, preparación, modelado, evaluación y despliegue.
- **P:** VP = 40, FP = 20, FN = 10: precisión y exhaustividad **R:** 40/60 = 66,7 % y 40/50 = 80 %.
- **P:** k-NN frente a k-means **R:** k-NN: supervisado, vecinos más próximos. k-means: no supervisado, k grupos.
- **P:** MAE frente a RMSE **R:** MAE: media de los errores absolutos. RMSE: raíz de la media de los cuadrados; penaliza más los errores grandes.
- **P:** SCD tipos 4 a 7 **R:** 4 minidimensión; 5 minidimensión más outrigger de tipo 1; 6 = 1 + 2 + 3; 7, dos claves en los hechos.
- **P:** En una matriz de confusión, ¿qué es un falso negativo? **R:** Un caso positivo que el modelo marca como negativo: por ejemplo, un fraude que no detecta. Baja la exhaustividad (recall).
- **P:** ¿Qué cubren las especificaciones UNE 0077, 0078 y 0079? **R:** Gobierno del dato, gestión del dato y gestión de la calidad del dato.

### Preguntas oficiales reales INAP 2019-2025 (3 preguntas)
1. **[2025]** En el modelo de datos dimensional de Kimball, una dimensión outrigger es:
   - **Respuesta correcta:** Una tabla de dimensión enlazada en otra tabla de dimensión.
   - **Clave:** En el modelado de Kimball, un outrigger es una dimensión secundaria referenciada desde otra dimensión, no directamente desde la tabla de hechos.
2. **[2023]** Señale qué es el Machine Learning Services para SQL Server:
   - **Respuesta correcta:** Es una característica de SQL Server que proporciona la capacidad de ejecutar scripts de Python y R con datos relacionales.
   - **Clave:** Machine Learning Services permite ejecutar scripts de Python y R dentro de SQL Server, sobre los datos relacionales. La opción a) describe la replicación y la c), Data Quality Services.
3. **[2023]** Señale qué paquete R en SQL Server Machine Learning Services permite realizar transformaciones y manipulaciones de datos, resúmenes estadísticos, visualizaciones y muchas formas de modelado:
   - **Respuesta correcta:** Revoscaler
   - **Clave:** RevoScaleR es el paquete de R para transformar datos, hacer estadística, visualizar y modelar a escala en SQL Server ML Services. revoscalepy es su equivalente en Python y MicrosoftML aporta algoritmos de machine learning.
