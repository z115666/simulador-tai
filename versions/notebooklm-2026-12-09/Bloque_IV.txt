# TAI 2027 · Bloque IV: Sistemas y Comunicaciones (Temas 1 a 10)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema IV.1: Administración del sistema operativo y del software de base; actualización, mantenimiento y reparación

Funciones del administrador de sistemas y software de base; administración de Linux (usuarios, permisos, procesos, servicios, paquetes, discos y LVM, red, registros, tareas y seguridad) y de Windows (herramientas, usuarios y grupos, Active Directory, directivas de grupo, PowerShell, servicios, IIS y registro de eventos); gestión de actualizaciones y parches; mantenimiento y reparación de sistemas.

### Ideas clave para el examen
- Linux: systemctl enable/start/status; journalctl -u servicio -n 50; ss -tulpn; ip route; chmod 755; /etc/passwd, /etc/shadow y /etc/fstab.
- Versión de RHEL: cat /etc/redhat-release (o /etc/os-release); núcleo: uname -r.
- Windows: sfc /scannow repara archivos de sistema; DISM /Online /Cleanup-Image /RestoreHealth repara la imagen; chkdsk /f /r el disco.
- Active Directory: bosque > árbol > dominio > unidades organizativas; GPO en orden LSDOU; directivas de contraseña específicas con objetos PSO.
- Replicación de controladores de dominio: repadmin /replsummary y dcdiag.

### Normativa y referencias oficiales
- Documentación de Windows Server (Microsoft Learn) (https://learn.microsoft.com/es-es/windows-server/)
- Red Hat Enterprise Linux · documentación (https://docs.redhat.com/es/documentation/red_hat_enterprise_linux/)
- Guías CCN-STIC de bastionado (series 500 y 600) (https://www.ccn-cert.cni.es/es/guias.html)

### 1. El administrador de sistemas y el software de base
- Software de base: sistema operativo, controladores, utilidades, intérpretes de órdenes, gestores de bases de datos, servidores de aplicaciones, middleware y herramientas de copia, monitorización y seguridad sobre los que funcionan las aplicaciones.
- Funciones del administrador: instalación y configuración, altas y bajas de usuarios y permisos, gestión de almacenamiento y copias, actualizaciones y parches, monitorización del rendimiento y la capacidad, gestión de incidencias y problemas, seguridad (bastionado, auditoría), documentación y automatización (scripts, infraestructura como código: Ansible, PowerShell DSC).
- Principios: mínimo privilegio (cuentas nominativas; uso de sudo o de cuentas administrativas separadas), trazabilidad de las acciones, gestión de cambios y entornos separados (desarrollo, preproducción y producción).

### 2. Linux: usuarios, permisos y procesos
| Tarea | Órdenes y ficheros |
| --- | --- |
| Usuarios y grupos | useradd / adduser, usermod (-aG grupo usuario), userdel, passwd, groupadd, id, who, last. Ficheros: /etc/passwd (cuentas), /etc/shadow (contraseñas cifradas), /etc/group |
| Privilegios | su (cambiar de usuario), sudo (ejecutar como root según /etc/sudoers, que se edita con visudo) |
| Permisos | chmod 750 fichero o chmod u+x script.sh (dar ejecución), chown usuario:grupo, chgrp, umask (permisos por defecto), ACL con setfacl/getfacl. Permisos especiales: SUID (4), SGID (2), sticky bit (1) |
| Ficheros y directorios | ls -l, cd, pwd, mkdir -p (crea también los directorios padre), cp -r, mv (mover y renombrar), rm -r, find / -name, locate, cat, less, tail -f, grep, ln -s (enlace simbólico) |
| Procesos | ps aux, top / htop, kill -15 PID (terminación ordenada, SIGTERM) o kill -9 PID (forzada, SIGKILL), pkill, nice / renice (prioridad), jobs, bg, fg, nohup |
| Sistema | uname -a (núcleo), hostnamectl, hostname -f (nombre completo FQDN), cat /etc/os-release o /etc/redhat-release (versión de la distribución), uptime, free -h (memoria), lscpu, lsblk, dmesg |

### 3. Linux: servicios, paquetes, almacenamiento y red
- Arranque: firmware (BIOS/UEFI) → gestor de arranque (GRUB2) → núcleo e initramfs → systemd (PID 1), que alcanza un objetivo (target): multi-user.target (antes nivel de ejecución 3) o graphical.target (5); rescue.target y emergency.target para reparación.
- Servicios con systemd: systemctl start | stop | restart | reload | status nginx; systemctl enable nginx (arranque automático; --now además lo inicia); systemctl list-units --type=service. Registros: journalctl -u nginx -n 50 (últimas 50 líneas), journalctl -f (en tiempo real), journalctl -b (arranque actual).
- Paquetes: Debian/Ubuntu: apt update (descarga la información de paquetes de todas las fuentes configuradas), apt upgrade, apt install, dpkg -i. RHEL/Fedora/Rocky: dnf (antes yum) install | update | remove, rpm -qa. Repositorios en /etc/apt/sources.list y /etc/yum.repos.d/.
- Discos y sistemas de ficheros: fdisk / parted / gdisk (particiones), mkfs.ext4 / mkfs.xfs (formatear), mount y /etc/fstab (montaje permanente), df -h (espacio por sistema de ficheros), du -sh (tamaño de directorios), fsck (comprobar y reparar un sistema de ficheros desmontado; xfs_repair en XFS), blkid.
- LVM (gestor de volúmenes lógicos): volúmenes físicos (pvcreate), grupos de volúmenes (vgcreate, vgextend) y volúmenes lógicos (lvcreate, lvextend -r -L +50G /dev/vg_datos/lv_contenido amplía el volumen y su sistema de ficheros). Permite ampliar en caliente e instantáneas.
- Red: ip addr, ip link, ip route (tabla de rutas; route -n y netstat -r en sistemas antiguos), ip route get 10.30.20.30 (ruta efectiva hacia un destino), ss -tulpn o netstat -tulpn (puertos en escucha), ping, traceroute / tracepath, dig y nslookup (DNS), nc -zv host puerto (comprobar conexión TCP), curl, nmcli (NetworkManager). Ficheros: /etc/hosts, /etc/resolv.conf, /etc/hostname. Rutas persistentes en la configuración de NetworkManager.
- Cortafuegos: firewalld (firewall-cmd --zone=public --list-services; --permanent --add-port=3306/tcp; --reload), nftables / iptables, ufw en Ubuntu.
- Registros: /var/log (messages o syslog, secure o auth.log con los accesos, dmesg), rsyslog y logrotate. Auditoría detallada con auditd (auditctl -w /etc/passwd -p wa).
- Tareas programadas: cron (crontab -e; formato minuto hora día-del-mes mes día-de-la-semana orden: 0 2 * * * /backup.sh se ejecuta a las 2:00 todos los días), anacron, at y temporizadores de systemd.
- Copias y compresión: tar -czvf copia.tar.gz /home/opositor/temas/ (crea y comprime con gzip), tar -xzvf (extrae), rsync -av (sincroniza), gzip, zip.
- Seguridad: SELinux (getenforce, setenforce, restorecon, contextos de seguridad: un error «permission denied» en un servicio puede deberse a SELinux), AppArmor (Ubuntu), SSH con claves y sin acceso de root.

### 4. Windows: herramientas y usuarios locales
| Herramienta | Uso |
| --- | --- |
| Administrador del servidor / Windows Admin Center | Roles y características, gestión centralizada |
| Consolas MMC | compmgmt.msc (administración de equipos), devmgmt.msc (dispositivos), diskmgmt.msc (discos), services.msc (servicios), eventvwr.msc (Visor de eventos: registros de Aplicación, Seguridad y Sistema), lusrmgr.msc (usuarios y grupos locales), gpedit.msc (directiva local), secpol.msc (directiva de seguridad local), taskschd.msc (tareas programadas), perfmon (rendimiento) |
| Símbolo del sistema | ipconfig /all, ipconfig /flushdns (vaciar la caché DNS), ipconfig /release /renew, ping, tracert, nslookup, netstat -ano, route print, arp -a / arp -d (borrar la caché ARP), hostname, systeminfo, tasklist, taskkill /PID n /F, net user, net localgroup Administradores (miembros del grupo de administradores locales), net accounts (directivas de cuentas y contraseñas locales), net start (servicios en ejecución), sc query, shutdown /r /t 0, robocopy C:\DirectorioA D:\DirectorioB /E (copia con subdirectorios, también vacíos), xcopy |
| PowerShell | Cmdlets verbo-sustantivo: Get-Service / Where-Object Status -eq Running, Restart-Service, Get-Process, Get-EventLog / Get-WinEvent, Get-NetIPAddress, Test-NetConnection host -Port 443, New-LocalUser, Get-ChildItem, Copy-Item, Invoke-Command (remoto), Get-Help. Comunicación remota con WinRM (Enter-PSSession) |
| Cortafuegos | wf.msc; netsh advfirewall show currentprofile / set currentprofile state on; New-NetFirewallRule -DisplayName "Puerto8443" -Direction Inbound -Protocol TCP -LocalPort 8443 -Action Allow |
| Registro | regedit; ramas HKEY_LOCAL_MACHINE y HKEY_CURRENT_USER; reg query / reg add |

### 5. Active Directory y directivas de grupo
- Active Directory Domain Services (AD DS): servicio de directorio de Windows Server que almacena información de usuarios, grupos, equipos y otros objetos y proporciona autenticación (Kerberos y NTLM) y autorización centralizadas. Se accede mediante LDAP y depende de DNS.
- Estructura lógica: bosque (límite de seguridad; uno o varios árboles con esquema y catálogo global comunes) > árbol > dominio (límite de administración y de replicación) > unidades organizativas (UO: contenedores para delegar administración y aplicar GPO). Estructura física: controladores de dominio y sitios (replicación entre sitios).
- Controladores de dominio (DC): contienen una copia del directorio y replican en modo multimaestro. Cinco roles FSMO: maestro de esquema y de nomenclatura de dominios (uno por bosque) y emulador de PDC, maestro RID y maestro de infraestructura (uno por dominio). Catálogo global: índice parcial de todos los objetos del bosque. DC de solo lectura (RODC) para sedes poco seguras.
- Instalación con PowerShell: Install-WindowsFeature AD-Domain-Services; Install-ADDSForest (nuevo bosque) o Install-ADDSDomainController (DC adicional en un dominio existente). Diagnóstico de replicación: repadmin /replsummary, repadmin /showrepl y dcdiag.
- Grupos: de seguridad o de distribución; ámbitos local de dominio, global y universal. Estrategia AGDLP: cuentas en grupos globales, estos en grupos locales de dominio, que reciben los permisos. Add-ADGroupMember -Identity Profesores -Members usuario; New-ADUser; Get-ADUser.
- Directivas de grupo (GPO): configuraciones de equipo y de usuario vinculadas a sitios, dominios o UO. Orden de aplicación LSDOU: Local, Sitio, Dominio y UO (la última aplicada prevalece, salvo «forzada» o bloqueo de herencia). Filtrado por grupos de seguridad y WMI. gpupdate /force aplica; gpresult /r o rsop.msc muestran el conjunto resultante de directivas (RSoP).
- Directiva de contraseñas: la del dominio se define en la Default Domain Policy; para aplicar directivas distintas a usuarios o grupos concretos se usan los objetos de configuración de contraseña (PSO, Password Settings Objects: directivas de contraseña específicas o fine-grained).
- Microsoft Entra ID (antes Azure AD): servicio de identidad en la nube; se sincroniza con AD local mediante Entra Connect (identidad híbrida).

### 6. Servicios de Internet Information Services (IIS) y otros servicios
- IIS: servidor web de Windows. Administración con inetmgr y con appcmd: appcmd add backup «nombre» crea una copia de la configuración y appcmd list backup lista las copias; appcmd restore backup restaura. iisreset reinicia IIS (iisreset /restart).
- Servicios de aplicaciones Java (Tomcat) en Linux: systemctl restart tomcat; en Windows como servicio: net stop/start o Restart-Service.
- Servidores web en Linux: Apache httpd (apachectl configtest) y Nginx (nginx -t comprueba la sintaxis; ficheros en /etc/nginx/).

### 7. Actualización: gestión de parches y versiones
- La gestión de parches es una medida obligatoria del ENS [op.exp.4 mantenimiento y actualizaciones de seguridad]: inventario, evaluación del riesgo, pruebas en preproducción, despliegue en ventanas de mantenimiento y verificación, con plan de marcha atrás.
- Windows: Windows Update, WSUS (servidor de actualizaciones local), Windows Update for Business, Microsoft Intune y Configuration Manager (MECM/SCCM). Actualizaciones de calidad (mensuales, «martes de parches», el segundo martes de cada mes) y de características (anuales). Fin de soporte de Windows 10: 14-10-2025 (con actualizaciones de seguridad extendidas de pago).
- Linux: repositorios oficiales o espejos internos, Red Hat Satellite, actualizaciones automáticas de seguridad (unattended-upgrades, dnf-automatic) y parcheo del núcleo en caliente (kpatch, Livepatch).
- Antes de actualizar: comprobar avisos de seguridad (CVE, boletines del fabricante y avisos del CCN-CERT), compatibilidad y copias de seguridad. Comprobar la versión del núcleo afectada por una vulnerabilidad: uname -r.
- Ciclo de vida del software: fin de soporte y obsolescencia son riesgos de seguridad; planificar migraciones.

### 8. Mantenimiento y reparación
| Tipo de mantenimiento | Objetivo |
| --- | --- |
| Correctivo | Reparar averías o errores una vez producidos |
| Preventivo | Evitar fallos con revisiones periódicas (limpieza, comprobación de discos, actualizaciones) |
| Predictivo | Anticipar fallos con monitorización (SMART de discos, temperaturas, tendencias) |
| Adaptativo y perfectivo o evolutivo | Adaptar a cambios del entorno y mejorar prestaciones o funcionalidades |

- Reparación en Windows: sfc /scannow (examina la integridad de los archivos protegidos del sistema y repara los dañados), DISM /Online /Cleanup-Image /ScanHealth y /RestoreHealth (repara el almacén de componentes de la imagen), chkdsk C: /f /r (errores del sistema de ficheros y sectores defectuosos), Entorno de recuperación de Windows (WinRE), Restaurar sistema, bootrec /fixmbr /fixboot /rebuildbcd, modo seguro, Visor de eventos y diagnóstico de memoria (mdsched).
- Reparación en Linux: arrancar en modo rescate o emergencia, fsck en sistemas de ficheros desmontados (errores en una partición como sda8: umount y fsck /dev/sda8), reinstalar GRUB, revisar journalctl y dmesg, y restaurar desde copias o instantáneas.
- Despliegue y reinstalación rápida de puestos: imágenes y despliegue automatizado (WDS/MDT, Windows Autopilot, Clonezilla, PXE), perfiles móviles y redirección de carpetas para no perder datos.
- Gestión de incidencias y problemas (ITIL): registro, clasificación, priorización (impacto y urgencia), diagnóstico, resolución y cierre; la gestión de problemas busca la causa raíz de incidencias repetidas. Base de datos de errores conocidos.

### Trampas típicas del tribunal INAP
- systemctl enable configura el arranque automático; no arranca el servicio ahora (para eso, start o enable --now).
- kill -15 pide la terminación ordenada; kill -9 la fuerza.
- mkdir -p crea los directorios intermedios necesarios.
- hostname -f muestra el nombre completo (FQDN) del equipo.
- sfc /scannow repara archivos protegidos del sistema; chkdsk repara el sistema de ficheros del disco.
- GPO: orden de aplicación Local, Sitio, Dominio, UO; prevalece la última.
- Directivas de contraseña distintas por grupo: PSO (no una segunda GPO de dominio).
- Los roles FSMO de esquema y de nomenclatura de dominios son únicos por BOSQUE.
- ipconfig /flushdns vacía la caché de resolución DNS; arp -d la caché de direcciones físicas.
- net localgroup Administradores lista los miembros del grupo local de administradores.

### Preguntas oficiales reales INAP 2019-2025 (18 preguntas)
1. **[2025]** En Linux, para ver en tiempo real el contenido de un fichero de registro a medida que crece, se puede usar el comando:
   - **Respuesta correcta:** tail -f
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) tail -f
2. **[2025]** Una tarea en el Crontab de Linux con la especificación de tiempo 0 5 8 11 * se ejecutará:
   - **Respuesta correcta:** A las 05:00 del día 8 de noviembre.
   - **Clave:** Pregunta oficial #61 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «A las 05:00 del día 8 de noviembre.» (repasar Tema IV.1 en el Manual).
3. **[2025]** Al administrar la seguridad de usuarios en Windows Server, ¿qué objeto de Directorio Activo (AD) permite aplicar políticas de contraseña diferentes a usuarios o grupos específicos dentro de un mismo dominio?
   - **Respuesta correcta:** Password Settings Object (PSO).
   - **Clave:** Pregunta oficial #66 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Password Settings Object (PSO).».
4. **[2024]** El comando sfc /scannow:
   - **Respuesta correcta:** Examina todos los archivos de sistema protegidos y reemplaza los archivos dañados con una copia en caché.
   - **Clave:** Pregunta oficial #56 (TAI LI 2024 modelo A). Clave: Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe.
5. **[2019]** En una distribución Linux, ¿qué directorio contiene, entre otros, los ficheros de configuración tanto a nivel de componentes del sistema operativo en sí, como de los programas y aplicaciones instaladas a posteriori?
   - **Respuesta correcta:** /etc
   - **Clave:** Pregunta oficial #31 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «/etc».
6. **[2019]** En los sistemas Linux, si se ejecuta el comando chmod 640 para modificar los permisos de un archivo, ¿qué permisos estoy asignando?
   - **Respuesta correcta:** Acceso de lectura y escritura al propietario, acceso de lectura al grupo, y ningún acceso al resto de usuarios.
   - **Clave:** Pregunta oficial #32 (TAI LI 2019). Clave: SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux.
7. **[2019]** En Linux, ¿cuál de las siguientes opciones utilizaría para conocer qué puertos tiene abiertos un servidor?
   - **Respuesta correcta:** nmap
   - **Clave:** Pregunta oficial #58 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «nmap».
8. **[2019]** En sistemas Debian, ¿cuál de los siguientes comandos permitiría descargar la información de los paquetes desde todas las fuentes configuradas?
   - **Respuesta correcta:** apt update
   - **Clave:** Pregunta oficial #59 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «apt update».
9. **[2019]** ¿Qué comando se debe ejecutar para mostrar un listado de los servicios en ejecución en un ordenador con sistema operativo Windows 10?
   - **Respuesta correcta:** Net start
   - **Clave:** Pregunta oficial #64 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Net start».
10. **[2018]** En Linux, ¿cuál de los siguientes comandos se debe utilizar para listar los ficheros contenidos en el archivo "fichero.tar"?
   - **Respuesta correcta:** tar tvf fichero.tar
   - **Clave:** tar -t lista el contenido; -x extrae y -c crea. v es modo detallado y f indica el fichero.
11. **[2018]** En Debian GNU/Linux, ¿cómo se puede obtener la versión de Linux instalada?
   - **Respuesta correcta:** lsb_release -a
   - **Clave:** lsb_release -a muestra toda la información de la distribución (también cat /etc/os-release).
12. **[2018]** En relación al framework PowerShell Core de administración y configuración de sistemas Windows, indique la afirmación correcta:
   - **Respuesta correcta:** Es un proyecto open source y se encuentra disponible para Linux y macOS.
   - **Clave:** PowerShell Core (PowerShell 7) es de código abierto y multiplataforma (Windows, Linux y macOS), y trabaja con objetos, no con texto.
13. **[2018]** Desde línea de comandos, en Windows 10, con los privilegios adecuados, ¿cómo podemos cambiar la contraseña de un usuario llamado pepe?
   - **Respuesta correcta:** net user pepe *
   - **Clave:** net user pepe * pide la nueva contraseña de forma interactiva sin mostrarla.
14. **[2019]** En los sistemas Linux, el comando pwd permite:
   - **Respuesta correcta:** Mostrar el nombre del directorio de trabajo actual.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Mostrar el nombre del directorio de trabajo actual.
15. **[2018]** En el lenguaje de script Powershell, indique qué comando (cmdlet) utilizaría si quisiera crear un alias de otro cmdlet:
   - **Respuesta correcta:** set-alias
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) set-alias
16. **[2018]** Indique cuál de las siguientes herramientas se utilizaría en caso de querer garantizar la confidencialidad de la información:
   - **Respuesta correcta:** Cifrado.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Cifrado.
17. **[2018]** En sistemas Linux, ¿qué comando muestra en pantalla por cada archivo el nombre de archivo, propietario y grupo, entre otra información?
   - **Respuesta correcta:** getfacl
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) getfacl
18. **[2018]** Indique cuál de los siguientes términos se corresponde con un servicio que permite a los administradores de tecnologías de la información implementar las actualizaciones de productos de Microsoft más recientes:
   - **Respuesta correcta:** WSUS
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) WSUS

## Tema IV.2: Administración de bases de datos; sistemas de almacenamiento y su virtualización; copias de seguridad y recuperación; virtualización de sistemas y puestos

Funciones del administrador de bases de datos (DBA): instalación, arquitectura de instancia, usuarios y seguridad, rendimiento, monitorización y copias (con ejemplos de Oracle, SQL Server, MySQL y PostgreSQL); almacenamiento DAS, NAS y SAN, protocolos, RAID, virtualización y aprovisionamiento; políticas de copia de seguridad y recuperación (tipos, regla 3-2-1, RPO/RTO, soportes, continuidad); y virtualización de servidores, contenedores frente a máquinas virtuales y escritorios virtuales (VDI).

### Ideas clave para el examen
- Copia completa, incremental (lo cambiado desde la última copia de cualquier tipo) y diferencial (desde la última completa). Restaurar una diferencial exige completa + última diferencial.
- Regla 3-2-1: 3 copias, 2 soportes distintos, 1 fuera de las instalaciones (y hoy, al menos una inmutable o desconectada).
- RPO: datos que se pueden perder (antigüedad de la última copia). RTO: tiempo máximo para recuperar el servicio.
- NAS: ficheros por red (NFS, SMB). SAN: bloques por red dedicada (Fibre Channel, iSCSI).
- Hipervisor tipo 1 (nativo: ESXi, Hyper-V, KVM) frente a tipo 2 (alojado: VirtualBox, VMware Workstation).

