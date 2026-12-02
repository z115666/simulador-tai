window.TAI_TEMARIO = window.TAI_TEMARIO || {};
window.TAI_TEMARIO.IV = [
  {
    b: 'IV', t: 1,
    tit: 'Administración del sistema operativo y software de base',
    peso_inap: 'Alto (clave para el Supuesto Práctico de Sistemas)',
    normas: [{ nombre: 'Administración Windows Server (AD DS) y Linux (systemd)', url: 'https://learn.microsoft.com/es-es/windows-server/' }],
    resumen: 'Gestión de usuarios, directorios, servicios, arranque y automatización en entornos Windows Server y Linux.',
    secciones: [
      {
        h: '1. Ficheros y comandos críticos en Linux',
        p: 'Referencia directa de administración Linux muy recurrente en test y supuestos.',
        tabla: {
          cols: ['Fichero / Comando', 'Función exacta'],
          rows: [
            ['/etc/passwd', 'Información de cuentas de usuario (legible por todos; ya no guarda hashes)'],
            ['/etc/shadow', 'Hashes cifrados de contraseñas y políticas de expiración (solo legible por root)'],
            ['/etc/fstab', 'Sistemas de ficheros y particiones que se montan automáticamente al arrancar'],
            ['/etc/hosts y /etc/resolv.conf', 'Resolución estática local (/etc/hosts) y servidores DNS (/etc/resolv.conf)'],
            ['systemctl / journalctl', 'Gestión de servicios en systemd (start, stop, enable, status, restart) y consulta de logs'],
            ['crontab / cron', 'Programación periódica de tareas (minuto hora día_mes mes día_semana comando)']
          ]
        }
      },
      {
        h: '2. Administración Windows Server y Active Directory',
        p: 'Active Directory Domain Services (AD DS) centraliza identidad y configuración mediante LDAP (389/636) y Kerberos (88).',
        lista: [
          'Jerarquía AD: Bosque (Forest) → Árbol (Tree) → Dominio → Unidades Organizativas (OU).',
          'GPO (Group Policy Objects): aplican configuración y endurecimiento centralizado; orden de aplicación LSDOU (Local → Site → Domain → OU).',
          'WSUS (Windows Server Update Services): distribución centralizada y controlada de parches Windows en la LAN.',
          'PowerShell: administración por cmdlets orientados a objetos (Verbo-Sustantivo, ej. Get-ADUser, Restart-Service).'
        ]
      },
      {
        h: '3. Tabla maestra de puertos TCP/UDP imprescindibles (Bloque IV)',
        p: 'Memoriza esta tabla: resuelve preguntas tanto del test como del supuesto práctico.',
        tabla: {
          cols: ['Puerto', 'Protocolo', 'Servicio / Notas'],
          rows: [
            ['20 / 21', 'TCP', 'FTP (20 datos, 21 control; sin cifrar)'],
            ['22', 'TCP', 'SSH / SFTP / SCP (administración remota segura)'],
            ['23', 'TCP', 'Telnet (texto plano, prohibido en ENS)'],
            ['25 / 587', 'TCP', 'SMTP (25 servidor-servidor, 587 envío autenticado)'],
            ['53', 'UDP / TCP', 'DNS (UDP consultas estándar; TCP transferencias de zona y DNSSEC grandes)'],
            ['67 / 68', 'UDP', 'DHCP (67 servidor, 68 cliente)'],
            ['80 / 443', 'TCP (y UDP 443 QUIC)', 'HTTP (80) / HTTPS (443)'],
            ['88', 'TCP / UDP', 'Kerberos (autenticación Active Directory)'],
            ['123', 'UDP', 'NTP (sincronización horaria)'],
            ['161 / 162', 'UDP', 'SNMP (161 consultas, 162 traps)'],
            ['389 / 636', 'TCP', 'LDAP (389) / LDAPS sobre TLS (636)'],
            ['445', 'TCP', 'SMB/CIFS (recursos compartidos Windows)'],
            ['514', 'UDP', 'Syslog (envío centralizado de logs)'],
            ['3389', 'TCP', 'RDP (Escritorio remoto Windows; nunca exponer directo a Internet)']
          ]
        }
      }
    ],
    trampas: [
      'Las contraseñas cifradas en Linux están en /etc/shadow, NO en /etc/passwd.',
      'El fichero de montaje automático al arranque es /etc/fstab (no /etc/mtab).'
    ]
  },
  {
    b: 'IV', t: 2,
    tit: 'Administración de BBDD, almacenamiento, backup y virtualización',
    peso_inap: 'Muy alto (13 preguntas + fija en todos los supuestos de Sistemas)',
    normas: [{ nombre: 'Almacenamiento RAID, SAN/NAS, Backup y Virtualización', url: 'https://es.wikipedia.org/wiki/RAID' }],
    resumen: 'Niveles RAID, almacenamiento NAS vs. SAN, estrategias de backup (completa, incremental, diferencial, regla 3-2-1, RPO/RTO) e hipervisores.',
    secciones: [
      {
        h: '1. Niveles RAID y Almacenamiento (NAS vs. SAN)',
        p: 'Domina el mínimo de discos, la tolerancia a fallos y la capacidad útil de cada RAID.',
        tabla: {
          cols: ['Nivel RAID', 'Mín. discos', 'Tolerancia a fallos', 'Capacidad útil y técnica'],
          rows: [
            ['RAID 0', '2', '0 discos (ninguna)', 'N × disco · Striping puro (máximo rendimiento, sin redundancia)'],
            ['RAID 1', '2', '1 disco (espejo)', '50 % · Mirroring (duplicación exacta)'],
            ['RAID 5', '3', '1 disco', '(N − 1) × disco · Paridad distribuida'],
            ['RAID 6', '4', '2 discos', '(N − 2) × disco · Doble paridad distribuida'],
            ['RAID 10 (1+0)', '4', '1 por cada espejo', '50 % · Espejos en striping (alto rendimiento + alta disponibilidad)']
          ]
        }
      },
      {
        h: '2. Copias de seguridad (Backup) y Virtualización',
        p: 'NAS sirve almacenamiento a nivel de FICHERO (SMB/CIFS para Windows, NFS para Linux). SAN sirve almacenamiento a nivel de BLOQUE por red dedicada (Fibre Channel, iSCSI).',
        lista: [
          'Copia completa (Full): guarda todos los datos y limpia el bit de archivo.',
          'Copia incremental: guarda solo los cambios desde la ÚLTIMA copia de CUALQUIER tipo (rápida en backup, lenta al restaurar: requiere la completa + todas las incrementales en orden).',
          'Copia diferencial: guarda los cambios desde la ÚLTIMA copia COMPLETA (para restaurar solo hacen falta 2 juegos: la última completa + la última diferencial).',
          'Regla 3-2-1: 3 copias de los datos, en 2 soportes distintos, al menos 1 fuera de las instalaciones (y 1 inmutable/offline contra ransomware). RPO = pérdida máxima de datos asumible; RTO = tiempo máximo de recuperación.',
          'Hipervisor Tipo 1 (bare-metal, directo sobre hardware: VMware ESXi, Microsoft Hyper-V, Linux KVM) vs. Tipo 2 (sobre SO anfitrión: VirtualBox, VMware Workstation).'
        ]
      }
    ],
    trampas: [
      'SAN = nivel de BLOQUE (FC, iSCSI); NAS = nivel de FICHERO (SMB, NFS).',
      'Para restaurar un jueves con completa el domingo y diferenciales diarias, solo necesitas domingo + jueves (NO lunes/martes/miércoles).'
    ]
  },
  {
    b: 'IV', t: 3,
    tit: 'Correo, contenedores, microservicios y cloud',
    peso_inap: 'Alto (12 preguntas en 2019–2025: SMTP/IMAP, SPF/DKIM/DMARC, Docker/K8s, IaaS/PaaS/SaaS)',
    normas: [{ nombre: 'NIST SP 800-145 (Cloud Computing) y RFCs de correo', url: 'https://csrc.nist.gov/' }],
    resumen: 'Infraestructura de correo electrónico y autenticación anti-spoofing, contenerización (Docker), orquestación (Kubernetes) y modelos cloud.',
    secciones: [
      {
        h: '1. Correo electrónico y autenticación',
        p: 'Protocolos, puertos y mecanismos DNS para evitar suplantación de dominio.',
        tabla: {
          cols: ['Protocolo / Registro', 'Puerto(s)', 'Función'],
          rows: [
            ['SMTP', '25 (MTA↔MTA) · 587 (Submission TLS) · 465', 'Envío y transferencia de correo'],
            ['IMAP / IMAPS', '143 / 993', 'Acceso sincronizado al buzón en servidor (multi-dispositivo)'],
            ['POP3 / POP3S', '110 / 995', 'Descarga de mensajes al cliente'],
            ['DNS MX', 'UDP/TCP 53', 'Indica los servidores de correo entrante del dominio y su prioridad'],
            ['SPF / DKIM / DMARC', 'Registros DNS TXT', 'SPF: IPs autorizadas a enviar · DKIM: firma criptográfica del mensaje · DMARC: política de validación (none, quarantine, reject) + informes']
          ]
        }
      },
      {
        h: '2. Contenedores, Kubernetes y Cloud Computing',
        p: 'Un contenedor aísla procesos en espacio de usuario usando namespaces y cgroups, COMPARTIENDO el kernel del anfitrión (a diferencia de una VM, que incluye SO completo).',
        lista: [
          'Docker: Dockerfile (receta) → Imagen (inmutable) → Contenedor (instancia en ejecución). Volúmenes para persistencia.',
          'Kubernetes (K8s): orquestador de contenedores (despliegue, autoescalado, autorrecuperación). Unidad mínima desplegable: Pod (uno o más contenedores que comparten red/IP).',
          'Modelos de servicio Cloud (NIST): IaaS (infraestructura: VMs, red, almacenamiento), PaaS (plataforma de ejecución y BBDD gestionadas, el cliente sube su código) y SaaS (aplicación lista para usar, ej. Microsoft 365).',
          'Modelos de despliegue: Nube Pública, Privada, Híbrida y Comunitaria.'
        ]
      }
    ],
    trampas: [
      'Un contenedor NO incluye su propio kernel ni SO completo: comparte el kernel del host.',
      'El registro DNS de correo es MX (no A ni CNAME); SPF, DKIM y DMARC se publican como registros TXT.'
    ]
  },
  {
    b: 'IV', t: 4,
    tit: 'Administración de redes de área local',
    peso_inap: 'Alto (VLAN 802.1Q, DHCP, DNS, SNMP, NTP, 802.1X)',
    normas: [{ nombre: 'IEEE 802.1Q, IEEE 802.1X y RFCs DHCP/DNS/SNMP', url: 'https://www.ietf.org/' }],
    resumen: 'Servicios esenciales de red en entornos corporativos y Administración Pública: segmentación VLAN, asignación IP, resolución de nombres, monitorización y NAC.',
    secciones: [
      {
        h: '1. Servicios y protocolos de gestión LAN',
        p: 'Todos estos servicios aparecen de forma recurrente en el supuesto práctico de Sistemas.',
        tabla: {
          cols: ['Servicio / Estándar', 'Puerto / Norma', 'Qué hace'],
          rows: [
            ['DHCP', 'UDP 67 (srv) / 68 (cli)', 'Asigna IP, máscara, gateway y DNS automáticamente (proceso DORA: Discover, Offer, Request, Ack)'],
            ['DNS', 'UDP/TCP 53', 'Traduce nombres↔IP. Registros: A (IPv4), AAAA (IPv6), CNAME (alias), MX (correo), PTR (inverso), TXT, NS, SOA'],
            ['VLAN', 'IEEE 802.1Q', 'Segmenta lógicamente una red física separando dominios de difusión (etiqueta de 4 bytes). Enrutamiento entre VLAN requiere router o switch L3'],
            ['SNMP', 'UDP 161 / 162 (traps)', 'Monitorización y gestión de dispositivos de red (MIB/OID). Usar SNMPv3 (autenticación y cifrado)'],
            ['NTP', 'UDP 123', 'Sincronización horaria de equipos y logs (imprescindible para trazabilidad en el ENS)'],
            ['802.1X + RADIUS', 'IEEE 802.1X', 'Control de acceso a la red basado en puerto (NAC): suplicante → autenticador (switch/AP) → servidor RADIUS']
          ]
        }
      }
    ],
    trampas: [
      'Dos VLAN distintas NO pueden comunicarse solo con un switch de capa 2: necesitan un router o switch de capa 3.',
      '802.1X es control de acceso por puerto; 802.1Q es etiquetado VLAN; 802.1D es Spanning Tree.'
    ]
  },
  {
    b: 'IV', t: 5,
    tit: 'Seguridad de los SI: física, lógica, criptografía y firma digital',
    peso_inap: 'Alto (criptografía simétrica/asimétrica, hash, PKI, seguridad CPD)',
    normas: [{ nombre: 'ISO/IEC 27001 y Guías CCN-STIC', url: 'https://www.ccn-cert.cni.es/' }],
    resumen: 'Criptografía moderna, infraestructura de clave pública (PKI), firma digital, seguridad física en CPDs y principios de seguridad lógica.',
    secciones: [
      {
        h: '1. Criptografía y PKI',
        p: 'Distinguir qué clave se usa al cifrar vs. al firmar digitalmente es pregunta fija en el TAI.',
        tabla: {
          cols: ['Tipo', 'Algoritmos vigentes / obsoletos', 'Cómo funciona'],
          rows: [
            ['Cifrado simétrico', 'Vigentes: AES (128/256), ChaCha20 · Obsoletos: DES, 3DES, RC4', 'Misma clave secreta para cifrar y descifrar. Muy rápido para grandes volúmenes'],
            ['Cifrado asimétrico', 'Vigentes: RSA (≥2048 bits), ECC (curva elíptica), Diffie-Hellman', 'Par de claves pública/privada. Para confidencialidad: cifro con pública del receptor, descifra con su privada'],
            ['Funciones Hash', 'Vigentes: SHA-256, SHA-3 · Rotos: MD5, SHA-1', 'Resumen unidireccional de longitud fija (integridad)'],
            ['Firma digital', 'RSA-PSS, ECDSA, EdDSA + SHA-256', 'El emisor firma el HASH con su CLAVE PRIVADA; cualquiera verifica con su CLAVE PÚBLICA (garantiza autenticidad, integridad y no repudio)']
          ]
        }
      },
      {
        h: '2. Seguridad física y principios de seguridad lógica',
        p: 'Un CPD protege la disponibilidad frente a fallos eléctricos (SAI/UPS + grupo electrógeno), incendios (extinción por gases limpios, no agua), temperatura/humedad y accesos físicos.',
        lista: [
          'PKI: Autoridad de Certificación (CA) emite certificados X.509; revocación comprobable mediante CRL (lista) u OCSP (consulta en tiempo real).',
          'Principios: mínimo privilegio (least privilege), defensa en profundidad, segregación de funciones, Zero Trust y registro centralizado (SIEM).',
          'Respuesta a incidentes en España: CCN-CERT (sector público y ENS) e INCIBE-CERT (ciudadanos y empresas privadas).'
        ]
      }
    ],
    trampas: [
      'En una firma digital se usa la clave PRIVADA del emisor para firmar y la PÚBLICA del emisor para verificar.',
      'MD5 y SHA-1 están criptográficamente rotos; para seguridad actual usa SHA-256 o SHA-3.'
    ]
  },
  {
    b: 'IV', t: 6,
    tit: 'Medios de transmisión y redes, incluidas las inalámbricas',
    peso_inap: 'Medio-Alto (par trenzado, fibra monomodo/multimodo, Wi-Fi 6/7 y WPA3)',
    normas: [{ nombre: 'IEEE 802.11 (Wi-Fi) y TIA/EIA-568', url: 'https://standards.ieee.org/' }],
    resumen: 'Cableado estructurado de cobre, fibra óptica y estándares inalámbricos Wi-Fi y móviles.',
    secciones: [
      {
        h: '1. Cableado de cobre y fibra óptica',
        p: 'Conoce distancias máximas y diferencias físicas clave.',
        tabla: {
          cols: ['Medio', 'Características técnicas', 'Uso habitual'],
          rows: [
            ['Par trenzado Cat 5e / 6 / 6A', 'Cat 5e: 1 Gbps (100 m) · Cat 6: 10 Gbps (55 m) · Cat 6A: 10 Gbps (100 m). Conector RJ-45 (T568A/T568B)', 'Cableado horizontal de puestos en LAN'],
            ['Fibra óptica Multimodo (MMF)', 'Núcleo ancho (50 / 62,5 µm), fuente LED/VCSEL, mayor dispersión modal', 'Distancias cortas/medias (enlaces entre plantas o edificios cercanos)'],
            ['Fibra óptica Monomodo (SMF)', 'Núcleo muy fino (~9 µm), fuente láser, mínima dispersión', 'Largas distancias (decenas de km, troncales y WAN)'],
            ['Wi-Fi (IEEE 802.11)', '802.11n (Wi-Fi 4) · 802.11ac (Wi-Fi 5) · 802.11ax (Wi-Fi 6/6E) · 802.11be (Wi-Fi 7). Acceso: CSMA/CA', 'Seguridad: WPA2 (AES-CCMP) y WPA3 (SAE en lugar de PSK; WEP/WPA obsoletos)']
          ]
        }
      }
    ],
    trampas: [
      'Wi-Fi 6 = 802.11ax; Wi-Fi 7 = 802.11be; Wi-Fi usa CSMA/CA (Collision Avoidance), NO CSMA/CD.',
      'La fibra MONOMODO tiene núcleo más fino y alcanza MAYORES distancias que la multimodo.'
    ]
  },
  {
    b: 'IV', t: 7,
    tit: 'Modelos TCP/IP y OSI',
    peso_inap: 'Muy alto (19 preguntas en 2019–2025 + subnetting fijo en supuestos)',
    normas: [{ nombre: 'ISO/IEC 7498 (OSI) y RFC 1918 / CIDR', url: 'https://www.ietf.org/' }],
    resumen: 'Las 7 capas OSI y su correspondencia con TCP/IP, TCP vs. UDP, direccionamiento IPv4/IPv6, cálculo rápido de subredes CIDR y protocolos de enrutamiento.',
    secciones: [
      {
        h: '1. Capas OSI y protocolos principales',
        p: 'Relaciona cada capa con su PDU, dispositivo y protocolos típicos.',
        tabla: {
          cols: ['Capa OSI', 'PDU', 'Dispositivo / Protocolos clave'],
          rows: [
            ['7. Aplicación · 6. Presentación · 5. Sesión', 'Datos', 'HTTP/S, DNS, SMTP, SSH, DHCP, SNMP, TLS'],
            ['4. Transporte', 'Segmento / Datagrama', 'TCP (orientado a conexión, 3-way handshake, fiable, control flujo/congestión) · UDP (sin conexión, ligero)'],
            ['3. Red', 'Paquete', 'Router · IPv4 (32 bits), IPv6 (128 bits), ICMP, IPsec, OSPF, BGP, RIP'],
            ['2. Enlace de datos', 'Trama', 'Switch, Bridge · Ethernet (802.3), Wi-Fi (802.11), ARP (IP→MAC), VLAN (802.1Q), STP'],
            ['1. Física', 'Bits', 'Hub, repetidor, cableado, fibra, radio']
          ]
        }
      },
      {
        h: '2. Direccionamiento IPv4, rangos privados y Subnetting rápido',
        p: 'Rangos privados RFC 1918: 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31) y 192.168.0.0/16. APIPA (sin DHCP): 169.254.0.0/16. Loopback: 127.0.0.0/8.',
        tabla: {
          cols: ['Prefijo CIDR', 'Máscara', 'Direcciones totales', 'Hosts utilizables (2^h − 2)'],
          rows: [
            ['/24', '255.255.255.0', '256', '254'],
            ['/25', '255.255.255.128', '128', '126'],
            ['/26', '255.255.255.192', '64', '62'],
            ['/27', '255.255.255.224', '32', '30'],
            ['/28', '255.255.255.240', '16', '14'],
            ['/30', '255.255.255.252', '4', '2 (enlaces punto a punto)']
          ]
        }
      },
      {
        h: '3. Método rápido de Subnetting CIDR (para el Supuesto Práctico)',
        p: 'Ejemplo real de examen: dividir 192.168.10.0/24 en 4 subredes iguales.',
        lista: [
          'Paso 1 (bits prestados): para 4 subredes necesito 2^2 = 4 → tomo 2 bits de host → nueva máscara /24 + 2 = /26 (255.255.255.192).',
          'Paso 2 (salto de subred): 256 − 192 = 64 direcciones por subred → hosts útiles = 64 − 2 = 62.',
          'Paso 3 (rangos exactos): Subred 1: .0–.63 (red .0, hosts .1–.62, broadcast .63) · Subred 2: .64–.127 (broadcast .127) · Subred 3: .128–.191 · Subred 4: .192–.255.',
          'Protocolos de enrutamiento: RIP (vector distancia, métrica saltos máx. 15, IGP), OSPF (estado de enlace, algoritmo Dijkstra, IGP), BGP (vector de rutas / AS, TCP 179, EGP entre sistemas autónomos).'
        ]
      }
    ],
    trampas: [
      'IPv6 tiene 128 bits (NO 64). Para hosts útiles de una subred siempre resta 2 (dirección de red y dirección de difusión/broadcast).',
      'ARP traduce IP → MAC; DNS traduce nombre → IP.'
    ]
  },
  {
    b: 'IV', t: 8,
    tit: 'Internet, HTTP, HTTPS y SSL/TLS',
    peso_inap: 'Alto (códigos HTTP, HTTP/2-3, TLS 1.3 y cabeceras de seguridad)',
    normas: [{ nombre: 'RFC 9110 (HTTP), RFC 9114 (HTTP/3) y RFC 8446 (TLS 1.3)', url: 'https://www.ietf.org/' }],
    resumen: 'Funcionamiento del protocolo HTTP en sus versiones 1.1, 2 y 3, códigos de respuesta, cifrado TLS 1.2/1.3 y endurecimiento web.',
    secciones: [
      {
        h: '1. Versiones HTTP, códigos de estado y TLS',
        p: 'HTTP trabaja en el puerto 80 y HTTPS en el 443.',
        tabla: {
          cols: ['Tema', 'Detalles clave'],
          rows: [
            ['Versiones HTTP', 'HTTP/1.1 (texto plano sobre TCP) · HTTP/2 (binario, multiplexación en 1 conexión TCP) · HTTP/3 (sobre QUIC/UDP, reduce latencia)'],
            ['Códigos de estado', '200 OK · 201 Created · 301 Redirección permanente · 302 Temporal · 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 500 Error interno · 502 Bad Gateway · 503 Service Unavailable'],
            ['SSL / TLS', 'SSL 2.0/3.0 y TLS 1.0/1.1 obsoletos. Usar TLS 1.2 o TLS 1.3 (elimina cifrados débiles y RSA estático, exige Perfect Forward Secrecy, handshake 1-RTT)'],
            ['Cabeceras de seguridad', 'HSTS (Strict-Transport-Security: obliga a usar siempre HTTPS), CSP (Content-Security-Policy: mitiga XSS), X-Frame-Options, Secure/HttpOnly/SameSite en cookies']
          ]
        }
      }
    ],
    trampas: [
      'HTTP/3 funciona sobre QUIC (UDP), NO sobre TCP.',
      '401 = no autenticado (Unauthorized); 403 = autenticado pero sin permiso (Forbidden).'
    ]
  },
  {
    b: 'IV', t: 9,
    tit: 'Seguridad perimetral, acceso remoto y VPN',
    peso_inap: 'Alto (DMZ, firewalls, IDS/IPS, IPsec y acceso remoto seguro)',
    normas: [{ nombre: 'Arquitecturas perimetrales y VPN (IPsec RFC 4301, WireGuard)', url: 'https://www.ietf.org/' }],
    resumen: 'Diseño de perímetros seguros con DMZ, tipos de cortafuegos, detección/prevención de intrusiones y túneles VPN para sedes y teletrabajo.',
    secciones: [
      {
        h: '1. Perímetro, Cortafuegos, IDS/IPS y VPN',
        p: 'Arquitectura estándar en la AGE y en los supuestos prácticos de Sistemas.',
        tabla: {
          cols: ['Componente', 'Funcionamiento y diferencia clave'],
          rows: [
            ['DMZ (Zona Desmilitarizada)', 'Subred perimetral entre Internet y la red interna que aloja servicios expuestos (web, proxy inverso, correo)'],
            ['Cortafuegos (Firewall)', 'Stateless (filtra paquete a paquete) · Stateful (mantiene tabla de estado de conexiones) · NGFW (inspección L7/aplicación) · WAF (protege apps HTTP/HTTPS frente a OWASP)'],
            ['IDS vs. IPS', 'IDS (pasivo: detecta y alerta sin cortar) · IPS (en línea: detecta y BLOQUEA tráfico malicioso automáticamente)'],
            ['IPsec', 'AH (autenticación e integridad, sin cifrado) · ESP (cifrado + autenticación). Modo Transporte (solo carga útil, extremo a extremo) vs. Modo Túnel (encapsula paquete IP completo, VPN sitio a sitio)'],
            ['Acceso remoto seguro', 'VPN (IPsec, TLS/SSL VPN, WireGuard) + MFA; administración por SSH (TCP 22) o bastión. Nunca exponer Telnet (23) ni RDP (3389) directo a Internet']
          ]
        }
      }
    ],
    trampas: [
      'IPsec en modo TÚNEL encapsula el paquete IP completo (VPN sitio a sitio); modo TRANSPORTE solo protege la carga útil.',
      'Un IDS alerta pero NO bloquea; el que bloquea en línea es el IPS.'
    ]
  },
  {
    b: 'IV', t: 10,
    tit: 'Redes locales: tipología, transmisión, acceso e interconexión',
    peso_inap: 'Alto (Ethernet 802.3, switches, STP, topologías y VRRP/HSRP)',
    normas: [{ nombre: 'Familia IEEE 802 (802.3, 802.1D/w, 802.3ad)', url: 'https://standards.ieee.org/' }],
    resumen: 'Topologías físicas y lógicas, estándares IEEE 802, conmutación en capa 2, prevención de bucles (STP) y alta disponibilidad de enlace/gateway.',
    secciones: [
      {
        h: '1. Estándares IEEE 802 y conmutación LAN',
        p: 'Tabla resumen de los estándares IEEE 802 más preguntados en el examen TAI.',
        tabla: {
          cols: ['Estándar / Protocolo', 'Qué define'],
          rows: [
            ['IEEE 802.3', 'Ethernet (cableado LAN). Método clásico de acceso: CSMA/CD (en full-duplex con switches ya no hay colisiones)'],
            ['IEEE 802.11 / 802.15', '802.11 = Wi-Fi (WLAN) · 802.15 = WPAN (Bluetooth, Zigbee)'],
            ['Switch (Capa 2)', 'Reenvía tramas según su tabla de direcciones MAC. Cada puerto es un dominio de colisión independiente (todos comparten dominio de difusión salvo VLAN)'],
            ['STP / RSTP (802.1D / 802.1w)', 'Spanning Tree Protocol: evita bucles de capa 2 en redes conmutadas redundantes bloqueando enlaces redundantes'],
            ['LACP (802.3ad)', 'Agregación de enlaces (EtherChannel/Port-Channel) para sumar ancho de banda y tolerancia a fallos'],
            ['VRRP / HSRP', 'Alta disponibilidad de puerta de enlace (First Hop Redundancy): dos routers comparten una IP virtual de gateway']
          ]
        }
      }
    ],
    trampas: [
      'Ethernet = 802.3 (CSMA/CD); Wi-Fi = 802.11 (CSMA/CA); Spanning Tree = 802.1D (STP) / 802.1w (RSTP).',
      'El switch decide el reenvío por dirección MAC (capa 2), no por IP.'
    ]
  }
];
