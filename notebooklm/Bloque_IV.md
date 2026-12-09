# TAI 2027 · Bloque IV: Sistemas y Comunicaciones (Temas 1 a 10)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema IV.1: Administración del sistema operativo y software de base
**Frecuencia en exámenes INAP:** Alto (clave para el Supuesto Práctico de Sistemas)

Gestión de usuarios, directorios, servicios, arranque y automatización en entornos Windows Server y Linux.

### Normativa y referencias oficiales
- Administración Windows Server (AD DS) y Linux (systemd) (https://learn.microsoft.com/es-es/windows-server/)

### 1. Ficheros y comandos críticos en Linux
Referencia directa de administración Linux muy recurrente en test y supuestos.

| Fichero / Comando | Función exacta |
| --- | --- |
| /etc/passwd | Información de cuentas de usuario (legible por todos; ya no guarda hashes) |
| /etc/shadow | Hashes cifrados de contraseñas y políticas de expiración (solo legible por root) |
| /etc/fstab | Sistemas de ficheros y particiones que se montan automáticamente al arrancar |
| /etc/hosts y /etc/resolv.conf | Resolución estática local (/etc/hosts) y servidores DNS (/etc/resolv.conf) |
| systemctl / journalctl | Gestión de servicios en systemd (start, stop, enable, status, restart) y consulta de logs |
| crontab / cron | Programación periódica de tareas (minuto hora día_mes mes día_semana comando) |

### 2. Administración Windows Server y Active Directory
Active Directory Domain Services (AD DS) centraliza identidad y configuración mediante LDAP (389/636) y Kerberos (88).

- Jerarquía AD: Bosque (Forest) → Árbol (Tree) → Dominio → Unidades Organizativas (OU).
- GPO (Group Policy Objects): aplican configuración y endurecimiento centralizado; orden de aplicación LSDOU (Local → Site → Domain → OU).
- WSUS (Windows Server Update Services): distribución centralizada y controlada de parches Windows en la LAN.
- PowerShell: administración por cmdlets orientados a objetos (Verbo-Sustantivo, ej. Get-ADUser, Restart-Service).

### 3. Tabla maestra de puertos TCP/UDP imprescindibles (Bloque IV)
Memoriza esta tabla: resuelve preguntas tanto del test como del supuesto práctico.

| Puerto | Protocolo | Servicio / Notas |
| --- | --- | --- |
| 20 / 21 | TCP | FTP (20 datos, 21 control; sin cifrar) |
| 22 | TCP | SSH / SFTP / SCP (administración remota segura) |
| 23 | TCP | Telnet (texto plano, prohibido en ENS) |
| 25 / 587 | TCP | SMTP (25 servidor-servidor, 587 envío autenticado) |
| 53 | UDP / TCP | DNS (UDP consultas estándar; TCP transferencias de zona y DNSSEC grandes) |
| 67 / 68 | UDP | DHCP (67 servidor, 68 cliente) |
| 80 / 443 | TCP (y UDP 443 QUIC) | HTTP (80) / HTTPS (443) |
| 88 | TCP / UDP | Kerberos (autenticación Active Directory) |
| 123 | UDP | NTP (sincronización horaria) |
| 161 / 162 | UDP | SNMP (161 consultas, 162 traps) |
| 389 / 636 | TCP | LDAP (389) / LDAPS sobre TLS (636) |
| 445 | TCP | SMB/CIFS (recursos compartidos Windows) |
| 514 | UDP | Syslog (envío centralizado de logs) |
| 3389 | TCP | RDP (Escritorio remoto Windows; nunca exponer directo a Internet) |

### Trampas típicas del tribunal INAP
- Las contraseñas cifradas en Linux están en /etc/shadow, NO en /etc/passwd.
- El fichero de montaje automático al arranque es /etc/fstab (no /etc/mtab).

### Preguntas oficiales reales INAP 2019-2025 (8 preguntas)
1. **[2025]** Una tarea en el Crontab de Linux con la especificación de tiempo 0 5 8 11 * se ejecutará:
   - **Respuesta correcta:** A las 05:00 del día 8 de noviembre.
   - **Clave:** Pregunta oficial #61 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «A las 05:00 del día 8 de noviembre.» (repasar Tema IV.1 en el Manual).
2. **[2025]** Al administrar la seguridad de usuarios en Windows Server, ¿qué objeto de Directorio Activo (AD) permite aplicar políticas de contraseña diferentes a usuarios o grupos específicos dentro de un mismo dominio?
   - **Respuesta correcta:** Password Settings Object (PSO).
   - **Clave:** Pregunta oficial #66 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Password Settings Object (PSO).».
3. **[2024]** El comando sfc /scannow:
   - **Respuesta correcta:** Examina todos los archivos de sistema protegidos y reemplaza los archivos dañados con una copia en caché.
   - **Clave:** Pregunta oficial #56 (TAI LI 2024 modelo A). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.
4. **[2019]** En una distribución Linux, ¿qué directorio contiene, entre otros, los ficheros de configuración tanto a nivel de componentes del sistema operativo en sí, como de los programas y aplicaciones instaladas a posteriori?
   - **Respuesta correcta:** /etc
   - **Clave:** Pregunta oficial #31 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «/etc».
5. **[2019]** En los sistemas Linux, si se ejecuta el comando chmod 640 para modificar los permisos de un archivo, ¿qué permisos estoy asignando?
   - **Respuesta correcta:** Acceso de lectura y escritura al propietario, acceso de lectura al grupo, y ningún acceso al resto de usuarios.
   - **Clave:** Pregunta oficial #32 (TAI LI 2019). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
6. **[2019]** En Linux, ¿cuál de las siguientes opciones utilizaría para conocer qué puertos tiene abiertos un servidor?
   - **Respuesta correcta:** nmap
   - **Clave:** Pregunta oficial #58 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «nmap».
7. **[2019]** En sistemas Debian, ¿cuál de los siguientes comandos permitiría descargar la información de los paquetes desde todas las fuentes configuradas?
   - **Respuesta correcta:** apt update
   - **Clave:** Pregunta oficial #59 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «apt update».
8. **[2019]** ¿Qué comando se debe ejecutar para mostrar un listado de los servicios en ejecución en un ordenador con sistema operativo Windows 10?
   - **Respuesta correcta:** Net start
   - **Clave:** Pregunta oficial #64 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Net start».

## Tema IV.2: Administración de BBDD, almacenamiento, backup y virtualización
**Frecuencia en exámenes INAP:** Muy alto (13 preguntas + fija en todos los supuestos de Sistemas)

Niveles RAID, almacenamiento NAS vs. SAN, estrategias de backup (completa, incremental, diferencial, regla 3-2-1, RPO/RTO) e hipervisores.

### Normativa y referencias oficiales
- Almacenamiento RAID, SAN/NAS, Backup y Virtualización (https://es.wikipedia.org/wiki/RAID)

### 1. Niveles RAID y Almacenamiento (NAS vs. SAN)
Domina el mínimo de discos, la tolerancia a fallos y la capacidad útil de cada RAID.

| Nivel RAID | Mín. discos | Tolerancia a fallos | Capacidad útil y técnica |
| --- | --- | --- | --- |
| RAID 0 | 2 | 0 discos (ninguna) | N × disco · Striping puro (máximo rendimiento, sin redundancia) |
| RAID 1 | 2 | 1 disco (espejo) | 50 % · Mirroring (duplicación exacta) |
| RAID 5 | 3 | 1 disco | (N − 1) × disco · Paridad distribuida |
| RAID 6 | 4 | 2 discos | (N − 2) × disco · Doble paridad distribuida |
| RAID 10 (1+0) | 4 | 1 por cada espejo | 50 % · Espejos en striping (alto rendimiento + alta disponibilidad) |

### 2. Copias de seguridad (Backup) y Virtualización
NAS sirve almacenamiento a nivel de FICHERO (SMB/CIFS para Windows, NFS para Linux). SAN sirve almacenamiento a nivel de BLOQUE por red dedicada (Fibre Channel, iSCSI).

- Copia completa (Full): guarda todos los datos y limpia el bit de archivo.
- Copia incremental: guarda solo los cambios desde la ÚLTIMA copia de CUALQUIER tipo (rápida en backup, lenta al restaurar: requiere la completa + todas las incrementales en orden).
- Copia diferencial: guarda los cambios desde la ÚLTIMA copia COMPLETA (para restaurar solo hacen falta 2 juegos: la última completa + la última diferencial).
- Regla 3-2-1: 3 copias de los datos, en 2 soportes distintos, al menos 1 fuera de las instalaciones (y 1 inmutable/offline contra ransomware). RPO = pérdida máxima de datos asumible; RTO = tiempo máximo de recuperación.
- Hipervisor Tipo 1 (bare-metal, directo sobre hardware: VMware ESXi, Microsoft Hyper-V, Linux KVM) vs. Tipo 2 (sobre SO anfitrión: VirtualBox, VMware Workstation).

### Trampas típicas del tribunal INAP
- SAN = nivel de BLOQUE (FC, iSCSI); NAS = nivel de FICHERO (SMB, NFS).
- Para restaurar un jueves con completa el domingo y diferenciales diarias, solo necesitas domingo + jueves (NO lunes/martes/miércoles).

### Preguntas oficiales reales INAP 2019-2025 (15 preguntas)
1. **[2025]** En el ámbito de la virtualización de sistemas, un hipervisor de tipo 1 se caracteriza por:
   - **Respuesta correcta:** Ejecutarse directamente sobre el hardware físico sin necesidad de un sistema operativo anfitrión.
   - **Clave:** Pregunta oficial #62 (TAI LI 2025 modelo A). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
2. **[2025]** En sistemas de almacenamiento virtualizado, ¿cuál de las siguientes es una diferencia entre un snapshot y una copia de seguridad?
   - **Respuesta correcta:** Un snapshot es una captura del estado completo de un sistema o conjunto de datos en un momento específico, mientras que un backup consiste en crear una réplica exacta de los datos originales con el propósito de restaurarlos en caso de pérdida, daño o error.
   - **Clave:** Pregunta oficial #63 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Un snapshot es una captura del estado completo de un sistema o conjunto de datos en un momento específico, mie» (repasar Tema IV.2 en el Manual).
3. **[2025]** En virtualización de sistemas, ¿qué caracteriza a un hipervisor de tipo 1?
   - **Respuesta correcta:** Se ejecuta directamente sobre el hardware físico y permite ejecutar sistemas operativos invitados.
   - **Clave:** Pregunta oficial #59 (TAI LI 2025 extraordinario). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
4. **[2025]** ¿En qué arquitectura de almacenamiento se permite que varios usuarios y dispositivos en la red de área local accedan a los datos desde un área de almacenamiento centralizada en la red?
   - **Respuesta correcta:** Arquitectura NAS.
   - **Clave:** Pregunta oficial #60 (TAI LI 2025 extraordinario). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
5. **[2025]** ¿Cuál de las siguientes opciones es un ejemplo de hipervisor de tipo 1?
   - **Respuesta correcta:** VMware ESXi.
   - **Clave:** Pregunta oficial #61 (TAI LI 2025 extraordinario). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
6. **[2025]** Señale la respuesta correcta en el ámbito de la infraestructura de escritorio virtual (VDI):
   - **Respuesta correcta:** VDI es el alojamiento de entornos de escritorio en un servidor central.
   - **Clave:** Pregunta oficial #62 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «VDI es el alojamiento de entornos de escritorio en un servidor central.».
7. **[2025]** En Oracle 11g, ¿cuál es el comando de RMAN para listar los scripts globales y locales disponibles para ejecutar?
   - **Respuesta correcta:** RMAN> list script names;
   - **Clave:** Pregunta oficial #63 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «RMAN> list script names;».
8. **[2024]** La regla 3-2-1 de las copias de seguridad consiste en:
   - **Respuesta correcta:** Conservar 3 copias de los datos, en 2 medios diferentes con 1 copia almacenada en un lugar externo a la organización.
   - **Clave:** Pregunta oficial #60 (TAI LI 2024 modelo A). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
9. **[2024]** Señale la respuesta correcta referente a los sistemas de almacenamiento SAN y NAS:
   - **Respuesta correcta:** NAS es un dispositivo de almacenamiento compartido basado en archivos.
   - **Clave:** Pregunta oficial #61 (TAI LI 2024 modelo A). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
10. **[2024]** Señale la respuesta correcta:
   - **Respuesta correcta:** Los backups pueden almacenarse en localizaciones y medios distintos.
   - **Clave:** Pregunta oficial #62 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Los backups pueden almacenarse en localizaciones y medios distintos.».
11. **[2023]** En relación con los sistemas RAID señale la respuesta INCORRECTA:
   - **Respuesta correcta:** Un RAID 4 distribuye la información a nivel de bloques con dos discos de paridad dedicados.
   - **Clave:** Pregunta oficial #26 (TAI LI 2023 (OEP 2020-2022)). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
12. **[2023]** Respecto a la virtualización de máquinas, indique la opción FALSA:
   - **Respuesta correcta:** Requiere aumentar la inversión en hardware específico para la virtualización.
   - **Clave:** Pregunta oficial #63 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Requiere aumentar la inversión en hardware específico para la virtualización.» (repasar Tema I.7 en el Manual).
13. **[2023]** Una copia de seguridad (backup) diferencial:
   - **Respuesta correcta:** Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.
   - **Clave:** Pregunta oficial #64 (TAI LI 2023 (OEP 2020-2022)). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
14. **[2019]** En el contexto de la administración del almacenamiento, ¿qué es el “Thin Provisioning”?
   - **Respuesta correcta:** Es método de virtualización de almacenamiento que permite que el espacio se asigne de forma justa y puntual.
   - **Clave:** Pregunta oficial #60 (TAI LI 2019). Clave: respuesta oficial verificada «Es método de virtualización de almacenamiento que permite que el espacio se asigne de forma justa y puntual.» (repasar Tema IV.2 en el Manual).
15. **[2019]** En relación a los sistemas RAID, indique qué configuración permite acceso independiente con paridad distribuida:
   - **Respuesta correcta:** RAID 5
   - **Clave:** Pregunta oficial #61 (TAI LI 2019). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.

## Tema IV.3: Correo, contenedores, microservicios y cloud
**Frecuencia en exámenes INAP:** Alto (12 preguntas en 2019–2025: SMTP/IMAP, SPF/DKIM/DMARC, Docker/K8s, IaaS/PaaS/SaaS)

Infraestructura de correo electrónico y autenticación anti-spoofing, contenerización (Docker), orquestación (Kubernetes) y modelos cloud.

### Normativa y referencias oficiales
- NIST SP 800-145 (Cloud Computing) y RFCs de correo (https://csrc.nist.gov/)

### 1. Correo electrónico y autenticación
Protocolos, puertos y mecanismos DNS para evitar suplantación de dominio.

| Protocolo / Registro | Puerto(s) | Función |
| --- | --- | --- |
| SMTP | 25 (MTA↔MTA) · 587 (Submission TLS) · 465 | Envío y transferencia de correo |
| IMAP / IMAPS | 143 / 993 | Acceso sincronizado al buzón en servidor (multi-dispositivo) |
| POP3 / POP3S | 110 / 995 | Descarga de mensajes al cliente |
| DNS MX | UDP/TCP 53 | Indica los servidores de correo entrante del dominio y su prioridad |
| SPF / DKIM / DMARC | Registros DNS TXT | SPF: IPs autorizadas a enviar · DKIM: firma criptográfica del mensaje · DMARC: política de validación (none, quarantine, reject) + informes |

### 2. Contenedores, Kubernetes y Cloud Computing
Un contenedor aísla procesos en espacio de usuario usando namespaces y cgroups, COMPARTIENDO el kernel del anfitrión (a diferencia de una VM, que incluye SO completo).

- Docker: Dockerfile (receta) → Imagen (inmutable) → Contenedor (instancia en ejecución). Volúmenes para persistencia.
- Kubernetes (K8s): orquestador de contenedores (despliegue, autoescalado, autorrecuperación). Unidad mínima desplegable: Pod (uno o más contenedores que comparten red/IP).
- Modelos de servicio Cloud (NIST): IaaS (infraestructura: VMs, red, almacenamiento), PaaS (plataforma de ejecución y BBDD gestionadas, el cliente sube su código) y SaaS (aplicación lista para usar, ej. Microsoft 365).
- Modelos de despliegue: Nube Pública, Privada, Híbrida y Comunitaria.

### Trampas típicas del tribunal INAP
- Un contenedor NO incluye su propio kernel ni SO completo: comparte el kernel del host.
- El registro DNS de correo es MX (no A ni CNAME); SPF, DKIM y DMARC se publican como registros TXT.

### Preguntas oficiales reales INAP 2019-2025 (11 preguntas)
1. **[2025]** ¿Qué comando de Docker permite crear e iniciar un nuevo contenedor, descargando la imagen si es necesario, y ejecutar en el contenedor un comando especificado?
   - **Respuesta correcta:** docker run
   - **Clave:** Pregunta oficial #64 (TAI LI 2025 modelo A). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
2. **[2025]** De los componentes de Kubernetes que forman el plano de control y que toman decisiones globales sobre el clúster, ¿cuál es responsable de decidir en qué nodo debe ejecutarse un Pod basándose en los recursos disponibles?
   - **Respuesta correcta:** kube-scheduler
   - **Clave:** Pregunta oficial #65 (TAI LI 2025 modelo A). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
3. **[2025]** ¿Qué es Kubernetes?
   - **Respuesta correcta:** Una plataforma de orquestación de contenedores de código abierto.
   - **Clave:** Pregunta oficial #64 (TAI LI 2025 extraordinario). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
4. **[2024]** ¿Cuál es una ventaja del uso del protocolo IMAP en lugar de POP3?
   - **Respuesta correcta:** Permite visualizar los correos directamente en el servidor sin descargarlos.
   - **Clave:** Pregunta oficial #63 (TAI LI 2024 modelo A). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
5. **[2024]** Señale cuáles de las siguientes son tecnologías relacionadas con la contenerización y la gestión de contenedores:
   - **Respuesta correcta:** Docker, Containerd y Podman.
   - **Clave:** Pregunta oficial #64 (TAI LI 2024 modelo A). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
6. **[2023]** Cuál de los siguientes son los objetos básicos de Kubernetes:
   - **Respuesta correcta:** Pod, Service, Volume, Namespace.
   - **Clave:** Pregunta oficial #23 (TAI LI 2023 (OEP 2020-2022)). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
7. **[2023]** ¿En qué campo del objeto de Kubernetes hay que incluir los valores que permiten identificar unívocamente al objeto?
   - **Respuesta correcta:** metadata
   - **Clave:** Pregunta oficial #65 (TAI LI 2023 (OEP 2020-2022)). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
8. **[2023]** ¿Cuál de los siguientes NO es un protocolo de correo electrónico?
   - **Respuesta correcta:** Outlook
   - **Clave:** Pregunta oficial #66 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Outlook» (repasar Tema IV.3 en el Manual).
9. **[2023]** De los siguientes protocolos, ¿cuál se utiliza para administrar dispositivos de una red?
   - **Respuesta correcta:** CMIP
   - **Clave:** Pregunta oficial #67 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «CMIP» (repasar Tema IV.3 en el Manual).
10. **[2019]** Considerando que tanto en el punto de origen como en el punto de destino disponemos de un ordenador de usuario con un cliente de correo electrónico instalado y un servidor de correo electrónico, ¿qué papel juegan los protocolos SMTP, POP3 e IMAP durante el envío de uno de estos correos electrónicos?
   - **Respuesta correcta:** SMTP se usa desde el ordenador del usuario de origen al servidor de correo electrónico en el origen, así como desde el servidor de origen al servidor de destino. POP3 o IMAP se usan desde el servidor de correo en el destino hasta el ordenador del destinatario, para enviarle el mensaje cuando se conecte.
   - **Clave:** Pregunta oficial #62 (TAI LI 2019). Clave: Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS.
11. **[2019]** En las arquitecturas de microservicios las funcionalidades se implementan mediante la composición de distintos microservicios. Existen dos estrategias para gestionar esta composición, que son:
   - **Respuesta correcta:** Coreografía y orquestación.
   - **Clave:** Pregunta oficial #63 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Coreografía y orquestación.».

## Tema IV.4: Administración de redes de área local
**Frecuencia en exámenes INAP:** Alto (VLAN 802.1Q, DHCP, DNS, SNMP, NTP, 802.1X)

Servicios esenciales de red en entornos corporativos y Administración Pública: segmentación VLAN, asignación IP, resolución de nombres, monitorización y NAC.

### Normativa y referencias oficiales
- IEEE 802.1Q, IEEE 802.1X y RFCs DHCP/DNS/SNMP (https://www.ietf.org/)

### 1. Servicios y protocolos de gestión LAN
Todos estos servicios aparecen de forma recurrente en el supuesto práctico de Sistemas.

| Servicio / Estándar | Puerto / Norma | Qué hace |
| --- | --- | --- |
| DHCP | UDP 67 (srv) / 68 (cli) | Asigna IP, máscara, gateway y DNS automáticamente (proceso DORA: Discover, Offer, Request, Ack) |
| DNS | UDP/TCP 53 | Traduce nombres↔IP. Registros: A (IPv4), AAAA (IPv6), CNAME (alias), MX (correo), PTR (inverso), TXT, NS, SOA |
| VLAN | IEEE 802.1Q | Segmenta lógicamente una red física separando dominios de difusión (etiqueta de 4 bytes). Enrutamiento entre VLAN requiere router o switch L3 |
| SNMP | UDP 161 / 162 (traps) | Monitorización y gestión de dispositivos de red (MIB/OID). Usar SNMPv3 (autenticación y cifrado) |
| NTP | UDP 123 | Sincronización horaria de equipos y logs (imprescindible para trazabilidad en el ENS) |
| 802.1X + RADIUS | IEEE 802.1X | Control de acceso a la red basado en puerto (NAC): suplicante → autenticador (switch/AP) → servidor RADIUS |

### Trampas típicas del tribunal INAP
- Dos VLAN distintas NO pueden comunicarse solo con un switch de capa 2: necesitan un router o switch de capa 3.
- 802.1X es control de acceso por puerto; 802.1Q es etiquetado VLAN; 802.1D es Spanning Tree.

### Preguntas oficiales reales INAP 2019-2025 (7 preguntas)
1. **[2025]** Señale cuál de las siguientes es una plataforma integrada para monitorización y seguridad entre cuyos servicios está la monitorización del rendimiento de aplicaciones:
   - **Respuesta correcta:** Datadog.
   - **Clave:** Pregunta oficial #58 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Datadog.».
2. **[2025]** ¿Cuál de las siguientes soluciones de gestión de dispositivos móviles es exclusiva para dispositivos Apple?
   - **Respuesta correcta:** Jamf Now.
   - **Clave:** Pregunta oficial #65 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Jamf Now.».
3. **[2025]** ¿Cuál de los siguientes es un sistema de gestión de servicios (ITSM)?
   - **Respuesta correcta:** Remedy/Helix.
   - **Clave:** Pregunta oficial #66 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Remedy/Helix.».
4. **[2023]** ¿Cuál es el comando usado por el administrador SNMP que se utiliza para recuperar datos voluminosos de una tabla MIB grande?
   - **Respuesta correcta:** GET BULK
   - **Clave:** Pregunta oficial #68 (TAI LI 2023 (OEP 2020-2022)). Clave: Adm. LAN: DHCP 67/68 (DORA), DNS 53, VLAN 802.1Q (requiere L3 inter-VLAN), SNMPv3 161/162, NTP 123, 802.1X+RADIUS.
5. **[2019]** ¿Cuál es la última versión del protocolo de administración de red SNMP?
   - **Respuesta correcta:** SNMP v3
   - **Clave:** Pregunta oficial #65 (TAI LI 2019). Clave: Adm. LAN: DHCP 67/68 (DORA), DNS 53, VLAN 802.1Q (requiere L3 inter-VLAN), SNMPv3 161/162, NTP 123, 802.1X+RADIUS.
6. **[2019]** Indique cuál de las siguientes opciones se corresponde con el concepto de ITIL:
   - **Respuesta correcta:** Es una colección de mejores prácticas de gestión de servicios de tecnologías de la información.
   - **Clave:** Pregunta oficial #67 (TAI LI 2019). Clave: respuesta oficial verificada «Es una colección de mejores prácticas de gestión de servicios de tecnologías de la información.» (repasar Tema III.5 en el Manual).
7. **[2019]** ¿Qué modalidad de gestión de dispositivos móviles se basa en permitir al usuario usar su propio dispositivo personal para tareas profesionales o educativas?
   - **Respuesta correcta:** BYOD
   - **Clave:** Pregunta oficial #76 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «BYOD».

## Tema IV.5: Seguridad de los SI: física, lógica, criptografía y firma digital
**Frecuencia en exámenes INAP:** Alto (criptografía simétrica/asimétrica, hash, PKI, seguridad CPD)

Criptografía moderna, infraestructura de clave pública (PKI), firma digital, seguridad física en CPDs y principios de seguridad lógica.

### Normativa y referencias oficiales
- ISO/IEC 27001 y Guías CCN-STIC (https://www.ccn-cert.cni.es/)

### 1. Criptografía y PKI
Distinguir qué clave se usa al cifrar vs. al firmar digitalmente es pregunta fija en el TAI.

| Tipo | Algoritmos vigentes / obsoletos | Cómo funciona |
| --- | --- | --- |
| Cifrado simétrico | Vigentes: AES (128/256), ChaCha20 · Obsoletos: DES, 3DES, RC4 | Misma clave secreta para cifrar y descifrar. Muy rápido para grandes volúmenes |
| Cifrado asimétrico | Vigentes: RSA (≥2048 bits), ECC (curva elíptica), Diffie-Hellman | Par de claves pública/privada. Para confidencialidad: cifro con pública del receptor, descifra con su privada |
| Funciones Hash | Vigentes: SHA-256, SHA-3 · Rotos: MD5, SHA-1 | Resumen unidireccional de longitud fija (integridad) |
| Firma digital | RSA-PSS, ECDSA, EdDSA + SHA-256 | El emisor firma el HASH con su CLAVE PRIVADA; cualquiera verifica con su CLAVE PÚBLICA (garantiza autenticidad, integridad y no repudio) |

### 2. Seguridad física y principios de seguridad lógica
Un CPD protege la disponibilidad frente a fallos eléctricos (SAI/UPS + grupo electrógeno), incendios (extinción por gases limpios, no agua), temperatura/humedad y accesos físicos.

- PKI: Autoridad de Certificación (CA) emite certificados X.509; revocación comprobable mediante CRL (lista) u OCSP (consulta en tiempo real).
- Principios: mínimo privilegio (least privilege), defensa en profundidad, segregación de funciones, Zero Trust y registro centralizado (SIEM).
- Respuesta a incidentes en España: CCN-CERT (sector público y ENS) e INCIBE-CERT (ciudadanos y empresas privadas).

### Trampas típicas del tribunal INAP
- En una firma digital se usa la clave PRIVADA del emisor para firmar y la PÚBLICA del emisor para verificar.
- MD5 y SHA-1 están criptográficamente rotos; para seguridad actual usa SHA-256 o SHA-3.

### Preguntas oficiales reales INAP 2019-2025 (20 preguntas)
1. **[2025]** De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?
   - **Respuesta correcta:** Escáner de Iris + Huella dactilar.
   - **Clave:** Pregunta oficial #55 (TAI LI 2025 modelo A). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
2. **[2025]** ¿Cuál de las siguientes es una base de datos de vulnerabilidades?
   - **Respuesta correcta:** NVD.
   - **Clave:** Pregunta oficial #68 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «NVD.».
3. **[2025]** De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:
   - **Respuesta correcta:** Usar frases cortas sin sentido.
   - **Clave:** Pregunta oficial #69 (TAI LI 2025 modelo A). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
4. **[2025]** Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:
   - **Respuesta correcta:** EDA (Equipment Distribution Area).
   - **Clave:** Pregunta oficial #70 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «EDA (Equipment Distribution Area).».
5. **[2025]** De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:
   - **Respuesta correcta:** 112 bits.
   - **Clave:** Pregunta de reserva #2 (TAI LI 2025 modelo A). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
6. **[2025]** ¿Cuál de las siguientes metodologías NO se corresponde a una metodología de riesgos?
   - **Respuesta correcta:** PRICE3.
   - **Clave:** Pregunta oficial #67 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «PRICE3.».
7. **[2025]** ¿Qué es el plenum, de acuerdo con el estándar ANSI/TIA 942-B?
   - **Respuesta correcta:** Un compartimento donde uno o más conductos de aire están conectados y que forma parte del sistema de distribución del aire.
   - **Clave:** Pregunta oficial #68 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Un compartimento donde uno o más conductos de aire están conectados y que forma parte del sistema de distribuc».
8. **[2025]** ¿Qué tipo de cifrado es el algoritmo RSA?
   - **Respuesta correcta:** Un criptosistema de clave pública.
   - **Clave:** Pregunta oficial #79 (TAI LI 2025 extraordinario). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
9. **[2024]** ¿Cuál de las siguientes es una herramienta de ticketing para la gestión de incidentes de seguridad en las entidades del ámbito de aplicación del Esquema Nacional de Seguridad?
   - **Respuesta correcta:** LUCIA.
   - **Clave:** Pregunta oficial #67 (TAI LI 2024 modelo A). Clave: ENS (RD 311/2022): 5 dimensiones (C, I, T, A, D), 3 categorías (BÁSICA, MEDIA, ALTA), auditoría cada 2 años, incidentes al CCN-CERT.
10. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original.
   - **Clave:** Pregunta oficial #68 (TAI LI 2024 modelo A). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
11. **[2024]** Indique la respuesta correcta sobre tipos de ataque a un sistema de información:
   - **Respuesta correcta:** El barrido (“escaneo”) de puertos es un ataque que trata de obtener información básica acerca de qué servicios se ofrecen en un determinado sistema, así como otros detalles técnicos del mismo.
   - **Clave:** Pregunta oficial #69 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «El barrido (“escaneo”) de puertos es un ataque que trata de obtener información básica acerca de qué servicios».
12. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** Pregunta oficial #78 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «Vishing.».
13. **[2024]** La creación de un señuelo atractivo para potenciales atacantes con el objetivo de aprender sus ataques y poder prevenirlos o defenderlos en el futuro se hace mediante un:
   - **Respuesta correcta:** Honeypot.
   - **Clave:** Pregunta oficial #79 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Honeypot.» (repasar Tema IV.4 en el Manual).
14. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** Pregunta oficial #80 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «EMMA.».
15. **[2023]** ¿Qué es ECDSA?
   - **Respuesta correcta:** Un algoritmo de firma.
   - **Clave:** Pregunta oficial #69 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Un algoritmo de firma.».
16. **[2023]** Seleccione la respuesta INCORRECTA sobre la firma electrónica:
   - **Respuesta correcta:** El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.
   - **Clave:** Pregunta oficial #70 (TAI LI 2023 (OEP 2020-2022)). Clave: eIDAS (910/2014, modif. 2024/1183) y Ley 6/2020: niveles bajo/sustancial/alto; solo firma cualificada equivale a manuscrita (art. 25.2); sellos para personas jurídicas.
17. **[2019]** ¿Indique la afirmación FALSA con respecto al proceso de firma digital?
   - **Respuesta correcta:** La aplicación cifra el documento a firmar asegurando la confidencialidad.
   - **Clave:** Pregunta oficial #66 (TAI LI 2019). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
18. **[2019]** Señale cuál de los siguientes NO es un algoritmo asimétrico:
   - **Respuesta correcta:** GOST
   - **Clave:** Pregunta oficial #69 (TAI LI 2019). Clave: respuesta oficial verificada «GOST» (repasar Tema IV.5 en el Manual).
19. **[2019]** La herramienta del CCN-CERT que permite realizar análisis estático de código dañino a través de múltiples motores antivirus y antimalware para plataformas Windows y Linux es:
   - **Respuesta correcta:** MARIA
   - **Clave:** Pregunta oficial #77 (TAI LI 2019). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
20. **[2019]** Para valorar el nivel de disponibilidad y seguridad de un CPD, el estándar ANSI EIA/TIA 942 estableció:
   - **Respuesta correcta:** Cuatro niveles, siendo TIER I el de menor disponibilidad y TIER IV el de mayor.
   - **Clave:** Pregunta de reserva #4 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Cuatro niveles, siendo TIER I el de menor disponibilidad y TIER IV el de mayor.».

## Tema IV.6: Medios de transmisión y redes, incluidas las inalámbricas
**Frecuencia en exámenes INAP:** Medio-Alto (par trenzado, fibra monomodo/multimodo, Wi-Fi 6/7 y WPA3)

Cableado estructurado de cobre, fibra óptica y estándares inalámbricos Wi-Fi y móviles.

### Normativa y referencias oficiales
- IEEE 802.11 (Wi-Fi) y TIA/EIA-568 (https://standards.ieee.org/)

### 1. Cableado de cobre y fibra óptica
Conoce distancias máximas y diferencias físicas clave.

| Medio | Características técnicas | Uso habitual |
| --- | --- | --- |
| Par trenzado Cat 5e / 6 / 6A | Cat 5e: 1 Gbps (100 m) · Cat 6: 10 Gbps (55 m) · Cat 6A: 10 Gbps (100 m). Conector RJ-45 (T568A/T568B) | Cableado horizontal de puestos en LAN |
| Fibra óptica Multimodo (MMF) | Núcleo ancho (50 / 62,5 µm), fuente LED/VCSEL, mayor dispersión modal | Distancias cortas/medias (enlaces entre plantas o edificios cercanos) |
| Fibra óptica Monomodo (SMF) | Núcleo muy fino (~9 µm), fuente láser, mínima dispersión | Largas distancias (decenas de km, troncales y WAN) |
| Wi-Fi (IEEE 802.11) | 802.11n (Wi-Fi 4) · 802.11ac (Wi-Fi 5) · 802.11ax (Wi-Fi 6/6E) · 802.11be (Wi-Fi 7). Acceso: CSMA/CA | Seguridad: WPA2 (AES-CCMP) y WPA3 (SAE en lugar de PSK; WEP/WPA obsoletos) |

### Trampas típicas del tribunal INAP
- Wi-Fi 6 = 802.11ax; Wi-Fi 7 = 802.11be; Wi-Fi usa CSMA/CA (Collision Avoidance), NO CSMA/CD.
- La fibra MONOMODO tiene núcleo más fino y alcanza MAYORES distancias que la multimodo.

### Preguntas oficiales reales INAP 2019-2025 (12 preguntas)
1. **[2025]** En el contexto de las redes de comunicaciones, ¿cuál es una característica definitoria de la conmutación de circuitos frente a la conmutación de paquetes?
   - **Respuesta correcta:** Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.
   - **Clave:** Pregunta oficial #72 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.».
2. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales. 2025 - TAI-L (MODELO A) Página 7 de 14
   - **Clave:** Pregunta de reserva #5 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «40 canales. 2025 - TAI-L (MODELO A) Página 7 de 14» (repasar Tema IV.6 en el Manual).
3. **[2025]** ¿Qué es la tecnología VPLS?
   - **Respuesta correcta:** Es una tecnología que permite unir redes Ethernet geográficamente dispersas haciendo que compartan un mismo dominio de difusión.
   - **Clave:** Pregunta oficial #69 (TAI LI 2025 extraordinario). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
4. **[2025]** El estándar H.245 propuesto por ITU es descrito como:
   - **Respuesta correcta:** Protocolo de control para comunicación multimedia.
   - **Clave:** Pregunta oficial #70 (TAI LI 2025 extraordinario). Clave: respuesta oficial definitiva verificada «Protocolo de control para comunicación multimedia.».
5. **[2024]** La norma IEEE 802.11 se refiere a:
   - **Respuesta correcta:** Redes inalámbricas.
   - **Clave:** Pregunta oficial #66 (TAI LI 2024 modelo A). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
6. **[2024]** Señale cuál de las siguientes tecnologías NO es una tecnología LPWAN:
   - **Respuesta correcta:** Bluetooth LE.
   - **Clave:** Pregunta oficial #71 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Bluetooth LE.» (repasar Tema IV.6 en el Manual).
7. **[2023]** Cuál es la respuesta INCORRECTA acerca de la fibra óptica plástica (POF):
   - **Respuesta correcta:** Ofrece un núcleo conductor menor que el de la fibra tradicional.
   - **Clave:** Pregunta oficial #72 (TAI LI 2023 (OEP 2020-2022)). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
8. **[2023]** ¿Cuál de los siguientes organismos está especializado en telecomunicaciones de la Organización de las Naciones Unidas (ONU), encargado de regular las telecomunicaciones a nivel internacional entre las distintas administraciones y empresas operadoras?
   - **Respuesta correcta:** ITU
   - **Clave:** Pregunta oficial #75 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «ITU».
9. **[2023]** Indique cuáles son los diferentes tipos de configuración contemplados para WPS:
   - **Respuesta correcta:** PIN, PBC, NFC, USB 2022 - TAI-L Página 7 de 14
   - **Clave:** Pregunta de reserva #5 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «PIN, PBC, NFC, USB 2022 - TAI-L Página 7 de 14».
10. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** Pregunta oficial #70 (TAI LI 2019). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
11. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Pregunta oficial #71 (TAI LI 2019). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
12. **[2019]** ¿Qué es una red Scatternet?
   - **Respuesta correcta:** Es un grupo de Piconets.
   - **Clave:** Pregunta oficial #79 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Es un grupo de Piconets.».

## Tema IV.7: Modelos TCP/IP y OSI
**Frecuencia en exámenes INAP:** Muy alto (19 preguntas en 2019–2025 + subnetting fijo en supuestos)

Las 7 capas OSI y su correspondencia con TCP/IP, TCP vs. UDP, direccionamiento IPv4/IPv6, cálculo rápido de subredes CIDR y protocolos de enrutamiento.

### Normativa y referencias oficiales
- ISO/IEC 7498 (OSI) y RFC 1918 / CIDR (https://www.ietf.org/)

### 1. Capas OSI y protocolos principales
Relaciona cada capa con su PDU, dispositivo y protocolos típicos.

| Capa OSI | PDU | Dispositivo / Protocolos clave |
| --- | --- | --- |
| 7. Aplicación · 6. Presentación · 5. Sesión | Datos | HTTP/S, DNS, SMTP, SSH, DHCP, SNMP, TLS |
| 4. Transporte | Segmento / Datagrama | TCP (orientado a conexión, 3-way handshake, fiable, control flujo/congestión) · UDP (sin conexión, ligero) |
| 3. Red | Paquete | Router · IPv4 (32 bits), IPv6 (128 bits), ICMP, IPsec, OSPF, BGP, RIP |
| 2. Enlace de datos | Trama | Switch, Bridge · Ethernet (802.3), Wi-Fi (802.11), ARP (IP→MAC), VLAN (802.1Q), STP |
| 1. Física | Bits | Hub, repetidor, cableado, fibra, radio |

### 2. Direccionamiento IPv4, rangos privados y Subnetting rápido
Rangos privados RFC 1918: 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31) y 192.168.0.0/16. APIPA (sin DHCP): 169.254.0.0/16. Loopback: 127.0.0.0/8.

| Prefijo CIDR | Máscara | Direcciones totales | Hosts utilizables (2^h − 2) |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /30 | 255.255.255.252 | 4 | 2 (enlaces punto a punto) |

### 3. Método rápido de Subnetting CIDR (para el Supuesto Práctico)
Ejemplo real de examen: dividir 192.168.10.0/24 en 4 subredes iguales.

- Paso 1 (bits prestados): para 4 subredes necesito 2^2 = 4 → tomo 2 bits de host → nueva máscara /24 + 2 = /26 (255.255.255.192).
- Paso 2 (salto de subred): 256 − 192 = 64 direcciones por subred → hosts útiles = 64 − 2 = 62.
- Paso 3 (rangos exactos): Subred 1: .0–.63 (red .0, hosts .1–.62, broadcast .63) · Subred 2: .64–.127 (broadcast .127) · Subred 3: .128–.191 · Subred 4: .192–.255.
- Protocolos de enrutamiento: RIP (vector distancia, métrica saltos máx. 15, IGP), OSPF (estado de enlace, algoritmo Dijkstra, IGP), BGP (vector de rutas / AS, TCP 179, EGP entre sistemas autónomos).

### Trampas típicas del tribunal INAP
- IPv6 tiene 128 bits (NO 64). Para hosts útiles de una subred siempre resta 2 (dirección de red y dirección de difusión/broadcast).
- ARP traduce IP → MAC; DNS traduce nombre → IP.

### Preguntas oficiales reales INAP 2019-2025 (20 preguntas)
1. **[2025]** Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?
   - **Respuesta correcta:** Capa de presentación.
   - **Clave:** Pregunta oficial #71 (TAI LI 2025 modelo A). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
2. **[2025]** Dada la red 10.0.0.0/8, se necesitan crear 600 subredes. ¿Cuál es la máscara de subred mínima que satisface este requisito?
   - **Respuesta correcta:** /18
   - **Clave:** Pregunta oficial #73 (TAI LI 2025 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
3. **[2025]** Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?
   - **Respuesta correcta:** Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
   - **Clave:** Pregunta oficial #74 (TAI LI 2025 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
4. **[2025]** ¿Cuál es una de las principales ventajas técnicas de TLS 1.3 respecto a TLS 1.2?
   - **Respuesta correcta:** Permite completar el handshake en un solo viaje de ida y vuelta (1-RTT), reduciendo la latencia.
   - **Clave:** Pregunta oficial #75 (TAI LI 2025 modelo A). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
5. **[2025]** La gestión de una red de comunicaciones, según el modelo OSI, puede descomponerse en cinco áreas funcionales conocidas por el acrónimo FCAPS. Señale cuál NO es una de ellas:
   - **Respuesta correcta:** Gestión del Almacenamiento (Storage).
   - **Clave:** Pregunta oficial #71 (TAI LI 2025 extraordinario). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
6. **[2025]** El protocolo SIP (Session Initiation Protocol) utiliza por defecto el puerto:
   - **Respuesta correcta:** 5060 tanto en TCP como en UDP.
   - **Clave:** Pregunta oficial #72 (TAI LI 2025 extraordinario). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
7. **[2025]** Señale la respuesta correcta con respecto a CG-NAT:
   - **Respuesta correcta:** Es una solución de los operadores que hace que muchos clientes se conecten a Internet utilizando la misma dirección IPv4.
   - **Clave:** Pregunta oficial #73 (TAI LI 2025 extraordinario). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
8. **[2025]** De entre las siguientes direcciones IPv4, ¿cuál es la que pertenece a la Clase A?
   - **Respuesta correcta:** 2.17.39.162
   - **Clave:** Pregunta oficial #74 (TAI LI 2025 extraordinario). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
9. **[2025]** ¿Qué protocolo usa por defecto el puerto TCP/23?
   - **Respuesta correcta:** TELNET.
   - **Clave:** Pregunta oficial #75 (TAI LI 2025 extraordinario). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
10. **[2025]** Señale cuál es un estándar que especifica un conjunto de protocolos que proporcionan medidas de seguridad para la protección de los datos en la capa de enlace de redes de área local tipo Ethernet, conocido como MAC Security:
   - **Respuesta correcta:** IEEE 802.1AE
   - **Clave:** Pregunta de reserva #3 (TAI LI 2025 extraordinario). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
11. **[2024]** ¿Qué protocolo hay que utilizar para obtener una dirección física a partir de una dirección lógica?
   - **Respuesta correcta:** ARP.
   - **Clave:** Pregunta oficial #58 (TAI LI 2024 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
12. **[2024]** ¿Cuál de las siguientes respuestas es correcta respecto al modelo OSI de ISO?
   - **Respuesta correcta:** La versión actual del estándar OSI es la ISO/IEC 7498-1:1994.
   - **Clave:** Pregunta oficial #72 (TAI LI 2024 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
13. **[2024]** ¿Cuál es la respuesta correcta con respecto modelo TCP/IP?
   - **Respuesta correcta:** ICMP es un protocolo de la capa de Internet.
   - **Clave:** Pregunta oficial #73 (TAI LI 2024 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
14. **[2024]** Relativa al direccionamiento IPv4, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
   - **Clave:** Pregunta oficial #74 (TAI LI 2024 modelo A). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
15. **[2023]** ¿Cuál de estos equipos de interconexión trabaja a nivel de red (nivel 3 del modelo OSI)?
   - **Respuesta correcta:** Enrutadores (Routers).
   - **Clave:** Pregunta oficial #71 (TAI LI 2023 (OEP 2020-2022)). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
16. **[2023]** ¿Cuál es el prefijo de dirección de Multicast en IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** Pregunta oficial #73 (TAI LI 2023 (OEP 2020-2022)). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
17. **[2023]** Seleccione la respuesta correcta sobre los niveles y servicios del modelo OSI:
   - **Respuesta correcta:** Un servicio confirmado utiliza las 4 primitivas de comunicación entre capas: Request, Indication, Response, Confirm.
   - **Clave:** Pregunta oficial #74 (TAI LI 2023 (OEP 2020-2022)). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
18. **[2019]** ¿Cuál es el prefijo para las direcciones multicast en el protocolo IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** Pregunta oficial #72 (TAI LI 2019). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).
19. **[2019]** De los siguientes protocolos de enrutamiento, ¿cuál utiliza un algoritmo de vector de distancia?
   - **Respuesta correcta:** IGRP
   - **Clave:** Pregunta oficial #73 (TAI LI 2019). Clave: respuesta oficial verificada «IGRP» (repasar Tema IV.7 en el Manual).
20. **[2019]** En relación a TCP y UDP indique cuál de las siguientes características NO es correcta:
   - **Respuesta correcta:** UDP obliga al nivel de red a verificar que el envío es correcto.
   - **Clave:** Pregunta oficial #80 (TAI LI 2019). Clave: OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16).

## Tema IV.8: Internet, HTTP, HTTPS y SSL/TLS
**Frecuencia en exámenes INAP:** Alto (códigos HTTP, HTTP/2-3, TLS 1.3 y cabeceras de seguridad)

Funcionamiento del protocolo HTTP en sus versiones 1.1, 2 y 3, códigos de respuesta, cifrado TLS 1.2/1.3 y endurecimiento web.

### Normativa y referencias oficiales
- RFC 9110 (HTTP), RFC 9114 (HTTP/3) y RFC 8446 (TLS 1.3) (https://www.ietf.org/)

### 1. Versiones HTTP, códigos de estado y TLS
HTTP trabaja en el puerto 80 y HTTPS en el 443.

| Tema | Detalles clave |
| --- | --- |
| Versiones HTTP | HTTP/1.1 (texto plano sobre TCP) · HTTP/2 (binario, multiplexación en 1 conexión TCP) · HTTP/3 (sobre QUIC/UDP, reduce latencia) |
| Códigos de estado | 200 OK · 201 Created · 301 Redirección permanente · 302 Temporal · 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 500 Error interno · 502 Bad Gateway · 503 Service Unavailable |
| SSL / TLS | SSL 2.0/3.0 y TLS 1.0/1.1 obsoletos. Usar TLS 1.2 o TLS 1.3 (elimina cifrados débiles y RSA estático, exige Perfect Forward Secrecy, handshake 1-RTT) |
| Cabeceras de seguridad | HSTS (Strict-Transport-Security: obliga a usar siempre HTTPS), CSP (Content-Security-Policy: mitiga XSS), X-Frame-Options, Secure/HttpOnly/SameSite en cookies |

### Trampas típicas del tribunal INAP
- HTTP/3 funciona sobre QUIC (UDP), NO sobre TCP.
- 401 = no autenticado (Unauthorized); 403 = autenticado pero sin permiso (Forbidden).

### Preguntas oficiales reales INAP 2019-2025 (9 preguntas)
1. **[2025]** Según la categorización habitual de métodos HTTP, ¿cuál de los siguientes métodos es idempotente pero NO seguro?
   - **Respuesta correcta:** PUT
   - **Clave:** Pregunta oficial #51 (TAI LI 2025 modelo A). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
2. **[2025]** En una interacción cliente-servidor mediante HTTP, ¿qué clase de códigos de estado indican que se ha producido un error por parte del cliente?
   - **Respuesta correcta:** Códigos 4xx
   - **Clave:** Pregunta oficial #76 (TAI LI 2025 modelo A). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
3. **[2025]** En el desarrollo de una aplicación web segura con HTTPS, ¿cuál es el propósito técnico del atributo "HttpOnly" en una cabecera "Set-Cookie"?
   - **Respuesta correcta:** Impide que los scripts del lado del cliente accedan a la cookie, mitigando ataques XSS.
   - **Clave:** Pregunta oficial #76 (TAI LI 2025 extraordinario). Clave: Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite.
4. **[2024]** ¿Qué código de respuesta HTTP se devuelve si el usuario que hace la petición NO tiene autorización para obtener la información?
   - **Respuesta correcta:** 403
   - **Clave:** Pregunta oficial #75 (TAI LI 2024 modelo A). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
5. **[2024]** Indique la respuesta correcta sobre el IETF (Internet Engineering Task Force):
   - **Respuesta correcta:** Es un organismo creador de estándares en Internet.
   - **Clave:** Pregunta oficial #76 (TAI LI 2024 modelo A). Clave: respuesta oficial verificada «Es un organismo creador de estándares en Internet.» (repasar Tema IV.4 en el Manual).
6. **[2023]** ¿Qué parte de un certificado de sitio web necesita un navegador para establecer una conexión segura HTTPS?
   - **Respuesta correcta:** La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.
   - **Clave:** Pregunta oficial #76 (TAI LI 2023 (OEP 2020-2022)). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
7. **[2019]** ¿Cuál es la última versión estable del protocolo TLS?
   - **Respuesta correcta:** TLS 1.3
   - **Clave:** Pregunta oficial #68 (TAI LI 2019). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
8. **[2019]** En el protocolo HTTP, el código de error que indica que el servicio no está disponible es el:
   - **Respuesta correcta:** 503
   - **Clave:** Pregunta oficial #74 (TAI LI 2019). Clave: Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado.
9. **[2019]** ¿Cuál de los siguientes registros DNS proporciona información sobre las características básicas del dominio y de la zona en la que se encuentra?
   - **Respuesta correcta:** SOA
   - **Clave:** Pregunta oficial #75 (TAI LI 2019). Clave: Adm. LAN: DHCP 67/68 (DORA), DNS 53, VLAN 802.1Q (requiere L3 inter-VLAN), SNMPv3 161/162, NTP 123, 802.1X+RADIUS.

## Tema IV.9: Seguridad perimetral, acceso remoto y VPN
**Frecuencia en exámenes INAP:** Alto (DMZ, firewalls, IDS/IPS, IPsec y acceso remoto seguro)

Diseño de perímetros seguros con DMZ, tipos de cortafuegos, detección/prevención de intrusiones y túneles VPN para sedes y teletrabajo.

### Normativa y referencias oficiales
- Arquitecturas perimetrales y VPN (IPsec RFC 4301, WireGuard) (https://www.ietf.org/)

### 1. Perímetro, Cortafuegos, IDS/IPS y VPN
Arquitectura estándar en la AGE y en los supuestos prácticos de Sistemas.

| Componente | Funcionamiento y diferencia clave |
| --- | --- |
| DMZ (Zona Desmilitarizada) | Subred perimetral entre Internet y la red interna que aloja servicios expuestos (web, proxy inverso, correo) |
| Cortafuegos (Firewall) | Stateless (filtra paquete a paquete) · Stateful (mantiene tabla de estado de conexiones) · NGFW (inspección L7/aplicación) · WAF (protege apps HTTP/HTTPS frente a OWASP) |
| IDS vs. IPS | IDS (pasivo: detecta y alerta sin cortar) · IPS (en línea: detecta y BLOQUEA tráfico malicioso automáticamente) |
| IPsec | AH (autenticación e integridad, sin cifrado) · ESP (cifrado + autenticación). Modo Transporte (solo carga útil, extremo a extremo) vs. Modo Túnel (encapsula paquete IP completo, VPN sitio a sitio) |
| Acceso remoto seguro | VPN (IPsec, TLS/SSL VPN, WireGuard) + MFA; administración por SSH (TCP 22) o bastión. Nunca exponer Telnet (23) ni RDP (3389) directo a Internet |

### Trampas típicas del tribunal INAP
- IPsec en modo TÚNEL encapsula el paquete IP completo (VPN sitio a sitio); modo TRANSPORTE solo protege la carga útil.
- Un IDS alerta pero NO bloquea; el que bloquea en línea es el IPS.

### Preguntas oficiales reales INAP 2019-2025 (7 preguntas)
1. **[2025]** Dentro de las amenazas dirigidas al puesto del usuario, ¿en qué consiste la técnica de "Pharming" para la obtención ilícita de credenciales?
   - **Respuesta correcta:** En la alteración del proceso de resolución de nombres (fichero hosts o caché DNS) para redirigir al usuario a una página web falsa, incluso si este escribe la dirección correcta en el navegador.
   - **Clave:** Pregunta oficial #77 (TAI LI 2025 modelo A). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.
2. **[2025]** En el diseño de una arquitectura de red segura, ¿qué configuración perimetral permite aislar los servidores que ofrecen servicios al exterior, impidiendo que una intrusión en estos comprometa directamente la red interna?
   - **Respuesta correcta:** La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.
   - **Clave:** Pregunta oficial #78 (TAI LI 2025 modelo A). Clave: Perímetro/VPN: DMZ aísla servicios públicos; IDS alerta, IPS bloquea; IPsec túnel encapsula paquete IP completo (sitio a sitio); SSH puerto 22.
3. **[2025]** Según las recomendaciones del CCN-CERT sobre seguridad en redes privadas virtuales, ¿qué nombre recibe el túnel de red seguro que opera en la capa de red y que se implementa como un kernel de interfaz virtual de red para Linux?
   - **Respuesta correcta:** WireGuard.
   - **Clave:** Pregunta oficial #77 (TAI LI 2025 extraordinario). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
4. **[2024]** ¿Cuál es un tipo de panel de una pantalla LCD?
   - **Respuesta correcta:** IPS (In-Plane Switching).
   - **Clave:** Pregunta de reserva #2 (TAI LI 2024 modelo A). Clave: Perímetro/VPN: DMZ aísla servicios públicos; IDS alerta, IPS bloquea; IPsec túnel encapsula paquete IP completo (sitio a sitio); SSH puerto 22.
5. **[2023]** ¿Qué es un portal cautivo?
   - **Respuesta correcta:** Una página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica.
   - **Clave:** Pregunta oficial #77 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial verificada «Una página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica.» (repasar Tema III.8 en el Manual).
6. **[2023]** Entre los protocolos que puede usar una VPN para proporcionar cifrado NO se encuentra:
   - **Respuesta correcta:** KSEC 1.1
   - **Clave:** Pregunta oficial #78 (TAI LI 2023 (OEP 2020-2022)). Clave: Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT.
7. **[2019]** En relación con las VPN de nivel de enlace, ¿cuál de los siguientes protocolos NO se utiliza para la implementación de dicha VPN?
   - **Respuesta correcta:** P2TP (Point two Tunneling Protocol).
   - **Clave:** Pregunta oficial #78 (TAI LI 2019). Clave: Perímetro/VPN: DMZ aísla servicios públicos; IDS alerta, IPS bloquea; IPsec túnel encapsula paquete IP completo (sitio a sitio); SSH puerto 22.

## Tema IV.10: Redes locales: tipología, transmisión, acceso e interconexión
**Frecuencia en exámenes INAP:** Alto (Ethernet 802.3, switches, STP, topologías y VRRP/HSRP)

Topologías físicas y lógicas, estándares IEEE 802, conmutación en capa 2, prevención de bucles (STP) y alta disponibilidad de enlace/gateway.

### Normativa y referencias oficiales
- Familia IEEE 802 (802.3, 802.1D/w, 802.3ad) (https://standards.ieee.org/)

### 1. Estándares IEEE 802 y conmutación LAN
Tabla resumen de los estándares IEEE 802 más preguntados en el examen TAI.

| Estándar / Protocolo | Qué define |
| --- | --- |
| IEEE 802.3 | Ethernet (cableado LAN). Método clásico de acceso: CSMA/CD (en full-duplex con switches ya no hay colisiones) |
| IEEE 802.11 / 802.15 | 802.11 = Wi-Fi (WLAN) · 802.15 = WPAN (Bluetooth, Zigbee) |
| Switch (Capa 2) | Reenvía tramas según su tabla de direcciones MAC. Cada puerto es un dominio de colisión independiente (todos comparten dominio de difusión salvo VLAN) |
| STP / RSTP (802.1D / 802.1w) | Spanning Tree Protocol: evita bucles de capa 2 en redes conmutadas redundantes bloqueando enlaces redundantes |
| LACP (802.3ad) | Agregación de enlaces (EtherChannel/Port-Channel) para sumar ancho de banda y tolerancia a fallos |
| VRRP / HSRP | Alta disponibilidad de puerta de enlace (First Hop Redundancy): dos routers comparten una IP virtual de gateway |

### Trampas típicas del tribunal INAP
- Ethernet = 802.3 (CSMA/CD); Wi-Fi = 802.11 (CSMA/CA); Spanning Tree = 802.1D (STP) / 802.1w (RSTP).
- El switch decide el reenvío por dirección MAC (capa 2), no por IP.

### Preguntas oficiales reales INAP 2019-2025 (11 preguntas)
1. **[2025]** Dentro de la administración de seguridad en switches, ¿en qué consiste una dirección MAC de tipo "sticky"?
   - **Respuesta correcta:** Es una dirección aprendida dinámicamente que se convierte en parte de la configuración en ejecución y puede guardarse de forma permanente.
   - **Clave:** Pregunta oficial #67 (TAI LI 2025 modelo A). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
2. **[2025]** ¿Cuál es una función de los terminadores en una topología física de bus?
   - **Respuesta correcta:** Absorber la energía de la señal al final de la transmisión y evitar interferencias causadas por la reflexión de la señal.
   - **Clave:** Pregunta oficial #79 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «Absorber la energía de la señal al final de la transmisión y evitar interferencias causadas por la reflexión d» (repasar Tema IV.10 en el Manual).
3. **[2025]** El estándar IEEE 802.1Q es un estándar internacional para el etiquetado de VLANs (Virtual LANs) en redes Ethernet. ¿Qué campo de la cabecera 802.1Q (VLAN) permite definir 8 niveles de prioridad de tráfico (Class of Service)?
   - **Respuesta correcta:** PCP (Priority Code Point).
   - **Clave:** Pregunta oficial #80 (TAI LI 2025 modelo A). Clave: Adm. LAN: DHCP 67/68 (DORA), DNS 53, VLAN 802.1Q (requiere L3 inter-VLAN), SNMPv3 161/162, NTP 123, 802.1X+RADIUS.
4. **[2025]** ¿Qué especifica el estándar IEEE 802.3 dentro de la familia de normas IEEE 802?
   - **Respuesta correcta:** Los métodos de acceso y transmisión para redes Ethernet.
   - **Clave:** Pregunta oficial #78 (TAI LI 2025 extraordinario). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
5. **[2025]** En redes Ethernet, ¿qué velocidad agregada se asocia habitualmente al formato QSFP+?
   - **Respuesta correcta:** Admite velocidades de datos de hasta 40 Gbps.
   - **Clave:** Pregunta oficial #80 (TAI LI 2025 extraordinario). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
6. **[2024]** ¿Cuánta carga útil puede almacenar un jumboframe?
   - **Respuesta correcta:** 9.000 bytes.
   - **Clave:** Pregunta oficial #57 (TAI LI 2024 modelo A). Clave: respuesta oficial definitiva verificada «9.000 bytes.».
7. **[2024]** ¿Qué topología de red consiste en conectar todos los nodos directamente a un nodo central?
   - **Respuesta correcta:** Estrella.
   - **Clave:** Pregunta oficial #59 (TAI LI 2024 modelo A). Clave: BI/IA: OLTP=transaccional 3FN; OLAP=analítico multidimensional (tabla de hechos central en estrella); RAG=LLM + recuperación documental.
8. **[2024]** Indique la respuesta INCORRECTA respecto a PoE (Power over Ethernet):
   - **Respuesta correcta:** El último estándar de PoE activo es el IEEE 802.3at.
   - **Clave:** Pregunta oficial #65 (TAI LI 2024 modelo A). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
9. **[2024]** El protocolo de IEEE para Rapid Spanning Tree Protocol es:
   - **Respuesta correcta:** 802.1w.
   - **Clave:** Pregunta de reserva #3 (TAI LI 2024 modelo A). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
10. **[2023]** ¿Qué significa CSMA/CD?
   - **Respuesta correcta:** Acceso múltiple con detección de portadora y detección de colisiones.
   - **Clave:** Pregunta oficial #79 (TAI LI 2023 (OEP 2020-2022)). Clave: LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway.
11. **[2023]** ¿A qué se corresponden las siglas de Red SOHO?
   - **Respuesta correcta:** Small Office, Home Office.
   - **Clave:** Pregunta de reserva #1 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «Small Office, Home Office.».
