# TAI 2027 · Bloque IV: Sistemas y Comunicaciones (Temas 1 a 10)
Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).

## Tema IV.1: Administración del sistema operativo y del software de base; actualización, mantenimiento y reparación

Funciones del administrador de sistemas y software de base; administración de Linux (usuarios, permisos, procesos, servicios, paquetes, discos y LVM, red, registros, tareas y seguridad) y de Windows (herramientas, usuarios y grupos, Active Directory, directivas de grupo, PowerShell, servicios, IIS y registro de eventos); gestión de actualizaciones y parches; mantenimiento y reparación de sistemas. Incluye permisos de Linux en detalle, scripts en Bash y PowerShell, versiones vigentes en diciembre de 2026 y el enfoque del supuesto práctico.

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

### 9. Permisos de Linux en detalle
| Octal | Símbolos | Significado |
| --- | --- | --- |
| 7 | rwx | lectura (4) + escritura (2) + ejecución (1) |
| 6 | rw- | lectura y escritura |
| 5 | r-x | lectura y ejecución (en un directorio: listar y entrar) |
| 4 | r-- | solo lectura |
| 0 | --- | sin permisos |

- Orden de los tríos: propietario (u), grupo (g) y otros (o). chmod 750 = rwxr-x---; chmod 644 = rw-r--r-- (habitual en ficheros); chmod 755 = rwxr-xr-x (habitual en directorios y scripts).
- En ls -l, el primer carácter indica el tipo: - fichero, d directorio, l enlace simbólico, b dispositivo de bloques, c de caracteres.
- umask resta permisos a los de partida (666 en ficheros y 777 en directorios): con umask 022 los ficheros nacen 644 y los directorios 755.
- Permisos especiales: SUID (4xxx, el programa se ejecuta con los permisos del propietario, como /usr/bin/passwd: aparece una «s» en la x del propietario), SGID (2xxx, en directorios los ficheros heredan el grupo) y sticky bit (1xxx, en /tmp solo el propietario puede borrar sus ficheros: aparece una «t»).
- Enlaces: duro (ln, mismo inodo, no cruza sistemas de ficheros ni apunta a directorios) y simbólico (ln -s, acceso directo que se rompe si se borra el original).

### 10. Scripts y automatización
- Bash: primera línea #!/bin/bash (shebang); variables NOMBRE=valor (sin espacios) y $NOMBRE; argumentos $1, $2, $# (número) y $@ (todos); $? código de salida del último comando (0 = éxito); estructuras if [ -f fichero ]; then … fi, for i in …; do … done, while y case.
- Redirecciones: > (sobrescribe), >> (añade), 2> (errores), 2>&1 (errores a la salida estándar), < (entrada) y | (tubería). Ejemplo: grep -i error /var/log/messages | wc -l cuenta las líneas con «error».
- Herramientas de texto: grep (buscar), sed (editar flujos: sed 's/viejo/nuevo/g'), awk (procesar columnas: awk -F: '{print $1}' /etc/passwd lista los usuarios), cut, sort, uniq, wc, head y tail.
- PowerShell: trabaja con objetos, no con texto; tubería de objetos (Get-Process | Sort-Object CPU -Descending | Select-Object -First 5); variables $nombre; directiva de ejecución (Set-ExecutionPolicy RemoteSigned); scripts .ps1; PowerShell 7 es multiplataforma.
- Automatización a escala: Ansible (sin agente, por SSH, playbooks en YAML), Puppet y Chef (con agente), PowerShell DSC, Terraform (infraestructura como código) y orquestación de tareas con cron o el Programador de tareas.

### 11. Versiones y ciclo de vida (diciembre de 2026)
| Sistema | Situación |
| --- | --- |
| Windows 11 | Versiones anuales de características (24H2, 25H2); requiere TPM 2.0 y arranque seguro UEFI |
| Windows 10 | Sin soporte desde el 14-10-2025; solo actualizaciones de seguridad extendidas (ESU) de pago o en programas concretos |
| Windows Server 2025 | Versión de servicio a largo plazo (LTSC) vigente, publicada en noviembre de 2024; Windows Server 2016 sale de soporte extendido en enero de 2027 |
| Red Hat Enterprise Linux | RHEL 10 (2025) y RHEL 9; ciclo de 10 años por versión principal. Derivados compatibles: Rocky Linux, AlmaLinux y Oracle Linux |
| Ubuntu | 26.04 LTS «Resolute Raccoon» (23-4-2026), con 5 años de soporte estándar (hasta 2031) ampliables con Ubuntu Pro (ESM) |
| Debian | Debian 13 «trixie» (2025) como versión estable |

- Un sistema sin soporte deja de recibir parches de seguridad: el ENS obliga a mantener los sistemas actualizados o, si no es posible, a aplicar medidas compensatorias y planificar su sustitución.

### 12. Cómo lo pregunta el tribunal
- Primera parte (75 preguntas oficiales entre 2018 y 2025): órdenes de Linux (chmod, mkdir -p, kill, hostname -f, apt update, tar, fsck), de Windows (sfc, DISM, chkdsk, ipconfig, net localgroup, robocopy), Active Directory (FSMO, GPO, PSO) y tipos de mantenimiento.
- Supuesto del Bloque IV: casi siempre hay preguntas de diagnóstico: «el servicio no arranca» (systemctl status y journalctl), «no hay conexión» (ip route, ss, firewall-cmd), «disco lleno» (df -h, du -sh, lvextend -r), «replicación de AD» (repadmin, dcdiag), «copia de seguridad» (tar o robocopy) y versión del sistema (cat /etc/os-release, uname -r).
- Técnica: lee bien las opciones de cada orden (un solo guion, mayúsculas, el orden de origen y destino) porque las respuestas incorrectas suelen diferir en un detalle.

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
- apt update solo actualiza la lista de paquetes; apt upgrade instala las nuevas versiones.
- fsck se ejecuta sobre un sistema de ficheros DESMONTADO.
- chmod 644: el propietario lee y escribe; grupo y otros solo leen.
- El sticky bit (t) en /tmp impide borrar ficheros ajenos; SUID (s) ejecuta con los permisos del propietario.
- $? devuelve el código de salida del último comando; 0 significa éxito.
- Windows 10 está fuera de soporte desde el 14-10-2025.

### Flashcards de memorización rápida
- **P:** Arrancar un servicio ahora y dejarlo activo en cada arranque **R:** systemctl enable --now servicio.
- **P:** Ver las últimas 50 líneas del registro de un servicio **R:** journalctl -u servicio -n 50.
- **P:** Puertos en escucha y proceso asociado en Linux **R:** ss -tulpn (o netstat -tulpn).
- **P:** chmod 750 **R:** rwxr-x---: el propietario todo, el grupo lee y ejecuta, otros nada.
- **P:** Ampliar un volumen lógico y su sistema de ficheros **R:** lvextend -r -L +50G /dev/vg/lv.
- **P:** Crear una copia comprimida con tar **R:** tar -czvf copia.tar.gz directorio/ (extraer con -xzvf).
- **P:** Reparar archivos de sistema en Windows **R:** sfc /scannow; si falla, DISM /Online /Cleanup-Image /RestoreHealth.
- **P:** Errores del disco en Windows **R:** chkdsk C: /f /r.
- **P:** Orden de aplicación de las GPO **R:** LSDOU: Local, Sitio, Dominio y UO; prevalece la última.
- **P:** Roles FSMO por bosque y por dominio **R:** Bosque: esquema y nomenclatura de dominios. Dominio: emulador de PDC, RID e infraestructura.
- **P:** Directiva de contraseñas distinta para un grupo **R:** Objeto de configuración de contraseña (PSO, fine-grained).
- **P:** Diagnóstico de la replicación de AD **R:** repadmin /replsummary, repadmin /showrepl y dcdiag.
- **P:** Copiar un árbol de directorios con robocopy **R:** robocopy origen destino /E (incluye subdirectorios vacíos).
- **P:** Tipos de mantenimiento **R:** Correctivo, preventivo, predictivo y adaptativo/perfectivo (evolutivo).
- **P:** Versión de la distribución y del núcleo **R:** cat /etc/os-release (o /etc/redhat-release) y uname -r.

### Preguntas oficiales reales INAP 2019-2025 (21 preguntas)
1. **[2025]** En Linux, para ver en tiempo real el contenido de un fichero de registro a medida que crece, se puede usar el comando:
   - **Respuesta correcta:** tail -f
   - **Clave:** tail -f muestra las últimas líneas del fichero y sigue mostrando lo que se añade (útil para logs). tail -n N fija el número de líneas.
2. **[2025]** Una tarea en el Crontab de Linux con la especificación de tiempo 0 5 8 11 * se ejecutará:
   - **Respuesta correcta:** A las 05:00 del día 8 de noviembre.
   - **Clave:** Los campos de cron son minuto, hora, día del mes, mes y día de la semana: «0 5 8 11 *» se ejecuta a las 05:00 del 8 de noviembre.
3. **[2025]** Al administrar la seguridad de usuarios en Windows Server, ¿qué objeto de Directorio Activo (AD) permite aplicar políticas de contraseña diferentes a usuarios o grupos específicos dentro de un mismo dominio?
   - **Respuesta correcta:** Password Settings Object (PSO).
   - **Clave:** Los Password Settings Objects (directivas de contraseña específicas o «fine-grained») permiten aplicar políticas de contraseña y bloqueo distintas a usuarios o grupos globales dentro del mismo dominio.
4. **[2024]** El comando sfc /scannow:
   - **Respuesta correcta:** Examina todos los archivos de sistema protegidos y reemplaza los archivos dañados con una copia en caché.
   - **Clave:** sfc /scannow (System File Checker) examina los archivos protegidos del sistema y sustituye los dañados por una copia en caché.
5. **[2019]** En una distribución Linux, ¿qué directorio contiene, entre otros, los ficheros de configuración tanto a nivel de componentes del sistema operativo en sí, como de los programas y aplicaciones instaladas a posteriori?
   - **Respuesta correcta:** /etc
   - **Clave:** /etc contiene los ficheros de configuración del sistema y de las aplicaciones. /root es el directorio personal del superusuario, /bin contiene binarios básicos y /dev, los dispositivos.
6. **[2019]** En los sistemas Linux, si se ejecuta el comando chmod 640 para modificar los permisos de un archivo, ¿qué permisos estoy asignando?
   - **Respuesta correcta:** Acceso de lectura y escritura al propietario, acceso de lectura al grupo, y ningún acceso al resto de usuarios.
   - **Clave:** En chmod 640, el 6 (rw-) es para el propietario, el 4 (r--) para el grupo y el 0 (---) para los demás.
7. **[2019]** En Linux, ¿cuál de las siguientes opciones utilizaría para conocer qué puertos tiene abiertos un servidor?
   - **Respuesta correcta:** nmap
   - **Clave:** nmap es un escáner de red que detecta los puertos abiertos y los servicios de un equipo. En local también pueden usarse ss -tuln o netstat.
8. **[2019]** En sistemas Debian, ¿cuál de los siguientes comandos permitiría descargar la información de los paquetes desde todas las fuentes configuradas?
   - **Respuesta correcta:** apt update
   - **Clave:** apt update descarga la lista de paquetes de todas las fuentes configuradas. apt upgrade instala las actualizaciones y full-upgrade puede además añadir o quitar paquetes.
9. **[2019]** ¿Qué comando se debe ejecutar para mostrar un listado de los servicios en ejecución en un ordenador con sistema operativo Windows 10?
   - **Respuesta correcta:** Net start
   - **Clave:** net start, sin argumentos, lista los servicios de Windows que se están ejecutando. En PowerShell también existe Get-Service.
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
14. **[2025]** En Linux, para ver en tiempo real el contenido de un fichero de registro a medida que crece, se puede usar el comando:
   - **Respuesta correcta:** tail -f
   - **Clave:** tail -f muestra las últimas líneas del fichero y sigue mostrando lo que se añade (útil para logs). tail -n N fija el número de líneas.
15. **[2019]** En los sistemas Linux, el comando pwd permite:
   - **Respuesta correcta:** Mostrar el nombre del directorio de trabajo actual.
   - **Clave:** pwd (print working directory) muestra la ruta del directorio actual. passwd cambia la contraseña, ps muestra los procesos y cd cambia de directorio.
16. **[2019]** En Linux, ¿cuál de las siguientes opciones utilizaría para conocer qué puertos tiene abiertos un servidor?
   - **Respuesta correcta:** nmap
   - **Clave:** nmap es un escáner de red que detecta los puertos abiertos y los servicios de un equipo. En local también pueden usarse ss -tuln o netstat.
17. **[2019]** ¿Qué comando se debe ejecutar para mostrar un listado de los servicios en ejecución en un ordenador con sistema operativo Windows 10?
   - **Respuesta correcta:** Net start
   - **Clave:** net start, sin argumentos, lista los servicios de Windows que se están ejecutando. En PowerShell también existe Get-Service.
18. **[2018]** En el lenguaje de script Powershell, indique qué comando (cmdlet) utilizaría si quisiera crear un alias de otro cmdlet:
   - **Respuesta correcta:** set-alias
   - **Clave:** Set-Alias crea o cambia un alias de un cmdlet; por ejemplo, Set-Alias np notepad. New-Alias también crea alias, pero falla si el alias ya existe.
19. **[2018]** En sistemas Linux, ¿qué comando muestra en pantalla por cada archivo el nombre de archivo, propietario y grupo, entre otra información?
   - **Respuesta correcta:** getfacl
   - **Clave:** getfacl muestra, para cada fichero, su nombre, propietario y grupo (como comentarios) y sus listas de control de acceso (ACL). file identifica el tipo de fichero y modprobe carga módulos del kernel.
20. **[2018]** Indique cuál de los siguientes términos se corresponde con un servicio que permite a los administradores de tecnologías de la información implementar las actualizaciones de productos de Microsoft más recientes:
   - **Respuesta correcta:** WSUS
   - **Clave:** WSUS (Windows Server Update Services) permite a los administradores gestionar y distribuir las actualizaciones de Microsoft dentro de la red. apt-get y yum son gestores de paquetes de Linux.
21. **[2018]** ¿Desde línea de comandos, en Windows 10, con los privilegios adecuados, cómo podemos cambiar la contraseña de un usuario llamado "pepe"?
   - **Respuesta correcta:** net user pepe *
   - **Clave:** net user pepe * pide la nueva contraseña de forma interactiva sin mostrarla.

## Tema IV.2: Administración de bases de datos. Sistemas de almacenamiento y su virtualización. Políticas de copias de seguridad y recuperación. Virtualización de sistemas y de puestos

Tema fundamental del Bloque IV y pieza central de prácticamente todos los supuestos prácticos de Sistemas (57 preguntas oficiales entre 2018 y 2025). Cubre la administración diaria de los principales SGBD (Oracle, SQL Server, PostgreSQL y MySQL/MariaDB), las arquitecturas de almacenamiento (DAS, NAS, SAN), todos los niveles RAID (0, 1, 2, 3, 4, 5, 6 y 10), la virtualización del almacenamiento (LVM2, Thin Provisioning, deduplicación, SDS y VTL), las políticas de copias de seguridad y recuperación ante desastres (completa, incremental, diferencial, snapshots, regla 3-2-1-1-0, RPO/RTO y ENS) y la virtualización de servidores (hipervisores tipo 1 y 2) y de puestos de trabajo (VDI persistente y no persistente).

### Ideas clave para el examen
- Puertos por defecto de SGBD: SQL Server TCP 1433 · Oracle TCP 1521 · MySQL/MariaDB TCP 3306 · PostgreSQL TCP 5432.
- Almacenamiento: DAS = conexión directa; NAS = nivel de FICHERO en red LAN (SMB/CIFS, NFS); SAN = nivel de BLOQUE en red dedicada (Fibre Channel, iSCSI, NVMe-oF).
- RAID críticos: RAID 0 (striping, 0 tolerancia), RAID 1 (espejo, mín. 2), RAID 2 (códigos Hamming), RAID 4 (bloques + 1 disco de paridad dedicada), RAID 5 (paridad distribuida, mín. 3, tolera 1 fallo), RAID 6 (doble paridad distribuida, mín. 4, tolera 2 fallos), RAID 10 (1+0, mín. 4).
- LVM2 en Linux: PV (disco/partición) → VG (grupo de volúmenes) → LV (volumen lógico). Al ampliar un LV (lvextend) hay que ampliar después el sistema de archivos (xfs_growfs o resize2fs), salvo usar lvextend -r.
- Copia diferencial guarda cambios desde la ÚLTIMA COMPLETA (restaura con completa + última diferencial); incremental guarda cambios desde la ÚLTIMA DE CUALQUIER TIPO (restaura completa + todas las incrementales en orden).
- Un snapshot NO es una copia de seguridad: es una captura puntual dependiente del mismo almacenamiento; si falla la cabina o se cifra el volumen, el snapshot también se pierde.
- Regla 3-2-1 (evolucionada a 3-2-1-1-0): 3 copias de los datos, en 2 soportes distintos, 1 fuera de las instalaciones, 1 inmutable o desconectada (air-gapped) frente a ransomware y 0 errores en pruebas de restauración.
- Hipervisor Tipo 1 (bare-metal: ESXi, Hyper-V, KVM, Xen, PowerVM) corre directo sobre el hardware sin SO anfitrión; Tipo 2 (VirtualBox, VMware Workstation) corre sobre un SO anfitrión. En VDI no persistente todos parten de la misma imagen maestra y no guardan cambios locales.