### Normativa y referencias oficiales
- Oracle Database Administrator’s Guide y RMAN (https://docs.oracle.com/en/database/oracle/oracle-database/)
- SNIA · diccionario de almacenamiento (https://www.snia.org/education/online-dictionary)
- CCN-STIC: medidas del ENS de copias de seguridad [mp.info.6] y continuidad [op.cont] (https://www.ccn-cert.cni.es/es/guias.html)

### 1. El administrador de bases de datos (DBA)
- Funciones: instalación y actualización del SGBD, creación de bases de datos y esquemas, gestión del almacenamiento (espacios de tablas, ficheros de datos), seguridad (usuarios, roles, privilegios, cifrado, auditoría), rendimiento (índices, estadísticas, planes de ejecución), copias de seguridad y recuperación, alta disponibilidad, monitorización y soporte a desarrollo.
- Arquitectura Oracle: instancia (memoria SGA y PGA y procesos de fondo: DBWn escribe los bloques, LGWR escribe el registro de rehacer, CKPT, SMON, PMON, ARCn archiva) y base de datos (ficheros de datos, ficheros de control, ficheros de registro de rehacer —redo log— en línea y archivados). Espacios de tablas (tablespaces) SYSTEM, SYSAUX, UNDO, TEMP y de usuario. Desde 12c, arquitectura multiinquilino (CDB contenedora con PDB conectables).
- SQL Server: instancias, bases de datos del sistema (master, model, msdb, tempdb), ficheros .mdf/.ndf (datos) y .ldf (registro de transacciones), modelos de recuperación (simple, completo y registro masivo), SQL Server Agent para trabajos. Puerto por defecto del motor: TCP 1433.
- MySQL/MariaDB: motor InnoDB (transaccional), puerto 3306, mysqldump para copias lógicas, registro binario (binlog) para replicación y recuperación a un punto en el tiempo. PostgreSQL: puerto 5432, pg_dump/pg_basebackup, registro WAL.
- Seguridad: usuarios con contraseñas robustas o autenticación integrada, roles, mínimo privilegio, cuentas por defecto deshabilitadas, cifrado transparente de datos (TDE) y en tránsito (TLS), auditoría de accesos y enmascaramiento de datos en entornos de prueba.
- Consultar sesiones y usuarios conectados: en Oracle, la vista V$SESSION (columnas USERNAME, MACHINE, PROGRAM); en MySQL, SHOW PROCESSLIST o information_schema.PROCESSLIST; en SQL Server, sys.dm_exec_sessions.
- Rendimiento: plan de ejecución (EXPLAIN PLAN), estadísticas del optimizador, índices adecuados, particionamiento, informes AWR (Oracle) y monitorización de esperas, bloqueos y consumo.
- Alta disponibilidad: replicación, clúster (Oracle RAC), Oracle Data Guard (base en espera), Always On (SQL Server), replicación nativa de PostgreSQL y MySQL.

### 2. Sistemas de almacenamiento
| Arquitectura | Acceso | Protocolos y características |
| --- | --- | --- |
| DAS (Direct Attached Storage) | Bloques, conectado directamente a un servidor | SATA, SAS, NVMe; sencillo, no compartido |
| NAS (Network Attached Storage) | Ficheros, por la red de datos (LAN) | NFS (Unix/Linux), SMB/CIFS (Windows); el NAS gestiona su propio sistema de ficheros |
| SAN (Storage Area Network) | Bloques, por una red dedicada de alta velocidad | Fibre Channel (FC, con conmutadores FC y direcciones WWN; zoning y LUN masking), iSCSI (SCSI sobre TCP/IP), FCoE, NVMe-oF. El servidor ve LUN como discos locales |
| Almacenamiento de objetos | Objetos con metadatos mediante API HTTP | Compatible con Amazon S3; muy escalable, ideal para copias, archivos y contenidos |
| Almacenamiento definido por software / hiperconvergencia (HCI) | Agrega los discos locales de varios servidores | VMware vSAN, Ceph, Nutanix, Storage Spaces Direct |

- RAID (tema II.2): 0 (bandas, sin redundancia), 1 (espejo), 5 (paridad distribuida, mínimo 3 discos, 1 fallo), 6 (doble paridad, mínimo 4, 2 fallos) y 10 (espejos en banda, mínimo 4 discos, capacidad útil 50 %). Discos de reserva activa (hot spare).
- Virtualización del almacenamiento: abstrae los recursos físicos en un conjunto común del que se asignan volúmenes lógicos. Técnicas: aprovisionamiento fino o thin provisioning (el volumen se presenta con su tamaño total pero solo consume el espacio realmente escrito; frente al aprovisionamiento grueso o thick), deduplicación (elimina bloques repetidos), compresión, instantáneas (snapshots), replicación síncrona (sin pérdida de datos, corta distancia) y asíncrona (larga distancia), escalonado automático por niveles (tiering: SSD frente a HDD).
- Sistemas de ficheros y volúmenes: LVM en Linux (tema IV.1), Espacios de almacenamiento en Windows, ZFS. Cuotas de disco.
- Monitorización de la capacidad: informes de ocupación (df, herramientas del fabricante), previsiones de crecimiento y alertas por umbral.

### 3. Políticas de copias de seguridad
| Tipo de copia | Qué copia | Ventajas e inconvenientes |
| --- | --- | --- |
| Completa (total) | Todos los datos seleccionados | Restauración más sencilla y rápida; más tiempo y espacio |
| Incremental | Lo modificado desde la última copia de CUALQUIER tipo | Copias más rápidas y pequeñas; la restauración necesita la completa y TODAS las incrementales posteriores |
| Diferencial | Lo modificado desde la última copia COMPLETA | Crece cada día; la restauración solo necesita la completa y la última diferencial |
| Sintética e incremental perpetua | Se construye una completa a partir de la anterior y las incrementales | Evita repetir copias completas |
| Instantánea (snapshot) | Imagen del estado en un instante (suele depender del almacenamiento original) | Muy rápida; NO sustituye a una copia en un soporte independiente |

- Regla 3-2-1: al menos 3 copias de los datos, en 2 tipos de soporte distintos y 1 de ellas fuera de las instalaciones. Evolución 3-2-1-1-0: una copia inmutable o desconectada (air gap) frente al ransomware y 0 errores en las pruebas de restauración.
- RPO (Recovery Point Objective): pérdida máxima de datos tolerable, determina la frecuencia de las copias. RTO (Recovery Time Objective): tiempo máximo hasta restablecer el servicio. Se fijan con el análisis de impacto en el negocio (BIA).
- Esquemas de rotación de soportes: abuelo-padre-hijo (GFS: diarias, semanales y mensuales) y torre de Hanoi. Política de retención según requisitos legales y de negocio.
- Soportes y destinos: cinta (LTO, con WORM y cifrado), disco, NAS, appliance de copia, almacenamiento de objetos inmutable y nube. Cifrado de las copias y custodia de las claves.
- Copias en caliente (con el sistema en servicio) o en frío (detenido); consistentes con la aplicación (VSS en Windows, modo copia de las bases de datos).
- Herramientas: Veeam, Commvault, Veritas NetBackup, Bacula, Bareos, Windows Server Backup, Azure Backup; para bases de datos, RMAN (Oracle), copias nativas de SQL Server (BACKUP DATABASE / LOG), mysqldump y pg_dump.
- Probar periódicamente la restauración es tan importante como hacer la copia. En el ENS, la medida [mp.info.6] exige copias de seguridad que permitan recuperar la información.

### 4. Recuperación y continuidad
- Oracle RMAN (Recovery Manager): copias completas e incrementales (niveles 0 y 1), copias en caliente con la base en modo ARCHIVELOG, catálogo de recuperación, validación y recuperación a un punto en el tiempo. Órdenes: BACKUP DATABASE PLUS ARCHIVELOG; RESTORE DATABASE; RECOVER DATABASE; LIST BACKUP; LIST SCRIPT NAMES (lista los scripts globales y locales almacenados). Exportación lógica con Data Pump (expdp/impdp).
- Recuperación ante una base de datos corrupta: restaurar la última copia completa y aplicar las incrementales o el registro de transacciones o redo archivado hasta el último punto consistente (recuperación hacia delante, roll forward).
- Plan de continuidad de negocio (PCN) y plan de recuperación ante desastres (DRP): CPD de respaldo (en frío, templado o en caliente), replicación entre sedes, procedimientos y pruebas periódicas. En el ENS: medidas [op.cont] de análisis de impacto, plan de continuidad, pruebas periódicas y medios alternativos. Norma ISO 22301 (gestión de la continuidad).
- Alta disponibilidad (evitar la parada) frente a recuperación (restablecer tras la parada): ambas se complementan.

### 5. Virtualización de sistemas
| Concepto | Descripción |
| --- | --- |
| Hipervisor tipo 1 (nativo o bare metal) | Se ejecuta directamente sobre el hardware: VMware ESXi, Microsoft Hyper-V, KVM, Xen, Proxmox VE. Uso en servidores |
| Hipervisor tipo 2 (alojado) | Se ejecuta como aplicación sobre un sistema operativo anfitrión: VirtualBox, VMware Workstation, Parallels |
| Virtualización completa, paravirtualización y asistida por hardware | El SO invitado no se modifica / se modifica para cooperar con el hipervisor / usa extensiones Intel VT-x y AMD-V |
| Gestión | VMware vCenter, System Center VMM, oVirt; migración en vivo (vMotion, Live Migration), alta disponibilidad (HA), balanceo de recursos (DRS), plantillas y clones, instantáneas |
| Contenedores | Virtualización a nivel de sistema operativo: comparten el núcleo del anfitrión, son más ligeros y arrancan en segundos; menor aislamiento que una máquina virtual (tema IV.3) |

- Ventajas: consolidación de servidores y ahorro, aislamiento, aprovisionamiento rápido, alta disponibilidad, recuperación más sencilla y entornos de prueba. Riesgos: punto único de fallo en el anfitrión, proliferación descontrolada de máquinas (VM sprawl) y seguridad del hipervisor.
- Formatos de disco virtual: VMDK (VMware), VHD/VHDX (Hyper-V), QCOW2 (KVM); formato de intercambio OVF/OVA.

### 6. Virtualización de puestos de trabajo
- VDI (Virtual Desktop Infrastructure): los escritorios se ejecutan como máquinas virtuales en el CPD y el usuario accede a ellos de forma remota desde cualquier dispositivo (clientes ligeros, portátiles, tabletas). Escritorios persistentes (cada usuario conserva el suyo) o no persistentes (se reinician limpios desde una imagen maestra; los datos del usuario se guardan en perfiles o almacenamiento externo).
- Ventajas: gestión y parcheo centralizados, los datos no salen del CPD (seguridad), facilita el teletrabajo y la continuidad. Inconvenientes: dependencia de la red, coste de infraestructura y licencias y complejidad.
- Productos: Citrix Virtual Apps and Desktops, VMware/Omnissa Horizon, Microsoft Remote Desktop Services (RDS: escritorios y aplicaciones remotas sobre sesiones compartidas) y Azure Virtual Desktop / Windows 365 (escritorio como servicio, DaaS).
- Virtualización de aplicaciones (App-V, ThinApp) y de perfiles de usuario (FSLogix). Protocolos de visualización: RDP, ICA/HDX y Blast/PCoIP.

### Trampas típicas del tribunal INAP
- Incremental = desde la última copia de cualquier tipo; diferencial = desde la última COMPLETA.
- Restaurar con incrementales exige la completa y todas las incrementales; con diferenciales, la completa y la última diferencial.
- Un snapshot NO es una copia de seguridad independiente.
- NAS comparte ficheros (NFS/SMB); SAN, bloques (FC/iSCSI).
- Thin provisioning asigna el espacio bajo demanda.
- RPO mide datos perdidos; RTO, tiempo de parada.
- RMAN es la herramienta de copia y recuperación de Oracle; LIST SCRIPT NAMES lista los scripts almacenados.
- Hyper-V y ESXi son hipervisores de tipo 1; VirtualBox, de tipo 2.
- Los contenedores comparten el núcleo del anfitrión; las máquinas virtuales tienen su propio sistema operativo.
- Puerto por defecto de SQL Server: 1433; MySQL: 3306; PostgreSQL: 5432; Oracle: 1521.

### Preguntas oficiales reales INAP 2019-2025 (29 preguntas)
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
14. **[2019]** En el contexto de la administración del almacenamiento, ¿qué es el "Thin Provisioning"?
   - **Respuesta correcta:** Es método de virtualización de almacenamiento que permite que el espacio se asigne de forma justa y puntual.
   - **Clave:** Pregunta oficial #60 (TAI LI 2019). Clave: respuesta oficial verificada «Es método de virtualización de almacenamiento que permite que el espacio se asigne de forma justa y puntual.» (repasar Tema IV.2 en el Manual).
15. **[2019]** En relación a los sistemas RAID, indique qué configuración permite acceso independiente con paridad distribuida:
   - **Respuesta correcta:** RAID 5
   - **Clave:** Pregunta oficial #61 (TAI LI 2019). Clave: Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal.
16. **[2018]** En relación al gestor de base de datos ORACLE, señale la correcta:
   - **Respuesta correcta:** Un tablespace es una unidad lógica de almacenamiento.
   - **Clave:** En Oracle un tablespace es una unidad lógica de almacenamiento formada por uno o varios datafiles; cada datafile pertenece a un único tablespace. La unidad mínima es el bloque.
17. **[2018]** En PostgreSQL 9.2, una vez conectado al terminal interactivo de PostgreSQL mediante el comando psql, ¿qué opción se puede ejecutar para obtener las bases de datos disponibles?
   - **Respuesta correcta:** \list
   - **Clave:** En psql, \list (o \l) lista las bases de datos. SHOW DATABASES es de MySQL.
18. **[2018]** De entre las siguientes, señale cuál es una ventaja de las instantáneas de Base de Datos (snapshot) en SQLSERVER:
   - **Respuesta correcta:** Permiten crear instantáneas de un momento temporal determinado permitiendo, entre otros, la generación de informes a partir de los datos contenidos en las mismas.
   - **Clave:** Una instantánea de base de datos de SQL Server es una vista estática y de solo lectura de la base de datos en un momento dado, útil, por ejemplo, para informes.
19. **[2018]** De las siguientes, ¿cuál es una solución de virtualización?
   - **Respuesta correcta:** PowerVM
   - **Clave:** PowerVM es la solución de virtualización de IBM para servidores Power. Roundcube es webmail y Mattermost, mensajería.
20. **[2018]** Señale la respuesta INCORRECTA con respecto a los sistemas RAID:
   - **Respuesta correcta:** RAID 0 es tolerante a fallos.
   - **Clave:** RAID 0 reparte datos sin redundancia: no tolera fallos.
21. **[2018]** En relación a la virtualización de escritorio, ¿qué opción NO es correcta?:
   - **Respuesta correcta:** VDI en modo no persistente cada usuario tiene su propia imagen de escritorio, que mantiene su configuración una vez cerrada la sesión.
   - **Clave:** En VDI no persistente el escritorio se descarta al cerrar la sesión; conservar la configuración es propio del modo persistente.
22. **[2022]** Señale la opción FALSA respecto a la virtualización del escritorio:
   - **Respuesta correcta:** Ofrece a los usuarios acceso remoto a escritorios completos, por lo que requiere acceder desde de un hardware potente para poder ejecutarlo.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Ofrece a los usuarios acceso remoto a escritorios completos, por lo que requiere acceder desde de un hardware potente para poder ejecutarlo.
23. **[2022]** Una copia de seguridad (backup) diferencial:
   - **Respuesta correcta:** Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.
24. **[2019]** En Linux, ¿cuál de las siguientes opciones utilizaría para conocer qué puertos tiene abiertos un servidor?
   - **Respuesta correcta:** nmap
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) nmap
25. **[2019]** ¿Cuál de los siguientes NO es un tipo de backup?
   - **Respuesta correcta:** Compartimental
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Compartimental
26. **[2019]** En relación a los sistemas RAID, indique qué configuración permite acceso independiente con paridad distribuida:
   - **Respuesta correcta:** RAID 5
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) RAID 5
27. **[2018]** Conforme a la Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas, las personas físicas que no estén obligadas a relacionarse a través de medios electrónicos con las Administraciones Públicas:
   - **Respuesta correcta:** Podrán elegir en todo momento si se comunican con las Administraciones Públicas para el ejercicio de sus derechos y obligaciones a través de medios electrónicos o no, y modificar el medio elegido en cualquier momento del procedimiento.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Podrán elegir en todo momento si se comunican con las Administraciones Públicas para el ejercicio de sus derechos y obligaciones a través de medios electrónicos o no, y modificar el medio elegido en cualquier momento del procedimiento.
28. **[2018]** En el contexto de la virtualización de sistemas, indique cuál de los siguientes hipervisores se comportaría como un programa más ejecutándose sobre el sistema operativo instalado sobre la máquina real:
   - **Respuesta correcta:** Hipervisor tipo 2.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Hipervisor tipo 2.
29. **[2018]** Seleccione, de entre los siguientes niveles de array de discos RAID, aquel que emplee códigos Hamming para la corrección de errores en disco:
   - **Respuesta correcta:** RAID 2
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) RAID 2

## Tema IV.3: Administración de servidores de correo electrónico y sus protocolos; contenedores y microservicios; cloud computing

Arquitectura del correo electrónico (MUA, MSA, MTA, MDA), protocolos SMTP, POP3 e IMAP y sus puertos, formato MIME, DNS y autenticación (SPF, DKIM, DMARC), seguridad y administración (Postfix, Exchange, Microsoft 365); contenedores (Docker: imágenes, contenedores, órdenes, registros) y orquestación (Kubernetes); microservicios; y cloud computing según el NIST (características, modelos de servicio y de despliegue), responsabilidad compartida, nube en la Administración y seguridad (ENS).

### Ideas clave para el examen
- SMTP 25 (entre servidores), 587 (envío autenticado con STARTTLS) y 465 (SMTPS). POP3 110/995. IMAP 143/993.
- Registro MX: indica el servidor de correo entrante de un dominio.
- SPF publica qué servidores pueden enviar por el dominio; DKIM firma los mensajes; DMARC fija la política y los informes.
- Docker: imagen (plantilla inmutable por capas) → contenedor (instancia en ejecución). docker pull, run, ps, stop, rm, images, logs, exec.
- Cloud (NIST): 5 características esenciales, 3 modelos de servicio (IaaS, PaaS, SaaS) y 4 de despliegue (pública, privada, comunitaria e híbrida).