### Normativa y referencias oficiales
- CCN-STIC 804 · Guía de implantación del ENS (copias de seguridad y continuidad) (https://www.ccn-cert.cni.es/es/guias/guias-series-ccn-stic/guias-de-acceso-publico-ccn-stic.html)
- Real Decreto 311/2022 · Esquema Nacional de Seguridad (medida mp.info.6 copias de seguridad) (https://www.boe.es/eli/es/rd/2022/05/03/311/con)
- Red Hat Enterprise Linux · Gestión de volúmenes lógicos (LVM2) (https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/)
- PostgreSQL · Administración, psql y copias de seguridad (https://www.postgresql.org/docs/current/admin.html)
- Oracle · Database Administrator's Guide y RMAN (https://docs.oracle.com/en/database/oracle/oracle-database/)
- Microsoft Learn · Administración de SQL Server y Hyper-V (https://learn.microsoft.com/es-es/sql/relational-databases/)

### 1. Administración de bases de datos: tareas del DBA y arquitectura de los 4 SGBD
El administrador de bases de datos (DBA) garantiza la disponibilidad, rendimiento, integridad y seguridad de los datos. Sus tareas abarcan la gestión de almacenamiento lógico y físico, cuentas y privilegios (mínimo privilegio), monitorización de bloqueos y consultas lentas, copias de seguridad con pruebas periódicas de restauración, alta disponibilidad (replicación, Always On, Data Guard) y parcheado.

| SGBD | Puerto TCP | Conceptos y comandos preguntados en el INAP |
| --- | --- | --- |
| Oracle Database | 1521 | Tablespace = unidad lógica de almacenamiento (agrupa datafiles físicos). Memoria: SGA (compartida) y PGA (por proceso). Copias con RMAN (RMAN> list script names; lista scripts globales y locales). Exportación lógica: Data Pump (expdp/impdp) |
| Microsoft SQL Server | 1433 | Instantáneas de BD (Database Snapshots: vista estática de solo lectura en un punto temporal para informes/reversión rápida). Servicios: Motor BD, SQL Server Agent (jobs). Alta disponibilidad: Always On Availability Groups |
| PostgreSQL | 5432 | Cliente interactivo psql: \list (o \l) lista bases de datos, \c bd conecta, \dt lista tablas, \du lista roles. WAL (Write-Ahead Logging) para recuperación PITR. VACUUM recupera espacio de tuplas muertas. Backups: pg_dump / pg_basebackup |
| MySQL / MariaDB | 3306 | Motor transaccional por defecto InnoDB (ACID, bloqueos de fila). Usuarios y hosts permitidos: SELECT user, host FROM mysql.user;. Backups lógicos: mysqldump; replicación mediante binlog |

### 2. Arquitecturas de almacenamiento: DAS, NAS y SAN
Elegir entre almacenamiento directo, en red de ficheros o red de área de almacenamiento depende del tipo de carga (servidores de ficheros vs. bases de datos y clústeres de virtualización).

| Arquitectura | Nivel de acceso | Protocolos habituales | Uso típico en la AGE |
| --- | --- | --- | --- |
| DAS (Direct Attached Storage) | Bloque (local) | SATA, SAS, NVMe/PCIe | Discos internos del servidor o cabinas conectadas directamente sin red de por medio |
| NAS (Network Attached Storage) | Fichero (compartido en LAN) | SMB/CIFS (Windows, TCP 445), NFS (Linux/Unix) | Carpetas compartidas departamentales, repositorios de documentos y copias secundarias |
| SAN (Storage Area Network) | Bloque (red dedicada) | Fibre Channel (FC), iSCSI (sobre TCP/IP 3260), FCoE, NVMe-oF | Almacenamiento de alto rendimiento para BBDD críticas y datastores de hipervisores (LUNs) |

- En una SAN los servidores ven los volúmenes remotos (LUN — Logical Unit Number) como si fueran discos locales sin formato y aplican su propio sistema de archivos (VMFS, NTFS, ext4/XFS). En un NAS el sistema de archivos lo gestiona la propia cabina NAS.
- Multipathing (MPIO / DM-Multipath): proporciona múltiples caminos físicos entre el servidor y la cabina SAN para tolerancia a fallos de HBA/switch y balanceo de carga.

### 3. Sistemas RAID: todos los niveles, fórmulas y tolerancia a fallos
RAID (Redundant Array of Independent Disks) combina varios discos físicos en una o varias unidades lógicas para aumentar rendimiento, redundancia o ambos. Puede implementarse por hardware (controladora dedicada con caché protegida por batería/supercondensador) o por software (mdadm en Linux, Storage Spaces en Windows, ZFS RAID-Z).

| Nivel | Mín. discos | Técnica | Tolerancia a fallos | Capacidad útil |
| --- | --- | --- | --- | --- |
| RAID 0 | 2 | Striping puro (división en bloques) | 0 discos (NO tolera fallos) | N × disco (100 %) |
| RAID 1 | 2 | Mirroring (espejo exacto) | 1 disco | N/2 (50 %) |
| RAID 2 | 3+ | Striping a nivel de bit + códigos de Hamming (ECC) | 1 disco (en desuso) | Variable |
| RAID 3 / 4 | 3 | RAID 3: bytes + 1 disco paridad dedicada · RAID 4: bloques + 1 disco paridad dedicada | 1 disco (cuello de botella en disco de paridad) | (N − 1) × disco |
| RAID 5 | 3 | Bloques con paridad DISTRIBUIDA (acceso independiente) | 1 disco | (N − 1) × disco |
| RAID 6 | 4 | Bloques con DOBLE paridad distribuida (P+Q) | 2 discos simultáneos | (N − 2) × disco |
| RAID 10 (1+0) | 4 (par) | Striping sobre parejas en espejo | 1 disco por cada espejo | 50 % |

- Hot Spare: disco de reserva en caliente que entra automáticamente en reconstrucción (rebuild) cuando falla un disco del array.
- Trampa habitual: RAID 4 usa UN único disco dedicado de paridad (NO dos); RAID 0 NO es tolerante a fallos; RAID nunca sustituye a una copia de seguridad (si borras un fichero o entra ransomware, se replica instantáneamente en todos los discos del RAID).

### 4. Gestión de volúmenes en Linux (LVM2) y comprobación de sistemas de ficheros
LVM2 (Logical Volume Manager) añade una capa de virtualización de almacenamiento local en Linux que permite redimensionar particiones en caliente, combinar discos distintos y crear snapshots.

- Arquitectura de 3 capas LVM2: Physical Volume (PV, disco o partición inicializada con pvcreate) → Volume Group (VG, agrupación de PVs con vgcreate) → Logical Volume (LV, volumen presentable al SO con lvcreate sobre el que se crea el sistema de ficheros mkfs.xfs / mkfs.ext4).
- Ampliación de un LV (preguntada en supuesto 2025 Modelo A): si vg_datos tiene 200 GiB libres y el LV ocupa 400 GiB, el procedimiento correcto es 1) extender el volumen lógico a 600 GiB (lvextend -L 600G /dev/vg_datos/lv_bd o lvextend -l +100%FREE ...) y 2) ampliar a continuación el sistema de ficheros (xfs_growfs /punto_montaje en XFS o resize2fs /dev/... en ext4). El modificador -r de lvextend ejecuta ambos pasos seguidos.
- Nota crítica de XFS vs. ext4: XFS se puede ampliar en caliente pero NO se puede reducir; ext4 permite reducirse desmontado.
- Reparación de errores en particiones Linux (preguntada en supuesto 2024): fsck -y /dev/sda8 (siempre con la partición desmontada o montada en solo lectura; para XFS se usa xfs_repair).

### 5. Virtualización del almacenamiento: Thin Provisioning, deduplicación, SDS y VTL
Las cabinas modernas y plataformas hiperconvergentes abstraen los discos físicos en pools virtuales gestionados por software para optimizar espacio y rendimiento.

| Técnica | Qué hace exactamente | Ventaja / Riesgo |
| --- | --- | --- |
| Thin Provisioning (aprovisionamiento fino) | Asigna espacio lógico superior al físico disponible y solo consume bloques reales a medida que se escriben datos | Maximiza el aprovechamiento; exige monitorizar el pool para no agotarlo (overcommitment) |
| Thick Provisioning | Reserva de antemano todo el espacio físico asignado al volumen | Garantiza espacio y rendimiento predecible, pero desperdicia bloques libres |
| Deduplicación | Elimina bloques o ficheros idénticos guardando una sola copia y punteros (en línea o posproceso) | Ahorro masivo en VDI y backups; mayor consumo de CPU/RAM |
| Storage Tiering | Mueve automáticamente datos calientes a NVMe/SSD y datos fríos a HDD/cinta | Equilibra coste y latencia |
| SDS (Software-Defined Storage) | Desacopla el plano de control de almacenamiento del hardware propietario (Ceph, vSAN, Storage Spaces Direct) | Escalado horizontal en servidores estándar (hiperconvergencia) |
| VTL (Virtual Tape Library) | Emula librerías y cintas magnéticas sobre almacenamiento en disco (deduplicado) | Permite sustituir cintas físicas sin cambiar el software de backup heredado (preguntado en supuesto 2025 Ext.) |

### 6. Políticas de copias de seguridad (Backup): tipos, rotaciones y regla 3-2-1-1-0
Una política de copias de seguridad define qué se copia, con qué frecuencia, cuánto tiempo se retiene, dónde se guarda y cómo se verifica su restauración. En el sector público español es obligatoria la medida mp.info.6 del ENS (RD 311/2022).

| Tipo de backup | Qué guarda | Velocidad de copia | Qué se necesita para restaurar |
| --- | --- | --- | --- |
| Completa (Full) | Todos los datos seleccionados (limpia bit de archivo) | Lenta (máximo espacio) | Solo la última copia completa |
| Incremental | Cambios desde la ÚLTIMA copia de CUALQUIER tipo (limpia bit) | Muy rápida (mínimo espacio) | Última completa + TODAS las incrementales posteriores en orden (si falla una, se rompe la cadena) |
| Diferencial | Cambios acumulados desde la ÚLTIMA COMPLETA (NO limpia bit) | Intermedia (crece cada día) | Solo 2 juegos: última completa + última diferencial |
| Completa sintética | El servidor de backup fusiona la última completa + incrementales sin volver a leer del cliente | Sin impacto en producción | Un único juego consolidado |

- Regla 3-2-1 (preguntada en 2024 y 2025): 3 copias de los datos (producción + 2 backups), en 2 soportes/medios diferentes, con al menos 1 copia fuera de las instalaciones (off-site). Su extensión moderna frente a ransomware es 3-2-1-1-0: añadir 1 copia inmutable o desconectada (air-gapped / WORM) y 0 errores verificados mediante pruebas periódicas de restauración.
- Esquemas de rotación: GFS (Grandfather-Father-Son: diarias → semanales → mensuales/anuales) y Torre de Hanói.
- Métricas de continuidad de negocio: RPO (Recovery Point Objective) = cantidad máxima de datos que podemos permitirnos perder (marca la frecuencia del backup/réplica); RTO (Recovery Time Objective) = tiempo máximo tolerable de interrupción hasta volver a operar.

### 7. Snapshot vs. Backup: diferencias clave
Confundir una instantánea (snapshot) con una copia de seguridad es uno de los errores operativos más graves y una pregunta directa del examen TAI 2025.

- Snapshot (instantánea): captura en segundos el estado de un sistema o volumen en un momento exacto usando punteros (Copy-on-Write o Redirect-on-Write). Es ideal para revertir rápidamente antes de parchear o actualizar software, pero reside en el MISMO almacenamiento y depende del disco base (mantener snapshots abiertos mucho tiempo degrada el rendimiento).
- Backup (copia de seguridad): copia independiente y completa de los datos almacenada en otro soporte y/o ubicación distinta (disco dedicado, cinta/VTL, nube inmutable), diseñada para recuperación ante fallos de hardware, borrado masivo, incendio o ransomware.

### 8. Virtualización de sistemas: hipervisores Tipo 1 y Tipo 2 y capacidades de clúster
La virtualización de servidores permite ejecutar múltiples máquinas virtuales (VMs) aisladas sobre un mismo servidor físico (host), consolidando hardware, reduciendo consumo eléctrico y agilizando despliegues. Un hipervisor o VMM (Virtual Machine Monitor) reparte CPU, RAM, red y almacenamiento entre las VMs.

| Tipo de hipervisor | Arquitectura | Ejemplos reales | Uso recomendado |
| --- | --- | --- | --- |
| Tipo 1 (Bare-metal / Nativo) | Se ejecuta DIRECTAMENTE sobre el hardware físico sin SO anfitrión | VMware ESXi, Microsoft Hyper-V, Linux KVM (RHEL/Proxmox VE), Xen, IBM PowerVM | Servidores en producción y CPDs (máximo rendimiento, aislamiento y seguridad) |
| Tipo 2 (Hosted / Alojado) | Se ejecuta como una aplicación más sobre un SO anfitrión (Windows/Linux/macOS) | Oracle VirtualBox, VMware Workstation/Fusion, Parallels Desktop | Laboratorios, formación y pruebas en puestos de escritorio |

- Tipos de virtualización: virtualización completa (el SO invitado no se modifica; usa extensiones hardware Intel VT-x / AMD-V), paravirtualización (el kernel invitado se modifica con hiperllamadas para cooperar con el hipervisor) y virtualización a nivel de SO (contenedores, tema IV.3).
- Funciones clave en clústeres empresariales: Migración en vivo (vMotion / Live Migration: mueve una VM encendida entre hosts sin corte, requiere almacenamiento compartido), Alta Disponibilidad (HA: reinicia automáticamente las VMs en otro host si cae un servidor físico) y Balanceo dinámico (DRS).

### 9. Virtualización de puestos de trabajo (VDI y DaaS)
VDI (Virtual Desktop Infrastructure) aloja sistemas operativos de escritorio completos dentro de máquinas virtuales en servidores centralizados del CPD y entrega la pantalla al usuario por red mediante protocolos remotos (RDP, Citrix HDX/ICA, VMware Blast Extreme / PCoIP, SPICE). Cuando se contrata gestionado en la nube se denomina DaaS (Desktop as a Service, ej. Windows 365 / Azure Virtual Desktop).

| Modalidad VDI | Cómo funciona | Cuándo usarla |
| --- | --- | --- |
| VDI Persistente | Cada usuario tiene asignada su propia VM dedicada; conserva personalizaciones, apps y datos entre sesiones | Puestos técnicos o usuarios que requieren software específico y entorno propio (mayor coste de almacenamiento/mantenimiento) |
| VDI No Persistente | Todos los usuarios se conectan a un pool creado desde una única imagen maestra (golden image); al cerrar sesión la VM vuelve al estado limpio original | Aulas, atención al público, call centers o puestos estandarizados (fácil parcheo y máxima higiene; los perfiles/datos se guardan fuera en red) |

- Ventajas de VDI: administración centralizada de parches, los datos sensibles nunca salen del CPD (ideal para ENS y teletrabajo), acceso desde clientes ligeros (thin clients) o equipos heterogéneos.
- Inconvenientes: dependencia total de la red (latencia/caídas), inversión inicial en almacenamiento rápido (tormentas de arranque o «boot storms») y licenciamiento.

### 10. Novedades 2025–2026 y relación con el ENS (RD 311/2022)
El panorama de virtualización y copias de seguridad ha vivido cambios relevantes entre 2024 y 2026 que conviene conocer en entrevistas y supuestos prácticos:

- Ecosistema de hipervisores (2024–2026): tras la adquisición de VMware por Broadcom y el cambio a licenciamiento por suscripción, numerosas administraciones públicas han evaluado o migrado cargas a KVM/Proxmox VE, OpenShift Virtualization (KubeVirt) o Hyper-V.
- ENS (RD 311/2022, medida mp.info.6): exige copias de seguridad con pruebas periódicas de recuperación, cifrado en categorías media/alta y protección frente a ransomware mediante copias inmutables o desconectadas (guía CCN-STIC 804).
- Almacenamiento moderno: consolidación de NVMe-oF (NVMe over Fabrics sobre TCP o FC) frente al SCSI tradicional en cabinas all-flash.

### 11. Cómo lo pregunta el tribunal del INAP
Con 57 preguntas oficiales (2018–2025), el tema IV.2 es uno de los pilares fijos tanto de la 1.ª parte como del supuesto de Sistemas:

- Virtualización (preguntadísimo en 2025): definición exacta de hipervisor Tipo 1 (directo sobre hardware sin SO anfitrión, ej. ESXi, PowerVM) vs. Tipo 2; VDI persistente vs. no persistente (trampa habitual: invertir cuál da imagen propia).
- Almacenamiento y RAID: NAS (ficheros en LAN) vs. SAN (bloques), Thin Provisioning, VTL (sustituir cintas), RAID 5 (paridad distribuida), RAID 2 (Hamming), RAID 4 (un solo disco de paridad, no dos) y RAID 0 (NO tolera fallos).
- Copias de seguridad: definición de copia diferencial, regla 3-2-1, diferencia exacta entre snapshot y backup, y descartar tipos inventados («compartimental»).
- Comandos reales en supuestos de Sistemas: ampliar LVM2 (lvextend + xfs_growfs/resize2fs), reparar partición (fsck -y /dev/sda8), puerto de SQL Server (TCP 1433), listar BD en psql (\list), consultar usuarios en MySQL (SELECT user, host FROM mysql.user), tablespace y RMAN list script names en Oracle.

### Trampas típicas del tribunal INAP
- Un RAID 0 NO tiene tolerancia a fallos (si falla un solo disco se pierden todos los datos del array).
- Un RAID 4 usa UN único disco dedicado de paridad (NO dos); el que usa doble paridad distribuida es RAID 6 (mínimo 4 discos).
- RAID 2 emplea códigos Hamming para corrección de errores a nivel de bit (preguntado en PI 2018).
- NAS opera a nivel de FICHERO (SMB/NFS) y SAN opera a nivel de BLOQUE (Fibre Channel/iSCSI). Nunca los inviertas.
- Un snapshot NO es una copia de seguridad: depende del almacenamiento original y sirve para reversión rápida, no para recuperación ante fallo físico de la cabina o ransomware.
- Copia DIFERENCIAL guarda cambios desde la última COMPLETA (restaura con completa + última diferencial); INCREMENTAL guarda cambios desde la última copia de CUALQUIER tipo (restaura completa + todas las incrementales).
- No existe ningún tipo de backup llamado «compartimental» (distractor real de examen INAP).
- La virtualización de máquinas NO requiere aumentar la inversión en hardware específico: al contrario, consolida servidores físicos y reduce hardware.
- Hipervisor Tipo 1 corre directamente sobre el hardware (ESXi, Hyper-V, KVM, Xen, PowerVM); Tipo 2 corre sobre un SO anfitrión (VirtualBox, VMware Workstation).
- En VDI NO persistente los usuarios NO conservan su propia imagen ni cambios locales tras cerrar sesión (eso es VDI persistente).
- Al ampliar un volumen lógico LVM2 con lvextend, el sistema de archivos NO crece automáticamente salvo usar -r: hay que ejecutar después xfs_growfs (XFS) o resize2fs (ext4).
- Thin Provisioning asigna más capacidad lógica que la física real y va consumiendo bloques bajo demanda (NO reserva todo el espacio al crear el volumen).
- En Oracle, un tablespace es una unidad LÓGICA de almacenamiento (los ficheros físicos son los datafiles).
- El puerto TCP por defecto del Motor de base de datos de SQL Server es 1433 (Oracle 1521, MySQL 3306, PostgreSQL 5432).
- En psql (PostgreSQL), el metacomando para listar las bases de datos es \list (o \l), NO SHOW DATABASES (que es de MySQL).
- VTL (Virtual Tape Library) emula cintas magnéticas sobre disco para sustituir sistemas de cinta físicos manteniendo compatibilidad con el software de backup.

### Flashcards de memorización rápida
- **P:** Diferencia exacta entre NAS y SAN **R:** NAS ofrece almacenamiento compartido a nivel de FICHERO por red LAN (SMB/NFS); SAN ofrece almacenamiento a nivel de BLOQUE por red dedicada (Fibre Channel, iSCSI, NVMe-oF).
- **P:** ¿Qué caracteriza a RAID 0, RAID 1, RAID 5, RAID 6 y RAID 10? **R:** 0: striping sin redundancia. 1: espejo (mín. 2). 5: paridad distribuida (mín. 3, tolera 1). 6: doble paridad (mín. 4, tolera 2). 10: espejos en striping (mín. 4).
- **P:** ¿Qué nivel RAID utiliza códigos Hamming y cuántos discos de paridad tiene RAID 4? **R:** RAID 2 usa códigos Hamming. RAID 4 usa UN único disco dedicado de paridad a nivel de bloques.
- **P:** Diferencia entre copia incremental y copia diferencial **R:** Incremental: cambios desde la última copia de cualquier tipo (restaura completa + todas las incrementales). Diferencial: cambios desde la última completa (restaura solo completa + última diferencial).
- **P:** ¿En qué consiste la regla 3-2-1-1-0 de copias de seguridad? **R:** 3 copias de los datos, 2 soportes distintos, 1 copia fuera del sitio, 1 copia inmutable o desconectada (air-gapped) y 0 errores verificados en restauración.
- **P:** ¿Por qué un snapshot NO sustituye a un backup? **R:** Porque el snapshot es una captura puntual dependiente del mismo disco/cabina; si falla el hardware o se cifra el volumen, el snapshot también se pierde.
- **P:** Diferencia entre RPO y RTO **R:** RPO (Recovery Point Objective): pérdida máxima admisible de datos (tiempo desde el último backup). RTO (Recovery Time Objective): tiempo máximo de caída hasta recuperar el servicio.
- **P:** Diferencia entre hipervisor Tipo 1 y Tipo 2 (con ejemplos) **R:** Tipo 1 (bare-metal): directo sobre hardware sin SO anfitrión (ESXi, Hyper-V, KVM, Xen, PowerVM). Tipo 2 (hosted): sobre un SO anfitrión (VirtualBox, VMware Workstation).
- **P:** Diferencia entre VDI persistente y VDI no persistente **R:** Persistente: cada usuario tiene su propia VM y conserva cambios. No persistente: parte de una imagen maestra común y se restablece limpia al cerrar sesión.
- **P:** ¿Qué es Thin Provisioning? **R:** Técnica de virtualización de almacenamiento que presenta más capacidad lógica que la física y asigna bloques reales bajo demanda conforme se escriben datos.
- **P:** ¿Qué pasos hay que seguir para ampliar un volumen lógico LVM2 en Linux? **R:** 1) Ampliar el volumen lógico (lvextend -L 600G ...) y 2) ampliar el sistema de ficheros (xfs_growfs para XFS o resize2fs para ext4), o bien lvextend -r.
- **P:** Puertos TCP por defecto de SQL Server, Oracle, MySQL y PostgreSQL **R:** SQL Server: 1433 · Oracle: 1521 · MySQL/MariaDB: 3306 · PostgreSQL: 5432.
- **P:** ¿Qué es un tablespace en Oracle y qué hace RMAN> list script names;? **R:** Tablespace es la unidad lógica de almacenamiento en Oracle. list script names; lista los scripts globales y locales almacenados en RMAN.
- **P:** ¿Cómo se listan las bases de datos en psql (PostgreSQL) y los usuarios/hosts en MySQL? **R:** PostgreSQL: \list (o \l). MySQL: SELECT user, host FROM mysql.user;.
- **P:** ¿Qué es una VTL (Virtual Tape Library)? **R:** Sistema de almacenamiento en disco que emula librerías y cintas magnéticas para sustituir hardware de cinta físico manteniendo el flujo de backup.

### Preguntas oficiales reales INAP 2019-2025 (30 preguntas)
1. **[2025]** ¿Cuántos fallos de dispositivo puede tolerar un conjunto RAID 5 sin pérdida de datos?
   - **Respuesta correcta:** Un fallo de dispositivo.
   - **Clave:** RAID 5 distribuye la paridad entre todos los discos y tolera el fallo de uno. RAID 6, con doble paridad, tolera dos.
2. **[2025]** En el ámbito de la virtualización de sistemas, un hipervisor de tipo 1 se caracteriza por:
   - **Respuesta correcta:** Ejecutarse directamente sobre el hardware físico sin necesidad de un sistema operativo anfitrión.
   - **Clave:** El hipervisor de tipo 1 (bare metal) se ejecuta directamente sobre el hardware (ESXi, Hyper-V, KVM). El de tipo 2 se ejecuta sobre un sistema operativo anfitrión (VirtualBox, VMware Workstation).
3. **[2025]** En sistemas de almacenamiento virtualizado, ¿cuál de las siguientes es una diferencia entre un snapshot y una copia de seguridad?
   - **Respuesta correcta:** Un snapshot es una captura del estado completo de un sistema o conjunto de datos en un momento específico, mientras que un backup consiste en crear una réplica exacta de los datos originales con el propósito de restaurarlos en caso de pérdida, daño o error.
   - **Clave:** Una instantánea captura el estado del sistema en un momento dado y depende del almacenamiento original, así que no sustituye a la copia de seguridad, que es una réplica independiente para restaurar los datos.
4. **[2025]** Respecto a los sistemas RAID, señale la respuesta INCORRECTA:
   - **Respuesta correcta:** RAID 6 es una variante de RAID 5 que implementa un doble sistema de paridad distribuida, lo que le permite funcionar con un mínimo de tres discos y tolerar el fallo simultáneo de hasta un solo disco.
   - **Clave:** La afirmación incorrecta es la de RAID 6: necesita al menos cuatro discos y, gracias a la doble paridad, tolera el fallo simultáneo de dos.
5. **[2025]** En virtualización de sistemas, ¿qué caracteriza a un hipervisor de tipo 1?
   - **Respuesta correcta:** Se ejecuta directamente sobre el hardware físico y permite ejecutar sistemas operativos invitados.
   - **Clave:** El hipervisor de tipo 1 (bare metal) se ejecuta directamente sobre el hardware y aloja los sistemas operativos invitados.
6. **[2025]** ¿En qué arquitectura de almacenamiento se permite que varios usuarios y dispositivos en la red de área local accedan a los datos desde un área de almacenamiento centralizada en la red?
   - **Respuesta correcta:** Arquitectura NAS.
   - **Clave:** Un NAS ofrece almacenamiento centralizado en red a nivel de fichero (NFS, SMB) para usuarios y equipos de la LAN. La SAN da acceso a nivel de bloque por una red dedicada y el DAS va conectado directamente al servidor.
7. **[2025]** ¿Cuál de las siguientes opciones es un ejemplo de hipervisor de tipo 1?
   - **Respuesta correcta:** VMware ESXi.
   - **Clave:** VMware ESXi es un hipervisor de tipo 1. VirtualBox, VMware Workstation y Parallels Desktop son de tipo 2.
8. **[2025]** Señale la respuesta correcta en el ámbito de la infraestructura de escritorio virtual (VDI):
   - **Respuesta correcta:** VDI es el alojamiento de entornos de escritorio en un servidor central.
   - **Clave:** VDI aloja los escritorios de los usuarios como máquinas virtuales en servidores centrales. En VDI persistente el usuario vuelve siempre a su escritorio con sus cambios; en el no persistente recibe uno limpio en cada sesión. Además requiere conexión continua.
9. **[2025]** En Oracle 11g, ¿cuál es el comando de RMAN para listar los scripts globales y locales disponibles para ejecutar?
   - **Respuesta correcta:** RMAN> list script names;
   - **Clave:** En RMAN, LIST SCRIPT NAMES muestra los scripts almacenados, tanto globales como locales; LIST GLOBAL SCRIPT NAMES muestra solo los globales.
10. **[2024]** La regla 3-2-1 de las copias de seguridad consiste en:
   - **Respuesta correcta:** Conservar 3 copias de los datos, en 2 medios diferentes con 1 copia almacenada en un lugar externo a la organización.
   - **Clave:** Regla 3-2-1: tres copias de los datos, en dos medios distintos y una de ellas fuera de la organización.
11. **[2024]** Señale la respuesta correcta referente a los sistemas de almacenamiento SAN y NAS:
   - **Respuesta correcta:** NAS es un dispositivo de almacenamiento compartido basado en archivos.
   - **Clave:** Un NAS (Network Attached Storage) ofrece almacenamiento compartido a nivel de fichero. SAN significa Storage Area Network: es a nivel de bloque, más cara y más compleja de configurar.
12. **[2024]** Señale la respuesta correcta:
   - **Respuesta correcta:** Los backups pueden almacenarse en localizaciones y medios distintos.
   - **Clave:** Las copias de seguridad son réplicas independientes que pueden guardarse en otras ubicaciones y soportes. Una instantánea (snapshot) es la representación del estado en un momento concreto y depende del almacenamiento original.
13. **[2023]** En relación con los sistemas RAID señale la respuesta INCORRECTA:
   - **Respuesta correcta:** Un RAID 4 distribuye la información a nivel de bloques con dos discos de paridad dedicados.
   - **Clave:** La afirmación incorrecta es la d): RAID 4 reparte los datos en bloques con un único disco de paridad dedicado. Dos paridades son propias de RAID 6, que además las distribuye entre los discos.
14. **[2023]** Respecto a la virtualización de máquinas, indique la opción FALSA:
   - **Respuesta correcta:** Requiere aumentar la inversión en hardware específico para la virtualización.
   - **Clave:** La afirmación falsa es la b): la virtualización suele reducir la inversión en hardware, porque consolida varias máquinas en un servidor físico, y no exige hardware específico.
15. **[2023]** Una copia de seguridad (backup) diferencial:
   - **Respuesta correcta:** Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.
   - **Clave:** La copia diferencial guarda todo lo modificado desde la última copia completa. La incremental (opción c) guarda lo modificado desde la última copia de cualquier tipo y la a) describe un espejo.
16. **[2019]** En el contexto de la administración del almacenamiento, ¿qué es el "Thin Provisioning"?
   - **Respuesta correcta:** Es método de virtualización de almacenamiento que permite que el espacio se asigne de forma justa y puntual.
   - **Clave:** El thin provisioning asigna el espacio físico «justo a tiempo», a medida que se escribe, aunque el volumen se presente con su tamaño lógico completo.
17. **[2019]** En relación a los sistemas RAID, indique qué configuración permite acceso independiente con paridad distribuida:
   - **Respuesta correcta:** RAID 5
   - **Clave:** RAID 5 usa acceso independiente con la paridad distribuida entre todos los discos. RAID 4 también usa acceso independiente, pero con un disco de paridad dedicado; RAID 3 usa acceso paralelo con paridad dedicada.
18. **[2018]** En relación al gestor de base de datos ORACLE, señale la correcta:
   - **Respuesta correcta:** Un tablespace es una unidad lógica de almacenamiento.
   - **Clave:** En Oracle un tablespace es una unidad lógica de almacenamiento formada por uno o varios datafiles; cada datafile pertenece a un único tablespace. La unidad mínima es el bloque.
19. **[2018]** En PostgreSQL 9.2, una vez conectado al terminal interactivo de PostgreSQL mediante el comando psql, ¿qué opción se puede ejecutar para obtener las bases de datos disponibles?
   - **Respuesta correcta:** \list
   - **Clave:** En psql, \list (o \l) lista las bases de datos. SHOW DATABASES es de MySQL.
20. **[2018]** De entre las siguientes, señale cuál es una ventaja de las instantáneas de Base de Datos (snapshot) en SQLSERVER:
   - **Respuesta correcta:** Permiten crear instantáneas de un momento temporal determinado permitiendo, entre otros, la generación de informes a partir de los datos contenidos en las mismas.
   - **Clave:** Una instantánea de base de datos de SQL Server es una vista estática y de solo lectura de la base de datos en un momento dado, útil, por ejemplo, para informes.
21. **[2018]** De las siguientes, ¿cuál es una solución de virtualización?
   - **Respuesta correcta:** PowerVM
   - **Clave:** PowerVM es la solución de virtualización de IBM para servidores Power. Roundcube es webmail y Mattermost, mensajería.
22. **[2018]** Señale la respuesta INCORRECTA con respecto a los sistemas RAID:
   - **Respuesta correcta:** RAID 0 es tolerante a fallos.
   - **Clave:** RAID 0 reparte datos sin redundancia: no tolera fallos.
23. **[2018]** En relación a la virtualización de escritorio, ¿qué opción NO es correcta?:
   - **Respuesta correcta:** VDI en modo no persistente cada usuario tiene su propia imagen de escritorio, que mantiene su configuración una vez cerrada la sesión.
   - **Clave:** En VDI no persistente el escritorio se descarta al cerrar la sesión; conservar la configuración es propio del modo persistente.
24. **[2024]** La regla 3-2-1 de las copias de seguridad consiste en:
   - **Respuesta correcta:** Conservar 3 copias de los datos, en 2 medios diferentes con 1 copia almacenada en un lugar externo a la organización.
   - **Clave:** Regla 3-2-1: tres copias de los datos, en dos medios distintos y una de ellas fuera de la organización.
25. **[2022]** Señale la opción FALSA respecto a la virtualización del escritorio:
   - **Respuesta correcta:** Ofrece a los usuarios acceso remoto a escritorios completos, por lo que requiere acceder desde de un hardware potente para poder ejecutarlo.
   - **Clave:** La afirmación falsa es la d): con VDI el escritorio se ejecuta en el servidor, así que se puede acceder desde equipos poco potentes (clientes ligeros, tabletas, móviles).
26. **[2022]** Una copia de seguridad (backup) diferencial:
   - **Respuesta correcta:** Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.
   - **Clave:** La copia diferencial guarda todo lo modificado desde la última copia completa. La incremental (opción c) guarda lo modificado desde la última copia de cualquier tipo y la a) describe un espejo.
27. **[2019]** ¿Cuál de los siguientes NO es un tipo de backup?
   - **Respuesta correcta:** Compartimental
   - **Clave:** Los tipos de copia de seguridad son completa, incremental y diferencial (también existen la sintética y la espejo). «Compartimental» no es un tipo de copia.
28. **[2019]** En relación a los sistemas RAID, indique qué configuración permite acceso independiente con paridad distribuida:
   - **Respuesta correcta:** RAID 5
   - **Clave:** RAID 5 usa acceso independiente con la paridad distribuida entre todos los discos. RAID 4 también usa acceso independiente, pero con un disco de paridad dedicado; RAID 3 usa acceso paralelo con paridad dedicada.
29. **[2018]** En el contexto de la virtualización de sistemas, indique cuál de los siguientes hipervisores se comportaría como un programa más ejecutándose sobre el sistema operativo instalado sobre la máquina real:
   - **Respuesta correcta:** Hipervisor tipo 2.
   - **Clave:** El hipervisor de tipo 2 (hosted) se ejecuta como una aplicación sobre un sistema operativo anfitrión, como VirtualBox o VMware Workstation. El de tipo 1 (nativo o bare-metal) se instala directamente sobre el hardware.
30. **[2018]** Seleccione, de entre los siguientes niveles de array de discos RAID, aquel que emplee códigos Hamming para la corrección de errores en disco:
   - **Respuesta correcta:** RAID 2
   - **Clave:** RAID 2 reparte los datos a nivel de bit y usa códigos Hamming para corregir errores. Hoy no se usa.

## Tema IV.3: Administración de servidores de correo electrónico y sus protocolos. Contenedores y microservicios. Cloud computing: IaaS, PaaS, SaaS y modelos de despliegue

Tema de peso muy alto en el Bloque IV y en el supuesto práctico de Sistemas (51 preguntas oficiales entre 2018 y 2025). Reúne tres bloques muy prácticos: la arquitectura y seguridad del correo electrónico (MUA/MTA/MDA, SMTP, IMAP, POP3, puertos seguros, Exchange ActiveSync, MX, SPF, DKIM y DMARC), la contenerización y orquestación (LXC, Docker, containerd, Podman, comandos Docker y arquitectura completa de Kubernetes), las arquitecturas de microservicios (coreografía frente a orquestación) y el cloud computing según NIST SP 800-145 (5 características esenciales, IaaS/PaaS/SaaS/FaaS, 4 modelos de despliegue y cumplimiento ENS en la nube).

### Ideas clave para el examen
- Puertos de correo obligatorios: SMTP 25 (servidor↔servidor), 587 (envío autenticado STARTTLS / Microsoft 365) y 465 (SMTPS); IMAP 143 / IMAPS 993; POP3 110 / POP3S 995.
- IMAP mantiene y sincroniza carpetas y mensajes en el servidor (ideal multi-dispositivo); POP3 descarga al cliente sin sincronizar carpetas entre dispositivos (comando POP3 STAT devuelve número de mensajes y tamaño).
- Autenticación de correo en DNS: MX dirige el correo entrante; SPF (TXT) lista IPs autorizadas; DKIM (TXT) firma criptográficamente el correo; DMARC (TXT) define la política (none/quarantine/reject) e informes.
- Contenedores (LXC, Docker, containerd, Podman): virtualización a nivel de SO que comparte el kernel del anfitrión usando namespaces (aislamiento) y cgroups (límites de recursos).
- Comandos Docker críticos: docker pull (descarga imagen), docker run (crea e inicia contenedor), docker ps -a (lista todos, incluidos parados), docker stop (SIGTERM ordenado) vs. docker kill (SIGKILL inmediato), docker rm (elimina contenedor).
- Kubernetes plano de control: kube-apiserver (puerta de entrada REST), etcd (almacén clave-valor del estado), kube-scheduler (decide en qué nodo colocar cada Pod nuevo) y kube-controller-manager. En cada nodo: kubelet y kube-proxy.
- Objetos básicos de Kubernetes: Pod, Service (soporta TCP por defecto, UDP y SCTP), Volume y Namespace. El campo metadata identifica unívocamente cada objeto (name, UID, namespace).
- Cloud Computing (NIST SP 800-145): 5 características esenciales, 3 modelos de servicio (IaaS, PaaS, SaaS + FaaS/serverless) y 4 modelos de despliegue (Pública, Privada, Híbrida y Comunitaria).