### Normativa y referencias oficiales
- RFC 5321 (SMTP), RFC 9051 (IMAP4rev2), RFC 1939 (POP3) (https://www.rfc-editor.org/rfc/rfc5321)
- RFC 7208 (SPF), RFC 6376 (DKIM), RFC 7489 (DMARC) (https://www.rfc-editor.org/rfc/rfc7489)
- NIST SP 800-145 · definición de cloud computing (https://csrc.nist.gov/pubs/sp/800/145/final)
- Kubernetes · documentación (https://kubernetes.io/es/docs/home/)
- CCN-STIC 823 · utilización de servicios en la nube (https://www.ccn-cert.cni.es/es/guias.html)

### 1. Arquitectura del correo electrónico
| Componente | Función | Ejemplos |
| --- | --- | --- |
| MUA (agente de usuario) | Cliente para leer y redactar correo | Outlook, Thunderbird, Apple Mail, clientes web (webmail) |
| MSA (agente de envío) | Recibe el correo del cliente autenticado (puerto 587) | Parte del servidor de correo |
| MTA (agente de transferencia) | Encamina y transfiere el correo entre servidores mediante SMTP | Postfix, Sendmail, Exim, Microsoft Exchange |
| MDA (agente de entrega) | Deposita el mensaje en el buzón del destinatario | Dovecot (LDA/LMTP), procmail |
| Servidor de buzones | Ofrece acceso a los buzones mediante POP3 o IMAP | Dovecot, Exchange |

- Flujo: el MUA envía al MSA de su dominio por SMTP autenticado; el MTA consulta en el DNS el registro MX del dominio destino y entrega por SMTP (puerto 25) al MTA de destino; este lo entrega al MDA y el destinatario lo recupera con POP3 o IMAP (o webmail).
- Formato del mensaje (RFC 5322): cabeceras (From, To, Cc, Subject, Date, Message-ID, Received) y cuerpo. MIME (Multipurpose Internet Mail Extensions) permite adjuntos, texto no ASCII, HTML y varias partes (multipart), con tipos de contenido (Content-Type) y codificación Base64.
- Direcciones: parte local @ dominio. Listas de distribución y alias.

### 2. Protocolos de correo y puertos
| Protocolo | Función | Puertos |
| --- | --- | --- |
| SMTP (Simple Mail Transfer Protocol) | Envío y transferencia entre servidores. Órdenes: HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT. Extensiones ESMTP: STARTTLS, AUTH | 25 (servidor a servidor), 587 (envío del cliente con STARTTLS, submission), 465 (SMTPS, TLS implícito) |
| POP3 (Post Office Protocol v3) | Descarga los mensajes al cliente y normalmente los borra del servidor; acceso desde un único dispositivo | 110 / 995 (POP3S) |
| IMAP (Internet Message Access Protocol) | Gestiona los mensajes en el servidor (carpetas, estado de leído) y los sincroniza entre varios dispositivos | 143 / 993 (IMAPS) |
| Exchange ActiveSync, MAPI/HTTP y EWS | Protocolos propietarios de Microsoft para correo, calendario y contactos | 443 (HTTPS) |
| Microsoft Graph y OAuth 2.0 | Acceso moderno de aplicaciones a buzones de Microsoft 365 (la autenticación básica está retirada en Exchange Online) | 443 |

- Para que una aplicación envíe correo mediante Microsoft 365 se usa SMTP AUTH en smtp.office365.com:587 con STARTTLS, el conector SMTP del inquilino o, preferentemente, Microsoft Graph con OAuth 2.0.
- Cambio del saludo HELO/EHLO en Postfix: parámetro smtp_helo_name (por defecto, myhostname) en /etc/postfix/main.cf; el banner de bienvenida del servidor se configura con smtpd_banner.

### 3. DNS, autenticación y seguridad del correo
| Mecanismo | Funcionamiento |
| --- | --- |
| Registro MX | Indica los servidores de correo entrante de un dominio, con prioridad (menor valor = mayor preferencia) |
| Registro PTR (DNS inverso) | Asocia la IP del servidor emisor a su nombre; muchos receptores lo exigen |
| SPF (Sender Policy Framework) | Registro TXT con las IP o servidores autorizados a enviar correo del dominio (v=spf1 ip4:… include:… -all) |
| DKIM (DomainKeys Identified Mail) | El servidor emisor firma criptográficamente el mensaje; la clave pública se publica en DNS (selector._domainkey) |
| DMARC | Política del dominio ante fallos de SPF o DKIM (p=none, quarantine o reject), alineación con el remitente visible e informes |
| MTA-STS y DANE | Obligan a usar TLS entre servidores; BIMI muestra el logotipo del remitente verificado |

- Amenazas: correo no deseado (spam), suplantación (spoofing), phishing, malware en adjuntos, compromiso del correo corporativo (BEC) y uso del servidor como relé abierto (open relay).
- Medidas: pasarelas antispam y antimalware, listas negras (RBL) y grises (greylisting), análisis de adjuntos en entorno aislado (sandbox), cifrado TLS en el transporte, cifrado y firma de extremo a extremo con S/MIME (certificados X.509) o PGP, autenticación multifactor de los buzones, prohibición del reenvío automático externo y concienciación.
- Administración: cuotas de buzón, retención y archivado, copias, registros de seguimiento de mensajes (message trace), certificados y monitorización de colas (en Postfix: postqueue -p, mailq).

### 4. Contenedores: Docker
| Orden de Docker | Función |
| --- | --- |
| docker pull imagen | Descargar una imagen del registro (por ejemplo, de Docker Hub) |
| docker run -d -p 8080:80 --name web imagen | Crear y ejecutar un contenedor (en segundo plano y publicando un puerto) |
| docker ps / docker ps -a | Listar los contenedores en ejecución / todos, incluidos los detenidos |
| docker stop / start / restart / kill id | Detener ordenadamente / iniciar / reiniciar / detener inmediatamente |
| docker rm id / docker rmi imagen | Eliminar un contenedor / una imagen |
| docker images | Listar las imágenes locales |
| docker logs / exec -it id bash / inspect / stats | Ver registros / abrir una consola dentro / detalles / consumo de recursos |
| docker build -t nombre . | Construir una imagen a partir del Dockerfile |

- Contenedor: unidad ligera que empaqueta una aplicación con sus dependencias y se ejecuta aislada sobre el núcleo del sistema anfitrión mediante espacios de nombres (namespaces: aislamiento de procesos, red, sistema de ficheros) y grupos de control (cgroups: límites de CPU y memoria). Estándares OCI para imágenes y entornos de ejecución.
- Imagen: plantilla inmutable de solo lectura formada por capas, definida en un Dockerfile (FROM, RUN, COPY, ENV, EXPOSE, CMD, ENTRYPOINT). Contenedor: instancia en ejecución de una imagen con una capa de escritura.
- Registros de imágenes: Docker Hub, GitHub Container Registry, Harbor, registros de la nube. Etiquetas (tags) de versión: nginx:1.27.
- Volúmenes (persistencia de datos fuera del ciclo de vida del contenedor) y redes (bridge, host, overlay). Docker Compose define aplicaciones multicontenedor en un fichero YAML (docker compose up -d).
- Alternativas: Podman (sin demonio y sin root, en RHEL), containerd, CRI-O. Los contenedores Windows requieren un anfitrión Windows (o el aislamiento Hyper-V).
- Seguridad: imágenes mínimas y de origen confiable, análisis de vulnerabilidades (Trivy), no ejecutar como root, secretos fuera de la imagen, firmas de imágenes y límites de recursos.

### 5. Orquestación con Kubernetes
- Kubernetes (K8s), creado por Google y mantenido por la CNCF, automatiza el despliegue, escalado, autorreparación y balanceo de aplicaciones en contenedores sobre un clúster.
- Arquitectura: plano de control (kube-apiserver, etcd como almacén de estado, kube-scheduler, controller-manager) y nodos de trabajo (kubelet, kube-proxy y entorno de ejecución de contenedores).
- Objetos: Pod (unidad mínima de despliegue: uno o varios contenedores que comparten red y almacenamiento), ReplicaSet, Deployment (despliegues y actualizaciones progresivas), StatefulSet (aplicaciones con estado), DaemonSet, Job/CronJob, Service (ClusterIP, NodePort, LoadBalancer: punto de acceso estable), Ingress (enrutamiento HTTP), ConfigMap y Secret, PersistentVolume y PersistentVolumeClaim, Namespace.
- Escalado automático horizontal (HPA), RBAC para el control de acceso, políticas de red (NetworkPolicy). Herramientas: kubectl (kubectl get pods, apply -f, describe, logs), Helm (paquetes o charts). Distribuciones: OpenShift (Red Hat), Rancher, AKS, EKS y GKE.

### 6. Arquitectura de microservicios
- Aplicación compuesta por servicios pequeños y autónomos, organizados en torno a capacidades de negocio, desplegables de forma independiente y con su propia base de datos; se comunican mediante API ligeras (REST, gRPC) o mensajería (Kafka, RabbitMQ). Frente a la aplicación monolítica.
- Ventajas: escalado y despliegue independientes, tolerancia a fallos, libertad tecnológica y equipos autónomos. Inconvenientes: complejidad operativa, consistencia eventual de los datos, latencia de red, pruebas y trazabilidad más difíciles.
- Patrones: API Gateway (punto de entrada único), descubrimiento de servicios, circuit breaker (corta llamadas a un servicio que falla), base de datos por servicio, sagas (transacciones distribuidas compensables), CQRS, event sourcing, sidecar y service mesh (Istio, Linkerd: seguridad mTLS, observabilidad y control del tráfico).
- Composición de servicios: orquestación (un servicio central coordina el flujo) y coreografía (los servicios reaccionan a eventos sin un coordinador).
- Observabilidad: registros centralizados, métricas (Prometheus), trazas distribuidas (OpenTelemetry, Jaeger) y paneles (Grafana).

### 7. Cloud computing
El NIST (SP 800-145) define la computación en la nube como un modelo que permite el acceso ubicuo, cómodo y bajo demanda a un conjunto compartido de recursos informáticos configurables (redes, servidores, almacenamiento, aplicaciones y servicios) que pueden aprovisionarse y liberarse rápidamente con un esfuerzo mínimo de gestión.

| Modelo | Qué ofrece el proveedor | Qué gestiona el cliente | Ejemplos |
| --- | --- | --- | --- |
| IaaS (infraestructura) | Servidores virtuales, almacenamiento y redes | Sistema operativo, middleware, aplicaciones y datos | Amazon EC2, Azure Virtual Machines, Google Compute Engine |
| PaaS (plataforma) | Además, sistema operativo y entorno de ejecución | Aplicaciones y datos | Azure App Service, Google App Engine, Heroku, bases de datos gestionadas |
| SaaS (software) | La aplicación completa | Configuración y datos de uso | Microsoft 365, Google Workspace, Salesforce |
| Otros (XaaS) | FaaS o computación sin servidor (serverless: AWS Lambda, Azure Functions), CaaS (contenedores), DaaS (escritorios), BaaS (copias) | — | — |

- Cinco características esenciales: autoservicio bajo demanda, amplio acceso a la red, agrupación de recursos (multiinquilino), elasticidad rápida y servicio medido (pago por uso).
- Cuatro modelos de despliegue: nube pública (proveedor externo, recursos compartidos), privada (para una sola organización, propia o de terceros), comunitaria (compartida por organizaciones con intereses comunes, como las Administraciones) e híbrida (combinación de dos o más). Multinube: uso de varios proveedores.
- Modelo de responsabilidad compartida: el proveedor es responsable de la seguridad DE la nube (infraestructura física, hipervisor) y el cliente de la seguridad EN la nube (datos, identidades, configuración); la frontera depende de si es IaaS, PaaS o SaaS.
- En la Administración: Nube SARA (servicios en la nube de la Red SARA para las Administraciones), Estrategia de cloud de la AGE, servicios comunes en modo SaaS (GEISER, Notific@…). Los servicios en la nube que usen las AAPP deben cumplir el ENS (medida [op.nub.1] protección de servicios en la nube; guía CCN-STIC 823) y estar certificados en la categoría correspondiente; atención a la localización de los datos y a las transferencias internacionales (RGPD).
- Riesgos y buenas prácticas: dependencia del proveedor (lock-in) y portabilidad, configuraciones erróneas, gestión de identidades y claves, cifrado, copias fuera del proveedor, acuerdos de nivel de servicio (SLA) y estrategia de salida.

### Trampas típicas del tribunal INAP
- POP3 descarga (normalmente borrando del servidor); IMAP sincroniza y mantiene los mensajes en el servidor.
- IMAPS es el puerto 993; POP3S, 995; SMTP de envío autenticado, 587.
- El registro MX dirige el correo entrante; SPF es un registro TXT.
- DKIM firma; SPF autoriza IP; DMARC define la política.
- docker ps solo lista contenedores en ejecución; con -a, todos.
- docker stop detiene; docker rm elimina el contenedor; docker rmi elimina la imagen.
- El pod es la unidad mínima de despliegue en Kubernetes (no el contenedor).
- En SaaS el cliente no gestiona el sistema operativo ni la aplicación.
- Elasticidad rápida y servicio medido son características esenciales del NIST.
- Nube comunitaria: compartida por organizaciones con intereses comunes.

### Preguntas oficiales reales INAP 2019-2025 (26 preguntas)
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
12. **[2018]** ¿Cuál es el puerto por defecto usado por IMAP sobre TLS?
   - **Respuesta correcta:** 993
   - **Clave:** IMAP sobre TLS implícito (IMAPS) usa el puerto 993; POP3S usa el 995.
13. **[2018]** ¿Cuál de las siguientes opciones sobre el protocolo Exchange ActiveSync es FALSA?
   - **Respuesta correcta:** Consigue un mayor rendimiento gracias al empleo de JSON para la reducción del peso de los mensajes.
   - **Clave:** Exchange ActiveSync se basa en HTTP y en XML codificado en binario (WBXML), no en JSON.
14. **[2018]** En el protocolo de correo electrónico POP3, el comando que permite obtener información acerca del número de mensajes del servidor y lo que ocupan en total en bytes es:
   - **Respuesta correcta:** STAT
   - **Clave:** STAT devuelve el número de mensajes y el tamaño total; RETR recupera un mensaje.
15. **[2025]** ¿Qué comando de Docker permite crear e iniciar un nuevo contenedor, descargando la imagen si es necesario, y ejecutar en el contenedor un comando especificado?
   - **Respuesta correcta:** docker run
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) docker run
16. **[2025]** ¿Qué registro DNS permite a los propietarios de dominios firmar automáticamente los correos electrónicos de su dominio?
   - **Respuesta correcta:** DKIM.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) DKIM.
17. **[2024]** Indique cuál de los siguientes NO es un protocolo de acceso al correo electrónico:
   - **Respuesta correcta:** SNTP.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) SNTP.
18. **[2024]** Indique cuál NO es uno de los beneficios de la arquitectura de microservicios:
   - **Respuesta correcta:** El enfoque de diseño único, sin posibilidad de elegir la tecnología.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) El enfoque de diseño único, sin posibilidad de elegir la tecnología.
19. **[2022]** Señale la respuesta correcta acerca del concepto de Kubernetes:
   - **Respuesta correcta:** No provee ni adopta un sistema exhaustivo de mantenimiento, administración o corrección automática de errores.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) No provee ni adopta un sistema exhaustivo de mantenimiento, administración o corrección automática de errores.
20. **[2022]** ¿Cuál de los siguientes NO es un protocolo de correo electrónico?
   - **Respuesta correcta:** Outlook
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Outlook
21. **[2022]** En Linux, ¿qué es LXC?
   - **Respuesta correcta:** Es una tecnología de virtualización en el nivel de sistema operativo para Linux.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Es una tecnología de virtualización en el nivel de sistema operativo para Linux.
22. **[2019]** El protocolo SMTP es acrónimo de:
   - **Respuesta correcta:** Simple Mail Transfer Protocol.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Simple Mail Transfer Protocol.
23. **[2019]** Indique cuál de los siguientes es un protocolo orientado a la gestión de los dispositivos de una red:
   - **Respuesta correcta:** SNMP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) SNMP
24. **[2018]** ¿A qué se corresponden las siglas del protocolo IMAP?
   - **Respuesta correcta:** Internet Message Access Protocol.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Internet Message Access Protocol.
25. **[2018]** Seleccione entre los protocolos siguientes aquel que se emplea en el envío de correos electrónicos entre servidores de correo:
   - **Respuesta correcta:** SMTP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) SMTP
26. **[2018]** ¿Desde línea de comandos, en Windows 10, con los privilegios adecuados, cómo podemos cambiar la contraseña de un usuario llamado "pepe"?
   - **Respuesta correcta:** net user pepe *
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) net user pepe *

## Tema IV.4: Administración de redes de área local; gestión de usuarios y de dispositivos; monitorización y control de tráfico

Tareas de administración de una LAN; configuración de conmutadores (VLAN, troncales, seguridad de puertos) con ejemplos de Cisco IOS; servicios de red (DHCP, DNS, NTP) y control de acceso (802.1X, RADIUS, NAC); gestión de usuarios (directorio, LDAP, ciclo de vida de las identidades); gestión de dispositivos (inventario, MDM/UEM, modelos BYOD, COPE…); gestión de servicios TI (ITIL, mesa de ayuda); y monitorización y control del tráfico (SNMP, NetFlow, analizadores, herramientas, QoS).

### Ideas clave para el examen
- VLAN 802.1Q: segmentación lógica; puertos de acceso (una VLAN, sin etiquetar) y troncales (varias VLAN etiquetadas con 4 bytes; VLAN nativa sin etiquetar).
- DHCP: DORA (Discover, Offer, Request, Ack), UDP 67 (servidor) y 68 (cliente).
- SNMP: UDP 161 (consultas) y 162 (traps); MIB = conjunto de objetos (OID) gestionables; SNMPv3 añade autenticación y cifrado.
- 802.1X: suplicante (equipo), autenticador (switch o punto de acceso) y servidor de autenticación (RADIUS).
- MDM exclusivo de Apple: Jamf (con Apple Business Manager o Apple School Manager). ITSM: ITIL; herramientas GLPI, ServiceNow, OTRS.