### Normativa y referencias oficiales
- NIST SP 800-145 · The NIST Definition of Cloud Computing (https://csrc.nist.gov/pubs/sp/800/145/final)
- IETF · RFC 5321 (SMTP), RFC 9051 (IMAP4rev2) y RFC 1939 (POP3) (https://www.rfc-editor.org/rfc/rfc5321)
- IETF · RFC 7208 (SPF), RFC 6376 (DKIM) y RFC 7489 (DMARC) (https://www.rfc-editor.org/rfc/rfc7489)
- Kubernetes · Documentación oficial (Arquitectura y Objetos) (https://kubernetes.io/es/docs/concepts/overview/components/)
- Docker Docs · CLI Reference y arquitectura de contenedores (https://docs.docker.com/reference/cli/docker/)
- CCN-STIC 823 · Utilización de servicios en la nube (ENS) (https://www.ccn-cert.cni.es/es/guias/guias-series-ccn-stic/guias-de-acceso-publico-ccn-stic.html)

### 1. Arquitectura del correo electrónico: agentes y flujo completo
El envío y recepción de correo electrónico en Internet se reparte entre varios agentes especializados que hablan protocolos estándar. Conocer qué protocolo actúa en cada tramo resuelve una pregunta clásica del INAP (2019).

| Agente | Siglas | Función y ejemplos reales |
| --- | --- | --- |
| MUA | Mail User Agent | Cliente de correo del usuario (Outlook, Thunderbird, webmail). Ojo: Outlook es un cliente (MUA), NO un protocolo |
| MSA | Mail Submission Agent | Recibe el correo autenticado del cliente del usuario por el puerto 587 (STARTTLS) o 465 |
| MTA | Mail Transfer Agent | Servidor que enruta y transfiere correo entre dominios por SMTP puerto 25 (Postfix, Exim, Exchange, Sendmail) |
| MDA | Mail Delivery Agent | Deposita el mensaje en el buzón local del destinatario (Dovecot, Procmail) para lectura por IMAP/POP3 |

- Flujo de extremo a extremo: Usuario origen (MUA) → [SMTP 587] → Servidor origen (MTA) → [SMTP 25, consultando DNS MX] → Servidor destino (MTA/MDA) → [IMAP 993 o POP3 995] → Usuario destino (MUA).
- Formato de mensajes: RFC 5322 (cabeceras From, To, Subject, Date, Received) y MIME (Multipurpose Internet Mail Extensions, permite adjuntos binarios, HTML y juegos de caracteres UTF-8).

### 2. Protocolos de correo: SMTP, IMAP, POP3 y Exchange ActiveSync
La comparativa entre SMTP (envío) e IMAP/POP3 (recepción) y sus puertos seguros es una de las preguntas más repetidas del Bloque IV.

| Protocolo | Puertos TCP | Función y comandos / detalles clave |
| --- | --- | --- |
| SMTP (Simple Mail Transfer Protocol) | 25 (MTA↔MTA) · 587 (Submission STARTTLS) · 465 (SMTPS) | Envío y transferencia de correo (nunca para leer el buzón). Comandos: EHLO/HELO, MAIL FROM, RCPT TO, DATA, STARTTLS, QUIT |
| IMAP (Internet Message Access Protocol) | 143 (STARTTLS) · 993 (IMAPS sobre TLS) | Acceso y gestión remota sincronizada en el servidor: carpetas, flags (leído/respondido) y búsqueda en servidor; ideal para varios dispositivos |
| POP3 (Post Office Protocol v3) | 110 (STARTTLS) · 995 (POP3S sobre TLS) | Descarga el correo al cliente local (por defecto borra del servidor); NO sincroniza carpetas entre dispositivos. Comandos: USER, PASS, STAT (n.º mensajes y tamaño), LIST, RETR, DELE, QUIT |
| Exchange ActiveSync (EAS) | 443 (HTTPS) | Protocolo propietario de Microsoft para sincronizar correo, calendario y contactos en móviles usando WBXML (XML binario sobre HTTP/HTTPS, NO JSON) |

### 3. Seguridad y autenticación del correo: DNS MX, SPF, DKIM, DMARC y TLS
El SMTP original no autentica al remitente, lo que facilita la suplantación (spoofing) y el phishing. Para proteger un dominio se combinan registros DNS y cifrado en tránsito.

| Mecanismo | Tipo registro DNS | Qué protege exactamente |
| --- | --- | --- |
| MX (Mail eXchanger) | MX | Indica qué servidores reciben correo del dominio y su prioridad (número menor = mayor prioridad) |
| SPF (Sender Policy Framework) | TXT | Lista las direcciones IP/servidores autorizados a enviar correo en nombre del dominio |
| DKIM (DomainKeys Identified Mail) | TXT | Firma criptográficamente el mensaje con clave privada del servidor emisor; el receptor verifica integridad y origen con la clave pública publicada en DNS |
| DMARC | TXT (_dmarc.dom) | Combina SPF + DKIM con alineamiento de dominio y define la acción ante fallo (p=none, quarantine o reject) más envío de informes |
| STARTTLS / DANE / MTA-STS | Protocolo / TLSA / TXT | Cifran el canal SMTP entre servidores y evitan ataques de degradación (downgrade) a texto plano |

### 4. Contenedores: virtualización a nivel de SO (LXC, Docker, containerd y Podman)
A diferencia de una máquina virtual (que virtualiza hardware y arranca su propio sistema operativo completo), un contenedor virtualiza a nivel de sistema operativo: ejecuta procesos aislados que COMPARTEN el kernel del anfitrión Linux. El aislamiento se logra mediante dos mecanismos del kernel: namespaces (aíslan PID, red, montaje, usuarios, UTS, IPC) y cgroups (control groups: limitan CPU, memoria y E/S).

El estándar abierto OCI (Open Container Initiative) define el formato de imagen y de tiempo de ejecución, permitiendo que coexistan múltiples tecnologías compatibles: LXC (Linux Containers, pionero en Linux), Docker, containerd (runtime estándar de la CNCF) y Podman (sin demonio central y con soporte rootless nativo en RHEL).

| Comando Docker | Qué hace exactamente | Observación clave de examen |
| --- | --- | --- |
| docker pull <imagen> | Descarga una imagen desde un registro (Docker Hub u otro privado) sin arrancar contenedor | Preguntado en supuesto 2025 Modelo A |
| docker run [opts] <imagen> | Crea e inicia un nuevo contenedor (descargando la imagen antes si no existe en local) | -d segundo plano, -p host:cont publicar puerto, -v volumen |
| docker ps / docker ps -a | docker ps lista solo contenedores en ejecución; docker ps -a lista TODOS (incluidos detenidos) | Preguntado en supuesto 2025 Extraordinario |
| docker stop <id> vs. docker kill <id> | stop envía SIGTERM (parada ordenada); kill envía SIGKILL (interrupción inmediata forzosa) | En supuesto 2025 A se pide interrumpir inmediatamente → docker kill |
| docker rm <id> / docker rmi <img> | rm elimina un contenedor; rmi elimina una imagen local | docker rm -f fuerza borrado si está corriendo |
| docker build -t nom:tag . | Construye una imagen inmutable por capas a partir de un Dockerfile (FROM, COPY, RUN, EXPOSE, CMD/ENTRYPOINT) | Docker Compose (compose.yaml) orquesta varios contenedores en un solo host |

### 5. Orquestación de contenedores: Kubernetes (arquitectura y objetos)
Kubernetes (K8s) es la plataforma de código abierto (CNCF) de referencia para orquestar contenedores a gran escala: automatiza despliegue, escalado horizontal, balanceo de carga, autorrecuperación (self-healing) y despliegues progresivos (rolling updates). No es una PaaS tradicional ni impone un lenguaje, framework o base de datos concretos.

| Plano / Componente K8s | Función exacta |
| --- | --- |
| kube-apiserver (Control Plane) | Front-end del plano de control: expone la API REST de Kubernetes (kubectl habla con él) |
| etcd (Control Plane) | Base de datos distribuida clave-valor consistente (Raft) que almacena todo el estado del clúster |
| kube-scheduler (Control Plane) | Observa los Pods recién creados sin nodo asignado y decide en qué nodo ejecutarlos según recursos y afinidades |
| kube-controller-manager (Control Plane) | Ejecuta controladores que reconcilian el estado actual con el deseado (nodos, réplicas, jobs) |
| kubelet (Worker Node) | Agente en cada nodo que asegura que los contenedores descritos en los Pods estén arrancados y sanos |
| kube-proxy (Worker Node) | Mantiene las reglas de red en cada nodo para encaminar tráfico hacia los Services |

- Los 4 objetos básicos de Kubernetes (preguntado literalmente en TAI 2023): Pod (unidad mínima desplegable; uno o más contenedores que comparten IP y volúmenes), Service (expone un conjunto de Pods con IP estable; protocolos soportados: TCP por defecto, UDP y SCTP — preguntado en supuesto 2024!), Volume (almacenamiento persistente más allá del ciclo de vida del contenedor) y Namespace (partición lógica de recursos dentro del clúster).
- Estructura YAML de un objeto K8s: apiVersion, kind, metadata (identifica unívocamente al objeto mediante name, UID y namespace — preguntado en TAI 2023), spec (estado deseado) y status (estado real).
- Controladores de alto nivel: Deployment (despliegues declarativos y rollbacks), ReplicaSet, StatefulSet (cargas con estado e identidad estable como BBDD), DaemonSet (un Pod por nodo, ej. agentes de logs), Job/CronJob e Ingress / Gateway API (enrutamiento HTTP/HTTPS externo).

### 6. Arquitecturas de microservicios: principios, coreografía y orquestación
Una arquitectura de microservicios descompone una aplicación en servicios pequeños, autónomos y débilmente acoplados, alineados con capacidades de negocio, cada uno con su propia base de datos (Database per Service) y ciclo de despliegue independiente.

| Patrón de composición | Cómo coordina los microservicios | Ventaja / Riesgo |
| --- | --- | --- |
| Orquestación | Un coordinador central (orquestador) invoca secuencialmente a cada servicio indicando qué hacer (ej. REST/gRPC o motor de workflows) | Flujo fácil de visualizar y controlar; riesgo de acoplamiento y punto único de fallo |
| Coreografía | Cada servicio publica y escucha eventos de dominio en un broker (Kafka, RabbitMQ) sin coordinador central | Máximo desacoplamiento y escalabilidad; trazabilidad distribuida más compleja |

- Beneficios clave: despliegue independiente, escalado selectivo de cuellos de botella, libertad tecnológica (poliglotismo: elegir el mejor lenguaje/BD para cada servicio — decir que impone «un enfoque de diseño único» es FALSO, preguntado en PI 2024) y aislamiento de fallos.
- Patrones esenciales en microservicios: API Gateway (punto de entrada único, autenticación, rate limiting), Service Discovery, Circuit Breaker (evita fallos en cascada), Saga (transacciones distribuidas con acciones compensatorias) y observabilidad (logs centralizados, métricas Prometheus y trazas distribuidas OpenTelemetry).

### 7. Cloud Computing (NIST SP 800-145): características, modelos de servicio y despliegue
La definición internacional de referencia es la publicación NIST SP 800-145, que establece 5 características esenciales, 3 modelos de servicio y 4 modelos de despliegue.

| Modelo de servicio | Qué gestiona el proveedor | Qué gestiona el cliente | Ejemplos |
| --- | --- | --- | --- |
| IaaS (Infraestructura como servicio) | CPD físico, hardware, red física, almacenamiento e hipervisor | Sistemas operativos, middleware, runtime, datos y aplicaciones | AWS EC2, Azure VMs, Google Compute Engine, OpenStack |
| PaaS (Plataforma como servicio) | Todo lo de IaaS + SO, runtime, servidores web y BBDD gestionadas | Solo el código de la aplicación y sus datos | Azure App Service, Google App Engine, OpenShift, Heroku |
| SaaS (Software como servicio) | Toda la pila hasta la aplicación final | Configuración de usuarios, permisos y sus propios datos | Microsoft 365, Google Workspace, Salesforce, SAP Cloud |
| FaaS / Serverless | Todo incluido el autoescalado a cero | Funciones individuales disparadas por eventos (pago por ejecución) | AWS Lambda, Azure Functions, Cloud Functions |

- 5 características esenciales (NIST): autoservicio bajo demanda, amplio acceso a la red, agrupación de recursos (multi-tenancy), elasticidad rápida y servicio medido (pago por uso).
- 4 modelos de despliegue: Nube Pública (infraestructura compartida de un proveedor comercial), Nube Privada (uso exclusivo de una organización, on-premise o alojada), Nube Comunitaria (compartida por organizaciones con intereses y requisitos comunes, p. ej. Nube SARA / administraciones públicas) y Nube Híbrida (combina dos o más nubes manteniendo portabilidad de datos y aplicaciones).

### 8. Seguridad y cumplimiento en la nube (ENS y CCN-STIC 823)
En la Administración General del Estado la contratación y uso de servicios cloud se rige por el ENS (RD 311/2022, medida op.nub — Servicios en la nube) y la guía CCN-STIC 823:

- Modelo de responsabilidad compartida: la seguridad DE la nube corresponde al proveedor, pero la seguridad EN la nube (datos, identidades, cifrado, configuración de accesos y cumplimiento RGPD/ENS) sigue siendo responsabilidad de la Administración.
- Requisitos clave: el proveedor debe contar con certificación de conformidad con el ENS de categoría al menos igual a la del sistema, residencia de datos en el Espacio Económico Europeo (RGPD), cifrado en tránsito y en reposo y estrategia de salida para evitar el bloqueo de proveedor (vendor lock-in).

### 9. Novedades 2025–2026 en correo, contenedores y cloud
Tendencias consolidadas a diciembre de 2026 relevantes para el opositor:

- Correo corporativo: exigencia generalizada de SPF + DKIM + DMARC por los grandes proveedores (Google, Microsoft, Yahoo) y retirada progresiva de autenticación básica SMTP/IMAP en Microsoft 365 a favor de OAuth 2.0.
- Contenedores y K8s: consolidación de containerd y CRI-O (Docker Engine ya no es el runtime interno directo de Kubernetes desde v1.24, aunque sigue siendo compatible con imágenes OCI) y adopción de Gateway API como sucesor moderno de Ingress.
- Cloud soberano y FinOps: foco europeo en soberanía de datos (GAIA-X, EUCS) y control de costes en la nube (FinOps).

### 10. Administración práctica de un servidor de correo
| Código SMTP | Significado | Ejemplo |
| --- | --- | --- |
| 2xx | Éxito | 250 OK (comando aceptado); 220 servicio preparado; 221 cierre |
| 3xx | Se necesita más información | 354 empiece a enviar el contenido tras DATA |
| 4xx | Error temporal: el remitente reintentará | 421 servicio no disponible; 450 buzón no disponible temporalmente (greylisting) |
| 5xx | Error permanente: no se reintenta y se genera un rebote (NDR) | 550 buzón inexistente o rechazado; 554 transacción fallida |

- Diálogo SMTP básico: EHLO dominio → MAIL FROM:<remitente> → RCPT TO:<destinatario> → DATA → contenido terminado en una línea con un punto → QUIT. El sobre (MAIL FROM, RCPT TO) puede diferir de las cabeceras visibles (From:, To:).
- Cabeceras útiles para diagnosticar: Received (cada servidor por el que pasa, se lee de abajo arriba), Return-Path, Message-ID y Authentication-Results (resultado de SPF, DKIM y DMARC).
- Postfix: cola de correo con mailq o postqueue -p; reenviar la cola con postqueue -f; borrar mensajes con postsuper -d; registros en /var/log/maillog o con journalctl. Dovecot sirve IMAP y POP3. En Exchange Online o Exchange Server la administración se hace con el centro de administración y PowerShell.
- Relay abierto: servidor que reenvía correo de cualquiera a cualquiera; debe evitarse limitando el relay a redes y usuarios autenticados.
- Protección: antispam y antimalware, listas negras (RBL/DNSBL), greylisting, cuarentena, sandboxing de adjuntos y concienciación frente al phishing. El registro PTR (DNS inverso) coherente mejora la reputación del servidor.

### 11. Imágenes, Kubernetes en la práctica y seguridad de contenedores
| Objeto o comando | Para qué sirve |
| --- | --- |
| Deployment / ReplicaSet | Declara el número de réplicas de un Pod y gestiona actualizaciones progresivas (rolling update) y vuelta atrás (rollback) |
| StatefulSet / DaemonSet / Job | Aplicaciones con estado e identidad estable / un Pod por nodo (agentes de registro) / tareas que terminan |
| ConfigMap / Secret | Configuración separada de la imagen / datos sensibles (solo codificados en base64 por defecto: hay que cifrarlos en etcd) |
| Ingress | Expone servicios HTTP/HTTPS hacia el exterior con reglas por nombre o ruta |
| kubectl get pods / describe / logs / apply -f / scale | Listar, inspeccionar, ver registros, aplicar un manifiesto YAML y cambiar el número de réplicas |
| Helm | Gestor de paquetes (charts) de Kubernetes |

- Dockerfile: instrucciones FROM (imagen base), RUN (ejecuta al construir), COPY/ADD, ENV, EXPOSE (documenta el puerto), WORKDIR, USER, ENTRYPOINT y CMD (proceso al arrancar). Cada instrucción crea una capa; las imágenes son inmutables y se identifican por etiqueta y por resumen (digest).
- Buenas prácticas de seguridad (CCN-STIC y CIS Benchmarks): imágenes base mínimas y de origen fiable, escaneo de vulnerabilidades, firma de imágenes, no ejecutar como root (USER), sistema de ficheros de solo lectura, límites de CPU y memoria, no guardar secretos en la imagen, segmentación de red (NetworkPolicy) y control de acceso por roles (RBAC).
- Volúmenes: los datos dentro del contenedor son efímeros; la persistencia se consigue con volúmenes (en Kubernetes, PersistentVolume y PersistentVolumeClaim).
- Registros de imágenes: Docker Hub, registros privados (Harbor) y los de los proveedores de nube.

### 12. Cómo lo pregunta el tribunal del INAP
Con 51 preguntas oficiales (2018–2025), es uno de los temas más rentables para Alberto porque combina preguntas muy directas en 1.ª parte con comandos exactos en el supuesto de Sistemas:

- Correo electrónico: puertos IMAPS (993) y SMTP autenticado (587), siglas SMTP/IMAP, ventaja de IMAP sobre POP3 (sincronización de carpetas en servidor), comando POP3 STAT, registro MX (correo entrante), registro DKIM (firma automática de correos), descartar falsos protocolos (Outlook es cliente, SNTP es tiempo) y Exchange ActiveSync (usa WBXML, NO JSON).
- Docker en el supuesto de Sistemas: docker pull, docker run, docker ps -a, docker kill (parada inmediata forzosa) y docker rm.
- Kubernetes: qué es (orquestador open source, NO es una PaaS monolítica), kube-scheduler (decide en qué nodo va el Pod), los 4 objetos básicos (Pod, Service, Volume, Namespace), campo metadata (identificación unívoca) y protocolos de Service (TCP por defecto, UDP y SCTP).
- Contenedores y microservicios: LXC (virtualización a nivel de SO en Linux), Docker/containerd/Podman, coreografía vs. orquestación y libertad tecnológica (poliglotismo).

### Trampas típicas del tribunal INAP
- Outlook NO es un protocolo de correo electrónico (es un cliente o MUA); SNTP tampoco (es Simple Network Time Protocol, sincronización horaria).
- IMAP sobre TLS (IMAPS) usa el puerto 993 (NO el 995, que es POP3S, ni el 143, que es IMAP sin TLS implícito).
- Para enviar correo autenticado desde una aplicación a Microsoft 365 u otro servidor se usa SMTP puerto 587 (STARTTLS), NO el puerto 25 (que suele bloquearse para clientes y se reserva a MTA↔MTA).
- POP3 NO sincroniza carpetas creadas por el usuario entre dispositivos; esa es precisamente la ventaja de IMAP.
- Exchange ActiveSync NO usa JSON para mejorar rendimiento: usa WBXML (WAP Binary XML) sobre HTTP/HTTPS (preguntado en TAI 2018).
- En POP3 el comando para obtener el número de mensajes y tamaño del buzón es STAT.
- DKIM firma criptográficamente el correo (integridad y origen); SPF solo valida IPs autorizadas; DMARC fija la política; MX enruta el correo entrante.
- docker ps solo lista los contenedores EN EJECUCIÓN; para ver también los detenidos hay que usar docker ps -a.
- docker stop realiza una parada ordenada (SIGTERM); para interrumpir inmediatamente un contenedor colgado se usa docker kill (SIGKILL) y para borrarlo docker rm.
- Un contenedor NO incluye su propio sistema operativo ni kernel completo: comparte el kernel del anfitrión mediante namespaces y cgroups.
- En Kubernetes, quien decide en qué nodo se coloca un Pod nuevo es kube-scheduler (NO kubelet ni etcd).
- Los 4 objetos básicos clásicos de Kubernetes preguntados en el INAP son Pod, Service, Volume y Namespace; la identificación unívoca (name, UID, namespace) va en el campo metadata.
- Los servicios de Kubernetes soportan TCP (por defecto), UDP y SCTP (no solo TCP).
- Los microservicios NO imponen un enfoque de diseño ni lenguaje único: su ventaja es precisamente elegir la tecnología más adecuada para cada servicio.
- En IaaS el cliente sigue siendo responsable de parchear el sistema operativo y sus aplicaciones; solo en PaaS/SaaS el proveedor gestiona el SO.
- La nube compartida por varias administraciones públicas con requisitos comunes (ej. ENS) es una nube COMUNITARIA (no pública).
- Un código SMTP 4xx es temporal (se reintenta); un 5xx es permanente (rebote).
- Los Secret de Kubernetes no están cifrados por defecto: solo codificados en base64.
- EXPOSE no publica el puerto: solo lo documenta; se publica con docker run -p.
- La cabecera Received se lee de abajo arriba para reconstruir el recorrido del mensaje.

### Flashcards de memorización rápida
- **P:** Puertos TCP de correo: SMTP (envío autenticado y MTA), IMAPS y POP3S **R:** SMTP: 25 (MTA↔MTA), 587 (Submission STARTTLS), 465 (SMTPS) · IMAPS: 993 · POP3S: 995.
- **P:** Diferencia principal entre IMAP y POP3 **R:** IMAP mantiene los correos y carpetas sincronizados en el servidor (multi-dispositivo); POP3 los descarga al cliente local sin sincronizar carpetas.
- **P:** ¿Qué hacen los registros DNS MX, SPF, DKIM y DMARC? **R:** MX: servidor de correo entrante · SPF: IPs autorizadas · DKIM: firma criptográfica del correo · DMARC: política ante fallos (none/quarantine/reject) e informes.
- **P:** ¿Qué comando de POP3 devuelve el número de mensajes y el tamaño total del buzón? **R:** STAT.
- **P:** ¿Qué formato usa Exchange ActiveSync para reducir el ancho de banda? **R:** WBXML (XML binario sobre HTTPS), NO JSON.
- **P:** ¿Qué diferencia a un contenedor (Docker/LXC/Podman) de una máquina virtual? **R:** El contenedor virtualiza a nivel de SO y comparte el kernel del anfitrión (namespaces + cgroups); la VM virtualiza hardware e incluye SO completo.
- **P:** Comandos Docker: descargar imagen, crear y arrancar, listar todos, matar inmediato y borrar **R:** docker pull · docker run · docker ps -a · docker kill <id> · docker rm <id>.
- **P:** ¿Qué componente del plano de control de Kubernetes decide en qué nodo ejecutar cada Pod nuevo? **R:** kube-scheduler (etcd guarda el estado, kube-apiserver expone la API y kubelet corre en cada nodo).
- **P:** ¿Cuáles son los 4 objetos básicos de Kubernetes y en qué campo va su identificación unívoca? **R:** Pod, Service, Volume y Namespace. La identificación unívoca (name, UID, namespace) va en el campo metadata.
- **P:** ¿Qué protocolos de transporte soportan los Services de Kubernetes? **R:** TCP (por defecto), UDP y SCTP.
- **P:** ¿Cuáles son los dos patrones de composición de servicios en microservicios? **R:** Orquestación (coordinador central) y coreografía (eventos descentralizados mediante broker).
- **P:** ¿Cuáles son los 3 modelos de servicio y los 4 modelos de despliegue cloud según NIST SP 800-145? **R:** Servicio: IaaS, PaaS y SaaS (+ FaaS). Despliegue: Pública, Privada, Híbrida y Comunitaria.
- **P:** ¿Cuáles son las 5 características esenciales del Cloud Computing según NIST SP 800-145? **R:** Autoservicio bajo demanda, amplio acceso a la red, agrupación de recursos, elasticidad rápida y servicio medido.
- **P:** ¿Qué guía CCN-STIC regula el uso de servicios en la nube conforme al ENS? **R:** CCN-STIC 823 (junto con la medida op.nub del RD 311/2022).
- **P:** ¿Qué tres tecnologías de contenerización modernas se agrupan habitualmente junto a LXC? **R:** Docker, containerd y Podman.

### Preguntas oficiales reales INAP 2019-2025 (23 preguntas)
1. **[2025]** ¿Qué comando de Docker permite crear e iniciar un nuevo contenedor, descargando la imagen si es necesario, y ejecutar en el contenedor un comando especificado?
   - **Respuesta correcta:** docker run
   - **Clave:** docker run crea e inicia un contenedor a partir de una imagen (descargándola si no está) y ejecuta el comando indicado. docker start arranca un contenedor ya existente y docker exec ejecuta un comando en uno en marcha.
2. **[2025]** De los componentes de Kubernetes que forman el plano de control y que toman decisiones globales sobre el clúster, ¿cuál es responsable de decidir en qué nodo debe ejecutarse un Pod basándose en los recursos disponibles?
   - **Respuesta correcta:** kube-scheduler
   - **Clave:** kube-scheduler asigna a cada Pod un nodo según los recursos y restricciones. kube-apiserver expone la API, etcd guarda el estado del clúster y kube-controller-manager ejecuta los controladores.
3. **[2025]** ¿Qué es Kubernetes?
   - **Respuesta correcta:** Una plataforma de orquestación de contenedores de código abierto.
   - **Clave:** Kubernetes es una plataforma de código abierto para orquestar contenedores: despliegue, escalado, balanceo y autorreparación. La virtualización a nivel de sistema operativo la hacen los motores de contenedores, como containerd.
4. **[2024]** ¿Cuál es una ventaja del uso del protocolo IMAP en lugar de POP3?
   - **Respuesta correcta:** Permite visualizar los correos directamente en el servidor sin descargarlos.
   - **Clave:** IMAP mantiene el correo en el servidor y permite consultarlo y organizarlo desde varios dispositivos sin descargarlo. POP3 suele descargar los mensajes y borrarlos del servidor.
5. **[2024]** Señale cuáles de las siguientes son tecnologías relacionadas con la contenerización y la gestión de contenedores:
   - **Respuesta correcta:** Docker, Containerd y Podman.
   - **Clave:** Docker, containerd y Podman son tecnologías de contenedores. nginx es un servidor web y Ubuntu y Debian, distribuciones de Linux.
6. **[2023]** Cuál de los siguientes son los objetos básicos de Kubernetes:
   - **Respuesta correcta:** Pod, Service, Volume, Namespace.
   - **Clave:** Los objetos básicos de Kubernetes son Pod, Service, Volume y Namespace. Deployment, Job o StatefulSet son controladores de nivel superior.
7. **[2023]** ¿En qué campo del objeto de Kubernetes hay que incluir los valores que permiten identificar unívocamente al objeto?
   - **Respuesta correcta:** metadata
   - **Clave:** El campo metadata contiene los datos que identifican al objeto: name, namespace y uid. kind es el tipo de objeto y spec, el estado deseado.
8. **[2023]** ¿Cuál de los siguientes NO es un protocolo de correo electrónico?
   - **Respuesta correcta:** Outlook
   - **Clave:** Outlook es un cliente de correo de Microsoft, no un protocolo. IMAP y POP3 sirven para acceder al buzón y SMTP para enviar correo.
9. **[2019]** Considerando que tanto en el punto de origen como en el punto de destino disponemos de un ordenador de usuario con un cliente de correo electrónico instalado y un servidor de correo electrónico, ¿qué papel juegan los protocolos SMTP, POP3 e IMAP durante el envío de uno de estos correos electrónicos?
   - **Respuesta correcta:** SMTP se usa desde el ordenador del usuario de origen al servidor de correo electrónico en el origen, así como desde el servidor de origen al servidor de destino. POP3 o IMAP se usan desde el servidor de correo en el destino hasta el ordenador del destinatario, para enviarle el mensaje cuando se conecte.
   - **Clave:** SMTP se usa para enviar: del cliente a su servidor y de servidor a servidor. POP3 o IMAP los usa el destinatario para recoger el correo de su servidor.
10. **[2019]** En las arquitecturas de microservicios las funcionalidades se implementan mediante la composición de distintos microservicios. Existen dos estrategias para gestionar esta composición, que son:
   - **Respuesta correcta:** Coreografía y orquestación.
   - **Clave:** Los microservicios se componen por orquestación, con un coordinador central que dirige el flujo, o por coreografía, en la que cada servicio reacciona a eventos sin un control central.
11. **[2018]** ¿Cuál es el puerto por defecto usado por IMAP sobre TLS?
   - **Respuesta correcta:** 993
   - **Clave:** IMAP sobre TLS implícito (IMAPS) usa el puerto 993; POP3S usa el 995.
12. **[2018]** ¿Cuál de las siguientes opciones sobre el protocolo Exchange ActiveSync es FALSA?
   - **Respuesta correcta:** Consigue un mayor rendimiento gracias al empleo de JSON para la reducción del peso de los mensajes.
   - **Clave:** Exchange ActiveSync se basa en HTTP y en XML codificado en binario (WBXML), no en JSON.
13. **[2018]** En el protocolo de correo electrónico POP3, el comando que permite obtener información acerca del número de mensajes del servidor y lo que ocupan en total en bytes es:
   - **Respuesta correcta:** STAT
   - **Clave:** STAT devuelve el número de mensajes y el tamaño total; RETR recupera un mensaje.
14. **[2025]** ¿Qué comando de Docker permite crear e iniciar un nuevo contenedor, descargando la imagen si es necesario, y ejecutar en el contenedor un comando especificado?
   - **Respuesta correcta:** docker run
   - **Clave:** docker run crea e inicia un contenedor a partir de una imagen (descargándola si no está) y ejecuta el comando indicado. docker start arranca un contenedor ya existente y docker exec ejecuta un comando en uno en marcha.
15. **[2025]** ¿Qué registro DNS permite a los propietarios de dominios firmar automáticamente los correos electrónicos de su dominio?
   - **Respuesta correcta:** DKIM.
   - **Clave:** DKIM añade a cada correo una firma criptográfica cuya clave pública se publica en un registro TXT del DNS. SPF indica qué servidores pueden enviar en nombre del dominio y DMARC define la política a aplicar con los resultados de SPF y DKIM.
16. **[2024]** Indique cuál de los siguientes NO es un protocolo de acceso al correo electrónico:
   - **Respuesta correcta:** SNTP.
   - **Clave:** SNTP (Simple Network Time Protocol) sirve para sincronizar la hora y no tiene nada que ver con el correo. IMAP y POP3 son protocolos de acceso al buzón y SMTP, de envío.
17. **[2024]** Indique cuál NO es uno de los beneficios de la arquitectura de microservicios:
   - **Respuesta correcta:** El enfoque de diseño único, sin posibilidad de elegir la tecnología.
   - **Clave:** Los microservicios permiten elegir la tecnología de cada servicio (son políglotas), así que un diseño único sin posibilidad de elegir tecnología no es una de sus ventajas.
18. **[2022]** Señale la respuesta correcta acerca del concepto de Kubernetes:
   - **Respuesta correcta:** No provee ni adopta un sistema exhaustivo de mantenimiento, administración o corrección automática de errores.
   - **Clave:** La documentación de Kubernetes aclara que no compila ni despliega código fuente, que no impone soluciones de registros ni de monitorización y que no limita el tipo de aplicaciones. Tampoco es un sistema exhaustivo de configuración, mantenimiento o autorreparación.
19. **[2022]** ¿Cuál de los siguientes NO es un protocolo de correo electrónico?
   - **Respuesta correcta:** Outlook
   - **Clave:** Outlook es un cliente de correo de Microsoft, no un protocolo. IMAP y POP3 sirven para acceder al buzón y SMTP para enviar correo.
20. **[2022]** En Linux, ¿qué es LXC?
   - **Respuesta correcta:** Es una tecnología de virtualización en el nivel de sistema operativo para Linux.
   - **Clave:** LXC (Linux Containers) es una tecnología de virtualización a nivel de sistema operativo basada en cgroups y namespaces del kernel. Es anterior a Docker y no depende de él.
21. **[2019]** El protocolo SMTP es acrónimo de:
   - **Respuesta correcta:** Simple Mail Transfer Protocol.
   - **Clave:** SMTP significa Simple Mail Transfer Protocol y es el protocolo de envío de correo (puertos 25, 465 y 587).
22. **[2018]** ¿A qué se corresponden las siglas del protocolo IMAP?
   - **Respuesta correcta:** Internet Message Access Protocol.
   - **Clave:** IMAP significa Internet Message Access Protocol y usa los puertos 143 y 993 (con TLS).
23. **[2018]** Seleccione entre los protocolos siguientes aquel que se emplea en el envío de correos electrónicos entre servidores de correo:
   - **Respuesta correcta:** SMTP
   - **Clave:** Los servidores de correo se envían los mensajes entre sí por SMTP, localizando el servidor de destino con el registro MX del DNS. POP3 e IMAP sirven al usuario para leer su buzón.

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

### Preguntas oficiales reales INAP 2019-2025 (14 preguntas)
1. **[2025]** ¿Qué es Active Directory Domain Services (AD DS) en el ecosistema Windows Server?
   - **Respuesta correcta:** Un servicio que almacena información sobre los objetos de la red y facilita a los administradores y usuarios la búsqueda y uso.
   - **Clave:** Active Directory Domain Services almacena la información de los objetos de la red (usuarios, equipos, grupos…) y permite a administradores y usuarios encontrarla y usarla.
2. **[2025]** Señale cuál de las siguientes es una plataforma integrada para monitorización y seguridad entre cuyos servicios está la monitorización del rendimiento de aplicaciones:
   - **Respuesta correcta:** Datadog.
   - **Clave:** Datadog es una plataforma SaaS de monitorización y seguridad que incluye la monitorización del rendimiento de aplicaciones (APM), logs, infraestructura y seguridad.
3. **[2025]** ¿Cuál de las siguientes soluciones de gestión de dispositivos móviles es exclusiva para dispositivos Apple?
   - **Respuesta correcta:** Jamf Now.
   - **Clave:** Jamf Now (y Jamf Pro) es una solución MDM exclusiva para dispositivos Apple. Citrix Endpoint Management, Miradore y Scalefusion son multiplataforma.
4. **[2025]** La gestión de una red de comunicaciones, según el modelo OSI, puede descomponerse en cinco áreas funcionales conocidas por el acrónimo FCAPS. Señale cuál NO es una de ellas:
   - **Respuesta correcta:** Gestión del Almacenamiento (Storage).
   - **Clave:** FCAPS: Fault (fallos), Configuration (configuración), Accounting (contabilidad), Performance (rendimiento) y Security (seguridad). El almacenamiento no es una de las áreas.
5. **[2023]** De los siguientes protocolos, ¿cuál se utiliza para administrar dispositivos de una red?
   - **Respuesta correcta:** CMIP
   - **Clave:** CMIP (Common Management Information Protocol) es el protocolo de gestión de red de OSI, equivalente a SNMP en TCP/IP.
6. **[2023]** ¿Cuál es el comando usado por el administrador SNMP que se utiliza para recuperar datos voluminosos de una tabla MIB grande?
   - **Respuesta correcta:** GET BULK
   - **Clave:** GetBulk (SNMPv2c y v3) recupera grandes bloques de datos de una tabla MIB en una sola petición, en lugar de encadenar GetNext.
7. **[2019]** ¿Cuál es la última versión del protocolo de administración de red SNMP?
   - **Respuesta correcta:** SNMP v3
   - **Clave:** La última versión de SNMP es la v3, que añade autenticación y cifrado (modelo USM). No existen las versiones v4 ni v5.
8. **[2019]** Indique cuál de las siguientes opciones se corresponde con el concepto de ITIL:
   - **Respuesta correcta:** Es una colección de mejores prácticas de gestión de servicios de tecnologías de la información.
   - **Clave:** ITIL (IT Infrastructure Library) es un marco de buenas prácticas para la gestión de servicios de TI; la versión actual es ITIL 4. La d) describe metodologías como MAGERIT.
9. **[2019]** ¿Qué modalidad de gestión de dispositivos móviles se basa en permitir al usuario usar su propio dispositivo personal para tareas profesionales o educativas?
   - **Respuesta correcta:** BYOD
   - **Clave:** BYOD (Bring Your Own Device) significa que el usuario trabaja con su propio dispositivo. COPE es un dispositivo corporativo con uso personal permitido, COBO uno corporativo solo para trabajo y CYOD, un dispositivo que el usuario elige de un catálogo de la empresa.
10. **[2018]** Señale la respuesta que refleja, de forma ordenada, la estructura jerárquica del Directorio Activo de Microsoft.
   - **Respuesta correcta:** Bosque, árbol, dominio, unidad organizativa.
   - **Clave:** Jerarquía de Active Directory: bosque, árbol, dominio y unidad organizativa.
11. **[2018]** Dentro del protocolo SNMP v3, ¿cómo se denomina a los mensajes no solicitados por el administrador SNMP que remiten los agentes cuando ocurre algún evento inesperado?
   - **Respuesta correcta:** Trap
   - **Clave:** Los traps son notificaciones no solicitadas que envía el agente al gestor ante un evento.
12. **[2022]** De los siguientes protocolos, ¿cuál se utiliza para administrar dispositivos de una red?
   - **Respuesta correcta:** CMIP
   - **Clave:** CMIP (Common Management Information Protocol) es el protocolo de gestión de red de OSI, equivalente a SNMP en TCP/IP.
13. **[2019]** Indique cuál de los siguientes es un protocolo orientado a la gestión de los dispositivos de una red:
   - **Respuesta correcta:** SNMP
   - **Clave:** SNMP (Simple Network Management Protocol) se usa para gestionar y monitorizar dispositivos de red mediante agentes y MIB. IGMPv3 gestiona la pertenencia a grupos multicast.
14. **[2019]** En el contexto de la gestión de dispositivos móviles, qué significan las siglas BYOD:
   - **Respuesta correcta:** Bring Your Own Device.
   - **Clave:** BYOD significa Bring Your Own Device: el empleado usa su propio dispositivo para trabajar.

## Tema IV.5: Seguridad de los sistemas de información: seguridad física y lógica, amenazas, criptografía y firma digital, infraestructura del CPD, gestión de incidencias y control remoto

Conceptos y dimensiones de la seguridad, análisis y gestión de riesgos (MAGERIT, PILAR), seguridad física y lógica, amenazas y ataques (malware, ingeniería social, ataques de red y de aplicación, APT), criptografía simétrica, asimétrica y funciones resumen, firma digital y PKI, infraestructura física del CPD (TIA-942, Uptime Tiers, energía, climatización, incendios), gestión de incidencias y ciberincidentes (CCN-CERT, LUCIA, notificación), herramientas del CCN y control remoto de puestos. Actualizado a diciembre de 2026 con el OWASP Top 10:2025, la criptografía poscuántica del NIST, el Reglamento de Ciberresiliencia y el estado de NIS2.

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

### 9. Seguridad en el desarrollo: OWASP Top 10:2025
OWASP (Open Worldwide Application Security Project) publicó la octava edición de su Top 10 en noviembre de 2025 (versión final en enero de 2026), la primera desde 2021. Introduce dos categorías nuevas e integra SSRF en el control de acceso.

| Posición | Categoría 2025 | Qué cambia respecto a 2021 |
| --- | --- | --- |
| A01 | Pérdida de control de acceso (Broken Access Control) | Sigue la primera; absorbe la antigua A10:2021, SSRF (falsificación de peticiones del lado del servidor) |
| A02 | Configuración de seguridad incorrecta (Security Misconfiguration) | Sube desde la A05 |
| A03 | Fallos en la cadena de suministro de software (Software Supply Chain Failures) | NUEVA: amplía la antigua «componentes vulnerables y desactualizados» a dependencias, compilación y distribución |
| A04 | Fallos criptográficos (Cryptographic Failures) | Baja desde la A02 |
| A05 | Inyección (Injection) | Baja desde la A03; incluye SQL, comandos, LDAP y XSS |
| A06 | Diseño inseguro (Insecure Design) | Baja desde la A04 |
| A07 | Fallos de autenticación (Authentication Failures) | Se mantiene en la A07 |
| A08 | Fallos de integridad del software o de los datos | Se mantiene en la A08 |
| A09 | Fallos de registro y alerta de seguridad (Security Logging & Alerting Failures) | Antes «registro y monitorización»; pone el acento en alertar |
| A10 | Gestión incorrecta de condiciones excepcionales (Mishandling of Exceptional Conditions) | NUEVA: errores mal gestionados, fallos «abiertos» y mensajes que revelan información |

- Otros proyectos de OWASP: ASVS (estándar de verificación de la seguridad de las aplicaciones), Top 10 de API, Top 10 para aplicaciones de LLM, ZAP (escáner DAST, hoy mantenido como ZAP by Checkmarx) y Dependency-Check (análisis de componentes, SCA).
- En el ciclo de vida seguro se combinan SAST (código), DAST (aplicación en ejecución), IAST, SCA (dependencias y SBOM) y pruebas de penetración (tema III.9).

### 10. Criptografía actual y poscuántica
- Recomendaciones vigentes (CCN-STIC 807 y guías del NIST): AES-128/256 (modos GCM o CCM, autenticados), SHA-2 (SHA-256 o superior) y SHA-3, RSA de al menos 3072 bits para nuevos sistemas, curvas elípticas (P-256 o superior, Ed25519) y TLS 1.2 como mínimo, mejor TLS 1.3. MD5, SHA-1, DES, 3DES y RC4 se consideran inseguros.
- Criptografía poscuántica: un ordenador cuántico suficientemente grande rompería RSA y las curvas elípticas (algoritmo de Shor). En agosto de 2024 el NIST publicó los primeros estándares: FIPS 203 (ML-KEM, encapsulado de claves, derivado de CRYSTALS-Kyber), FIPS 204 (ML-DSA, firma, de CRYSTALS-Dilithium) y FIPS 205 (SLH-DSA, firma basada en hash, de SPHINCS+). La transición se hace con esquemas híbridos (clásico + poscuántico) y con agilidad criptográfica; el riesgo «capturar ahora, descifrar después» afecta ya a la información con larga vida de confidencialidad.
- Los algoritmos simétricos y los hash resisten mejor: basta con duplicar la longitud de clave (AES-256) frente al algoritmo de Grover.

### 11. Marco normativo de la ciberseguridad (diciembre de 2026)
- Sector público: Esquema Nacional de Seguridad (RD 311/2022), con categorías BÁSICA, MEDIA y ALTA, 73 medidas en los marcos organizativo, operacional y de protección, declaración o certificación de conformidad e informe del estado de la seguridad con INES. Guías CCN-STIC de la serie 800 (tema I.8).
- NIS2 (Directiva (UE) 2022/2555): España no la había transpuesto a finales de 2026. El anteproyecto de Ley de Coordinación y Gobernanza de la Ciberseguridad (enero de 2025) prevé un Centro Nacional de Ciberseguridad; mientras tanto rige el RD-ley 12/2018 (NIS1).
- Reglamento de Ciberresiliencia (Cyber Resilience Act, Reglamento (UE) 2024/2847): requisitos de seguridad para los productos con elementos digitales (marcado CE). Las obligaciones de notificar vulnerabilidades explotadas e incidentes graves se aplican desde el 11-9-2026 y el resto, desde el 11-12-2027.
- Estrategia Nacional de Ciberseguridad 2025 (Orden PJC/522/2025). Equipos de respuesta: CCN-CERT (sector público y entidades de interés estratégico), INCIBE-CERT (ciudadanos y empresas) y ESPDEF-CERT (Defensa). Teléfono 017 de INCIBE para consultas de ciberseguridad.
- Protección de datos: brechas de datos personales a la AEPD en 72 horas (RGPD, tema I.7). Notificación de incidentes del ENS al CCN-CERT a través de LUCIA.

### 12. Cómo lo pregunta el tribunal
- Primera parte (74 preguntas oficiales entre 2018 y 2025): dimensiones y amenazas (phishing, vishing, smishing, tailgating, APT, ransomware, DDoS y Fraggle), herramientas del CCN, criptografía simétrica y asimétrica, firma y formatos AdES, hash, TIA-942 y TIER, RAID y copias de seguridad, honeypot, IDS e IPS.
- Supuesto del Bloque IV: decidir qué dimensión afecta un incidente (por ejemplo, disponibilidad e integridad), elegir una medida del ENS, comprobar la integridad de una descarga con un hash, configurar TLS 1.2 como mínimo, aplicar 2FA, y usar comandos de copia y cifrado.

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
- OWASP Top 10:2025: la primera es la pérdida de control de acceso; las nuevas son la cadena de suministro (A03) y las condiciones excepcionales (A10); SSRF ya no es una categoría propia.
- ML-KEM (FIPS 203) es para el encapsulado de claves; ML-DSA (FIPS 204) y SLH-DSA (FIPS 205), para la firma.
- NIS2 no estaba transpuesta en España a finales de 2026.

### Flashcards de memorización rápida
- **P:** OWASP Top 10:2025 (A01 a A10) **R:** Control de acceso, configuración incorrecta, cadena de suministro, fallos criptográficos, inyección, diseño inseguro, autenticación, integridad, registro y alerta, y condiciones excepcionales.
- **P:** Estándares poscuánticos del NIST (2024) **R:** FIPS 203 ML-KEM (claves), FIPS 204 ML-DSA y FIPS 205 SLH-DSA (firmas).
- **P:** Reglamento de Ciberresiliencia (CRA) **R:** Reglamento (UE) 2024/2847: notificaciones desde el 11-9-2026 y requisitos completos desde el 11-12-2027.

### Preguntas oficiales reales INAP 2019-2025 (49 preguntas)
1. **[2025]** De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?
   - **Respuesta correcta:** Escáner de Iris + Huella dactilar.
   - **Clave:** La MFA combina factores de distinta naturaleza (algo que se sabe, se tiene o se es). Iris y huella son ambos biométricos, «algo que se es», así que no constituyen MFA.
2. **[2025]** ¿Cuál de las siguientes es una base de datos de vulnerabilidades?
   - **Respuesta correcta:** NVD.
   - **Clave:** La NVD (National Vulnerability Database) del NIST es la base de datos de vulnerabilidades basada en los CVE. SCAP es un conjunto de estándares de automatización y UTM, un equipo de seguridad perimetral.
3. **[2025]** De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:
   - **Respuesta correcta:** Usar frases cortas sin sentido.
   - **Clave:** Según la plantilla oficial, se recomienda usar frases cortas sin sentido, más fáciles de recordar y difíciles de adivinar. Nunca se deben incluir datos personales ni anotar la contraseña.
4. **[2025]** Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:
   - **Respuesta correcta:** EDA (Equipment Distribution Area).
   - **Clave:** En la TIA-942-B, la EDA (Equipment Distribution Area) aloja los equipos finales: servidores, almacenamiento y mainframes. La MDA es la distribución principal y la HDA, la horizontal.
5. **[2025]** De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:
   - **Respuesta correcta:** 112 bits.
   - **Clave:** Según las recomendaciones criptográficas del CCN, los mecanismos de intercambio de claves deben proporcionar una fortaleza de seguridad de al menos 112 bits.
6. **[2025]** ¿Cuál de los siguientes es un sistema de gestión de servicios (ITSM)?
   - **Respuesta correcta:** Remedy/Helix.
   - **Clave:** BMC Remedy (hoy Helix ITSM) es una herramienta de gestión de servicios de TI (incidencias, problemas y cambios, según ITIL). RabbitMQ es un broker de mensajería, Hibernate un ORM y Snort un IDS.
7. **[2025]** ¿Cuál de las siguientes metodologías NO se corresponde a una metodología de riesgos?
   - **Respuesta correcta:** PRICE3.
   - **Clave:** OCTAVE, MAGERIT (la metodología de la Administración española, con la herramienta PILAR) y NIST SP 800-30 son metodologías de análisis de riesgos. «PRICE3» no lo es.
8. **[2025]** ¿Qué es el plenum, de acuerdo con el estándar ANSI/TIA 942-B?
   - **Respuesta correcta:** Un compartimento donde uno o más conductos de aire están conectados y que forma parte del sistema de distribución del aire.
   - **Clave:** En la TIA-942-B, el plenum es el compartimento conectado a conductos de aire que forma parte del sistema de distribución de aire (por ejemplo, el falso suelo o techo usado para la climatización).
9. **[2025]** ¿Qué tipo de cifrado es el algoritmo RSA?
   - **Respuesta correcta:** Un criptosistema de clave pública.
   - **Clave:** RSA es un criptosistema de clave pública (asimétrico), basado en la dificultad de factorizar números grandes.
10. **[2024]** ¿Cuál de las siguientes es una herramienta de ticketing para la gestión de incidentes de seguridad en las entidades del ámbito de aplicación del Esquema Nacional de Seguridad?
   - **Respuesta correcta:** LUCIA.
   - **Clave:** LUCIA es la herramienta de ticketing del CCN-CERT para gestionar ciberincidentes en las entidades del ámbito del ENS. INES sirve para informar del estado de la seguridad y MONICA y ATENEA son otras herramientas del CCN.
11. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original.
   - **Clave:** CAdES es un formato binario (CMS) apropiado para ficheros grandes, también con firma implícita. XAdES produce XML y PAdES es el formato para documentos PDF.
12. **[2024]** Indique la respuesta correcta sobre tipos de ataque a un sistema de información:
   - **Respuesta correcta:** El barrido ("escaneo") de puertos es un ataque que trata de obtener información básica acerca de qué servicios se ofrecen en un determinado sistema, así como otros detalles técnicos del mismo.
   - **Clave:** El escaneo de puertos busca qué servicios ofrece un sistema y otros detalles técnicos. Las opciones a) y b) tienen intercambiados sniffing y spoofing, y un DDoS ataca un objetivo desde muchos puntos.
13. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** El vishing es la suplantación por llamada telefónica. El smishing usa SMS, el pharming manipula el DNS y el whaling es phishing dirigido a directivos.
14. **[2024]** La creación de un señuelo atractivo para potenciales atacantes con el objetivo de aprender sus ataques y poder prevenirlos o defenderlos en el futuro se hace mediante un:
   - **Respuesta correcta:** Honeypot.
   - **Clave:** Un honeypot es un sistema señuelo que atrae a los atacantes para estudiar sus técnicas sin riesgo para los sistemas reales.
15. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** EMMA es la herramienta del CCN para tener visibilidad y control sobre la red (control de acceso y detección de dispositivos). CARMEN detecta amenazas persistentes y MONICA y OLVIDO son otras herramientas del CCN.
16. **[2023]** Señale qué afirmación es correcta con respecto a las soluciones de Ciberseguridad proporcionadas por el Centro Criptológico Nacional (CCN):
   - **Respuesta correcta:** ELENA, Simulador de Técnicas de Cibervigilancia.
   - **Clave:** ELENA es el simulador de técnicas de cibervigilancia del CCN. Las descripciones de las otras opciones no corresponden a esas herramientas; por ejemplo, CLARA comprueba el cumplimiento técnico del ENS en los equipos.
17. **[2023]** ¿Qué es ECDSA?
   - **Respuesta correcta:** Un algoritmo de firma.
   - **Clave:** ECDSA (Elliptic Curve Digital Signature Algorithm) es un algoritmo de firma digital basado en curvas elípticas.
18. **[2023]** Seleccione la respuesta INCORRECTA sobre la firma electrónica:
   - **Respuesta correcta:** El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.
   - **Clave:** La afirmación incorrecta es la d): PAdES significa PDF Advanced Electronic Signatures y es el formato de firma avanzada para documentos PDF (ETSI). No es un formato propietario de Microsoft Office.
19. **[2019]** ¿Indique la afirmación FALSA con respecto al proceso de firma digital?
   - **Respuesta correcta:** La aplicación cifra el documento a firmar asegurando la confidencialidad.
   - **Clave:** La afirmación falsa es la b): la firma digital no cifra el documento, así que no aporta confidencialidad. Se calcula el hash del documento y se cifra con la clave privada; aporta integridad, autenticidad y no repudio.
20. **[2019]** Señale cuál de los siguientes NO es un algoritmo asimétrico:
   - **Respuesta correcta:** GOST
   - **Clave:** Según la plantilla oficial, GOST se refiere al cifrado simétrico por bloques soviético GOST 28147-89. RSA, ECDSA y ElGamal son algoritmos asimétricos.
21. **[2019]** La herramienta del CCN-CERT que permite realizar análisis estático de código dañino a través de múltiples motores antivirus y antimalware para plataformas Windows y Linux es:
   - **Respuesta correcta:** MARIA
   - **Clave:** MARIA es la plataforma del CCN-CERT para el análisis estático de código dañino con varios motores antivirus. PILAR sirve para el análisis de riesgos y CLARA para comprobar el cumplimiento técnico del ENS.
22. **[2019]** Para valorar el nivel de disponibilidad y seguridad de un CPD, el estándar ANSI EIA/TIA 942 estableció:
   - **Respuesta correcta:** Cuatro niveles, siendo TIER I el de menor disponibilidad y TIER IV el de mayor.
   - **Clave:** La norma TIA-942 define cuatro niveles de CPD: TIER I (básico, el de menor disponibilidad) hasta TIER IV (tolerante a fallos, el de mayor disponibilidad).
23. **[2018]** Seleccione la respuesta adecuada respecto al uso de Bitlocker en Windows:
   - **Respuesta correcta:** Característica de protección de la información que ayuda a mitigar el acceso no autorizado a datos mejorando las protecciones de archivo y de sistema.
   - **Clave:** BitLocker es la característica de Windows que cifra volúmenes para impedir el acceso no autorizado a los datos.
24. **[2018]** La herramienta del CCN-CERT dedicada al análisis automatizado de ficheros que puedan tener un comportamiento malicioso se llama:
   - **Respuesta correcta:** MARTA
   - **Clave:** MARTA es la plataforma del CCN-CERT de análisis automatizado de ficheros sospechosos (sandbox).
25. **[2018]** ¿Cómo se llama la causa potencial de un incidente que puede causar daños a un sistema de información o a una organización?
   - **Respuesta correcta:** Amenaza
   - **Clave:** La amenaza es la causa potencial de un incidente; la vulnerabilidad es la debilidad que la amenaza puede explotar.
26. **[2025]** De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?
   - **Respuesta correcta:** Escáner de Iris + Huella dactilar.
   - **Clave:** La MFA combina factores de distinta naturaleza (algo que se sabe, se tiene o se es). Iris y huella son ambos biométricos, «algo que se es», así que no constituyen MFA.
27. **[2025]** Según el modelo de referencia para redes locales de la IEEE, la capa de enlace de datos se divide en dos subcapas. ¿Cuál de ellas se encarga de la sincronización de tramas, control de flujo y la detección de errores de transmisión independientemente del medio físico?
   - **Respuesta correcta:** Subcapa de Control de Enlace Lógico (LLC).
   - **Clave:** La subcapa LLC (IEEE 802.2) se encarga de la sincronización de tramas, el control de flujo y la detección de errores con independencia del medio. La subcapa MAC depende del medio y controla el acceso a él.
28. **[2025]** De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:
   - **Respuesta correcta:** Usar frases cortas sin sentido.
   - **Clave:** Según la plantilla oficial, se recomienda usar frases cortas sin sentido, más fáciles de recordar y difíciles de adivinar. Nunca se deben incluir datos personales ni anotar la contraseña.
29. **[2025]** Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:
   - **Respuesta correcta:** EDA (Equipment Distribution Area).
   - **Clave:** En la TIA-942-B, la EDA (Equipment Distribution Area) aloja los equipos finales: servidores, almacenamiento y mainframes. La MDA es la distribución principal y la HDA, la horizontal.
30. **[2025]** De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:
   - **Respuesta correcta:** 112 bits.
   - **Clave:** Según las recomendaciones criptográficas del CCN, los mecanismos de intercambio de claves deben proporcionar una fortaleza de seguridad de al menos 112 bits.
31. **[2024]** ¿Qué término hace referencia a la realización de un análisis estático del código fuente de una aplicación para identificar vulnerabilidades de seguridad antes de que se implemente en un entorno de producción real?
   - **Respuesta correcta:** SAST.
   - **Clave:** SAST (Static Application Security Testing) analiza el código fuente sin ejecutarlo. DAST prueba la aplicación en ejecución y OWASP es una fundación, no un tipo de prueba.
32. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** El vishing es la suplantación por llamada telefónica. El smishing usa SMS, el pharming manipula el DNS y el whaling es phishing dirigido a directivos.
33. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original porque optimiza el espacio de la información.
   - **Clave:** CAdES (CMS) es binario y adecuado para ficheros grandes. Office usa XMLDSig/XAdES, el formato XML es XAdES y para documentos PDF se usa PAdES.
34. **[2024]** Indique la respuesta correcta sobre el instrumento para medir la eficiencia de los CPD, conocido como variable PUE (Power Usage Effectiveness):
   - **Respuesta correcta:** Sirve para comparar el total de energía consumida por el CPD con la cantidad de energía que realmente consume el equipamiento de TI (tecnologías de la información).
   - **Clave:** PUE = energía total del CPD / energía de los equipos de TI. El valor ideal es 1; cuanto más cerca de 1, menos energía se va en refrigeración y otros consumos.
35. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** EMMA es la herramienta del CCN para tener visibilidad y control sobre la red (control de acceso y detección de dispositivos). CARMEN detecta amenazas persistentes y MONICA y OLVIDO son otras herramientas del CCN.
36. **[2024]** Referente a la Infraestructura Convergente (CI), señale la respuesta correcta:
   - **Respuesta correcta:** Es una solución definida por hardware que combina cómputo, redes, almacenamiento, administración de sistemas y software en un paquete preconfigurado que funciona como un sistema singular.
   - **Clave:** La infraestructura convergente es un paquete preconfigurado de hardware que integra cómputo, red, almacenamiento y gestión, y funciona como un único sistema. Simplifica la gestión y el escalado. La hiperconvergente va más allá y lo define todo por software.
37. **[2022]** Señale qué afirmación es correcta con respecto a las soluciones de Ciberseguridad proporcionadas por el Centro Criptológico Nacional (CCN):
   - **Respuesta correcta:** ELENA, Simulador de Técnicas de Cibervigilancia.
   - **Clave:** ELENA es el simulador de técnicas de cibervigilancia del CCN. Las descripciones de las otras opciones no corresponden a esas herramientas; por ejemplo, CLARA comprueba el cumplimiento técnico del ENS en los equipos.
38. **[2022]** Dentro de la topología de las redes de área local, aquella que se caracteriza por existir un enlace punto a punto directo entre los Equipos Terminal de Datos (DTE) vecinos que operan en un solo sentido, se denomina:
   - **Respuesta correcta:** Topología de anillo.
   - **Clave:** En la topología en anillo, cada equipo se conecta punto a punto con sus vecinos y los datos circulan en un solo sentido (por ejemplo, Token Ring o FDDI).
39. **[2022]** Seleccione la respuesta INCORRECTA sobre la firma electrónica.
   - **Respuesta correcta:** El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.
   - **Clave:** La afirmación incorrecta es la d): PAdES significa PDF Advanced Electronic Signatures y es el formato de firma avanzada para documentos PDF (ETSI). No es un formato propietario de Microsoft Office.