### Normativa y referencias oficiales
- IEEE 802.1Q (VLAN) e IEEE 802.1X (control de acceso por puerto) (https://standards.ieee.org/)
- RFC 2131 (DHCP), RFC 3411 (SNMPv3) (https://www.rfc-editor.org/rfc/rfc2131)
- ITIL 4 · gestión de servicios (https://www.axelos.com/certifications/itil-service-management)

### 1. Tareas de administración de una red local
- Diseño y documentación (topología física y lógica, plan de direccionamiento IP, inventario de electrónica de red y de cableado), configuración y copia de configuraciones, gestión de cambios, actualización de firmware, seguridad (segmentación, control de acceso, bastionado), monitorización del rendimiento y la disponibilidad, resolución de incidencias y gestión de la capacidad.
- Modelo FCAPS de gestión de red (ISO): gestión de fallos, configuración, contabilidad (accounting), prestaciones (performance) y seguridad.
- Diseño jerárquico de la LAN corporativa: núcleo (core), distribución (enrutamiento entre VLAN, políticas) y acceso (conexión de los usuarios); en redes pequeñas, núcleo colapsado.
- Acceso a la gestión de equipos: consola, SSH (nunca Telnet), red de gestión separada (fuera de banda), autenticación centralizada (TACACS+ o RADIUS) y registro de las acciones.

### 2. Conmutación y VLAN
- VLAN (IEEE 802.1Q): divide una red física en varias redes lógicas independientes (dominios de difusión separados) por función o departamento (usuarios, servidores, voz, gestión, invitados). Mejora la seguridad y el rendimiento; la comunicación entre VLAN requiere un router o un conmutador de capa 3 (interfaz virtual SVI).
- Puerto de acceso: pertenece a una sola VLAN y transmite tramas sin etiquetar (equipos finales). Puerto troncal (trunk): transporta varias VLAN añadiendo a la trama Ethernet una etiqueta 802.1Q de 4 bytes (con el VLAN ID de 12 bits: hasta 4094 VLAN). La VLAN nativa viaja sin etiquetar.
- Cisco IOS: interface Gi0/1 → switchport mode access → switchport access vlan 10 (asigna el puerto a la VLAN 10; «switchport access vlan 1» lo deja en la VLAN por defecto); switchport mode trunk y switchport trunk allowed vlan 10,20 para troncales. SVI: interface vlan 10 → ip address 10.30.16.1 255.255.255.0 → no shutdown. show vlan brief, show interfaces trunk, show running-config, copy running-config startup-config.
- Seguridad de puertos (port security): limita las MAC permitidas en un puerto; con «sticky» el conmutador aprende dinámicamente la MAC conectada y la incorpora a la configuración como dirección segura. Acciones ante violación: protect, restrict o shutdown (err-disable).
- Otras protecciones: DHCP snooping (solo puertos de confianza responden DHCP), inspección dinámica de ARP (DAI), protección de BPDU y root guard para STP, desactivar puertos no usados y asignarlos a una VLAN sin uso.
- Redundancia: Spanning Tree (STP 802.1D, RSTP 802.1w, MSTP 802.1s; tema IV.10) y agregación de enlaces LACP (802.3ad/802.1AX).
- Autonegociación de velocidad y dúplex: si un dispositivo nuevo no negocia correctamente con Gigabit Ethernet, revisar cableado, dúplex y velocidad configurados en ambos extremos.

### 3. Servicios básicos de red
| Servicio | Funcionamiento y claves |
| --- | --- |
| DHCP | Asigna automáticamente IP, máscara, puerta de enlace, DNS y otros parámetros. Proceso DORA: Discover (difusión del cliente), Offer, Request y Acknowledge. UDP 67/68. Ámbitos, exclusiones, reservas por MAC y concesiones (lease). Agente de retransmisión (DHCP relay o ip helper-address) para servir a otras subredes |
| DNS | Resolución de nombres (tema IV.8): servidores internos (Active Directory integra DNS), reenviadores y zonas directas e inversas |
| NTP | Sincronización horaria (UDP 123); imprescindible para Kerberos, registros y certificados |
| Directorio (LDAP) | Base de identidades: Active Directory u OpenLDAP; LDAP 389, LDAPS 636 |
| Servidores de ficheros e impresión | Recursos compartidos SMB (445) o NFS (2049); colas de impresión (tema II.2) |

### 4. Gestión de usuarios y control de acceso a la red
- Gestión de identidades y accesos (IAM): ciclo de vida de los usuarios (alta, modificación, baja inmediata al cesar), cuentas nominativas, roles y grupos, mínimo privilegio, revisiones periódicas de permisos y segregación de funciones. Autenticación multifactor (exigida por el ENS para accesos remotos y privilegiados).
- Servicio de directorio centralizado (Active Directory, Entra ID, OpenLDAP) e inicio de sesión único (SSO con Kerberos, SAML u OpenID Connect).
- Control de acceso a la red por puerto IEEE 802.1X: el suplicante (equipo del usuario) se autentica ante el autenticador (conmutador o punto de acceso), que consulta a un servidor de autenticación RADIUS (Microsoft NPS, FreeRADIUS, Cisco ISE) mediante EAP (EAP-TLS con certificados, PEAP). Hasta autenticarse, el puerto solo deja pasar tráfico EAP. Permite asignar la VLAN dinámicamente.
- RADIUS (UDP 1812 autenticación y 1813 contabilidad): AAA (autenticación, autorización y contabilidad). TACACS+ (TCP 49): separa las tres funciones y cifra todo el paquete; habitual para administrar equipos de red.
- NAC (control de acceso a la red): comprueba además el estado de seguridad del equipo (antivirus, parches) antes de admitirlo, y lo aísla en una VLAN de cuarentena si no cumple. Portal cautivo para invitados.

### 5. Gestión de dispositivos
- Inventario y gestión de activos (CMDB): hardware y software, licencias, ubicación y responsable; herramientas como GLPI con su agente, OCS Inventory, Microsoft Intune o Configuration Manager. Es la primera medida de seguridad del ENS [op.exp.1 inventario de activos].
- Gestión de dispositivos móviles (MDM) y gestión unificada de puntos finales (UEM): inscripción, aplicación de configuraciones y restricciones, distribución de aplicaciones, cifrado, código de bloqueo, localización y borrado remoto. Productos: Microsoft Intune, Omnissa Workspace ONE, Ivanti, Jamf (exclusivo para dispositivos Apple: iPhone, iPad y Mac) y Google Endpoint Management.
- Inscripción automática: Apple Business Manager y Apple School Manager con inscripción automatizada de dispositivos (ADE), Android Enterprise (zero-touch) y Windows Autopilot.
- Modelos de uso: BYOD (Bring Your Own Device: el usuario usa su dispositivo personal para el trabajo; se separan los datos corporativos en un contenedor o perfil de trabajo), CYOD (el usuario elige entre un catálogo de la organización), COPE (dispositivo corporativo que permite uso personal) y COBO (corporativo de uso exclusivamente profesional).
- Gestión de aplicaciones móviles (MAM): protege los datos corporativos dentro de las aplicaciones sin gestionar todo el dispositivo.

### 6. Gestión de servicios TI: ITIL y mesa de ayuda
- ITIL (Information Technology Infrastructure Library): marco de buenas prácticas para la gestión de servicios TI (ITSM). ITIL 4 se basa en el sistema de valor del servicio, la cadena de valor y 34 prácticas (gestión de incidentes, problemas, cambios, peticiones de servicio, configuración, niveles de servicio, mesa de servicio, continuidad…). Norma relacionada: ISO/IEC 20000.
- Incidente: interrupción no planificada o reducción de la calidad de un servicio (objetivo: restaurar cuanto antes). Problema: causa de uno o más incidentes (objetivo: eliminar la causa raíz). Petición de servicio: solicitud estándar (alta de usuario, acceso). Cambio: modificación controlada (normales, estándar y de emergencia; comité CAB).
- Acuerdo de nivel de servicio (SLA) con el usuario, acuerdo de nivel operativo (OLA) interno y contratos de soporte (UC) con proveedores. Prioridad = impacto × urgencia.
- Herramientas ITSM: ServiceNow, GLPI, OTRS/Znuny, Jira Service Management, BMC Helix, Remedy. Control remoto de puestos para el soporte (tema IV.5).

### 7. Monitorización y control del tráfico
| Técnica | Descripción |
| --- | --- |
| SNMP | Protocolo de gestión: el gestor (NMS) consulta a los agentes de los dispositivos (GET, GETNEXT, GETBULK, SET; UDP 161) y estos envían notificaciones asíncronas (traps e informs; UDP 162). La MIB (Management Information Base) es el conjunto de objetos gestionables del dispositivo, identificados por OID en un árbol jerárquico. v1 y v2c usan comunidades en claro; v3 añade autenticación, integridad y cifrado (USM) |
| Flujos (NetFlow, sFlow, IPFIX) | Los routers exportan estadísticas de las conversaciones (origen, destino, puertos, bytes) para analizar quién consume el ancho de banda |
| Captura de paquetes | Analizadores como Wireshark y tcpdump (tcpdump -i eth0 port 443 -w captura.pcap); puertos espejo (SPAN) o TAP en los conmutadores |
| Registros (syslog) | Centralización de registros (UDP/TCP 514) en un servidor o SIEM |
| Monitorización de disponibilidad | Comprobaciones periódicas de equipos y servicios (ping, puertos, HTTP), alertas y paneles: Nagios (comandos check_http para vigilar una URL), Zabbix, PRTG, Icinga, LibreNMS, Prometheus con Grafana |
| Monitorización de la seguridad | IDS/IPS (Snort, Suricata), SIEM; en el sector público, sondas del CCN-CERT y la solución EMMA (visibilidad y control de la red) |

- Calidad de servicio (QoS): clasificación y marcado del tráfico (DSCP en IP, CoS 802.1p en Ethernet), colas con prioridad para voz y vídeo, limitación (policing) y conformado (shaping) del ancho de banda.
- Control del tráfico: listas de control de acceso (ACL) en routers y conmutadores de capa 3, cortafuegos internos entre segmentos, proxies web con filtrado de contenidos y limitación de ancho de banda por aplicación.
- Métricas de rendimiento: ancho de banda y utilización, latencia, variación de la latencia (jitter), pérdida de paquetes, errores en interfaces y disponibilidad.

### Trampas típicas del tribunal INAP
- Las VLAN separan dominios de DIFUSIÓN; para comunicar VLAN hace falta enrutamiento (capa 3).
- La etiqueta 802.1Q añade 4 bytes y solo se usa en enlaces troncales; la VLAN nativa no se etiqueta.
- «switchport access vlan 1» asigna el puerto de acceso a la VLAN 1.
- Port security «sticky» aprende las MAC dinámicamente y las guarda como seguras.
- SNMP usa UDP 161 para consultas y 162 para traps.
- La MIB es el conjunto de objetos (OID) disponibles en un dispositivo SNMP.
- En 802.1X el switch es el AUTENTICADOR; el servidor RADIUS autentica.
- BYOD: dispositivo PERSONAL usado para trabajar; COPE: corporativo con uso personal.
- Incidente ≠ problema: el problema es la causa de los incidentes.
- Jamf es la solución de gestión de dispositivos exclusiva para Apple.

### Preguntas oficiales reales INAP 2019-2025 (10 preguntas)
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
8. **[2018]** Señale la respuesta que refleja, de forma ordenada, la estructura jerárquica del Directorio Activo de Microsoft.
   - **Respuesta correcta:** Bosque, árbol, dominio, unidad organizativa.
   - **Clave:** Jerarquía de Active Directory: bosque, árbol, dominio y unidad organizativa.
9. **[2018]** Dentro del protocolo SNMP v3, ¿cómo se denomina a los mensajes no solicitados por el administrador SNMP que remiten los agentes cuando ocurre algún evento inesperado?
   - **Respuesta correcta:** Trap
   - **Clave:** Los traps son notificaciones no solicitadas que envía el agente al gestor ante un evento.
10. **[2019]** En el contexto de la gestión de dispositivos móviles, qué significan las siglas BYOD:
   - **Respuesta correcta:** Bring Your Own Device.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Bring Your Own Device.

## Tema IV.5: Seguridad de los sistemas de información: seguridad física y lógica, amenazas, criptografía y firma digital, infraestructura del CPD, gestión de incidencias y control remoto

Conceptos y dimensiones de la seguridad, análisis y gestión de riesgos (MAGERIT, PILAR), seguridad física y lógica, amenazas y ataques (malware, ingeniería social, ataques de red y de aplicación, APT), criptografía simétrica, asimétrica y funciones resumen, firma digital y PKI, infraestructura física del CPD (TIA-942, Uptime Tiers, energía, climatización, incendios), gestión de incidencias y ciberincidentes (CCN-CERT, LUCIA, notificación), herramientas del CCN y control remoto de puestos.

### Ideas clave para el examen
- Dimensiones: confidencialidad, integridad y disponibilidad (tríada CIA), más autenticidad y trazabilidad (ENS).
- Riesgo = probabilidad (amenaza que explota una vulnerabilidad) × impacto. MAGERIT es la metodología de la AGE; PILAR, su herramienta.
- Simétrica: misma clave (AES). Asimétrica: par de claves (RSA, ECC). Firma: se cifra el hash con la clave PRIVADA del firmante y se verifica con su PÚBLICA.
- TIA-942: cuatro niveles (Rated/Tier 1 a 4), de menor a mayor disponibilidad; el plenum forma parte del sistema de distribución del aire.
- Herramientas CCN: LUCIA (gestión de ciberincidentes), PILAR (riesgos), INES (estado de seguridad), CARMEN (detección de APT), EMMA (visibilidad de red), MARTA (análisis de malware), CLAUDIA y microCLAUDIA (puesto y ransomware).

### Normativa y referencias oficiales
- ISO/IEC 27001:2022 y 27002:2022 (https://www.iso.org/standard/27001)
- MAGERIT v3 (PAe) (https://administracionelectronica.gob.es/pae_Home/pae_Documentacion/pae_Metodolog/pae_Magerit.html)
- Soluciones del CCN-CERT (https://www.ccn-cert.cni.es/es/soluciones-seguridad.html)
- ANSI/TIA-942 · infraestructura de centros de datos (https://tiaonline.org/)
- Guía nacional de notificación y gestión de ciberincidentes (https://www.ccn-cert.cni.es/es/guias.html)

### 1. Conceptos básicos de seguridad
| Concepto | Definición |
| --- | --- |
| Confidencialidad | La información solo es accesible para quien está autorizado |
| Integridad | La información es exacta y completa y no ha sido alterada sin autorización |
| Disponibilidad | Los usuarios autorizados acceden a la información y a los servicios cuando lo necesitan |
| Autenticidad | Garantía de la identidad de quien interviene o del origen de los datos |
| Trazabilidad | Capacidad de saber quién hizo qué y cuándo |
| No repudio | Nadie puede negar haber enviado o recibido un mensaje (firma digital) |
| Activo | Recurso con valor para la organización: información, servicios, aplicaciones, equipos, soportes, instalaciones, personal |
| Amenaza / vulnerabilidad | Causa potencial de un incidente / debilidad que puede ser explotada por una amenaza |
| Riesgo | Estimación del grado de exposición a que una amenaza se materialice causando daños (probabilidad × impacto). Riesgo residual: el que queda tras aplicar salvaguardas |

- Análisis y gestión de riesgos: identificar activos y valorarlos, identificar amenazas, estimar el impacto y el riesgo, determinar salvaguardas y decidir el tratamiento (mitigar, transferir —seguro—, evitar o aceptar).
- MAGERIT v3 (Metodología de Análisis y Gestión de Riesgos de los Sistemas de Información) del Consejo Superior de Administración Electrónica; su herramienta es PILAR (CCN). Otras metodologías: ISO/IEC 27005, NIST SP 800-30, OCTAVE, CRAMM y EBIOS. Las metodologías de gestión de proyectos (como PRINCE2) no son de riesgos.
- Sistemas de gestión: ISO/IEC 27001 (requisitos del SGSI, certificable; ciclo de mejora continua) e ISO/IEC 27002 (93 controles en 4 temas: organizativos, de personas, físicos y tecnológicos). En el sector público, el ENS (tema I.8). Directiva NIS2 sobre ciberseguridad de entidades esenciales e importantes.

### 2. Seguridad física y lógica
- Seguridad física: protege instalaciones y equipos frente a accesos no autorizados, robos, daños y fenómenos ambientales. Perímetros y áreas seguras, control de acceso con tarjeta, PIN o biometría (autenticación de dos factores: algo que tienes y algo que sabes), registro de visitas, videovigilancia (circuito cerrado de televisión, cámaras IP en red separada), protección contra incendios, inundaciones y problemas eléctricos, y seguridad de los soportes (custodia, transporte y destrucción).
- Seguridad lógica: protege el software y los datos. Identificación y autenticación (algo que sé, algo que tengo, algo que soy; autenticación multifactor), control de acceso (modelos DAC discrecional, MAC obligatorio, RBAC basado en roles, ABAC basado en atributos), mínimo privilegio, cifrado, antimalware, cortafuegos, copias de seguridad, registros de auditoría y bastionado.
- Seguridad del personal: verificación en la contratación, deberes de confidencialidad, formación y concienciación, y gestión de bajas.

### 3. Amenazas y ataques
| Tipo | Ejemplos |
| --- | --- |
| Malware | Virus (se adjunta a ficheros y necesita ejecución), gusano (se propaga solo por la red), troyano (aparenta ser legítimo), ransomware (cifra los datos y pide rescate; hoy con doble extorsión), spyware, adware, keylogger, rootkit (oculta su presencia con privilegios), botnet (red de equipos zombis), puerta trasera (backdoor), cryptojacking, malware sin fichero (fileless) |
| Ingeniería social | Phishing (correo fraudulento), spear phishing (dirigido), whaling (a directivos), vishing (por llamada telefónica de voz), smishing (por SMS), pharming (redirección a una web falsa manipulando DNS o el fichero hosts, aunque el usuario escriba bien la dirección), fraude del CEO, pretexting, baiting (dispositivos USB infectados) |
| Ataques de red | Denegación de servicio (DoS) y distribuida (DDoS), hombre en el medio (MitM), suplantación ARP, IP (IP spoofing) y DNS, envenenamiento de caché DNS, escaneo de puertos, sniffing, secuestro de sesión |
| Ataques de aplicación | Inyección SQL, XSS, CSRF, desbordamiento de búfer, deserialización insegura (tema III.8) |
| Ataques a contraseñas | Fuerza bruta, diccionario, relleno de credenciales (credential stuffing), rociado de contraseñas (password spraying), tablas arcoíris |
| Amenazas persistentes avanzadas (APT) | Ataques dirigidos, sigilosos y prolongados, a menudo patrocinados por Estados; movimiento lateral y exfiltración |
| Amenazas internas y accidentales | Errores de los usuarios, fugas por empleados, fallos de hardware |

- Fases de un ataque (Cyber Kill Chain): reconocimiento, preparación del arma, entrega, explotación, instalación, mando y control y acciones sobre los objetivos. Marco MITRE ATT&CK de tácticas y técnicas.
- Fuentes de vulnerabilidades: CVE (identificadores públicos), NVD (base de datos de vulnerabilidades del NIST con puntuación CVSS), avisos del CCN-CERT e INCIBE-CERT. Vulnerabilidad de día cero (zero-day): sin parche disponible.
- Honeypot (señuelo): sistema trampa atractivo para los atacantes que permite detectar y estudiar sus técnicas; honeynet si es una red completa.

### 4. Criptografía
| Tipo | Funcionamiento | Algoritmos |
| --- | --- | --- |
| Simétrica (clave secreta) | La misma clave cifra y descifra; muy rápida; problema: distribuir la clave de forma segura | AES (128, 192 o 256 bits; el estándar actual), ChaCha20, 3DES y DES (obsoletos), Blowfish. Modos de operación: CBC, GCM (cifrado autenticado) |
| Asimétrica (clave pública) | Par de claves: pública (se difunde) y privada (secreta). Lo cifrado con una solo se descifra con la otra. Más lenta; resuelve la distribución de claves y permite la firma | RSA (2048 bits o más), criptografía de curva elíptica ECC (ECDSA para firma, ECDH para acuerdo de claves; claves más cortas con igual seguridad), Diffie-Hellman (intercambio de claves), ElGamal |
| Funciones resumen (hash) | Generan un resumen de longitud fija; unidireccionales y resistentes a colisiones. Garantizan la integridad | SHA-2 (SHA-256, SHA-512) y SHA-3; MD5 y SHA-1 están ROTOS y no deben usarse. HMAC: hash con clave (integridad y autenticidad) |
| Híbrida | Se cifra el mensaje con una clave simétrica de sesión y esta con la clave pública del destinatario | TLS, PGP, S/MIME |

- Confidencialidad con asimétrica: se cifra con la clave PÚBLICA del destinatario; solo él descifra con su privada.
- Criptografía poscuántica: algoritmos resistentes a ordenadores cuánticos estandarizados por el NIST en 2024 (ML-KEM, antes Kyber, y ML-DSA, antes Dilithium).
- El CCN publica la guía CCN-STIC 807 con los algoritmos y longitudes de clave aceptados en el ENS. Productos de cifrado cualificados: Catálogo de Productos y Servicios de Seguridad TIC (CPSTIC) del CCN.

### 5. Firma digital y PKI
- Proceso de firma: se calcula el hash del documento y se cifra con la clave PRIVADA del firmante; el resultado se adjunta al documento. Verificación: el receptor descifra la firma con la clave PÚBLICA del firmante, recalcula el hash y los compara. Garantiza autenticidad, integridad y no repudio, pero NO confidencialidad.
- Infraestructura de clave pública (PKI): Autoridad de Certificación (CA: emite y firma certificados), Autoridad de Registro (RA: verifica la identidad del solicitante), repositorios, servicios de validación (listas de revocación CRL y protocolo OCSP) y sellado de tiempo (TSA). Jerarquía de confianza: CA raíz → CA subordinadas → certificados finales.
- Certificado X.509 v3: titular, clave pública, emisor, número de serie, periodo de validez, usos de la clave, extensiones y firma de la CA.
- Formatos de firma avanzada: CAdES (CMS, binario), XAdES (XML), PAdES (PDF) y JAdES (JSON). AutoFirma (cliente de firma de la Administración) admite algoritmos de huella de la familia SHA-2 (SHA-256, SHA-384 y SHA-512); no admite MD5.
- Marco jurídico: eIDAS y Ley 6/2020 (tema I.6). Prestadores en España: FNMT-RCM (Ceres), Dirección General de la Policía (DNIe), Camerfirma, ANF, Izenpe, ACCV, entre otros.

### 6. Infraestructura física de un CPD
| Nivel (TIA-942 Rated / Uptime Tier) | Redundancia | Disponibilidad aproximada |
| --- | --- | --- |
| 1 · Básico | Sin componentes redundantes; una sola ruta (N) | 99,671 % (≈ 28,8 h de parada al año) |
| 2 · Componentes redundantes | Componentes redundantes (N+1) y una sola ruta | 99,741 % (≈ 22 h) |
| 3 · Mantenible en funcionamiento | N+1 y varias rutas de distribución (una activa): mantenimiento sin parada | 99,982 % (≈ 1,6 h) |
| 4 · Tolerante a fallos | 2N o 2(N+1): rutas activas simultáneas; soporta cualquier fallo único | 99,995 % (≈ 0,4 h) |

- Estándar ANSI/TIA-942 (revisión B): infraestructura de telecomunicaciones y diseño de centros de datos. Espacios: sala de entrada (ER), área de distribución principal (MDA), área de distribución horizontal (HDA), área de distribución de zona (ZDA) y área de distribución de equipos (EDA: donde se ubican los equipos finales, como servidores y almacenamiento, en racks).
- Plenum (TIA-942-B): compartimento al que se conectan uno o más conductos de aire y que forma parte del sistema de distribución del aire (por ejemplo, el espacio bajo el suelo técnico o sobre el falso techo). El cableado que lo atraviesa debe ser apto para plenum (baja emisión de humos).
- Energía: acometidas redundantes, sistemas de alimentación ininterrumpida (SAI/UPS: online de doble conversión, interactivos y offline), grupos electrógenos, PDU y cuadros eléctricos, toma de tierra. Eficiencia: PUE = energía total del CPD / energía de los equipos TI (ideal cercano a 1).
- Climatización: control de temperatura (18-27 °C recomendado por ASHRAE) y humedad; disposición de pasillos fríos y calientes con confinamiento; refrigeración de precisión (CRAC/CRAH), en fila o líquida.
- Protección contra incendios: detección temprana por aspiración (VESDA) y extinción por agentes gaseosos limpios (FM-200, Novec 1230, gases inertes) o agua nebulizada; nunca agua convencional sobre equipos en tensión.
- Otros: suelo técnico, control de acceso físico por capas (incluida la biometría), videovigilancia, detección de agua y monitorización ambiental (DCIM). Ubicación alejada de riesgos naturales e industriales.

### 7. Gestión de incidencias y ciberincidentes
- Ciberincidente: acción desarrollada a través de redes que puede afectar a la seguridad de los sistemas. Fases de la gestión: preparación, detección y análisis, contención, erradicación, recuperación y actividades posteriores (lecciones aprendidas). Conservar las evidencias (cadena de custodia) para el análisis forense.
- Clasificación por peligrosidad (bajo, medio, alto, muy alto y crítico) e impacto. La Guía nacional de notificación y gestión de ciberincidentes fija los equipos de referencia: CCN-CERT (sector público), INCIBE-CERT (ciudadanos y empresas) y ESPDEF-CERT (Defensa).
- Notificación: el ENS obliga a notificar al CCN-CERT los incidentes significativos; la NIS2 y su transposición fijan una alerta temprana en 24 horas, una notificación en 72 horas y un informe final en un mes para las entidades obligadas. Si afectan a datos personales, notificación a la AEPD en 72 horas (RGPD).
- Herramientas del CCN-CERT: LUCIA (gestión de ciberincidentes y ticketing de las entidades del ENS, federada con el CCN), PILAR (análisis de riesgos), INES (informe del estado de la seguridad), CARMEN (detección de amenazas persistentes avanzadas y movimiento lateral en el tráfico de red), EMMA (visibilidad y control de la red), MARTA (análisis avanzado de malware en entorno aislado), CLAUDIA y microCLAUDIA (protección del puesto y vacuna contra ransomware), REYES (ciberinteligencia) y sondas del Sistema de Alerta Temprana (SAT INET en la conexión a internet y SAT SARA en la Red SARA).
- Centro de operaciones de seguridad (SOC) y SIEM (correlación de eventos: Splunk, Elastic, Microsoft Sentinel, Wazuh); EDR/XDR en los puestos.

### 8. Control remoto de puestos de usuario
- Permite al personal de soporte ver y manejar el equipo del usuario a distancia para resolver incidencias, instalar software o formar. Herramientas: Asistencia rápida de Windows, Escritorio remoto (RDP, TCP 3389), Microsoft Intune Remote Help, TeamViewer, AnyDesk, VNC, ConnectWise, y las consolas de Configuration Manager; en Linux, SSH y VNC.
- Requisitos de seguridad: consentimiento o aviso al usuario, autenticación fuerte del técnico, canal cifrado, registro de las sesiones, mínimo privilegio, nunca exponer RDP directamente a internet (usar VPN o pasarela RD Gateway) y control de las herramientas autorizadas (las herramientas de acceso remoto no autorizadas son vector habitual de ataque).
- Control remoto masivo: despliegue de software y configuraciones con GPO, Intune, Configuration Manager, Ansible o PowerShell remoto (WinRM).

### Trampas típicas del tribunal INAP
- La firma digital se hace con la clave PRIVADA del firmante; el cifrado para un destinatario, con la PÚBLICA del destinatario.
- La firma digital no aporta confidencialidad.
- MD5 y SHA-1 no son seguros; SHA-256 sí.
- ECDSA es un algoritmo de firma con curvas elípticas.
- Vishing = llamada telefónica; smishing = SMS; pharming = redirección (DNS).
- Un gusano se propaga solo; un virus necesita un anfitrión y una acción.
- TIA-942: la zona donde están los servidores y el almacenamiento es la EDA.
- El plenum es un compartimento del sistema de distribución del aire, no un conductor ni un tipo de cable.
- LUCIA es la herramienta de gestión (ticketing) de ciberincidentes del CCN; PILAR, de análisis de riesgos.
- MAGERIT es una metodología de análisis de riesgos; PRINCE2 no lo es.

### Preguntas oficiales reales INAP 2019-2025 (49 preguntas)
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
   - **Respuesta correcta:** El barrido ("escaneo") de puertos es un ataque que trata de obtener información básica acerca de qué servicios se ofrecen en un determinado sistema, así como otros detalles técnicos del mismo.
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
21. **[2018]** Seleccione la respuesta adecuada respecto al uso de Bitlocker en Windows:
   - **Respuesta correcta:** Característica de protección de la información que ayuda a mitigar el acceso no autorizado a datos mejorando las protecciones de archivo y de sistema.
   - **Clave:** BitLocker es la característica de Windows que cifra volúmenes para impedir el acceso no autorizado a los datos.
22. **[2018]** La herramienta del CCN-CERT dedicada al análisis automatizado de ficheros que puedan tener un comportamiento malicioso se llama:
   - **Respuesta correcta:** MARTA
   - **Clave:** MARTA es la plataforma del CCN-CERT de análisis automatizado de ficheros sospechosos (sandbox).
23. **[2018]** ¿Cómo se llama la causa potencial de un incidente que puede causar daños a un sistema de información o a una organización?
   - **Respuesta correcta:** Amenaza
   - **Clave:** La amenaza es la causa potencial de un incidente; la vulnerabilidad es la debilidad que la amenaza puede explotar.
24. **[2025]** De acuerdo con el artículo 3 del Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique la opción correcta acerca del contenido accesible de sitios web y apps móviles:
   - **Respuesta correcta:** Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.
25. **[2025]** De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?
   - **Respuesta correcta:** Escáner de Iris + Huella dactilar.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Escáner de Iris + Huella dactilar.
26. **[2025]** Según el modelo de referencia para redes locales de la IEEE, la capa de enlace de datos se divide en dos subcapas. ¿Cuál de ellas se encarga de la sincronización de tramas, control de flujo y la detección de errores de transmisión independientemente del medio físico?
   - **Respuesta correcta:** Subcapa de Control de Enlace Lógico (LLC).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Subcapa de Control de Enlace Lógico (LLC).
27. **[2025]** De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:
   - **Respuesta correcta:** Usar frases cortas sin sentido.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Usar frases cortas sin sentido.
28. **[2025]** Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:
   - **Respuesta correcta:** EDA (Equipment Distribution Area).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) EDA (Equipment Distribution Area).
29. **[2025]** De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:
   - **Respuesta correcta:** 112 bits.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) 112 bits.
30. **[2024]** ¿Qué término hace referencia a la realización de un análisis estático del código fuente de una aplicación para identificar vulnerabilidades de seguridad antes de que se implemente en un entorno de producción real?
   - **Respuesta correcta:** SAST.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) SAST.
31. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Vishing.
32. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original porque optimiza el espacio de la información.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original porque optimiza el espacio de la información.
33. **[2024]** Indique la respuesta correcta sobre el instrumento para medir la eficiencia de los CPD, conocido como variable PUE (Power Usage Effectiveness):
   - **Respuesta correcta:** Sirve para comparar el total de energía consumida por el CPD con la cantidad de energía que realmente consume el equipamiento de TI (tecnologías de la información).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Sirve para comparar el total de energía consumida por el CPD con la cantidad de energía que realmente consume el equipamiento de TI (tecnologías de la información).
34. **[2024]** Indique la respuesta correcta sobre el significado del conjunto de códigos de respuesta 3xx del protocolo HTTP:
   - **Respuesta correcta:** Redirecciones: el cliente tiene que tomar una acción adicional para completar la petición.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Redirecciones: el cliente tiene que tomar una acción adicional para completar la petición.
35. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) EMMA.
36. **[2024]** La norma IEEE 802.11 se refiere a:
   - **Respuesta correcta:** Redes inalámbricas.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Redes inalámbricas.
37. **[2024]** La regla 3-2-1 de las copias de seguridad consiste en:
   - **Respuesta correcta:** Conservar 3 copias de los datos, en 2 medios diferentes con 1 copia almacenada en un lugar externo a la organización.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Conservar 3 copias de los datos, en 2 medios diferentes con 1 copia almacenada en un lugar externo a la organización.
38. **[2024]** Referente a la Infraestructura Convergente (CI), señale la respuesta correcta:
   - **Respuesta correcta:** Es una solución definida por hardware que combina cómputo, redes, almacenamiento, administración de sistemas y software en un paquete preconfigurado que funciona como un sistema singular.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Es una solución definida por hardware que combina cómputo, redes, almacenamiento, administración de sistemas y software en un paquete preconfigurado que funciona como un sistema singular.
39. **[2022]** Señale qué afirmación es correcta con respecto a las soluciones de Ciberseguridad proporcionadas por el Centro Criptológico Nacional (CCN):
   - **Respuesta correcta:** ELENA, Simulador de Técnicas de Cibervigilancia.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) ELENA, Simulador de Técnicas de Cibervigilancia.
40. **[2022]** Dentro de la topología de las redes de área local, aquella que se caracteriza por existir un enlace punto a punto directo entre los Equipos Terminal de Datos (DTE) vecinos que operan en un solo sentido, se denomina:
   - **Respuesta correcta:** Topología de anillo.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Topología de anillo.
41. **[2022]** Señale la respuesta INCORRECTA con respecto al ataque KRACK:
   - **Respuesta correcta:** Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.
42. **[2022]** ¿Cuál de las siguientes herramientas se utiliza para la detección y prevención de intrusiones (HIDS)?
   - **Respuesta correcta:** OSSEC
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) OSSEC
43. **[2019]** ¿Cuál de los siguientes protocolos está asociado al descubrimiento de servicios web?
   - **Respuesta correcta:** UDDI (Universal Description Discovery and Integration).
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) UDDI (Universal Description Discovery and Integration).
44. **[2019]** En relación a los riesgos de seguridad en aplicaciones, según OWASP, ¿qué tipo de fallo ocurre cuando datos no confiables son enviados a un intérprete como parte de un comando o consulta?
   - **Respuesta correcta:** Inyección.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Inyección.
45. **[2019]** ¿Qué tipo de ataque lleva a cabo el virus Ryuk?
   - **Respuesta correcta:** Ransomware
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Ransomware
46. **[2019]** ¿Cuál de los siguientes algoritmos de cifrado es de clave pública?
   - **Respuesta correcta:** RSA
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) RSA
47. **[2019]** ¿Cuál de las siguientes herramientas del CCN-CERT se utiliza para la detección de amenazas complejas en el puesto del usuario?
   - **Respuesta correcta:** CLAUDIA
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) CLAUDIA
48. **[2018]** ¿Cuál de los siguientes es un algoritmo de cifrado asimétrico?
   - **Respuesta correcta:** ElGamal
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) ElGamal
49. **[2018]** Según estándar ANSI/TIA 942, ¿a qué TIER debe corresponderse un CPD para cumplir con un grado de disponibilidad del 99,741%?
   - **Respuesta correcta:** TIER 2
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) TIER 2

## Tema IV.6: Comunicaciones: medios de transmisión, modos de comunicación, equipos terminales y de interconexión, redes de conmutación y de difusión, comunicaciones móviles e inalámbricas

Elementos de un sistema de comunicación, conceptos de señal (ancho de banda, velocidad, atenuación, ruido), modulación y multiplexación; medios guiados (par trenzado, coaxial, fibra óptica) y no guiados; modos de comunicación (símplex, semidúplex, dúplex; serie/paralelo; síncrona/asíncrona); equipos terminales y de interconexión; redes de conmutación de circuitos y de paquetes y redes de difusión; tecnologías de acceso (xDSL, FTTH); comunicaciones móviles (2G a 5G) e inalámbricas (Wi-Fi, Bluetooth y otras), su seguridad y la VoIP; organismos de normalización.

### Ideas clave para el examen
- Fibra monomodo: núcleo de ≈ 9 µm, láser, larga distancia. Multimodo: 50/62,5 µm, LED o VCSEL, corta distancia. La fibra es inmune a interferencias electromagnéticas.
- Conmutación de circuitos: camino dedicado durante toda la comunicación (telefonía clásica). Conmutación de paquetes: recursos compartidos (datagramas o circuitos virtuales).
- Wi-Fi 4 = 802.11n (2,4 y 5 GHz) · Wi-Fi 5 = 802.11ac (5 GHz) · Wi-Fi 6 = 802.11ax (2,4 y 5; 6E añade 6 GHz) · Wi-Fi 7 = 802.11be.
- Bluetooth: piconet (1 maestro y hasta 7 esclavos activos); scatternet = varias piconets interconectadas.
- Multiplexación: FDM (frecuencia), TDM (tiempo), WDM (longitud de onda, en fibra) y CDMA (por código: todos a la vez en la misma banda).

### Normativa y referencias oficiales
- ANSI/TIA-568 e ISO/IEC 11801 (cableado estructurado) (https://tiaonline.org/)
- IEEE 802.11 (Wi-Fi) e IEEE 802.15 (WPAN) (https://www.ieee802.org/11/)
- 3GPP (redes móviles 4G y 5G) (https://www.3gpp.org/)
- Unión Internacional de Telecomunicaciones (UIT) (https://www.itu.int/es/)

### 1. Fundamentos de la transmisión
- Sistema de comunicación: emisor, transmisor (adapta la señal), canal o medio, receptor y destino, con ruido e interferencias. Protocolo: reglas que rigen la comunicación.
- Señal analógica (continua) y digital (discreta). Parámetros: amplitud, frecuencia (Hz), fase y periodo. Ancho de banda: rango de frecuencias que transmite un medio (Hz) o, coloquialmente, la capacidad (bit/s).
- Velocidad de transmisión (bit/s) frente a velocidad de modulación (baudios: cambios de estado por segundo). Con n bits por símbolo, bit/s = baudios × n.
- Teorema de Nyquist: en un canal sin ruido, C = 2B · log₂ M (M niveles). Teorema de Shannon-Hartley: capacidad máxima de un canal con ruido, C = B · log₂ (1 + S/N).
- Perturbaciones: atenuación (pérdida de potencia con la distancia, en dB), distorsión, ruido térmico, diafonía (crosstalk entre pares) e interferencias electromagnéticas. Se compensan con amplificadores (analógico) y repetidores o regeneradores (digital).
- Modulación: adapta la señal al medio. Analógica: AM, FM, PM. Digital: ASK, FSK, PSK y QAM (combina amplitud y fase; usada en Wi-Fi, cable y 4G/5G). Codificación de línea en banda base: NRZ, Manchester (Ethernet 10 Mbit/s), 4B/5B, 8B/10B.
- Multiplexación: compartir un medio entre varias comunicaciones. FDM (por división de frecuencia), TDM (por división de tiempo: síncrona o estadística), WDM y DWDM (por longitud de onda en fibra), OFDM (subportadoras ortogonales: Wi-Fi, 4G, 5G, DSL) y CDMA (acceso múltiple por división de código: todos los usuarios transmiten a la vez en la misma banda con códigos ortogonales distintos; usado en 3G UMTS).

### 2. Medios de transmisión guiados
| Medio | Características | Usos |
| --- | --- | --- |
| Par trenzado UTP (sin apantallar) | Pares de cobre trenzados para reducir la diafonía; conector RJ-45; máximo 100 m por segmento en Ethernet | Cableado horizontal de las LAN |
| Par trenzado apantallado (F/UTP, S/FTP) | Pantalla global o por par: más inmunidad a interferencias | Entornos con ruido electromagnético, Cat 6A/7 |
| Categorías | Cat 5e (1 Gbit/s, 100 MHz), Cat 6 (1 Gbit/s; 10 Gbit/s hasta ≈ 55 m; 250 MHz), Cat 6A (10 Gbit/s a 100 m, 500 MHz), Cat 7/7A (600/1000 MHz), Cat 8 (25-40 Gbit/s hasta 30 m, 2000 MHz) | Según la velocidad requerida |
| Coaxial | Conductor central, dieléctrico, malla y cubierta; buen aislamiento | Televisión por cable (HFC), redes antiguas (10BASE2/10BASE5) |
| Fibra óptica monomodo (SMF) | Núcleo ≈ 9 µm, un solo modo de propagación, láser, baja dispersión; decenas de km | Troncales, enlaces entre edificios y operadores, FTTH |
| Fibra óptica multimodo (MMF) | Núcleo de 50 o 62,5 µm, varios modos, LED o VCSEL; cientos de metros. Categorías OM1 a OM5 | Centros de datos y troncales de edificio |
| Fibra óptica de plástico (POF) | Núcleo grande de polímero, muy flexible y barata, pero con gran atenuación: solo distancias cortas (decenas de metros) | Domótica, automoción, redes domésticas |

- La fibra óptica transmite pulsos de luz por reflexión total interna; ventajas: enorme ancho de banda, baja atenuación, inmunidad a interferencias electromagnéticas, seguridad frente a escuchas, ligereza. Conectores LC, SC, ST y MPO; ventanas de 850, 1310 y 1550 nm.
- Cableado estructurado (TIA-568, ISO/IEC 11801): subsistemas de campus, vertical o troncal y horizontal; armarios de telecomunicaciones (rack) y paneles de parcheo; esquemas T568A y T568B.

### 3. Medios no guiados y espectro
- Radiofrecuencia (omnidireccional, atraviesa obstáculos), microondas terrestres (enlaces punto a punto con visión directa) y por satélite (geoestacionarios GEO a ≈ 36.000 km con gran latencia; constelaciones LEO de órbita baja con menor latencia), e infrarrojos y luz visible (Li-Fi), de corto alcance y sin atravesar paredes.
- Bandas sin licencia ISM: 2,4 GHz y 5 GHz (Wi-Fi, Bluetooth); 6 GHz para Wi-Fi 6E y 7. El espectro radioeléctrico es un bien de dominio público gestionado por el Estado (Ley 11/2022, General de Telecomunicaciones; Cuadro Nacional de Atribución de Frecuencias).

### 4. Modos de comunicación y equipos
| Clasificación | Modos |
| --- | --- |
| Sentido | Símplex (un solo sentido: radiodifusión), semidúplex o half-duplex (ambos sentidos, pero no a la vez: walkie-talkie, Wi-Fi tradicional) y dúplex o full-duplex (ambos sentidos a la vez: telefonía, Ethernet conmutada) |
| Forma | Serie (bit a bit por una línea) y paralelo (varios bits a la vez por varias líneas) |
| Sincronización | Asíncrona (cada carácter lleva bits de inicio y parada) y síncrona (bloques con reloj común) |
| Destinatarios | Unidifusión (unicast), multidifusión (multicast), difusión (broadcast) y anycast |

- Equipos terminales de datos (ETD/DTE): ordenadores, teléfonos IP, terminales. Equipos de terminación del circuito de datos (ETCD/DCE): módems, routers de acceso, ONT de fibra, que adaptan la señal a la red.
- Equipos de interconexión (tema IV.10): repetidores y concentradores (capa 1), puentes y conmutadores (capa 2), routers (capa 3) y pasarelas (gateways) de capas superiores.
- Telefonía: centralitas (PBX) analógicas y digitales y centralitas IP (IP-PBX, como Asterisk), con troncales SIP hacia los operadores.

### 5. Redes de conmutación y de difusión
| Tipo | Funcionamiento | Ejemplos |
| --- | --- | --- |
| Conmutación de circuitos | Se establece un camino físico DEDICADO de extremo a extremo antes de transmitir, que permanece reservado durante toda la comunicación aunque no se transmita. Retardo constante; desaprovecha recursos | Red telefónica conmutada (RTC), RDSI |
| Conmutación de mensajes | El mensaje completo se almacena y reenvía nodo a nodo | Télex, correo electrónico (a nivel de aplicación) |
| Conmutación de paquetes con datagramas | Cada paquete se encamina de forma independiente y puede seguir rutas distintas y llegar desordenado; sin conexión | IP |
| Conmutación de paquetes con circuitos virtuales | Se establece una ruta lógica y todos los paquetes la siguen en orden, compartiendo los enlaces | X.25, Frame Relay, ATM (celdas fijas de 53 bytes), MPLS (etiquetas) |
| Redes de difusión | Medio compartido: todos los nodos reciben lo que se transmite y cada uno toma lo que le corresponde (necesitan control de acceso al medio) | Ethernet compartida, Wi-Fi, satélite, radio y TV |

- Redes según su extensión: PAN (personal), LAN (local), CAN (campus), MAN (metropolitana) y WAN (área extensa). SOHO (Small Office/Home Office): red de oficina pequeña o doméstica.
- Tecnologías WAN actuales: MPLS (conmutación por etiquetas, VPN de operador de nivel 2 y 3; VPLS ofrece un servicio de LAN privada virtual multipunto de capa 2 sobre MPLS), Metro Ethernet, SD-WAN (gestión por software de varios enlaces) y líneas dedicadas.
- Acceso: xDSL sobre par de cobre (ADSL asimétrico, VDSL), HFC (fibra y coaxial), FTTH con redes ópticas pasivas GPON y XGS-PON (divisores ópticos, OLT en la central y ONT en el usuario), acceso radio fijo y satélite.

### 6. Comunicaciones móviles
| Generación | Tecnologías | Características |
| --- | --- | --- |
| 1G | Analógica (TACS en España) | Solo voz |
| 2G | GSM, GPRS (2,5G), EDGE | Digital, conmutación de circuitos, SMS; acceso TDMA/FDMA |
| 3G | UMTS, HSPA | Datos móviles de banda ancha; acceso WCDMA (CDMA) |
| 4G | LTE y LTE-Advanced | Todo IP (voz por VoLTE), OFDMA, MIMO; centenares de Mbit/s |
| 5G | 5G NR (3GPP, desde la versión 15); núcleo 5G autónomo (SA) o no autónomo (NSA) | Bandas de 700 MHz, 3,5 GHz y 26 GHz (milimétricas); latencia de pocos ms; segmentación de red (network slicing) y computación en el borde (edge) |

- Escenarios de uso del 5G definidos por la UIT (IMT-2020): eMBB (banda ancha móvil mejorada), URLLC (comunicaciones ultrafiables y de baja latencia) y mMTC (comunicaciones masivas tipo máquina, IoT).
- Arquitectura celular: celdas con estaciones base (BTS, NodeB, eNodeB, gNodeB), reutilización de frecuencias y traspaso (handover) entre celdas. Tarjeta SIM y eSIM. Redes IoT de bajo consumo: NB-IoT y LTE-M (celulares), LoRaWAN y Sigfox (bandas libres).

### 7. Redes inalámbricas
| Estándar IEEE 802.11 | Nombre comercial | Banda | Velocidad máxima teórica |
| --- | --- | --- | --- |
| 802.11b | — (sin nombre oficial) | 2,4 GHz | 11 Mbit/s |
| 802.11a | — | 5 GHz | 54 Mbit/s |
| 802.11g | — | 2,4 GHz | 54 Mbit/s |
| 802.11n | Wi-Fi 4 | 2,4 y 5 GHz | 600 Mbit/s (MIMO) |
| 802.11ac | Wi-Fi 5 | 5 GHz | ≈ 3,5-6,9 Gbit/s (MU-MIMO) |
| 802.11ax | Wi-Fi 6 / 6E | 2,4 y 5 GHz (6E: también 6 GHz) | 9,6 Gbit/s (OFDMA, BSS Coloring, TWT) |
| 802.11be | Wi-Fi 7 | 2,4, 5 y 6 GHz | ≈ 46 Gbit/s (canales de 320 MHz, MLO) |

- Modos: infraestructura (con punto de acceso, BSS/ESS e identificador SSID) y ad hoc (entre equipos, IBSS). Acceso al medio con CSMA/CA (evitación de colisiones, con RTS/CTS opcional). Controladoras Wi-Fi para gestionar muchos puntos de acceso; roaming 802.11r/k/v.
- Seguridad Wi-Fi: WEP (roto, no usar), WPA (TKIP, obsoleto), WPA2 (AES-CCMP) y WPA3 (SAE, más resistente a ataques de diccionario; cifrado de 192 bits en modo Enterprise). Modos Personal (clave compartida PSK) y Enterprise (802.1X con RADIUS). WPS (configuración simplificada por PIN, pulsación de botón PBC o NFC) es vulnerable y debe desactivarse. Ocultar el SSID o filtrar por MAC no son medidas de seguridad eficaces.
- Bluetooth (IEEE 802.15.1 en su origen, hoy Bluetooth SIG): 2,4 GHz con salto de frecuencia (FHSS). Piconet: un maestro y hasta 7 esclavos activos; scatternet: dos o más piconets interconectadas mediante dispositivos que participan en varias. Bluetooth Low Energy (BLE) para dispositivos de bajo consumo.
- Otras: Zigbee (802.15.4, domótica y sensores), NFC (pocos centímetros, 13,56 MHz), RFID, UWB (localización precisa), Li-Fi.
- Portal cautivo: página web a la que se redirige a los usuarios de una red (normalmente de invitados) para que se autentiquen o acepten condiciones antes de acceder a internet.

### 8. Voz sobre IP y organismos de normalización
- VoIP: transmisión de voz sobre redes IP. Señalización: SIP (IETF, RFC 3261; puertos 5060 UDP/TCP y 5061 con TLS) o H.323 (UIT-T; incluye H.225 y H.245, este último de control de la comunicación multimedia: negociación de capacidades y apertura de canales lógicos). Medio: RTP/RTCP (SRTP cifrado). Códecs G.711, G.729, Opus.
- Atravesar NAT con VoIP: los mensajes SIP llevan direcciones IP privadas en su interior; se resuelve con STUN, TURN, ICE, controladores de sesión de frontera (SBC) o ALG en el cortafuegos.
- Calidad: latencia (≤ 150 ms recomendados en un sentido), jitter y pérdida de paquetes; QoS con prioridad para la voz.
- Organismos: UIT (ITU, Unión Internacional de Telecomunicaciones: organismo especializado de la ONU para las telecomunicaciones; sectores UIT-T, UIT-R y UIT-D), ISO, IEC, IEEE (familia 802), IETF (RFC), ETSI (Europa: GSM), 3GPP (estándares móviles), W3C, TIA/EIA. En España, el Ministerio competente en telecomunicaciones y la CNMC.

### Trampas típicas del tribunal INAP
- La fibra monomodo es para LARGA distancia (láser); la multimodo para corta.
- La fibra óptica de plástico (POF) tiene gran atenuación y solo sirve para distancias cortas.
- Conmutación de circuitos: recurso dedicado durante toda la comunicación aunque no se transmita.
- 802.11ac (Wi-Fi 5) solo funciona en 5 GHz; 802.11n y 802.11ax, en 2,4 y 5 GHz.
- WPA3 usa SAE; WPS es inseguro.
- Scatternet = varias piconets interconectadas; piconet = 1 maestro + 7 esclavos activos.
- CDMA: todos transmiten a la vez y en la misma banda, separados por códigos.
- La UIT es el organismo de la ONU para las telecomunicaciones.
- Baudios = símbolos por segundo; no siempre coinciden con bit/s.
- SOHO = Small Office / Home Office.

### Preguntas oficiales reales INAP 2019-2025 (23 preguntas)
1. **[2025]** En el contexto de las redes de comunicaciones, ¿cuál es una característica definitoria de la conmutación de circuitos frente a la conmutación de paquetes?
   - **Respuesta correcta:** Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.
   - **Clave:** Pregunta oficial #72 (TAI LI 2025 modelo A). Clave: respuesta oficial definitiva verificada «Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.».
2. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales.
   - **Clave:** Pregunta de reserva #5 (TAI LI 2025 modelo A). Clave: respuesta oficial verificada «40 canales.» (repasar Tema IV.6 en el Manual).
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
   - **Respuesta correcta:** PIN, PBC, NFC, USB
   - **Clave:** Pregunta de reserva #5 (TAI LI 2023 (OEP 2020-2022)). Clave: respuesta oficial definitiva verificada «PIN, PBC, NFC, USB».
10. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** Pregunta oficial #70 (TAI LI 2019). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
11. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Pregunta oficial #71 (TAI LI 2019). Clave: Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA.
12. **[2019]** ¿Qué es una red Scatternet?
   - **Respuesta correcta:** Es un grupo de Piconets.
   - **Clave:** Pregunta oficial #79 (TAI LI 2019). Clave: respuesta oficial definitiva verificada «Es un grupo de Piconets.».
13. **[2018]** Señale la correcta en cuanto a los medios de transmisión:
   - **Respuesta correcta:** En los medios de transmisión no guiados es necesario el uso de dispositivos que emitan o capten la señal.
   - **Clave:** En los medios no guiados (radio, microondas, infrarrojos) hacen falta antenas o dispositivos que emitan y capten la señal; la señal no queda confinada.
14. **[2018]** En relación con el segundo dividendo digital, ¿qué banda es la que necesitará ser liberada?
   - **Respuesta correcta:** La banda de 700 MHz.
   - **Clave:** El segundo dividendo digital liberó la banda de 700 MHz (694-790 MHz) de la TDT para su uso por la telefonía móvil 5G.
15. **[2018]** ¿Cuál de los siguientes protocolos NO tiene relación directa con la telefonía IP?
   - **Respuesta correcta:** NETCDF
   - **Clave:** H.323, SIP y RTP son protocolos de VoIP; NetCDF es un formato de datos científicos.
16. **[2025]** De conformidad con el artículo 17 del Real Decreto 209/2003, de 21 de febrero, por el que se regulan los registros y las notificaciones telemáticas, así como la utilización de medios telemáticos para la sustitución de la aportación de certificados por los ciudadanos, ¿cuándo podrá realizarse la presentación de solicitudes, escritos y comunicaciones en los registros telemáticos?
   - **Respuesta correcta:** Durante las 24 horas de todos los días del año.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Durante las 24 horas de todos los días del año.
17. **[2025]** ¿Cómo se denomina a la degradación de la señal que consiste en la pérdida de energía de la misma a medida que se propaga por el medio de transmisión?
   - **Respuesta correcta:** Atenuación.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Atenuación.
18. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) 40 canales.
19. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) La seguridad del protocolo WEP es superior a la del protocolo WPA2.
20. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) 802.11ax
21. **[2018]** Indique qué longitudes de onda son las apropiadas para utilizar con fibra monomodo:
   - **Respuesta correcta:** 1310 y 1550 nm.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) 1310 y 1550 nm.
22. **[2018]** En una transmisión se envían secuencialmente dos tramas (A:0111011 ; B:0011100). Para incorporar un mecanismo de detección de errores se va a añadir un bit de paridad impar a cada una. ¿Cuáles serían los bits de paridad impar en cada caso?
   - **Respuesta correcta:** A:0 ; B:0
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) A:0 ; B:0
23. **[2018]** Señale la respuesta INCORRECTA en relación con la tecnología Bluetooth:
   - **Respuesta correcta:** Los sistemas Bluetooth operan en la banda ISM de los 5 GHz.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Los sistemas Bluetooth operan en la banda ISM de los 5 GHz.

## Tema IV.7: El modelo TCP/IP y el modelo de referencia OSI de ISO; protocolos TCP/IP

Arquitecturas de comunicaciones por capas; el modelo OSI (7 capas, funciones, unidades de datos y dispositivos) y la arquitectura TCP/IP (4 capas) con su comparación; protocolos de enlace (Ethernet, ARP), de red (IPv4, IPv6, ICMP, encaminamiento, NAT), de transporte (TCP y UDP, puertos) y de aplicación; direccionamiento IPv4, clases, rangos privados, CIDR y método rápido de subredes para el supuesto práctico; direccionamiento IPv6.

### Ideas clave para el examen
- OSI, de abajo arriba: 1 física, 2 enlace de datos, 3 red, 4 transporte, 5 sesión, 6 presentación y 7 aplicación.
- TCP/IP: acceso a red, internet, transporte y aplicación (4 capas).
- TCP: orientado a conexión y fiable (three-way handshake SYN, SYN-ACK, ACK). UDP: sin conexión, sin garantías, más ligero.
- Hosts de una subred = 2^(32 − prefijo) − 2. Un /20 tiene 4094 hosts; un /21, 2046; un /25, 126; un /26, 62.
- Privadas: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. IPv6: 128 bits; multicast ff00::/8; enlace local fe80::/10.