40. **[2022]** Señale la respuesta INCORRECTA con respecto al ataque KRACK:
   - **Respuesta correcta:** Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.
   - **Clave:** La afirmación incorrecta es la c): KRACK fuerza la reinstalación de la misma clave ya en uso, lo que reinicia los nonces y permite reutilizarlos con esa clave. Ataca el handshake de 4 vías de WPA2.
41. **[2022]** ¿Cuál de las siguientes herramientas se utiliza para la detección y prevención de intrusiones (HIDS)?
   - **Respuesta correcta:** OSSEC
   - **Clave:** OSSEC es un HIDS de código abierto: analiza registros, comprueba la integridad de ficheros, detecta rootkits y puede responder de forma activa. Wazuh deriva de él.
42. **[2019]** ¿Cuál de los siguientes protocolos está asociado al descubrimiento de servicios web?
   - **Respuesta correcta:** UDDI (Universal Description Discovery and Integration).
   - **Clave:** UDDI es el registro para publicar y descubrir servicios web SOAP/WSDL. LLDP descubre vecinos en la capa 2 y SSDP se usa en UPnP.
43. **[2019]** En relación a los riesgos de seguridad en aplicaciones, según OWASP, ¿qué tipo de fallo ocurre cuando datos no confiables son enviados a un intérprete como parte de un comando o consulta?
   - **Respuesta correcta:** Inyección.
   - **Clave:** La inyección (SQL, comandos, LDAP…) ocurre cuando datos no confiables llegan a un intérprete dentro de un comando o una consulta. Ocupa el puesto A03 del OWASP Top 10 de 2021.
44. **[2019]** ¿Qué tipo de ataque lleva a cabo el virus Ryuk?
   - **Respuesta correcta:** Ransomware
   - **Clave:** Ryuk es un ransomware dirigido contra organizaciones; en 2021 afectó, por ejemplo, al SEPE.
45. **[2019]** ¿Cuál de los siguientes algoritmos de cifrado es de clave pública?
   - **Respuesta correcta:** RSA
   - **Clave:** RSA es de clave pública (asimétrico). Blowfish, IDEA y Twofish son cifrados simétricos.
46. **[2019]** ¿Cuál de las siguientes herramientas del CCN-CERT se utiliza para la detección de amenazas complejas en el puesto del usuario?
   - **Respuesta correcta:** CLAUDIA
   - **Clave:** CLAUDIA es la herramienta del CCN-CERT para detectar amenazas complejas en el puesto de usuario (basada en microCLAUDIA y en un EDR). MARIA analiza malware de forma estática y GLORIA es un SIEM.
47. **[2018]** Indique cuál de las siguientes herramientas se utilizaría en caso de querer garantizar la confidencialidad de la información:
   - **Respuesta correcta:** Cifrado.
   - **Clave:** El cifrado garantiza la confidencialidad. La firma electrónica aporta autenticidad e integridad, el CSV permite verificar documentos y el hash, la integridad.
48. **[2018]** ¿Cuál de los siguientes es un algoritmo de cifrado asimétrico?
   - **Respuesta correcta:** ElGamal
   - **Clave:** ElGamal es un algoritmo asimétrico basado en el logaritmo discreto. AES, Blowfish y TDES son simétricos.
49. **[2018]** Según estándar ANSI/TIA 942, ¿a qué TIER debe corresponderse un CPD para cumplir con un grado de disponibilidad del 99,741%?
   - **Respuesta correcta:** TIER 2
   - **Clave:** Disponibilidad según TIA-942: Tier I, 99,671 %; Tier II, 99,741 %; Tier III, 99,982 %; Tier IV, 99,995 %.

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

### Preguntas oficiales reales INAP 2019-2025 (24 preguntas)
1. **[2025]** En el contexto de las redes de comunicaciones, ¿cuál es una característica definitoria de la conmutación de circuitos frente a la conmutación de paquetes?
   - **Respuesta correcta:** Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.
   - **Clave:** La conmutación de circuitos reserva un camino dedicado durante toda la comunicación, como en la telefonía tradicional. Compartir el ancho de banda y que cada paquete siga una ruta distinta son propios de la conmutación de paquetes.
2. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales.
   - **Clave:** Bluetooth LE usa 40 canales de 2 MHz: 3 primarios de anuncio y 37 de datos. Con Extended Advertising (Bluetooth 5.0), los 37 canales de datos también se usan como canales secundarios de anuncio, así que se emplean los 40.
3. **[2025]** ¿Qué es la tecnología VPLS?
   - **Respuesta correcta:** Es una tecnología que permite unir redes Ethernet geográficamente dispersas haciendo que compartan un mismo dominio de difusión.
   - **Clave:** VPLS (Virtual Private LAN Service) une sedes Ethernet dispersas a través de una red MPLS como si compartieran el mismo dominio de difusión. La opción b) describe MPLS, la c) IPsec y la d) BGP.
4. **[2025]** El estándar H.245 propuesto por ITU es descrito como:
   - **Respuesta correcta:** Protocolo de control para comunicación multimedia.
   - **Clave:** H.245 es el protocolo de control de la familia H.323: negocia capacidades y abre y cierra canales lógicos. H.323 es el marco de sistemas multimedia por paquetes y H.225.0, la señalización de llamada.
5. **[2025]** El protocolo SIP (Session Initiation Protocol) utiliza por defecto el puerto:
   - **Respuesta correcta:** 5060 tanto en TCP como en UDP.
   - **Clave:** SIP usa por defecto el puerto 5060 en UDP y TCP (y el 5061 sobre TLS).
6. **[2024]** La norma IEEE 802.11 se refiere a:
   - **Respuesta correcta:** Redes inalámbricas.
   - **Clave:** IEEE 802.11 son las redes de área local inalámbricas (Wi-Fi). 802.16 es WiMAX (redes metropolitanas inalámbricas).
7. **[2024]** Señale cuál de las siguientes tecnologías NO es una tecnología LPWAN:
   - **Respuesta correcta:** Bluetooth LE.
   - **Clave:** Bluetooth LE es una tecnología de área personal de corto alcance. LoRaWAN, Sigfox y NB-IoT son LPWAN (bajo consumo y largo alcance).
8. **[2023]** Cuál es la respuesta INCORRECTA acerca de la fibra óptica plástica (POF):
   - **Respuesta correcta:** Ofrece un núcleo conductor menor que el de la fibra tradicional.
   - **Clave:** La afirmación incorrecta es la c): la fibra óptica plástica tiene un núcleo mayor (alrededor de 1 mm) que la fibra de vidrio, y por eso es más fácil de conectar y más flexible.
9. **[2023]** ¿Cuál de los siguientes organismos está especializado en telecomunicaciones de la Organización de las Naciones Unidas (ONU), encargado de regular las telecomunicaciones a nivel internacional entre las distintas administraciones y empresas operadoras?
   - **Respuesta correcta:** ITU
   - **Clave:** La UIT (ITU) es el organismo especializado de la ONU en telecomunicaciones: espectro, normas (ITU-T) y cooperación entre administraciones y operadores.
10. **[2023]** Indique cuáles son los diferentes tipos de configuración contemplados para WPS:
   - **Respuesta correcta:** PIN, PBC, NFC, USB
   - **Clave:** WPS contempla los métodos PIN, PBC (pulsar un botón), NFC y USB, este último ya en desuso. El método PIN es vulnerable a fuerza bruta.
11. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** La afirmación incorrecta es la b): WEP es mucho menos seguro que WPA2 y se rompe en minutos. Lo demás es cierto: la banda de 5 GHz tiene menos alcance y los 2,4 GHz comparten espectro con Bluetooth.
12. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Wi-Fi 6 es el estándar IEEE 802.11ax. Wi-Fi 5 es 802.11ac y Wi-Fi 7, 802.11be.
13. **[2019]** ¿Qué es una red Scatternet?
   - **Respuesta correcta:** Es un grupo de Piconets.
   - **Clave:** Una scatternet es la unión de varias piconets de Bluetooth: un dispositivo que participa en dos piconets hace de puente entre ellas.
14. **[2018]** Señale la correcta en cuanto a los medios de transmisión:
   - **Respuesta correcta:** En los medios de transmisión no guiados es necesario el uso de dispositivos que emitan o capten la señal.
   - **Clave:** En los medios no guiados (radio, microondas, infrarrojos) hacen falta antenas o dispositivos que emitan y capten la señal; la señal no queda confinada.
15. **[2018]** En relación con el segundo dividendo digital, ¿qué banda es la que necesitará ser liberada?
   - **Respuesta correcta:** La banda de 700 MHz.
   - **Clave:** El segundo dividendo digital liberó la banda de 700 MHz (694-790 MHz) de la TDT para su uso por la telefonía móvil 5G.
16. **[2018]** ¿Cuál de los siguientes protocolos NO tiene relación directa con la telefonía IP?
   - **Respuesta correcta:** NETCDF
   - **Clave:** H.323, SIP y RTP son protocolos de VoIP; NetCDF es un formato de datos científicos.
17. **[2025]** De conformidad con el artículo 17 del Real Decreto 209/2003, de 21 de febrero, por el que se regulan los registros y las notificaciones telemáticas, así como la utilización de medios telemáticos para la sustitución de la aportación de certificados por los ciudadanos, ¿cuándo podrá realizarse la presentación de solicitudes, escritos y comunicaciones en los registros telemáticos?
   - **Respuesta correcta:** Durante las 24 horas de todos los días del año.
   - **Clave:** Según el art. 17 del RD 209/2003 (hoy derogado), los registros telemáticos admitían presentaciones las 24 horas de todos los días del año. La Ley 39/2015 mantiene la misma regla para el registro electrónico (art. 31).
18. **[2025]** ¿Cómo se denomina a la degradación de la señal que consiste en la pérdida de energía de la misma a medida que se propaga por el medio de transmisión?
   - **Respuesta correcta:** Atenuación.
   - **Clave:** La atenuación es la pérdida de energía de la señal con la distancia; se compensa con repetidores o amplificadores. La diafonía es la interferencia entre pares cercanos.
19. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales.
   - **Clave:** Bluetooth LE usa 40 canales de 2 MHz: 3 primarios de anuncio y 37 de datos. Con Extended Advertising (Bluetooth 5.0), los 37 canales de datos también se usan como canales secundarios de anuncio, así que se emplean los 40.
20. **[2024]** La norma IEEE 802.11 se refiere a:
   - **Respuesta correcta:** Redes inalámbricas.
   - **Clave:** IEEE 802.11 son las redes de área local inalámbricas (Wi-Fi). 802.16 es WiMAX (redes metropolitanas inalámbricas).
21. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** La afirmación incorrecta es la b): WEP es mucho menos seguro que WPA2 y se rompe en minutos. Lo demás es cierto: la banda de 5 GHz tiene menos alcance y los 2,4 GHz comparten espectro con Bluetooth.
22. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Wi-Fi 6 es el estándar IEEE 802.11ax. Wi-Fi 5 es 802.11ac y Wi-Fi 7, 802.11be.
23. **[2018]** Indique qué longitudes de onda son las apropiadas para utilizar con fibra monomodo:
   - **Respuesta correcta:** 1310 y 1550 nm.
   - **Clave:** La fibra monomodo trabaja en las segunda y tercera ventanas (1310 y 1550 nm). La multimodo usa sobre todo 850 y 1300 nm.
24. **[2018]** Señale la respuesta INCORRECTA en relación con la tecnología Bluetooth:
   - **Respuesta correcta:** Los sistemas Bluetooth operan en la banda ISM de los 5 GHz.
   - **Clave:** La afirmación incorrecta es la d): Bluetooth opera en la banda ISM de 2,4 GHz, no en la de 5 GHz.

## Tema IV.7: El modelo TCP/IP y el modelo de referencia OSI de ISO; protocolos TCP/IP

Es el tema más preguntado del Bloque IV: 83 de las 1.260 preguntas oficiales de 2018 a 2025, entre la primera parte y los supuestos. Cubre los conceptos de las arquitecturas por capas (servicio, protocolo, interfaz, SAP, PDU y primitivas); el modelo OSI capa a capa; la arquitectura TCP/IP y su comparación con OSI; Ethernet y ARP; la cabecera IPv4 y la fragmentación; el direccionamiento IPv4 (clases, direcciones especiales, CIDR, VLSM y agregación) con ejercicios resueltos de subredes para el supuesto; ICMP y las herramientas de diagnóstico; el encaminamiento (RIP, OSPF, EIGRP, IS-IS y BGP) y NAT; TCP en detalle (cabecera, estados, control de flujo y de congestión), UDP, SCTP y QUIC; los puertos imprescindibles; un repaso de los protocolos de aplicación, e IPv6 completo (formato, tipos, cabecera, NDP, SLAAC y transición).

### Ideas clave para el examen
- OSI, de abajo arriba: 1 física, 2 enlace, 3 red, 4 transporte, 5 sesión, 6 presentación y 7 aplicación. Regla mnemotécnica: «Fíjate En Rojo, Todo Se Pinta Azul».
- TCP/IP (RFC 1122) tiene 4 capas: acceso a red (enlace), internet, transporte y aplicación. La aplicación de TCP/IP asume las capas 5, 6 y 7 de OSI.
- Unidades de datos: bit (1), trama (2), paquete (3), segmento TCP o datagrama UDP (4) y mensaje o datos (5-7). Dispositivos: hub y repetidor en la capa 1, switch y puente en la 2, router en la 3.
- Servicio confirmado: Request → Indication → Response → Confirm. Servicio no confirmado: solo Request e Indication. La capa N presta servicio a la N+1 a través de un SAP.
- Hosts de una subred = 2^(32 − prefijo) − 2. /30 → 2, /29 → 6, /28 → 14, /27 → 30, /26 → 62, /25 → 126, /24 → 254, /23 → 510, /22 → 1022, /21 → 2046, /20 → 4094.
- Privadas (RFC 1918): 10/8, 172.16/12 (de 172.16 a 172.31) y 192.168/16. Otras especiales: 127/8 loopback, 169.254/16 APIPA y 100.64/10 CGNAT.
- TCP: orientado a conexión y fiable, con establecimiento en tres pasos (SYN, SYN+ACK, ACK) y cierre en cuatro (FIN, ACK, FIN, ACK). UDP: sin conexión, con cabecera de 8 bytes. QUIC (HTTP/3) va sobre UDP e integra TLS 1.3.
- IPv6: 128 bits, cabecera fija de 40 bytes y sin broadcast. Enlace local fe80::/10, ULA fc00::/7, multicast ff00::/8 y documentación 2001:db8::/32. NDP (ICMPv6, tipos 133 a 137) sustituye a ARP.