### Normativa y referencias oficiales
- ISO/IEC 7498-1 (modelo OSI)
- RFC 791 (IPv4), RFC 8200 (IPv6), RFC 9293 (TCP), RFC 768 (UDP) (https://www.rfc-editor.org/rfc/rfc9293)
- RFC 1918 (direcciones privadas) y RFC 4632 (CIDR) (https://www.rfc-editor.org/rfc/rfc1918)
- IANA · registro de puertos (https://www.iana.org/assignments/service-names-port-numbers/)

### 1. Arquitecturas por capas y el modelo OSI
Las arquitecturas de comunicaciones dividen el problema en capas: cada capa ofrece servicios a la superior usando los de la inferior y se comunica con su capa homóloga del otro extremo mediante un protocolo. Al bajar por las capas, cada una añade su cabecera (encapsulación). El modelo OSI (Open Systems Interconnection, ISO/IEC 7498, 1984) es un modelo de referencia teórico de 7 capas.

| Capa OSI | Función | Unidad de datos (PDU) | Ejemplos |
| --- | --- | --- | --- |
| 7 · Aplicación | Servicios de red para las aplicaciones del usuario | Datos / mensajes | HTTP, SMTP, DNS, FTP, SSH, SNMP, DHCP |
| 6 · Presentación | Representación de los datos: sintaxis de transferencia, codificación, cifrado y compresión | Datos | ASN.1, TLS (en parte), codificaciones |
| 5 · Sesión | Establecimiento, mantenimiento, sincronización y cierre del diálogo | Datos | RPC, NetBIOS |
| 4 · Transporte | Comunicación extremo a extremo entre procesos: segmentación, control de flujo y de errores, fiabilidad, multiplexación por puertos | Segmento (TCP) / datagrama (UDP) | TCP, UDP, SCTP, QUIC |
| 3 · Red | Direccionamiento lógico y encaminamiento entre redes | Paquete | IP, ICMP, IPsec, OSPF, BGP; routers |
| 2 · Enlace de datos | Transferencia fiable entre nodos adyacentes: tramas, direccionamiento físico (MAC), detección de errores y control de acceso al medio (subcapas LLC y MAC) | Trama | Ethernet, Wi-Fi 802.11, PPP; conmutadores y puentes |
| 1 · Física | Transmisión de bits por el medio: señales, conectores, niveles eléctricos | Bit | Cables, fibra, radio, repetidores, concentradores (hubs) |

### 2. La arquitectura TCP/IP y su comparación con OSI
| Capa TCP/IP | Capas OSI equivalentes | Protocolos |
| --- | --- | --- |
| Aplicación | Aplicación, presentación y sesión (7-5) | HTTP/HTTPS, DNS, SMTP, POP3, IMAP, FTP, SFTP, SSH, Telnet, SNMP, DHCP, NTP, LDAP, RDP |
| Transporte | Transporte (4) | TCP, UDP |
| Internet (red) | Red (3) | IPv4, IPv6, ICMP, ICMPv6, IGMP, IPsec |
| Acceso a la red (enlace) | Enlace y física (2-1) | Ethernet, Wi-Fi, PPP, ARP |

- TCP/IP nació de ARPANET (DARPA); fue adoptado como protocolo de la red el 1 de enero de 1983. Es el estándar de facto de internet, mientras que OSI quedó como modelo de referencia. Algunos autores describen TCP/IP con 5 capas (separando física y enlace).
- Diferencias: OSI separa claramente servicios, interfaces y protocolos y se definió antes que sus protocolos; TCP/IP surgió de protocolos ya implementados. En TCP/IP las funciones de sesión y presentación las asume la aplicación.
- Encapsulación: datos de aplicación → segmento TCP (cabecera con puertos) → paquete IP (cabecera con direcciones IP) → trama Ethernet (cabecera con MAC y cola con FCS/CRC) → bits.
- Tamaños: MTU de Ethernet 1500 bytes de carga útil (con jumbo frames, hasta unos 9000). La cabecera IPv4 mínima es de 20 bytes; la de TCP, 20 bytes; la de UDP, 8; la de IPv6, 40 fijos.

### 3. Protocolos de enlace y de red
- Ethernet (IEEE 802.3): tramas con MAC de destino y de origen (48 bits), tipo (EtherType: 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP) y FCS. Dirección MAC de difusión: FF:FF:FF:FF:FF:FF.
- ARP (Address Resolution Protocol): obtiene la dirección MAC asociada a una IP de la red local mediante una petición de difusión; las respuestas se guardan en la caché ARP (arp -a; borrar en Windows con arp -d * o netsh interface ip delete arpcache; en Linux, ip neigh flush all). RARP hacía lo contrario (obsoleto). En IPv6 se usa NDP.
- IPv4 (RFC 791): protocolo de red sin conexión y no fiable («mejor esfuerzo»). Cabecera: versión, longitud, tipo de servicio (DSCP), longitud total, identificación, indicadores y desplazamiento de fragmento, tiempo de vida (TTL: se decrementa en cada salto y el paquete se descarta al llegar a 0), protocolo (1 ICMP, 6 TCP, 17 UDP), suma de comprobación y direcciones de origen y destino de 32 bits.
- ICMP: mensajes de control y error: solicitud y respuesta de eco (ping: tipos 8 y 0), destino inalcanzable (3), tiempo excedido (11, usado por traceroute/tracert), redirección.
- Encaminamiento: estático o dinámico. Protocolos de pasarela interior (IGP): RIP (vector de distancia, métrica de saltos, máximo 15), OSPF (estado de enlace, algoritmo de Dijkstra, áreas), EIGRP (Cisco), IS-IS. Protocolo de pasarela exterior entre sistemas autónomos: BGP (vector de rutas; usado en internet). Ruta por defecto 0.0.0.0/0; tabla de rutas (ip route, route print).
- NAT (traducción de direcciones de red): permite a equipos con direcciones privadas acceder a internet con una dirección pública. NAT estática (1:1), dinámica y PAT o NAT con sobrecarga (muchas a una, usando puertos). Rompe el principio extremo a extremo (problemas con SIP, IPsec).
- IGMP gestiona la pertenencia a grupos de multidifusión. DHCP asigna configuración automáticamente (tema IV.4).

### 4. Protocolos de transporte: TCP y UDP
| Característica | TCP | UDP |
| --- | --- | --- |
| Conexión | Orientado a conexión: establecimiento en tres pasos (SYN → SYN-ACK → ACK) y cierre con FIN/ACK | Sin conexión |
| Fiabilidad | Fiable: números de secuencia, acuses de recibo (ACK), retransmisiones, entrega ordenada | No garantiza entrega, orden ni duplicados |
| Control | Control de flujo (ventana deslizante) y de congestión (arranque lento, evitación de congestión) | Ninguno |
| Cabecera | 20 bytes mínimo; indicadores SYN, ACK, FIN, RST, PSH, URG | 8 bytes (puertos, longitud y suma de comprobación) |
| Usos | HTTP, HTTPS, SMTP, IMAP, POP3, FTP, SSH, Telnet, RDP, bases de datos | DNS (consultas), DHCP, SNMP, NTP, TFTP, syslog, VoIP (RTP), streaming, QUIC/HTTP3 |

- Un socket se identifica por la dirección IP y el puerto; una conexión TCP, por la cuádrupla IP y puerto de origen y destino.
- Puertos: bien conocidos (0-1023, asignados por la IANA), registrados (1024-49151) y dinámicos o efímeros (49152-65535).
- DNS usa UDP 53 para las consultas normales y TCP 53 para las transferencias de zona y respuestas grandes.
- Comprobar la conectividad de capa 4 con un puerto sin el cliente de la aplicación: nc -zv 10.30.20.30 3306 (Linux), Test-NetConnection -Port 3306 (Windows) o telnet host puerto.
- Capturar el tráfico de un servidor para analizarlo: tcpdump -i eth0 -w captura.pcap y abrirlo con Wireshark.

### 5. Tabla de puertos imprescindibles
| Puerto | Protocolo | Puerto | Protocolo |
| --- | --- | --- | --- |
| 20/21 TCP | FTP (datos/control) | 389 TCP/UDP | LDAP (636 LDAPS) |
| 22 TCP | SSH, SFTP, SCP | 443 TCP (y UDP con QUIC) | HTTPS |
| 23 TCP | Telnet (sin cifrar) | 445 TCP | SMB / CIFS |
| 25 TCP | SMTP (587 envío, 465 SMTPS) | 514 UDP | Syslog |
| 53 UDP/TCP | DNS | 631 TCP | IPP (impresión) |
| 67/68 UDP | DHCP servidor/cliente | 993 / 995 TCP | IMAPS / POP3S |
| 69 UDP | TFTP | 1433 TCP | Microsoft SQL Server |
| 80 TCP | HTTP | 1521 TCP | Oracle |
| 88 TCP/UDP | Kerberos | 1812/1813 UDP | RADIUS |
| 110 TCP | POP3 | 3306 TCP | MySQL / MariaDB |
| 123 UDP | NTP | 3389 TCP | RDP (escritorio remoto) |
| 143 TCP | IMAP | 5060/5061 | SIP / SIP sobre TLS |
| 161/162 UDP | SNMP / traps | 5432 TCP | PostgreSQL |
| 179 TCP | BGP | 8080 / 8443 TCP | HTTP/HTTPS alternativos (Tomcat, proxies) |

### 6. Direccionamiento IPv4 y subredes
| Prefijo | Máscara | Tamaño del bloque | Hosts útiles |
| --- | --- | --- | --- |
| /30 | 255.255.255.252 | 4 | 2 (enlaces punto a punto) |
| /29 | 255.255.255.248 | 8 | 6 |
| /28 | 255.255.255.240 | 16 | 14 |
| /27 | 255.255.255.224 | 32 | 30 |
| /26 | 255.255.255.192 | 64 | 62 |
| /25 | 255.255.255.128 | 128 | 126 |
| /24 | 255.255.255.0 | 256 | 254 |
| /23 | 255.255.254.0 | 512 (2 en el 3.er octeto) | 510 |
| /22 | 255.255.252.0 | 1024 (4 en el 3.er octeto) | 1022 |
| /21 | 255.255.248.0 | 2048 (8 en el 3.er octeto) | 2046 |
| /20 | 255.255.240.0 | 4096 (16 en el 3.er octeto) | 4094 |
| /16 | 255.255.0.0 | 65.536 | 65.534 |

- Dirección IPv4: 32 bits en cuatro octetos decimales (10.30.16.5). La máscara (255.255.240.0 o /20 en notación CIDR) separa la parte de red de la de host. Dirección de red: todos los bits de host a 0; dirección de difusión: todos a 1; hosts útiles = 2^(bits de host) − 2.
- Clases históricas (por el primer octeto): A 1-126 (máscara /8; 127 reservado para bucle local o loopback), B 128-191 (/16), C 192-223 (/24), D 224-239 (multidifusión) y E 240-255 (experimental). Hoy se usa CIDR (direccionamiento sin clases) y VLSM (máscaras de longitud variable).
- Direcciones privadas (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 (172.16 a 172.31) y 192.168.0.0/16. Otras especiales: 127.0.0.0/8 (loopback), 169.254.0.0/16 (APIPA, enlace local sin DHCP), 100.64.0.0/10 (CGNAT) y 0.0.0.0.
- Ejemplo: la red 10.0.4.0 pertenece a la clase A (primer octeto 10).

### 7. Método rápido de subredes (para el supuesto práctico)
- Paso 1: localiza el octeto «interesante» (el que no es 255 ni 0 en la máscara) y calcula el tamaño de bloque = 256 − valor de la máscara en ese octeto. Ej.: /20 → 255.255.240.0 → bloque 16 en el 3.er octeto.
- Paso 2: la dirección de red es el múltiplo del bloque inmediatamente inferior o igual. Ej.: 10.30.16.0/20 → redes 10.30.0.0, 10.30.16.0, 10.30.32.0…; la red 10.30.16.0/20 va de 10.30.16.0 a 10.30.31.255.
- Paso 3: difusión = siguiente red − 1 (10.30.31.255); primer host = red + 1 (10.30.16.1); último host = difusión − 1 (10.30.31.254). Hosts: 2^12 − 2 = 4094.
- Dividir una red en n subredes iguales: tomar los bits necesarios (2^b ≥ n). Ej.: 10.30.24.0/21 en 4 subredes → /23 (bloque 2 en el 3.er octeto): 10.30.24.0/23, 10.30.26.0/23, 10.30.28.0/23 y 10.30.30.0/23.
- Ej.: 10.0.0.0/21 → hosts 2046, rango 10.0.0.1 - 10.0.7.254, difusión 10.0.7.255. Ej.: 10.0.4.0 con máscara 255.255.255.128 (/25) → 126 hosts, de 10.0.4.1 a 10.0.4.126.
- Ej.: 192.168.1.0/24 dividida para disponer de subredes de al menos 50 hosts → /26 (62 hosts, 4 subredes: .0, .64, .128 y .192). Una subred 10.20.30.0/26 tiene como primer host 10.20.30.1 y como último 10.20.30.62.
- Comprobación con ipcalc (Linux) o calculadoras de subred. En el examen, escribe siempre las potencias de 2: 2, 4, 8, 16, 32, 64, 128, 256…

### 8. IPv6
- Direcciones de 128 bits en 8 grupos de 4 dígitos hexadecimales separados por dos puntos (2001:0db8:0000:0000:0000:ff00:0042:8329). Simplificación: se omiten los ceros a la izquierda de cada grupo y una única secuencia de grupos de ceros se sustituye por «::» (2001:db8::ff00:42:8329).
- Tipos: unidifusión global (2000::/3), de enlace local (fe80::/10, obligatoria en cada interfaz), únicas locales (fc00::/7, equivalentes a las privadas), multidifusión (ff00::/8) y anycast. NO existe la difusión (broadcast). Loopback ::1 y dirección no especificada ::.
- Mejoras: espacio de direcciones enorme, cabecera fija de 40 bytes y simplificada con cabeceras de extensión, autoconfiguración sin estado (SLAAC) además de DHCPv6, NDP (descubrimiento de vecinos sobre ICMPv6, sustituye a ARP), IPsec integrado en el diseño, sin fragmentación en los routers (solo el origen, con descubrimiento de la MTU del camino).
- Prefijo típico de una red local: /64. Mecanismos de transición: doble pila (dual stack), túneles (6to4, Teredo) y traducción (NAT64 con DNS64).

### Trampas típicas del tribunal INAP
- La capa de PRESENTACIÓN (6) negocia la sintaxis de transferencia, cifra y comprime.
- El router trabaja en la capa 3 (red); el switch, en la 2 (enlace); el hub, en la 1.
- TCP/IP tiene 4 capas; OSI, 7.
- El puerto TCP 23 es Telnet; el 22, SSH.
- Hosts = 2^bits de host − 2 (se restan la red y la difusión).
- Un /20 tiene 4094 hosts y no 4096.
- 172.16.0.0/12 abarca de 172.16.x.x a 172.31.x.x.
- IPv6 no tiene difusión (broadcast); usa multidifusión.
- ARP resuelve IP → MAC; DNS resuelve nombre → IP.
- Las consultas DNS van por UDP 53; las transferencias de zona, por TCP 53.

### Preguntas oficiales reales INAP 2019-2025 (44 preguntas)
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
21. **[2018]** Indique el protocolo que permite conocer la dirección IP asociada a una dirección MAC:
   - **Respuesta correcta:** RARP
   - **Clave:** RARP obtiene la IP a partir de la MAC; ARP hace lo contrario.
22. **[2018]** Indique cuál de las siguientes afirmaciones sobre RIPng es verdadera:
   - **Respuesta correcta:** Es un protocolo de enrutamiento para IPv6.
   - **Clave:** RIPng (RFC 2080) es la versión de RIP para IPv6; usa UDP, puerto 521.
23. **[2018]** En cuanto al modelo de interconexión de sistemas abiertos OSI, escoja la opción correcta:
   - **Respuesta correcta:** La capa de presentación se encarga del formato de los datos que se van a intercambiar entre las aplicaciones.
   - **Clave:** La capa de presentación da formato a los datos (sintaxis, cifrado y compresión). Cada capa presta servicios a la superior.
24. **[2018]** Señale la opción INCORRECTA con respecto al protocolo IPv4:
   - **Respuesta correcta:** Es orientado a conexión, por lo que los paquetes son tratados de forma conjunta.
   - **Clave:** IPv4 no está orientado a conexión: cada datagrama se encamina de forma independiente.
25. **[2018]** De entre las siguientes opciones de direcciones IPv4, ¿cuáles son dos direcciones asignables a dos host en distintas redes?
   - **Respuesta correcta:** 213.45.128.8 y 213.45.126.74
   - **Clave:** 213.45.128.8 y 213.45.126.74 son de clase C y pertenecen a redes distintas. 190.11.255.255 es una difusión, 19.x pertenecen a la misma red de clase A y 246.x es de clase E.
26. **[2025]** ¿Qué dispositivo de interconexión de redes es capaz de segmentar los dominios de colisión, pero mantiene un único dominio de difusión?
   - **Respuesta correcta:** Un switch.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Un switch.
27. **[2025]** Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?
   - **Respuesta correcta:** Capa de presentación.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Capa de presentación.
28. **[2025]** En el saludo de tres vías (Three-way handshake) de TCP, ¿qué flag o flags se activan en el segundo paso?
   - **Respuesta correcta:** SYN y ACK.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) SYN y ACK.
29. **[2025]** Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?
   - **Respuesta correcta:** Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
30. **[2024]** ¿Qué mecanismo de solución a bucles de enrutamiento consiste en implementar un temporizador para que la distancia al destino deje de ser infinita y, en caso de que expirado el temporizador la distancia siga siendo infinita, eliminar la ruta de la tabla de enrutamiento?
   - **Respuesta correcta:** Hold down.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Hold down.
31. **[2024]** ¿Qué puerto utiliza Telnet?
   - **Respuesta correcta:** 23
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) 23
32. **[2024]** El fenómeno que se produce cuando la señal eléctrica transmitida por un par induce corrientes en otros pares vecinos, se conoce como:
   - **Respuesta correcta:** Diafonía.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Diafonía.
33. **[2024]** Indique la respuesta INCORRECTA:
   - **Respuesta correcta:** La capa de acceso de red del modelo TCP/IP se corresponde con la capa de red del modelo OSI.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) La capa de acceso de red del modelo TCP/IP se corresponde con la capa de red del modelo OSI.
34. **[2024]** Relativa al direccionamiento IPv4, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
35. **[2024]** Sobre el protocolo RSVP, es correcto decir:
   - **Respuesta correcta:** Desarrollado en la RFC 2205, es un protocolo de configuración de reserva de recursos diseñado para servicios integrados de Internet.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Desarrollado en la RFC 2205, es un protocolo de configuración de reserva de recursos diseñado para servicios integrados de Internet.
36. **[2022]** De los siguientes protocolos, ¿cuál se utiliza para administrar dispositivos de una red?
   - **Respuesta correcta:** CMIP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) CMIP
37. **[2022]** ¿Cuál de los siguientes NO es un protocolo de nivel de Red (OSI nivel 3)?
   - **Respuesta correcta:** FTP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) FTP
38. **[2022]** ¿Cuál es la el prefijo de dirección de Multicast en IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) FF00::/8
39. **[2022]** Señale cuál es el valor del campo Tipo del protocolo ICMPv6 cuyo mensaje de error es "Paquete demasiado Grande":
   - **Respuesta correcta:** 2
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) 2
40. **[2019]** ¿Cuál de los siguientes es un protocolo de nivel de transporte de TCP/IP?
   - **Respuesta correcta:** UDP
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) UDP
41. **[2019]** El orden ascendente que siguen las capas del modelo OSI es:
   - **Respuesta correcta:** Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.
42. **[2018]** En IPv6, el campo "Clase de Tráfico" tiene un tamaño de:
   - **Respuesta correcta:** 8 bits.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) 8 bits.
43. **[2018]** Según el modelo OSI, ¿en qué capa quedaría encuadrado el protocolo RPC?
   - **Respuesta correcta:** Capa sesión.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Capa sesión.
44. **[2018]** Indique cuál de las siguientes direcciones IPv4 es una dirección IP clase B asignable:
   - **Respuesta correcta:** 183.45.33.12
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) 183.45.33.12

## Tema IV.8: Internet: arquitectura, origen, evolución y servicios; los protocolos HTTP, HTTPS y SSL/TLS

Origen y evolución de internet, organismos de gobierno (ICANN, IANA, IETF, W3C, RIR), arquitectura (sistemas autónomos, IXP, proveedores); el sistema de nombres de dominio (DNS: jerarquía, resolución, registros, seguridad); servicios principales; el protocolo HTTP (mensajes, métodos, códigos, cabeceras, cookies, caché, versiones 1.1, 2 y 3); HTTPS y SSL/TLS (versiones, negociación, certificados, cifrados, HSTS); y proxies y CDN.

### Ideas clave para el examen
- ARPANET (1969) → TCP/IP (1983) → WWW de Tim Berners-Lee en el CERN (1989-1991).
- IETF elabora los RFC; W3C, los estándares web; ICANN/IANA coordinan nombres, números y puertos.
- Registros DNS: A, AAAA, CNAME, MX, NS, SOA (información básica de la zona), PTR, TXT, SRV, CAA.
- Códigos HTTP: 1xx informativo, 2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del servidor.
- TLS 1.3 (RFC 8446): negociación en 1 RTT, solo cifrados AEAD con secreto perfecto hacia adelante; SSL 2.0/3.0 y TLS 1.0/1.1 están obsoletos.

### Normativa y referencias oficiales
- RFC 9110 (semántica HTTP), RFC 9112 (HTTP/1.1), RFC 9113 (HTTP/2), RFC 9114 (HTTP/3) (https://www.rfc-editor.org/rfc/rfc9110)
- RFC 8446 (TLS 1.3) (https://www.rfc-editor.org/rfc/rfc8446)
- RFC 1034/1035 (DNS) (https://www.rfc-editor.org/rfc/rfc1035)
- Guía CCN-STIC 807 · criptología de empleo en el ENS (https://www.ccn-cert.cni.es/es/guias.html)

### 1. Origen y evolución de internet
- 1969: ARPANET, red de la agencia ARPA del Departamento de Defensa de EE. UU., con conmutación de paquetes (primer mensaje entre UCLA y Stanford).
- 1974: Vinton Cerf y Robert Kahn publican el diseño de TCP/IP; el 1 de enero de 1983 ARPANET adopta TCP/IP. 1983-1984: DNS (Paul Mockapetris).
- 1989-1991: Tim Berners-Lee crea la World Wide Web en el CERN (HTML, HTTP y URL); 1993: navegador Mosaic. Años 90: comercialización de internet.
- 2000 en adelante: web 2.0 (participación, redes sociales), banda ancha y móvil, computación en la nube, internet de las cosas, IPv6 y web semántica; hoy, servicios en tiempo real, streaming e inteligencia artificial.
- En España: RedIRIS (red académica y de investigación, desde 1988) y el dominio .es gestionado por Red.es.

### 2. Gobierno y arquitectura de internet
| Organismo | Función |
| --- | --- |
| IETF (Internet Engineering Task Force) | Desarrolla los estándares técnicos de los protocolos de internet, publicados como RFC (Request for Comments); grupos de trabajo abiertos, organizados en áreas; supervisado por el IESG y el IAB |
| IAB e ISOC | Junta de Arquitectura de Internet (supervisión técnica) e Internet Society (marco organizativo del IETF) |
| W3C (World Wide Web Consortium) | Estándares de la web: HTML (con el WHATWG), CSS, XML, WCAG, SVG |
| ICANN | Coordina los identificadores únicos de internet: dominios de primer nivel, servidores raíz, direcciones IP y números de protocolo |
| IANA | Función, operada por ICANN, que asigna los bloques de direcciones IP a los RIR, gestiona la zona raíz del DNS y los registros de puertos y protocolos |
| RIR (registros regionales) | RIPE NCC (Europa, Oriente Medio y Asia Central), ARIN, APNIC, LACNIC y AFRINIC: asignan direcciones IP y números de sistema autónomo |

- Internet es una red de redes: miles de sistemas autónomos (AS: redes bajo una misma administración, con número ASN) interconectados que intercambian rutas mediante BGP.
- Jerarquía de proveedores: operadores de nivel 1 (troncales globales), nivel 2 y nivel 3 (acceso). Puntos neutros de intercambio de tráfico (IXP), como ESpanix y DE-CIX Madrid. Redes de distribución de contenidos (CDN) que acercan el contenido al usuario.

### 3. El sistema de nombres de dominio (DNS)
| Registro | Contenido |
| --- | --- |
| A / AAAA | Dirección IPv4 / IPv6 de un nombre |
| CNAME | Alias que apunta a otro nombre canónico |
| MX | Servidores de correo del dominio, con prioridad |
| NS | Servidores de nombres autoritativos de la zona |
| SOA (Start of Authority) | Información básica de la zona: servidor primario, correo del responsable, número de serie y temporizadores (refresco, reintento, expiración y TTL mínimo) |
| PTR | Resolución inversa: IP → nombre (zonas in-addr.arpa e ip6.arpa) |
| TXT | Texto libre: SPF, DKIM, DMARC, verificaciones de dominio |
| SRV | Ubicación de servicios (servidor y puerto), usado por Active Directory y SIP |
| CAA | Autoridades de certificación autorizadas a emitir certificados para el dominio |

- Base de datos distribuida y jerárquica que traduce nombres de dominio en direcciones IP (y otros datos). Jerarquía: raíz (.), dominios de primer nivel (TLD: genéricos .com, .org, .gob; geográficos .es; patrocinados), segundo nivel (administracion.gob.es) y subdominios. FQDN: nombre de dominio completamente cualificado (web01.ejemplo.es.).
- Servidores: raíz (13 identidades lógicas, de A a M, replicadas por anycast), de TLD, autoritativos (primario y secundarios, con transferencias de zona AXFR/IXFR) y resolutores recursivos con caché (los del proveedor, de la organización o públicos).
- Resolución: el cliente (stub) pregunta al resolutor; consulta recursiva (el resolutor obtiene la respuesta completa) e iterativa (cada servidor remite al siguiente: raíz → TLD → autoritativo). Las respuestas se guardan en caché durante su TTL. Fichero local hosts.
- Herramientas: nslookup, dig (dig MX ejemplo.es), host; en Windows, Resolve-DnsName e ipconfig /displaydns y /flushdns.
- Seguridad: envenenamiento de caché y suplantación; DNSSEC firma las zonas (registros RRSIG, DNSKEY, DS) para garantizar autenticidad e integridad (no confidencialidad); DNS cifrado sobre TLS (DoT, puerto 853) o HTTPS (DoH). Filtrado de dominios maliciosos.

### 4. Servicios de internet
- World Wide Web (HTTP/HTTPS), correo electrónico (SMTP, IMAP, POP3; tema IV.3), transferencia de ficheros (FTP en puertos 20 y 21: modo activo, en el que el servidor abre la conexión de datos desde el puerto 20 hacia el cliente, y pasivo, en el que el cliente abre ambas conexiones; tipos de transferencia ASCII y binario. Variantes seguras: SFTP sobre SSH y FTPS con TLS), acceso remoto (SSH; Telnet sin cifrar en desuso), DNS, mensajería instantánea, voz y vídeo sobre IP, streaming, servicios en la nube y API web.
- URL (localizador uniforme de recursos): esquema://usuario@servidor:puerto/ruta?consulta#fragmento (https://www.boe.es:443/buscar/act.php?id=BOE-A-1978-31229). URI es el término general; URN, un nombre persistente.
- Proxy de reenvío (forward proxy): intermediario de los clientes para acceder a internet (caché, filtrado de contenidos, control y registro; protocolos HTTP, HTTPS mediante CONNECT, FTP). Proxy inverso (reverse proxy): delante de los servidores (balanceo, terminación TLS, caché, WAF): Nginx, HAProxy, Apache.

### 5. El protocolo HTTP
HTTP (HyperText Transfer Protocol) es un protocolo de aplicación cliente-servidor, sin estado, de petición y respuesta. Puerto 80 (HTTPS: 443). Petición: línea inicial (método, ruta y versión), cabeceras y cuerpo opcional. Respuesta: línea de estado (versión, código y frase), cabeceras y cuerpo.

| Código | Significado |
| --- | --- |
| 1xx informativos | 100 Continue, 101 Switching Protocols (paso a WebSocket) |
| 2xx éxito | 200 OK, 201 Created, 204 No Content, 206 Partial Content |
| 3xx redirección | 301 Moved Permanently, 302 Found (temporal), 304 Not Modified (usar la caché), 307 y 308 (temporal y permanente conservando el método) |
| 4xx error del cliente | 400 Bad Request, 401 Unauthorized (requiere autenticación), 403 Forbidden (autenticado pero sin permiso), 404 Not Found, 405 Method Not Allowed, 408 Request Timeout, 409 Conflict, 429 Too Many Requests |
| 5xx error del servidor | 500 Internal Server Error, 501 Not Implemented, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout |

- Métodos: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, CONNECT (túnel a través de un proxy) y TRACE (tema III.6 para seguridad e idempotencia).
- Cabeceras: Host (obligatoria en HTTP/1.1; permite alojamiento virtual), User-Agent, Accept, Content-Type, Content-Length, Authorization, Cookie y Set-Cookie, Location (redirecciones), Cache-Control, ETag, Last-Modified e If-None-Match/If-Modified-Since (peticiones condicionales), Connection y cabeceras de seguridad (Strict-Transport-Security, Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy).
- Estado: HTTP no guarda estado; se mantiene con cookies (atributos Secure, HttpOnly, SameSite, Domain, Path, Expires) y tokens.
- Autenticación HTTP: básica (usuario y contraseña en Base64, solo con TLS), digest, bearer (tokens OAuth), y negociada (Kerberos/NTLM).

### 6. Versiones de HTTP
| Versión | Año | Características |
| --- | --- | --- |
| HTTP/0.9 y 1.0 | 1991 / 1996 | Una conexión TCP por petición; cabeceras desde 1.0 |
| HTTP/1.1 | 1997 (RFC 9112 actual) | Conexiones persistentes (keep-alive), cabecera Host obligatoria, transferencia por fragmentos (chunked), canalización (pipelining, poco usada); bloqueo de cabeza de línea |
| HTTP/2 | 2015 (RFC 9113) | Protocolo binario, multiplexación de varias peticiones y respuestas en una sola conexión TCP mediante flujos, compresión de cabeceras HPACK, priorización; en la práctica siempre con TLS |
| HTTP/3 | 2022 (RFC 9114) | Sobre QUIC (UDP 443): integra TLS 1.3, establecimiento más rápido, multiplexación sin bloqueo de cabeza de línea a nivel de transporte y migración de conexiones; compresión QPACK |

### 7. HTTPS y SSL/TLS
- HTTPS es HTTP sobre TLS (puerto 443): proporciona confidencialidad (cifrado), integridad (MAC/AEAD) y autenticación del servidor (y opcionalmente del cliente) mediante certificados X.509.
- Evolución: SSL 2.0 y 3.0 (Netscape, 1995-1996; inseguros, prohibidos), TLS 1.0 (1999) y 1.1 (2006), obsoletos desde 2021 (RFC 8996), TLS 1.2 (2008, RFC 5246; aceptable con suites robustas) y TLS 1.3 (2018, RFC 8446; la recomendada).
- Negociación (handshake) en TLS 1.2: ClientHello (versiones, suites de cifrado, aleatorio, SNI) → ServerHello, certificado del servidor y parámetros del intercambio de claves → el cliente verifica la cadena de certificación → intercambio de claves (ECDHE o RSA) → Finished. 2 RTT.
- TLS 1.3: el servidor responde en el primer viaje con ServerHello, la clave compartida, su certificado (ya cifrado) y Finished: 1 RTT, y opción 0-RTT para reanudaciones (con riesgo de repetición). Elimina el intercambio de claves RSA estático, los cifrados CBC, RC4, SHA-1, MD5 y la compresión; solo admite intercambio efímero (ECDHE/DHE: secreto perfecto hacia adelante, PFS) y cifrados autenticados AEAD (AES-GCM, ChaCha20-Poly1305). Cinco suites de cifrado.
- Suite de cifrado (TLS 1.2): algoritmo de intercambio de claves, autenticación, cifrado simétrico y MAC (por ejemplo, TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384).
- Certificados: de validación de dominio (DV), de organización (OV) y extendida (EV); certificados cualificados de autenticación de sitio web (QWAC, eIDAS) obligatorios para las sedes electrónicas. Comodín (*.dominio) y multidominio (SAN). Validación por CRL y OCSP (OCSP stapling). Autoridades públicas y Let’s Encrypt (protocolo ACME).
- HSTS (HTTP Strict Transport Security): cabecera que obliga al navegador a usar siempre HTTPS con ese dominio durante un tiempo (evita ataques de degradación y SSL stripping); lista de precarga. En un servidor expuesto, el puerto 80 suele mantenerse abierto solo para redirigir (301) a HTTPS.
- Ataques históricos: POODLE (SSL 3.0), BEAST, CRIME, Heartbleed (OpenSSL), FREAK y Logjam (cifrados débiles de exportación). Verificación de configuraciones con SSL Labs o testssl.sh y las recomendaciones del CCN (guía CCN-STIC 807).
- mTLS (TLS mutuo): el cliente también presenta certificado; habitual en integraciones entre Administraciones y en microservicios.

### Trampas típicas del tribunal INAP
- El IETF publica los RFC; el W3C, los estándares de la web.
- El registro SOA contiene la información básica de la zona; el MX, los servidores de correo.
- DNSSEC aporta autenticidad e integridad, no confidencialidad.
- 401 = no autenticado; 403 = autenticado sin permiso; 404 = no encontrado.
- 304 Not Modified indica que se use la copia en caché.
- HTTP/2 multiplexa sobre TCP; HTTP/3 funciona sobre QUIC (UDP).
- TLS 1.3 negocia en 1 RTT y no admite intercambio de claves RSA estático.
- SSL 3.0, TLS 1.0 y TLS 1.1 están obsoletos.
- HSTS obliga al navegador a usar HTTPS.
- FTP activo: el servidor inicia la conexión de datos; pasivo: la inicia el cliente.

### Preguntas oficiales reales INAP 2019-2025 (18 preguntas)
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
10. **[2018]** ¿Cuál de las siguientes afirmaciones sobre HTTP/2 es correcta?
   - **Respuesta correcta:** Es un protocolo binario, a diferencia de HTTP 1.1
   - **Clave:** HTTP/2 (RFC 7540, hoy RFC 9113) es binario. h2 es HTTP/2 sobre TLS y h2c, en texto plano.
11. **[2018]** De acuerdo al RFC 8446, ¿cuál de las siguientes opciones NO representa uno de los tipos de mensajes mediante los que TLS v 1.3 negocia los parámetros de seguridad de la conexión?
   - **Respuesta correcta:** HelloRequest
   - **Clave:** HelloRequest existía en TLS 1.2 y se eliminó en TLS 1.3.
12. **[2025]** Dentro de la arquitectura de servicios de Internet, ¿cuál es la función técnica destacada del servicio DNS?
   - **Respuesta correcta:** Traducir nombres de dominio legibles para humanos en direcciones IP numéricas que las máquinas pueden procesar.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Traducir nombres de dominio legibles para humanos en direcciones IP numéricas que las máquinas pueden procesar.
13. **[2025]** En una interacción cliente-servidor mediante HTTP, ¿qué clase de códigos de estado indican que se ha producido un error por parte del cliente?
   - **Respuesta correcta:** Códigos 4xx
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) Códigos 4xx
14. **[2022]** ¿Qué información NO contiene un certificado SSL/TLS?
   - **Respuesta correcta:** La clave privada.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) La clave privada.
15. **[2022]** ¿Qué parte de un certificado de sitio web necesita un navegador para establecer una conexión segura HTTPS?
   - **Respuesta correcta:** La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.
16. **[2018]** ¿Qué puerto utiliza por defecto HTTPS?
   - **Respuesta correcta:** 443
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) 443
17. **[2018]** Señale cuál de las siguientes etiquetas ha sido eliminada en HTML5:
   - **Respuesta correcta:** <big>
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) <big>
18. **[2018]** En un protocolo de conexión TLS v1.3, ¿quién inicia la conexión en el proceso Handshake?
   - **Respuesta correcta:** El cliente.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) El cliente.

## Tema IV.9: Seguridad en redes: seguridad perimetral, acceso remoto seguro, redes privadas virtuales (VPN) y seguridad en el puesto de usuario

Principios de la seguridad en redes (defensa en profundidad, segmentación, Zero Trust); arquitectura perimetral (DMZ, tipos de cortafuegos, proxies, WAF, IDS/IPS, NGFW, UTM, honeypots, NAC); acceso remoto seguro (SSH, RDP con pasarela, ZTNA, autenticación multifactor); VPN (IPsec con AH, ESP, IKE y sus modos; VPN SSL/TLS; WireGuard; VPN de nivel de enlace); seguridad inalámbrica; y seguridad del puesto de usuario (antimalware, EDR, bastionado, cortafuegos local, cifrado, control de aplicaciones y amenazas típicas).

### Ideas clave para el examen
- DMZ: segmento entre la red interna y el exterior donde se ubican los servicios expuestos (web, correo, proxy inverso).
- IDS detecta y alerta (pasivo); IPS detecta y bloquea en línea (activo). Por firmas o por anomalías.
- IPsec: AH = integridad y autenticación sin cifrado; ESP = cifrado (y autenticación). Modo transporte (protege la carga útil) y modo túnel (encapsula todo el paquete IP: VPN sitio a sitio). IKE negocia las claves (UDP 500 y 4500).
- VPN de nivel de enlace (capa 2): PPTP, L2TP y L2F. IPsec es de capa 3; las VPN SSL/TLS trabajan por encima de transporte.
- Zero Trust: «nunca confiar, verificar siempre»: autenticación y autorización continuas, mínimo privilegio y microsegmentación.

### Normativa y referencias oficiales
- RFC 4301 (arquitectura IPsec), RFC 7296 (IKEv2) (https://www.rfc-editor.org/rfc/rfc4301)
- NIST SP 800-207 (Zero Trust Architecture) (https://csrc.nist.gov/pubs/sp/800/207/final)
- Guías CCN-STIC de seguridad en redes y VPN (https://www.ccn-cert.cni.es/es/guias.html)

### 1. Principios de la seguridad en redes
- Defensa en profundidad: varias capas de protección (perímetro, red interna, servidores, puestos, aplicaciones y datos) para que el fallo de una no comprometa el conjunto.
- Segmentación y microsegmentación: dividir la red en zonas por nivel de confianza y función (usuarios, servidores, gestión, invitados, OT, DMZ) con control del tráfico entre ellas (VLAN, cortafuegos internos, ACL). Limita el movimiento lateral de un atacante.
- Mínimo privilegio y denegación por defecto: solo se permite el tráfico expresamente autorizado.
- Modelo Zero Trust (NIST SP 800-207): no hay confianza implícita por estar dentro del perímetro; cada acceso se autentica, autoriza y cifra según la identidad, el dispositivo y el contexto, de forma continua. Ejemplos: ZTNA (acceso a la red de confianza cero) y SASE (servicios de red y seguridad en la nube).
- Visibilidad: registro, monitorización y correlación de eventos (SIEM, SOC). En el ENS, medidas de protección de las comunicaciones [mp.com] (perímetro seguro, protección de la confidencialidad, autenticidad e integridad, segregación de redes) y de monitorización del sistema [op.mon].

### 2. Arquitectura perimetral y cortafuegos
| Elemento | Función |
| --- | --- |
| Cortafuegos de filtrado de paquetes | Filtra por cabeceras de capa 3 y 4 (IP, protocolo y puertos de origen y destino) mediante reglas o ACL, sin estado |
| Cortafuegos de inspección de estado (stateful) | Mantiene una tabla de conexiones y permite automáticamente el tráfico de vuelta de las sesiones establecidas |
| Pasarela de aplicación o proxy | Intermedia a nivel de aplicación (HTTP, SMTP), inspecciona el contenido y oculta la red interna |
| Cortafuegos de nueva generación (NGFW) | Inspección profunda de paquetes, identificación de aplicaciones y usuarios, IPS integrado, inspección de TLS y reputación |
| UTM (gestión unificada de amenazas) | Cortafuegos, antivirus, antispam, filtrado web, VPN e IPS en un solo equipo |
| WAF (cortafuegos de aplicaciones web) | Protege aplicaciones web frente a inyección SQL, XSS y otros ataques de capa 7 (ModSecurity con reglas OWASP CRS) |
| Proxy web y filtrado de contenidos | Control y registro de la navegación de los usuarios, categorías bloqueadas, caché |
| IDS / IPS | Sistemas de detección o prevención de intrusiones: de red (NIDS/NIPS: Snort, Suricata, Zeek) o de equipo (HIDS: Wazuh, OSSEC). Detección por firmas (patrones conocidos) o por anomalías y comportamiento (detecta ataques nuevos, con más falsos positivos) |
| Honeypot y honeynet | Señuelos para atraer, detectar y estudiar a los atacantes |
| Protección DDoS | Servicios de limpieza de tráfico del operador o de la CDN, limitación de tasa |

- DMZ (zona desmilitarizada): red intermedia entre internet y la red interna donde se sitúan los servicios accesibles desde el exterior. Arquitecturas: cortafuegos de tres patas (una interfaz por zona) o DMZ entre dos cortafuegos (de fabricantes distintos para mayor seguridad). Desde la DMZ no se debe iniciar tráfico hacia la red interna salvo lo imprescindible.
- Arquitecturas clásicas: router de filtrado (screening router), host bastión (equipo expuesto y fuertemente bastionado), host de doble base (dual-homed) y subred apantallada (screened subnet, es decir, la DMZ).
- Diseño de reglas: denegar todo por defecto, reglas específicas antes que generales, revisión periódica, registro de lo denegado y documentación. En Linux: firewalld/nftables; en Windows: Firewall de Windows Defender (netsh advfirewall, New-NetFirewallRule).
- En la Administración: sondas del Sistema de Alerta Temprana del CCN-CERT (SAT INET en la salida a internet, SAT SARA en la Red SARA) y CARMEN para la detección de amenazas persistentes avanzadas.

### 3. Acceso remoto seguro
- SSH (Secure Shell, TCP 22): acceso remoto cifrado a la línea de órdenes, transferencia de ficheros (SFTP, SCP) y túneles (redirección de puertos local -L, remota -R y dinámica -D). Buenas prácticas: autenticación por clave pública (ssh-keygen, ssh-copy-id), deshabilitar el acceso directo de root (PermitRootLogin no) y la autenticación por contraseña, cambiar o limitar el puerto (por ejemplo, a uno no estándar, sin que ello sustituya a las demás medidas), fail2ban y bastiones de salto (jump host).
- Escritorio remoto (RDP, TCP 3389): nunca expuesto directamente a internet; acceso a través de VPN o de una pasarela (RD Gateway sobre HTTPS), con autenticación a nivel de red (NLA) y multifactor.
- Telnet (TCP 23) y rlogin transmiten en claro: no deben usarse.
- Teletrabajo en el sector público: equipos corporativos gestionados, VPN o escritorio virtual (VDI) con autenticación multifactor, perfiles de seguridad del CCN para el puesto remoto y formación del usuario.
- Autenticación multifactor (MFA) en todo acceso remoto: algo que sabes (contraseña o PIN), algo que tienes (token, móvil, tarjeta o certificado) y algo que eres (biometría). Las claves de acceso (passkeys, FIDO2) resisten el phishing.
- Acceso privilegiado: gestores de acceso privilegiado (PAM) con grabación de sesiones y credenciales temporales.

### 4. Redes privadas virtuales (VPN)
Una VPN crea un canal seguro (túnel) sobre una red pública, proporcionando confidencialidad, integridad y autenticación. Tipos según el uso: de acceso remoto (usuario a red) y sitio a sitio (red a red), y en el operador, VPN MPLS.

| Tecnología | Capa | Características |
| --- | --- | --- |
| PPTP | 2 (enlace) | Protocolo de túnel punto a punto de Microsoft; inseguro (MS-CHAPv2), en desuso |
| L2TP / L2F | 2 (enlace) | Túnel de capa 2 sin cifrado propio; L2TP se combina con IPsec (L2TP/IPsec). L2F es el predecesor de Cisco |
| IPsec | 3 (red) | Estándar del IETF; protege el tráfico IP de forma transparente para las aplicaciones. Sitio a sitio y acceso remoto |
| VPN SSL/TLS | Por encima de transporte | Sobre TLS (puerto 443): portal web sin cliente o cliente ligero (OpenVPN, AnyConnect, FortiClient, GlobalProtect); atraviesa bien NAT y cortafuegos |
| WireGuard | 3 (red) | Moderna, sencilla y de alto rendimiento sobre UDP, con criptografía actual (Curve25519, ChaCha20-Poly1305) |

- IPsec: AH (cabecera de autenticación, protocolo IP 51): integridad y autenticación del origen de todo el paquete (incluida la cabecera IP), sin confidencialidad; incompatible con NAT. ESP (carga de seguridad encapsulada, protocolo IP 50): confidencialidad (cifrado) y, opcionalmente, integridad y autenticación.
- Modos: transporte (protege solo la carga útil y mantiene la cabecera IP original; extremo a extremo entre equipos) y túnel (encapsula el paquete IP COMPLETO dentro de uno nuevo; entre pasarelas: VPN sitio a sitio). Según las recomendaciones del CCN-CERT, el túnel seguro que opera en la capa de red es IPsec.
- IKE (Internet Key Exchange, IKEv2 recomendado): negocia de forma segura las asociaciones de seguridad (SA) y las claves mediante Diffie-Hellman, con autenticación por certificados o clave precompartida. Puertos UDP 500 y 4500 (NAT-Traversal).
- Túnel dividido (split tunneling): solo el tráfico corporativo va por la VPN; mejora el rendimiento pero reduce el control. Túnel completo: todo el tráfico pasa por la organización.
- Mejora de la seguridad de la VPN de teletrabajo: autenticación multifactor (por ejemplo, envío de un código de un solo uso o notificación al móvil además de la contraseña o el certificado), comprobación del estado del equipo antes de conectar y cifrado robusto.

### 5. Seguridad en redes inalámbricas
- Usar WPA3 (o WPA2-AES) y, en la empresa, modo Enterprise con 802.1X/RADIUS y EAP-TLS; nunca WEP ni WPA-TKIP; desactivar WPS.
- Separar la red de invitados (con portal cautivo y aislamiento de clientes) de la corporativa.
- Detección de puntos de acceso no autorizados (rogue AP) y de ataques de gemelo malvado (evil twin) con WIPS. Ajustar la potencia para limitar la cobertura exterior.
- Ocultar el SSID y filtrar por MAC no son medidas de seguridad eficaces por sí solas.

### 6. Seguridad en el puesto de usuario
- Antimalware y EDR/XDR (detección y respuesta en el punto final: monitoriza el comportamiento, aísla el equipo y permite investigar): Microsoft Defender for Endpoint, CrowdStrike, SentinelOne; en la Administración, soluciones del CCN como microCLAUDIA (vacuna frente a ransomware).
- Bastionado (hardening): configuraciones seguras de referencia (guías CCN-STIC para Windows y Linux, CIS Benchmarks), desinstalar software innecesario, deshabilitar servicios y macros de Office de origen externo, Secure Boot, BitLocker, control de cuentas de usuario.
- Usuarios sin privilegios de administrador; soluciones LAPS para las contraseñas del administrador local.
- Actualizaciones de seguridad del sistema y de las aplicaciones (navegadores, ofimática, lectores de PDF) de forma automática y centralizada.
- Control de aplicaciones (listas blancas con AppLocker o WDAC), control de dispositivos (USB), cortafuegos local, filtrado de navegación y de correo.
- Cifrado del disco y de los soportes extraíbles; bloqueo de pantalla; copias de la información.
- Amenazas dirigidas al puesto: phishing y pharming (redirección a una web falsa mediante manipulación de DNS o del fichero hosts para robar credenciales), malware en adjuntos, descargas maliciosas (drive-by), ingeniería social por teléfono, USB infectados y extensiones de navegador maliciosas.
- Concienciación y formación de los usuarios: es el factor humano el eslabón más explotado.

### Trampas típicas del tribunal INAP
- AH no cifra; ESP sí.
- Modo túnel de IPsec encapsula el paquete IP completo; el modo transporte solo protege la carga útil.
- IPsec es una VPN de capa 3; PPTP, L2TP y L2F son de capa 2.
- IKE usa UDP 500 (y 4500 con NAT-T); no confundir con los protocolos IP 50 (ESP) y 51 (AH).
- Un IDS solo alerta; un IPS bloquea.
- La DMZ aloja los servicios expuestos; no es la red interna.
- Un WAF protege aplicaciones web en la capa 7.
- RDP nunca debe exponerse directamente a internet.
- Zero Trust elimina la confianza implícita por ubicación en la red.
- Pharming redirige a una web falsa aunque el usuario escriba bien la dirección.

### Preguntas oficiales reales INAP 2019-2025 (22 preguntas)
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
8. **[2018]** De entre las siguientes afirmaciones relacionadas con el uso de cortafuegos, seleccione la afirmación correcta:
   - **Respuesta correcta:** Un cortafuegos DPI permite una inspección profunda del contenido completo del paquete.
   - **Clave:** La inspección profunda de paquetes (DPI) analiza el contenido completo. Los cortafuegos con estado sí guardan las sesiones y los de nueva generación integran NAT y VPN.
9. **[2018]** ¿Cuál de las siguientes opciones es cierta con respecto a los protocolos IPSec, PPTP y OpenVPN?
   - **Respuesta correcta:** El protocolo OpenVPN no es compatible con IPSec, IKE, PPTP y L2TP.
   - **Clave:** Según la plantilla oficial, la opción correcta es b). La a) es errónea porque IPsec usa AH y ESP (no «ESK»), PPTP es el más débil y ninguno protege solo en nivel 2.
10. **[2018]** ¿Cuál de las siguientes afirmaciones es correcta?
   - **Respuesta correcta:** L2TP se refiere a Layer 2 Tunneling Protocol.
   - **Clave:** L2TP significa Layer 2 Tunneling Protocol. IKE es Internet Key Exchange, ESP Encapsulating Security Payload y SSTP Secure Socket Tunneling Protocol.
11. **[2025]** En el contexto de la seguridad del puesto de trabajo, ¿en qué consiste el principio de mínimo privilegio que debe aplicarse a los usuarios de un sistema informático según el Esquema Nacional de Seguridad (ENS) regulado en el Real Decreto 311/2022, de 3 de mayo?
   - **Respuesta correcta:** En conceder a cada usuario únicamente los permisos estrictamente necesarios para el desempeño de sus funciones.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) En conceder a cada usuario únicamente los permisos estrictamente necesarios para el desempeño de sus funciones.