### Normativa y referencias oficiales
- ISO/IEC 7498-1:1994 · Modelo básico de referencia OSI
- RFC 1122 y RFC 1123 · Requisitos de los hosts de internet (capas de TCP/IP) (https://www.rfc-editor.org/rfc/rfc1122)
- RFC 791 · IPv4 (https://www.rfc-editor.org/rfc/rfc791)
- RFC 8200 · IPv6 (estándar de internet STD 86) (https://www.rfc-editor.org/rfc/rfc8200)
- RFC 9293 · TCP (2022, sustituye a la RFC 793) (https://www.rfc-editor.org/rfc/rfc9293)
- RFC 768 · UDP (https://www.rfc-editor.org/rfc/rfc768)
- RFC 9000 · QUIC y RFC 9114 · HTTP/3 (https://www.rfc-editor.org/rfc/rfc9000)
- RFC 1918 (direcciones privadas), RFC 4632 (CIDR) y RFC 6890 (direcciones de uso especial) (https://www.rfc-editor.org/rfc/rfc6890)
- RFC 4861 (NDP) y RFC 4862 (SLAAC) (https://www.rfc-editor.org/rfc/rfc4861)
- IANA · registro de puertos y de números de protocolo (https://www.iana.org/assignments/service-names-port-numbers/)

### 1. Arquitecturas de comunicaciones por capas: conceptos
Una arquitectura de red divide la comunicación en capas o niveles jerárquicos. Cada capa N presta servicios a la capa N+1 usando los de la capa N−1, y dialoga con su capa homóloga (par o peer) del otro sistema mediante un protocolo. Así se reduce la complejidad y se puede cambiar la implementación de una capa sin afectar a las demás, siempre que se mantenga la interfaz.

Al enviar, cada capa añade su información de control (cabecera y, a veces, cola) a los datos que recibe de la capa superior: es la encapsulación. Al recibir, cada capa quita su cabecera (desencapsulación) y entrega el resto hacia arriba.

| Concepto | Definición |
| --- | --- |
| Entidad | Elemento activo de una capa (proceso o hardware). Las entidades del mismo nivel en sistemas distintos son entidades pares. |
| Servicio | Conjunto de funciones que una capa ofrece a la superior («qué» se hace). Puede ser orientado a conexión o sin conexión, y confirmado o no confirmado. |
| Protocolo | Reglas (sintaxis, semántica y temporización) que siguen las entidades pares para comunicarse («cómo» se hace). |
| Interfaz | Frontera entre dos capas adyacentes del mismo sistema, por la que se accede al servicio. |
| SAP (punto de acceso al servicio) | Punto de la interfaz donde la capa N+1 accede al servicio de la capa N; se identifica con una dirección (por ejemplo, un puerto en transporte o una dirección IP en red). |
| SDU, PCI y PDU | SDU: datos que recibe la capa desde arriba. PCI: información de control que añade (cabecera). PDU = PCI + SDU, la unidad que intercambian las entidades pares. La PDU de la capa N+1 es la SDU de la capa N. |
| Primitivas de servicio | Request (la entidad usuaria pide el servicio), Indication (se notifica el evento al otro extremo), Response (el otro extremo responde) y Confirm (el solicitante recibe la confirmación). |

- Servicio confirmado: usa las cuatro primitivas, como el establecimiento de una conexión. Servicio no confirmado: solo Request e Indication, como el envío de un datagrama.
- Orientado a conexión: tiene tres fases (establecimiento, transferencia y liberación) y suele mantener el orden, como TCP. Sin conexión: cada unidad viaja por separado, como IP o UDP.
- Las arquitecturas propietarias históricas fueron SNA (IBM, 1974), DECnet (DEC) y AppleTalk; las abiertas, OSI (ISO) y TCP/IP (DARPA/IETF).

### 2. El modelo de referencia OSI
El modelo OSI (Open Systems Interconnection) lo publicó ISO en 1984 como ISO 7498; la versión vigente es ISO/IEC 7498-1:1994 (equivalente a la Recomendación X.200 de la UIT-T). Es un modelo de referencia: define capas y funciones, no protocolos concretos. Sus protocolos propios (X.400, X.500, FTAM, CMIP…) tuvieron poca implantación, pero el modelo se usa como vocabulario común: «un switch de capa 3», «un firewall de capa 7».

Las capas 1 a 3 forman la subred de comunicaciones (están en todos los nodos del camino) y las capas 4 a 7 son extremo a extremo (solo en los sistemas finales). La capa 4 hace de frontera entre la red y las aplicaciones.

| Capa | Funciones principales | PDU | Protocolos y dispositivos de ejemplo |
| --- | --- | --- | --- |
| 7 · Aplicación | Interfaz con los procesos de usuario y servicios de red: transferencia de ficheros, correo, directorio, gestión | Mensaje / datos | HTTP, SMTP, FTP, DNS, SNMP, LDAP; X.400, X.500, FTAM y CMIP en OSI; pasarelas de aplicación y proxies |
| 6 · Presentación | Representación de los datos: sintaxis abstracta y de transferencia, conversión de códigos, cifrado y compresión | Datos | ASN.1 con BER/DER, XDR, MIME; conversión EBCDIC/ASCII |
| 5 · Sesión | Gestión del diálogo (símplex, semidúplex, dúplex), testigos, puntos de sincronización y recuperación, apertura y cierre de sesiones | Datos | RPC, NetBIOS, SQL*Net, PPTP (control) |
| 4 · Transporte | Comunicación extremo a extremo entre procesos: segmentación y reensamblado, multiplexación (puertos), control de errores y de flujo extremo a extremo, calidad de servicio | Segmento (TCP) / datagrama (UDP) | TCP, UDP, SCTP, QUIC |
| 3 · Red | Direccionamiento lógico, encaminamiento entre redes, control de congestión de la subred, fragmentación | Paquete | IP, ICMP, IGMP, IPsec, OSPF, IS-IS; routers y switches de capa 3 |
| 2 · Enlace de datos | Entramado, direccionamiento físico (MAC), detección de errores (CRC/FCS), control de flujo en el enlace y de acceso al medio. Subcapas LLC (IEEE 802.2) y MAC | Trama | Ethernet 802.3, Wi-Fi 802.11, PPP, HDLC, 802.1Q (VLAN), STP; switches y puentes |
| 1 · Física | Transmisión de bits por el medio: características mecánicas, eléctricas, funcionales y de procedimiento (conectores, niveles de tensión, codificación, sincronización) | Bit | RS-232, 10/100/1000BASE-T, fibra, radio; repetidores, hubs, módems, transceptores |

- Subcapa LLC (Logical Link Control, IEEE 802.2): independiente del medio; multiplexa protocolos de red y puede dar control de flujo y de errores. Subcapa MAC: dependiente del medio; controla el acceso (CSMA/CD en Ethernet clásico, CSMA/CA en Wi-Fi) y usa direcciones MAC.
- Control de errores en varias capas: la capa 2 detecta errores salto a salto (FCS) y la capa 4 garantiza la fiabilidad extremo a extremo (TCP).
- Seguridad por capas: cifrado en la capa 2 (MACsec, WPA3), en la 3 (IPsec) y en la 4-7 (TLS). Por eso un firewall «de capa 3/4» filtra por IP y puerto y un WAF trabaja en la capa 7.
- TLS no encaja bien en OSI: se sitúa entre el transporte y la aplicación. Muchos temarios lo asocian a la capa de presentación (cifrado) y otros a la de sesión. En el examen, si piden «la capa que cifra y comprime», la respuesta es presentación.

### 3. La arquitectura TCP/IP y su comparación con OSI
TCP/IP nace de los trabajos de Vinton Cerf y Robert Kahn (1974) para ARPANET, financiada por DARPA. El 1 de enero de 1983 ARPANET adoptó TCP/IP en sustitución de NCP («flag day»), y la implementación de BSD Unix lo extendió. Lo normaliza el IETF mediante RFC. Las RFC 1122 y 1123 (1989) describen cuatro capas: enlace (link), internet, transporte y aplicación. Muchos libros usan un modelo híbrido de cinco capas, que separa la física del enlace.

| Capa TCP/IP | Equivale en OSI a | Protocolos |
| --- | --- | --- |
| Aplicación | 7 Aplicación + 6 Presentación + 5 Sesión | HTTP/HTTPS, DNS, DHCP, SMTP, POP3, IMAP, FTP, SFTP, SSH, Telnet, SNMP, NTP, LDAP, RDP, SIP, TLS |
| Transporte | 4 Transporte | TCP, UDP, SCTP, QUIC (sobre UDP) |
| Internet | 3 Red | IPv4, IPv6, ICMP, ICMPv6, IGMP, IPsec (AH/ESP); OSPF va directamente sobre IP (protocolo 89) |
| Acceso a red (enlace) | 2 Enlace + 1 Física | Ethernet, Wi-Fi, PPP, ARP (frontera 2-3), NDP en IPv6 (va sobre ICMPv6) |

- OSI se diseñó antes que sus protocolos (modelo de jure) y distingue con rigor servicio, interfaz y protocolo. TCP/IP se formalizó después de implementar los protocolos y es el estándar de facto de internet.
- OSI admite servicios con y sin conexión en la capa de red y solo orientados a conexión en transporte. TCP/IP es al revés: la red es solo sin conexión (IP) y el transporte ofrece las dos opciones (TCP y UDP).
- En TCP/IP no hay capas de sesión ni de presentación: esas funciones las asume cada aplicación (por ejemplo, TLS o la codificación de HTTP).
- Encapsulación completa al enviar una página web: datos HTTP → segmento TCP (puertos 49152→443) → paquete IP (IP de origen y de destino, protocolo 6) → trama Ethernet (MAC de origen, MAC de la puerta de enlace, EtherType 0x0800, FCS) → bits por el cable.
- La MAC de destino de la trama es la del siguiente salto (la puerta de enlace si el destino está en otra red), mientras que la IP de destino es la del equipo final. Por eso la MAC cambia en cada salto y la IP no (salvo que haya NAT).

### 4. Capa de acceso a red: Ethernet y ARP
| Campo de la trama Ethernet II | Tamaño | Contenido |
| --- | --- | --- |
| Preámbulo + SFD | 7 + 1 bytes | Sincronización (10101010…) y delimitador de inicio (10101011). No cuentan en el tamaño de la trama. |
| MAC de destino | 6 bytes | Unicast, multicast o difusión (FF:FF:FF:FF:FF:FF) |
| MAC de origen | 6 bytes | Siempre unicast |
| Etiqueta 802.1Q (opcional) | 4 bytes | TPID 0x8100 + prioridad (PCP, 3 bits, 802.1p) + DEI + VLAN ID (12 bits: 4094 VLAN útiles) |
| EtherType / longitud | 2 bytes | 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP, 0x8100 VLAN, 0x888E 802.1X (EAPOL). Si el valor es ≤ 1500, indica longitud (trama 802.3 con LLC). |
| Datos | 46-1500 bytes | Si hay menos de 46, se rellena (padding). 1500 bytes es la MTU estándar; las jumbo frames llegan a unos 9000. |
| FCS | 4 bytes | CRC-32 para detectar errores; la trama errónea se descarta, no se corrige |

- Tamaño de trama: mínimo 64 bytes y máximo 1518 bytes (1522 con etiqueta 802.1Q), sin contar el preámbulo. El mínimo de 64 bytes garantizaba la detección de colisiones en CSMA/CD.
- Dirección MAC: 48 bits. Los 24 primeros son el OUI del fabricante (asignado por el IEEE) y los 24 últimos los asigna el fabricante. El bit menos significativo del primer octeto indica individual (0) o grupo (1) y el siguiente, universal (0) o administrada localmente (1); los móviles usan MAC aleatorias con este bit a 1.
- ARP (RFC 826) resuelve IPv4 → MAC en la red local. El equipo envía un ARP Request por difusión («¿quién tiene 192.168.1.1?») y el dueño responde con un ARP Reply en unicast. La respuesta se guarda en la caché ARP con un tiempo de vida.
- Si el destino está en otra red, el equipo pide por ARP la MAC de su puerta de enlace, no la del destino final.
- ARP gratuito (gratuitous ARP): un equipo anuncia su propia IP para detectar duplicados o actualizar las cachés tras un cambio (por ejemplo, en una conmutación por error de un clúster). Proxy ARP: un router responde por equipos de otra red.
- ARP no tiene autenticación, lo que permite el ARP spoofing o envenenamiento (ataque de intermediario). Se mitiga con Dynamic ARP Inspection (DAI) en los switches, entradas estáticas o 802.1X.
- RARP (MAC → IP) y BOOTP son los antecesores de DHCP. En IPv6, ARP lo sustituye NDP (mensajes Neighbor Solicitation y Advertisement).

### 5. Capa de internet: el protocolo IPv4
IPv4 (RFC 791, 1981) es un protocolo sin conexión, no fiable y de «mejor esfuerzo» (best effort): no garantiza la entrega, ni el orden, ni la ausencia de duplicados. Esas garantías, si hacen falta, las aporta TCP.

| Campo de la cabecera IPv4 | Bits | Función |
| --- | --- | --- |
| Versión | 4 | Vale 4 |
| IHL (longitud de cabecera) | 4 | En palabras de 32 bits: mínimo 5 (20 bytes) y máximo 15 (60 bytes, con opciones) |
| DSCP + ECN (antiguo ToS) | 6 + 2 | Calidad de servicio (DiffServ, por ejemplo EF 46 para voz) y notificación explícita de congestión |
| Longitud total | 16 | Cabecera + datos: máximo 65.535 bytes |
| Identificación | 16 | Identifica los fragmentos de un mismo datagrama |
| Indicadores (flags) | 3 | Reservado, DF (no fragmentar) y MF (más fragmentos) |
| Desplazamiento de fragmento | 13 | Posición del fragmento en unidades de 8 bytes |
| TTL (tiempo de vida) | 8 | Se decrementa en cada router; al llegar a 0 se descarta el paquete y se envía ICMP tipo 11. Valores iniciales típicos: 64 (Linux, macOS) y 128 (Windows) |
| Protocolo | 8 | 1 ICMP, 2 IGMP, 6 TCP, 17 UDP, 41 IPv6 encapsulado, 47 GRE, 50 ESP, 51 AH, 88 EIGRP, 89 OSPF, 132 SCTP |
| Suma de comprobación | 16 | Solo de la cabecera; se recalcula en cada salto porque cambia el TTL |
| Dirección de origen / destino | 32 + 32 | Direcciones IPv4 |
| Opciones + relleno | variable | Registro de ruta, encaminamiento de origen, marca de tiempo (casi no se usan) |

- Fragmentación: si un paquete supera la MTU del siguiente enlace, el router lo divide en fragmentos y el destino los reensambla. Todos los fragmentos comparten la Identificación, MF = 1 salvo en el último, y el desplazamiento se mide en múltiplos de 8 bytes.
- Si DF = 1 y el paquete no cabe, el router lo descarta y devuelve un ICMP tipo 3 código 4 («fragmentation needed»). En eso se basa el descubrimiento de la MTU de la ruta (PMTUD).
- Ejemplo: un datagrama de 4000 bytes (20 de cabecera + 3980 de datos) que cruza una MTU de 1500 se divide en fragmentos de 1480 + 1480 + 1020 bytes de datos, con desplazamientos 0, 185 y 370.

### 6. Direccionamiento IPv4: clases, direcciones especiales, CIDR y VLSM
| Bloque | Uso (RFC 6890) |
| --- | --- |
| 0.0.0.0/8 | «Esta red»; 0.0.0.0 como origen sin dirección (cliente DHCP) o como ruta por defecto 0.0.0.0/0 |
| 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16 | Privadas (RFC 1918): no se enrutan en internet y necesitan NAT para salir |
| 100.64.0.0/10 | Espacio compartido para CGNAT de los operadores (RFC 6598) |
| 127.0.0.0/8 | Loopback (127.0.0.1 = localhost) |
| 169.254.0.0/16 | Enlace local o APIPA: se autoasigna cuando no responde ningún servidor DHCP |
| 192.0.2.0/24, 198.51.100.0/24 y 203.0.113.0/24 | TEST-NET-1, 2 y 3: para documentación y ejemplos |
| 198.18.0.0/15 | Pruebas de rendimiento (benchmarking) |
| 224.0.0.0/4 | Multicast; 224.0.0.0/24 es el de enlace local (224.0.0.1 todos los hosts, 224.0.0.2 todos los routers, 224.0.0.5/6 OSPF, 224.0.0.9 RIPv2 y 224.0.0.10 EIGRP) |
| 240.0.0.0/4 | Reservado (antigua clase E) |
| 255.255.255.255 | Difusión limitada: no la reenvían los routers |

- Una dirección IPv4 tiene 32 bits, escritos en notación decimal con puntos (cuatro octetos de 0 a 255). La máscara indica qué bits son de red (a 1) y cuáles de host (a 0); se escribe como 255.255.255.0 o con prefijo CIDR (/24).
- Dirección de red: todos los bits de host a 0. Dirección de difusión dirigida: todos a 1. Por eso los hosts útiles son 2^h − 2. Excepciones: un /31 se usa en enlaces punto a punto con 2 direcciones (RFC 3021) y un /32 identifica un solo equipo (loopbacks y rutas de host).
- Clases históricas, según los primeros bits: A (0…, 1-126, /8), B (10…, 128-191, /16), C (110…, 192-223, /24), D (1110…, 224-239, multicast) y E (1111…, 240-255, experimental). La 127 está reservada para el loopback.
- CIDR (Classless Inter-Domain Routing, RFC 4632, que actualiza la RFC 1519 de 1993) eliminó las clases. Permite prefijos de cualquier longitud y agregar rutas (superredes).
- VLSM (máscaras de longitud variable): subredes de distinto tamaño dentro de una misma red, para ajustarse a las necesidades y no desperdiciar direcciones.
- Agregación o sumarización: 192.168.0.0/24, .1.0/24, .2.0/24 y .3.0/24 se anuncian como 192.168.0.0/22. Se buscan los bits comunes y debe ser un bloque alineado.
- Máscara comodín (wildcard), que se usa en las ACL y en OSPF de Cisco: es el inverso de la máscara. Para un /27 (255.255.255.224) es 0.0.0.31.

### 7. Subredes paso a paso: método y ejercicios resueltos
| Prefijo | Máscara | Bloque (salto) | Hosts útiles |
| --- | --- | --- | --- |
| /30 | 255.255.255.252 | 4 | 2 |
| /29 | 255.255.255.248 | 8 | 6 |
| /28 | 255.255.255.240 | 16 | 14 |
| /27 | 255.255.255.224 | 32 | 30 |
| /26 | 255.255.255.192 | 64 | 62 |
| /25 | 255.255.255.128 | 128 | 126 |
| /24 | 255.255.255.0 | 256 (1 en el 3.er octeto) | 254 |
| /23 | 255.255.254.0 | 2 en el 3.er octeto | 510 |
| /22 | 255.255.252.0 | 4 en el 3.er octeto | 1.022 |
| /21 | 255.255.248.0 | 8 en el 3.er octeto | 2.046 |
| /20 | 255.255.240.0 | 16 en el 3.er octeto | 4.094 |
| /19 | 255.255.224.0 | 32 en el 3.er octeto | 8.190 |
| /16 | 255.255.0.0 | 1 en el 2.º octeto | 65.534 |
| /8 | 255.0.0.0 | 1 en el 1.er octeto | 16.777.214 |

- Método en tres pasos. (1) Localiza el octeto «interesante» de la máscara, el que no es 255 ni 0, y calcula el salto = 256 − ese valor. (2) La red es el múltiplo del salto igual o inmediatamente inferior al valor de la IP en ese octeto. (3) La difusión es la siguiente red − 1, el primer host la red + 1 y el último host la difusión − 1.
- Memoriza los valores posibles de un octeto de máscara: 128, 192, 224, 240, 248, 252, 254 y 255 (1 a 8 bits a 1), y las potencias de 2: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048 y 4096.
- Ejercicio 1. 172.16.45.200/20 → salto 16 en el 3.er octeto; el múltiplo de 16 por debajo de 45 es 32. Red 172.16.32.0; difusión 172.16.47.255; hosts de 172.16.32.1 a 172.16.47.254; 4.094 hosts.
- Ejercicio 2. Dividir 192.168.10.0/24 en al menos 6 subredes iguales → 2^3 = 8 ≥ 6, así que se toman 3 bits: /27. Hay 8 subredes de 30 hosts: .0, .32, .64, .96, .128, .160, .192 y .224. La tercera es 192.168.10.64/27 (hosts .65 a .94, difusión .95).
- Ejercicio 3 (VLSM). Repartir 192.168.1.0/24 entre redes de 100, 50 y 20 hosts y dos enlaces punto a punto, de mayor a menor: 100 → /25 (192.168.1.0-127); 50 → /26 (.128-.191); 20 → /27 (.192-.223); los enlaces → /30 (.224-.227 y .228-.231). Quedan libres de .232 a .255.
- Ejercicio 4. ¿Están 10.1.1.70/26 y 10.1.1.130/26 en la misma subred? Con salto 64, la .70 cae en .64-.127 y la .130 en .128-.191: no. Necesitan un router para comunicarse (este tipo de pregunta cayó en LI 2024).
- Ejercicio 5. Dividir 10.9.0.0/16 en 16 subredes → 4 bits → /20 con 4.094 hosts cada una. La última es 10.9.240.0/20 (supuesto IV de LI 2024).
- Ejercicio 6. Una puerta de enlace como «última IP útil» de 10.20.30.128/26: difusión .191, así que la puerta es 10.20.30.190 (supuesto IV de LI 2023).
- Ejercicio 7. Agregar 172.20.8.0/24 a 172.20.15.0/24 (8 redes) → 8 = 2^3 → /21. 172.20.8.0/21, porque 8 es múltiplo de 8.
- Trucos del examen: «subredes de al menos N hosts» → busca 2^h − 2 ≥ N; «al menos N subredes» → 2^s ≥ N. Comprueba que la dirección de red sea múltiplo del salto: 10.30.20.0/22 no es una red válida, porque 20 no es múltiplo de 4.

### 8. ICMP y herramientas de diagnóstico
ICMP (RFC 792) transporta mensajes de error y de control de IP. Va encapsulado en IP (protocolo 1), pero se considera parte de la capa de internet. No usa puertos.

| Tipo ICMP | Mensaje | Uso |
| --- | --- | --- |
| 0 / 8 | Echo Reply / Echo Request | ping |
| 3 | Destino inalcanzable | Códigos: 0 red, 1 host, 3 puerto (respuesta a UDP cerrado), 4 fragmentación necesaria con DF, 13 prohibido por el administrador |
| 5 | Redirección | El router indica una puerta de enlace mejor en la misma red |
| 11 | Tiempo excedido | TTL a 0 en tránsito (código 0, en el que se basa traceroute) o tiempo de reensamblado agotado (código 1) |
| 12 | Problema de parámetros | Cabecera errónea |
| 9 / 10 | Anuncio / solicitud de router | Descubrimiento de routers (IRDP); en IPv6 lo hacen RA y RS |

- traceroute (Linux) envía por defecto datagramas UDP a puertos altos (desde el 33434) con TTL 1, 2, 3…; cada router devuelve un ICMP 11 y el destino, un ICMP 3 de puerto inalcanzable. tracert (Windows) usa ICMP Echo. traceroute -I usa ICMP y tcptraceroute, TCP.
- pathping (Windows) y mtr (Linux) combinan ping y traceroute y calculan la pérdida por salto.
- Que un ping no responda no prueba que el equipo esté caído: los firewall suelen bloquear ICMP. Bloquear todo ICMP rompe el PMTUD; lo recomendable es filtrarlo de forma selectiva.

### 9. Comandos de red: Windows frente a Linux
| Tarea | Windows | Linux |
| --- | --- | --- |
| Ver la configuración IP | ipconfig /all · Get-NetIPConfiguration | ip addr (ip a) · ifconfig (obsoleto) |
| Renovar o liberar DHCP | ipconfig /renew · /release | dhclient -r / dhclient · nmcli |
| Vaciar la caché DNS | ipconfig /flushdns · Clear-DnsClientCache | resolvectl flush-caches (systemd-resolved) |
| Tabla de rutas | route print · netstat -r · Get-NetRoute | ip route · route -n |
| Añadir una ruta | route add 10.0.5.0 mask 255.255.255.0 10.0.0.1 [-p persistente] | ip route add 10.0.5.0/24 via 10.0.0.1 |
| Caché ARP / vecinos | arp -a · arp -d * | ip neigh · ip neigh flush all · arp -n |
| Conexiones y puertos en escucha | netstat -ano · Get-NetTCPConnection | ss -tulpn · netstat -tulpn · lsof -i :puerto |
| Ruta hasta un destino | tracert · pathping | traceroute · tracepath · mtr |
| Consultas DNS | nslookup · Resolve-DnsName | dig · host · nslookup |
| Probar un puerto TCP | Test-NetConnection host -Port 443 | nc -zv host 443 · telnet host 443 |
| Capturar tráfico | Wireshark · pktmon · netsh trace | tcpdump -i eth0 -w captura.pcap · Wireshark/tshark |

### 10. Encaminamiento: estático, dinámico y protocolos
El router decide el siguiente salto consultando su tabla de rutas y aplica la regla del prefijo más largo (longest prefix match): si hay rutas a 10.0.0.0/8 y a 10.1.2.0/24, un paquete a 10.1.2.7 sigue la /24. La ruta por defecto (0.0.0.0/0) se usa cuando no coincide ninguna otra.

Las rutas pueden ser directamente conectadas, estáticas (configuradas a mano: sencillas y seguras, pero no se adaptan a los fallos) o dinámicas (aprendidas por un protocolo de encaminamiento). Si dos fuentes ofrecen el mismo prefijo, gana la de menor distancia administrativa.

| Protocolo | Tipo | Métrica y algoritmo | Detalles para el examen |
| --- | --- | --- | --- |
| RIP v1 / v2 / RIPng | IGP, vector de distancia | Saltos (máximo 15; 16 = inalcanzable), Bellman-Ford | UDP 520 (RIPng, 521). Actualizaciones cada 30 s. v1 con clases y por difusión; v2 sin clases (envía la máscara), multicast 224.0.0.9 y con autenticación. Converge lento. Distancia administrativa 120 |
| OSPF v2 / v3 | IGP, estado de enlace | Coste según el ancho de banda, Dijkstra (SPF) | Va sobre IP (protocolo 89). Áreas jerárquicas con un área 0 troncal. Elige DR y BDR en redes multiacceso. Hello por 224.0.0.5 (al DR, 224.0.0.6). Converge rápido, es abierto y sin clases. OSPFv3 es para IPv6. Distancia administrativa 110 |
| IS-IS | IGP, estado de enlace | Coste, Dijkstra | Procede de OSI y va directamente sobre la capa 2 (no sobre IP). Lo usan mucho los operadores. Distancia administrativa 115 |
| EIGRP | IGP, vector de distancia avanzado (híbrido) | Ancho de banda y retardo, algoritmo DUAL | Era propietario de Cisco y se publicó en parte como RFC 7868. Protocolo IP 88, multicast 224.0.0.10. Distancia administrativa 90 |
| BGP-4 | EGP, vector de rutas (path vector) | Atributos (AS_PATH, LOCAL_PREF, MED…) | Encamina entre sistemas autónomos y es el protocolo de internet. Va sobre TCP 179. Hay eBGP (entre AS, distancia administrativa 20) e iBGP (dentro de un AS, 200). Los AS se numeran con 16 o 32 bits |

- Vector de distancia: cada router conoce solo la distancia y la dirección (el vecino) y envía su tabla a los vecinos periódicamente («encaminamiento por rumor»). Estado de enlace: cada router difunde el estado de sus enlaces (LSA), todos construyen el mapa completo y calculan el árbol de caminos más cortos.
- Mecanismos contra bucles en vector de distancia: horizonte dividido (split horizon: no anunciar una ruta por la interfaz por la que se aprendió), envenenamiento inverso (poison reverse: anunciarla con métrica infinita), temporizadores de retención (hold-down) y actualizaciones desencadenadas (triggered updates). El problema que evitan es la «cuenta hasta infinito».
- Distancias administrativas por defecto en Cisco: conectada 0, estática 1, eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP 120 e iBGP 200. A menor valor, más confianza.
- IGP (Interior Gateway Protocol): dentro de un sistema autónomo (RIP, OSPF, IS-IS, EIGRP). EGP (Exterior Gateway Protocol): entre sistemas autónomos (BGP). Un AS es un conjunto de redes con una política de encaminamiento común, por ejemplo la de un operador.

### 11. NAT y PAT
- NAT (Network Address Translation, RFC 3022) reescribe las direcciones IP, y a menudo los puertos, al cruzar un router o firewall. Nació para ahorrar direcciones IPv4 públicas.
- NAT estática: correspondencia fija 1:1 entre una IP privada y una pública; se usa para publicar un servidor. NAT dinámica: asigna temporalmente direcciones de un grupo de públicas. PAT, NAPT o NAT con sobrecarga (overload): muchas IP privadas salen con una sola pública y se distinguen por el puerto de origen. Es la que usan los routers domésticos.
- Redirección de puertos (port forwarding, DNAT): las conexiones entrantes a la IP pública en un puerto se dirigen a un servidor interno, por ejemplo 443 → 192.168.1.10:443. SNAT o masquerade (en iptables/nftables) cambia el origen al salir.
- CGNAT (Carrier-Grade NAT): el operador aplica una segunda NAT usando 100.64.0.0/10, de modo que el cliente no tiene IP pública propia.
- Inconvenientes: rompe el principio extremo a extremo y complica los protocolos que llevan direcciones en su carga útil, como SIP/RTP, FTP activo o IPsec AH. Se resuelve con ALG, NAT-T (IPsec sobre UDP 4500) y STUN, TURN e ICE para la voz y el vídeo. NAT no es un mecanismo de seguridad, aunque oculte la red interna.

### 12. Capa de transporte: puertos y TCP en detalle
| Campo de la cabecera TCP | Bits | Función |
| --- | --- | --- |
| Puerto de origen / destino | 16 + 16 | Identifican los procesos |
| Número de secuencia | 32 | Posición del primer byte del segmento. El inicial (ISN) es aleatorio |
| Número de acuse (ACK) | 32 | Siguiente byte que se espera recibir (acuse acumulativo) |
| Longitud de cabecera (data offset) | 4 | En palabras de 32 bits: de 20 a 60 bytes |
| Indicadores (flags) | 8 (+ reservados) | CWR, ECE, URG, ACK, PSH, RST, SYN y FIN |
| Ventana | 16 | Bytes que el receptor puede aceptar (control de flujo). Con la opción de escalado de ventana llega hasta 1 GiB |
| Suma de comprobación | 16 | Sobre la cabecera, los datos y una pseudocabecera IP |
| Puntero urgente | 16 | Válido si URG = 1 |
| Opciones | variable | MSS (tamaño máximo de segmento, normalmente 1460 en Ethernet), escalado de ventana, SACK (acuses selectivos) y marcas de tiempo |

- La capa de transporte comunica procesos: multiplexa por números de puerto de 16 bits. Rangos de la IANA: bien conocidos o de sistema (0-1023), registrados o de usuario (1024-49151) y dinámicos, privados o efímeros (49152-65535). Linux usa por defecto como efímeros los puertos 32768-60999.
- Un socket es la combinación de una IP y un puerto. Una conexión TCP se identifica por la tupla IP de origen, puerto de origen, IP de destino y puerto de destino (con el protocolo, una quíntupla).

### 13. TCP: conexión, estados, fiabilidad y congestión
- Establecimiento en tres pasos (three-way handshake): el cliente envía SYN (seq = x); el servidor responde SYN+ACK (seq = y, ack = x+1), y el cliente confirma con ACK (ack = y+1). El SYN y el FIN consumen un número de secuencia.
- Cierre ordenado en cuatro pasos: FIN → ACK → FIN → ACK, porque cada sentido se cierra por separado (half-close). Cierre abrupto: RST, que también es la respuesta a un SYN dirigido a un puerto cerrado.
- Estados (RFC 9293): CLOSED, LISTEN, SYN-SENT, SYN-RECEIVED, ESTABLISHED, FIN-WAIT-1, FIN-WAIT-2, CLOSE-WAIT, CLOSING, LAST-ACK y TIME-WAIT. Quien cierra primero pasa por TIME-WAIT durante 2·MSL (alrededor de 1 a 4 minutos) para absorber los segmentos retrasados. Muchas conexiones en CLOSE-WAIT suelen indicar una aplicación que no cierra sus sockets.
- Fiabilidad: números de secuencia, acuses acumulativos, temporizador de retransmisión (RTO, calculado a partir del RTT), descarte de duplicados y entrega ordenada. Retransmisión rápida: al recibir 3 ACK duplicados se reenvía sin esperar al temporizador.
- Control de flujo (para no saturar al receptor): ventana deslizante anunciada por el receptor. Una ventana 0 detiene al emisor hasta que se reabre.
- Control de congestión (para no saturar la red): ventana de congestión (cwnd). Arranque lento (slow start: crecimiento exponencial hasta el umbral ssthresh), evitación de congestión (crecimiento lineal, AIMD), y retransmisión y recuperación rápidas (Reno, NewReno). Algoritmos actuales: CUBIC, por defecto en Linux y en Windows modernos, y BBR (Google), basado en el ancho de banda y el RTT. ECN marca la congestión sin descartar paquetes.
- Ataque SYN flood: muchas peticiones SYN sin completar llenan la cola de conexiones semiabiertas. Se mitiga con SYN cookies, límites y protección antiDDoS (tema IV.9).

### 14. UDP, SCTP y QUIC
| Característica | TCP | UDP | SCTP | QUIC |
| --- | --- | --- | --- | --- |
| Conexión | Sí (3 pasos) | No | Sí (4 pasos, con cookie) | Sí, integrada con TLS 1.3 (1-RTT; 0-RTT al reanudar) |
| Fiabilidad y orden | Fiable y ordenado | Ninguna | Fiable; orden por flujo | Fiable; orden por flujo, sin bloqueo entre flujos |
| Unidad | Flujo de bytes | Datagrama (mensaje) | Mensajes en varios flujos (multi-streaming) | Flujos dentro de una conexión |
| Cabecera | 20-60 bytes | 8 bytes | 12 bytes + bloques (chunks) | Variable, cifrada en gran parte |
| Rasgos propios | Control de flujo y de congestión | Ligero; admite difusión y multicast | Multihoming (varias IP por extremo) | Va sobre UDP (443), migración de conexión entre redes, cifrado obligatorio |
| Usos | Web (HTTP/1.1 y 2), correo, SSH, bases de datos, SMB | DNS, DHCP, SNMP, NTP, TFTP, syslog, RTP (voz y vídeo), juegos | Señalización de telefonía (SIGTRAN, Diameter, 4G/5G), WebRTC (canales de datos) | HTTP/3 (RFC 9114), DNS over QUIC |

- La cabecera UDP tiene 4 campos de 16 bits: puerto de origen, puerto de destino, longitud y suma de comprobación (opcional en IPv4 y obligatoria en IPv6).
- UDP se elige cuando importa más la latencia que la fiabilidad (voz, vídeo en directo) o cuando el intercambio es de una petición y una respuesta (DNS). Si hace falta fiabilidad, la implementa la aplicación (como TFTP o QUIC).
- QUIC (RFC 9000, 2021) nació en Google, lo normalizó el IETF y es la base de HTTP/3 (RFC 9114, 2022). Evita el bloqueo de cabeza de línea de TCP, reduce el tiempo de establecimiento y cifra incluso parte de la cabecera de transporte.

### 15. Puertos imprescindibles
| Puerto | Servicio | Puerto | Servicio |
| --- | --- | --- | --- |
| 20/21 TCP | FTP datos/control (990 FTPS implícito) | 389 TCP/UDP | LDAP (636 LDAPS; 3268/3269 catálogo global de AD) |
| 22 TCP | SSH, SFTP, SCP | 443 TCP / UDP | HTTPS / HTTP/3 (QUIC) |
| 23 TCP | Telnet (sin cifrar) | 445 TCP | SMB/CIFS (137-139 NetBIOS) |
| 25 TCP | SMTP entre servidores (587 envío con STARTTLS, 465 SMTPS) | 500 / 4500 UDP | IKE / NAT-T de IPsec |
| 53 UDP/TCP | DNS (853 DoT; DoH va por 443) | 514 UDP | Syslog (6514 syslog con TLS) |
| 67/68 UDP | DHCP servidor/cliente (547/546 DHCPv6) | 873 TCP | rsync |
| 69 UDP | TFTP | 993 / 995 TCP | IMAPS / POP3S |
| 80 TCP | HTTP | 1433 TCP | Microsoft SQL Server |
| 88 TCP/UDP | Kerberos | 1521 TCP | Oracle (listener) |
| 110 TCP | POP3 | 1812/1813 UDP | RADIUS autenticación/contabilidad |
| 123 UDP | NTP | 2049 TCP/UDP | NFS |
| 143 TCP | IMAP | 3306 TCP | MySQL / MariaDB |
| 161/162 UDP | SNMP / traps | 3389 TCP/UDP | RDP (escritorio remoto) |
| 179 TCP | BGP | 5060/5061 | SIP / SIP sobre TLS |
| 49 TCP | TACACS+ | 5432 TCP | PostgreSQL |
| 3128 TCP | Proxy Squid | 5985/5986 TCP | WinRM (HTTP/HTTPS) |
| 5900 TCP | VNC | 8080 / 8443 TCP | HTTP/HTTPS alternativos (Tomcat, proxies) |
| 27017 TCP | MongoDB | 6443 TCP | API de Kubernetes |

### 16. Protocolos de la capa de aplicación (repaso)
- DNS: resuelve nombres en direcciones (registros A, AAAA, CNAME, MX, NS, PTR, SOA, TXT, SRV). Las consultas van por UDP 53 y las transferencias de zona (AXFR/IXFR) y las respuestas grandes, por TCP 53. Para consultas cifradas existen DoT (853) y DoH (443). Se detalla en el tema IV.8.
- DHCP: asignación automática de IP, máscara, puerta de enlace y DNS en cuatro mensajes DORA (Discover por difusión, Offer, Request, Ack). Si el servidor está en otra red, hace falta un agente de retransmisión (DHCP relay o ip helper-address). Las direcciones se conceden por un tiempo (lease) y se pueden reservar por MAC.
- HTTP: HTTP/1.0 abre una conexión por recurso; HTTP/1.1 tiene conexiones persistentes y la cabecera Host obligatoria; HTTP/2 (RFC 9113) es binario, multiplexado y comprime cabeceras (HPACK); HTTP/3 funciona sobre QUIC.
- FTP: usa dos conexiones, una de control (21) y otra de datos. En modo activo el servidor abre la de datos desde el puerto 20 hacia el cliente; en modo pasivo (PASV) el cliente abre la de datos hacia un puerto alto del servidor, lo que funciona mejor con firewalls y NAT. Tipos de transferencia: ASCII y binario (imagen).
- Correo: SMTP para enviar y entre servidores; POP3 (descarga) e IMAP (sincroniza carpetas en el servidor) para leer. Tema IV.3.
- SNMP: gestión de red con un gestor, agentes y MIB (identificadores OID). Operaciones Get, GetNext, GetBulk (v2c/v3), Set, Trap e Inform. Seguridad: v1 y v2c usan comunidades en claro; v3 añade autenticación y cifrado (USM).
- NTP (UDP 123): sincroniza los relojes en una jerarquía de estratos (stratum 0 = reloj de referencia, 1 = servidor conectado a él…). Es imprescindible para Kerberos, los logs y los certificados.
- SSH (22) sustituye a Telnet y rlogin con un canal cifrado. Permite túneles (-L local, -R remoto, -D proxy SOCKS) y autenticación por clave pública.

### 17. IPv6: direcciones y tipos
| Tipo | Prefijo | Comentario |
| --- | --- | --- |
| Unicast global (GUA) | 2000::/3 | Enrutables en internet; en la práctica empiezan por 2 o 3 |
| Enlace local (link-local) | fe80::/10 | Obligatoria en toda interfaz IPv6 y no se enruta. NDP y los protocolos de encaminamiento la usan como siguiente salto |
| Únicas locales (ULA) | fc00::/7 (se usa fd00::/8) | Equivalentes a las privadas de IPv4 y no se enrutan en internet |
| Multicast | ff00::/8 | ff02::1 todos los nodos del enlace; ff02::2 todos los routers; ff02::1:ff00:0/104 nodo solicitado (NDP); ff02::5/6 OSPFv3; ff02::1:2 servidores y agentes DHCPv6 |
| Anycast | (del espacio unicast) | La misma dirección en varios nodos; se entrega al más cercano (raíces DNS, CDN) |
| Loopback / no especificada | ::1/128 · ::/128 | Equivalen a 127.0.0.1 y a 0.0.0.0 |
| IPv4 mapeada | ::ffff:0:0/96 | Representa una IPv4 en sockets IPv6 (::ffff:192.0.2.1) |
| Documentación | 2001:db8::/32 | Para ejemplos (en 2024 se añadió 3fff::/20, RFC 9637) |
| Mecanismos de transición | 2002::/16 (6to4) · 2001::/32 (Teredo) · 64:ff9b::/96 (NAT64) | 6to4 y Teredo están en desuso |

- Direcciones de 128 bits: 8 grupos de 16 bits en hexadecimal separados por «:». Reglas de simplificación (RFC 5952): se quitan los ceros a la izquierda de cada grupo y una sola secuencia de grupos consecutivos de ceros (la más larga) se sustituye por «::», que solo puede aparecer una vez. Se escriben en minúsculas. Ejemplo: 2001:0db8:0000:0000:0000:ff00:0042:8329 → 2001:db8::ff00:42:8329.
- Estructura típica de una dirección global: prefijo de enrutamiento global (/48 para una organización), ID de subred (16 bits, hasta 65.536 subredes) e ID de interfaz (64 bits). Las redes locales usan /64, necesario para SLAAC.
- ID de interfaz EUI-64: se toma la MAC de 48 bits, se inserta FFFE en medio y se invierte el 7.º bit (U/L). Hoy se prefieren identificadores aleatorios o estables y opacos por privacidad (RFC 4941 y RFC 7217).
- En una URL, la dirección IPv6 va entre corchetes: https://[2001:db8::1]:8443/.

### 18. IPv6: cabecera, NDP, autoconfiguración y transición
| Campo de la cabecera IPv6 (40 bytes fijos) | Bits | Equivalente en IPv4 |
| --- | --- | --- |
| Versión | 4 | Versión (vale 6) |
| Clase de tráfico (Traffic Class) | 8 | DSCP + ECN |
| Etiqueta de flujo (Flow Label) | 20 | Nuevo: identifica flujos para darles el mismo tratamiento |
| Longitud de la carga útil | 16 | Longitud total (sin contar la cabecera fija) |
| Siguiente cabecera (Next Header) | 8 | Protocolo (6 TCP, 17 UDP, 58 ICMPv6) o una cabecera de extensión |
| Límite de saltos (Hop Limit) | 8 | TTL |
| Dirección de origen / destino | 128 + 128 | Direcciones |

- Desaparecen de la cabecera base la suma de comprobación (la hacen las capas 2 y 4), la fragmentación en routers y las opciones. Las opciones van en cabeceras de extensión encadenadas, en este orden recomendado: salto a salto (Hop-by-Hop), opciones de destino, encaminamiento (Routing), fragmento, AH, ESP y opciones de destino finales.
- Fragmentación: solo la hace el origen, con la cabecera de extensión Fragment, y apoyándose en PMTUD (ICMPv6 tipo 2 «Packet Too Big»). La MTU mínima de IPv6 es 1280 bytes.
- ICMPv6 (Next Header 58) es imprescindible: no se puede bloquear entero. Tipos: 1 destino inalcanzable, 2 paquete demasiado grande, 3 tiempo excedido, 4 problema de parámetros, 128/129 eco, y NDP.
- NDP (Neighbor Discovery, RFC 4861), sobre ICMPv6: 133 Router Solicitation (RS), 134 Router Advertisement (RA), 135 Neighbor Solicitation (NS), 136 Neighbor Advertisement (NA) y 137 Redirect. Sustituye a ARP, a ICMP Router Discovery y a Redirect, y hace la detección de direcciones duplicadas (DAD).
- Autoconfiguración: SLAAC (RFC 4862, sin estado): el host toma el prefijo /64 del RA y genera su ID de interfaz. DHCPv6 sin estado: SLAAC más datos adicionales como el DNS. DHCPv6 con estado: el servidor asigna la dirección (puertos UDP 546 cliente y 547 servidor). Los indicadores M (managed) y O (other) del RA indican qué método usar. RDNSS (RFC 8106) permite anunciar el DNS en el propio RA.
- IPsec forma parte del diseño de IPv6 (cabeceras AH y ESP). Los requisitos de nodo de 2006 (RFC 4294) obligaban a implementarlo, pero desde la RFC 6434 (2011) solo es recomendado. Que se implemente no significa que se use por defecto.
- Transición: doble pila (dual stack), la más habitual; túneles de IPv6 sobre IPv4 (6in4 con protocolo 41, 6to4, ISATAP, Teredo sobre UDP 3544 y 6rd), y traducción (NAT64 con DNS64, y 464XLAT en móviles). NAT-PT está obsoleto.
- Estado actual: el 28 de marzo de 2026, por primera vez, más del 50 % de los usuarios accedía a Google por IPv6 nativo (según Google; APNIC mide en torno al 42 %). El despliegue es muy desigual: Francia o la India superan el 70 % y España ronda el 10 %. Por eso conviene dominar la doble pila y los mecanismos de transición.

### 19. Cómo lo pregunta el tribunal
- Primera parte: capa OSI de un protocolo o dispositivo (RPC en sesión, ICMP en internet, el router en la 3); número y nombre de las capas; norma ISO/IEC 7498-1; primitivas de servicio; puertos; tipos de direcciones IPv6 y prefijos; campos de cabecera (Traffic Class de 8 bits, Flow Label de 20); diferencias entre TCP y UDP; clases de direcciones; tipos ICMP.
- Supuesto práctico del Bloque IV: casi siempre hay 1 a 3 preguntas de subredes (hosts de un prefijo, dirección de red o de difusión, última IP para la puerta de enlace, dividir en N subredes, comprobar si dos IP están en la misma red) y alguna de comandos (ip route, route print, arp -a, tracert, netstat, nc).
- Estrategia: en subredes escribe siempre las potencias de 2 y el salto antes de mirar las opciones; las opciones trampa suelen dar 2^h en lugar de 2^h − 2, o la red de al lado. En «capa de…» desconfía de las opciones que mezclan modelos (por ejemplo «capa de red de TCP/IP», que se llama internet).

### Trampas típicas del tribunal INAP
- La capa de PRESENTACIÓN (6) cifra, comprime y convierte formatos; la de SESIÓN (5) gestiona el diálogo y los puntos de sincronización. No las confundas.
- TCP/IP tiene 4 capas según la RFC 1122, no 5 ni 7. La de red de TCP/IP se llama «internet» y la de abajo, «acceso a red» o «enlace».
- ICMP pertenece a la capa de internet o de red aunque vaya encapsulado en IP; ARP se sitúa entre la 2 y la 3 y en TCP/IP suele colocarse en acceso a red.
- RPC se sitúa en la capa de sesión; ASN.1, en la de presentación.
- El router trabaja en la capa 3, el switch en la 2 y el hub y el repetidor en la 1. Un switch multicapa o de capa 3 también encamina.
- Servicio confirmado = 4 primitivas (Request, Indication, Response y Confirm); no confirmado = 2. La capa N da servicio a la N+1, no al revés.
- Hosts = 2^h − 2: un /20 tiene 4094 hosts, no 4096, y un /26 tiene 62, no 64.
- 172.16.0.0/12 llega hasta 172.31.255.255: 172.32.x.x ya es pública. 169.254.x.x no es privada RFC 1918, sino APIPA.
- 127.0.0.0/8 entera es loopback, no solo 127.0.0.1. La 0.0.0.0/0 es la ruta por defecto.
- IPv6 no tiene difusión (broadcast): usa multicast (ff02::1). El «::» solo puede aparecer una vez en una dirección.
- fe80::/10 es de enlace local y fc00::/7 son las únicas locales (ULA). Las «site-local» fec0::/10 están obsoletas.
- La cabecera IPv6 es fija de 40 bytes y no tiene suma de comprobación; la IPv4 mínima es de 20 bytes. La de TCP mínima es de 20 bytes y la de UDP, de 8.
- En IPv6 los routers no fragmentan: solo el origen, con PMTUD. La MTU mínima es 1280 bytes (en IPv4, 576 para el reensamblado).
- ARP resuelve IP → MAC; RARP, MAC → IP (obsoleto); DNS, nombre → IP. En IPv6 no hay ARP: lo hace NDP.
- Las consultas DNS van por UDP 53 y las transferencias de zona, por TCP 53. DHCP usa UDP 67 (servidor) y 68 (cliente).
- RIP: métrica en saltos con máximo de 15 (16 = infinito) y UDP 520. OSPF va directamente sobre IP (protocolo 89), no sobre TCP ni UDP. BGP va sobre TCP 179.
- A menor distancia administrativa, más preferida: la estática (1) gana a OSPF (110) y a RIP (120).
- El TTL lo decrementa cada router; al llegar a 0 se descarta el paquete y se envía ICMP tipo 11 (en el que se basa traceroute). ping usa ICMP 8/0, no TCP.
- El cierre normal de TCP tiene 4 segmentos (FIN, ACK, FIN, ACK). RST corta la conexión de golpe.
- QUIC no es un protocolo de capa 3 ni sustituye a IP: es de transporte, va sobre UDP y lo usa HTTP/3.

### Flashcards de memorización rápida
- **P:** Capas OSI de abajo arriba **R:** Física, enlace de datos, red, transporte, sesión, presentación y aplicación (ISO/IEC 7498-1:1994).
- **P:** Capas de TCP/IP (RFC 1122) **R:** Acceso a red (enlace), internet, transporte y aplicación.
- **P:** Primitivas de un servicio confirmado **R:** Request, Indication, Response y Confirm.
- **P:** PDU de cada capa **R:** Bit (1), trama (2), paquete (3), segmento o datagrama (4), datos o mensaje (5-7).
- **P:** Tamaños mínimo y máximo de una trama Ethernet **R:** 64 y 1518 bytes (1522 con 802.1Q); datos de 46 a 1500 bytes.
- **P:** EtherType de IPv4, IPv6 y ARP **R:** 0x0800, 0x86DD y 0x0806.
- **P:** Números de protocolo IP de ICMP, TCP, UDP, OSPF, ESP y AH **R:** 1, 6, 17, 89, 50 y 51 (ICMPv6 es el 58).
- **P:** Rangos privados IPv4 (RFC 1918) **R:** 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16.
- **P:** Bloque APIPA y bloque CGNAT **R:** 169.254.0.0/16 y 100.64.0.0/10.
- **P:** Hosts útiles de /27, /26, /23 y /21 **R:** 30, 62, 510 y 2046.
- **P:** ¿Cómo se calcula el salto de una subred? **R:** 256 − el valor de la máscara en el octeto interesante (por ejemplo, /20 → 255.255.240.0 → 16).
- **P:** Tipos ICMP de ping y de traceroute **R:** ping: 8 (Echo Request) y 0 (Echo Reply). traceroute se basa en el 11 (Time Exceeded) y el 3 (puerto inalcanzable).
- **P:** Distancias administrativas por defecto (Cisco) **R:** Conectada 0, estática 1, eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP 120, iBGP 200.
- **P:** Establecimiento y cierre de TCP **R:** SYN → SYN+ACK → ACK; cierre FIN → ACK → FIN → ACK (con TIME-WAIT de 2·MSL).
- **P:** Rangos de puertos de la IANA **R:** 0-1023 bien conocidos, 1024-49151 registrados y 49152-65535 dinámicos o efímeros.
- **P:** QUIC **R:** Transporte sobre UDP con TLS 1.3 integrado (RFC 9000, 2021); base de HTTP/3 (RFC 9114).
- **P:** Campos nuevos de la cabecera IPv6 y su tamaño **R:** Traffic Class (8 bits) y Flow Label (20 bits); cabecera fija de 40 bytes.
- **P:** Mensajes NDP (ICMPv6) **R:** 133 RS, 134 RA, 135 NS, 136 NA y 137 Redirect.
- **P:** Prefijos IPv6 de enlace local, ULA, multicast y documentación **R:** fe80::/10, fc00::/7, ff00::/8 y 2001:db8::/32.
- **P:** MTU mínima de IPv6 **R:** 1280 bytes.

### Preguntas oficiales reales INAP 2019-2025 (39 preguntas)
1. **[2025]** Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?
   - **Respuesta correcta:** Capa de presentación.
   - **Clave:** La capa de presentación (6) negocia la sintaxis de transferencia y transforma los datos: codificación, cifrado y compresión.
2. **[2025]** Dada la red 10.0.0.0/8, se necesitan crear 600 subredes. ¿Cuál es la máscara de subred mínima que satisface este requisito?
   - **Respuesta correcta:** /18
   - **Clave:** Para 600 subredes hacen falta 10 bits (2¹⁰ = 1024 ≥ 600; con 9 bits solo hay 512). De /8 se pasa a /18.
3. **[2025]** Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?
   - **Respuesta correcta:** Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
   - **Clave:** El campo Hop Limit de IPv6 (equivalente al TTL de IPv4) se decrementa en cada salto y el paquete se descarta al llegar a 0.
4. **[2025]** Señale la respuesta correcta con respecto a CG-NAT:
   - **Respuesta correcta:** Es una solución de los operadores que hace que muchos clientes se conecten a Internet utilizando la misma dirección IPv4.
   - **Clave:** CG-NAT (Carrier-Grade NAT) lo usan los operadores para que muchos clientes salgan a Internet con la misma IPv4 pública, ante la escasez de direcciones.
5. **[2025]** De entre las siguientes direcciones IPv4, ¿cuál es la que pertenece a la Clase A?
   - **Respuesta correcta:** 2.17.39.162
   - **Clave:** La clase A va de 1.0.0.0 a 126.255.255.255 (primer bit 0). 142.x es de clase B, 192.168.x de clase C y 239.x de clase D (multidifusión).
6. **[2025]** ¿Qué protocolo usa por defecto el puerto TCP/23?
   - **Respuesta correcta:** TELNET.
   - **Clave:** Telnet usa el puerto TCP 23. FTP usa el 20 y el 21, SSH el 22 y SMTP el 25.
7. **[2024]** ¿Qué protocolo hay que utilizar para obtener una dirección física a partir de una dirección lógica?
   - **Respuesta correcta:** ARP.
   - **Clave:** ARP obtiene la dirección física (MAC) a partir de la lógica (IPv4); RARP hacía lo contrario.
8. **[2024]** ¿Cuál de las siguientes respuestas es correcta respecto al modelo OSI de ISO?
   - **Respuesta correcta:** La versión actual del estándar OSI es la ISO/IEC 7498-1:1994.
   - **Clave:** El modelo OSI es la norma ISO/IEC 7498-1:1994. Tiene siete capas (falta la de enlace en a)), el encaminamiento es de la capa de red y las subcapas MAC y LLC son de la capa de enlace.
9. **[2024]** ¿Cuál es la respuesta correcta con respecto modelo TCP/IP?
   - **Respuesta correcta:** ICMP es un protocolo de la capa de Internet.
   - **Clave:** ICMP es de la capa de Internet del modelo TCP/IP. Este modelo tiene cuatro capas (acceso a red, Internet, transporte y aplicación); TCP y UDP son de transporte y Telnet, de aplicación.
10. **[2024]** Relativa al direccionamiento IPv4, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
   - **Clave:** Con máscara 255.255.255.192 (/26), 192.168.123.71 pertenece a la red .64 (64-127) y 192.168.123.133 a la red .128 (128-191). Están en redes distintas.
11. **[2023]** ¿Cuál de estos equipos de interconexión trabaja a nivel de red (nivel 3 del modelo OSI)?
   - **Respuesta correcta:** Enrutadores (Routers).
   - **Clave:** Los routers trabajan en la capa 3 (red). Los puentes y switches trabajan en la capa 2 y los hubs, en la capa 1.
12. **[2023]** ¿Cuál es el prefijo de dirección de Multicast en IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** FF00::/8 son las direcciones multicast de IPv6. ::1/128 es loopback, FC00::/7 las direcciones únicas locales y 224.0.0.0/4 es el multicast de IPv4.
13. **[2023]** Seleccione la respuesta correcta sobre los niveles y servicios del modelo OSI:
   - **Respuesta correcta:** Un servicio confirmado utiliza las 4 primitivas de comunicación entre capas: Request, Indication, Response, Confirm.
   - **Clave:** Un servicio confirmado usa las cuatro primitivas (Request, Indication, Response y Confirm) y uno no confirmado solo Request e Indication. El nivel N ofrece servicios al N+1, y no al revés.
14. **[2019]** ¿Cuál es el prefijo para las direcciones multicast en el protocolo IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** Las direcciones multicast de IPv6 son FF00::/8. FE80::/10 son las de enlace local.
15. **[2019]** De los siguientes protocolos de enrutamiento, ¿cuál utiliza un algoritmo de vector de distancia?
   - **Respuesta correcta:** IGRP
   - **Clave:** IGRP, de Cisco, es un protocolo de vector de distancia, como RIP. OSPF e IS-IS son de estado de enlace y OLSR es de estado de enlace optimizado para redes ad hoc.
16. **[2019]** En relación a TCP y UDP indique cuál de las siguientes características NO es correcta:
   - **Respuesta correcta:** UDP obliga al nivel de red a verificar que el envío es correcto.
   - **Clave:** La afirmación incorrecta es la b): UDP no garantiza la entrega ni obliga a ninguna capa a verificarla; si hace falta fiabilidad, la añade la aplicación. TCP es fiable, orientado a conexión y trabaja con un flujo de bytes.
17. **[2018]** Indique el protocolo que permite conocer la dirección IP asociada a una dirección MAC:
   - **Respuesta correcta:** RARP
   - **Clave:** RARP obtiene la IP a partir de la MAC; ARP hace lo contrario.
18. **[2018]** Indique cuál de las siguientes afirmaciones sobre RIPng es verdadera:
   - **Respuesta correcta:** Es un protocolo de enrutamiento para IPv6.
   - **Clave:** RIPng (RFC 2080) es la versión de RIP para IPv6; usa UDP, puerto 521.
19. **[2018]** En cuanto al modelo de interconexión de sistemas abiertos OSI, escoja la opción correcta:
   - **Respuesta correcta:** La capa de presentación se encarga del formato de los datos que se van a intercambiar entre las aplicaciones.
   - **Clave:** La capa de presentación da formato a los datos (sintaxis, cifrado y compresión). Cada capa presta servicios a la superior.
20. **[2018]** Señale la opción INCORRECTA con respecto al protocolo IPv4:
   - **Respuesta correcta:** Es orientado a conexión, por lo que los paquetes son tratados de forma conjunta.
   - **Clave:** IPv4 no está orientado a conexión: cada datagrama se encamina de forma independiente.
21. **[2018]** De entre las siguientes opciones de direcciones IPv4, ¿cuáles son dos direcciones asignables a dos host en distintas redes?
   - **Respuesta correcta:** 213.45.128.8 y 213.45.126.74
   - **Clave:** 213.45.128.8 y 213.45.126.74 son de clase C y pertenecen a redes distintas. 190.11.255.255 es una difusión, 19.x pertenecen a la misma red de clase A y 246.x es de clase E.
22. **[2025]** ¿Qué dispositivo de interconexión de redes es capaz de segmentar los dominios de colisión, pero mantiene un único dominio de difusión?
   - **Respuesta correcta:** Un switch.
   - **Clave:** Cada puerto de un switch es un dominio de colisión distinto, pero todos los puertos (sin VLAN) comparten un mismo dominio de difusión. El router separa también los dominios de difusión y el hub no separa ninguno.
23. **[2025]** Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?
   - **Respuesta correcta:** Capa de presentación.
   - **Clave:** La capa de presentación (6) negocia la sintaxis de transferencia y transforma los datos: codificación, cifrado y compresión.
24. **[2025]** En el saludo de tres vías (Three-way handshake) de TCP, ¿qué flag o flags se activan en el segundo paso?
   - **Respuesta correcta:** SYN y ACK.
   - **Clave:** Saludo de tres vías: el cliente envía SYN, el servidor responde con SYN+ACK y el cliente confirma con ACK.
25. **[2025]** Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?
   - **Respuesta correcta:** Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
   - **Clave:** El campo Hop Limit de IPv6 (equivalente al TTL de IPv4) se decrementa en cada salto y el paquete se descarta al llegar a 0.
26. **[2024]** ¿Qué mecanismo de solución a bucles de enrutamiento consiste en implementar un temporizador para que la distancia al destino deje de ser infinita y, en caso de que expirado el temporizador la distancia siga siendo infinita, eliminar la ruta de la tabla de enrutamiento?
   - **Respuesta correcta:** Hold down.
   - **Clave:** El temporizador de retención (hold down) congela durante un tiempo una ruta que se ha marcado como inalcanzable, para que no se acepten actualizaciones antiguas y se eviten bucles. Split horizon, poison reverse y triggered updates son otros mecanismos.
27. **[2024]** ¿Qué puerto utiliza Telnet?
   - **Respuesta correcta:** 23
   - **Clave:** Telnet usa el puerto TCP 23. El 21 y el 20 son FTP y el 25, SMTP.
28. **[2024]** El fenómeno que se produce cuando la señal eléctrica transmitida por un par induce corrientes en otros pares vecinos, se conoce como:
   - **Respuesta correcta:** Diafonía.
   - **Clave:** La diafonía (crosstalk) es la interferencia que induce la señal de un par en los pares cercanos; se reduce con el trenzado y el apantallamiento.
29. **[2024]** Indique la respuesta INCORRECTA:
   - **Respuesta correcta:** La capa de acceso de red del modelo TCP/IP se corresponde con la capa de red del modelo OSI.
   - **Clave:** La afirmación incorrecta es la b): la capa de acceso a red de TCP/IP corresponde a las capas física y de enlace de OSI. La capa de red de OSI corresponde a la capa de Internet.
30. **[2024]** Relativa al direccionamiento IPv4, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
   - **Clave:** Con máscara 255.255.255.192 (/26), 192.168.123.71 pertenece a la red .64 (64-127) y 192.168.123.133 a la red .128 (128-191). Están en redes distintas.
31. **[2024]** Sobre el protocolo RSVP, es correcto decir:
   - **Respuesta correcta:** Desarrollado en la RFC 2205, es un protocolo de configuración de reserva de recursos diseñado para servicios integrados de Internet.
   - **Clave:** RSVP (RFC 2205) reserva recursos de red para el modelo de Servicios Integrados (IntServ). La a) describe SDP, la b) RTSP 2.0 y la d) SAP.
32. **[2022]** ¿Cuál de los siguientes NO es un protocolo de nivel de Red (OSI nivel 3)?
   - **Respuesta correcta:** FTP
   - **Clave:** FTP es un protocolo de aplicación (nivel 7). RIP y BGP son protocolos de encaminamiento y ARP se asocia al nivel de red, aunque se sitúa entre el 2 y el 3.
33. **[2022]** ¿Cuál es la el prefijo de dirección de Multicast en IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** FF00::/8 son las direcciones multicast de IPv6. ::1/128 es loopback, FC00::/7 las direcciones únicas locales y 224.0.0.0/4 es el multicast de IPv4.
34. **[2022]** Señale cuál es el valor del campo Tipo del protocolo ICMPv6 cuyo mensaje de error es "Paquete demasiado Grande":
   - **Respuesta correcta:** 2
   - **Clave:** En ICMPv6, el tipo 2 es «Packet Too Big» y es clave para el descubrimiento de la MTU de la ruta. El 1 es destino inalcanzable, el 3 tiempo excedido y el 4, problema de parámetros.
35. **[2019]** ¿Cuál de los siguientes es un protocolo de nivel de transporte de TCP/IP?
   - **Respuesta correcta:** UDP
   - **Clave:** UDP es un protocolo de transporte, como TCP. SMTP y FTP son de aplicación y ARP, de acceso a red o enlace.
36. **[2019]** El orden ascendente que siguen las capas del modelo OSI es:
   - **Respuesta correcta:** Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.
   - **Clave:** De abajo arriba, las capas OSI son física, enlace, red, transporte, sesión, presentación y aplicación.
37. **[2018]** En IPv6, el campo "Clase de Tráfico" tiene un tamaño de:
   - **Respuesta correcta:** 8 bits.
   - **Clave:** En la cabecera IPv6, Traffic Class ocupa 8 bits (DSCP + ECN) y Flow Label, 20 bits.
38. **[2018]** Según el modelo OSI, ¿en qué capa quedaría encuadrado el protocolo RPC?
   - **Respuesta correcta:** Capa sesión.
   - **Clave:** RPC (llamada a procedimiento remoto) se encuadra en la capa de sesión del modelo OSI.
39. **[2018]** Indique cuál de las siguientes direcciones IPv4 es una dirección IP clase B asignable:
   - **Respuesta correcta:** 183.45.33.12
   - **Clave:** La clase B va de 128 a 191 en el primer octeto, así que 183.45.33.12 es clase B y pública. 10.x es clase A, 192.168.x es clase C privada y 172.16.256.22 no es válida porque 256 supera 255.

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

### Preguntas oficiales reales INAP 2019-2025 (21 preguntas)
1. **[2025]** Según la categorización habitual de métodos HTTP, ¿cuál de los siguientes métodos es idempotente pero NO seguro?
   - **Respuesta correcta:** PUT
   - **Clave:** PUT es idempotente (repetirlo deja el mismo estado) pero no seguro, porque modifica el recurso. GET es seguro e idempotente y POST no es ninguna de las dos cosas.
2. **[2025]** ¿Cuál es una de las principales ventajas técnicas de TLS 1.3 respecto a TLS 1.2?
   - **Respuesta correcta:** Permite completar el handshake en un solo viaje de ida y vuelta (1-RTT), reduciendo la latencia.
   - **Clave:** TLS 1.3 completa el handshake en una sola ida y vuelta (1-RTT), o en 0-RTT al reanudar, y elimina algoritmos inseguros. Sigue usando certificados.
3. **[2025]** En una interacción cliente-servidor mediante HTTP, ¿qué clase de códigos de estado indican que se ha producido un error por parte del cliente?
   - **Respuesta correcta:** Códigos 4xx
   - **Clave:** 4xx son errores del cliente (400, 401, 403, 404…). 5xx son errores del servidor, 2xx éxito y 3xx redirecciones.
4. **[2025]** En el desarrollo de una aplicación web segura con HTTPS, ¿cuál es el propósito técnico del atributo "HttpOnly" en una cabecera "Set-Cookie"?
   - **Respuesta correcta:** Impide que los scripts del lado del cliente accedan a la cookie, mitigando ataques XSS.
   - **Clave:** HttpOnly impide que JavaScript lea la cookie (document.cookie), lo que limita el robo de sesión mediante XSS. Secure obliga a enviarla solo por HTTPS.
5. **[2024]** ¿Qué código de respuesta HTTP se devuelve si el usuario que hace la petición NO tiene autorización para obtener la información?
   - **Respuesta correcta:** 403
   - **Clave:** 403 Forbidden: el servidor entiende la petición pero el usuario no tiene permiso. 401 indica que falta autenticarse, 405 que el método no está permitido y 407 que el proxy exige autenticación.
6. **[2024]** Indique la respuesta correcta sobre el IETF (Internet Engineering Task Force):
   - **Respuesta correcta:** Es un organismo creador de estándares en Internet.
   - **Clave:** El IETF desarrolla los estándares técnicos de Internet (las RFC). La opción b) describe la IANA, la c) la ICANN y la d) el IGF.