12. **[2025]** En el diseño de una arquitectura de red segura, ¿qué configuración perimetral permite aislar los servidores que ofrecen servicios al exterior, impidiendo que una intrusión en estos comprometa directamente la red interna?
   - **Respuesta correcta:** La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.
13. **[2025]** En relación con la Agenda España Digital 2026, indique la respuesta correcta:
   - **Respuesta correcta:** Una de las prioridades de la Estrategia de Tecnologías Cuánticas de España es demostrar el impacto de la sensórica y metrología cuánticas.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) Una de las prioridades de la Estrategia de Tecnologías Cuánticas de España es demostrar el impacto de la sensórica y metrología cuánticas.
14. **[2024]** Indique la respuesta correcta sobre la vigencia que tienen los certificados electrónicos reconocidos incorporados al documento nacional de identidad, según la legislación vigente:
   - **Respuesta correcta:** No podrá ser superior a cinco años.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) No podrá ser superior a cinco años.
15. **[2024]** Referente a los comandos DML del lenguaje SQL, señale la respuesta correcta:
   - **Respuesta correcta:** El comando SELECT es un comando DML.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) El comando SELECT es un comando DML.
16. **[2024]** En Linux, ¿qué comando usaremos para ver la información relativa a una interfaz de red en particular (por ejemplo, 'eth0')?
   - **Respuesta correcta:** ifconfig eth0
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) ifconfig eth0
17. **[2022]** Señale la respuesta correcta referente a los servicios comunes en materia de administración electrónica:
   - **Respuesta correcta:** CIRCAB poderosa herramienta de trabajo en grupo para intercambio de información y trabajo colaborativo.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: b) CIRCAB poderosa herramienta de trabajo en grupo para intercambio de información y trabajo colaborativo.
18. **[2022]** En cuanto a las conexiones de acceso remoto, ¿cuál NO sería una recomendación para mitigar el riesgo?
   - **Respuesta correcta:** Los privilegios de acceso remoto a recursos por parte del teletrabajador serán los mismos que cuando se trabaja en local.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) Los privilegios de acceso remoto a recursos por parte del teletrabajador serán los mismos que cuando se trabaja en local.
19. **[2022]** Los protocolos AAA se descomponen en tres procesos entrelazados. Señale la respuesta correcta:
   - **Respuesta correcta:** Autenticación, Autorización, Contabilización.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) Autenticación, Autorización, Contabilización.
20. **[2022]** ¿Cuál de las siguientes Guias de Seguridad CCN-STIC trata sobre la "Seguridad en Redes Privadas Virtuales"?
   - **Respuesta correcta:** 836
   - **Clave:** Respuesta según la plantilla definitiva del INAP: c) 836
21. **[2022]** De los siguientes protocolos de seguridad, indique cuál es el más empleado por las VPN de nivel de transporte:
   - **Respuesta correcta:** TLS
   - **Clave:** Respuesta según la plantilla definitiva del INAP: a) TLS
22. **[2022]** Indique la respuesta correcta respecto a correspondencia entre los grupos de trabajo de la familia IEEE 802 y su nomenclatura:
   - **Respuesta correcta:** 802.11 – Wireless LAN
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) 802.11 – Wireless LAN

## Tema IV.10: Redes locales: tipología, técnicas de transmisión, métodos de acceso y dispositivos de interconexión

Concepto y características de una LAN; topologías físicas y lógicas; la familia IEEE 802 y la subdivisión de la capa de enlace (LLC y MAC); técnicas de transmisión (banda base y banda ancha, codificaciones); métodos de acceso al medio (CSMA/CD, CSMA/CA, paso de testigo, conmutación); Ethernet y sus variantes de velocidad y medio, tramas y transceptores; dispositivos de interconexión (repetidor, concentrador, puente, conmutador, router, pasarela) y conceptos asociados (dominios de colisión y de difusión, STP, agregación de enlaces, PoE); cableado estructurado.

### Ideas clave para el examen
- Topologías: bus, anillo, estrella (la habitual hoy, con un conmutador central), árbol, malla (total o parcial) e híbrida.
- CSMA/CD: Ethernet cableada semidúplex (detección de colisiones). CSMA/CA: Wi-Fi (evitación de colisiones). En Ethernet conmutada dúplex no hay colisiones.
- Hub (capa 1): un dominio de colisión. Switch (capa 2): un dominio de colisión por puerto. Router (capa 3): separa dominios de difusión.
- STP 802.1D, RSTP 802.1w (convergencia rápida), MSTP 802.1s; LACP 802.3ad/802.1AX agrega enlaces.
- PoE 802.3af (15,4 W), PoE+ 802.3at (30 W), PoE++ 802.3bt (60 W tipo 3 y 90 W tipo 4). QSFP+ = 40 Gbit/s.

### Normativa y referencias oficiales
- IEEE 802.3 (Ethernet) (https://www.ieee802.org/3/)
- IEEE 802.1 (puentes, VLAN, STP, LACP) (https://www.ieee802.org/1/)
- ANSI/TIA-568 e ISO/IEC 11801 (cableado estructurado) (https://tiaonline.org/)

### 1. Las redes de área local
- Una LAN (red de área local) interconecta equipos en un área geográfica limitada (edificio o campus), con alta velocidad, baja tasa de errores, propiedad privada de la organización y gestión propia.
- Componentes: equipos finales con tarjeta de red (NIC) identificada por su dirección MAC de 48 bits (los 24 primeros identifican al fabricante: OUI), medio de transmisión, dispositivos de interconexión, protocolos y sistema de cableado.
- Clasificación por extensión: PAN, LAN, CAN (campus), MAN y WAN; SOHO para oficinas pequeñas y domésticas. Por medio: cableadas o inalámbricas (WLAN).

### 2. Topologías
Topología física (disposición del cableado) frente a lógica (cómo circula la información): una red Token Ring era físicamente una estrella (con MAU) y lógicamente un anillo; Ethernet con concentrador era una estrella física y un bus lógico.

| Topología | Descripción | Ventajas e inconvenientes |
| --- | --- | --- |
| Bus | Todos los equipos conectados a un medio común lineal con terminadores (Ethernet coaxial 10BASE2/10BASE5) | Sencilla y barata; un fallo del cable cae toda la red; colisiones |
| Anillo | Cada equipo conectado a dos vecinos formando un círculo; la información circula en un sentido (Token Ring, FDDI con doble anillo) | Acceso ordenado y determinista; un fallo puede romper el anillo (salvo doble anillo) |
| Estrella | Todos conectados a un nodo central (concentrador o conmutador) | Fácil gestión y aislamiento de fallos; el nodo central es punto único de fallo. Es la topología física de Ethernet actual |
| Árbol o estrella extendida | Estrellas jerárquicas conectadas entre sí | Escalable; diseño jerárquico de núcleo, distribución y acceso |
| Malla | Varios caminos entre nodos: total (todos con todos, n(n−1)/2 enlaces) o parcial | Máxima redundancia; coste elevado. Típica en troncales y redes inalámbricas mesh |
| Híbrida | Combinación de las anteriores | Adaptada a cada organización |

### 3. La familia IEEE 802 y la capa de enlace
| Estándar | Contenido |
| --- | --- |
| 802.1 | Arquitectura, puentes y gestión: 802.1D (puentes y STP), 802.1Q (VLAN), 802.1p (prioridad), 802.1w (RSTP), 802.1s (MSTP), 802.1X (control de acceso por puerto), 802.1AX (agregación de enlaces) |
| 802.2 | Control lógico del enlace (LLC) |
| 802.3 | Ethernet: capa física y subcapa MAC con CSMA/CD |
| 802.5 | Token Ring (en desuso) |
| 802.11 | Redes inalámbricas (Wi-Fi) |
| 802.15 | Redes de área personal: 802.15.1 (Bluetooth), 802.15.4 (base de Zigbee) |
| 802.16 | WiMAX (acceso inalámbrico metropolitano, en desuso) |

- El IEEE divide la capa de enlace de datos de OSI en dos subcapas: LLC (control lógico del enlace, común e independiente del medio: multiplexación de protocolos, control de flujo y errores) y MAC (control de acceso al medio, específica de cada tecnología: direccionamiento físico, entramado y acceso al medio compartido).

### 4. Técnicas de transmisión
- Banda base: la señal digital ocupa todo el ancho de banda del medio y se transmite sin modular (Ethernet). Banda ancha: la señal se modula sobre portadoras y el medio se divide en canales por frecuencia (televisión por cable, xDSL).
- Codificación de línea en Ethernet: Manchester (10 Mbit/s: transición en mitad de cada bit, autosincronizable), 4B/5B con MLT-3 (100BASE-TX), 8B/10B (Gigabit sobre fibra), PAM-5 (1000BASE-T, que usa los 4 pares a la vez en ambos sentidos), 64B/66B y PAM-16 (10GBASE-T), PAM-4 (25 Gbit/s y superiores).
- Modos de funcionamiento: semidúplex (half-duplex, con detección de colisiones) y dúplex completo (full-duplex: sin colisiones en enlaces conmutados punto a punto). La autonegociación acuerda velocidad y modo; una discordancia de dúplex provoca errores y lentitud.
- Detección de errores: secuencia de comprobación de trama (FCS) con CRC de 32 bits en Ethernet; las tramas erróneas se descartan.

### 5. Métodos de acceso al medio
| Método | Funcionamiento | Uso |
| --- | --- | --- |
| CSMA/CD (detección de colisiones) | Escuchar antes de transmitir; si el medio está libre, transmitir; si se detecta una colisión, enviar una señal de atasco (jam), detenerse y esperar un tiempo aleatorio (retroceso exponencial binario) antes de reintentar | Ethernet compartida (semidúplex): bus y concentradores |
| CSMA/CA (evitación de colisiones) | Escuchar, esperar intervalos (DIFS) y un tiempo aleatorio, transmitir y esperar un acuse de recibo (ACK); opcionalmente reservar el medio con RTS/CTS (problema del nodo oculto). No puede detectar colisiones en radio | Wi-Fi (802.11) |
| Paso de testigo (token passing) | Un testigo circula entre las estaciones y solo transmite quien lo posee; acceso determinista y sin colisiones | Token Ring (802.5), FDDI, Token Bus |
| Sondeo (polling) y TDMA | Un nodo maestro concede turnos / ranuras de tiempo fijas | Redes industriales, telefonía móvil |
| Conmutación | Cada equipo tiene un enlace dedicado dúplex con el conmutador: no hay medio compartido ni colisiones | Ethernet actual |

### 6. Ethernet
- Creada en Xerox PARC (Robert Metcalfe, 1973) y estandarizada como IEEE 802.3. Trama: preámbulo y delimitador, MAC de destino (6 bytes), MAC de origen (6), etiqueta 802.1Q opcional (4), tipo o longitud (2), datos (de 46 a 1500 bytes) y FCS (4). Tamaño mínimo de trama 64 bytes y máximo 1518 (1522 con VLAN). Jumbo frames: carga útil de hasta unos 9000 bytes en redes que lo admitan.
- Nomenclatura: velocidad + BASE (banda base) + medio. Ejemplos: 10BASE-T, 100BASE-TX (Fast Ethernet), 1000BASE-T (Gigabit sobre cobre Cat 5e, 100 m), 1000BASE-SX y LX (Gigabit sobre fibra multimodo y monomodo), 10GBASE-T (Cat 6A, 100 m), 10GBASE-SR/LR (fibra), 25G, 40G (40GBASE-SR4 sobre transceptores QSFP+), 100G, 400G y 800G.
- Transceptores intercambiables: SFP (1 Gbit/s), SFP+ (10 Gbit/s), SFP28 (25), QSFP+ (40 Gbit/s agregados: 4 × 10), QSFP28 (100), QSFP-DD y OSFP (400/800). Cables DAC de cobre para distancias cortas.
- Dirección MAC: unidifusión, multidifusión (bit menos significativo del primer octeto a 1) y difusión (FF:FF:FF:FF:FF:FF).
- Ethernet eficiente energéticamente (802.3az) y Ethernet industrial (PROFINET, EtherCAT).

### 7. Dispositivos de interconexión
| Dispositivo | Capa OSI | Funcionamiento |
| --- | --- | --- |
| Repetidor | 1 (física) | Regenera y amplifica la señal para extender la distancia; no filtra nada |
| Concentrador (hub) | 1 (física) | Repetidor multipuerto: reenvía lo que recibe por todos los puertos. Todos los puertos forman un único dominio de colisión y de difusión; semidúplex |
| Puente (bridge) | 2 (enlace) | Une segmentos y filtra tramas por dirección MAC aprendiendo dónde está cada equipo; separa dominios de colisión |
| Conmutador (switch) | 2 (enlace) | Puente multipuerto de alto rendimiento: tabla MAC (CAM), cada puerto es un dominio de colisión independiente, dúplex completo, VLAN. Modos de reenvío: almacenamiento y reenvío (store-and-forward: comprueba la FCS), corte (cut-through) y libre de fragmentos. Reenvía la difusión a todos los puertos de la VLAN |
| Conmutador de capa 3 (multicapa) | 2 y 3 | Conmuta y además enruta entre VLAN en hardware |
| Router (encaminador) | 3 (red) | Interconecta redes distintas y elige la ruta según la dirección IP (tabla de encaminamiento); separa dominios de difusión; NAT, ACL, VPN |
| Pasarela (gateway) | 4-7 | Traduce entre protocolos o arquitecturas diferentes (pasarela de aplicación, de correo, VoIP) |
| Punto de acceso (AP) | 2 | Conecta equipos inalámbricos a la red cableada (puente 802.11 ↔ 802.3) |

- Dominio de colisión: zona donde dos tramas simultáneas colisionan (cada puerto de un switch es uno). Dominio de difusión: zona a la que llega una trama de difusión; lo delimitan los routers y las VLAN.
- Spanning Tree Protocol (STP, IEEE 802.1D): evita bucles en redes de conmutadores con enlaces redundantes eligiendo un puente raíz y bloqueando los puertos redundantes (estados de bloqueo, escucha, aprendizaje y envío; convergencia de 30-50 s). RSTP (IEEE 802.1w) converge en segundos; MSTP (802.1s) crea instancias por grupos de VLAN. Sin STP, un bucle provoca tormentas de difusión.
- Agregación de enlaces (LACP, IEEE 802.3ad, hoy 802.1AX; EtherChannel en Cisco): combina varios puertos físicos en un enlace lógico de mayor capacidad y redundancia.
- Alimentación a través de Ethernet (PoE): IEEE 802.3af (PoE, hasta 15,4 W por puerto), 802.3at (PoE+, 30 W) y 802.3bt (PoE++: tipo 3 hasta 60 W y tipo 4 hasta 90-100 W, usando los 4 pares). Alimenta teléfonos IP, puntos de acceso y cámaras.
- Apilamiento (stacking) de conmutadores y chasis modulares para alta densidad; conmutadores gestionables frente a no gestionables.

### 8. Cableado estructurado
- Sistema de cableado normalizado (ANSI/TIA-568, ISO/IEC 11801, EN 50173) independiente de las aplicaciones, que permite conectar cualquier equipo en cualquier punto. Subsistemas: acometida o entrada al edificio, sala de equipos, cableado troncal o vertical (backbone, normalmente fibra), armarios o cuartos de telecomunicaciones por planta, cableado horizontal (máximo 90 m de enlace permanente más 10 m de latiguillos: 100 m de canal) y área de trabajo (tomas RJ-45).
- Elementos: armarios rack de 19 pulgadas (unidades U), paneles de parcheo, latiguillos, canalizaciones y etiquetado. Certificación del cableado con equipos de medida.
- Categorías y clases: Cat 5e/Clase D (100 MHz), Cat 6/Clase E (250 MHz), Cat 6A/Clase EA (500 MHz, 10GBASE-T a 100 m), Cat 7/Clase F y Cat 8 (centros de datos). Fibra: OM3, OM4 y OM5 multimodo; OS2 monomodo.
- Esquemas de conexión T568A y T568B: cable directo (ambos extremos iguales) y cruzado (uno de cada; hoy innecesario gracias a Auto-MDIX).

### Trampas típicas del tribunal INAP
- El estándar IEEE 802.3 define Ethernet (capa física y MAC); 802.11, Wi-Fi; 802.1Q, las VLAN.
- CSMA/CD es de Ethernet cableada; CSMA/CA, de Wi-Fi.
- Un hub reenvía por todos los puertos (un dominio de colisión); un switch aprende las MAC.
- El router separa dominios de difusión; el switch no (salvo con VLAN).
- RSTP es IEEE 802.1w; STP, 802.1D; MSTP, 802.1s.
- Jumbo frame: hasta unos 9000 bytes de carga útil; MTU estándar de Ethernet: 1500.
- PoE++ (802.3bt) llega a 60 W (tipo 3) y 90 W (tipo 4).
- Cableado horizontal: 90 m de enlace permanente + 10 m de latiguillos.
- La topología física habitual de Ethernet es en estrella.
- QSFP+ ofrece 40 Gbit/s agregados; SFP+, 10 Gbit/s.

### Preguntas oficiales reales INAP 2019-2025 (15 preguntas)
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
12. **[2018]** Seleccione cuál de las siguientes tecnologías Ethernet está basada exclusivamente en fibra óptica multimodo con una velocidad de transmisión de 1000 Mbps:
   - **Respuesta correcta:** 1000BASE-SX.
   - **Clave:** 1000BASE-SX usa fibra multimodo; LX admite multimodo y monomodo, ZX es monomodo de largo alcance y T usa cobre.
13. **[2018]** De entre los siguientes, ¿qué dispositivo utiliza tablas de encaminamiento?
   - **Respuesta correcta:** Un router.
   - **Clave:** El router encamina en la capa 3 usando tablas de encaminamiento; el switch usa tablas MAC.
14. **[2018]** ¿Cuál de las siguientes opciones representa el nombre de los paquetes que utiliza el protocolo STP para determinar la topología de la red y evitar la aparición de bucles en redes de datos?
   - **Respuesta correcta:** BPDUs (Bridge Protocol Data Units)
   - **Clave:** STP intercambia BPDU (Bridge Protocol Data Units) para elegir el puente raíz y bloquear enlaces redundantes.
15. **[2024]** Indique la respuesta INCORRECTA respecto a PoE (Power over Ethernet):
   - **Respuesta correcta:** El último estándar de PoE activo es el IEEE 802.3at.
   - **Clave:** Respuesta según la plantilla definitiva del INAP: d) El último estándar de PoE activo es el IEEE 802.3at.