7. **[2024]** Sobre tipos de transferencia de archivos en el servicio FTP (File Transfer Protocol), es CORRECTO decir que:
   - **Respuesta correcta:** El tipo ASCII es adecuado para transferir archivos de texto plano.
   - **Clave:** En FTP, el tipo ASCII es para texto plano (convierte los finales de línea) y el binario (imagen) para cualquier otro fichero: imágenes, audio, ejecutables, comprimidos… No existe un tipo «multimedia».
8. **[2023]** ¿Qué parte de un certificado de sitio web necesita un navegador para establecer una conexión segura HTTPS?
   - **Respuesta correcta:** La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.
   - **Clave:** El navegador solo necesita la clave pública que va en el certificado del servidor. La clave privada nunca sale del servidor. En TLS la clave pública sirve para verificar la identidad del servidor y para el intercambio de claves; los datos se cifran después con claves de sesión simétricas.
9. **[2019]** ¿Cuál es la última versión estable del protocolo TLS?
   - **Respuesta correcta:** TLS 1.3
   - **Clave:** TLS 1.3 (RFC 8446, de 2018) es la versión más reciente. TLS 1.4 no existe y SSL 3.0 está obsoleto.
10. **[2019]** En el protocolo HTTP, el código de error que indica que el servicio no está disponible es el:
   - **Respuesta correcta:** 503
   - **Clave:** 503 Service Unavailable: el servidor no está disponible temporalmente (sobrecarga o mantenimiento). 500 es error interno, 501 método no implementado y 502, puerta de enlace incorrecta.
11. **[2019]** ¿Cuál de los siguientes registros DNS proporciona información sobre las características básicas del dominio y de la zona en la que se encuentra?
   - **Respuesta correcta:** SOA
   - **Clave:** El registro SOA (Start of Authority) contiene los datos básicos de la zona: servidor primario, correo del responsable, número de serie y temporizadores (refresh, retry, expire, TTL mínimo).
12. **[2018]** ¿Cuál de las siguientes afirmaciones sobre HTTP/2 es correcta?
   - **Respuesta correcta:** Es un protocolo binario, a diferencia de HTTP 1.1
   - **Clave:** HTTP/2 (RFC 7540, hoy RFC 9113) es binario. h2 es HTTP/2 sobre TLS y h2c, en texto plano.
13. **[2018]** De acuerdo al RFC 8446, ¿cuál de las siguientes opciones NO representa uno de los tipos de mensajes mediante los que TLS v 1.3 negocia los parámetros de seguridad de la conexión?
   - **Respuesta correcta:** HelloRequest
   - **Clave:** HelloRequest existía en TLS 1.2 y se eliminó en TLS 1.3.
14. **[2025]** Dentro de la arquitectura de servicios de Internet, ¿cuál es la función técnica destacada del servicio DNS?
   - **Respuesta correcta:** Traducir nombres de dominio legibles para humanos en direcciones IP numéricas que las máquinas pueden procesar.
   - **Clave:** El DNS traduce nombres de dominio a direcciones IP (registros A y AAAA) y viceversa (PTR). La traducción de IP a MAC la hace ARP.
15. **[2025]** En una interacción cliente-servidor mediante HTTP, ¿qué clase de códigos de estado indican que se ha producido un error por parte del cliente?
   - **Respuesta correcta:** Códigos 4xx
   - **Clave:** 4xx son errores del cliente (400, 401, 403, 404…). 5xx son errores del servidor, 2xx éxito y 3xx redirecciones.
16. **[2024]** Indique la respuesta correcta sobre el significado del conjunto de códigos de respuesta 3xx del protocolo HTTP:
   - **Respuesta correcta:** Redirecciones: el cliente tiene que tomar una acción adicional para completar la petición.
   - **Clave:** Los códigos 3xx son redirecciones: el cliente debe hacer algo más, como seguir la cabecera Location (301, 302, 304…). 2xx indica éxito, 4xx errores del cliente y 5xx errores del servidor.
17. **[2022]** ¿Qué información NO contiene un certificado SSL/TLS?
   - **Respuesta correcta:** La clave privada.
   - **Clave:** El certificado contiene la clave pública, el sujeto o dominio, el emisor (la CA), el periodo de validez, el número de serie y la firma de la CA. La clave privada nunca forma parte del certificado.
18. **[2022]** ¿Qué parte de un certificado de sitio web necesita un navegador para establecer una conexión segura HTTPS?
   - **Respuesta correcta:** La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.
   - **Clave:** El navegador solo necesita la clave pública que va en el certificado del servidor. La clave privada nunca sale del servidor. En TLS la clave pública sirve para verificar la identidad del servidor y para el intercambio de claves; los datos se cifran después con claves de sesión simétricas.
19. **[2019]** ¿Cuál de los siguientes registros DNS proporciona información sobre las características básicas del dominio y de la zona en la que se encuentra?
   - **Respuesta correcta:** SOA
   - **Clave:** El registro SOA (Start of Authority) contiene los datos básicos de la zona: servidor primario, correo del responsable, número de serie y temporizadores (refresh, retry, expire, TTL mínimo).
20. **[2018]** ¿Qué puerto utiliza por defecto HTTPS?
   - **Respuesta correcta:** 443
   - **Clave:** HTTPS usa por defecto el puerto TCP 443. El 80 es HTTP, el 25 SMTP y el 143, IMAP.
21. **[2018]** En un protocolo de conexión TLS v1.3, ¿quién inicia la conexión en el proceso Handshake?
   - **Respuesta correcta:** El cliente.
   - **Clave:** En TLS 1.3 el cliente inicia el handshake con ClientHello, en el que ya incluye su parte del intercambio de claves; el servidor responde con ServerHello.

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

### Preguntas oficiales reales INAP 2019-2025 (18 preguntas)
1. **[2025]** Dentro de las amenazas dirigidas al puesto del usuario, ¿en qué consiste la técnica de "Pharming" para la obtención ilícita de credenciales?
   - **Respuesta correcta:** En la alteración del proceso de resolución de nombres (fichero hosts o caché DNS) para redirigir al usuario a una página web falsa, incluso si este escribe la dirección correcta en el navegador.
   - **Clave:** El pharming manipula la resolución de nombres (fichero hosts o DNS) para llevar al usuario a una web falsa aunque escriba bien la dirección. La opción b) es phishing, la c) un keylogger y la d) vishing.
2. **[2025]** En el diseño de una arquitectura de red segura, ¿qué configuración perimetral permite aislar los servidores que ofrecen servicios al exterior, impidiendo que una intrusión en estos comprometa directamente la red interna?
   - **Respuesta correcta:** La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.
   - **Clave:** Una DMZ, delimitada por cortafuegos, aloja los servidores expuestos a Internet y los separa de la red interna, de modo que su compromiso no da acceso directo a esta.
3. **[2025]** Según las recomendaciones del CCN-CERT sobre seguridad en redes privadas virtuales, ¿qué nombre recibe el túnel de red seguro que opera en la capa de red y que se implementa como un kernel de interfaz virtual de red para Linux?
   - **Respuesta correcta:** WireGuard.
   - **Clave:** WireGuard es una VPN de capa 3 que se implementa como interfaz de red virtual en el kernel de Linux y usa criptografía moderna (Curve25519 y ChaCha20).
4. **[2025]** Señale cuál es un estándar que especifica un conjunto de protocolos que proporcionan medidas de seguridad para la protección de los datos en la capa de enlace de redes de área local tipo Ethernet, conocido como MAC Security:
   - **Respuesta correcta:** IEEE 802.1AE
   - **Clave:** IEEE 802.1AE (MACsec) cifra y autentica las tramas en la capa de enlace de Ethernet; se complementa con 802.1X-2010 (MKA) para la gestión de claves.
5. **[2023]** ¿Qué es un portal cautivo?
   - **Respuesta correcta:** Una página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica.
   - **Clave:** Un portal cautivo es una página web que el usuario tiene que pasar (aceptar condiciones, iniciar sesión) antes de acceder a la red, algo habitual en las wifis públicas o de invitados.
6. **[2023]** Entre los protocolos que puede usar una VPN para proporcionar cifrado NO se encuentra:
   - **Respuesta correcta:** KSEC 1.1
   - **Clave:** PPTP/MPPE, IPsec y L2TP/IPsec son protocolos de VPN (también OpenVPN, WireGuard o SSL VPN). «KSEC 1.1» no existe.
7. **[2019]** En relación con las VPN de nivel de enlace, ¿cuál de los siguientes protocolos NO se utiliza para la implementación de dicha VPN?
   - **Respuesta correcta:** P2TP (Point two Tunneling Protocol).
   - **Clave:** PPTP, L2F y L2TP son protocolos de túnel de capa 2. «P2TP» no existe.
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
   - **Clave:** El mínimo privilegio consiste en dar a cada usuario solo los permisos estrictamente necesarios para sus funciones. El ENS lo recoge en sus principios y en la medida op.acc.4.
12. **[2025]** En el diseño de una arquitectura de red segura, ¿qué configuración perimetral permite aislar los servidores que ofrecen servicios al exterior, impidiendo que una intrusión en estos comprometa directamente la red interna?
   - **Respuesta correcta:** La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.
   - **Clave:** Una DMZ, delimitada por cortafuegos, aloja los servidores expuestos a Internet y los separa de la red interna, de modo que su compromiso no da acceso directo a esta.
13. **[2024]** En Linux, ¿qué comando usaremos para ver la información relativa a una interfaz de red en particular (por ejemplo, 'eth0')?
   - **Respuesta correcta:** ifconfig eth0
   - **Clave:** ifconfig eth0 (o ip addr show eth0) muestra la configuración de esa interfaz: IP, máscara, MAC y estadísticas. dhclient pide una IP por DHCP y tcpdump captura tráfico.
14. **[2022]** En cuanto a las conexiones de acceso remoto, ¿cuál NO sería una recomendación para mitigar el riesgo?
   - **Respuesta correcta:** Los privilegios de acceso remoto a recursos por parte del teletrabajador serán los mismos que cuando se trabaja en local.
   - **Clave:** Para el acceso remoto se recomienda dar los privilegios mínimos imprescindibles, normalmente menos que en local. También se recomienda cifrar el canal, usar un segundo factor y registrar las conexiones.
15. **[2022]** Los protocolos AAA se descomponen en tres procesos entrelazados. Señale la respuesta correcta:
   - **Respuesta correcta:** Autenticación, Autorización, Contabilización.
   - **Clave:** AAA son la autenticación (quién eres), la autorización (qué puedes hacer) y la contabilización o registro (Accounting, qué has hecho). Ejemplos son RADIUS y TACACS+.
16. **[2022]** ¿Cuál de las siguientes Guias de Seguridad CCN-STIC trata sobre la "Seguridad en Redes Privadas Virtuales"?
   - **Respuesta correcta:** 836
   - **Clave:** Según la plantilla oficial, la guía CCN-STIC 836 trata la seguridad en las redes privadas virtuales (VPN).
17. **[2022]** De los siguientes protocolos de seguridad, indique cuál es el más empleado por las VPN de nivel de transporte:
   - **Respuesta correcta:** TLS
   - **Clave:** Las VPN de nivel de transporte (SSL/TLS VPN, como OpenVPN o las de acceso web) usan TLS. IPsec es de nivel de red y MACsec, de enlace.
18. **[2022]** Indique la respuesta correcta respecto a correspondencia entre los grupos de trabajo de la familia IEEE 802 y su nomenclatura:
   - **Respuesta correcta:** 802.11 – Wireless LAN
   - **Clave:** 802.11 son las redes de área local inalámbricas. 802.1 son los protocolos de capa superior y de puenteo, 802.3 Ethernet y 802.19 la coexistencia inalámbrica.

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
   - **Clave:** Con port security «sticky», las MAC aprendidas dinámicamente pasan a la configuración en ejecución y pueden guardarse en la de inicio para que persistan tras un reinicio. La opción c) describe BPDU Guard y la d), PortFast.
2. **[2025]** ¿Cuál es una función de los terminadores en una topología física de bus?
   - **Respuesta correcta:** Absorber la energía de la señal al final de la transmisión y evitar interferencias causadas por la reflexión de la señal.
   - **Clave:** En una topología de bus, los terminadores de cada extremo absorben la señal para que no rebote y provoque interferencias.
3. **[2025]** El estándar IEEE 802.1Q es un estándar internacional para el etiquetado de VLANs (Virtual LANs) en redes Ethernet. ¿Qué campo de la cabecera 802.1Q (VLAN) permite definir 8 niveles de prioridad de tráfico (Class of Service)?
   - **Respuesta correcta:** PCP (Priority Code Point).
   - **Clave:** La etiqueta 802.1Q tiene TPID (0x8100), PCP (3 bits de prioridad, 8 niveles, usado por 802.1p), DEI (antes CFI) y VID (12 bits de identificador de VLAN).
4. **[2025]** ¿Qué especifica el estándar IEEE 802.3 dentro de la familia de normas IEEE 802?
   - **Respuesta correcta:** Los métodos de acceso y transmisión para redes Ethernet.
   - **Clave:** IEEE 802.3 es Ethernet (CSMA/CD y medios físicos). 802.11 es Wi-Fi y 802.15, las redes de área personal (Bluetooth, Zigbee).
5. **[2025]** En redes Ethernet, ¿qué velocidad agregada se asocia habitualmente al formato QSFP+?
   - **Respuesta correcta:** Admite velocidades de datos de hasta 40 Gbps.
   - **Clave:** QSFP+ agrega 4 canales de 10 Gbit/s y alcanza 40 Gbit/s; QSFP28 llega a 100 Gbit/s.
6. **[2024]** ¿Cuánta carga útil puede almacenar un jumboframe?
   - **Respuesta correcta:** 9.000 bytes.
   - **Clave:** Una trama jumbo admite hasta 9000 bytes de carga útil, frente a los 1500 de la MTU estándar de Ethernet.
7. **[2024]** ¿Qué topología de red consiste en conectar todos los nodos directamente a un nodo central?
   - **Respuesta correcta:** Estrella.
   - **Clave:** En la topología en estrella todos los nodos se conectan directamente a un nodo central (switch o hub).
8. **[2024]** Indique la respuesta INCORRECTA respecto a PoE (Power over Ethernet):
   - **Respuesta correcta:** El último estándar de PoE activo es el IEEE 802.3at.
   - **Clave:** El estándar PoE activo más reciente es IEEE 802.3bt (PoE++, hasta 60 o 90 W), posterior a 802.3af (15,4 W) y 802.3at (30 W).
9. **[2024]** El protocolo de IEEE para Rapid Spanning Tree Protocol es:
   - **Respuesta correcta:** 802.1w.
   - **Clave:** IEEE 802.1w es Rapid Spanning Tree (RSTP). 802.1D es STP, 802.1Q el etiquetado de VLAN y 802.1aq, Shortest Path Bridging.
10. **[2023]** ¿Qué significa CSMA/CD?
   - **Respuesta correcta:** Acceso múltiple con detección de portadora y detección de colisiones.
   - **Clave:** CSMA/CD significa acceso múltiple con detección de portadora y detección de colisiones. Es el método de acceso del Ethernet clásico semidúplex.
11. **[2023]** ¿A qué se corresponden las siglas de Red SOHO?
   - **Respuesta correcta:** Small Office, Home Office.
   - **Clave:** SOHO significa Small Office, Home Office: redes de oficinas pequeñas o domésticas.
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
   - **Clave:** El estándar PoE activo más reciente es IEEE 802.3bt (PoE++, hasta 60 o 90 W), posterior a 802.3af (15,4 W) y 802.3at (30 W).
