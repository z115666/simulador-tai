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
- Paquetes: Debian/Ubuntu: apt update (descarga la información de paquetes de todas las fuentes configuradas), apt upgrade, apt install, dpkg -i. RHEL/Fedora/Rocky: dnf (antes yum) install | update | remove, rpm -qa. Repositorios en /etc/apt/sources.list y /etc/apt/sources.list.d/ (Ubuntu 24.04 y posteriores usan ficheros .sources) y en /etc/yum.repos.d/.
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
| PowerShell | Cmdlets verbo-sustantivo: Get-Service / Where-Object Status -eq Running, Restart-Service, Get-Process, Get-WinEvent (Get-EventLog solo existe en Windows PowerShell 5.1, no en PowerShell 7), Get-NetIPAddress, Test-NetConnection host -Port 443, New-LocalUser, Get-ChildItem, Copy-Item, Invoke-Command (remoto), Get-Help. Comunicación remota con WinRM (Enter-PSSession) |
| Cortafuegos | wf.msc; netsh advfirewall show currentprofile / set currentprofile state on; New-NetFirewallRule -DisplayName "Puerto8443" -Direction Inbound -Protocol TCP -LocalPort 8443 -Action Allow |
| Registro | regedit; ramas HKEY_LOCAL_MACHINE y HKEY_CURRENT_USER; reg query / reg add |

### 5. Active Directory y directivas de grupo
- Active Directory Domain Services (AD DS): servicio de directorio de Windows Server que almacena información de usuarios, grupos, equipos y otros objetos y proporciona autenticación (Kerberos y NTLM) y autorización centralizadas. Se accede mediante LDAP y depende de DNS.
- Estructura lógica: bosque (límite de seguridad; uno o varios árboles con esquema y catálogo global comunes) > árbol > dominio (límite de administración y de replicación) > unidades organizativas (UO: contenedores para delegar administración y aplicar GPO). Estructura física: controladores de dominio y sitios (replicación entre sitios).
- Controladores de dominio (DC): contienen una copia del directorio y replican en modo multimaestro. Cinco roles FSMO: maestro de esquema y de nomenclatura de dominios (uno por bosque) y emulador de PDC, maestro RID y maestro de infraestructura (uno por dominio). netdom query fsmo muestra qué controlador tiene cada rol. Catálogo global: índice parcial de todos los objetos del bosque. DC de solo lectura (RODC) para sedes poco seguras.
- Instalación con PowerShell: Install-WindowsFeature AD-Domain-Services; Install-ADDSForest (nuevo bosque) o Install-ADDSDomainController (DC adicional en un dominio existente). Diagnóstico de replicación: repadmin /replsummary, repadmin /showrepl y dcdiag.
- Grupos: de seguridad o de distribución; ámbitos local de dominio, global y universal. Estrategia AGDLP: cuentas en grupos globales, estos en grupos locales de dominio, que reciben los permisos. Add-ADGroupMember -Identity Profesores -Members usuario; New-ADUser; Get-ADUser. Cuentas inactivas: Search-ADAccount -AccountInactive -TimeSpan 90.00:00:00 -UsersOnly.
- Directivas de grupo (GPO): configuraciones de equipo y de usuario vinculadas a sitios, dominios o UO. Orden de aplicación LSDOU: Local, Sitio, Dominio y UO (la última aplicada prevalece, salvo «forzada» o bloqueo de herencia). Filtrado por grupos de seguridad y WMI. gpupdate /force aplica; gpresult /r o rsop.msc muestran el conjunto resultante de directivas (RSoP).
- Directiva de contraseñas: la del dominio se define en la Default Domain Policy; para aplicar directivas distintas a usuarios o grupos concretos se usan los objetos de configuración de contraseña (PSO, Password Settings Objects: directivas de contraseña específicas o fine-grained).
- Microsoft Entra ID (antes Azure AD): servicio de identidad en la nube; se sincroniza con AD local mediante Entra Connect (identidad híbrida).

### 6. Servicios de Internet Information Services (IIS) y otros servicios
- IIS: servidor web de Windows. Administración con inetmgr y con appcmd: appcmd add backup «nombre» crea una copia de la configuración y appcmd list backup lista las copias; appcmd restore backup restaura. iisreset, sin parámetros, detiene y vuelve a arrancar todos los servicios de IIS (equivale a iisreset /restart); iisreset /stop, /start y /status hacen solo esa parte. Afecta a todos los sitios del servidor: para una aplicación basta con reciclar su grupo de aplicaciones (appcmd recycle apppool). Microsoft aconseja, en las versiones modernas, net stop WAS y net start W3SVC.
- Servicios de aplicaciones Java (Tomcat) en Linux: systemctl restart tomcat; en Windows como servicio: net stop/start o Restart-Service.
- Servidores web en Linux: Apache httpd (apachectl configtest; directorio /etc/httpd en RHEL y /etc/apache2 en Debian) y Nginx (nginx -t comprueba la sintaxis; ficheros en /etc/nginx/).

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
- Despliegue y reinstalación rápida de puestos: imágenes y despliegue automatizado (Windows Autopilot, Configuration Manager, Clonezilla, arranque PXE; MDT está retirado desde enero de 2026 y WDS, limitado con Windows 11), perfiles móviles y redirección de carpetas para no perder datos.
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
- umask QUITA permisos a los de partida (666 en ficheros y 777 en directorios): con umask 022 los ficheros nacen 644 y los directorios 755. No es una resta aritmética, sino bit a bit: con umask 033 un fichero nace 644, no 633, porque la x ya no estaba.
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
| Windows 11 | La última versión anual es la 26H2 (29-9-2026). Las ediciones Home y Pro tienen 24 meses de soporte por versión, y Enterprise y Education, 36. Requiere TPM 2.0 y un equipo UEFI compatible con arranque seguro |
| Windows 10 | Sin soporte desde el 14-10-2025; solo actualizaciones de seguridad extendidas (ESU) de pago o en programas concretos; en equipos particulares, hasta el 12-10-2027 (prórroga de junio de 2026) |
| Windows Server 2025 | Versión de servicio a largo plazo (LTSC) vigente, publicada en noviembre de 2024; Windows Server 2016 sale de soporte extendido en enero de 2027 |
| Red Hat Enterprise Linux | RHEL 10 (2025) y RHEL 9; ciclo de 10 años por versión principal. Derivados compatibles: Rocky Linux, AlmaLinux y Oracle Linux |
| Ubuntu | 26.04 LTS «Resolute Raccoon» (23-4-2026), con 5 años de soporte estándar (hasta 2031) ampliables con Ubuntu Pro (ESM) |
| Debian | Debian 13 «trixie» (2025) como versión estable |

- Un sistema sin soporte deja de recibir parches de seguridad: el ENS obliga a mantener los sistemas actualizados o, si no es posible, a aplicar medidas compensatorias y planificar su sustitución.

### 12. Órdenes de Linux que ya han caído en examen
| Lo que te piden | Orden |
| --- | --- |
| Seguir un registro en tiempo real | tail -f fichero |
| Ver el contenido de un .tar sin extraerlo | tar tvf fichero.tar |
| Copia comprimida de un directorio | tar -czf copia.tar.gz /srv/app/config/ |
| Puertos TCP en escucha (local) | ss -ltn |
| Puertos abiertos de un servidor, vistos desde la red | nmap servidor |
| Versión de la distribución | lsb_release -a en Debian; cat /etc/redhat-release en RHEL; cat /etc/os-release en ambas |
| Versión del núcleo | uname -r |
| PID de systemd | pidof systemd |
| Nombre del equipo y nombre completo | hostname; hostname -f |
| Dirección IP sin ifconfig | ip address (ifconfig está en el paquete net-tools) |
| Buscar un paquete y ver su versión en Debian | apt-cache search salt; apt-cache show nginx / grep Version |
| Propietario, grupo y ACL de un fichero | getfacl fichero |
| Añadir un usuario a un grupo sin sacarlo de los demás | usermod -a -G docker udocker |
| Crear un usuario con directorio y grupo principal | useradd -d /traslado/respaldo -g migracion usuario |
| Ver y añadir rutas | ip route list; ip route add 10.254.252.0/24 via 10.253.1.254 |
| Analizar un bloqueo de SELinux | sealert (con los registros de auditd) |

- Sin la -a, usermod -G SUSTITUYE los grupos secundarios del usuario: es un error clásico.
- La opción -p de useradd espera la contraseña ya CIFRADA. El examen de 2018 dio por buena la orden con la contraseña en claro; en la práctica, usa passwd.
- hostname sin opciones da el nombre corto; con -f, el FQDN.
- Auditoría en RHEL: auditd registra accesos y cambios según reglas. Contra la suplantación de IP: net.ipv4.conf.all.rp_filter=1 en sysctl, que activa el filtrado de ruta inversa.

### 13. cron, systemd y SELinux con ejemplos
- Campos de crontab: minuto (0-59), hora (0-23), día del mes (1-31), mes (1-12) y día de la semana (0-7; el 0 y el 7 son domingo).
- 0 5 8 11 * → a las 05:00 del día 8 de NOVIEMBRE (preguntado). */15 * * * * → cada 15 minutos. 30 22 * * 1-5 → a las 22:30 de lunes a viernes. 0 3 1 * * → a las 03:00 del día 1 de cada mes.
- Si se rellenan a la vez día del mes y día de la semana, cron ejecuta la tarea cuando se cumple CUALQUIERA de los dos.
- Órdenes: crontab -e edita, -l lista y -r borra toda la tabla. Tareas del sistema en /etc/crontab y /etc/cron.d, que añaden un campo con el usuario.
- Unidades de systemd: .service (servicios), .socket, .timer (tareas), .mount y .target. Las propias se guardan en /etc/systemd/system; tras cambiarlas, systemctl daemon-reload.
- systemctl mask impide arrancar un servicio incluso a mano; unmask lo revierte. systemctl --failed lista las unidades con error. systemd-analyze blame muestra qué retrasa el arranque.
- SELinux: modos enforcing (bloquea), permissive (solo registra) y disabled. getenforce lo muestra; setenforce 0 pasa a permissive hasta el reinicio. ls -Z enseña los contextos; restorecon -Rv /var/www/html los restaura; semanage fcontext -a define la regla permanente, pero no toca los ficheros: después hay que pasar restorecon; setsebool cambia un booleano hasta el reinicio y, con -P, de forma permanente.
- Caso típico: nginx da «permission denied», pero los permisos rwx son correctos → SELinux en enforcing → sealert o ausearch para ver la causa → restorecon. Desactivar SELinux NO es la solución.
- Otro caso típico: nginx hace de proxy inverso, da un error 502 y el registro dice «permission denied» al conectar con la aplicación. No es un problema de ficheros: SELinux impide por defecto que el servidor web abra conexiones de red. Se permite con setsebool -P httpd_can_network_connect on.

### 14. Órdenes de Windows que ya han caído en examen
| Lo que te piden | Orden |
| --- | --- |
| Cambiar la contraseña de un usuario local | net user pepe * |
| Datos de un usuario local | net user Infocentro |
| Miembros del grupo de administradores | net localgroup administradores |
| Directivas de cuentas y contraseñas locales | net accounts |
| Servicios en ejecución | net start; en PowerShell, Get-Service / Where-Object {$_.Status -eq "Running"} |
| Procesos | tasklist; en PowerShell, Get-Process |
| Conjunto resultante de directivas (RSoP) | gpresult |
| Crear un alias en PowerShell | Set-Alias |
| Copiar todo un directorio | Copy-Item -Path "C:\DirectorioA\*" -Destination "C:\DirectorioB" -Recurse |
| Cambiar la extensión de varios ficheros | ren *.gz *.rar |
| Instalar el rol de AD DS | Install-WindowsFeature -Name AD-Domain-Services -IncludeManagementTools |
| Crear un sitio de Active Directory | New-ADReplicationSite PLANI |
| Vaciar la caché DNS del cliente | ipconfig /flushdns |
| Reiniciar IIS | iisreset |

- Install-WindowsFeature no instala las consolas de administración si no añades -IncludeManagementTools. Instalar el rol NO convierte el servidor en controlador de dominio: después hay que promoverlo con Install-ADDSDomainController o Install-ADDSForest.
- PowerShell 7 (antes PowerShell Core) es de código abierto y funciona en Windows, Linux y macOS. Windows PowerShell 5.1 viene con Windows.
- WSUS distribuye las actualizaciones de Microsoft dentro de la organización. Está en desuso (deprecated) desde septiembre de 2024: funciona y tiene soporte en Windows Server 2025 y anteriores, pero sin novedades. Windows Server 2028, anunciado en noviembre de 2026 y aún en versión preliminar, ya no lo incluye, ni tampoco WMIC, VBScript, WINS ni DirectAccess (lo sustituye Always On VPN). Microsoft recomienda Intune y Windows Autopatch para puestos y Azure Update Manager para servidores.
- net accounts también fija la directiva: /minpwlen:12 (longitud mínima), /maxpwage:90 (caducidad en días) y /lockoutthreshold:5 (bloqueo tras 5 fallos). net localgroup sin parámetros lista los grupos locales; con el nombre de uno, sus miembros.

### 15. Gestión de configuración, tickets y servicios web
- Salt: el nodo de control es el MASTER y los gestionados, MINIONS. salt '*' disk.usage muestra el uso de disco de todos; salt-cp '*' fichero.txt /tmp copia un fichero; salt '*' test.ping comprueba que responden.
- Ansible no necesita agente: usa SSH (o WinRM en Windows), inventario y playbooks YAML. IDEMPOTENCIA: ejecutar varias veces da el mismo resultado que hacerlo una.
- Puppet usa agente y manifiestos declarativos; Chef, agente y recetas en Ruby; Terraform crea infraestructura y guarda su estado.
- Herramientas de gestión de servicios (ITSM): Remedy/Helix, ServiceNow, Jira Service Management, GLPI y osTicket. Las dos últimas son de código abierto (osTicket, preguntado).
- ITIL: incidencia (interrupción de un servicio; se busca restaurarlo), problema (causa de una o varias incidencias), error conocido (causa identificada con solución provisional), cambio y petición de servicio. CMDB: base de datos de elementos de configuración.
- Prioridad = impacto × urgencia. SLA: acuerdo con el cliente; OLA: acuerdo interno; UC: contrato con un proveedor.
- Apache: SSLSessionCacheTimeout fija los segundos que se conserva una sesión TLS en la caché (preguntado); Timeout y KeepAliveTimeout regulan las conexiones. apachectl configtest valida la configuración antes de recargar.
- Tomcat: servidor de servlets y JSP. Configuración en server.xml y web.xml; aplicaciones en webapps; puerto 8080 por defecto.
- Varios dominios en un mismo Apache: un bloque <VirtualHost *:80> por sitio, con ServerName, ServerAlias y DocumentRoot (preguntado; «VirtualDomain» no existe). Si la petición no coincide con ningún nombre, responde el PRIMERO definido. apachectl -S los lista. En Nginx el equivalente es el bloque server con server_name; en IIS, el sitio con su enlace (binding) y nombre de host.

### 16. Resolución de averías paso a paso
| Síntoma | Comprobaciones, por orden |
| --- | --- |
| Un servicio no arranca | systemctl status → journalctl -u → validar la configuración → puerto ocupado (ss -ltnp) → permisos y SELinux |
| Disco lleno | df -h → du -sh /* → registros sin rotar → inodos agotados (df -i) → ficheros borrados pero abiertos (lsof +L1) → ampliar con LVM |
| Equipo lento | uptime (carga media) → top (CPU) → free -h (memoria) → vmstat e iostat (E/S) |
| No hay conexión | ip addr → ip route → ping a la puerta de enlace → ping a una IP externa → resolución DNS → puerto (nc -v) → cortafuegos |
| Windows no inicia sesión en el dominio | DNS del cliente → hora sincronizada (Kerberos admite 5 minutos de diferencia) → conectividad con el DC → relación de confianza (Test-ComputerSecureChannel) |
| Una GPO no se aplica | gpresult /r → vínculo y herencia → filtrado de seguridad → gpupdate /force → replicación entre DC |

- La carga media (load average) se compara con el número de núcleos: 4,00 en un equipo de 4 núcleos significa ocupación completa.
- Metodología: identificar el síntoma, qué ha cambiado, formular una hipótesis, probar UN cambio cada vez, verificar y documentar.

### 17. Ejercicios resueltos de permisos, texto y programación
| Se pide | Solución | Resultado |
| --- | --- | --- |
| umask 027: ¿con qué permisos nacen un fichero y un directorio? | 666 y 777 sin los bits de 027 | 640 (rw-r-----) y 750 (rwxr-x---) |
| umask para que solo el propietario tenga acceso | 077 | 600 y 700 |
| Directorio compartido en el que los ficheros hereden el grupo | chmod 2775 /srv/proyecto | drwxrwsr-x |
| Directorio público en el que nadie borre lo ajeno | chmod 1777 /srv/publico | drwxrwxrwt |
| Programa que se ejecuta con los permisos de su dueño | chmod 4755 programa | -rwsr-xr-x |
| Quitar la escritura al grupo y a otros, sin tocar lo demás | chmod go-w fichero | De 666 pasa a 644 |
| Sumar la segunda columna de un fichero | awk '{s+=$2} END{print s}' n | El total |
| La IP que más se repite en un registro | awk '{print $1}' access.log / sort / uniq -c / sort -rn / head -1 | Número de veces e IP |
| Ejecutar una copia los domingos a las 23:30 | 30 23 * * 0 /usr/local/bin/copia.sh | Línea de crontab |
| Borrar los registros de más de 30 días | find /var/log/app -name "*.log" -mtime +30 -delete | Conviene probar antes sin -delete |

- uniq solo agrupa líneas CONTIGUAS: por eso siempre va detrás de sort.
- Un enlace duro sigue dando acceso al contenido aunque se borre el nombre original; uno simbólico queda roto. Se distinguen con ls -li: los duros comparten número de inodo.
- Un disco sigue lleno después de borrar un registro enorme: el proceso lo mantiene abierto. Se localiza con lsof +L1 y se libera al reiniciar o recargar el servicio.
- usermod -G gb ana deja a ana SOLO en gb como grupo secundario; usermod -aG gb ana lo añade a los que ya tenía. El cambio se aplica en la siguiente sesión.
- Orden de las redirecciones: orden > salida.txt 2>&1 guarda la salida y los errores; orden 2>&1 > salida.txt deja los errores en pantalla, porque se redirigen antes de cambiar la salida.
- cron ejecuta con un entorno mínimo: usa rutas absolutas y guarda la salida, por ejemplo >> /var/log/copia.log 2>&1.
- Condición en Bash: if systemctl is-active --quiet nginx; then echo activo; else systemctl start nginx; fi. El if evalúa el código de salida: 0 es verdadero.

### 18. Más órdenes de Linux para el supuesto
Órdenes de administración diaria que no están en las tablas anteriores. Las del almacenamiento están en el tema IV.2; las de hora, DHCP, DNS y dominio, en el IV.4.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Ver y fijar la caducidad de una contraseña | chage -l ana; chage -M 90 ana | -M es el máximo de días; -W, los días de aviso; chage -d 0 ana obliga a cambiarla en el próximo inicio de sesión |
| Bloquear y desbloquear una cuenta | passwd -l ana (o usermod -L ana); passwd -u ana | Solo bloquea la contraseña: con una clave SSH aún se podría entrar. Para impedirlo, caducar la cuenta: usermod -e 1 ana |
| Dar permisos de administración con seguridad | visudo; visudo -c | Comprueba la sintaxis de /etc/sudoers antes de guardar. Un error en ese fichero deja sin sudo a todos |
| Programar algo UNA sola vez | at 23:00; atq; atrm 3 | cron es para lo repetitivo; atq lista la cola y atrm borra un trabajo |
| Aplicar un cambio en un fichero de unidad | systemctl daemon-reload y después systemctl restart servicio | Sin daemon-reload, systemd sigue usando la definición antigua |
| Impedir que un servicio arranque de ningún modo | systemctl mask servicio | disable solo quita el arranque automático; con mask no se puede iniciar ni a mano |
| Poner una IP fija en RHEL | nmcli con mod eth0 ipv4.method manual ipv4.addresses 10.20.30.15/24 ipv4.gateway 10.20.30.1 ipv4.dns 10.20.30.5; nmcli con up eth0 | El cambio se guarda, pero no actúa hasta con up. nmtui es la versión con menús |
| Poner una IP fija en Ubuntu Server | Editar /etc/netplan/*.yaml; netplan try; netplan apply | try deshace el cambio solo si no lo confirmas: útil cuando trabajas en remoto |
| Comprobar Apache y Nginx antes de recargar | apachectl configtest; nginx -t | Después, systemctl reload: aplica la configuración sin cortar las conexiones |
| Ver por qué SELinux bloquea algo | ausearch -m AVC -ts recent; ausearch -m AVC / audit2allow -w | -w explica el motivo. Crear reglas a ciegas con audit2allow -M no es buena práctica: antes, restorecon o setsebool |
| Bloquear IP que fallan muchas contraseñas | fail2ban-client status sshd | Lee los registros y añade reglas al cortafuegos durante un tiempo |
| Ver qué llamadas hace un proceso colgado | strace -p PID; lsof -p PID | strace muestra las llamadas al sistema; lsof, los ficheros y conexiones abiertos |

### 19. Más órdenes de Windows Server para el supuesto
Lo que se usa a diario en un dominio y no aparece en la tabla de órdenes ya preguntadas.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Desbloquear una cuenta | Unlock-ADAccount ana; Search-ADAccount -LockedOut | Desbloquear no cambia la contraseña: para eso, Set-ADAccountPassword |
| Quién está en un grupo, también a través de otros grupos | Get-ADGroupMember "Administradores de dominio" -Recursive | Sin -Recursive solo salen los miembros directos |
| Crear una cuenta de servicio sin contraseña que gestionar | New-ADServiceAccount (gMSA) y, en cada servidor, Install-ADServiceAccount y Test-ADServiceAccount | El dominio genera y cambia la contraseña, cada 30 días por defecto. Antes hay que crear una vez la clave raíz: Add-KdsRootKey |
| Recuperar un usuario borrado | Get-ADObject -Filter … -IncludeDeletedObjects / Restore-ADObject | Exige la papelera de reciclaje de AD, que no viene activada y, una vez activada, no se puede desactivar |
| Comprobar la confianza de un equipo con el dominio | Test-ComputerSecureChannel; con -Repair, la repara | Soluciona «error en la relación de confianza» sin sacar el equipo del dominio. Solo existe en Windows PowerShell 5.1, no en PowerShell 7 |
| Ver y borrar los tiques de Kerberos | klist; klist purge | Tras añadir a alguien a un grupo, sus permisos nuevos llegan con un tique nuevo: cerrar sesión o purgar |
| Ver y dar permisos NTFS | icacls D:\Datos; icacls D:\Datos /grant "Profesores:(OI)(CI)M" | (OI) y (CI) heredan a ficheros y carpetas; F control total, M modificar, RX leer y ejecutar, R leer, W escribir |
| Tomar posesión de una carpeta | takeown /f D:\Datos /r | Después hay que darse permisos con icacls |
| Copiar un árbol de carpetas con sus permisos | robocopy D:\Datos \\srv2\Datos /MIR /SEC /R:3 /W:5 | /MIR deja el destino idéntico y BORRA lo que sobra en él; /E copia subcarpetas sin borrar; /SEC copia los permisos |
| Compartir una carpeta | New-SmbShare -Name Datos -Path D:\Datos -ChangeAccess Profesores | Entre el permiso del recurso compartido y el NTFS se aplica el MÁS restrictivo |
| Copia de seguridad integrada en Windows Server | wbadmin start backup -backupTarget:E: -include:C: -allCritical; wbadmin get versions | Requiere la característica Copias de seguridad de Windows Server. El estado del sistema de un DC incluye Active Directory |
| Reparar ficheros del sistema | DISM /Online /Cleanup-Image /RestoreHealth y después sfc /scannow | DISM repara el almacén de componentes, del que sfc toma las copias buenas |
| Crear una tarea programada | schtasks /create /tn Copia /tr C:\copia.cmd /sc daily /st 22:00 | /tn nombre, /tr qué ejecuta, /sc frecuencia, /st hora |
| Buscar inicios de sesión fallidos | Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} | 4624 correcto, 4625 fallido, 4740 cuenta bloqueada. wevtutil es la herramienta de cmd |
| Estado del cifrado y del arranque | manage-bde -status; bcdedit | manage-bde gestiona BitLocker; bcdedit, los datos de arranque |
| Preparar un disco desde la consola | diskpart: list disk, select disk 1, create partition primary, format fs=ntfs quick, assign letter=E | clean borra TODA la tabla de particiones del disco seleccionado |

### 20. Cómo lo pregunta el tribunal
- De las 64 preguntas oficiales de 2018 a 2025, 47 son de supuestos y 17 de la primera parte: órdenes de Linux (chmod, mkdir -p, kill, hostname -f, apt update, tar, fsck), de Windows (sfc, DISM, chkdsk, ipconfig, net localgroup, robocopy), Active Directory (FSMO, GPO, PSO) y tipos de mantenimiento.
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
- usermod -G sin -a elimina al usuario de sus otros grupos secundarios.
- crontab: el orden es minuto, hora, día del mes, mes y día de la semana.
- setenforce 0 no es permanente: el cambio definitivo está en /etc/selinux/config.
- Instalar AD-Domain-Services no promueve el servidor a controlador de dominio.
- nmap mira puertos desde la red; ss, los del propio equipo.
- Kerberos falla si la hora difiere más de 5 minutos entre cliente y controlador.
- umask no resta aritméticamente: con 033, un fichero nace 644.
- uniq solo elimina repetidos contiguos: antes hay que ordenar con sort.
- «> fichero 2>&1» guarda también los errores; al revés, no.
- WSUS sigue teniendo soporte en Windows Server 2025, aunque Microsoft ya no lo desarrolla.
- robocopy /MIR borra en el destino lo que no existe en el origen. Para solo añadir, /E.
- Permiso del recurso compartido y permiso NTFS: gana el más restrictivo. Entre varios permisos NTFS se suman, salvo que haya una denegación.
- systemctl disable permite iniciar el servicio a mano; mask, no.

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
- **P:** Significado de 0 5 8 11 * en crontab **R:** A las 05:00 del 8 de noviembre.
- **P:** Listar el contenido de fichero.tar **R:** tar tvf fichero.tar.
- **P:** Cambiar la contraseña de un usuario local en Windows **R:** net user pepe * (la pide sin mostrarla).
- **P:** Herramienta para analizar bloqueos de SELinux **R:** sealert.
- **P:** Nodos de Salt **R:** Master (control) y minions (gestionados).
- **P:** Situación de WSUS **R:** En desuso desde septiembre de 2024; con soporte en Windows Server 2025 y anteriores; eliminado en Windows Server 2028 (preliminar).
- **P:** Ver qué controlador tiene cada rol FSMO **R:** netdom query fsmo.
- **P:** nginx como proxy da 502 por SELinux: solución **R:** setsebool -P httpd_can_network_connect on (-P lo hace permanente).
- **P:** ¿Qué es una gMSA? **R:** Una cuenta de servicio administrada de grupo: el dominio genera y cambia su contraseña (30 días por defecto) y la pueden usar varios servidores.
- **P:** Un usuario tiene Control total en el recurso compartido y Lectura en NTFS. ¿Qué puede hacer por red? **R:** Solo leer: se aplica el más restrictivo de los dos.
- **P:** ¿Orden para que ana cambie su contraseña en el próximo inicio de sesión en Linux? **R:** chage -d 0 ana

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
4. **[2025]** ¿Cuál de los siguientes es un sistema de gestión de servicios (ITSM)?
   - **Respuesta correcta:** Remedy/Helix.
   - **Clave:** BMC Remedy (hoy Helix ITSM) es una herramienta de gestión de servicios de TI (incidencias, problemas y cambios, según ITIL). RabbitMQ es un broker de mensajería, Hibernate un ORM y Snort un IDS.
5. **[2024]** El comando sfc /scannow:
   - **Respuesta correcta:** Examina todos los archivos de sistema protegidos y reemplaza los archivos dañados con una copia en caché.
   - **Clave:** sfc /scannow (System File Checker) examina los archivos protegidos del sistema y sustituye los dañados por una copia en caché.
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

Tema fundamental del Bloque IV y pieza central de prácticamente todos los supuestos prácticos de Sistemas (45 preguntas oficiales entre 2018 y 2025). Cubre la administración diaria de los principales SGBD (Oracle, SQL Server, PostgreSQL y MySQL/MariaDB), las arquitecturas de almacenamiento (DAS, NAS, SAN), todos los niveles RAID (0, 1, 2, 3, 4, 5, 6 y 10), la virtualización del almacenamiento (LVM2, Thin Provisioning, deduplicación, SDS y VTL), las políticas de copias de seguridad y recuperación ante desastres (completa, incremental, diferencial, snapshots, regla 3-2-1-1-0, RPO/RTO y ENS) y la virtualización de servidores (hipervisores tipo 1 y 2) y de puestos de trabajo (VDI persistente y no persistente).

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
| Oracle Database | 1521 | Tablespace = unidad lógica de almacenamiento (agrupa datafiles físicos). Memoria: SGA (compartida) y PGA (por proceso). Copias con RMAN (RMAN> list script names; lista scripts globales y locales). La versión se consulta con SELECT * FROM V$VERSION. Exportación lógica: Data Pump (expdp/impdp) |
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
- Ampliación de un LV (preguntada en supuesto 2025 Modelo A): si vg_datos tiene 200 GiB libres y lv_contenido ocupa 500 GiB, para llegar a 600 GiB el procedimiento correcto es 1) extender el volumen lógico (lvextend -L 600G /dev/vg_datos/lv_contenido, equivalente a -L +100G; en cambio, -l +100%FREE usaría los 200 GiB y lo dejaría en 700) y 2) ampliar a continuación el sistema de ficheros (xfs_growfs /punto_montaje en XFS o resize2fs /dev/... en ext4). El modificador -r de lvextend ejecuta ambos pasos seguidos.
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
- Funciones clave en clústeres empresariales: Migración en vivo (vMotion / Live Migration: mueve una VM encendida entre hosts sin corte; lo clásico es usar almacenamiento compartido, aunque vMotion e Hyper-V también pueden mover a la vez los discos), Alta Disponibilidad (HA: reinicia automáticamente las VMs en otro host si cae un servidor físico) y Balanceo dinámico (DRS).

### 9. Virtualización de puestos de trabajo (VDI y DaaS)
VDI (Virtual Desktop Infrastructure) aloja sistemas operativos de escritorio completos dentro de máquinas virtuales en servidores centralizados del CPD y entrega la pantalla al usuario por red mediante protocolos remotos (RDP, Citrix HDX/ICA, Blast Extreme de Omnissa Horizon, antes VMware Horizon, SPICE). Cuando se contrata gestionado en la nube se denomina DaaS (Desktop as a Service, ej. Windows 365 / Azure Virtual Desktop).

| Modalidad VDI | Cómo funciona | Cuándo usarla |
| --- | --- | --- |
| VDI Persistente | Cada usuario tiene asignada su propia VM dedicada; conserva personalizaciones, apps y datos entre sesiones | Puestos técnicos o usuarios que requieren software específico y entorno propio (mayor coste de almacenamiento/mantenimiento) |
| VDI No Persistente | Todos los usuarios se conectan a un pool creado desde una única imagen maestra (golden image); al cerrar sesión la VM vuelve al estado limpio original | Aulas, atención al público, call centers o puestos estandarizados (fácil parcheo y máxima higiene; los perfiles/datos se guardan fuera en red) |

- Ventajas de VDI: administración centralizada de parches, los datos sensibles nunca salen del CPD (ideal para ENS y teletrabajo), acceso desde clientes ligeros (thin clients) o equipos heterogéneos.
- Inconvenientes: dependencia total de la red (latencia/caídas), inversión inicial en almacenamiento rápido (tormentas de arranque o «boot storms») y licenciamiento.

### 10. Novedades 2025–2026 y relación con el ENS (RD 311/2022)
El panorama de virtualización y copias de seguridad ha vivido cambios relevantes entre 2024 y 2026 que conviene conocer en entrevistas y supuestos prácticos:

- Ecosistema de hipervisores (2024–2026): tras la adquisición de VMware por Broadcom y el cambio a licenciamiento por suscripción, numerosas administraciones públicas han evaluado o migrado cargas a KVM/Proxmox VE, OpenShift Virtualization (KubeVirt) o Hyper-V.
- ENS (RD 311/2022, medida mp.info.6, dimensión de disponibilidad): en nivel BAJO, hacer copias y fijar frecuencia, requisitos de almacenamiento y control de acceso; en nivel MEDIO, además, probar regularmente la copia y la restauración (refuerzo R1); en nivel ALTO, además, guardar al menos una copia separada en otro lugar (refuerzo R2). La copia inmutable o desconectada es una buena práctica frente al ransomware, no el texto literal de la medida.
- Almacenamiento moderno: consolidación de NVMe-oF (NVMe over Fabrics sobre TCP o FC) frente al SCSI tradicional en cabinas all-flash.

### 11. Cálculos resueltos de almacenamiento y copias
| Problema | Cálculo | Resultado |
| --- | --- | --- |
| RAID 6 con 5 discos de 6 TB (preguntado) | (5 − 2) · 6 | 18 TB |
| RAID 5 con 5 discos de 4 TB | (5 − 1) · 4 | 16 TB |
| RAID 10 con 8 discos de 4 TB | 8 · 4 / 2 | 16 TB |
| RAID 6 con 8 discos de 4 TB y uno más de reserva | (8 − 2) · 4; la reserva no suma | 24 TB |
| RAID 5 con discos de 4, 4 y 6 TB | Cuenta el menor: (3 − 1) · 4 | 8 TB |
| Completa de 500 GB el domingo e incremental de 25 GB de lunes a sábado | 500 + 6 · 25 | 650 GB por semana |
| La misma con diferencial, si cada día cambian 25 GB distintos | 500 + 25 · (1+2+3+4+5+6) | 1.025 GB por semana |
| Restaurar 4 TB por una red de 1 Gbit/s aprovechada al 80 % | 4 · 10¹² · 8 / (0,8 · 10⁹) s | Unas 11 horas |

- Penalización de escritura: cada escritura lógica cuesta 2 operaciones de disco en RAID 1 y 10, 4 en RAID 5 y 6 en RAID 6. Por eso RAID 10 es la opción habitual para bases de datos con muchas escrituras.
- Ejemplo: 6 discos de 150 operaciones por segundo suman 900. Con un 70 % de lecturas y un 30 % de escrituras, RAID 5 ofrece 900 / (0,7 + 0,3 · 4) ≈ 474, y RAID 10, 900 / (0,7 + 0,3 · 2) ≈ 692.
- Con discos grandes, la reconstrucción de un RAID 5 dura muchas horas y otro fallo durante ese tiempo lo pierde todo: se prefiere RAID 6 o RAID 10.
- RAID 10 con 4 discos: soporta 2 fallos solo si son de espejos DISTINTOS. Garantizado, uno.
- ¿Qué hay que restaurar? Completa el domingo y fallo el jueves por la mañana. Con incrementales nocturnas: completa + lunes + martes + miércoles. Con diferenciales: completa + la del miércoles.
- RPO y RTO: una copia cada noche a las 23:00 y un fallo a las 17:00 suponen perder 18 horas de datos; el peor caso es de 24. Si se exige un RPO de 15 minutos, hacen falta réplica o copia de los registros de transacciones, no más copias completas.
- Regla 3-2-1 bien aplicada: datos en la cabina, copia en disco en el CPD y copia en cinta o en la nube, en otra sede. Dos copias en la misma cabina NO cumplen.
- Deduplicación 10:1 sobre 50 TB lógicos: 5 TB físicos. Los datos ya comprimidos o cifrados apenas se deduplican.

### 12. Órdenes de administración de los SGBD
| Tarea | PostgreSQL | MySQL / MariaDB |
| --- | --- | --- |
| Listar bases de datos | \l | SHOW DATABASES; |
| Cambiar de base de datos | \c expedientes | USE expedientes; |
| Listar tablas | \dt | SHOW TABLES; |
| Usuarios | \du | SELECT user, host FROM mysql.user; |
| Crear usuario | CREATE ROLE lector LOGIN PASSWORD '…'; | CREATE USER 'app'@'10.0.0.%' IDENTIFIED BY '…'; |
| Conceder lectura | GRANT SELECT ON exp TO lector; | GRANT SELECT ON web.* TO 'app'@'10.0.0.%'; |
| Copia lógica | pg_dump -Fc -f exp.dump expedientes | mysqldump --single-transaction web > web.sql |
| Restaurar | pg_restore -d copia exp.dump | mysql web < web.sql |
| Copia física | pg_basebackup -D base -X stream | Detener el servicio y copiar, o usar MySQL Enterprise Backup o Percona XtraBackup |
| Versión | SELECT version(); | SELECT VERSION(); |

- En MySQL la cuenta es usuario MÁS host: 'app'@'10.0.0.%' y 'app'@'localhost' son dos cuentas distintas, con permisos propios.
- --single-transaction da una copia coherente de las tablas InnoDB sin bloquearlas.
- pg_dump copia UNA base de datos; pg_dumpall, todas y también los roles. El formato -Fc se restaura con pg_restore; un volcado SQL de texto, con psql.
- Recuperación a un instante (PITR) en PostgreSQL: 1) archivar los WAL (archive_mode y archive_command); 2) hacer una copia física con pg_basebackup; 3) para recuperar, partir de esa copia, indicar restore_command y recovery_target_time y crear el fichero recovery.signal. Así se vuelve al momento anterior a un DELETE equivocado, algo imposible con un volcado nocturno.
- SQL Server: BACKUP DATABASE … TO DISK, con la opción DIFFERENTIAL para la diferencial, y BACKUP LOG para el registro. El modelo de recuperación FULL permite volver a un instante; el SIMPLE, no.
- Oracle: RMAN> BACKUP DATABASE PLUS ARCHIVELOG; exige el modo ARCHIVELOG para la copia en caliente. RMAN hace copias físicas; Data Pump (expdp e impdp), lógicas.
- Comprobar que un servidor escucha en un puerto: ss -tlnp o lsof -i :5432 (preguntado con lsof).
- Copia rápida de una carpeta de configuración (preguntada): tar -czvf configuraciones.tar.gz /backup/tomcat/. La c crea, la z comprime con gzip, la v muestra los ficheros y la f indica el archivo. Para extraer, x en lugar de c.
- Copias de máquinas virtuales: Veeam Backup & Replication es la respuesta oficial para VMware. LVM no es un programa de virtualización de máquinas (preguntado).
- Versiones con soporte en diciembre de 2026: PostgreSQL 15 a 19 (la 19 es de noviembre de 2026; la 14 terminó ese mismo mes) y MySQL 8.4 y 9.7 LTS (la 8.0 terminó en abril de 2026). SQL Server 2025 y Oracle AI Database 26ai son las últimas de cada fabricante.

### 13. Discos, SAN y recursos compartidos: órdenes de administración
Lo que pide el supuesto cuando el almacenamiento falla o hay que presentar un disco nuevo.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Ver discos, particiones y puntos de montaje | lsblk -f; blkid | Dan el UUID, que es lo recomendable en /etc/fstab: el nombre /dev/sdb puede cambiar al reiniciar |
| Comprobar /etc/fstab antes de reiniciar | findmnt --verify; mount -a | Un error en fstab puede dejar el servidor en modo de emergencia |
| Ver la salud de un disco | smartctl -H /dev/sda; smartctl -a /dev/sda | Lee los datos SMART. Avisa antes del fallo, pero no lo garantiza |
| Estado de un RAID por software | cat /proc/mdstat; mdadm --detail /dev/md0 | [UU] está completo; [U_], degradado |
| Cambiar un disco averiado del RAID | mdadm /dev/md0 --fail /dev/sdb1 --remove /dev/sdb1; mdadm /dev/md0 --add /dev/sdc1 | Al añadirlo empieza la reconstrucción. Un disco de reserva (hot spare) entra solo |
| Conectar un volumen iSCSI | iscsiadm -m discovery -t sendtargets -p 10.20.40.5; iscsiadm -m node --login | El servidor es el INICIADOR; la cabina, el DESTINO (target). Puerto TCP 3260. Los nombres empiezan por iqn. |
| Ver los caminos hacia la cabina | multipath -ll | Un mismo LUN llega por varios caminos y se usa como un único /dev/mapper/mpatha |
| Compartir por NFS | /etc/exports: /srv/datos 10.20.30.0/24(rw,sync,root_squash); exportfs -ra | exportfs -ra aplica los cambios sin reiniciar. root_squash convierte al root del cliente en un usuario sin privilegios (por defecto) |
| Ver y montar un recurso NFS | showmount -e srv; mount -t nfs srv:/srv/datos /mnt | NFSv4 solo necesita el puerto 2049; la versión 3 usa además rpcbind (111) |
| Comprobar Samba y sus recursos | testparm; smbclient -L //srv -U ana; smbpasswd -a ana | testparm valida smb.conf. El usuario de Samba debe existir antes en el sistema |
| Limitar el espacio por usuario | edquota -u ana; repquota -a | Límite blando (se supera durante un plazo de gracia) y duro (nunca). En XFS, xfs_quota |
| Gestionar máquinas virtuales KVM | virsh list --all; virsh shutdown vm1; virsh destroy vm1 | destroy es cortar la corriente, NO borra la máquina; para quitar su definición, undefine |

- Quién ve cada disco en una SAN: el zoning se configura en los SWITCHES Fibre Channel y decide qué puertos o WWN se comunican; el LUN masking se configura en la CABINA y decide qué servidor ve cada LUN. Se usan los dos.
- Tiempos de recuperación: RTO es el tiempo para que el sistema vuelva a funcionar; WRT (Work Recovery Time), el necesario para comprobar datos y servicios; MTD (Maximum Tolerable Downtime), lo máximo que aguanta la organización. RTO + WRT no debe superar el MTD.
- Copias inmutables: WORM (se escribe una vez y se lee muchas) o bloqueo de objetos (Object Lock) en almacenamiento S3. Durante la retención nadie puede borrarlas ni cifrarlas, ni siquiera un administrador si el modo es el estricto (compliance).
- Acceso a PostgreSQL desde otra máquina: listen_addresses en postgresql.conf y una línea en pg_hba.conf (host expedientes app 10.20.30.0/24 scram-sha-256). pg_hba.conf se lee en orden y vale la PRIMERA línea que coincide; se aplica con pg_reload_conf(), mientras que listen_addresses exige reiniciar.
- Comprobar que se llega a la base de datos: Oracle, tnsping servicio (solo prueba el listener, puerto 1521) y lsnrctl status; SQL Server, sqlcmd -S srv -U usuario; PostgreSQL, pg_isready -h srv.
- Alta disponibilidad: Oracle RAC (varios servidores, una misma base de datos) y Data Guard (copia en espera en otro sitio); SQL Server, grupos de disponibilidad Always On y trasvase de registros (log shipping); PostgreSQL, replicación en flujo del WAL; MySQL, replicación por binlog y Group Replication.

### 14. Cómo lo pregunta el tribunal del INAP
Con 45 preguntas oficiales (2018–2025), el tema IV.2 es uno de los pilares fijos tanto de la 1.ª parte como del supuesto de Sistemas:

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
- La capacidad de un RAID se calcula con el disco MÁS PEQUEÑO, y el disco de reserva no suma.
- pg_dump hace una copia lógica; pg_basebackup, física. Para volver a un instante hace falta la física más los WAL.
- En MySQL, la cuenta incluye el host desde el que se conecta el usuario.
- El zoning se hace en el switch de fibra; el LUN masking, en la cabina.
- virsh destroy apaga la máquina a la fuerza: no la borra.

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
- **P:** Penalización de escritura de RAID 10, 5 y 6 **R:** 2, 4 y 6 operaciones por cada escritura.
- **P:** RAID 6 con 5 discos de 6 TB **R:** (5 − 2) · 6 = 18 TB.
- **P:** Volver al instante anterior a un DELETE en PostgreSQL **R:** Copia física + WAL archivados + recovery_target_time (PITR).
- **P:** En iSCSI, ¿quién es el iniciador y quién el destino (target)? **R:** El iniciador es el servidor que pide el disco; el target, la cabina que lo ofrece. Puerto TCP 3260.
- **P:** ¿Qué relación hay entre RTO, WRT y MTD? **R:** RTO + WRT ≤ MTD: recuperar el sistema más comprobar los datos no puede superar lo máximo que aguanta la organización.
- **P:** /proc/mdstat muestra [U_]. ¿Qué significa? **R:** Que el RAID está degradado: falta uno de los dos discos.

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

Tema de peso muy alto en el Bloque IV y en el supuesto práctico de Sistemas (44 preguntas oficiales entre 2018 y 2025). Reúne tres bloques muy prácticos: la arquitectura y seguridad del correo electrónico (MUA/MTA/MDA, SMTP, IMAP, POP3, puertos seguros, Exchange ActiveSync, MX, SPF, DKIM y DMARC), la contenerización y orquestación (LXC, Docker, containerd, Podman, comandos Docker y arquitectura completa de Kubernetes), las arquitecturas de microservicios (coreografía frente a orquestación) y el cloud computing según NIST SP 800-145 (5 características esenciales, IaaS/PaaS/SaaS/FaaS, 4 modelos de despliegue y cumplimiento ENS en la nube).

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
| POP3 (Post Office Protocol v3) | 110 (con la orden STLS pasa a TLS) · 995 (POP3S sobre TLS) | Descarga el correo al cliente local (por defecto borra del servidor); NO sincroniza carpetas entre dispositivos. Comandos: USER, PASS, STAT (n.º mensajes y tamaño), LIST, RETR, DELE, QUIT |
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
| docker stop <id> vs. docker kill <id> | stop envía SIGTERM (parada ordenada) y, si el contenedor no termina en 10 segundos (se cambia con -t), SIGKILL; kill envía SIGKILL (interrupción inmediata forzosa) | En supuesto 2025 A se pide interrumpir inmediatamente → docker kill |
| docker rm <id> / docker rmi <img> | rm elimina un contenedor; rmi elimina una imagen local | docker rm -f fuerza borrado si está corriendo |
| docker build -t nom:tag . | Construye una imagen inmutable por capas a partir de un Dockerfile (FROM, COPY, RUN, EXPOSE, CMD/ENTRYPOINT) | Docker Compose (compose.yaml) orquesta varios contenedores en un solo host |

- Códigos de salida: 0, terminó bien; 137 (128 + 9), lo mató SIGKILL, por docker kill, por agotar la espera de docker stop o por falta de memoria; 143 (128 + 15), terminó con SIGTERM. En contenedores Windows, docker stop espera 30 segundos en vez de 10.
- Docker se niega a borrar lo que está en uso: docker rm da error si el contenedor está en ejecución (páralo antes o usa -f) y docker rmi da error si algún contenedor, aunque esté parado, usa la imagen.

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
- Medida op.nub.1 del ENS: los servicios en la nube de terceros deben ser conformes con el ENS o cumplir una guía CCN-STIC con requisitos de pruebas de penetración, transparencia, cifrado y gestión de claves, y jurisdicción de los datos. En categoría MEDIA se exige además que estén certificados (R1) y en ALTA, configurarlos según la guía CCN-STIC específica (R2).
- Buenas prácticas de contratación: comprobar que la certificación cubre la categoría del sistema, controlar las transferencias de datos fuera del Espacio Económico Europeo (RGPD) y prever una estrategia de salida para evitar la dependencia del proveedor (vendor lock-in).

### 9. Novedades 2025–2026 en correo, contenedores y cloud
Tendencias consolidadas a diciembre de 2026 relevantes para el opositor:

- Correo corporativo: exigencia generalizada de SPF + DKIM + DMARC por los grandes proveedores (Google, Microsoft, Yahoo) y retirada de la autenticación básica en Microsoft 365 a favor de OAuth 2.0: IMAP y POP ya no la admiten, y en SMTP AUTH se desactivará por defecto a finales de enero de 2027 (Microsoft lo ha aplazado varias veces).
- Contenedores y K8s: consolidación de containerd y CRI-O (Docker Engine ya no es el runtime interno directo de Kubernetes desde v1.24, aunque sigue siendo compatible con imágenes OCI) y adopción de Gateway API como sucesor de Ingress. La API Ingress sigue disponible, pero congelada; el controlador Ingress NGINX de la comunidad se retiró en marzo de 2026.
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

- Dockerfile: instrucciones FROM (imagen base), RUN (ejecuta al construir), COPY/ADD, ENV, EXPOSE (documenta el puerto), WORKDIR, USER, ENTRYPOINT y CMD (proceso al arrancar). Solo RUN, COPY y ADD crean capas con contenido; el resto añade metadatos. Las imágenes son inmutables y se identifican por etiqueta y por resumen (digest).
- Buenas prácticas de seguridad (CCN-STIC y CIS Benchmarks): imágenes base mínimas y de origen fiable, escaneo de vulnerabilidades, firma de imágenes, no ejecutar como root (USER), sistema de ficheros de solo lectura, límites de CPU y memoria, no guardar secretos en la imagen, segmentación de red (NetworkPolicy) y control de acceso por roles (RBAC).
- Volúmenes: los datos dentro del contenedor son efímeros; la persistencia se consigue con volúmenes (en Kubernetes, PersistentVolume y PersistentVolumeClaim).
- Registros de imágenes: Docker Hub, registros privados (Harbor) y los de los proveedores de nube.

### 12. Casos resueltos de correo y contenedores
| Síntoma o encargo | Análisis | Solución |
| --- | --- | --- |
| Los correos del dominio llegan a la carpeta de spam de otros | SPF, DKIM o DMARC ausentes o mal configurados; PTR incoherente | Publicar los registros y revisar Authentication-Results en un correo recibido |
| Una aplicación nueva envía desde un proveedor externo y sus correos se rechazan | El proveedor no figura en el SPF | Añadirlo con include: y firmar con DKIM |
| Todos reciben correo, pero nadie de fuera puede escribir al dominio nuevo | Falta el registro MX | Crear el MX hacia el servidor de entrada, que debe tener registro A, no CNAME |
| La cola de Postfix crece sin parar | Destino caído, DNS que no resuelve o cuenta comprometida que envía spam | postqueue -p; revisar el remitente que más se repite; bloquear la cuenta |
| docker run termina al instante | El proceso principal acaba: el contenedor vive lo que vive su PID 1 | docker ps -a y docker logs <id> |
| La web del contenedor no responde desde fuera | El puerto no está publicado; EXPOSE no basta | docker run -d -p 8080:80 imagen |
| Se pierden los datos al actualizar la imagen | Se guardaban en la capa de escritura del contenedor | docker run -v datos:/var/lib/mysql imagen |
| Un Pod queda en Pending | Ningún nodo cumple sus requisitos | kubectl describe pod: recursos, afinidad o volumen sin enlazar |
| Un Pod está en CrashLoopBackOff | El contenedor arranca y falla una y otra vez | kubectl logs <pod> --previous |
| Un Pod está en ImagePullBackOff | Nombre o etiqueta mal escritos, o registro privado sin credenciales | Corregir la imagen o el imagePullSecret |

- Registros de ejemplo. MX: ejemplo.es. MX 10 correo.ejemplo.es. SPF: v=spf1 mx include:proveedor.com -all. DMARC en _dmarc.ejemplo.es: v=DMARC1; p=reject; rua=mailto:dmarc@ejemplo.es.
- En SPF, -all rechaza lo no autorizado, ~all lo marca como sospechoso y ?all es neutro. Solo puede haber UN registro SPF por nombre y admite como máximo 10 consultas DNS.
- DMARC se cumple si pasa SPF o DKIM y, además, el dominio está ALINEADO con el de la cabecera From. Un reenvío suele romper SPF, pero no DKIM.
- Despliegue prudente de DMARC: p=none para observar los informes, después quarantine y por último reject.
- Otras órdenes de Docker ya preguntadas: docker info (estado del sistema Docker), docker search jenkins (busca en Docker Hub) y docker images (lista las imágenes LOCALES). Un examen dio docker images como respuesta para ver las de Docker Hub: en la práctica, lo correcto es docker search.
- El saludo del servidor SMTP de Postfix se configura en /etc/postfix/main.cf y hay que recargar el servicio (preguntado). El parámetro del saludo de bienvenida es smtpd_banner; el nombre que Postfix da al conectarse a otros, smtp_helo_name.
- Escalar y volver atrás en Kubernetes: kubectl scale deployment web --replicas=5; kubectl rollout status deployment web; kubectl rollout undo deployment web.
- requests es lo que el planificador RESERVA para elegir nodo; limits, lo máximo que puede usar. Si supera el límite de memoria, el contenedor se mata (OOMKilled); si supera el de CPU, se frena.
- Tipos de Service: ClusterIP (por defecto, solo interno), NodePort (un puerto en cada nodo, 30000 a 32767), LoadBalancer (balanceador externo) y ExternalName (alias DNS).
- OpenStack es la plataforma libre para montar una nube IaaS propia (preguntada).

### 13. Más órdenes de Docker y Kubernetes para el supuesto
Operación diaria de contenedores: entrar, mirar, limitar, guardar datos y volver atrás.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Ejecutar una orden DENTRO de un contenedor en marcha | docker exec -it web sh | No confundir con docker run, que crea un contenedor nuevo. -it da una consola interactiva |
| Seguir los registros | docker logs -f --tail 50 web | -f los sigue en vivo; --tail muestra solo las últimas líneas |
| Ver la IP, los volúmenes y la configuración | docker inspect web | Devuelve JSON. docker info habla de todo el sistema Docker |
| Copiar un fichero entre el equipo y el contenedor | docker cp web:/etc/nginx/nginx.conf . | Funciona en los dos sentidos y también con el contenedor parado |
| Ver el consumo en vivo | docker stats | CPU, memoria, red y disco por contenedor |
| Limitar recursos | docker run --memory 512m --cpus 1.5 imagen; docker update --memory 1g --memory-swap 1g web | update cambia los límites sin volver a crear el contenedor |
| Que arranque solo tras un fallo o un reinicio | docker run --restart unless-stopped imagen | no (por defecto), on-failure, always y unless-stopped |
| Guardar datos fuera del contenedor | docker volume create datos; docker run -v datos:/var/lib/mysql imagen | -v nombre:/ruta es un volumen; -v /ruta/del/equipo:/ruta, un montaje de carpeta (bind mount) |
| Que dos contenedores se vean por su nombre | docker network create red1; docker run --network red1 … | En una red propia hay DNS interno; en la red bridge por defecto, no |
| Levantar y parar varios servicios | docker compose up -d; docker compose down | down borra contenedores y redes; con -v borra también los volúmenes, es decir, los DATOS |
| Recuperar espacio | docker system df; docker system prune | prune borra contenedores parados, redes sin uso e imágenes huérfanas; con -a, todas las imágenes sin uso |
| Entrar en un Pod | kubectl exec -it pod -- sh | Lo que va tras -- se ejecuta dentro |
| Actualizar la imagen y volver atrás | kubectl set image deployment/web web=web:2.1; kubectl rollout undo deployment/web | rollout status sigue el avance; rollout history lista las revisiones |
| Sacar un nodo para mantenimiento | kubectl drain nodo1 --ignore-daemonsets; kubectl uncordon nodo1 | cordon solo impide que lleguen Pods nuevos; drain, además, desaloja los que hay |

- Sondas de Kubernetes: liveness (¿sigue vivo?): si falla, el kubelet REINICIA el contenedor. readiness (¿puede atender?): si falla, el Pod deja de recibir tráfico del Service, pero no se reinicia. startup: da tiempo a las aplicaciones que tardan en arrancar; hasta que pasa, las otras dos no actúan.
- docker run -p 8080:80: primero el puerto del EQUIPO, después el del contenedor. Con -v el orden es el mismo: equipo:contenedor.

### 14. Cómo lo pregunta el tribunal del INAP
Con 44 preguntas oficiales (2018–2025), es uno de los temas más rentables porque combina preguntas muy directas en 1.ª parte con comandos exactos en el supuesto de Sistemas:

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
- El destino de un registro MX debe tener registro A o AAAA, no un CNAME.
- docker images lista las imágenes locales; docker search busca en Docker Hub.
- requests decide en qué nodo cabe el Pod; limits fija el máximo que puede consumir.
- docker exec entra en un contenedor que ya está en marcha; docker run crea uno nuevo; docker start arranca uno parado.
- docker compose down -v borra también los volúmenes con los datos.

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
- **P:** Tipo de Service por defecto en Kubernetes **R:** ClusterIP: solo accesible desde dentro del clúster.
- **P:** -all, ~all y ?all en SPF **R:** Rechazo, sospechoso y neutro.
- **P:** ¿Qué pasa si falla la sonda readiness? ¿Y la liveness? **R:** readiness: el Pod deja de recibir tráfico. liveness: el contenedor se reinicia.
- **P:** En docker run -p 8080:80, ¿cuál es el puerto del equipo? **R:** El 8080, el primero. El 80 es el del contenedor.
- **P:** ¿Diferencia entre kubectl cordon y kubectl drain? **R:** cordon: no entran Pods nuevos. drain: además desaloja los que hay. Se deshace con uncordon.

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

## Tema IV.4: Administración de redes de área local. Gestión de usuarios. Gestión de dispositivos. Monitorización y control de tráfico

Tema práctico del Bloque IV que aparece tanto en la primera parte como, sobre todo, en el supuesto de sistemas. Abarca qué hace el administrador de una red local; la gestión de usuarios con servicios de directorio (Active Directory, LDAP), políticas de grupo y control de acceso 802.1X; la gestión de dispositivos (inventario, configuración, VLAN, MDM y modalidades BYOD); y la monitorización y el control del tráfico: modelo FCAPS, SNMP (versiones, operaciones, MIB, traps), RMON, NetFlow e IPFIX, herramientas (Nagios, Zabbix, Wireshark) y calidad de servicio. Incluye los comandos de Windows Server, Linux y Cisco IOS que pide el tribunal.

### Ideas clave para el examen
- FCAPS (modelo de gestión OSI/UIT-T): Fallos (Fault), Configuración, Contabilidad (Accounting), Prestaciones o rendimiento (Performance) y Seguridad. «Almacenamiento» NO es una de las áreas.
- Protocolos de gestión de red: SNMP (el más usado, sobre UDP 161 para consultas y 162 para traps) y CMIP (el del modelo OSI, sobre CMIS). NETCONF/YANG y RESTCONF son los modernos de configuración.
- SNMP: gestor (manager) + agentes + MIB (base de información de gestión: el conjunto de objetos con su OID). Operaciones: Get, GetNext, GetBulk (v2c y v3: recuperar tablas grandes), Set, Response, Trap (aviso no solicitado del agente) e Inform (trap con confirmación). La última versión es SNMPv3, que añade autenticación y cifrado (modelo USM).
- Active Directory Domain Services (AD DS): servicio de directorio de Windows Server que almacena los objetos de la red (usuarios, equipos, grupos, impresoras) y facilita su búsqueda y uso. Jerarquía: bosque → árbol → dominio → unidad organizativa (OU). Las GPO se vinculan a sitios, dominios y OU.
- Herramientas Windows: dsa.msc (Usuarios y equipos de Active Directory), gpmc.msc (directivas de grupo), repadmin /replsummary (estado de la replicación entre controladores de dominio), dcdiag (diagnóstico del DC), gpupdate /force y gpresult /r.
- Cisco: switchport mode access + switchport access vlan 10 asigna un puerto de acceso a la VLAN 10; un puerto trunk lleva varias VLAN etiquetadas (tagged) con 802.1Q; ip helper-address reenvía el DHCP a otra subred (DHCP relay).
- MDM (gestión de dispositivos móviles): enrolar = dar de alta cada dispositivo en el MDM y asociarlo a su usuario. Soluciones: Microsoft Intune, Jamf (exclusivo de Apple), Ivanti (antes MobileIron), VMware/Omnissa Workspace ONE. BYOD = Bring Your Own Device.
- Monitorización: Nagios (comprobar la configuración con nagios -v nagios.cfg), Zabbix, PRTG, Prometheus y Grafana, Datadog (plataforma SaaS de monitorización y seguridad con APM); captura de tráfico con Wireshark y tcpdump; análisis de flujos con NetFlow, sFlow e IPFIX.
- ITIL es una colección de buenas prácticas de gestión de servicios de TI (ITIL 4, de 2019; ITIL Versión 5, de febrero de 2026); se aplica a la gestión de incidencias y cambios de la red.

### Normativa y referencias oficiales
- RFC 3411 a 3418: arquitectura y protocolos de SNMPv3 (STD 62) (https://www.rfc-editor.org/rfc/rfc3411)
- RFC 2819: RMON (Remote Network Monitoring MIB) (https://www.rfc-editor.org/rfc/rfc2819)
- RFC 7011: IPFIX, exportación de información de flujos IP (https://www.rfc-editor.org/rfc/rfc7011)
- Recomendación UIT-T M.3400: funciones de gestión de la RGT (modelo FCAPS) (https://www.itu.int/rec/T-REC-M.3400)
- IEEE 802.1X: control de acceso a red basado en puertos (https://standards.ieee.org/ieee/802.1X/7345/)
- IEEE 802.1Q: puentes y redes con VLAN (https://standards.ieee.org/ieee/802.1Q/10323/)
- Documentación de Active Directory Domain Services (Microsoft Learn) (https://learn.microsoft.com/es-es/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview)
- Guía CCN-STIC 827: gestión y uso de dispositivos móviles (https://www.ccn-cert.cni.es/es/series-ccn-stic/800-guia-esquema-nacional-de-seguridad.html)

### 1. La administración de redes de área local
Administrar una red local consiste en planificar, configurar, mantener, supervisar y proteger sus elementos (cableado, conmutadores, routers, puntos de acceso, servidores y puestos) y sus servicios (direccionamiento, nombres, directorio, impresión, ficheros) para garantizar la disponibilidad, el rendimiento y la seguridad acordados. El administrador trabaja con inventario y documentación actualizados (topología, direccionamiento IP, VLAN, configuraciones) y con procedimientos de gestión de incidencias, problemas y cambios.

| Área FCAPS | Objetivo | Ejemplos de tareas |
| --- | --- | --- |
| F · Gestión de fallos (Fault) | Detectar, aislar, diagnosticar y corregir fallos | Alarmas, traps SNMP, registro de eventos, diagnóstico con ping y traceroute |
| C · Gestión de configuración | Inventario y control de la configuración de los elementos | Copias de configuración, gestión de versiones de firmware, alta de equipos, VLAN |
| A · Gestión de contabilidad (Accounting) | Registrar el uso de recursos por usuario o servicio | Consumo por departamento, cuotas, facturación interna |
| P · Gestión de prestaciones (Performance) | Medir y optimizar el rendimiento | Ancho de banda, latencia, pérdida de paquetes, uso de CPU, planificación de capacidad |
| S · Gestión de seguridad | Proteger la red y sus recursos | Control de acceso, registros de auditoría, gestión de claves, cortafuegos |

- FCAPS procede del modelo de gestión OSI (ISO/IEC 7498-4) y de la recomendación UIT-T M.3400. La pregunta trampa típica incluye «gestión del almacenamiento», que NO es un área FCAPS.
- ITIL (Information Technology Infrastructure Library) es una colección de buenas prácticas de gestión de servicios de TI; en la red se aplica a la gestión de incidencias, problemas, cambios, configuración (CMDB) y niveles de servicio (SLA). ITIL 4 es de 2019; en febrero de 2026 se publicó ITIL (Versión 5), que la amplía y convive con ella.
- Documentación imprescindible: mapa de topología física y lógica, plan de direccionamiento IP y VLAN, inventario de electrónica de red con versiones y números de serie, contraseñas en un gestor seguro y procedimientos de recuperación.

### 2. Servicios básicos de la red local
| Servicio | Función | Datos clave |
| --- | --- | --- |
| DHCP | Asigna automáticamente IP, máscara, puerta de enlace y DNS | Proceso DORA: Discover, Offer, Request, Acknowledge; puertos UDP 67 (servidor) y 68 (cliente). Reservas por MAC y ámbitos |
| DHCP relay | Reenvía las peticiones DHCP (difusión) a un servidor en otra subred | En Cisco IOS: ip helper-address 10.30.20.5 en la interfaz o SVI de la VLAN |
| DNS | Traduce nombres a direcciones IP | Puerto 53 UDP/TCP; registros A, AAAA, CNAME, MX, PTR, NS, SOA, SRV, TXT. Active Directory depende de DNS |
| NTP | Sincroniza la hora | Puerto UDP 123; imprescindible para Kerberos y para correlacionar registros |
| Directorio (LDAP / AD) | Identidades, autenticación y autorización centralizadas | LDAP 389, LDAPS 636, Kerberos 88 |
| Ficheros e impresión | Compartición de recursos | SMB/CIFS (445) en Windows, NFS (2049) en Unix/Linux |
| Syslog | Recogida centralizada de registros | UDP 514 (TLS en 6514) |

### 3. Gestión de usuarios: servicios de directorio
Un servicio de directorio es una base de datos jerárquica, optimizada para lectura, que almacena información sobre los objetos de la red (usuarios, grupos, equipos, impresoras, servicios) y permite autenticarse una sola vez y acceder a los recursos autorizados. LDAP (Lightweight Directory Access Protocol) es el protocolo estándar para consultarlo; los objetos se identifican por su nombre distinguido (DN), por ejemplo cn=Ana,ou=Profesores,dc=organismo,dc=es.

| Elemento de Active Directory | Descripción |
| --- | --- |
| Bosque (forest) | Nivel superior: uno o varios árboles que comparten esquema, catálogo global y relaciones de confianza. Límite de seguridad |
| Árbol (tree) | Dominios con un espacio de nombres DNS contiguo (organismo.es, madrid.organismo.es) |
| Dominio | Unidad administrativa y de replicación con su propia base de usuarios y políticas |
| Unidad organizativa (OU) | Contenedor dentro del dominio para organizar objetos, delegar la administración y vincular GPO |
| Controlador de dominio (DC) | Servidor que ejecuta AD DS, autentica (Kerberos) y replica la base de datos NTDS.dit |
| Catálogo global | Índice parcial de todos los objetos del bosque para búsquedas |
| Roles FSMO | Cinco roles de operación de maestro único: maestro de esquema y de nombres de dominio (bosque); RID, emulador de PDC e infraestructura (dominio) |
| Sitios | Representan la topología física para optimizar la replicación y la autenticación |

- Orden jerárquico que pregunta el tribunal: bosque, árbol, dominio y unidad organizativa.
- Grupos: por ámbito, de dominio local, globales y universales; por tipo, de seguridad (permisos) y de distribución (correo). Buena práctica AGDLP: cuentas en grupos globales, grupos globales en grupos de dominio local y permisos a estos últimos.
- Directivas de grupo (GPO): configuraciones de equipo y de usuario que se aplican en el orden LSDOU (local, sitio, dominio, OU); la última aplicada prevalece. Para aplicar políticas a los profesores, lo recomendable es crear primero una OU Profesores con sus cuentas y vincular allí la GPO.
- Herramientas: Usuarios y equipos de Active Directory (dsa.msc), Administración de directivas de grupo (gpmc.msc), Centro de administración de Active Directory, PowerShell (New-ADUser, Add-ADGroupMember, Get-ADUser), y en línea de comandos dsadd, net user y net group.
- Diagnóstico: repadmin /replsummary (resumen del estado de replicación entre DC), repadmin /showrepl, dcdiag (pruebas de salud del DC), gpupdate /force (forzar la aplicación de directivas) y gpresult /r (directivas aplicadas).
- Entra ID (antes Azure AD) es el servicio de identidad en la nube de Microsoft; con Entra Connect se sincroniza con el AD local. En Linux: OpenLDAP, FreeIPA y Samba como controlador de dominio compatible con AD.

### 4. Políticas de cuentas y control de acceso a la red
- Ciclo de vida de la cuenta: alta (con la autorización del responsable), modificación de permisos por cambio de puesto, bloqueo y baja inmediata al cesar. Revisión periódica de cuentas y privilegios; cuentas de administración separadas de las de uso diario; nada de cuentas genéricas o compartidas.
- Políticas de contraseñas y bloqueo: longitud mínima, historial, caducidad según el ENS y bloqueo tras varios intentos fallidos. Se recomienda doble factor (MFA) para administradores y accesos remotos.
- Principio de mínimo privilegio y segregación de funciones (ENS, medida op.acc).
- IEEE 802.1X: control de acceso a red basado en puertos. Tres papeles: suplicante (el equipo o usuario), autenticador (el switch o el punto de acceso) y servidor de autenticación (normalmente RADIUS). Usa EAP (EAP-TLS con certificados, PEAP). Si no se autentica, el puerto queda bloqueado o en una VLAN de invitados.
- NAC (Network Access Control): comprueba además el estado del equipo (antivirus, parches) antes de admitirlo.
- Protocolos AAA (autenticación, autorización y contabilidad): RADIUS (UDP 1812/1813, cifra solo la contraseña) y TACACS+ (TCP 49, cifra todo el paquete; habitual para administrar equipos de red).

### 5. Gestión de dispositivos de red
| Tarea | Cómo se hace |
| --- | --- |
| Acceso de administración | SSH (no Telnet), HTTPS, consola serie; red o VLAN de gestión separada (fuera de banda) |
| Copias y versiones de configuración | copy running-config startup-config en Cisco; herramientas como Oxidized o RANCID |
| Inventario y descubrimiento | LLDP (estándar IEEE 802.1AB) y CDP (de Cisco) para descubrir vecinos; escaneo con Nmap |
| Actualizaciones | Firmware y sistema operativo de red al día, con ventana de mantenimiento y plan de vuelta atrás |
| Automatización | Ansible, scripts con Python, NETCONF/RESTCONF con modelos YANG |
| Redes definidas por software (SDN) | Separa el plano de control (controlador centralizado) del plano de datos; OpenFlow |

- VLAN (802.1Q): segmentan la red en dominios de difusión lógicos independientes de la ubicación física. Puerto de acceso (access): pertenece a una sola VLAN y sus tramas van sin etiqueta (untagged). Puerto troncal (trunk): transporta varias VLAN y añade a cada trama la etiqueta con el VLAN ID (tagged), salvo la VLAN nativa.
- Configuración en Cisco IOS de un puerto para un PC de la VLAN 10: interface Gi0/5 → switchport mode access → switchport access vlan 10. «switchport access vlan 1» asigna el puerto a la VLAN 1 (la VLAN por defecto, que conviene no usar para usuarios).
- Comunicación entre VLAN (inter-VLAN): necesita un router (router on a stick) o un switch de capa 3 con interfaces virtuales (SVI: interface vlan 10).
- Luces de la tarjeta de red: en muchas tarjetas Gigabit Ethernet el LED verde indica enlace a la máxima velocidad y el naranja o ámbar que el enlace negocia a una velocidad menor (100 o 10 Mbit/s); también puede indicar un cable de categoría inferior o un dúplex mal negociado.
- Seguridad del switch: port security (limita las MAC por puerto; las MAC sticky aprendidas se guardan en la configuración), DHCP snooping, inspección ARP dinámica, apagar puertos sin uso y BPDU guard (tema IV.10).

### 6. Gestión de dispositivos móviles y de usuario (MDM y UEM)
| Modalidad | Significado | Quién es el propietario |
| --- | --- | --- |
| BYOD (Bring Your Own Device) | El usuario usa su propio dispositivo para tareas profesionales o educativas | Usuario |
| CYOD (Choose Your Own Device) | El usuario elige entre un catálogo de dispositivos aprobados | Organización |
| COPE (Corporate Owned, Personally Enabled) | Dispositivo corporativo que admite uso personal | Organización |
| COBO (Corporate Owned, Business Only) | Dispositivo corporativo solo para uso profesional | Organización |

- MDM (Mobile Device Management): gestión centralizada de dispositivos móviles: inventario, políticas (PIN, cifrado), distribución de aplicaciones y certificados, configuración de wifi y VPN, y bloqueo o borrado remoto en caso de pérdida. MAM (Mobile Application Management) gestiona solo las aplicaciones corporativas; UEM (Unified Endpoint Management) unifica móviles, portátiles y equipos de sobremesa.
- Enrolar (inscribir) un dispositivo: darlo de alta en el MDM y emparejarlo con su usuario para que reciba las políticas. En Apple se automatiza con Apple Business Manager o Apple School Manager (inscripción automática); en Android, con Android Enterprise (inscripción sin intervención o zero-touch).
- Soluciones MDM y UEM: Microsoft Intune, Jamf Pro y Jamf Now (exclusivas para dispositivos Apple), Ivanti EPMM (antes MobileIron), Omnissa Workspace ONE (antes VMware AirWatch), Google Endpoint Management, SOTI MobiControl e Iru (antes Kandji, que era solo para Apple y desde octubre de 2025 admite también Windows y Android).
- En BYOD conviene separar los datos corporativos de los personales (contenedor o perfil de trabajo) para proteger la información sin invadir la privacidad del usuario, y contar con una política firmada de uso. Referencia: guía CCN-STIC 827.

### 7. SNMP y otros protocolos de gestión
El protocolo simple de gestión de red (SNMP) es el estándar de facto para supervisar y configurar dispositivos de red. La arquitectura tiene un gestor o NMS (Network Management Station), agentes en cada dispositivo y la MIB (Management Information Base), base de información de gestión con los objetos que expone cada dispositivo, identificados por OID (Object Identifier) en un árbol jerárquico (por ejemplo 1.3.6.1.2.1 es MIB-II). La sintaxis de los objetos se define con SMI.

| Operación (PDU) | Quién la envía | Para qué |
| --- | --- | --- |
| GetRequest | Gestor | Leer el valor de uno o varios objetos |
| GetNextRequest | Gestor | Leer el objeto siguiente en el árbol (recorrer tablas) |
| GetBulkRequest (v2c y v3) | Gestor | Recuperar en una sola petición grandes volúmenes de datos de una tabla MIB |
| SetRequest | Gestor | Modificar el valor de un objeto (configurar) |
| Response | Agente | Respuesta a las peticiones anteriores |
| Trap | Agente | Notificación NO solicitada cuando ocurre un evento (caída de enlace, reinicio); sin confirmación |
| InformRequest (v2c y v3) | Agente o gestor | Notificación con confirmación de recepción |

- Puertos: UDP 161 en el agente (consultas) y UDP 162 en el gestor (traps).
- Versiones: SNMPv1 (seguridad por cadena de comunidad en claro, por ejemplo public o private), SNMPv2c (añade GetBulk e Inform, sigue con comunidades) y SNMPv3, la última y la única segura: modelo de seguridad por usuario USM con autenticación (HMAC con SHA) y cifrado (AES), y control de acceso por vistas (VACM). Niveles: noAuthNoPriv, authNoPriv y authPriv.
- RMON (Remote Network Monitoring, RFC 2819): extensión de la MIB que permite a una sonda recoger estadísticas de un segmento completo (alarmas, historial, hosts) sin consultar dispositivo a dispositivo.
- CMIP (Common Management Information Protocol): protocolo de gestión del modelo OSI (UIT-T X.711) que usa el servicio CMIS; más completo pero menos implantado que SNMP. CMOT era CMIP sobre TCP/IP.
- NETCONF (RFC 6241, sobre SSH, con XML) y RESTCONF (RFC 8040, sobre HTTPS) configuran equipos con modelos de datos YANG; la telemetría en streaming sustituye al sondeo periódico de SNMP en redes grandes.

### 8. Monitorización y análisis del tráfico
| Técnica o herramienta | Qué ofrece |
| --- | --- |
| Sondeo SNMP (polling) | Contadores de interfaces, CPU, memoria y estado de los equipos cada pocos minutos |
| NetFlow (Cisco), IPFIX (RFC 7011, estándar IETF) y sFlow (muestreo) | Información de flujos: quién habla con quién, por qué puerto y cuánto; útil para detectar consumos anómalos y ataques |
| Captura de paquetes | Wireshark (gráfica), tcpdump y tshark (línea de comandos); necesitan un puerto espejo (SPAN) o un TAP de red |
| Nagios / Icinga | Monitorización de equipos y servicios con plugins y alertas; nagios -v /usr/local/nagios/etc/nagios.cfg verifica la configuración antes de reiniciar |
| Zabbix; Checkmk (Check_MK) | Monitorización de equipos y servicios con agentes, SNMP, plantillas y gráficas; código abierto (Checkmk, preguntado en 2023; Nagstamon es solo un aviso de escritorio) |
| PRTG, SolarWinds, Cacti, LibreNMS, MRTG | Monitorización de red basada en SNMP y gráficas de tráfico |
| Prometheus + Grafana | Métricas en series temporales y paneles; habitual en entornos de contenedores |
| Datadog, Dynatrace, New Relic | Plataformas SaaS de observabilidad: infraestructura, APM (monitorización del rendimiento de aplicaciones), registros y seguridad |
| Pila ELK / OpenSearch, Graylog | Centralización y análisis de registros; un SIEM correlaciona eventos de seguridad |

- Métricas habituales: ancho de banda y utilización de enlaces, latencia (retardo), jitter (variación del retardo), pérdida de paquetes, errores y colisiones de interfaz, disponibilidad (porcentaje de tiempo en servicio) y tiempos de respuesta de los servicios.
- Línea base (baseline): comportamiento normal de la red medido durante un periodo; permite fijar umbrales de alerta y detectar anomalías.
- Comandos de diagnóstico: ping (alcance y latencia, ICMP), tracert / traceroute (ruta salto a salto), ipconfig / ip addr, arp -a, netstat o ss (conexiones y puertos), nslookup o dig (DNS), pathping (Windows), mtr (Linux) e iperf (medir ancho de banda).
- Procedimiento ante «la web no responde»: comprobar la conectividad (ping a la puerta de enlace y al servidor), la resolución de nombres, la ruta (traceroute), el puerto (telnet, nc o Test-NetConnection) y las reglas de filtrado del cortafuegos; después, los registros del servicio.

### 9. Control del tráfico y calidad de servicio
- Calidad de servicio (QoS): mecanismos para priorizar el tráfico sensible (voz, vídeo) frente al menos urgente. Modelos: best effort (sin garantías), IntServ (reserva de recursos extremo a extremo con RSVP) y DiffServ (marcado de cada paquete con el campo DSCP de la cabecera IP y tratamiento por salto; EF para voz). En la capa 2, el campo PCP de 802.1Q (802.1p) da 8 niveles de prioridad.
- Técnicas: clasificación y marcado, colas (prioridad estricta, WFQ, CBWFQ, LLQ), conformado del tráfico (traffic shaping: retiene en cola el exceso para suavizarlo) y vigilancia (policing: descarta o remarca lo que excede el límite), y evitación de congestión (WRED).
- Control de acceso al tráfico: listas de control de acceso (ACL) en routers y switches, cortafuegos, proxy web con filtrado de contenidos, y limitación de ancho de banda por usuario o aplicación.
- Segmentación: VLAN y subredes por tipo de usuario o servicio (usuarios, servidores, voz, invitados, gestión) para reducir los dominios de difusión y limitar la propagación de incidentes.
- Planificación de capacidad: con las tendencias de uso se anticipa cuándo ampliar enlaces o equipos antes de que haya saturación.

### 10. Ejercicios resueltos de monitorización y administración
| Problema | Cálculo o razonamiento | Resultado |
| --- | --- | --- |
| Una interfaz de 1 Gbit/s ha sumado 2.250.000.000 bytes en 60 s | 2,25 · 10⁹ · 8 / 60 = 300 Mbit/s; 300 / 1.000 | 30 % de utilización |
| ¿Cuánto tarda en desbordarse un contador de 32 bits a 1 Gbit/s? | 2³² bytes · 8 / 10⁹ | Unos 34 s: usa los contadores de 64 bits (ifHCInOctets) |
| Mensaje syslog con PRI 165 | 165 = 20 · 8 + 5 | Categoría local4 y severidad 5 (notice) |
| Disponibilidad de un enlace con 4 h de corte en un mes de 30 días | (720 − 4) / 720 | 99,44 % |
| Ámbito DHCP de 10.0.8.0/22 con 30 direcciones reservadas | 1.022 − 30 | 992 para los clientes |
| Voz: 40 llamadas G.711 en un enlace de 10 Mbit/s | 40 · 87 kbit/s ≈ 3,5 Mbit/s | 35 % del enlace: va en la cola prioritaria |

- Severidades de syslog, de más a menos grave: 0 emergencia, 1 alerta, 2 crítico, 3 error, 4 aviso, 5 notificación, 6 informativo y 7 depuración. PRI = categoría · 8 + severidad.
- Consulta SNMP segura: snmpget -v3 -l authPriv -u gestor -a SHA -A clave1 -x AES -X clave2 10.0.0.1 1.3.6.1.2.1.1.3.0, que devuelve el tiempo encendido (sysUpTime).
- snmpwalk recorre una rama con GetNext; snmpbulkwalk usa GetBulk y hace muchas menos peticiones.
- Orden de aplicación de las GPO con un ejemplo: el dominio fija el bloqueo de pantalla en 15 minutos y la OU Profesores, en 5. A los profesores se les aplican 5, porque la OU se procesa la última. Si la GPO del dominio está FORZADA (enforced), prevalecen los 15.
- 802.1X paso a paso: el PC (suplicante) habla EAPOL con el switch (autenticador); este lo traslada en RADIUS al servidor; si acepta, puede devolver además la VLAN que corresponde al usuario.
- Un usuario cambia de departamento: se quitan los grupos antiguos y se añaden los nuevos. No se copian los permisos de un compañero, porque así se acumulan privilegios.
- Baja de un empleado, en este orden: deshabilitar la cuenta, cerrar sesiones y revocar tokens y certificados, retirar el dispositivo o borrarlo desde el MDM, traspasar sus datos y, pasado el plazo, eliminar la cuenta.
- Captura selectiva: tcpdump -i eth0 -nn host 10.0.0.5 and port 443 -w captura.pcap. En Wireshark, el filtro de visualización equivalente es ip.addr == 10.0.0.5 && tcp.port == 443: no tienen la misma sintaxis.
- MobileIron (hoy Ivanti) también ha sido respuesta oficial como solución de MDM.

### 11. Hora, DHCP, DNS y dominio: órdenes de administración
Cuatro servicios de los que depende todo lo demás. Si falla la hora o el DNS, falla el inicio de sesión del dominio.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Ver con qué servidor se sincroniza Linux | chronyc sources -v; chronyc tracking | El asterisco (*) marca la fuente elegida. chrony es el cliente NTP de RHEL |
| Zona horaria y activación de NTP | timedatectl; timedatectl set-timezone Europe/Madrid; timedatectl set-ntp true | Sin parámetros, dice si el reloj está sincronizado |
| Ver la fuente de hora en Windows | w32tm /query /source; w32tm /query /status | En un dominio, los equipos toman la hora de su controlador, y todos dependen del emulador de PDC |
| Forzar la sincronización en Windows | w32tm /resync | Hay que hacerlo si Kerberos rechaza el inicio de sesión por desfase |
| Unir un Linux al dominio | realm join dominio.local; id ana@dominio.local | realmd configura SSSD y Kerberos. id confirma que ve los usuarios del dominio |
| Obtener y ver un tique de Kerberos en Linux | kinit ana; klist | kdestroy lo borra |
| Encontrar un controlador de dominio | nltest /dsgetdc:dominio.local; nslookup -type=SRV _ldap._tcp.dc._msdcs.dominio.local | Los equipos localizan los DC mediante registros SRV del DNS |
| Buscar en un directorio LDAP | ldapsearch -x -H ldap://srv -b "dc=ejemplo,dc=es" "(uid=ana)" | -b es la base de la búsqueda y lo último, el filtro |
| Comprobar la configuración de BIND | named-checkconf; named-checkzone ejemplo.es fichero; rndc reload | Al editar una zona hay que SUBIR el número de serie o los secundarios no la copian |
| Comprobar la configuración del servidor DHCP | dhcpd -t (ISC DHCP); kea-dhcp4 -t /etc/kea/kea-dhcp4.conf (Kea) | ISC DHCP no tiene mantenimiento desde octubre de 2022 y RHEL 10 ya no lo incluye: su sustituto es Kea, del mismo ISC. En dhcpd.conf, una reserva asocia una MAC a una IP fija: host impresora { hardware ethernet …; fixed-address …; } |
| Renovar la dirección | ipconfig /release e ipconfig /renew; en Linux, dhclient -r y dhclient | Una dirección 169.254.x.x (APIPA) indica que no se llegó a ningún servidor DHCP |

- Estratos de NTP: el estrato 0 son los relojes de referencia (atómicos, GPS); el estrato 1, los servidores conectados directamente a ellos; cada salto suma uno. El 16 significa «sin sincronizar».
- Kerberos admite por defecto un desfase máximo de 5 minutos entre el cliente y el controlador de dominio. Con más, no se puede iniciar sesión.
- Recorrido de la hora en Active Directory: puesto → controlador de su dominio → emulador de PDC del dominio → emulador de PDC del dominio raíz del bosque → fuente NTP externa.

### 12. Cómo lo pregunta el tribunal
- Primera parte: áreas FCAPS, protocolos de gestión (SNMP, CMIP), operaciones y versiones de SNMP (GetBulk, Trap, MIB, v3), qué es AD DS y su jerarquía, ITIL, MDM (Jamf solo para Apple, BYOD) y plataformas de monitorización (Datadog).
- Supuesto de sistemas: comandos concretos de Cisco IOS (switchport, ip helper-address), Windows Server (dsa.msc, repadmin /replsummary, GPO sobre una OU), Nagios, etiquetado de VLAN (tagged), enrolamiento en MDM y diagnóstico de problemas físicos (LED naranja de la tarjeta).
- Método: lee qué capa falla (física, enlace, red, servicio) y elige la herramienta de esa capa.
- Red POLAN (Passive Optical LAN): red local que usa fibra óptica PASIVA para llevar los datos desde el equipo central (OLT) hasta los terminales (ONT) mediante divisores ópticos, sin conmutadores electrónicos intermedios en cada planta (preguntado en 2022).

### Trampas típicas del tribunal INAP
- «Gestión del almacenamiento» NO es un área FCAPS (fallos, configuración, contabilidad, prestaciones y seguridad).
- GetBulk sirve para recuperar tablas MIB grandes; no existía en SNMPv1.
- Un trap lo envía el AGENTE sin que se lo pida el gestor y sin confirmación; el inform sí se confirma.
- SNMP usa UDP (161 y 162), no TCP.
- La última versión de SNMP es la v3, la única con autenticación y cifrado reales.
- Jerarquía de AD: bosque, árbol, dominio, unidad organizativa (de mayor a menor).
- Las GPO no se vinculan a grupos de seguridad, sino a sitios, dominios u OU.
- repadmin /replsummary resume el estado de la replicación; dcdiag diagnostica el controlador.
- Jamf (Now y Pro) es exclusivo de Apple; Intune y Workspace ONE son multiplataforma.
- Enrolar un móvil es darlo de alta en el MDM asociado a su usuario, no instalarle la tarjeta SIM.
- Un puerto de acceso lleva tramas sin etiquetar; las etiquetadas (tagged) van por los troncales.
- ip helper-address hace de relay DHCP; no asigna direcciones por sí mismo.
- CMIP es el protocolo de gestión del modelo OSI, no un protocolo de enrutamiento.
- Datadog es una plataforma de monitorización y seguridad en la nube con APM, no un antivirus.
- PRI de syslog = categoría · 8 + severidad, y la severidad 0 es la más grave.
- Una GPO forzada en el dominio prevalece sobre la de la OU.
- Kerberos falla si el reloj se desvía más de 5 minutos: ante un «no puedo iniciar sesión en el dominio», mira la hora y el DNS.
- En BIND, si no subes el número de serie de la zona, los servidores secundarios no se actualizan.

### Flashcards de memorización rápida
- **P:** Áreas FCAPS **R:** Fallos, configuración, contabilidad, prestaciones y seguridad.
- **P:** Puertos SNMP **R:** UDP 161 (consultas al agente) y UDP 162 (traps al gestor).
- **P:** Operación SNMP para tablas grandes **R:** GetBulk.
- **P:** Mensaje SNMP no solicitado por un evento **R:** Trap.
- **P:** MIB **R:** Base de información de gestión: conjunto de objetos (OID) que expone un dispositivo.
- **P:** Novedad de SNMPv3 **R:** Seguridad: autenticación y cifrado por usuario (USM) y control de acceso (VACM).
- **P:** Jerarquía de Active Directory **R:** Bosque, árbol, dominio y unidad organizativa.
- **P:** Comando para el estado de la replicación de AD **R:** repadmin /replsummary.
- **P:** Herramienta gráfica para usuarios y grupos de AD **R:** Usuarios y equipos de Active Directory (dsa.msc).
- **P:** Configurar un puerto Cisco para la VLAN 10 **R:** switchport mode access y switchport access vlan 10.
- **P:** Relay DHCP en Cisco **R:** ip helper-address <IP del servidor DHCP>.
- **P:** BYOD **R:** Bring Your Own Device: el usuario trabaja con su propio dispositivo.
- **P:** MDM exclusivo de Apple **R:** Jamf (Jamf Now, Jamf Pro).
- **P:** Verificar la configuración de Nagios **R:** nagios -v /usr/local/nagios/etc/nagios.cfg.
- **P:** Tres papeles de 802.1X **R:** Suplicante, autenticador (switch o AP) y servidor de autenticación (RADIUS).
- **P:** Syslog PRI 165 **R:** 165 = 20 · 8 + 5: local4, notificación.
- **P:** ¿Qué desfase de reloj tolera Kerberos por defecto en Active Directory? **R:** 5 minutos.
- **P:** ¿Qué es un servidor NTP de estrato 1? **R:** El que está conectado directamente a un reloj de referencia (estrato 0). El estrato 16 significa sin sincronizar.
- **P:** ¿Cómo encuentra un equipo a su controlador de dominio? **R:** Con registros SRV del DNS, como _ldap._tcp.dc._msdcs.dominio.

### Preguntas oficiales reales INAP 2019-2025 (15 preguntas)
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
13. **[2022]** ¿Qué es una red POLAN?
   - **Respuesta correcta:** Es un tipo de red que utiliza fibra óptica pasiva para transportar señales de datos entre el equipamiento central y los dispositivos de usuario, eliminando la necesidad de equipos intermedios.
   - **Clave:** POLAN (Passive Optical LAN) es una red de área local con fibra óptica pasiva (GPON): un OLT central llega a los ONT de los usuarios mediante divisores pasivos, sin switches intermedios.
14. **[2019]** Indique cuál de los siguientes es un protocolo orientado a la gestión de los dispositivos de una red:
   - **Respuesta correcta:** SNMP
   - **Clave:** SNMP (Simple Network Management Protocol) se usa para gestionar y monitorizar dispositivos de red mediante agentes y MIB. IGMPv3 gestiona la pertenencia a grupos multicast.
15. **[2019]** En el contexto de la gestión de dispositivos móviles, qué significan las siglas BYOD:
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

- Estándar ANSI/TIA-942 (la revisión vigente es la C, de mayo de 2024; las preguntas oficiales citan la B): infraestructura de telecomunicaciones y diseño de centros de datos. Espacios: sala de entrada (ER), área de distribución principal (MDA), área de distribución horizontal (HDA), área de distribución de zona (ZDA) y área de distribución de equipos (EDA: donde se ubican los equipos finales, como servidores y almacenamiento, en racks).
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
- Orden de volatilidad al recoger evidencias (RFC 3227), de lo que antes se pierde a lo que más dura: registros del procesador y caché → tablas de rutas y ARP, procesos y memoria → ficheros temporales → disco → registros y monitorización remotos → configuración física y topología → soportes de archivo. Por eso no se apaga el equipo antes de volcar la memoria.
- Compartir información de amenazas. TLP 2.0 (semáforo): RED, solo las personas que la reciben; AMBER+STRICT, solo su organización; AMBER, su organización y sus clientes; GREEN, su comunidad; CLEAR, sin límite (antes se llamaba WHITE). IOC (indicador de compromiso): IP, dominio o resumen de un fichero que delata un ataque. STIX es el formato para describir amenazas y TAXII, el protocolo para intercambiarlas. YARA: reglas para reconocer malware.
- Continuidad. BIA (análisis de impacto): qué procesos son críticos y cuánto pueden estar parados; de él salen el RTO y el RPO. Plan de continuidad (BCP): mantener la actividad de la organización. Plan de recuperación ante desastres (DRP): recuperar los sistemas informáticos; es una parte del anterior. Norma de continuidad: ISO 22301.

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
- Recomendaciones vigentes (CCN-STIC 807, edición de noviembre de 2026, y guías del NIST): AES-128/256 (modos GCM o CCM, autenticados), SHA-2 (SHA-256 o superior) y SHA-3, RSA de al menos 3072 bits (el plazo de los prestadores de servicios de confianza para usar RSA de 2048 termina el 31-12-2026), curvas elípticas (P-256 o superior, Ed25519) y TLS 1.2 como mínimo, mejor TLS 1.3. MD5, SHA-1, DES, 3DES y RC4 se consideran inseguros.
- Criptografía poscuántica: un ordenador cuántico suficientemente grande rompería RSA y las curvas elípticas (algoritmo de Shor). En agosto de 2024 el NIST publicó los primeros estándares: FIPS 203 (ML-KEM, encapsulado de claves, derivado de CRYSTALS-Kyber), FIPS 204 (ML-DSA, firma, de CRYSTALS-Dilithium) y FIPS 205 (SLH-DSA, firma basada en hash, de SPHINCS+). La transición se hace con esquemas híbridos (clásico + poscuántico) y con agilidad criptográfica; el riesgo «capturar ahora, descifrar después» afecta ya a la información con larga vida de confidencialidad.
- Los algoritmos simétricos y los hash resisten mejor: basta con duplicar la longitud de clave (AES-256) frente al algoritmo de Grover.

### 11. Marco normativo de la ciberseguridad (diciembre de 2026)
- Sector público: Esquema Nacional de Seguridad (RD 311/2022), con categorías BÁSICA, MEDIA y ALTA, 73 medidas en los marcos organizativo, operacional y de protección, declaración o certificación de conformidad e informe del estado de la seguridad con INES. Guías CCN-STIC de la serie 800 (tema I.8).
- NIS2 (Directiva (UE) 2022/2555): España no la había transpuesto a finales de diciembre de 2026: el plazo venció el 17-10-2024 y la Comisión llevó el caso al Tribunal de Justicia de la UE en julio de 2026. El anteproyecto de Ley de Coordinación y Gobernanza de la Ciberseguridad (enero de 2025) prevé un Centro Nacional de Ciberseguridad; mientras tanto rige el RD-ley 12/2018 (NIS1).
- Reglamento de Ciberresiliencia (Cyber Resilience Act, Reglamento (UE) 2024/2847): requisitos de seguridad para los productos con elementos digitales (marcado CE). Las obligaciones de notificar vulnerabilidades explotadas e incidentes graves se aplican desde el 11-9-2026 y el resto, desde el 11-12-2027.
- Estrategia Nacional de Ciberseguridad: la vigente es la de 2019 (Orden PCI/487/2019). La Orden PJC/522/2025 NO aprueba una nueva: solo publica el procedimiento para elaborarla. Equipos de respuesta: CCN-CERT (sector público y entidades de interés estratégico), INCIBE-CERT (ciudadanos y empresas) y ESPDEF-CERT (Defensa). Teléfono 017 de INCIBE para consultas de ciberseguridad.
- Protección de datos: brechas de datos personales a la AEPD en 72 horas (RGPD, tema I.7). Notificación de incidentes del ENS al CCN-CERT a través de LUCIA.

### 12. Control de acceso y autenticación en detalle
- Factores: algo que SÉ (contraseña, PIN), algo que TENGO (móvil, tarjeta, llave FIDO2) y algo que SOY (huella, iris). MFA exige factores de TIPOS DISTINTOS: iris + huella NO es MFA, porque los dos son biométricos (preguntado).
- Biometría: FAR es la tasa de falsas aceptaciones; FRR, la de falsos rechazos; EER, el punto en que se igualan. Cuanto menor es el EER, mejor es el sistema.
- Contraseñas: el CCN-CERT recomienda frases sin sentido evidente (preguntado). Se guardan con funciones lentas y con sal: Argon2, bcrypt, scrypt o PBKDF2. La SAL evita las tablas arcoíris y que dos contraseñas iguales den el mismo resumen.
- Modelos: DAC (el propietario decide), MAC (etiquetas y niveles), RBAC (roles) y ABAC (atributos y contexto). Bell-LaPadula protege la CONFIDENCIALIDAD (no leer hacia arriba, no escribir hacia abajo); Biba, la INTEGRIDAD (al revés).
- Tailgating o piggybacking: entrar detrás de alguien autorizado (preguntado). Se evita con esclusas, tornos y concienciación.
- Inicio de sesión único: Kerberos (tiques, TCP y UDP 88), SAML 2.0 (XML), OAuth 2.0 (autorización) y OpenID Connect (autenticación sobre OAuth).

### 13. Análisis de riesgos con cálculo
- Fases de MAGERIT: activos (con sus dependencias y su valor), amenazas (degradación y frecuencia), salvaguardas, impacto residual y riesgo residual. Libros: Método, Catálogo de elementos y Guía de técnicas.
- Análisis CUANTITATIVO: SLE (pérdida por incidente) = valor del activo × factor de exposición. ALE (pérdida anual esperada) = SLE × ARO (frecuencia anual).
- Ejemplo: activo de 100.000 €, exposición del 40 % y un incidente cada 5 años → SLE = 40.000 €; ARO = 0,2; ALE = 8.000 € al año. Una salvaguarda de 3.000 € al año que reduzca el ARO a 0,05 deja el ALE en 2.000 €: ahorra 6.000 €, 3.000 € netos.
- Tratamiento: mitigar, transferir o compartir, evitar y aceptar. El riesgo residual lo acepta la DIRECCIÓN.
- Distractores usados en examen como metodología de riesgos: PRICE3 y PRINCE2.
- Otras normas de la familia ISO/IEC 27000, además de la 27001 y la 27002: 27005, gestión de riesgos de seguridad de la información; 27017, controles para servicios en la nube; 27701, gestión de la privacidad.

### 14. Criptografía: lo que se pregunta y lo que se confunde
| Algoritmo | Tipo | Nota de examen |
| --- | --- | --- |
| AES | Simétrico, de bloque (128 bits) | Claves de 128, 192 o 256 |
| GOST (28147-89) | Simétrico | Fue la respuesta a «cuál NO es asimétrico» |
| ChaCha20, RC4 | Simétricos, de flujo | RC4 está roto |
| RSA | Asimétrico | Factorización de números grandes |
| ElGamal | Asimétrico | Logaritmo discreto |
| ECDSA, EdDSA | Asimétricos, de FIRMA | Curvas elípticas |
| Diffie-Hellman, ECDH | Acuerdo de claves | No cifra ni firma por sí mismo; sin autenticación es vulnerable a hombre en el medio |
| SHA-2, SHA-3 | Resumen | No se descifran |

- Claves necesarias para que n usuarios se comuniquen por parejas: con cifrado simétrico, n(n − 1)/2; con asimétrico, 2n claves (n pares). Con 10 usuarios: 45 frente a 20.
- El CCN solo admite mecanismos de intercambio de claves con una fortaleza mínima de 112 bits (preguntado).
- Cifrado de bloque: ECB repite patrones y es inseguro; CBC encadena; CTR y GCM funcionan como flujo; GCM añade autenticación.
- Secreto perfecto hacia delante (PFS): claves de sesión efímeras (DHE, ECDHE), de modo que robar la clave privada no descifra sesiones antiguas.
- CAdES es apropiado para firmar ficheros GRANDES, sobre todo si la firma contiene el documento original (preguntado). PAdES NO significa «Propietario Avanzado» ni es de Microsoft: es el formato para PDF.
- Validación en línea de certificados: OCSP (preguntado). La lista de revocación es la CRL.
- Cifrado de disco: BitLocker en Windows (hace falta la clave de recuperación para restaurar en otro equipo, preguntado), FileVault en macOS (preguntado) y LUKS en Linux.

### 15. Herramientas del CCN y otras que se confunden
| Herramienta | Para qué sirve |
| --- | --- |
| LUCIA | Gestión de ciberincidentes (ticketing) |
| PILAR | Análisis y gestión de riesgos |
| INES | Informe del estado de la seguridad |
| CLARA | Cumplimiento técnico del ENS en equipos |
| CLAUDIA | Detección de amenazas complejas en el PUESTO de usuario |
| CARMEN | Detección de APT en la RED |
| EMMA | Visibilidad y control de la red |
| MARIA | Análisis ESTÁTICO de código dañino con varios motores antivirus |
| MARTA | Análisis automatizado de ficheros en entorno aislado |
| ADA | Plataforma de análisis avanzado de malware |
| REYES | Intercambio de ciberinteligencia |
| ELENA | Simulador de técnicas de cibervigilancia |
| SAT INET | Sonda de alerta temprana. El túnel cifrado se inicia DESDE LA SONDA hacia el sistema central |
| GLORIA | Gestor de registros (logs) para responder ante incidentes y amenazas, con correlación compleja de eventos |
| MONICA | Gestión de eventos e información de seguridad (SIEM). Un examen cambió a propósito su descripción por la de GLORIA |
| CARLA | Protección y trazabilidad del dato. No la confundas con CLARA |
| ANA | Automatización y normalización de auditorías |
| ROCIO | Auditoría de la configuración de los dispositivos de red (routers, cortafuegos) |
| ATENEA | Plataforma de desafíos (retos) de seguridad |

- HIDS (en el equipo): OSSEC, Wazuh, Tripwire. NIDS (en la red): Snort, Suricata, Zeek.
- Tipos de IPS: de red (NIPS), inalámbrico (WIPS), de host (HIPS) y de análisis del COMPORTAMIENTO de la red (NBA), adecuado para detectar tráfico inusual como un DoS (preguntado).
- Bases de datos de vulnerabilidades: NVD, CVE. CVSS 3.x: ninguna (0), baja (0,1-3,9), media (4,0-6,9), alta (7,0-8,9) y crítica (9,0-10).
- CCN-STIC 807 (noviembre de 2026) clasifica cada mecanismo como R (recomendado: seguro a largo plazo y resistente a la computación cuántica) o L (heredado: válido como máximo hasta el 31-12-2033). Son R: AES, ChaCha20-Poly1305, SHA-2, SHA-3, TLS 1.3, SSHv2, IKEv2 y los algoritmos poscuánticos ML-KEM (acuerdo de claves), ML-DSA y SLH-DSA (firma). Son L: RSA de 3072 bits o más, las curvas elípticas, Diffie-Hellman clásico, TLS 1.2 y WireGuard. RSA de 2048 bits queda fuera y SHA-1 solo se admite dentro de HMAC, como L.
- Otras soluciones del CCN: AMPARO (implantación y conformidad del ENS), ELSA (exposición y superficie de ataque), IRIS (estado de la ciberseguridad), LORETO (almacenamiento en la nube), OLVIDO (borrado seguro), metaOLVIDO (limpieza de metadatos) y VANESA (vídeo en directo).
- Herramientas que salen como opciones. Nessus y OpenVAS (Greenbone): análisis de vulnerabilidades. Nmap: descubrimiento de equipos y puertos. Metasploit: explotación. Burp Suite y OWASP ZAP: aplicaciones web. Wireshark y tcpdump: captura de tráfico. John the Ripper y Hashcat: descifrado de contraseñas.
- SOAR: automatiza la respuesta con guías de actuación (playbooks). El SIEM detecta y avisa; el SOAR actúa. EDR vigila el puesto; XDR une puesto, red, correo y nube.

### 16. Ataques con nombre propio y cómo reconocerlos
- Defacement o desfiguración: cambiar la apariencia de una web (preguntado).
- KRACK (2017): fuerza la reinstalación de una clave en WPA2 y la REUTILIZACIÓN del nonce con la MISMA clave. «Distinta clave» es la opción falsa del examen.
- Smurf: ICMP a la dirección de difusión con origen falsificado. Fraggle: lo mismo con UDP. SYN flood: conexiones TCP a medio abrir; se mitiga con SYN cookies.
- Ryuk, WannaCry (propagación por SMB, 2017), LockBit: ransomware. Regla de copias 3-2-1-1-0: tres copias, dos soportes, una fuera, una inmutable o desconectada y cero errores al restaurar.
- Inyección: datos no confiables enviados a un intérprete como parte de una orden o consulta (definición de OWASP, preguntada).
- APT: ataque selectivo de ciberespionaje o cibersabotaje bajo la dirección de un país u organización adversaria (preguntado).
- AMENAZA es la causa potencial de un incidente; VULNERABILIDAD, la debilidad que se aprovecha (preguntado).
- Dimensiones en un caso práctico: base de datos corrupta y usuarios sin acceso → INTEGRIDAD y DISPONIBILIDAD (preguntado). Fuga de datos → confidencialidad. No saber quién lo hizo → trazabilidad.
- Hash publicado junto a una descarga: garantiza la INTEGRIDAD del fichero (preguntado). Si el atacante controla la web, puede cambiar también el hash: por eso es mejor una firma.
- Robo de credenciales en un dominio Windows. Pass-the-hash: entrar con el resumen NTLM sin conocer la contraseña. Kerberoasting: pedir tiques de servicio y averiguar fuera de línea, por fuerza bruta o diccionario, la contraseña de la cuenta de servicio (lo evitan las gMSA). Golden ticket: fabricar tiques con la clave de la cuenta krbtgt, lo que da acceso total; se corrige cambiando esa contraseña DOS veces, porque la cuenta recuerda las dos últimas.
- Pruebas de penetración: caja negra (sin información previa), gris (con información parcial) y blanca (con toda). Un análisis de vulnerabilidades solo las localiza; la prueba de penetración, además, las explota.
- Esteganografía: ocultar que existe el mensaje, por ejemplo dentro de una imagen. La criptografía oculta su contenido, no su existencia.

### 17. CPD: cálculos y arquitecturas
- Disponibilidad = MTBF / (MTBF + MTTR). Con 990 horas entre fallos y 10 de reparación: 99 %.
- En serie, las disponibilidades se multiplican: 0,99 × 0,99 = 98,01 %. En paralelo (redundancia): 1 − (0,01 × 0,01) = 99,99 %.
- Un año tiene 8.760 horas: 99,9 % equivale a 8,76 horas de parada; 99,99 %, a unos 52,6 minutos.
- PUE: energía total del CPD dividida entre la que consumen los equipos TI. Con 1.500 kW y 1.000 kW: 1,5. Su inversa es el DCiE: 66,7 %.
- Dimensionar un SAI: potencia aparente (VA) = potencia activa (W) / factor de potencia. 9 kW con factor 0,9 → 10 kVA, más un margen de crecimiento.
- Infraestructura CONVERGENTE: definida por HARDWARE, con cómputo, red, almacenamiento y gestión en un paquete preconfigurado (preguntado). HIPERCONVERGENTE (HCI): definida por SOFTWARE sobre nodos x86.
- RTO: tiempo máximo para recuperar el servicio. RPO: pérdida máxima de datos admisible, medida en tiempo. Centro de respaldo: frío, templado o caliente.

### 18. Órdenes de OpenSSL y casos resueltos
| Tarea | Orden | Qué ocurre |
| --- | --- | --- |
| Crear un par de claves RSA | openssl genrsa -out k.pem 3072 | Genera la clave privada |
| Extraer la pública | openssl rsa -in k.pem -pubout -out p.pem | La pública sale de la privada; al revés es inviable |
| Firmar un fichero | openssl dgst -sha256 -sign k.pem -out f.sig f | Firma con la PRIVADA |
| Verificar la firma | openssl dgst -sha256 -verify p.pem -signature f.sig f | «Verified OK»; si el fichero cambia, falla |
| Comprobar una descarga | sha256sum fichero.iso | Se compara con el valor publicado |
| Cifrar con contraseña | openssl enc -aes-256-cbc -pbkdf2 -salt -in f -out f.enc | Cifrado simétrico; para descifrar se añade -d |

- Caso 1. Un correo pide las credenciales y enlaza a una web falsa: phishing. Si va dirigido al gerente con datos suyos: spear phishing o whaling. Si la petición llega por teléfono: vishing.
- Caso 2. Los usuarios escriben bien la dirección del banco y llegan a una web falsa: pharming. Se revisan el fichero hosts, el DNS configurado y el router.
- Caso 3. Todos los ficheros de una carpeta compartida aparecen cifrados. Orden correcto: aislar el equipo de la red, conservar evidencias, notificar, erradicar, restaurar desde una copia no afectada y revisar la causa. No se apaga sin más, porque se pierde la memoria.
- Caso 4. El incidente afecta a datos personales de ciudadanos: además del CCN-CERT, se notifica a la AEPD en 72 horas desde que se tiene constancia, y a los afectados si el riesgo es alto.
- Caso 5. Se quiere confidencialidad y autoría: se firma con la privada del emisor y se cifra con la pública del receptor.
- Caso 6. Un certificado sigue en fecha, pero la clave privada se ha filtrado: hay que REVOCARLO. El navegador lo sabe por la CRL o por OCSP, no por la fecha.

### 19. Cómo lo pregunta el tribunal
- De las 49 preguntas oficiales de 2018 a 2025, 36 son de la primera parte y 13 de supuestos: dimensiones y amenazas (phishing, vishing, smishing, tailgating, APT, ransomware, DDoS y Fraggle), herramientas del CCN, criptografía simétrica y asimétrica, firma y formatos AdES, hash, TIA-942 y TIER, RAID y copias de seguridad, honeypot, IDS e IPS.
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
- Dos factores del mismo tipo (iris y huella) no son MFA.
- Bell-LaPadula protege la confidencialidad; Biba, la integridad.
- OAuth 2.0 autoriza; OpenID Connect autentica.
- CLAUDIA vigila el puesto; CARMEN, la red.
- MARIA hace análisis estático con varios antivirus; MARTA ejecuta en entorno aislado.
- GOST es simétrico; ElGamal, asimétrico.
- La Estrategia Nacional de Ciberseguridad vigente es la de 2019; en 2025 solo se aprobó el procedimiento para elaborar la siguiente.
- ISO/IEC 27001 se certifica; la 27002 es una guía y no se certifica.
- DRP: recuperar los sistemas. BCP: mantener el negocio; incluye al DRP.

### Flashcards de memorización rápida
- **P:** OWASP Top 10:2025 (A01 a A10) **R:** Control de acceso, configuración incorrecta, cadena de suministro, fallos criptográficos, inyección, diseño inseguro, autenticación, integridad, registro y alerta, y condiciones excepcionales.
- **P:** Estándares poscuánticos del NIST (2024) **R:** FIPS 203 ML-KEM (claves), FIPS 204 ML-DSA y FIPS 205 SLH-DSA (firmas).
- **P:** Reglamento de Ciberresiliencia (CRA) **R:** Reglamento (UE) 2024/2847: notificaciones desde el 11-9-2026 y requisitos completos desde el 11-12-2027.
- **P:** ALE (pérdida anual esperada) **R:** SLE × ARO, con SLE = valor del activo × factor de exposición.
- **P:** Claves simétricas para n usuarios por parejas **R:** n(n − 1)/2; con 10 usuarios, 45.
- **P:** Disponibilidad a partir de MTBF y MTTR **R:** MTBF / (MTBF + MTTR).
- **P:** PUE **R:** Energía total del CPD / energía de los equipos TI; el ideal se acerca a 1.
- **P:** ¿Por qué iris + huella no es MFA? **R:** Porque los dos son del mismo tipo: algo que soy.
- **P:** MARIA, MARTA y ADA **R:** MARIA: análisis estático multiantivirus. MARTA: análisis automatizado en entorno aislado. ADA: plataforma de análisis avanzado.
- **P:** RTO y RPO **R:** RTO: tiempo máximo de recuperación. RPO: pérdida máxima de datos admisible.
- **P:** Tailgating **R:** Entrar en una zona restringida detrás de una persona autorizada.
- **P:** KRACK **R:** Reinstala una clave en WPA2 y fuerza la reutilización del nonce con la misma clave.
- **P:** Bell-LaPadula **R:** No leer hacia arriba ni escribir hacia abajo: protege la confidencialidad.
- **P:** Convergente e hiperconvergente **R:** Convergente: definida por hardware. Hiperconvergente: definida por software.
- **P:** IPS de tipo NBA **R:** Analiza el comportamiento de la red para detectar tráfico inusual.
- **P:** CCN-STIC 807 (2026): ¿qué significa que RSA de 3072 bits sea «L»? **R:** Heredado (legacy): se admite solo a corto plazo, como máximo hasta el 31-12-2033, porque no resiste un ataque cuántico. Lo recomendado (R) para acordar claves es ML-KEM.
- **P:** ¿Qué se recoge antes en un equipo comprometido? (RFC 3227) **R:** Lo más volátil: registros y caché, y después procesos, tablas de red y memoria. El disco va después.
- **P:** En TLP 2.0, ¿con quién se puede compartir algo marcado AMBER? ¿Y AMBER+STRICT? **R:** AMBER: la propia organización y sus clientes que lo necesiten. AMBER+STRICT: solo la propia organización.
- **P:** ¿Diferencia entre SIEM y SOAR? **R:** El SIEM recoge, relaciona y avisa. El SOAR automatiza la respuesta con guías de actuación.
- **P:** ¿De qué análisis salen el RTO y el RPO? **R:** Del análisis de impacto en el negocio (BIA).

### Preguntas oficiales reales INAP 2019-2025 (44 preguntas)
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
6. **[2025]** ¿Cuál de las siguientes metodologías NO se corresponde a una metodología de riesgos?
   - **Respuesta correcta:** PRICE3.
   - **Clave:** OCTAVE, MAGERIT (la metodología de la Administración española, con la herramienta PILAR) y NIST SP 800-30 son metodologías de análisis de riesgos. «PRICE3» no lo es.
7. **[2025]** ¿Qué es el plenum, de acuerdo con el estándar ANSI/TIA 942-B?
   - **Respuesta correcta:** Un compartimento donde uno o más conductos de aire están conectados y que forma parte del sistema de distribución del aire.
   - **Clave:** En la TIA-942-B, el plenum es el compartimento conectado a conductos de aire que forma parte del sistema de distribución de aire (por ejemplo, el falso suelo o techo usado para la climatización).
8. **[2025]** ¿Qué tipo de cifrado es el algoritmo RSA?
   - **Respuesta correcta:** Un criptosistema de clave pública.
   - **Clave:** RSA es un criptosistema de clave pública (asimétrico), basado en la dificultad de factorizar números grandes.
9. **[2024]** ¿Cuál de las siguientes es una herramienta de ticketing para la gestión de incidentes de seguridad en las entidades del ámbito de aplicación del Esquema Nacional de Seguridad?
   - **Respuesta correcta:** LUCIA.
   - **Clave:** LUCIA es la herramienta de ticketing del CCN-CERT para gestionar ciberincidentes en las entidades del ámbito del ENS. INES sirve para informar del estado de la seguridad y MONICA y ATENEA son otras herramientas del CCN.
10. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original.
   - **Clave:** CAdES es un formato binario (CMS) apropiado para ficheros grandes, también con firma implícita. XAdES produce XML y PAdES es el formato para documentos PDF.
11. **[2024]** Indique la respuesta correcta sobre tipos de ataque a un sistema de información:
   - **Respuesta correcta:** El barrido ("escaneo") de puertos es un ataque que trata de obtener información básica acerca de qué servicios se ofrecen en un determinado sistema, así como otros detalles técnicos del mismo.
   - **Clave:** El escaneo de puertos busca qué servicios ofrece un sistema y otros detalles técnicos. Las opciones a) y b) tienen intercambiados sniffing y spoofing, y un DDoS ataca un objetivo desde muchos puntos.
12. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** El vishing es la suplantación por llamada telefónica. El smishing usa SMS, el pharming manipula el DNS y el whaling es phishing dirigido a directivos.
13. **[2024]** La creación de un señuelo atractivo para potenciales atacantes con el objetivo de aprender sus ataques y poder prevenirlos o defenderlos en el futuro se hace mediante un:
   - **Respuesta correcta:** Honeypot.
   - **Clave:** Un honeypot es un sistema señuelo que atrae a los atacantes para estudiar sus técnicas sin riesgo para los sistemas reales.
14. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** EMMA es la herramienta del CCN para tener visibilidad y control sobre la red (control de acceso y detección de dispositivos). CARMEN detecta amenazas persistentes y MONICA y OLVIDO son otras herramientas del CCN.
15. **[2023]** Señale qué afirmación es correcta con respecto a las soluciones de Ciberseguridad proporcionadas por el Centro Criptológico Nacional (CCN):
   - **Respuesta correcta:** ELENA, Simulador de Técnicas de Cibervigilancia.
   - **Clave:** ELENA es el simulador de técnicas de cibervigilancia del CCN. Las descripciones de las otras opciones no corresponden a esas herramientas; por ejemplo, CLARA comprueba el cumplimiento técnico del ENS en los equipos.
16. **[2023]** ¿Qué es ECDSA?
   - **Respuesta correcta:** Un algoritmo de firma.
   - **Clave:** ECDSA (Elliptic Curve Digital Signature Algorithm) es un algoritmo de firma digital basado en curvas elípticas.
17. **[2023]** Seleccione la respuesta INCORRECTA sobre la firma electrónica:
   - **Respuesta correcta:** El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.
   - **Clave:** La afirmación incorrecta es la d): PAdES significa PDF Advanced Electronic Signatures y es el formato de firma avanzada para documentos PDF (ETSI). No es un formato propietario de Microsoft Office.
18. **[2019]** ¿Indique la afirmación FALSA con respecto al proceso de firma digital?
   - **Respuesta correcta:** La aplicación cifra el documento a firmar asegurando la confidencialidad.
   - **Clave:** La afirmación falsa es la b): la firma digital no cifra el documento, así que no aporta confidencialidad. Se calcula el hash del documento y se cifra con la clave privada; aporta integridad, autenticidad y no repudio.
19. **[2019]** Señale cuál de los siguientes NO es un algoritmo asimétrico:
   - **Respuesta correcta:** GOST
   - **Clave:** Según la plantilla oficial, GOST se refiere al cifrado simétrico por bloques soviético GOST 28147-89. RSA, ECDSA y ElGamal son algoritmos asimétricos.
20. **[2019]** La herramienta del CCN-CERT que permite realizar análisis estático de código dañino a través de múltiples motores antivirus y antimalware para plataformas Windows y Linux es:
   - **Respuesta correcta:** MARIA
   - **Clave:** MARIA es la plataforma del CCN-CERT para el análisis estático de código dañino con varios motores antivirus. PILAR sirve para el análisis de riesgos y CLARA para comprobar el cumplimiento técnico del ENS.
21. **[2019]** Para valorar el nivel de disponibilidad y seguridad de un CPD, el estándar ANSI EIA/TIA 942 estableció:
   - **Respuesta correcta:** Cuatro niveles, siendo TIER I el de menor disponibilidad y TIER IV el de mayor.
   - **Clave:** La norma TIA-942 define cuatro niveles de CPD: TIER I (básico, el de menor disponibilidad) hasta TIER IV (tolerante a fallos, el de mayor disponibilidad).
22. **[2018]** Seleccione la respuesta adecuada respecto al uso de Bitlocker en Windows:
   - **Respuesta correcta:** Característica de protección de la información que ayuda a mitigar el acceso no autorizado a datos mejorando las protecciones de archivo y de sistema.
   - **Clave:** BitLocker es la característica de Windows que cifra volúmenes para impedir el acceso no autorizado a los datos.
23. **[2018]** La herramienta del CCN-CERT dedicada al análisis automatizado de ficheros que puedan tener un comportamiento malicioso se llama:
   - **Respuesta correcta:** MARTA
   - **Clave:** MARTA es la plataforma del CCN-CERT de análisis automatizado de ficheros sospechosos (sandbox).
24. **[2018]** ¿Cómo se llama la causa potencial de un incidente que puede causar daños a un sistema de información o a una organización?
   - **Respuesta correcta:** Amenaza
   - **Clave:** La amenaza es la causa potencial de un incidente; la vulnerabilidad es la debilidad que la amenaza puede explotar.
25. **[2025]** De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?
   - **Respuesta correcta:** Escáner de Iris + Huella dactilar.
   - **Clave:** La MFA combina factores de distinta naturaleza (algo que se sabe, se tiene o se es). Iris y huella son ambos biométricos, «algo que se es», así que no constituyen MFA.
26. **[2025]** De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:
   - **Respuesta correcta:** Usar frases cortas sin sentido.
   - **Clave:** Según la plantilla oficial, se recomienda usar frases cortas sin sentido, más fáciles de recordar y difíciles de adivinar. Nunca se deben incluir datos personales ni anotar la contraseña.
27. **[2025]** Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:
   - **Respuesta correcta:** EDA (Equipment Distribution Area).
   - **Clave:** En la TIA-942-B, la EDA (Equipment Distribution Area) aloja los equipos finales: servidores, almacenamiento y mainframes. La MDA es la distribución principal y la HDA, la horizontal.
28. **[2025]** De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:
   - **Respuesta correcta:** 112 bits.
   - **Clave:** Según las recomendaciones criptográficas del CCN, los mecanismos de intercambio de claves deben proporcionar una fortaleza de seguridad de al menos 112 bits.
29. **[2024]** ¿Qué término hace referencia a la realización de un análisis estático del código fuente de una aplicación para identificar vulnerabilidades de seguridad antes de que se implemente en un entorno de producción real?
   - **Respuesta correcta:** SAST.
   - **Clave:** SAST (Static Application Security Testing) analiza el código fuente sin ejecutarlo. DAST prueba la aplicación en ejecución y OWASP es una fundación, no un tipo de prueba.
30. **[2024]** ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas?
   - **Respuesta correcta:** Vishing.
   - **Clave:** El vishing es la suplantación por llamada telefónica. El smishing usa SMS, el pharming manipula el DNS y el whaling es phishing dirigido a directivos.
31. **[2024]** Indique la respuesta correcta sobre el formato de firma digital CAdES:
   - **Respuesta correcta:** Es apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original porque optimiza el espacio de la información.
   - **Clave:** CAdES (CMS) es binario y adecuado para ficheros grandes. Office usa XMLDSig/XAdES, el formato XML es XAdES y para documentos PDF se usa PAdES.
32. **[2024]** Indique la respuesta correcta sobre el instrumento para medir la eficiencia de los CPD, conocido como variable PUE (Power Usage Effectiveness):
   - **Respuesta correcta:** Sirve para comparar el total de energía consumida por el CPD con la cantidad de energía que realmente consume el equipamiento de TI (tecnologías de la información).
   - **Clave:** PUE = energía total del CPD / energía de los equipos de TI. El valor ideal es 1; cuanto más cerca de 1, menos energía se va en refrigeración y otros consumos.
33. **[2024]** La herramienta del CCN que proporciona visibilidad y control sobre la red es:
   - **Respuesta correcta:** EMMA.
   - **Clave:** EMMA es la herramienta del CCN para tener visibilidad y control sobre la red (control de acceso y detección de dispositivos). CARMEN detecta amenazas persistentes y MONICA y OLVIDO son otras herramientas del CCN.
34. **[2024]** Referente a la Infraestructura Convergente (CI), señale la respuesta correcta:
   - **Respuesta correcta:** Es una solución definida por hardware que combina cómputo, redes, almacenamiento, administración de sistemas y software en un paquete preconfigurado que funciona como un sistema singular.
   - **Clave:** La infraestructura convergente es un paquete preconfigurado de hardware que integra cómputo, red, almacenamiento y gestión, y funciona como un único sistema. Simplifica la gestión y el escalado. La hiperconvergente va más allá y lo define todo por software.
35. **[2022]** Señale qué afirmación es correcta con respecto a las soluciones de Ciberseguridad proporcionadas por el Centro Criptológico Nacional (CCN):
   - **Respuesta correcta:** ELENA, Simulador de Técnicas de Cibervigilancia.
   - **Clave:** ELENA es el simulador de técnicas de cibervigilancia del CCN. Las descripciones de las otras opciones no corresponden a esas herramientas; por ejemplo, CLARA comprueba el cumplimiento técnico del ENS en los equipos.
36. **[2022]** Seleccione la respuesta INCORRECTA sobre la firma electrónica.
   - **Respuesta correcta:** El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.
   - **Clave:** La afirmación incorrecta es la d): PAdES significa PDF Advanced Electronic Signatures y es el formato de firma avanzada para documentos PDF (ETSI). No es un formato propietario de Microsoft Office.
37. **[2022]** Señale la respuesta INCORRECTA con respecto al ataque KRACK:
   - **Respuesta correcta:** Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.
   - **Clave:** La afirmación incorrecta es la c): KRACK fuerza la reinstalación de la misma clave ya en uso, lo que reinicia los nonces y permite reutilizarlos con esa clave. Ataca el handshake de 4 vías de WPA2.
38. **[2019]** En relación a los riesgos de seguridad en aplicaciones, según OWASP, ¿qué tipo de fallo ocurre cuando datos no confiables son enviados a un intérprete como parte de un comando o consulta?
   - **Respuesta correcta:** Inyección.
   - **Clave:** La inyección (SQL, comandos, LDAP…) ocurre cuando datos no confiables llegan a un intérprete dentro de un comando o una consulta. Ocupa el puesto A03 del OWASP Top 10 de 2021.
39. **[2019]** ¿Qué tipo de ataque lleva a cabo el virus Ryuk?
   - **Respuesta correcta:** Ransomware
   - **Clave:** Ryuk es un ransomware dirigido contra organizaciones; en 2021 afectó, por ejemplo, al SEPE.
40. **[2019]** ¿Cuál de los siguientes algoritmos de cifrado es de clave pública?
   - **Respuesta correcta:** RSA
   - **Clave:** RSA es de clave pública (asimétrico). Blowfish, IDEA y Twofish son cifrados simétricos.
41. **[2019]** ¿Cuál de las siguientes herramientas del CCN-CERT se utiliza para la detección de amenazas complejas en el puesto del usuario?
   - **Respuesta correcta:** CLAUDIA
   - **Clave:** CLAUDIA es la herramienta del CCN-CERT para detectar amenazas complejas en el puesto de usuario (basada en microCLAUDIA y en un EDR). MARIA analiza malware de forma estática y GLORIA es un SIEM.
42. **[2018]** Indique cuál de las siguientes herramientas se utilizaría en caso de querer garantizar la confidencialidad de la información:
   - **Respuesta correcta:** Cifrado.
   - **Clave:** El cifrado garantiza la confidencialidad. La firma electrónica aporta autenticidad e integridad, el CSV permite verificar documentos y el hash, la integridad.
43. **[2018]** ¿Cuál de los siguientes es un algoritmo de cifrado asimétrico?
   - **Respuesta correcta:** ElGamal
   - **Clave:** ElGamal es un algoritmo asimétrico basado en el logaritmo discreto. AES, Blowfish y TDES son simétricos.
44. **[2018]** Según estándar ANSI/TIA 942, ¿a qué TIER debe corresponderse un CPD para cumplir con un grado de disponibilidad del 99,741%?
   - **Respuesta correcta:** TIER 2
   - **Clave:** Disponibilidad según TIA-942: Tier I, 99,671 %; Tier II, 99,741 %; Tier III, 99,982 %; Tier IV, 99,995 %.

## Tema IV.6: Comunicaciones: medios de transmisión, modos de comunicación, equipos terminales y de interconexión, redes de conmutación y de difusión, comunicaciones móviles e inalámbricas

Tema amplio de fundamentos de telecomunicaciones que el INAP pregunta con datos muy concretos: longitudes de onda de la fibra, canales de Bluetooth, estándares wifi y sus nombres comerciales, bandas del dividendo digital, puertos de SIP o qué tecnologías son LPWAN. Cubre la transmisión de señales (perturbaciones, capacidad de un canal, multiplexación), los medios guiados y no guiados, los modos de comunicación, los equipos terminales y de interconexión, la conmutación de circuitos y de paquetes y las redes de difusión, las comunicaciones móviles de 1G a 5G, las tecnologías inalámbricas (wifi, Bluetooth, IoT) y la voz sobre IP.

### Ideas clave para el examen
- Medios guiados: par trenzado, coaxial y fibra óptica. No guiados: radio, microondas, satélite e infrarrojos; necesitan antenas que emitan y capten la señal.
- Perturbaciones: atenuación (pérdida de energía con la distancia), distorsión (por la distinta velocidad de las frecuencias), ruido (térmico, impulsivo, de intermodulación) y diafonía (interferencia entre pares). Capacidad máxima de un canal con ruido (Shannon): C = B·log₂(1 + S/N).
- Fibra óptica: multimodo (núcleo 50 o 62,5 µm, ventanas de 850 y 1300 nm, distancias cortas) y monomodo (núcleo unos 9 µm, ventanas de 1310 y 1550 nm, largas distancias). La fibra óptica plástica (POF) tiene un núcleo MAYOR (alrededor de 1 mm), más barata, para distancias cortas.
- Modos: símplex (un solo sentido), semidúplex o half-duplex (ambos sentidos, no a la vez) y dúplex o full-duplex (ambos a la vez). Transmisión serie o paralelo, síncrona o asíncrona.
- Conmutación de circuitos: camino dedicado y exclusivo durante toda la comunicación (telefonía clásica). Conmutación de paquetes: datos troceados que comparten los enlaces, por datagramas (IP) o por circuitos virtuales (MPLS, antiguamente X.25, Frame Relay y ATM).
- Wifi: 802.11n = Wi-Fi 4, 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6 (6E en 6 GHz) y 802.11be = Wi-Fi 7, que funciona en 2,4, 5 y 6 GHz. Seguridad: WEP (rota) < WPA < WPA2 (AES-CCMP) < WPA3 (SAE). WPA3-Enterprise exige 802.1X con un servidor RADIUS (por ejemplo, con EAP-TLS).
- Bluetooth: banda ISM de 2,4 GHz (NO 5 GHz). Piconet = un maestro y hasta 7 esclavos activos; scatternet = grupo de piconets interconectadas. Bluetooth LE usa 40 canales de 2 MHz (3 de anuncio primario).
- Móviles: 2G GSM, 3G UMTS, 4G LTE, 5G NR. El segundo dividendo digital liberó la banda de 700 MHz de la TDT para el 5G (en España, en 2020). Bandas 5G pioneras: 700 MHz, 3,5 GHz y 26 GHz.
- VoIP: SIP (puerto 5060 en UDP y TCP; 5061 con TLS) y la familia H.323 de la UIT-T (H.225 señalización, H.245 control de la comunicación multimedia); la voz viaja en RTP. El NAT provoca cortes en las llamadas SIP con el exterior (se resuelve con STUN, TURN, ICE o un SBC).

### Normativa y referencias oficiales
- Ley 11/2022, de 28 de junio, General de Telecomunicaciones (https://www.boe.es/eli/es/l/2022/06/28/11/con)
- IEEE 802.11-2024: redes inalámbricas de área local (wifi) (https://standards.ieee.org/ieee/802.11/10548/)
- Decisión de Ejecución (UE) 2022/179: condiciones del wifi en 5 GHz (https://eur-lex.europa.eu/eli/dec_impl/2022/179/oj)
- Decisión de Ejecución (UE) 2025/913, que modifica la 2021/1067: wifi en 6 GHz (https://eur-lex.europa.eu/eli/dec_impl/2025/913/oj)
- Bluetooth Core Specification (Bluetooth SIG) (https://www.bluetooth.com/specifications/specs/)
- RFC 3261: SIP, protocolo de inicio de sesión (https://www.rfc-editor.org/rfc/rfc3261)
- RFC 3550: RTP, protocolo de transporte en tiempo real (https://www.rfc-editor.org/rfc/rfc3550)
- Recomendación UIT-T H.323 (y H.225 y H.245) (https://www.itu.int/rec/T-REC-H.323)
- Wi-Fi Alliance: WPA3 y Wi-Fi Protected Setup (https://www.wi-fi.org/discover-wi-fi/security)
- Guía CCN-STIC 816: seguridad en redes inalámbricas (https://www.ccn-cert.cni.es/es/series-ccn-stic/800-guia-esquema-nacional-de-seguridad.html)

### 1. Conceptos básicos de transmisión
Un sistema de comunicación tiene un emisor (fuente y transmisor), un medio o canal y un receptor (receptor y destino). La información se transmite mediante señales eléctricas, ópticas o electromagnéticas, analógicas (continuas) o digitales (discretas).

| Concepto | Definición |
| --- | --- |
| Ancho de banda (Hz) | Rango de frecuencias que deja pasar un canal sin atenuarlas en exceso |
| Velocidad de transmisión (bit/s) | Bits transmitidos por segundo. Velocidad de modulación (baudios): cambios de señal por segundo; con varios niveles, cada baudio lleva varios bits |
| Teorema de Nyquist | Canal sin ruido: C = 2B·log₂M (M = número de niveles de la señal) |
| Teorema de Shannon-Hartley | Canal con ruido: C = B·log₂(1 + S/N); la relación señal/ruido en dB = 10·log₁₀(S/N) |
| Atenuación | Pérdida de energía de la señal a medida que se propaga; se compensa con amplificadores (analógicas) o repetidores (digitales) |
| Distorsión | Deformación de la señal porque las distintas frecuencias viajan a distinta velocidad o se atenúan de forma diferente |
| Ruido | Señales no deseadas: térmico (inevitable), impulsivo, de intermodulación |
| Diafonía (crosstalk) | Acoplamiento de la señal de un par en otro cercano; el trenzado la reduce (NEXT y FEXT) |
| Latencia y jitter | Retardo extremo a extremo y su variación; críticos para voz y vídeo |

- Modulación: adaptar la señal al medio variando una portadora. Analógicas: AM (amplitud), FM (frecuencia), PM (fase). Digitales: ASK, FSK, PSK y QAM (amplitud y fase combinadas; 256-QAM o 1024-QAM en wifi moderno). OFDM reparte los datos en muchas subportadoras ortogonales (wifi, 4G, 5G, TDT); OFDMA asigna subportadoras a varios usuarios a la vez (Wi-Fi 6, 4G).
- Codificación digital en banda base: NRZ, Manchester (Ethernet 10 Mbit/s), 4B/5B, 8B/10B, PAM-4 (Ethernet de alta velocidad).

### 2. Multiplexación
| Técnica | Cómo comparte el medio | Uso |
| --- | --- | --- |
| FDM (por división de frecuencia) | Cada canal ocupa una banda de frecuencias distinta | Radio y televisión analógicas, ADSL |
| TDM (por división de tiempo) | Cada canal transmite en ranuras de tiempo; síncrona o estadística | Jerarquías PDH (E1 = 2 Mbit/s, 30 canales de voz) y SDH |
| WDM (por longitud de onda) | Varias longitudes de onda (colores) por una misma fibra; CWDM (pocas, separadas) y DWDM (muchas, muy juntas) | Redes troncales de fibra |
| CDMA (por división de código) | Cada señal se codifica con una secuencia de bits o chips propia; todas comparten la misma banda a la vez | 3G UMTS (W-CDMA), GPS |
| OFDMA | Subportadoras ortogonales asignadas a distintos usuarios | 4G, 5G y Wi-Fi 6 |

### 3. Medios de transmisión guiados
| Medio | Características | Datos clave |
| --- | --- | --- |
| Par trenzado UTP / FTP / STP | Pares de cobre trenzados para reducir interferencias; con o sin apantallar | Categorías: Cat 5e (1 Gbit/s, 100 MHz), Cat 6 (250 MHz; 10 Gbit/s hasta 55 m), Cat 6A (10 Gbit/s a 100 m, 500 MHz), Cat 7 y 7A (600 y 1000 MHz), Cat 8 (25 y 40 Gbit/s, 2000 MHz, hasta 30 m). Conector RJ45, salvo Cat 7 y 7A, que usan otros (como TERA) y que la TIA no reconoce: solo están en la norma ISO/IEC. Norma ANSI/TIA-568 e ISO/IEC 11801 |
| Coaxial | Conductor central, dieléctrico, malla y cubierta; más inmune al ruido | Televisión por cable (HFC, DOCSIS), antiguas redes 10BASE2 y 10BASE5 |
| Fibra multimodo | Núcleo grande (50 o 62,5 µm); varios modos de propagación (dispersión modal); fuente LED o VCSEL | Ventanas de 850 y 1300 nm; distancias de cientos de metros a 2 km; categorías OM1 a OM5 |
| Fibra monomodo | Núcleo muy fino (8-10 µm); un solo modo; láser | Ventanas de 1310 y 1550 nm; decenas a cientos de km; OS1 y OS2 |
| Fibra óptica plástica (POF) | Núcleo de plástico (polimetilmetacrilato, PMMA) mucho mayor que el de vidrio (alrededor de 1 mm), fácil de instalar | Corta distancia (decenas de metros): hogar, automoción |

- Ventajas de la fibra: enorme ancho de banda, baja atenuación, inmunidad a interferencias electromagnéticas, no radia (más segura), ligera. Inconvenientes: conectorización y empalmes más delicados y caros.
- Conectores de fibra: LC (el más habitual en centros de datos), SC, ST, MPO/MTP (multifibra para 40 y 100 Gbit/s). Transceptores enchufables: SFP (1 Gbit/s), SFP+ (10 Gbit/s), SFP28 (25 Gbit/s), QSFP+ (40 Gbit/s), QSFP28 (100 Gbit/s).
- FTTH (fibra hasta el hogar) con redes GPON y XGS-PON: un único hilo de fibra se reparte mediante divisores ópticos pasivos entre varios usuarios.
- Orden de los hilos en un RJ45. T568B: blanco-naranja, naranja, blanco-verde, azul, blanco-azul, verde, blanco-marrón, marrón. T568A: igual, pero intercambiando las parejas verde y naranja. Los dos extremos iguales: cable directo; uno de cada: cable cruzado, que hoy casi no hace falta porque los equipos lo detectan solos (Auto MDI-X).

### 4. Medios no guiados
- En los medios no guiados (inalámbricos) la señal se propaga por el aire o el vacío y hacen falta antenas para emitirla y captarla. Las antenas pueden ser omnidireccionales o direccionales.
- Radio: ondas que atraviesan obstáculos, omnidireccionales; bandas ISM (industrial, científica y médica; ICM en español): 2,4 GHz y 5,8 GHz, entre otras. El wifi usa 2,4, 5 y 6 GHz sin licencia, pero solo la parte alta de los 5 GHz (5.725-5.875 MHz) es ISM, y la de 6 GHz no lo es. Los 5 GHz tienen menor alcance que los 2,4 GHz.
- Microondas terrestres: enlaces punto a punto con visión directa entre antenas parabólicas.
- Satélite: geoestacionarios (GEO, a unos 35.786 km, latencia alta, alrededor de 250 ms por trayecto), de órbita media (MEO, como GPS y Galileo) y de órbita baja (LEO, como Starlink o OneWeb, menor latencia).
- Infrarrojos y luz visible (Li-Fi): corto alcance, no atraviesan paredes.
- Espectro radioeléctrico: bien de dominio público; en España lo gestiona el Ministerio para la Transformación Digital y de la Función Pública a través del Cuadro Nacional de Atribución de Frecuencias (CNAF, aprobado por la Orden TDF/732/2026, de 10 de julio), conforme a la Ley 11/2022, General de Telecomunicaciones.

### 5. Modos de comunicación y equipos
| Modo | Descripción | Ejemplo |
| --- | --- | --- |
| Símplex | Un solo sentido | Radiodifusión, TDT |
| Semidúplex (half-duplex) | Ambos sentidos, pero no a la vez | Walkie-talkie, Ethernet con hub, wifi clásico |
| Dúplex (full-duplex) | Ambos sentidos simultáneamente | Teléfono, Ethernet conmutada |
| Serie / paralelo | Un bit tras otro / varios bits a la vez por varias líneas | USB y SATA son serie; los antiguos puertos de impresora, paralelo |
| Asíncrona / síncrona | Sincroniza carácter a carácter con bits de inicio y parada / con una señal de reloj común y bloques | RS-232 asíncrona; enlaces SDH síncronos |

- Equipos terminales: ETD (equipo terminal de datos, DTE: ordenador, terminal) y ETCD (equipo terminal del circuito de datos, DCE: módem, que modula y demodula, o el ONT de la fibra).
- Equipos de interconexión por capa: repetidor y concentrador o hub (física), puente y conmutador o switch (enlace), router o encaminador (red) y pasarela o gateway (capas superiores: convierte protocolos). Se detallan en el tema IV.10.
- Centralitas: PBX tradicional e IP-PBX (Asterisk, centralitas en la nube); pasarelas VoIP para conectar con la red telefónica.

### 6. Redes de conmutación y de difusión
| Tipo | Funcionamiento | Ventajas e inconvenientes |
| --- | --- | --- |
| Conmutación de circuitos | Se establece un camino físico o lógico dedicado y exclusivo entre los extremos durante toda la comunicación (establecimiento, transferencia y liberación) | Retardo constante y garantizado; desaprovecha el canal en los silencios. Telefonía clásica (RTC/RTB, RDSI) |
| Conmutación de mensajes | El mensaje completo se almacena y reenvía en cada nodo | Uso eficiente pero gran retardo; histórica (télex) |
| Conmutación de paquetes por datagramas | Cada paquete se encamina de forma independiente; pueden llegar desordenados | Flexible y robusta: Internet (IP) |
| Conmutación de paquetes por circuito virtual | Se establece una ruta lógica y todos los paquetes la siguen, en orden | X.25, Frame Relay, ATM (celdas de 53 bytes) y MPLS |
| Redes de difusión | Un medio compartido: lo que transmite un equipo lo reciben todos y cada uno decide si es para él | Redes locales compartidas, wifi, satélite, radio y televisión; necesitan métodos de acceso al medio (CSMA/CD, CSMA/CA) |

- MPLS (Multiprotocol Label Switching): conmuta paquetes por etiquetas en lugar de por la dirección IP; permite ingeniería de tráfico, calidad de servicio y redes privadas virtuales de operador (VPN de capa 3).
- VPLS (Virtual Private LAN Service): servicio sobre MPLS que une redes Ethernet geográficamente dispersas como si compartieran un mismo dominio de difusión (VPN de capa 2 multipunto).
- SD-WAN: gestión centralizada por software de la red WAN que combina varios enlaces (MPLS, fibra, 4G/5G) eligiendo el camino según la aplicación.
- Por su extensión: PAN (personal), LAN (local), MAN (metropolitana), WAN (extensa). Por su titularidad: públicas y privadas. La Red SARA interconecta las Administraciones públicas españolas.

### 7. Comunicaciones móviles
| Generación | Tecnologías | Características |
| --- | --- | --- |
| 1G | AMPS, TACS, NMT | Analógica, solo voz |
| 2G | GSM (2,5G GPRS; 2,75G EDGE) | Digital, voz y SMS; TDMA; tarjeta SIM; conmutación de circuitos (GPRS añade paquetes) |
| 3G | UMTS (W-CDMA), HSPA (3,5G) | Datos móviles de banda ancha; CDMA |
| 4G | LTE y LTE-Advanced | Totalmente IP (voz con VoLTE), OFDMA; cientos de Mbit/s |
| 5G | 5G NR (New Radio): no autónomo (NSA, apoyado en 4G) y autónomo (SA) | Tres escenarios: eMBB (banda ancha mejorada), URLLC (comunicaciones ultrafiables y de baja latencia, ~1 ms) y mMTC (comunicaciones masivas de máquinas, IoT). Network slicing y edge computing |
| 6G | En estandarización (UIT IMT-2030) | Despliegue previsto hacia 2030 |

- Estructura celular: el territorio se divide en celdas con su estación base (BTS en 2G, Nodo B en 3G, eNodeB en 4G, gNodeB en 5G); la reutilización de frecuencias y el traspaso (handover) entre celdas permiten la movilidad. La itinerancia (roaming) permite usar redes de otros operadores.
- Dividendo digital: liberación de bandas de la televisión digital terrestre (TDT) para servicios móviles. El primero liberó la banda de 800 MHz (para 4G); el segundo, la de 700 MHz (694-790 MHz), para el 5G, completado en España en 2020.
- Bandas 5G en España: 700 MHz (cobertura), 3,5 GHz (3,4-3,8 GHz, la principal en capacidad) y 26 GHz (ondas milimétricas, muy alta capacidad y poco alcance).
- Organismos: UIT (Unión Internacional de Telecomunicaciones, organismo especializado de la ONU que regula las telecomunicaciones a nivel internacional), 3GPP (especifica GSM, UMTS, LTE y 5G), ETSI (normalización europea), IEEE (redes locales y personales), IETF (protocolos de Internet).

### 8. Redes inalámbricas de área local (wifi)
| Estándar IEEE | Nombre comercial | Bandas | Velocidad máxima teórica |
| --- | --- | --- | --- |
| 802.11b (1999) | Wi-Fi 1 | 2,4 GHz | 11 Mbit/s |
| 802.11a (1999) | Wi-Fi 2 | 5 GHz | 54 Mbit/s |
| 802.11g (2003) | Wi-Fi 3 | 2,4 GHz | 54 Mbit/s |
| 802.11n (2009) | Wi-Fi 4 | 2,4 y 5 GHz | 600 Mbit/s (MIMO) |
| 802.11ac (2013) | Wi-Fi 5 | 5 GHz | Unos 6,9 Gbit/s (MU-MIMO de bajada) |
| 802.11ax (2021) | Wi-Fi 6 y Wi-Fi 6E (en 6 GHz) | 2,4, 5 y 6 GHz | Unos 9,6 Gbit/s; OFDMA y TWT (ahorro de energía) |
| 802.11be (2024) | Wi-Fi 7 | 2,4, 5 y 6 GHz | Unos 46 Gbit/s (cifra divulgada, con 16 flujos; con 8 son unos 23); canales de 320 MHz, 4096-QAM y MLO (operación multienlace) |

- Componentes: estaciones (clientes), puntos de acceso (AP), controlador inalámbrico (WLC) en arquitecturas centralizadas, y SSID (nombre de la red). Modos: infraestructura (con AP) y ad hoc (entre clientes). Acceso al medio: CSMA/CA, con RTS/CTS opcional.
- Seguridad: WEP (RC4, roto, no usar), WPA (TKIP, transitorio), WPA2 (AES-CCMP; Personal con clave compartida PSK o Enterprise con 802.1X), WPA3 (2018): en modo Personal usa SAE (Simultaneous Authentication of Equals), que resiste los ataques de diccionario fuera de línea; en modo Enterprise usa 802.1X con un servidor RADIUS y EAP (EAP-TLS con certificados es el método más seguro, pero no el único) y ofrece un modo de 192 bits con GCMP-256. WPA3 obliga a proteger las tramas de gestión (PMF). Surgió, entre otros motivos, tras el ataque KRACK contra WPA2 (preguntado en 2019).
- WPS (Wi-Fi Protected Setup): conexión simplificada con PIN, botón (PBC), NFC o USB. El método PIN es vulnerable a fuerza bruta: debe desactivarse.
- Amenazas: punto de acceso falso o gemelo malvado (evil twin), desautenticación, escucha, wardriving. Medidas: WPA3 o WPA2-Enterprise, segmentar invitados, WIPS (sistema de prevención de intrusiones inalámbricas), y la guía CCN-STIC 816 (Seguridad en redes inalámbricas en el ENS).
- Portal cautivo: página web que controla el acceso de los usuarios a una red, normalmente inalámbrica y de invitados.
- Los nombres oficiales de la Wi-Fi Alliance empiezan en Wi-Fi 4. «Wi-Fi 1, 2 y 3» son una numeración informal hacia atrás: si preguntan por el nombre oficial de 802.11g, no lo tiene.
- Bandas de uso común en España: 2.400-2.483,5 MHz; 5.150-5.350 y 5.470-5.725 MHz, y, en la parte baja de los 6 GHz, 5.945-6.425 MHz (recogida en el CNAF de 2026). Las condiciones de cada tramo están en las tres líneas siguientes.
- 5 GHz (Decisión de Ejecución (UE) 2022/179; en España, nota UN-128 del CNAF, leída en la redacción de la Orden ETD/625/2023). 5.150-5.250 MHz: interiores, con 200 mW, y desde 2023 también un uso limitado al aire libre, sin antena exterior fija; se permite dentro de coches y autobuses, con 40 mW. 5.250-5.350 MHz: solo dentro de edificios (tampoco en vehículos), 200 mW, con DFS. 5.470-5.725 MHz: interior y exterior, hasta 1 W, con DFS. En los dos últimos tramos, sin control de potencia (TPC) el límite baja a la mitad (3 dB). La DFS (selección dinámica de frecuencia) evita interferir con los radares.
- 6 GHz, 5.945-6.425 MHz (Decisión de Ejecución (UE) 2021/1067; la Decisión (UE) 2025/913 sustituyó su anexo y mantiene estas potencias). Baja potencia en interiores (LPI): 23 dBm (200 mW), solo en interiores; vale en aviones y en trenes con ventanas metalizadas, pero no en coches. Muy baja potencia (VLP): 14 dBm (25 mW), dispositivos portátiles, en interiores y exteriores, pero no en drones.
- 2,4 GHz (nota UN-85 del CNAF de 2026): 100 mW (20 dBm) para las redes de área local. Las potencias son siempre p.i.r.e., es decir, contando la ganancia de la antena.
- SSID, nombre de la red; BSSID, la dirección MAC que identifica cada celda (BSS) de un punto de acceso; si el equipo emite varias redes, usa un BSSID para cada una; ESS, varios puntos de acceso con el mismo SSID entre los que el equipo se mueve (itinerancia).

### 9. Redes inalámbricas personales e IoT
| Tecnología | Datos clave |
| --- | --- |
| Bluetooth clásico (IEEE 802.15.1 en su origen) | Banda ISM de 2,4 GHz, 79 canales de 1 MHz con salto de frecuencia. Es una tecnología WPAN; su pila incluye los protocolos LMP y L2CAP. Piconet: un maestro y hasta 7 esclavos activos; scatternet: varias piconets interconectadas |
| Bluetooth Low Energy (BLE, desde 4.0) | Bajo consumo; 40 canales de 2 MHz (3 de anuncio primario: 37, 38 y 39). Bluetooth 5.0 añadió el anuncio extendido (extended advertising), que aprovecha los 40 canales (3 primarios y 37 secundarios; preguntado), y mayor alcance y velocidad |
| Zigbee (IEEE 802.15.4) | Bajo consumo y baja velocidad; redes en malla para domótica |
| Thread y Matter | Malla IPv6 sobre 802.15.4 / estándar de interoperabilidad del hogar conectado |
| NFC | Campo cercano (unos centímetros) a 13,56 MHz; pagos y emparejamiento |
| RFID | Identificación por radiofrecuencia con etiquetas pasivas o activas |
| LPWAN (redes de área amplia de baja potencia) | Largo alcance y muy bajo consumo para IoT: LoRaWAN, Sigfox, NB-IoT y LTE-M. Bluetooth LE NO es LPWAN (es de corto alcance) |

### 10. Voz sobre IP y comunicaciones unificadas
| Protocolo | Función | Datos clave |
| --- | --- | --- |
| SIP (RFC 3261) | Señalización: establecer, modificar y terminar sesiones multimedia; textual, similar a HTTP | Puerto 5060 en UDP y TCP; 5061 con TLS (SIPS). Mensajes INVITE, ACK, BYE, REGISTER, CANCEL, OPTIONS |
| H.323 (UIT-T) | Familia de protocolos para comunicación multimedia sobre redes de paquetes | H.225 (señalización y registro con el gatekeeper), H.245 (protocolo de control para la comunicación multimedia: negocia capacidades y canales) |
| RTP y RTCP (RFC 3550) | Transporte de la voz y el vídeo en tiempo real (sobre UDP) y su control de calidad | — |
| SRTP | RTP cifrado | — |
| MGCP y H.248/Megaco | Control de pasarelas de medios | — |
| SDP | Describe la sesión (códecs, puertos) dentro de SIP | — |
| IAX2 | Protocolo de Asterisk entre centralitas | — |

- Códecs de voz: G.711 (64 kbit/s, sin compresión), G.729 (8 kbit/s), G.722 (banda ancha) y Opus.
- Problema del NAT: SIP transporta direcciones IP privadas dentro de sus mensajes y los flujos RTP usan puertos dinámicos, de modo que a través de NAT la llamada se corta, se congela o se oye en un solo sentido; con usuarios internos no ocurre. Soluciones: STUN, TURN, ICE, SIP ALG o un SBC (Session Border Controller).
- Comunicaciones unificadas: integran voz, vídeo, mensajería, presencia y colaboración (Teams, Webex). WebRTC permite comunicaciones en tiempo real desde el navegador.
- Protocolos que NO son de telefonía IP: NetCDF (formato de datos científicos), SNMP, FTP.

### 11. Cálculos resueltos de transmisión
Son pocas fórmulas y se resuelven a mano si dominas las potencias de 2 y los decibelios. Conviene fijar primero las unidades: B en hercios, C en bit/s y S/N en veces, no en dB.

| Problema | Cálculo | Resultado |
| --- | --- | --- |
| Nyquist: canal sin ruido de 4 kHz con 16 niveles | C = 2 · 4.000 · log₂16 = 8.000 · 4 | 32 kbit/s |
| Shannon: línea telefónica de 3.100 Hz con S/N de 30 dB | 30 dB = 1.000 veces; C = 3.100 · log₂(1.001) ≈ 3.100 · 9,97 | Unos 30,9 kbit/s |
| Baudios: 2.400 baudios con 16-QAM | log₂16 = 4 bits por símbolo; 2.400 · 4 | 9.600 bit/s |
| Digitalizar una voz: 8.000 muestras/s de 8 bits | 8.000 · 8 | 64 kbit/s (G.711) |
| E1: 32 canales de 64 kbit/s (30 de voz) | 32 · 64 | 2.048 kbit/s |
| Presupuesto óptico: 20 km a 0,35 dB/km, 4 conectores de 0,5 dB y 2 empalmes de 0,1 dB | 7 + 2 + 0,2 | 9,2 dB de pérdida |
| Latencia GEO: subida y bajada a 35.786 km | 2 · 35.786 / 300.000 | Unos 240 ms por sentido |
| Longitud de onda de 2,4 GHz | λ = c / f = 300.000.000 / 2.400.000.000 | 12,5 cm |

- Decibelios de potencia: dB = 10 · log₁₀(P1/P2). Memoriza: 3 dB es el doble, 10 dB es 10 veces, 20 dB es 100 veces y 30 dB es 1.000 veces; con signo negativo, la mitad, la décima parte…
- Pérdida en espacio libre: al duplicar la distancia, o la frecuencia, se pierden 6 dB más (la cuarta parte de la potencia). De 2,4 a 5,6 GHz son unos 7,4 dB: por eso los 5 GHz llegan menos lejos.
- Los decibelios se SUMAN: 23 dB = 10 + 10 + 3, que son 10 · 10 · 2 = 200 veces.
- dBm es potencia absoluta respecto a 1 mW: 0 dBm = 1 mW, 20 dBm = 100 mW y 30 dBm = 1 W. Ejemplo: 20 dBm emitidos menos 80 dB de pérdidas dan −60 dBm en el receptor.
- Presupuesto de potencia: si el transmisor emite 0 dBm, se pierden 9,2 dB y el receptor necesita −20 dBm como mínimo, llegan −9,2 dBm y el margen es de 10,8 dB.
- Bits por símbolo: BPSK 1, QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10 y 4096-QAM 12. Pasar de 1024-QAM (Wi-Fi 6) a 4096-QAM (Wi-Fi 7) mejora un 20 % por símbolo, no lo multiplica por 4.
- Teorema de muestreo: para reconstruir una señal hay que muestrear al menos al DOBLE de su frecuencia máxima. La voz telefónica llega a 4 kHz, de ahí las 8.000 muestras por segundo.
- Nyquist limita por el número de niveles; Shannon, por el ruido. Si se dan los dos datos, manda el MENOR de los dos resultados.
- Canales de 2,4 GHz: los de 20 MHz están separados 5 MHz, así que solo 1, 6 y 11 quedan sin solaparse. Con canales de 40 MHz no caben ni dos en la práctica: en 2,4 GHz usa siempre 20 MHz.
- Caso: 60 llamadas simultáneas con G.711. Cada una ocupa unos 87 kbit/s por sentido en Ethernet contando cabeceras, no 64: 60 · 87 ≈ 5,2 Mbit/s. Con G.729, unos 31 kbit/s: 1,9 Mbit/s.

### 12. Cómo lo pregunta el tribunal
- Datos concretos: longitudes de onda de la fibra monomodo (1310 y 1550 nm), categoría de cable para una velocidad (Cat 6A para 10 Gbit/s a 100 m y 500 MHz; Cat 8 para 25 a 40 Gbit/s), nombre comercial de cada 802.11 (Wi-Fi 6 = 802.11ax; 802.11be funciona en 2,4, 5 y 6 GHz; en 2023 el tribunal no contó 802.11ax, aunque su variante Wi-Fi 6E también llega a 6 GHz), canales de BLE, puerto de SIP, banda del segundo dividendo digital (700 MHz).
- Definiciones: atenuación, conmutación de circuitos, scatternet, VPLS, CDMA, medios no guiados, UIT.
- Supuesto: wifi para profesores con WPA3-Enterprise (RADIUS y EAP-TLS), cortes de VoIP con el exterior por NAT, elección de estándar wifi o de cableado.

### Trampas típicas del tribunal INAP
- Bluetooth trabaja en la banda ISM de 2,4 GHz, no en la de 5 GHz.
- Bluetooth LE no es una tecnología LPWAN; LoRaWAN, Sigfox, NB-IoT y LTE-M sí.
- La fibra plástica (POF) tiene un núcleo MAYOR que la de vidrio, no menor.
- Fibra monomodo: 1310 y 1550 nm; multimodo: 850 y 1300 nm.
- WEP es menos seguro que WPA2; WPA3 es el más seguro.
- Wi-Fi 6 es 802.11ax; Wi-Fi 5 es 802.11ac; Wi-Fi 7 es 802.11be.
- El segundo dividendo digital liberó la banda de 700 MHz (el primero, la de 800 MHz).
- SIP usa el puerto 5060 tanto en UDP como en TCP (5061 con TLS).
- H.245 es el protocolo de control de la comunicación multimedia; H.225, el de señalización.
- La pérdida de energía con la distancia es la atenuación, no la distorsión.
- La conmutación de circuitos reserva un camino exclusivo; la de paquetes comparte los enlaces.
- Una scatternet es un grupo de piconets.
- El organismo de la ONU para las telecomunicaciones es la UIT (ITU), no el IEEE ni el IETF.
- WPA3-Enterprise necesita RADIUS (802.1X), no una clave compartida.
- 3 dB es el doble de potencia y 10 dB, diez veces: los decibelios se suman, las veces se multiplican.
- En la fórmula de Shannon, S/N va en veces, no en dB: 30 dB son 1.000.
- Baudios no es bit/s: hay que multiplicar por los bits de cada símbolo.
- Cat 7 y 7A no usan RJ45 ni dan 25 o 40 Gbit/s: para eso hace falta Cat 8 (hasta 30 m).
- En Europa, Wi-Fi 6E y 7 solo usan la parte baja de los 6 GHz (5.945-6.425 MHz).
- En 5 GHz, el exterior con más potencia (1 W) está en 5.470-5.725 MHz; 5.250-5.350 MHz es solo para interiores.

### Flashcards de memorización rápida
- **P:** Medios guiados y no guiados **R:** Guiados: par trenzado, coaxial y fibra. No guiados: radio, microondas, satélite e infrarrojos (necesitan antenas).
- **P:** Atenuación **R:** Pérdida de energía de la señal a medida que se propaga.
- **P:** Teorema de Shannon **R:** C = B·log₂(1 + S/N): capacidad máxima de un canal con ruido.
- **P:** Ventanas de la fibra monomodo **R:** 1310 y 1550 nm.
- **P:** Categoría para 10 Gbit/s a 100 m **R:** Cat 6A (500 MHz).
- **P:** Conmutación de circuitos **R:** Camino dedicado y exclusivo entre los extremos durante toda la comunicación.
- **P:** VPLS **R:** Une redes Ethernet dispersas sobre MPLS como un mismo dominio de difusión.
- **P:** CDMA **R:** Cada señal usa una secuencia de chips propia y todas comparten la misma banda.
- **P:** Wi-Fi 6 y Wi-Fi 7 **R:** 802.11ax y 802.11be (este último en 2,4, 5 y 6 GHz).
- **P:** Métodos de WPS **R:** PIN, botón (PBC), NFC y USB.
- **P:** Scatternet **R:** Grupo de piconets Bluetooth interconectadas.
- **P:** Tecnologías LPWAN **R:** LoRaWAN, Sigfox, NB-IoT y LTE-M.
- **P:** Banda del segundo dividendo digital **R:** 700 MHz (para el 5G).
- **P:** Puerto de SIP **R:** 5060 en UDP y TCP (5061 con TLS).
- **P:** Escenarios del 5G **R:** eMBB, URLLC y mMTC.
- **P:** S/N de 30 dB, en veces **R:** 1.000 veces (10^(30/10)).
- **P:** Bits por símbolo de 64-QAM y 256-QAM **R:** 6 y 8 (log₂ del número de estados).
- **P:** Potencia de 0 dBm, 20 dBm y 30 dBm **R:** 1 mW, 100 mW y 1 W.
- **P:** Banda de 6 GHz para wifi en España **R:** 5.945-6.425 MHz.
- **P:** Potencia máxima del wifi en 2,4 GHz y en 5.470-5.725 MHz **R:** 100 mW en 2,4 GHz y 1 W en 5.470-5.725 MHz (p.i.r.e.).
- **P:** ¿Qué son SSID y BSSID? **R:** SSID: el nombre de la red wifi. BSSID: la dirección MAC que identifica cada celda (BSS) de un punto de acceso.

### Preguntas oficiales reales INAP 2019-2025 (25 preguntas)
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
17. **[2025]** ¿Cómo se denomina a la degradación de la señal que consiste en la pérdida de energía de la misma a medida que se propaga por el medio de transmisión?
   - **Respuesta correcta:** Atenuación.
   - **Clave:** La atenuación es la pérdida de energía de la señal con la distancia; se compensa con repetidores o amplificadores. La diafonía es la interferencia entre pares cercanos.
18. **[2025]** ¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?
   - **Respuesta correcta:** 40 canales.
   - **Clave:** Bluetooth LE usa 40 canales de 2 MHz: 3 primarios de anuncio y 37 de datos. Con Extended Advertising (Bluetooth 5.0), los 37 canales de datos también se usan como canales secundarios de anuncio, así que se emplean los 40.
19. **[2024]** El fenómeno que se produce cuando la señal eléctrica transmitida por un par induce corrientes en otros pares vecinos, se conoce como:
   - **Respuesta correcta:** Diafonía.
   - **Clave:** La diafonía (crosstalk) es la interferencia que induce la señal de un par en los pares cercanos; se reduce con el trenzado y el apantallamiento.
20. **[2024]** La norma IEEE 802.11 se refiere a:
   - **Respuesta correcta:** Redes inalámbricas.
   - **Clave:** IEEE 802.11 son las redes de área local inalámbricas (Wi-Fi). 802.16 es WiMAX (redes metropolitanas inalámbricas).
21. **[2022]** ¿Cuál de estos tipos de cable NO ofrece ningún tipo de apantallamiento?
   - **Respuesta correcta:** UTP
   - **Clave:** UTP (Unshielded Twisted Pair) no tiene ningún apantallamiento. FTP tiene una lámina general y STP apantalla cada par.
22. **[2019]** Sobre redes inalámbricas, indique cuál de las siguientes afirmaciones es INCORRECTA:
   - **Respuesta correcta:** La seguridad del protocolo WEP es superior a la del protocolo WPA2.
   - **Clave:** La afirmación incorrecta es la b): WEP es mucho menos seguro que WPA2 y se rompe en minutos. Lo demás es cierto: la banda de 5 GHz tiene menos alcance y los 2,4 GHz comparten espectro con Bluetooth.
23. **[2019]** El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE:
   - **Respuesta correcta:** 802.11ax
   - **Clave:** Wi-Fi 6 es el estándar IEEE 802.11ax. Wi-Fi 5 es 802.11ac y Wi-Fi 7, 802.11be.
24. **[2018]** Indique qué longitudes de onda son las apropiadas para utilizar con fibra monomodo:
   - **Respuesta correcta:** 1310 y 1550 nm.
   - **Clave:** La fibra monomodo trabaja en las segunda y tercera ventanas (1310 y 1550 nm). La multimodo usa sobre todo 850 y 1300 nm.
25. **[2018]** Señale la respuesta INCORRECTA en relación con la tecnología Bluetooth:
   - **Respuesta correcta:** Los sistemas Bluetooth operan en la banda ISM de los 5 GHz.
   - **Clave:** La afirmación incorrecta es la d): Bluetooth opera en la banda ISM de 2,4 GHz, no en la de 5 GHz.

## Tema IV.7: El modelo TCP/IP y el modelo de referencia OSI de ISO; protocolos TCP/IP

Es el tema más preguntado del Bloque IV: 68 de las 1.072 preguntas oficiales (sin contar las repetidas) de 2018 a 2025, entre la primera parte y los supuestos. Cubre los conceptos de las arquitecturas por capas (servicio, protocolo, interfaz, SAP, PDU y primitivas); el modelo OSI capa a capa; la arquitectura TCP/IP y su comparación con OSI; Ethernet y ARP; la cabecera IPv4 y la fragmentación; el direccionamiento IPv4 (clases, direcciones especiales, CIDR, VLSM y agregación) con ejercicios resueltos de subredes para el supuesto; ICMP y las herramientas de diagnóstico; el encaminamiento (RIP, OSPF, EIGRP, IS-IS y BGP) y NAT; TCP en detalle (cabecera, estados, control de flujo y de congestión), UDP, SCTP y QUIC; los puertos imprescindibles; un repaso de los protocolos de aplicación, e IPv6 completo (formato, tipos, cabecera, NDP, SLAAC y transición).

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
- Trucos del examen: «subredes de al menos N hosts» → busca 2^h − 2 ≥ N; «al menos N subredes» → 2^s ≥ N. Comprueba que la dirección de red sea múltiplo del salto: 10.30.20.0/22 es una red válida, porque 20 es múltiplo de 4; 10.30.22.0/22 no lo es (22 no es múltiplo de 4): es un equipo de la red 10.30.20.0/22.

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

- Ver si un puerto está a la escucha en Linux: ss -ltnp o lsof -i :777 (preguntado). Ruta persistente en Solaris: route -p add -net 10.0.5.0/24 -gateway 10.0.5.150 (preguntado); en Windows también es -p.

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
| Locales únicas (ULA) | fc00::/7 (se usa fd00::/8) | Equivalentes a las privadas de IPv4 y no se enrutan en internet |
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
- fe80::/10 es de enlace local y fc00::/7 son las locales únicas (ULA, Unique Local Address). Las «site-local» fec0::/10 están obsoletas.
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
- **P:** Campos Traffic Class y Flow Label de IPv6: tamaño y función **R:** Traffic Class: 8 bits, equivale al DSCP + ECN de IPv4. Flow Label: 20 bits, es el campo nuevo e identifica un flujo. La cabecera es fija, de 40 bytes.
- **P:** Mensajes NDP (ICMPv6) **R:** 133 RS, 134 RA, 135 NS, 136 NA y 137 Redirect.
- **P:** Prefijos IPv6 de enlace local, ULA, multicast y documentación **R:** fe80::/10, fc00::/7, ff00::/8 y 2001:db8::/32.
- **P:** MTU mínima de IPv6 **R:** 1280 bytes.

### Preguntas oficiales reales INAP 2019-2025 (37 preguntas)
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
22. **[2025]** Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?
   - **Respuesta correcta:** Capa de presentación.
   - **Clave:** La capa de presentación (6) negocia la sintaxis de transferencia y transforma los datos: codificación, cifrado y compresión.
23. **[2025]** En el saludo de tres vías (Three-way handshake) de TCP, ¿qué flag o flags se activan en el segundo paso?
   - **Respuesta correcta:** SYN y ACK.
   - **Clave:** Saludo de tres vías: el cliente envía SYN, el servidor responde con SYN+ACK y el cliente confirma con ACK.
24. **[2025]** Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?
   - **Respuesta correcta:** Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.
   - **Clave:** El campo Hop Limit de IPv6 (equivalente al TTL de IPv4) se decrementa en cada salto y el paquete se descarta al llegar a 0.
25. **[2024]** ¿Qué mecanismo de solución a bucles de enrutamiento consiste en implementar un temporizador para que la distancia al destino deje de ser infinita y, en caso de que expirado el temporizador la distancia siga siendo infinita, eliminar la ruta de la tabla de enrutamiento?
   - **Respuesta correcta:** Hold down.
   - **Clave:** El temporizador de retención (hold down) congela durante un tiempo una ruta que se ha marcado como inalcanzable, para que no se acepten actualizaciones antiguas y se eviten bucles. Split horizon, poison reverse y triggered updates son otros mecanismos.
26. **[2024]** ¿Qué puerto utiliza Telnet?
   - **Respuesta correcta:** 23
   - **Clave:** Telnet usa el puerto TCP 23. El 21 y el 20 son FTP y el 25, SMTP.
27. **[2024]** Indique la respuesta INCORRECTA:
   - **Respuesta correcta:** La capa de acceso de red del modelo TCP/IP se corresponde con la capa de red del modelo OSI.
   - **Clave:** La afirmación incorrecta es la b): la capa de acceso a red de TCP/IP corresponde a las capas física y de enlace de OSI. La capa de red de OSI corresponde a la capa de Internet.
28. **[2024]** Relativa al direccionamiento IPv4, indique la respuesta INCORRECTA:
   - **Respuesta correcta:** Las direcciones 192.168.123.71 y 192.168.123.133 con máscara de subred 255.255.255.192 se encuentran en la misma red.
   - **Clave:** Con máscara 255.255.255.192 (/26), 192.168.123.71 pertenece a la red .64 (64-127) y 192.168.123.133 a la red .128 (128-191). Están en redes distintas.
29. **[2024]** Sobre el protocolo RSVP, es correcto decir:
   - **Respuesta correcta:** Desarrollado en la RFC 2205, es un protocolo de configuración de reserva de recursos diseñado para servicios integrados de Internet.
   - **Clave:** RSVP (RFC 2205) reserva recursos de red para el modelo de Servicios Integrados (IntServ). La a) describe SDP, la b) RTSP 2.0 y la d) SAP.
30. **[2022]** ¿Cuál de los siguientes NO es un protocolo de nivel de Red (OSI nivel 3)?
   - **Respuesta correcta:** FTP
   - **Clave:** FTP es un protocolo de aplicación (nivel 7). RIP y BGP son protocolos de encaminamiento y ARP se asocia al nivel de red, aunque se sitúa entre el 2 y el 3.
31. **[2022]** ¿Cuál es la el prefijo de dirección de Multicast en IPv6?
   - **Respuesta correcta:** FF00::/8
   - **Clave:** FF00::/8 son las direcciones multicast de IPv6. ::1/128 es loopback, FC00::/7 las direcciones únicas locales y 224.0.0.0/4 es el multicast de IPv4.
32. **[2022]** Señale cuál es el valor del campo Tipo del protocolo ICMPv6 cuyo mensaje de error es "Paquete demasiado Grande":
   - **Respuesta correcta:** 2
   - **Clave:** En ICMPv6, el tipo 2 es «Packet Too Big» y es clave para el descubrimiento de la MTU de la ruta. El 1 es destino inalcanzable, el 3 tiempo excedido y el 4, problema de parámetros.
33. **[2019]** ¿Cuál de los siguientes es un protocolo de nivel de transporte de TCP/IP?
   - **Respuesta correcta:** UDP
   - **Clave:** UDP es un protocolo de transporte, como TCP. SMTP y FTP son de aplicación y ARP, de acceso a red o enlace.
34. **[2019]** El orden ascendente que siguen las capas del modelo OSI es:
   - **Respuesta correcta:** Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.
   - **Clave:** De abajo arriba, las capas OSI son física, enlace, red, transporte, sesión, presentación y aplicación.
35. **[2018]** En IPv6, el campo "Clase de Tráfico" tiene un tamaño de:
   - **Respuesta correcta:** 8 bits.
   - **Clave:** En la cabecera IPv6, Traffic Class ocupa 8 bits (DSCP + ECN) y Flow Label, 20 bits.
36. **[2018]** Según el modelo OSI, ¿en qué capa quedaría encuadrado el protocolo RPC?
   - **Respuesta correcta:** Capa sesión.
   - **Clave:** RPC (llamada a procedimiento remoto) se encuadra en la capa de sesión del modelo OSI.
37. **[2018]** Indique cuál de las siguientes direcciones IPv4 es una dirección IP clase B asignable:
   - **Respuesta correcta:** 183.45.33.12
   - **Clave:** La clase B va de 128 a 191 en el primer octeto, así que 183.45.33.12 es clase B y pública. 10.x es clase A, 192.168.x es clase C privada y 172.16.256.22 no es válida porque 256 supera 255.

## Tema IV.8: Internet: arquitectura de red, origen, evolución y estado actual. Principales servicios. Protocolos HTTP, HTTPS y SSL/TLS

Tema muy preguntado y con respuestas memorizables: códigos de estado HTTP, métodos seguros e idempotentes, puertos, novedades de HTTP/2 y HTTP/3, mensajes del handshake de TLS 1.3 y versiones que recomienda el CCN. Repasa el origen y la evolución de Internet y su gobernanza (IETF, ICANN, W3C), la arquitectura (TCP/IP, sistemas autónomos, BGP, IXP), los servicios principales (DNS, web, correo, transferencia de ficheros, acceso remoto, proxy y CDN), el protocolo HTTP en detalle (versiones, métodos, códigos, cabeceras y cookies) y la seguridad con HTTPS y SSL/TLS (certificados X.509, handshake, configuración segura).

### Ideas clave para el examen
- Origen: ARPANET (1969, Departamento de Defensa de EE. UU.); paso a TCP/IP el 1 de enero de 1983; la web (WWW) la crea Tim Berners-Lee en el CERN (1989-1991) con HTML, HTTP y URL.
- Gobernanza: IETF crea los estándares de Internet (RFC); IAB supervisa la arquitectura; ISOC los acoge; ICANN e IANA coordinan nombres de dominio, direcciones IP y números de protocolo; los RIR (en Europa, RIPE NCC) reparten las direcciones; el W3C estandariza la web (HTML, CSS, accesibilidad).
- Puertos: HTTP 80, HTTPS 443, FTP 21 (control) y 20 (datos en modo activo), SSH y SFTP 22, Telnet 23, SMTP 25, DNS 53, POP3 110, IMAP 143, LDAP 389, IMAPS 993, POP3S 995.
- Métodos HTTP: seguros (no modifican el estado) GET, HEAD, OPTIONS y TRACE; idempotentes además PUT y DELETE (repetirlos deja el mismo resultado); POST y PATCH no son ni seguros ni idempotentes. PUT es idempotente pero NO seguro.
- Códigos de estado: 1xx informativos, 2xx éxito (200, 201, 204), 3xx redirecciones (301, 302, 304), 4xx error del cliente (400, 401 no autenticado, 403 prohibido: sin autorización, 404, 429) y 5xx error del servidor (500, 502, 503 servicio no disponible, 504).
- HTTP/2 (2015): binario (no textual), multiplexación de flujos en una sola conexión TCP, compresión de cabeceras HPACK y server push. HTTP/3 (2022): sobre QUIC (UDP), sin bloqueo de cabeza de línea y con TLS 1.3 integrado.
- TLS 1.3 (2018, RFC 8446; desde julio de 2026, RFC 9846) es la última versión: handshake en 1-RTT (y 0-RTT al reanudar), solo cifrados AEAD y secreto perfecto hacia adelante (ECDHE). El cliente inicia con ClientHello; el servidor responde con ServerHello. HelloRequest ya NO existe en TLS 1.3.
- CCN-CERT: TLS mínimo 1.2 y recomendado 1.3; mantener el puerto 80 abierto solo para redirigir automáticamente a HTTPS y aplicar HSTS.
- Un certificado X.509 contiene la clave PÚBLICA del sitio (nunca la privada), el sujeto, el emisor (la autoridad de certificación), el periodo de validez, el número de serie y la firma de la CA.

### Normativa y referencias oficiales
- RFC 9110: semántica de HTTP (métodos, códigos de estado, cabeceras) (https://www.rfc-editor.org/rfc/rfc9110)
- RFC 9112, 9113 y 9114: HTTP/1.1, HTTP/2 y HTTP/3 (https://www.rfc-editor.org/rfc/rfc9114)
- RFC 9000: QUIC, transporte multiplexado y seguro sobre UDP (https://www.rfc-editor.org/rfc/rfc9000)
- RFC 8446: TLS 1.3 (https://www.rfc-editor.org/rfc/rfc8446)
- RFC 8996: retirada de TLS 1.0 y TLS 1.1 (https://www.rfc-editor.org/rfc/rfc8996)
- RFC 6797: HSTS (HTTP Strict Transport Security) (https://www.rfc-editor.org/rfc/rfc6797)
- Guía CCN-STIC 807: criptología de empleo en el ENS (https://www.ccn-cert.cni.es/es/series-ccn-stic/800-guia-esquema-nacional-de-seguridad.html)
- Real Decreto 311/2022, Esquema Nacional de Seguridad (https://www.boe.es/eli/es/rd/2022/05/03/311/con)

### 1. Origen y evolución de Internet
| Fecha | Hito |
| --- | --- |
| 1969 | ARPANET, red de la agencia ARPA del Departamento de Defensa de EE. UU., conecta 4 nodos con conmutación de paquetes |
| 1971-1973 | Primer correo electrónico (Ray Tomlinson, uso de la @); Cerf y Kahn diseñan TCP/IP |
| 1 de enero de 1983 | ARPANET adopta oficialmente TCP/IP; se separa MILNET para uso militar |
| 1983 | Nace el DNS (Paul Mockapetris, RFC 882 y 883) |
| 1986 | NSFNET, red troncal académica |
| 1989-1991 | Tim Berners-Lee crea la World Wide Web en el CERN (HTML, HTTP, URL y el primer navegador y servidor) |
| 1993 | Navegador Mosaic; la web se populariza. 1994: nace el W3C |
| 1998 | Se crea ICANN; se publica IPv6 (hoy RFC 8200) |
| 2000 en adelante | Banda ancha (ADSL, cable, fibra), web 2.0, móviles, nube, Internet de las cosas |
| 2011 | IANA agota el último bloque de direcciones IPv4 libre |
| 2015-2022 | HTTP/2 (2015), TLS 1.3 (2018), QUIC y HTTP/3 (2021-2022) |

- Estado actual: unos 6.300 millones de usuarios, el 76 % de la población mundial (UIT, 2026), mayoría de tráfico desde móviles y de vídeo, cifrado HTTPS generalizado, despliegue progresivo de IPv6, concentración en grandes plataformas y CDN, y retos de neutralidad de la red, privacidad y ciberseguridad.
- En España, la red académica es RedIRIS y la red de las Administraciones públicas es la Red SARA, conectada con la red europea TESTA-ng; el registro de dominios .es lo gestiona Red.es.

### 2. Gobernanza y organismos de Internet
| Organismo | Función |
| --- | --- |
| IETF (Internet Engineering Task Force) | Organismo abierto que crea los estándares técnicos de Internet, publicados como RFC (Request for Comments) |
| IESG e IAB | Dirección del proceso de estándares del IETF / supervisión de la arquitectura de Internet |
| ISOC (Internet Society) | Asociación que da cobertura organizativa al IETF y promueve Internet |
| IRTF | Investigación a largo plazo |
| ICANN | Coordina el sistema de nombres de dominio (DNS raíz, dominios de primer nivel) y las direcciones IP |
| IANA | Funciones técnicas: asigna bloques de direcciones a los RIR, números de puerto y de protocolo, y gestiona la zona raíz |
| RIR (registros regionales) | Reparten direcciones IP y números de sistema autónomo: RIPE NCC (Europa, Oriente Medio), ARIN, LACNIC, APNIC, AFRINIC |
| W3C (World Wide Web Consortium) | Estándares de la web: CSS, XML, SVG, WCAG (accesibilidad) y HTML. Desde 2019 el texto vivo de HTML lo mantiene el WHATWG en colaboración con el W3C; en el examen se sigue asociando HTML al W3C |
| UIT, IEEE, ISO | Normalización de telecomunicaciones, redes locales y estándares generales |

### 3. Arquitectura de Internet
- Internet es una red de redes que usa la pila TCP/IP: capa de acceso a la red (Ethernet, wifi, 4G/5G), capa de Internet (IP, ICMP), capa de transporte (TCP, orientado a conexión y fiable; UDP, sin conexión; QUIC, sobre UDP) y capa de aplicación (HTTP, DNS, SMTP…). Principio extremo a extremo: la inteligencia está en los extremos y la red solo encamina.
- Sistemas autónomos (AS): redes bajo una misma administración con un número ASN. Entre ellos se encamina con BGP (Border Gateway Protocol, el protocolo de enrutamiento exterior de Internet); dentro de cada uno, con OSPF o IS-IS.
- Jerarquía de proveedores: operadores de nivel 1 (tier 1, red troncal mundial), de nivel 2 y de acceso (ISP). Se conectan mediante tránsito (pagado) o intercambio de tráfico (peering), a menudo en puntos neutros (IXP; en España, ESpanix y DE-CIX Madrid).
- Direccionamiento: IPv4 (32 bits, agotado; se alarga con NAT y direcciones privadas RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) e IPv6 (128 bits, notación hexadecimal, autoconfiguración SLAAC, sin difusiones). Detalles en el tema IV.7.
- Modelo cliente-servidor frente a P2P (entre iguales). Hoy predominan la nube, las CDN (redes de distribución de contenidos que sirven copias desde servidores cercanos al usuario) y la computación en el borde (edge).

### 4. Principales servicios de Internet
| Servicio | Protocolos y puertos | Notas |
| --- | --- | --- |
| Resolución de nombres | DNS (53 UDP; TCP para respuestas grandes y transferencias de zona). DoH (DNS sobre HTTPS, 443) y DoT (DNS sobre TLS, 853) | Traduce nombres legibles por personas en direcciones IP que procesan las máquinas. Jerarquía: raíz, dominios de primer nivel (TLD: .es, .com), segundo nivel y subdominios. DNSSEC firma las respuestas |
| Web | HTTP (80), HTTPS (443) | Servidores Apache, Nginx, IIS; navegadores |
| Correo electrónico | SMTP (25, 587 envío con autenticación, 465 SMTPS), POP3 (110/995), IMAP (143/993) | Detalle en el tema IV.3 |
| Transferencia de ficheros | FTP (21 control, 20 datos en modo activo), FTPS (FTP sobre TLS: 990 implícito o 21 con AUTH TLS explícito), SFTP (sobre SSH, 22), SCP | FTP transfiere en ASCII (texto plano, adapta los saltos de línea) o binario (imágenes, ejecutables, comprimidos). Modo activo (el servidor abre la conexión de datos) y pasivo (la abre el cliente; mejor con cortafuegos) |
| Acceso remoto | SSH (22), Telnet (23, sin cifrar: no usar), RDP (3389) | — |
| Proxy y caché | Squid (proxy-caché que soporta HTTP, HTTP/2 y HTTPS), Varnish (acelerador inverso) | Proxy directo (de los clientes hacia Internet: filtrado y caché) y proxy inverso (delante de los servidores: balanceo, TLS, WAF) |
| Otros | NTP (123), LDAP (389), mensajería instantánea, videoconferencia (WebRTC), streaming | — |

- Registros DNS: A (IPv4), AAAA (IPv6), CNAME (alias), MX (servidor de correo), NS (servidores de nombres de la zona), PTR (resolución inversa), SOA (inicio de autoridad: información básica de la zona, servidor primario, correo del responsable, número de serie y temporizadores), TXT (texto; SPF, DKIM, DMARC), SRV (servicios), CAA (qué CA puede emitir certificados para el dominio).
- Comandos: nslookup y dig para consultar DNS; ipconfig /flushdns (Windows) para vaciar la caché DNS; ipconfig /displaydns para verla; en Linux con systemd, resolvectl flush-caches.
- SFTP frente a FTPS: SFTP es un protocolo distinto que funciona sobre SSH por un único puerto (22); FTPS es el FTP de siempre protegido con TLS y usa varios puertos. AMBOS admiten autenticación con usuario y contraseña y con claves o certificados: es falso que SFTP use solo certificados y FTPS solo contraseña.
- Servidores raíz del DNS: 13 identidades, de la A a la M (a.root-servers.net…), repartidas por el mundo en muchas copias mediante anycast. Dominios con ñ o tildes (IDN): se traducen a ASCII con Punycode; español.es es xn--espaol-zwa.es.
- Dominios de tercer nivel bajo .es: .com.es (cualquier actividad), .nom.es (solo personas físicas) y .org.es (entidades sin ánimo de lucro) se asignan sin verificación previa; .gob.es (organismos públicos) y .edu.es (enseñanza o investigación) la exigen.
- WebDAV: extensión de HTTP para editar ficheros en remoto; añade métodos como PROPFIND, MKCOL, COPY, MOVE y LOCK. RSS y Atom: canales de novedades en XML. robots.txt: indica a los buscadores qué no deben rastrear; no protege nada. sitemap.xml: lista las páginas que sí conviene indexar.
- Web semántica: RDF describe datos como tripletas (sujeto, predicado, objeto); OWL define ontologías; SPARQL es el lenguaje de consulta. Es la base de los datos abiertos enlazados.

### 5. El protocolo HTTP
HTTP (Hypertext Transfer Protocol) es el protocolo de aplicación de la web: cliente-servidor, basado en petición y respuesta y SIN ESTADO (cada petición es independiente; el estado se mantiene con cookies, sesiones o tokens). Una petición tiene línea de petición (método, URI, versión), cabeceras y cuerpo opcional; la respuesta, línea de estado (versión, código y frase), cabeceras y cuerpo.

| Versión | Año y RFC | Novedades |
| --- | --- | --- |
| HTTP/0.9 | 1991 | Solo GET y HTML; sin cabeceras |
| HTTP/1.0 | 1996, RFC 1945 | Cabeceras, códigos de estado, tipos MIME; una conexión por petición |
| HTTP/1.1 | 1997; hoy RFC 9112 | Conexiones persistentes (keep-alive), cabecera Host obligatoria (alojamiento virtual), pipelining, transferencia por trozos (chunked), caché más rica |
| HTTP/2 | 2015; hoy RFC 9113 | Protocolo BINARIO (tramas), multiplexación de varios flujos en una sola conexión TCP, compresión de cabeceras HPACK, priorización y server push (la RFC 9113 declara obsoleto su sistema de prioridades y los navegadores han abandonado el push, pero siguen siendo novedades de HTTP/2 a efectos de examen). En la práctica siempre sobre TLS |
| HTTP/3 | 2022, RFC 9114 | Sobre QUIC (UDP, RFC 9000) con TLS 1.3 integrado: elimina el bloqueo de cabeza de línea de TCP, conexión más rápida y migración de conexión al cambiar de red; compresión QPACK |

- Una URL tiene esquema, autoridad (usuario, servidor y puerto), ruta, consulta (?clave=valor) y fragmento (#): https://www.ejemplo.es:443/ruta/recurso?id=5#seccion.

### 6. Métodos y códigos de estado HTTP
| Método | Uso | ¿Seguro? | ¿Idempotente? |
| --- | --- | --- | --- |
| GET | Obtener un recurso | Sí | Sí |
| HEAD | Como GET pero solo cabeceras | Sí | Sí |
| OPTIONS | Consultar los métodos admitidos (preflight de CORS) | Sí | Sí |
| TRACE | Eco de la petición para diagnóstico (debe deshabilitarse) | Sí | Sí |
| PUT | Crear o reemplazar por completo un recurso en una URI conocida | No | Sí |
| DELETE | Eliminar un recurso | No | Sí |
| POST | Enviar datos para que el servidor los procese o cree un recurso | No | No |
| PATCH | Modificar parcialmente un recurso | No | No (en general) |
| CONNECT | Abrir un túnel (HTTPS a través de un proxy) | No | No |

- 1xx informativos: 100 Continue, 101 Switching Protocols (paso a WebSocket).
- 2xx éxito: 200 OK, 201 Created, 202 Accepted, 204 No Content, 206 Partial Content.
- 3xx redirección (el cliente debe realizar una acción adicional para completar la petición): 301 Moved Permanently, 302 Found, 303 See Other, 304 Not Modified (usar la caché), 307 y 308 (temporal y permanente conservando el método).
- 4xx error del cliente: 400 Bad Request, 401 Unauthorized (falta autenticación o es incorrecta), 403 Forbidden (autenticado o no, NO tiene autorización para el recurso), 404 Not Found, 405 Method Not Allowed, 408 Request Timeout, 409 Conflict, 413 Content Too Large, 415 Unsupported Media Type, 429 Too Many Requests.
- 5xx error del servidor: 500 Internal Server Error, 501 Not Implemented, 502 Bad Gateway, 503 Service Unavailable (servicio no disponible, por sobrecarga o mantenimiento), 504 Gateway Timeout.

### 7. Cabeceras, cookies y seguridad de la aplicación web
| Cabecera | Para qué sirve |
| --- | --- |
| Host | Nombre del servidor (obligatoria en HTTP/1.1) |
| Content-Type / Accept | Tipo MIME del cuerpo / tipos que acepta el cliente |
| Cache-Control, ETag, Last-Modified | Control de la caché y validación condicional |
| Authorization / WWW-Authenticate | Credenciales (Basic, Bearer con token) / desafío de autenticación |
| Set-Cookie / Cookie | El servidor crea una cookie / el navegador la reenvía |
| Strict-Transport-Security (HSTS) | Obliga al navegador a usar solo HTTPS con el dominio durante un tiempo (max-age) |
| Content-Security-Policy (CSP) | Limita los orígenes de scripts y recursos: mitiga XSS |
| X-Frame-Options / frame-ancestors | Impide que la página se incruste en marcos ajenos: mitiga el clickjacking |
| X-Content-Type-Options: nosniff | Evita que el navegador adivine el tipo de contenido |
| Access-Control-Allow-Origin | CORS: qué orígenes pueden consumir el recurso desde otro dominio |

- Atributos de las cookies: HttpOnly (los scripts del cliente no pueden leer la cookie: mitiga el robo de sesión por XSS), Secure (solo se envía por HTTPS), SameSite (Strict, Lax o None: mitiga CSRF), Expires o Max-Age, Domain y Path.
- WAF (Web Application Firewall, cortafuegos de aplicación web): filtra y monitoriza el tráfico HTTP hacia los servidores web y bloquea ataques de la capa de aplicación (inyección SQL, XSS); por ejemplo ModSecurity. Ver OWASP Top 10 en los temas III.8 y IV.5.
- Autenticación en la web: sesiones con cookies, tokens JWT, OAuth 2.0 y OpenID Connect; en la Administración, Cl@ve y certificados electrónicos.

### 8. SSL y TLS
TLS (Transport Layer Security) proporciona confidencialidad (cifrado simétrico), integridad (MAC o cifrado autenticado AEAD) y autenticación (certificados X.509 y criptografía asimétrica) a las comunicaciones sobre TCP. HTTPS es HTTP sobre TLS (puerto 443). SSL fue su predecesor, de Netscape.

| Versión | Año | Estado |
| --- | --- | --- |
| SSL 2.0 y SSL 3.0 | 1995 y 1996 | Obsoletas e inseguras (SSL 3.0 vulnerable a POODLE; prohibido por la RFC 7568) |
| TLS 1.0 y TLS 1.1 | 1999 y 2006 | Retiradas por la RFC 8996 (2021); no deben usarse |
| TLS 1.2 | 2008, RFC 5246 | Mínimo aceptable; solo con suites robustas (ECDHE y AES-GCM) |
| TLS 1.3 | 2018, RFC 8446; sustituida en julio de 2026 por la RFC 9846, que es la misma versión 1.3 revisada | Última versión estable y la recomendada |

- Novedades de TLS 1.3: handshake en un solo viaje de ida y vuelta (1-RTT), con lo que se reduce la latencia; reanudación en 0-RTT (con riesgo de repetición); elimina algoritmos débiles (RSA para intercambio de claves, SHA-1, RC4, 3DES, modo CBC, compresión, renegociación); solo suites AEAD (AES-GCM, ChaCha20-Poly1305); secreto perfecto hacia adelante obligatorio (Diffie-Hellman efímero, ECDHE); cifra casi todo el handshake, incluido el certificado del servidor.
- Handshake de TLS 1.3: lo inicia SIEMPRE el cliente con ClientHello (versiones, suites, key_share con su parte de la clave); si el servidor acepta los parámetros responde con ServerHello (y su key_share), seguido de mensajes ya cifrados: EncryptedExtensions, CertificateRequest (opcional), Certificate, CertificateVerify y Finished; el cliente termina con su Finished. Después pueden enviarse NewSessionTicket y KeyUpdate. Si el servidor necesita otro grupo de claves, responde con HelloRetryRequest.
- Mensajes que NO existen en TLS 1.3: HelloRequest, ServerHelloDone, ServerKeyExchange, ClientKeyExchange y ChangeCipherSpec (este solo por compatibilidad).
- TLS 1.2: el handshake necesita 2-RTT; el intercambio de claves puede ser RSA (sin secreto hacia adelante) o (EC)DHE.
- SNI (Server Name Indication): el cliente indica el nombre del sitio en el ClientHello para que un mismo servidor aloje varios certificados. ECH (Encrypted Client Hello) lo cifra (RFC 9849, marzo de 2026).
- Otras capas seguras: DTLS (TLS sobre UDP), STARTTLS (eleva a TLS una conexión en claro en SMTP, IMAP, LDAP), mTLS (autenticación mutua con certificado de cliente).
- Qué cambia con la RFC 9846 (julio de 2026): sustituye a la RFC 8446 sin cambiar de versión y es compatible con ella; aclara textos y corrige erratas. El protocolo sigue siendo TLS 1.3. Las preguntas ya publicadas citan la RFC 8446: la respuesta es la misma.
- ALPN: extensión de TLS con la que cliente y servidor acuerdan el protocolo de aplicación (h2, http/1.1, h3) durante la propia negociación.

### 9. Certificados y despliegue seguro de HTTPS
- Certificado X.509 v3: número de serie, algoritmo de firma, emisor (CA), periodo de validez, sujeto (con el nombre de dominio en el campo SAN), clave PÚBLICA del sujeto, extensiones (uso de clave, restricciones) y firma de la CA. NUNCA contiene la clave privada, que se queda en el servidor.
- Para establecer la conexión, el navegador necesita la clave pública del certificado del sitio y valida la cadena de confianza hasta una CA raíz de su almacén. En TLS 1.3 la clave pública sirve para verificar la firma del servidor (CertificateVerify); la clave de sesión se acuerda con Diffie-Hellman efímero.
- Tipos de validación: DV (solo dominio), OV (organización) y EV (validación extendida). En la Administración española se usan certificados cualificados de sede electrónica (eIDAS). Let's Encrypt emite certificados DV gratuitos automatizados con ACME.
- Revocación: CRL (listas de revocación) y OCSP (consulta en línea; con OCSP stapling es el servidor quien adjunta la respuesta). OCSP pierde terreno por privacidad: Let’s Encrypt cerró su servicio el 6-8-2025 y publica solo CRL.
- Duración máxima de los certificados TLS públicos (CA/Browser Forum, votación SC-081v3): 398 días hasta el 14-3-2026; 200 días desde el 15-3-2026; 100 desde el 15-3-2027, y 47 desde el 15-3-2029. Consecuencia práctica: hay que automatizar la renovación (ACME).
- Recomendaciones del CCN-CERT y del ENS: TLS 1.2 como mínimo y TLS 1.3 recomendado; suites con secreto hacia adelante y AEAD; claves RSA de 3072 bits o ECDSA P-256 o superior; en la CCN-STIC 807 de noviembre de 2026, TLS 1.3 es «recomendado» y TLS 1.2, «heredado» (hasta el 31-12-2033 como máximo), y los grupos de claves recomendados son los híbridos con ML-KEM (X25519MLKEM768); certificados de CA reconocida; HSTS; mantener el puerto TCP 80 abierto solo para redirigir automáticamente a HTTPS; deshabilitar SSL, TLS 1.0 y 1.1 y los métodos HTTP innecesarios. Comprobar la configuración con herramientas como SSL Labs, testssl.sh o nmap --script ssl-enum-ciphers.

### 10. Leer una conexión HTTPS: prácticas resueltas
Salidas obtenidas con OpenSSL 3 y curl contra un servidor de pruebas.

| Paso | TLS 1.2 (2 viajes) | TLS 1.3 (1 viaje) |
| --- | --- | --- |
| 1. Cliente | ClientHello | ClientHello, ya con su parte de la clave (key_share) |
| 2. Servidor | ServerHello, Certificate, ServerKeyExchange, ServerHelloDone | ServerHello y, ya cifrados, EncryptedExtensions, Certificate, CertificateVerify y Finished |
| 3. Cliente | ClientKeyExchange, ChangeCipherSpec, Finished | Finished (el ChangeCipherSpec que se ve es solo por compatibilidad) |
| 4. Servidor | NewSessionTicket, ChangeCipherSpec, Finished | — |

- Ver el protocolo y la suite: openssl s_client -connect servidor:443 -servername dominio → «New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384».
- Comprobar que una versión antigua está desactivada: openssl s_client -connect servidor:443 -tls1_1 debe fallar y mostrar «Cipher is (NONE)». Un fallo aquí es el resultado BUENO.
- Leer un certificado: openssl x509 -in cert.pem -noout -subject -issuer -dates -ext subjectAltName. Si sujeto y emisor coinciden, es autofirmado: el navegador no confiará en él.
- ¿Cuántos viajes de ida y vuelta (RTT) hasta recibir la página, en una conexión nueva y sin contar el DNS? TCP con TLS 1.2: 1 + 2 + 1 = 4. TCP con TLS 1.3: 1 + 1 + 1 = 3. HTTP/3: 1 + 1 = 2, porque QUIC une el transporte y el cifrado. Con un RTT de 40 ms: 160, 120 y 80 ms.
- Al reanudar con 0-RTT en HTTP/3 basta 1 RTT (40 ms), pero esos datos se pueden repetir: solo para peticiones seguras, como GET.

### 11. Casos resueltos de HTTP y DNS
- Caché. El navegador guardó la página con ETag "v7" y pregunta con If-None-Match: "v7". Si no ha cambiado, el servidor responde 304 y CERO bytes de cuerpo; si ha cambiado, 200 con el contenido nuevo.
- Página trasladada para siempre: 301 con la cabecera Location. curl solo sigue la redirección con -L.
- Sin credenciales en una zona privada: 401 con WWW-Authenticate. Con credenciales correctas pero sin permiso: 403. Volver a identificarse no arregla un 403.
- El balanceador devuelve 502: el servidor de detrás respondió mal o rechazó la conexión. 504: no respondió a tiempo. 503: el servicio está saturado o en mantenimiento y puede indicar Retry-After.
- Un formulario enviado dos veces duplica el pedido: POST no es idempotente. Solución habitual: identificador único por operación y responder 303 hacia la página de resultado.
- Cookie de sesión bien puesta: Set-Cookie: sesion=…; Secure; HttpOnly; SameSite=Lax; Path=/. Con SameSite=None es obligatorio Secure.
- Cambio de servidor web con el registro A a TTL 86400: algunos usuarios seguirían en la IP antigua hasta 24 horas. Se baja el TTL (por ejemplo, a 300) al menos un día antes, se hace el cambio y se vuelve a subir.
- La web funciona pero el correo no llega: revisar el MX, que debe apuntar a un NOMBRE con registro A o AAAA, nunca a una IP ni a un CNAME.
- Forzar HTTPS: el puerto 80 responde 301 hacia https:// y el 443 envía Strict-Transport-Security: max-age=31536000. HSTS solo se acepta si llega por HTTPS.

### 12. Cómo lo pregunta el tribunal
- Primera parte: códigos HTTP (403, 503, 3xx, 4xx), métodos seguros e idempotentes (PUT), HTTP/2 binario, ventajas de TLS 1.3 (1-RTT), mensajes del handshake (HelloRequest no existe en 1.3), quién inicia el handshake (el cliente), puerto de HTTPS, qué no contiene un certificado (la clave privada), atributo HttpOnly, registro SOA, IETF.
- Supuesto de sistemas: recomendaciones del CCN sobre TLS y el puerto 80, SFTP frente a FTPS, proxy-caché Squid, WAF para filtrar el HTTP hacia los servidores web, ipconfig /flushdns.

### Trampas típicas del tribunal INAP
- PUT es idempotente pero NO seguro; POST no es ni seguro ni idempotente.
- 401 = no autenticado; 403 = no tiene autorización (prohibido).
- 503 = servicio no disponible; 500 = error interno; 502 = puerta de enlace incorrecta.
- 3xx son redirecciones; los errores del cliente son 4xx.
- HTTP/2 es BINARIO; HTTP/1.1 es textual.
- HTTP/3 va sobre QUIC (UDP), no sobre TCP.
- HelloRequest no existe en TLS 1.3.
- El handshake TLS lo inicia el CLIENTE con ClientHello.
- Un certificado nunca contiene la clave privada.
- El CCN recomienda TLS 1.3 y acepta como mínimo TLS 1.2.
- El CCN recomienda mantener el puerto 80 SOLO para redirigir a HTTPS, no cerrarlo sin más.
- SFTP no es FTP sobre TLS: es un protocolo sobre SSH (puerto 22). FTPS sí es FTP con TLS.
- HttpOnly impide leer la cookie desde JavaScript; Secure obliga a enviarla solo por HTTPS.
- El registro SOA describe la zona; el MX indica el servidor de correo.
- El IETF crea los estándares de Internet; ICANN coordina nombres y direcciones.
- La RFC 9846 (2026) sustituye a la RFC 8446, pero la versión sigue siendo TLS 1.3: no existe TLS 1.4.
- 304 no lleva cuerpo: el navegador usa su copia guardada.
- 502 es respuesta incorrecta del servidor de detrás; 504, que no respondió a tiempo.
- El MX apunta a un nombre, nunca a una dirección IP.

### Flashcards de memorización rápida
- **P:** Métodos HTTP seguros **R:** GET, HEAD, OPTIONS y TRACE.
- **P:** Métodos idempotentes no seguros **R:** PUT y DELETE.
- **P:** Código HTTP sin autorización **R:** 403 Forbidden (401 es falta de autenticación).
- **P:** Código HTTP de servicio no disponible **R:** 503.
- **P:** Clase 3xx **R:** Redirecciones: el cliente debe realizar una acción adicional.
- **P:** HTTP/2 **R:** Binario, multiplexación en una conexión, HPACK y server push.
- **P:** HTTP/3 **R:** Sobre QUIC (UDP) con TLS 1.3 integrado.
- **P:** Principal ventaja de TLS 1.3 **R:** Handshake en 1-RTT (menor latencia) y solo algoritmos robustos con secreto hacia adelante.
- **P:** Primer mensaje del handshake TLS **R:** ClientHello, enviado por el cliente; el servidor responde con ServerHello.
- **P:** Recomendación CCN para TLS **R:** Mínimo 1.2; recomendada 1.3.
- **P:** Atributo HttpOnly **R:** Impide que los scripts del cliente accedan a la cookie (mitiga XSS).
- **P:** Registro DNS SOA **R:** Inicio de autoridad: datos básicos de la zona (primario, responsable, serie, temporizadores).
- **P:** Vaciar la caché DNS en Windows **R:** ipconfig /flushdns.
- **P:** SFTP frente a FTPS **R:** SFTP: sobre SSH, puerto 22. FTPS: FTP sobre TLS. Ambos admiten contraseña y claves o certificados.
- **P:** Proxy-caché de software libre para HTTP y HTTPS **R:** Squid.
- **P:** RFC vigente de TLS 1.3 **R:** RFC 9846 (julio de 2026); sustituye a la RFC 8446 de 2018. La versión no cambia.
- **P:** RTT hasta la primera respuesta: TLS 1.2, TLS 1.3 y HTTP/3 **R:** 4, 3 y 2 en una conexión nueva, sin contar el DNS.
- **P:** Duración máxima de un certificado TLS público **R:** 200 días desde el 15-3-2026; 100 desde el 15-3-2027; 47 desde el 15-3-2029.
- **P:** 502 frente a 504 **R:** 502: el servidor de detrás responde mal. 504: no responde a tiempo.
- **P:** ¿Qué acuerda ALPN y qué indica SNI? **R:** ALPN, el protocolo de aplicación (h2, h3…). SNI, el nombre del sitio, para elegir el certificado.
- **P:** ¿Qué son RDF y SPARQL? **R:** RDF: modelo de tripletas para describir datos. SPARQL: el lenguaje para consultarlos.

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

## Tema IV.9: Seguridad y protección en redes de comunicaciones. Seguridad perimetral. Acceso remoto seguro a redes. Redes privadas virtuales (VPN). Seguridad en el puesto del usuario

Tema central del supuesto de sistemas: el tribunal pide comandos reales de cortafuegos (firewall-cmd en RHEL, netsh advfirewall en Windows), comprobar puertos con nc, conectar por SSH y diseñar accesos remotos con VPN y doble factor. Abarca las amenazas a la red y al puesto de usuario, los principios de defensa en profundidad y confianza cero, la seguridad perimetral (cortafuegos y sus tipos, DMZ, IDS/IPS, proxy, WAF), los protocolos AAA, el acceso remoto seguro, las VPN por capas (L2TP, PPTP, IPsec, TLS, WireGuard) y la protección del puesto (EDR, bastionado, mínimo privilegio, cifrado), con las referencias del ENS y del CCN-CERT.

### Ideas clave para el examen
- Defensa en profundidad: varias capas de protección independientes. Confianza cero (Zero Trust, NIST SP 800-207): «nunca confíes, verifica siempre»; cada acceso se autentica y autoriza según identidad, dispositivo y contexto, sin confiar en estar dentro de la red.
- DMZ (zona desmilitarizada): segmento entre cortafuegos donde se colocan los servidores que dan servicio al exterior (web, correo, DNS), de modo que una intrusión en ellos no comprometa directamente la red interna.
- Tipos de cortafuegos: filtrado de paquetes sin estado (IP y puerto: capa de red), con inspección de estado (stateful), pasarela de aplicación o proxy, de nueva generación (NGFW) con inspección profunda de paquetes (DPI: examina el contenido completo) y WAF para aplicaciones web.
- VPN por capas: de enlace (L2TP, PPTP, L2F; «P2TP» no existe), de red (IPsec: AH y ESP, modo transporte y túnel, IKE para las claves) y de transporte o aplicación (TLS: OpenVPN y VPN SSL). WireGuard: túnel de capa de red integrado en el kernel de Linux como interfaz virtual. OpenVPN NO es compatible con IPsec, PPTP ni L2TP.
- La confidencialidad de una VPN la garantiza un algoritmo de cifrado simétrico como AES; la integridad, un HMAC o un cifrado autenticado; la autenticación, certificados o claves precompartidas más doble factor.
- AAA: autenticación (quién eres), autorización (qué puedes hacer) y contabilización o auditoría (qué has hecho). Protocolos: RADIUS y TACACS+ (y Diameter).
- MACsec (IEEE 802.1AE) cifra y protege la integridad en la capa de enlace de las redes Ethernet. 802.1X controla el acceso por puerto.
- Comandos: firewall-cmd --zone=public --list-services; firewall-cmd --permanent --add-rich-rule=… y luego --reload; netsh advfirewall show currentprofile; netsh advfirewall set allprofiles state on; netsh advfirewall firewall add rule name=… dir=in action=allow protocol=TCP localport=8443; nc -v IP puerto; ssh usuario@host 'comando'.
- Puesto de usuario: mínimo privilegio (ENS), actualizaciones, antimalware y EDR, cifrado del disco, bloqueo de sesión, control de USB y concienciación frente a phishing y pharming (alteración del fichero hosts o de la caché DNS para llevar al usuario a una web falsa aunque escriba la dirección correcta).

### Normativa y referencias oficiales
- Real Decreto 311/2022, Esquema Nacional de Seguridad (medidas op.acc, mp.com, mp.eq) (https://www.boe.es/eli/es/rd/2022/05/03/311/con)
- Guía CCN-STIC 836: seguridad en redes privadas virtuales (VPN) (https://www.ccn-cert.cni.es/es/series-ccn-stic/800-guia-esquema-nacional-de-seguridad.html)
- Guías CCN-STIC 811 (interconexión) y 408 (seguridad perimetral, cortafuegos) (https://www.ccn-cert.cni.es/es/series-ccn-stic.html)
- RFC 4301: arquitectura de seguridad IPsec; RFC 7296: IKEv2 (https://www.rfc-editor.org/rfc/rfc4301)
- RFC 2637 (PPTP) y RFC 3931 (L2TPv3) (https://www.rfc-editor.org/rfc/rfc2637)
- IEEE 802.1AE (MACsec) e IEEE 802.1X (https://standards.ieee.org/ieee/802.1AE/7184/)
- NIST SP 800-207: arquitectura de confianza cero (Zero Trust) (https://csrc.nist.gov/pubs/sp/800/207/final)
- WireGuard: protocolo y documentación (https://www.wireguard.com/protocol/)

### 1. Amenazas y principios de seguridad en redes
| Ataque | Descripción |
| --- | --- |
| Escucha (sniffing) | Captura del tráfico que circula por la red; se combate cifrando |
| Suplantación (spoofing) | Falsificar la identidad: IP, MAC, ARP (envenenamiento ARP para hombre en el medio), DNS, correo |
| Hombre en el medio (MitM) | El atacante se interpone entre dos partes, lee y modifica los mensajes |
| Denegación de servicio (DoS y DDoS) | Agotar recursos para dejar el servicio inaccesible; SYN flood, amplificación DNS o NTP, botnets |
| Escaneo de puertos y reconocimiento | Descubrir equipos y servicios (Nmap) como paso previo al ataque |
| Secuestro de sesión | Robar el identificador de una sesión ya autenticada |
| Pharming | Alterar la resolución de nombres (fichero hosts o caché o servidor DNS) para redirigir a una web falsa aunque se escriba la dirección correcta |
| Phishing y spear phishing | Engaño por correo o mensaje para robar credenciales o instalar malware; dirigido a personas concretas en el segundo caso |
| Malware y ransomware | Código malicioso; el ransomware cifra los datos y pide rescate |
| Movimiento lateral | Tras entrar en un equipo, el atacante avanza hacia otros dentro de la red |

- Dimensiones de la seguridad (ENS): confidencialidad, integridad, disponibilidad, autenticidad y trazabilidad.
- Principios: defensa en profundidad, mínimo privilegio, mínima funcionalidad (solo los servicios necesarios), segregación de redes, seguridad por defecto, vigilancia continua y confianza cero.
- Segmentación: VLAN y subredes separadas por función (usuarios, servidores, gestión, invitados, voz) con filtrado entre ellas; la microsegmentación aplica reglas por carga de trabajo.

### 2. Seguridad perimetral: cortafuegos
El perímetro es la frontera entre la red de la organización y redes no confiables (Internet, terceros). Un cortafuegos (firewall) es el elemento hardware o software que controla el tráfico entre zonas aplicando una política de reglas; la política recomendada es denegar por defecto y permitir solo lo necesario.

| Tipo de cortafuegos | Capa | Cómo decide |
| --- | --- | --- |
| Filtrado de paquetes sin estado | Red y transporte (3-4) | Reglas por IP de origen y destino, protocolo y puerto, paquete a paquete. Filtrar por IP y puerto = cortafuegos de capa de red |
| Con inspección de estado (stateful) | 3-4 | Además lleva una tabla de conexiones: admite las respuestas a conexiones establecidas |
| Pasarela de aplicación (proxy) | Aplicación (7) | Intermedia en la conexión y entiende el protocolo (HTTP, FTP, SMTP) |
| De nueva generación (NGFW) | 3-7 | Inspección profunda de paquetes (DPI: examina el contenido completo, no solo las cabeceras), identificación de aplicaciones y usuarios, IPS integrado, inspección TLS |
| WAF (cortafuegos de aplicación web) | 7 | Protege servidores web frente a inyección SQL, XSS y otros ataques del OWASP Top 10 |
| Cortafuegos personal o de host | Equipo | Firewall de Windows Defender, firewalld, nftables, ufw |

- Arquitecturas: router con filtrado (screening router); host bastión de doble conexión (dual-homed); host apantallado (screened host); subred apantallada o DMZ entre dos cortafuegos (screened subnet), la más segura; y DMZ en una tercera pata del cortafuegos. Conviene que los dos cortafuegos sean de fabricantes distintos.
- En la DMZ van los servidores expuestos (web, correo, DNS externo, proxy inverso); desde la DMZ no se permiten conexiones iniciadas hacia la red interna salvo las imprescindibles.
- Filtrado de salida (egress), además del de entrada: evita que equipos comprometidos se comuniquen con el exterior.
- Alta disponibilidad: clúster de cortafuegos en activo-pasivo o activo-activo.
- Otros elementos perimetrales: proxy directo con filtrado de contenidos, proxy inverso, pasarela de correo antispam, protección anti-DDoS, diodo de datos (comunicación en un solo sentido entre redes clasificadas).
- UTM (gestión unificada de amenazas): un solo equipo con cortafuegos, antivirus, IPS, VPN y filtrado web. Es sencillo, pero también un único punto de fallo. El NGFW se centra en identificar aplicaciones y usuarios.
- Contra direcciones de origen falsas (antispoofing): descartar en la entrada paquetes con origen interno o privado y, en la salida, los que no sean de la red propia (BCP 38). uRPF lo automatiza en los routers.
- Contra DDoS: limpieza del tráfico en un centro especializado (scrubbing), reparto con anycast o CDN y, como último recurso, descartar todo lo dirigido a la víctima (blackhole).

### 3. Detección y prevención de intrusiones y vigilancia
| Sistema | Qué hace |
| --- | --- |
| IDS (detección de intrusiones) | Analiza el tráfico o la actividad y genera alertas; es pasivo. NIDS (de red, con puerto espejo) y HIDS (en el equipo, como OSSEC o Wazuh) |
| IPS (prevención de intrusiones) | Se sitúa en línea y bloquea el tráfico malicioso |
| Detección por firmas | Compara con patrones conocidos: preciso pero no detecta ataques nuevos |
| Detección por anomalías | Compara con el comportamiento normal: detecta lo nuevo pero da más falsos positivos |
| Snort, Suricata, Zeek | Herramientas libres de IDS/IPS y análisis de red |
| SIEM | Centraliza y correlaciona registros y eventos de seguridad (Splunk, QRadar, Elastic, Wazuh). El CCN-CERT ofrece al sector público herramientas como LUCIA (gestión de ciberincidentes), CLAUDIA (detección de amenazas en el puesto) y microCLAUDIA (protección antirransomware) |
| Honeypot (señuelo) | Sistema trampa para atraer y estudiar a los atacantes |
| SOC | Centro de operaciones de seguridad que vigila de forma continua |

### 4. Autenticación y control de acceso a la red: AAA
- AAA: autenticación (comprobar la identidad), autorización (determinar a qué puede acceder) y contabilización o auditoría (accounting: registrar lo que hace, para trazabilidad y facturación).
- RADIUS: UDP 1812 (autenticación) y 1813 (contabilidad); cifra solo la contraseña; muy usado con 802.1X y VPN. TACACS+ (Cisco): TCP 49, cifra todo el paquete y separa las tres funciones; habitual para administrar equipos de red. Diameter: sucesor de RADIUS en redes móviles.
- Factores de autenticación: algo que sabes (contraseña, PIN), algo que tienes (token, móvil, tarjeta) y algo que eres (biometría). Doble factor (2FA) o multifactor (MFA): combinar dos o más factores distintos, por ejemplo contraseña más un código enviado por SMS al móvil o generado por una aplicación (TOTP). El SMS es el segundo factor más débil; son preferibles las aplicaciones autenticadoras o las llaves FIDO2 (passkeys).
- 802.1X (control de acceso por puerto) con EAP-TLS y NAC; MACsec (IEEE 802.1AE) cifra y protege la integridad en la capa de enlace entre equipos Ethernet, normalmente junto a 802.1X (MKA para el intercambio de claves).
- Portal cautivo: página web que gestiona el acceso de los usuarios a una red, normalmente inalámbrica o de invitados.
- Grupos de trabajo IEEE 802: 802.1 (puentes, VLAN, seguridad), 802.3 (Ethernet), 802.11 (redes inalámbricas de área local), 802.15 (redes personales: Bluetooth, Zigbee).

### 5. Acceso remoto seguro
- Opciones: VPN de acceso remoto, escritorios virtuales (VDI) o aplicaciones publicadas, pasarelas de escritorio remoto (RD Gateway), acceso ZTNA (confianza cero a cada aplicación, sin poner al usuario «dentro» de la red) y bastiones de administración (jump servers) con grabación de sesiones.
- SSH (Secure Shell, TCP 22): acceso remoto cifrado a la línea de comandos, transferencia de ficheros (SCP, SFTP) y túneles. Autenticación con contraseña o, mejor, con claves públicas (ssh-keygen, ssh-copy-id). Ejecutar un comando remoto: ssh u@s1 'who' o ssh servidor -l usuario id. Buenas prácticas: deshabilitar el acceso directo de root (PermitRootLogin no), solo claves, cambiar o filtrar el puerto y limitar con AllowUsers.
- Comprobar si un puerto está abierto: nc -v 10.0.4.22 422 (netcat), telnet IP puerto, Test-NetConnection -Port en PowerShell, nmap -p. Ver la configuración de una interfaz: ifconfig eth0 o, en sistemas modernos, ip addr show eth0.
- Recomendaciones para el teletrabajo (CCN-CERT): equipos corporativos bastionados y actualizados, VPN con doble factor, privilegios de acceso remoto MÍNIMOS (nunca los mismos que en local por defecto), cifrado del disco, bloqueo de sesión, no usar redes públicas sin VPN, separar el uso personal y el profesional, y registro de las conexiones.
- No exponer nunca directamente a Internet RDP (3389), SMB ni las interfaces de administración.
- SASE: une en la nube la red (SD-WAN) y la seguridad: ZTNA (acceso solo a cada aplicación, no a toda la red), CASB (control del uso de aplicaciones en la nube) y SWG (navegación filtrada). La parte de seguridad, sin la red, se llama SSE.

### 6. Redes privadas virtuales (VPN)
Una VPN crea un túnel cifrado sobre una red pública (Internet) para comunicar de forma segura una sede con otra (sitio a sitio) o un usuario con la red de la organización (acceso remoto). Aporta confidencialidad (cifrado simétrico como AES), integridad (HMAC o AEAD) y autenticación de los extremos (certificados, claves precompartidas, usuario con doble factor).

| Capa de la VPN | Protocolos | Notas |
| --- | --- | --- |
| Enlace (capa 2) | PPTP (RFC 2637), L2F (de Cisco), L2TP (RFC 2661; L2TPv3 en la RFC 3931) | L2TP no cifra por sí mismo: se combina con IPsec (L2TP/IPsec). PPTP es inseguro y obsoleto. «P2TP» no existe |
| Red (capa 3) | IPsec (con IKE para negociar las claves); WireGuard | Protege todo el tráfico IP; típico en VPN sitio a sitio |
| Transporte o aplicación | TLS: VPN SSL/TLS, OpenVPN, SSTP (Microsoft); también SSH | TLS es el protocolo más empleado por las VPN de nivel de transporte; atraviesa bien cortafuegos y NAT (puerto 443) |

- Protocolos de cifrado en VPN: IPsec, TLS, SSH, WireGuard, PPTP (con MPPE) y L2TP/IPsec. «KSEC» NO es un protocolo de VPN.
- OpenVPN: VPN de código abierto basada en TLS (biblioteca OpenSSL), sobre UDP 1194 por defecto o TCP; no es compatible con IPsec, IKE, PPTP ni L2TP (necesita su propio cliente).
- WireGuard: túnel de red seguro que opera en la capa de red y se implementa como una interfaz de red virtual en el kernel de Linux (desde la versión 5.6). Código muy pequeño y criptografía moderna fija (Curve25519, ChaCha20-Poly1305), sobre UDP. El CCN-CERT lo recoge en sus recomendaciones sobre VPN.
- Guía de referencia: CCN-STIC 836, Seguridad en redes privadas virtuales (VPN). Para la interconexión de sistemas, CCN-STIC 811.

### 7. IPsec en detalle
| Elemento | Función |
| --- | --- |
| AH (Authentication Header, protocolo IP 51) | Integridad y autenticación del origen de todo el paquete (incluida la cabecera IP) y protección antirrepetición; NO cifra. Incompatible con NAT |
| ESP (Encapsulating Security Payload, protocolo IP 50) | Confidencialidad (cifrado), integridad y autenticación de la carga; el más usado |
| Modo transporte | Protege solo la carga útil; se conserva la cabecera IP original. Entre dos equipos |
| Modo túnel | Encapsula el paquete IP completo dentro de uno nuevo. Entre pasarelas (sitio a sitio) |
| IKE (IKEv1 e IKEv2, UDP 500 y 4500 con NAT-T) | Negocia los parámetros y las claves y crea las asociaciones de seguridad (SA) |
| SA, SPI, SAD y SPD | Asociación de seguridad (unidireccional), su índice, la base de datos de SA y la de políticas |

### 8. Comandos de cortafuegos que pide el tribunal
| Sistema | Comando | Qué hace |
| --- | --- | --- |
| RHEL / firewalld | firewall-cmd --state; firewall-cmd --get-active-zones | Estado del servicio y zonas activas |
| RHEL / firewalld | firewall-cmd --zone=public --list-services (o --list-all) | Ver si un servicio (por ejemplo https) está permitido en la zona |
| RHEL / firewalld | firewall-cmd --permanent --zone=public --add-service=https | Permitir un servicio de forma persistente |
| RHEL / firewalld | firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port protocol="tcp" port="3306" accept' | Permitir el puerto 3306/TCP solo desde una subred; con --permanent no se aplica hasta firewall-cmd --reload |
| Linux (otros) | iptables -L -n; nft list ruleset; ufw allow 22/tcp | Reglas con iptables, nftables o UFW (Ubuntu) |
| Windows | netsh advfirewall show currentprofile (o allprofiles) | Estado del perfil activo del firewall |
| Windows | netsh advfirewall set currentprofile state on; netsh advfirewall set allprofiles state on | Activar el firewall en el perfil actual o en todos |
| Windows | netsh advfirewall firewall add rule name="Puerto8443" dir=in action=allow protocol=TCP localport=8443 | Regla de entrada para un puerto |
| Windows (PowerShell) | New-NetFirewallRule; Get-NetFirewallProfile; Set-NetFirewallProfile -Enabled True | Equivalentes modernos |

### 9. Seguridad en el puesto del usuario
- Bastionado (hardening) según las guías CCN-STIC de la serie 500 y 600 (Windows, Linux, macOS): eliminar software y servicios innecesarios, configuración segura, aplicaciones permitidas (lista blanca, AppLocker), bloqueo de macros y control de dispositivos USB.
- Principio de mínimo privilegio (ENS, RD 311/2022): conceder a cada usuario solo los permisos estrictamente necesarios para sus funciones; los usuarios no son administradores de sus equipos y la administración se hace con cuentas separadas (LAPS para las contraseñas de administrador local).
- Actualizaciones: sistema operativo, navegador y aplicaciones parcheados con prontitud (WSUS, Intune, gestor de parches).
- Protección frente a malware: antivirus y, sobre todo, EDR (detección y respuesta en el punto final; en el sector público, CLAUDIA y microCLAUDIA del CCN-CERT, junto con EDR comerciales). XDR extiende la detección a red, correo y nube.
- Cifrado del disco (BitLocker, FileVault, LUKS) y de los soportes extraíbles; copias de seguridad.
- Bloqueo automático de sesión, protector de pantalla con contraseña y política de mesas y pantallas limpias.
- Navegación y correo: filtrado web, sandbox de adjuntos, desactivar la ejecución automática, no reutilizar contraseñas, gestor de contraseñas.
- Concienciación y formación (ENS, mp.per): reconocer phishing, pharming, ingeniería social y fraude del CEO; el CCN ofrece la plataforma ÁNGELES de formación. Fichero hosts protegido y DNS corporativo con filtrado frente al pharming.
- Dispositivos móviles: MDM con cifrado, PIN y borrado remoto (tema IV.4).

### 10. Diseño resuelto: política de cortafuegos con DMZ
Escenario: red interna 10.10.0.0/16, DMZ 172.19.50.0/27 con un servidor web (.10) y un proxy inverso (.11), y base de datos interna 10.10.20.5.

| N.º | Origen | Destino | Servicio | Acción |
| --- | --- | --- | --- | --- |
| 1 | Internet | 172.19.50.11 | TCP 443 | Permitir |
| 2 | 172.19.50.11 | 172.19.50.10 | TCP 8443 | Permitir (en el cortafuegos del propio servidor web; ver nota) |
| 3 | 172.19.50.10 | 10.10.20.5 | TCP 3306 | Permitir |
| 4 | Red de administración | DMZ | TCP 22 | Permitir y registrar |
| 5 | DMZ | Red interna | Cualquiera | Denegar y registrar |
| 6 | Cualquiera | Cualquiera | Cualquiera | Denegar (regla final) |

- Nota a la regla 2: el proxy y el servidor web están en la MISMA subred (/27), así que su tráfico va directo por el conmutador y no atraviesa el cortafuegos perimetral. Comprobado en laboratorio: con la política en denegar todo, el proxy llegaba igualmente a cualquier puerto de la web. Para que la regla sirva hay que aplicarla en el cortafuegos del propio servidor (nftables o firewalld) o poner cada uno en un segmento distinto.
- Falta implícita: el cortafuegos es CON ESTADO, de modo que las respuestas de conexiones permitidas pasan solas (ct state established,related accept). En uno sin estado habría que escribir también las reglas de vuelta.
- Las reglas se evalúan POR ORDEN y se aplica la primera que coincide: las específicas van antes que las generales. Si la 5 estuviera antes que la 3, la web perdería la base de datos.
- Una regla que nunca se cumple porque otra anterior ya la cubre se llama regla ENSOMBRECIDA.
- DROP descarta sin avisar; REJECT descarta y responde con un error. Hacia internet se suele preferir DROP.
- NAT de destino (publicar un servidor interno) y NAT de origen o enmascaramiento (salida de muchos equipos con una IP pública). NAT no sustituye al cortafuegos.
- Revisión periódica: reglas sin uso, caducadas, con origen «cualquiera» o sin responsable. Cada cambio, con petición, aprobación y marcha atrás.

### 11. iptables, nftables y firewalld en la práctica
- iptables: tablas filter (por defecto), nat, mangle, raw y security; cadenas INPUT (hacia el equipo), OUTPUT (desde el equipo) y FORWARD (lo atraviesa); en nat, PREROUTING y POSTROUTING.
- Permitir SSH desde una red: iptables -A INPUT -p tcp -s 10.10.5.0/24 --dport 22 -m conntrack --ctstate NEW,ESTABLISHED -j ACCEPT.
- Política por defecto: iptables -P INPUT DROP. Antes hay que permitir las conexiones establecidas y la propia sesión SSH, o se pierde el acceso.
- Opciones: -A añade al final, -I inserta al principio, -D borra, -L lista, -n no resuelve nombres, -F vacía.
- nftables sustituye a iptables: una sola herramienta (nft) para IPv4, IPv6, ARP y puentes.
- firewalld trabaja con ZONAS (public, internal, dmz, trusted, drop, block) asociadas a interfaces u orígenes; la zona por defecto es public. Sin --permanent, la regla se aplica al momento, pero se pierde al recargar o reiniciar; con --permanent, al revés: se guarda y no se aplica hasta --reload. firewall-cmd --runtime-to-permanent guarda lo que está en ejecución; --get-zones lista las zonas y --query-service=https responde yes o no.
- Windows: tres perfiles, dominio, privado y público. Una regla de BLOQUEO prevalece sobre una de permiso.

### 12. SSH y VPN: configuración y diagnóstico
- Claves SSH: ssh-keygen -t ed25519 genera el par; ssh-copy-id usuario@servidor instala la pública en ~/.ssh/authorized_keys. La privada debe tener permisos 600.
- Túneles: ssh -L 8080:interno:80 pasarela (local: accedo a un servicio remoto), ssh -R (remoto: publico uno mío) y ssh -D 1080 (dinámico, proxy SOCKS). Salto: ssh -J bastion destino.
- Servidor: /etc/ssh/sshd_config con PermitRootLogin no, PasswordAuthentication no, AllowUsers y MaxAuthTries. sshd -t comprueba la sintaxis antes de recargar.
- IKEv2 establece primero la SA de IKE (canal protegido) y después las SA hijas para el tráfico. En IKEv1: fase 1 (modo principal o agresivo) y fase 2 (modo rápido).
- Autenticación de los extremos en IPsec: clave precompartida (sencilla, no escala) o certificados (recomendado).
- Una VPN entre dos sedes no funciona: conectividad UDP 500 y 4500 → propuestas de cifrado iguales → clave o certificado → redes locales y remotas definidas al revés en cada extremo → rutas → reglas del cortafuegos.
- Túnel completo: todo el tráfico va por la VPN (más control). Túnel dividido (split tunneling): solo el corporativo (menos carga, más riesgo).
- MTU: el encapsulado añade bytes. Si las páginas pequeñas cargan y las grandes no, sospecha de fragmentación y ajusta el MSS.
- PPTP: control por TCP 1723 y datos por GRE (protocolo IP 47). L2TP: UDP 1701. SSTP: TCP 443.

### 13. Vigilancia de la red: leer las señales
| Indicio | Posible causa |
| --- | --- |
| Muchos SYN sin completar hacia un servidor | SYN flood |
| Un origen que prueba muchos puertos | Escaneo |
| Dos IP con la misma MAC en la tabla ARP | Envenenamiento ARP |
| Consultas DNS largas y constantes a un mismo dominio | Exfiltración por túnel DNS |
| Conexiones salientes a intervalos regulares | Baliza hacia un servidor de mando y control |
| Muchos inicios de sesión fallidos en cuentas distintas desde una IP | Rociado de contraseñas (password spraying) |

- Falso positivo: alerta sin ataque. Falso NEGATIVO: ataque sin alerta, el más peligroso.
- Un IDS recibe una copia del tráfico (puerto espejo o TAP): si falla, la red sigue. Un IPS va EN LÍNEA: si falla, puede cortar el tráfico (fail-close) o dejarlo pasar (fail-open).
- NetFlow o IPFIX dan metadatos de los flujos (quién, con quién, cuánto); una captura con tcpdump o Wireshark da el contenido.
- tcpdump -i eth0 host 10.0.4.22 and port 443 -w captura.pcap guarda el tráfico de ese equipo y puerto.

### 14. La política anterior, escrita y probada con nftables
Montada en un laboratorio con un cortafuegos Linux y cinco equipos. Cadena de reenvío (forward) con política DROP.

| Prueba | Resultado | Por qué |
| --- | --- | --- |
| Internet → proxy, 443 | Pasa | Regla 1 |
| Internet → web, 8443 | No pasa | Solo se publica el proxy |
| Internet → base de datos, 3306 | No pasa | Política por defecto |
| Web → base de datos, 3306 | Pasa | Regla 3 |
| Web → base de datos, 22 | No pasa | Regla 5 |
| Proxy → base de datos, 3306 | No pasa | Regla 5: solo la web está autorizada |
| Administración → web, 22 | Pasa y queda registrado | Regla 4 |
| Base de datos → web, 22 | No pasa | No es de la red de administración |

- Regla 3 en nftables: ip saddr 172.19.50.10 ip daddr 10.10.20.5 tcp dport 3306 accept.
- Regla 5: ip saddr 172.19.50.0/27 ip daddr 10.10.0.0/16 log prefix "dmz-int " drop. Al ponerla ANTES que la 3, la web dejó de llegar a la base de datos: queda demostrado que el orden importa.
- DROP frente a REJECT, medido con nc -vz -w3: con DROP el cliente esperó 3 segundos y dio «timed out»; con REJECT (tcp reset) recibió «Connection refused» al instante.
- Lectura para el supuesto: «timed out» apunta a un cortafuegos que descarta o a una ruta perdida; «refused», a que se llega al equipo pero el puerto está cerrado o se rechaza.
- sshd -t no muestra nada si la configuración es correcta; con una opción mal escrita indica el fichero, la línea y «Bad configuration option».

### 15. Lo que exige el ENS a la red y al puesto (RD 311/2022, anexo II)
| Medida | Básica o bajo | Media o medio | Alta o alto |
| --- | --- | --- | --- |
| mp.com.1 Perímetro seguro | Aplica | Aplica | Aplica |
| mp.com.2 Confidencialidad: VPN cifrada fuera del dominio propio | Aplica | + R1 (algoritmos autorizados por el CCN) | + R1 + R2 (hardware) + R3 (productos certificados) |
| mp.com.3 Integridad y autenticidad | Aplica | + R1 + R2 | + R1 + R2 + R3 + R4 |
| mp.com.4 Separación de flujos (segmentación) | No aplica | + R1 (VLAN), R2 (VPN) o R3 (física) | + R2 o R3, y además R4 |
| mp.eq.1 Puesto de trabajo despejado | Aplica | + R1 | + R1 |
| mp.eq.2 Bloqueo del puesto | No aplica | Aplica | + R1 (cierre de sesiones) |
| mp.eq.3 Dispositivos portátiles | Aplica | Aplica | + R1 (cifrado del disco) + R2 (entornos protegidos) |
| mp.eq.4 Otros dispositivos conectados a la red | Aplica | + R1 | + R1 |

- mp.com.1: TODO el tráfico entre la red interna y el exterior atraviesa la protección perimetral, y todos los flujos deben estar autorizados previamente.
- mp.com.3 considera ataques ACTIVOS la alteración de la información en tránsito, la inyección de información espuria y el secuestro de sesión. Escuchar es un ataque pasivo.
- mp.com.4, segmentación lógica básica (R1): VLAN con, como mínimo, tres subredes: usuarios, servicios y administración. La wifi, en un segmento separado.
- mp.eq.2: el puesto se bloquea tras un tiempo prudencial de inactividad y exige autenticarse de nuevo. La norma NO fija los minutos.
- mp.eq.3: inventario de portátiles con responsable, procedimiento para comunicar pérdidas o robos y servicios remotos limitados al mínimo imprescindible.
- mp.eq.4 incluye impresoras, proyectores, dispositivos IoT y los personales de los empleados (BYOD).

### 16. Cómo lo pregunta el tribunal
- Primera parte: definiciones (pharming, DMZ, portal cautivo, DPI, AAA, mínimo privilegio), protocolos VPN por capa (cuál no es de capa 2, cuál usa TLS), WireGuard, MACsec (802.1AE), guía CCN-STIC de VPN (836), RFC de PPTP (2637).
- Supuesto de sistemas: comandos de firewall-cmd y netsh advfirewall, comprobar un puerto con nc, ejecutar comandos remotos con ssh, puerto de SSH (22), doble factor en el teletrabajo, AES para la confidencialidad, qué hardware filtra por IP y puerto.
- Fíjate en --permanent (persistente, requiere --reload) frente a la regla en tiempo de ejecución, y en currentprofile frente a allprofiles.

### Trampas típicas del tribunal INAP
- La DMZ aloja los servidores expuestos al exterior, no la red interna de usuarios.
- Un cortafuegos DPI inspecciona el contenido completo del paquete; el filtrado de paquetes solo las cabeceras.
- Filtrar por IP y puerto lo hace un cortafuegos de capa de red (o de transporte), no un proxy de aplicación.
- «P2TP» no existe: los protocolos de VPN de capa 2 son PPTP, L2TP y L2F.
- «KSEC» no es un protocolo de VPN.
- OpenVPN usa TLS y NO es compatible con IPsec, IKE, PPTP ni L2TP.
- WireGuard trabaja en la capa de red y está integrado en el kernel de Linux.
- L2TP no cifra por sí solo: se combina con IPsec.
- AH no cifra; ESP sí cifra.
- MACsec es IEEE 802.1AE (802.1X es el control de acceso por puerto).
- AAA = autenticación, autorización y contabilización (accounting).
- El teletrabajador NO debe tener los mismos privilegios remotos que en local: mínimos.
- Contraseña + código por SMS es doble factor de autenticación.
- Con firewall-cmd --permanent la regla no se activa hasta hacer --reload.
- Pharming manipula el DNS o el fichero hosts; phishing engaña con un mensaje.
- Las reglas del cortafuegos se aplican por orden: gana la primera coincidencia.
- DROP no responde; REJECT sí.
- Un IPS está en línea; un IDS recibe una copia.
- La clave que se copia al servidor es la PÚBLICA; la privada no sale del cliente.
- PPTP usa TCP 1723 y GRE; L2TP, UDP 1701; IKE, UDP 500 y 4500.
- Dos equipos de la misma subred se comunican sin pasar por el cortafuegos perimetral.
- «Timed out» sugiere DROP o falta de ruta; «refused», puerto cerrado o REJECT.
- ENS: la segmentación (mp.com.4) y el bloqueo del puesto (mp.eq.2) no se exigen en el nivel más bajo.
- ENS: el cifrado del disco del portátil es el refuerzo R1 de mp.eq.3, exigido en categoría ALTA.

### Flashcards de memorización rápida
- **P:** DMZ **R:** Zona entre cortafuegos con los servidores que dan servicio al exterior, aislada de la red interna.
- **P:** Pharming **R:** Alterar el fichero hosts o el DNS para llevar al usuario a una web falsa aunque escriba la dirección correcta.
- **P:** Cortafuegos DPI **R:** Inspección profunda: analiza el contenido completo del paquete.
- **P:** Protocolos VPN de capa 2 **R:** PPTP, L2TP y L2F.
- **P:** Protocolo más usado por las VPN de transporte **R:** TLS (OpenVPN, VPN SSL).
- **P:** WireGuard **R:** Túnel de capa de red implementado como interfaz virtual en el kernel de Linux.
- **P:** MACsec **R:** IEEE 802.1AE: seguridad en la capa de enlace de Ethernet.
- **P:** AH frente a ESP **R:** AH: integridad y autenticación sin cifrado. ESP: además cifra.
- **P:** Guía CCN-STIC de VPN **R:** CCN-STIC 836.
- **P:** RFC de PPTP **R:** RFC 2637.
- **P:** Procesos AAA **R:** Autenticación, autorización y contabilización.
- **P:** Ver los servicios permitidos en la zona public **R:** firewall-cmd --zone=public --list-services.
- **P:** Activar el firewall de Windows en todos los perfiles **R:** netsh advfirewall set allprofiles state on.
- **P:** Comprobar un puerto remoto en Linux **R:** nc -v <IP> <puerto>.
- **P:** Principio de mínimo privilegio (ENS) **R:** Cada usuario recibe solo los permisos estrictamente necesarios para sus funciones.
- **P:** Cadenas de la tabla filter de iptables **R:** INPUT, OUTPUT y FORWARD.
- **P:** ssh -L, -R y -D **R:** Túnel local, remoto y dinámico (SOCKS).
- **P:** Falso negativo **R:** Ataque que el sistema no detecta.
- **P:** Puertos de IKE **R:** UDP 500 y, con NAT, UDP 4500.
- **P:** Subredes mínimas de la segmentación lógica básica (ENS, mp.com.4 R1) **R:** Usuarios, servicios y administración, con VLAN.
- **P:** Ataques activos según mp.com.3 **R:** Alterar la información en tránsito, inyectar información espuria y secuestrar la sesión.
- **P:** ¿Pasa por el cortafuegos el tráfico entre dos equipos de la misma subred? **R:** No: va directo por el conmutador. Hace falta cortafuegos de host o separar los segmentos.
- **P:** nc responde «timed out» o «refused» **R:** Timed out: DROP o sin ruta. Refused: puerto cerrado o REJECT.
- **P:** ¿En qué se diferencia ZTNA de una VPN clásica? **R:** ZTNA da acceso solo a la aplicación autorizada y vuelve a comprobar usuario y equipo; la VPN clásica conecta el equipo a la red.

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
18. **[2022]** ¿Cuál de las siguientes herramientas se utiliza para la detección y prevención de intrusiones (HIDS)?
   - **Respuesta correcta:** OSSEC
   - **Clave:** OSSEC es un HIDS de código abierto: analiza registros, comprueba la integridad de ficheros, detecta rootkits y puede responder de forma activa. Wazuh deriva de él.

## Tema IV.10: Redes locales: tipología, técnicas de transmisión, métodos de acceso y dispositivos de interconexión

Tema de redes de área local con mucho dato técnico memorizable: topologías y sus elementos, la familia IEEE 802 (Ethernet, wifi), formato de la trama Ethernet y tramas jumbo, estándares de velocidad y su medio (1000BASE-SX, QSFP+), categorías de cableado, PoE y sus versiones, métodos de acceso al medio (CSMA/CD, CSMA/CA, paso de testigo), VLAN y la cabecera 802.1Q (campo PCP), protocolo de árbol de expansión (STP, RSTP, BPDU), agregación de enlaces, seguridad de puertos (MAC sticky) y la diferencia entre repetidor, concentrador, puente, conmutador, router y pasarela.

### Ideas clave para el examen
- Topologías: bus (un cable común con terminadores en los extremos que absorben la señal y evitan reflexiones), estrella (todos los nodos a un nodo central; la más usada hoy, en estrella extendida o jerárquica), anillo, árbol, malla (total o parcial) e híbrida.
- IEEE 802: 802.1 (puentes, VLAN, seguridad), 802.3 (Ethernet: métodos de acceso y transmisión), 802.11 (wifi), 802.15 (redes personales), 802.5 (Token Ring, histórica). 802.2 es la subcapa LLC.
- CSMA/CD = acceso múltiple con detección de portadora y detección de colisiones (Ethernet semidúplex). CSMA/CA = con prevención o evitación de colisiones (wifi). En Ethernet conmutada full-duplex no hay colisiones.
- Trama Ethernet: preámbulo (7 B) + SFD (1 B) + MAC destino (6) + MAC origen (6) + [etiqueta 802.1Q, 4] + tipo o longitud (2) + datos (46-1500) + FCS (4, CRC). Trama jumbo: hasta unos 9.000 bytes de carga útil.
- Etiqueta 802.1Q (4 bytes): TPID 0x8100 (16 bits), PCP (3 bits, 8 niveles de prioridad o clase de servicio), DEI (1 bit) y VID (12 bits, VLAN 1 a 4094).
- STP (802.1D) evita los bucles de capa 2 intercambiando BPDU (Bridge Protocol Data Units) y bloqueando enlaces redundantes; RSTP es 802.1w (convergencia rápida) y MSTP 802.1s (un árbol por grupo de VLAN), hoy integrados en 802.1Q.
- PoE: 802.3af (PoE, 15,4 W por puerto), 802.3at (PoE+, 30 W) y 802.3bt (PoE++ o 4PPoE, el último: Tipo 3 hasta 60 W y Tipo 4 hasta 90-100 W, usando los 4 pares).
- Medios y transceptores: 1000BASE-SX = Gigabit sobre fibra MULTIMODO (850 nm); 1000BASE-LX = fibra monomodo o multimodo (1310 nm); 1000BASE-T = cobre Cat 5e. SFP 1G, SFP+ 10G, SFP28 25G, QSFP+ 40G, QSFP28 100G. Cat 6A: 10 Gbit/s a 100 m (500 MHz); Cat 8: 25-40 Gbit/s hasta 30 m (2000 MHz).
- Dispositivos: repetidor y concentrador o hub (capa 1, un único dominio de colisión), puente y conmutador o switch (capa 2, tabla de direcciones MAC; cada puerto es un dominio de colisión), router o encaminador (capa 3, tabla de encaminamiento; separa dominios de difusión) y pasarela o gateway (capas superiores, traduce protocolos).

### Normativa y referencias oficiales
- IEEE 802.3: Ethernet (incluye PoE 802.3af, 802.3at y 802.3bt) (https://standards.ieee.org/ieee/802.3/10422/)
- IEEE 802.1Q: VLAN y puentes; incluye RSTP (antes 802.1w) y MSTP (https://standards.ieee.org/ieee/802.1Q/10323/)
- IEEE 802.1AX: agregación de enlaces (LACP, antes 802.3ad) (https://standards.ieee.org/ieee/802.1AX/6768/)
- ANSI/TIA-568 (cableado estructurado de telecomunicaciones) (https://tiaonline.org/)
- ISO/IEC 11801: cableado genérico para instalaciones de clientes (https://www.iso.org/standard/66182.html)
- Guías CCN-STIC 641 (routers Cisco) y 644 (switches Cisco): seguridad en equipos de comunicaciones (https://www.ccn-cert.cni.es/es/series-ccn-stic.html)
- RFC 9568: VRRP versión 3 para IPv4 e IPv6 (abril de 2024) (https://www.rfc-editor.org/rfc/rfc9568.html)

### 1. Concepto y características de las redes locales
Una red de área local (LAN) interconecta equipos en un área limitada (un edificio o un campus), es de titularidad privada, ofrece alta velocidad y baja tasa de errores, y tradicionalmente comparte un medio de transmisión, lo que exige un método de acceso al medio. Se diferencia de las redes PAN (personales), MAN (metropolitanas) y WAN (extensas). Una red SOHO (Small Office, Home Office) es la de una pequeña oficina u hogar, con un único equipo que suele hacer de router, switch, punto de acceso y cortafuegos.

| Subcapa (IEEE 802 sobre el modelo OSI) | Función |
| --- | --- |
| LLC (control del enlace lógico, IEEE 802.2) | Interfaz con la capa de red, control de flujo y de errores opcional; común a todas las LAN 802 |
| MAC (control de acceso al medio) | Direccionamiento físico (direcciones MAC de 48 bits), formato de trama y método de acceso al medio; específica de cada tecnología (802.3, 802.11) |
| Capa física | Medio, codificación, señalización y conectores |

- Dirección MAC: 48 bits en hexadecimal (00:1A:2B:3C:4D:5E); los 24 primeros identifican al fabricante (OUI). FF:FF:FF:FF:FF:FF es la dirección de difusión. En el primer byte, el bit de menor peso indica individual (0) o de grupo, es decir, multidifusión (1); el siguiente, universal (0) o administrada localmente (1).
- Grupos de trabajo IEEE 802: 802.1 (puentes, VLAN, seguridad: 802.1Q, 802.1X, 802.1AE), 802.2 (LLC), 802.3 (Ethernet), 802.5 (Token Ring), 802.11 (wifi), 802.15 (redes personales: Bluetooth, Zigbee), 802.16 (WiMAX).

### 2. Topologías
| Topología | Descripción | Ventajas e inconvenientes |
| --- | --- | --- |
| Bus | Todos los nodos conectados a un mismo cable troncal; en los extremos, terminadores que absorben la energía de la señal y evitan interferencias por reflexión | Barata y sencilla; un corte del cable deja la red sin servicio y las colisiones aumentan con los equipos (10BASE2, 10BASE5) |
| Estrella | Todos los nodos conectados directamente a un nodo central (switch) | La más usada: fácil de gestionar y ampliar, un fallo de un cable solo afecta a un equipo; el nodo central es un punto único de fallo |
| Estrella extendida o jerárquica / árbol | Varias estrellas unidas en niveles (núcleo, distribución y acceso) | Escalable; la habitual en edificios y campus |
| Anillo | Cada nodo conectado a dos vecinos formando un círculo; los datos circulan en un sentido | Token Ring y FDDI (doble anillo para tolerancia a fallos) |
| Malla | Cada nodo conectado a varios (malla parcial) o a todos (malla completa: n(n−1)/2 enlaces) | Máxima redundancia y coste; en redes troncales y redes inalámbricas en malla |
| Híbrida | Combinación de las anteriores | La más común en redes reales |

- Topología física (cómo están los cables) frente a lógica (cómo circulan los datos): un hub en estrella física se comporta como un bus lógico.
- Diseño jerárquico de Cisco en tres capas: núcleo (core, alta velocidad y redundancia), distribución (políticas, enrutamiento entre VLAN) y acceso (conexión de los usuarios). En centros de datos se usa la arquitectura spine-leaf.

### 3. Técnicas de transmisión y medios en las LAN
- Transmisión en banda base: la señal digital ocupa todo el ancho de banda del medio (Ethernet). Banda ancha: el medio se divide en canales de frecuencia (por ejemplo, la televisión por cable).
- Codificación: Manchester (10 Mbit/s), 4B/5B con MLT-3 (100BASE-TX), PAM-5 (1000BASE-T, por los 4 pares), PAM-16 (10GBASE-T), 8B/10B y 64B/66B en fibra.
- Semidúplex (con hub, colisiones) frente a dúplex completo (con switch, sin colisiones). La autonegociación ajusta velocidad y dúplex; un desajuste de dúplex provoca errores y lentitud.
- Cableado estructurado (ANSI/TIA-568, ISO/IEC 11801, EN 50173): subsistemas de campus o backbone de campus, vertical o troncal de edificio y horizontal; salas de equipos y armarios de telecomunicaciones (racks con paneles de parcheo). Longitud máxima del canal de cobre: 100 m (90 m de enlace permanente más 10 m de latiguillos).
- Etiquetado y documentación del cableado según TIA-606; certificación de los enlaces con equipos de medida.

### 4. Ethernet (IEEE 802.3)
| Estándar | Velocidad | Medio y alcance |
| --- | --- | --- |
| 10BASE-T | 10 Mbit/s | Par trenzado Cat 3, 100 m |
| 100BASE-TX (Fast Ethernet) | 100 Mbit/s | Cat 5, 100 m |
| 100BASE-FX | 100 Mbit/s | Fibra multimodo |
| 1000BASE-T (Gigabit) | 1 Gbit/s | Cat 5e, 100 m, 4 pares |
| 1000BASE-SX | 1 Gbit/s | SOLO fibra multimodo, 850 nm, de 220 a 550 m según la fibra (550 m con OM2) |
| 1000BASE-LX | 1 Gbit/s | Fibra monomodo (5 km según la norma; 10 km con los transceptores LX/LH) o multimodo (550 m), 1310 nm |
| 10GBASE-T | 10 Gbit/s | Cat 6A a 100 m (Cat 6 hasta 55 m) |
| 10GBASE-SR / LR / ER | 10 Gbit/s | SR: multimodo, 300 m con OM3 y 400 m con OM4 / LR: monomodo, 10 km / ER: monomodo, 40 km |
| 25GBASE-T y 40GBASE-T | 25 y 40 Gbit/s | Cat 8, hasta 30 m |
| 40GBASE-SR4 (QSFP+) | 40 Gbit/s | Multimodo con conector MPO: 100 m con OM3 y 150 m con OM4 |
| 100GBASE-SR4 / LR4 (QSFP28) | 100 Gbit/s | Multimodo / monomodo |
| 200, 400 y 800 GbE y 1,6 TbE | 200 Gbit/s a 1,6 Tbit/s | Centros de datos (QSFP-DD, OSFP). El de 1,6 Tbit/s es el IEEE 802.3dj, aprobado el 9-12-2026 |

- Nomenclatura: velocidad + tipo de señal (BASE = banda base) + medio (T = par trenzado; S = short, láser de onda corta en multimodo; L = long, onda larga; F o X = fibra).
- Formato de la trama Ethernet II: preámbulo (7 bytes) y delimitador de inicio SFD (1), dirección MAC de destino (6), de origen (6), tipo o longitud (2: 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP), datos (46 a 1500 bytes; se rellena si hay menos) y secuencia de comprobación FCS (4, CRC-32). Tamaño de trama: 64 a 1518 bytes (1522 con etiqueta 802.1Q). MTU estándar: 1500 bytes.
- Tramas jumbo: tramas con carga útil de hasta unos 9.000 bytes, no estandarizadas por IEEE; reducen la sobrecarga en redes de almacenamiento (iSCSI) y centros de datos. Todos los equipos del camino deben admitirlas.
- Ethernet de energía eficiente (802.3az) reduce el consumo en los periodos de inactividad.
- Otros transceptores de 1 Gbit/s (distractores habituales): 1000BASE-EX, monomodo, 40 km; 1000BASE-ZX, monomodo a 1550 nm, unos 70 km y no normalizado por IEEE.
- 100GBASE-SR4 llega a 70 m con OM3 y a 100 m con OM4; 100GBASE-LR4, a 10 km en monomodo.

### 5. Alimentación a través de Ethernet (PoE)
| Estándar | Nombre | Potencia en el equipo de origen (PSE) | Potencia en el dispositivo (PD) |
| --- | --- | --- | --- |
| IEEE 802.3af (2003) | PoE (Tipo 1) | 15,4 W | 12,95 W |
| IEEE 802.3at (2009) | PoE+ (Tipo 2) | 30 W | 25,5 W |
| IEEE 802.3bt (2018), Tipo 3 | PoE++ o 4PPoE | 60 W | 51 W |
| IEEE 802.3bt (2018), Tipo 4 | PoE++ o 4PPoE | 90 W (hasta unos 100 W) | 71,3 W |

- El último estándar de PoE es el 802.3bt (PoE++), que usa los 4 pares del cable y se subdivide en dos tipos: Tipo 3 y Tipo 4. Es falso que el último sea el 802.3at.
- PSE (equipo que suministra la energía: switch PoE o inyector) y PD (dispositivo alimentado: teléfono IP, cámara, punto de acceso). El PSE detecta y clasifica al PD antes de darle energía; la distancia sigue siendo 100 m.
- Usos: teléfonos IP, puntos de acceso wifi, cámaras de vigilancia, iluminación y sensores IoT.
- PoE activo y PoE pasivo (preguntado en 2024): el activo es el normalizado (802.3af, at y bt) y negocia antes de dar energía; el PASIVO no sigue ningún estándar IEEE: entrega una tensión fija (por ejemplo, 24 V) sin comprobar nada y puede dañar un equipo que no sea compatible.

### 6. Métodos de acceso al medio
| Método | Cómo funciona | Tecnología |
| --- | --- | --- |
| CSMA/CD (acceso múltiple con detección de portadora y detección de colisiones) | Escucha antes de transmitir; si detecta una colisión, envía una señal de atasco (jam) y espera un tiempo aleatorio (retroceso exponencial binario) antes de reintentar | Ethernet en semidúplex (con hubs). En full-duplex no se usa |
| CSMA/CA (con prevención o evitación de colisiones) | Escucha, espera un tiempo aleatorio y confirma cada trama con ACK; opcionalmente reserva el canal con RTS/CTS (problema del nodo oculto) | Wifi (802.11) |
| Paso de testigo (token passing) | Solo transmite quien posee una trama especial (testigo) que circula entre las estaciones: acceso determinista, sin colisiones | Token Ring (802.5), FDDI, Token Bus (802.4) |
| Sondeo (polling) | Una estación principal pregunta por turnos a las demás | Sistemas centralizados, Bluetooth (maestro y esclavos) |
| Acceso por división (TDMA, FDMA, CDMA, OFDMA) | Reparte el medio por tiempo, frecuencia, código o subportadoras | Redes móviles, Wi-Fi 6 |

- Métodos de contienda (aleatorios): ALOHA, ALOHA ranurado, CSMA, CSMA/CD y CSMA/CA. Métodos deterministas: paso de testigo y sondeo.
- Dominio de colisión: conjunto de equipos cuyas transmisiones pueden colisionar (los puertos de un hub). Dominio de difusión: conjunto de equipos que reciben una trama de difusión (todos los de una VLAN o subred; lo delimitan los routers).

### 7. Dispositivos de interconexión
| Dispositivo | Capa OSI | Función |
| --- | --- | --- |
| Repetidor | 1 (física) | Regenera y amplifica la señal para ampliar la distancia |
| Concentrador (hub) | 1 | Repetidor multipuerto: reenvía todo por todos los puertos; un único dominio de colisión. Obsoleto |
| Puente (bridge) | 2 (enlace) | Une dos segmentos y filtra por dirección MAC |
| Conmutador (switch) | 2 (y 3 los multicapa) | Puente multipuerto: aprende las MAC de origen en su tabla (CAM) y reenvía cada trama solo por el puerto de destino; cada puerto es un dominio de colisión. Inunda las tramas de destino desconocido y las de difusión |
| Punto de acceso (AP) | 2 | Conecta los clientes inalámbricos con la red cableada |
| Router o encaminador | 3 (red) | Interconecta redes distintas y decide el camino con su tabla de encaminamiento (rutas estáticas o protocolos dinámicos como OSPF o BGP); separa dominios de difusión |
| Switch de capa 3 | 2-3 | Conmuta y enruta entre VLAN a velocidad de hardware (interfaces SVI) |
| Pasarela (gateway) | 4-7 | Interconecta redes con protocolos distintos y traduce entre ellos (por ejemplo, pasarela VoIP). En TCP/IP se llama también pasarela a la puerta de enlace por defecto |
| Cortafuegos y balanceador | 3-7 | Filtrado de seguridad / reparto de la carga entre servidores |

- Modos de conmutación de un switch: almacenamiento y reenvío (store-and-forward: recibe la trama completa y comprueba el FCS), corte (cut-through: reenvía al leer la MAC de destino, menor latencia pero propaga errores) y libre de fragmentos (fragment-free: lee los primeros 64 bytes).
- Switches gestionables (VLAN, SNMP, QoS, seguridad) frente a no gestionables.
- Formatos de transceptor según el estándar: QSFP+ admite velocidades de hasta 40 Gbit/s.
- Convertidor de medios (media converter): dispositivo de capa 1 que une dos medios distintos, por ejemplo cobre y fibra. No usa tablas de encaminamiento.

### 8. VLAN, árbol de expansión y agregación de enlaces
- VLAN (IEEE 802.1Q): divide un switch físico en varias redes lógicas, cada una con su dominio de difusión. Los enlaces troncales transportan varias VLAN insertando en la trama una etiqueta de 4 bytes: TPID (identificador del protocolo, 0x8100, 16 bits), PCP (Priority Code Point, 3 bits: 8 niveles de prioridad o clase de servicio, el antiguo 802.1p), DEI (1 bit, elegible para descarte) y VID (12 bits: VLAN 1 a 4094; la 0 y la 4095 están reservadas). La VLAN nativa viaja sin etiquetar.
- STP (Spanning Tree Protocol, IEEE 802.1D): evita los bucles de capa 2 (que provocan tormentas de difusión) en redes con enlaces redundantes. Los switches intercambian BPDU (Bridge Protocol Data Units), eligen un puente raíz (el de menor identificador de puente: prioridad + MAC) y bloquean los enlaces que formarían bucles. Estados de puerto en STP: bloqueo, escucha, aprendizaje, reenvío y desactivado; la convergencia tarda de 30 a 50 segundos.
- RSTP (Rapid Spanning Tree, IEEE 802.1w): converge en pocos segundos; puertos raíz, designados, alternativos y de respaldo. MSTP (IEEE 802.1s): varias instancias de árbol para grupos de VLAN. Hoy ambos están integrados en IEEE 802.1Q, y la edición 802.1D-2004 está retirada; el examen los sigue citando por su número original. Cisco tiene PVST+ y Rapid PVST+ (un árbol por VLAN).
- Protecciones: PortFast (el puerto de un equipo final pasa directo a reenvío), BPDU Guard (desactiva un puerto de acceso que reciba BPDU), Root Guard.
- Agregación de enlaces (IEEE 802.3ad, hoy 802.1AX; protocolo LACP): une varios enlaces físicos en uno lógico para sumar ancho de banda y dar redundancia (EtherChannel en Cisco).
- No confundas los números: 802.1w es RSTP; 802.1D, STP; 802.1Q, VLAN; 802.1aq, SPB (Shortest Path Bridging), que aprovecha varios caminos a la vez.
- Leer una etiqueta: el campo de control 0xA014 es 1010 0000 0001 0100 en binario → PCP 101 = 5, DEI 0 y VID 0000 0001 0100 = 20.

### 9. Seguridad en los conmutadores
- Port security: limita el número de direcciones MAC permitidas en un puerto y define la acción ante una violación (protect, restrict o shutdown). Las MAC pueden ser estáticas (configuradas a mano), dinámicas (aprendidas y olvidadas al reiniciar) o «sticky»: aprendidas dinámicamente que se convierten en parte de la configuración en ejecución y pueden guardarse de forma permanente en la de arranque.
- Ataques de capa 2 y defensas: desbordamiento de la tabla MAC (port security), suplantación DHCP (DHCP snooping), envenenamiento ARP (inspección ARP dinámica, DAI), salto de VLAN o VLAN hopping (no usar la VLAN nativa para usuarios, desactivar DTP y la negociación automática de troncales), ataques a STP (BPDU Guard, Root Guard).
- Buenas prácticas (guías CCN-STIC 641, routers Cisco, y 644, switches Cisco; el CCN las mantiene publicadas como guías sin soporte): apagar los puertos no usados y asignarlos a una VLAN sin uso, administración solo por SSH y desde una VLAN de gestión, 802.1X en los puertos de acceso, copias de la configuración, firmware actualizado y registro en un syslog central.

### 10. Diseño resuelto: VLAN y direccionamiento de una sede
Se dispone de 10.20.30.0/24 para cuatro VLAN: usuarios (100 equipos), voz (50 teléfonos), servidores (20) y gestión (10). Se reparte de mayor a menor (VLSM).

| VLAN | Necesita | Subred | Rango útil | Difusión |
| --- | --- | --- | --- | --- |
| 10 Usuarios | 100 | 10.20.30.0/25 | .1 a .126 | .127 |
| 20 Voz | 50 | 10.20.30.128/26 | .129 a .190 | .191 |
| 30 Servidores | 20 | 10.20.30.192/27 | .193 a .222 | .223 |
| 99 Gestión | 10 | 10.20.30.224/28 | .225 a .238 | .239 |

- Quedan libres de la .240 a la .255 (una /28). Equipos útiles = 2 elevado a los bits de host, menos 2.
- Ejemplos preguntados: 10.20.30.0/26 → red .0 y difusión .63. 10.1.248.0/21 → difusión 10.1.255.255.
- Método del salto: 256 menos el valor de la máscara en el octeto que cambia. Con /26 (192), el salto es 64: 0, 64, 128 y 192.
- Puertos de ACCESO: una VLAN, sin etiqueta. Puertos TRONCALES: varias VLAN etiquetadas con 802.1Q. Un teléfono IP usa la VLAN de voz etiquetada y pasa la de datos al PC.
- Para comunicar VLAN hace falta capa 3: un switch de capa 3 con interfaces SVI o un router con subinterfaces (router-on-a-stick).
- El DHCP no cruza routers: hace falta un agente de reenvío (DHCP relay, ip helper-address).
- DHCP entre VLAN: las difusiones no cruzan el router. En un equipo Cisco se configura ip helper-address <IP del servidor DHCP> en la interfaz SVI de la VLAN de los CLIENTES; el equipo reenvía la petición al servidor como unidifusión (agente de retransmisión DHCP, preguntado en 2025).

### 11. Configuración básica de un switch (estilo Cisco)
- Crear una VLAN: vlan 10 → name USUARIOS.
- Puerto de acceso: interface g0/1 → switchport mode access → switchport access vlan 10 → spanning-tree portfast → spanning-tree bpduguard enable.
- Troncal: interface g0/24 → switchport mode trunk → switchport trunk allowed vlan 10,20,99 → switchport nonegotiate.
- Port security: switchport port-security → maximum 2 → mac-address sticky → violation restrict.
- Acciones ante una violación: PROTECT descarta sin avisar; RESTRICT descarta, registra y cuenta; SHUTDOWN (por defecto) desactiva el puerto (err-disabled).
- Comprobación: show vlan brief, show interfaces trunk, show mac address-table, show spanning-tree, show port-security. Guardar: copy running-config startup-config.

### 12. Cómo elige STP los caminos
- 1) Puente raíz: el de MENOR identificador (prioridad, 32768 por defecto y en múltiplos de 4096, y después la MAC). 2) Cada switch no raíz elige su puerto RAÍZ, el de menor coste hasta el puente raíz. 3) En cada segmento se elige un puerto DESIGNADO. 4) Los demás se bloquean.
- Coste clásico por velocidad: 10 Mbit/s, 100; 100 Mbit/s, 19; 1 Gbit/s, 4; 10 Gbit/s, 2.
- Ejemplo: tres switches en triángulo con enlaces de 1 Gbit/s y prioridades 4096, 32768 y 32768. El primero es la raíz; los otros usan su enlace directo (coste 4); en el enlace entre ellos, un extremo queda bloqueado.
- En el puente raíz, todos los puertos activos son designados.
- Fija a mano la prioridad del núcleo: si no, puede salir elegido raíz el switch más antiguo, por tener la MAC más baja.
- Estados de RSTP: descarte, aprendizaje y reenvío (tres, frente a los cinco de STP).
- Síntomas de un bucle: LED parpadeando a la vez, CPU del switch al máximo, tabla MAC inestable y red caída.

### 13. Rendimiento y diagnóstico de la LAN
- Dominios: un switch de 24 puertos con 2 VLAN tiene 24 dominios de COLISIÓN y 2 de DIFUSIÓN. Un hub de 8 puertos, 1 y 1.
- Trama mínima de 64 bytes: permite detectar colisiones en semidúplex antes de terminar de transmitir. Tramas menores: runts. Mayores de lo permitido: giants.
- Eficiencia con carga de 1.500 bytes: 1.500 / 1.538 = 97,5 %, contando cabecera, FCS, preámbulo y separación entre tramas (38 bytes).
- Presupuesto PoE: 24 cámaras de 12 W necesitan 288 W, más un margen. Un switch de 370 W PoE+ basta, incluso si reserva los 15,4 W completos por puerto (24 × 15,4 = 369,6 W); con 24 puntos de acceso de 25 W (600 W), no.
- Errores de FCS o CRC: cable o conector defectuoso, interferencias o desajuste de dúplex. Colisiones tardías: cable demasiado largo o dúplex distinto en cada extremo.
- Herramientas: comprobador y certificador de cableado, reflectómetro (TDR en cobre, OTDR en fibra), puerto espejo (SPAN) con Wireshark, y SNMP para las estadísticas.
- Topología en anillo (preguntada): enlaces punto a punto entre equipos vecinos que operan en un solo sentido.
- Subcapa LLC (preguntada): sincronización de trama, control de flujo y de errores con independencia del medio.

### 14. Averías resueltas en una red local
| Síntoma | Causa probable | Comprobación y solución |
| --- | --- | --- |
| Un equipo nuevo tiene enlace, pero no llega a su puerta de enlace; los demás, sí | El puerto está en otra VLAN | show vlan brief; corregir switchport access vlan |
| Dos plantas de la VLAN 20 no se ven entre sí; el resto de VLAN, sí | La VLAN 20 no está permitida en el troncal | show interfaces trunk; añadirla con switchport trunk allowed vlan add 20 |
| Al cambiar un PC, el puerto se apaga | Port security con MAC sticky y violación shutdown | show port-security interface; borrar la MAC antigua y reactivar con shutdown y no shutdown |
| El PC tarda unos 30 segundos en tener red al encenderlo | STP pasa por escucha y aprendizaje (15 s cada uno) | Activar PortFast en ese puerto de acceso |
| Toda la red cae al conectar un cable entre dos rosetas | Bucle de capa 2 sin protección | Desconectarlo; activar STP y BPDU Guard |
| Los equipos reciben direcciones de un rango desconocido | Un router doméstico hace de servidor DHCP | DHCP snooping: solo se confía en el puerto del servidor |
| La cámara PoE se reinicia al encender la calefacción o los infrarrojos | Pide más potencia de la que da el puerto | Revisar la clase PoE y el presupuesto del switch |
| El enlace de 10 Gbit/s negocia a 1 Gbit/s | Cable Cat 5e o latiguillo defectuoso | Certificar; usar Cat 6A hasta 100 m |

- Orden de trabajo: capa 1 (LED, cable, potencia PoE), capa 2 (VLAN, troncal, STP, tabla MAC) y capa 3 (IP, máscara, puerta de enlace). Se empieza por abajo.
- switchport trunk allowed vlan 20 SUSTITUYE la lista entera; para añadir una sin quitar las demás hay que escribir add. Es un error clásico que deja sin servicio al resto.
- Un dispositivo de 70 W solo puede alimentarse con 802.3bt de Tipo 4, que entrega 71,3 W en el extremo (preguntado). Con uno de 40 W basta el Tipo 3, que da 51 W.
- Clases de PoE: 0 a 3 son del Tipo 1; la 4, del Tipo 2 (30 W); la 5 y la 6, del Tipo 3 (45 y 60 W); la 7 y la 8, del Tipo 4 (75 y 90 W). Potencias en el switch.
- Una MAC aprendida en dos puertos que cambia sin parar (MAC flapping) indica un bucle o una agregación mal configurada en un extremo.

### 15. Redundancia de la puerta de enlace: HSRP, VRRP y GLBP
Los equipos solo conocen UNA puerta de enlace. Si ese router cae, se quedan sin salida aunque haya otro al lado. Estos protocolos (FHRP, de redundancia del primer salto) hacen que varios routers compartan una IP y una MAC virtuales: los equipos usan esa IP virtual y no notan el cambio.

|  | HSRP | VRRP | GLBP |
| --- | --- | --- | --- |
| Origen | Cisco (RFC 2281, informativa) | Estándar: RFC 9568 (sustituye a la 5798) | Cisco |
| Papeles | Activo y en espera (standby) | Maestro (la RFC de 2024 lo llama «activo») y respaldo (backup) | AVG, que reparte, y AVF, que reenvían |
| ¿Reparten la carga a la vez? | No: solo reenvía el activo | No: solo reenvía el maestro | Sí |
| Transporte | UDP 1985; multidifusión 224.0.0.2 (versión 1) o 224.0.0.102 (versión 2) | Protocolo IP 112; multidifusión 224.0.0.18 | UDP 3222; multidifusión 224.0.0.102 |
| MAC virtual | 0000.0c07.acXX (versión 1) | 00-00-5E-00-01-XX | 0007.b400.XXYY |
| Prioridad por defecto | 100 | 100 (255 si el router es el dueño de la IP) | 100 |
| ¿Recupera el papel al volver? (preempt) | No, hay que activarlo | Sí | El AVG, no: hay que activarlo. Los AVF, sí, a los 30 segundos |

- En los tres gana la prioridad MÁS ALTA. Es lo contrario que en STP, donde gana el identificador más bajo.
- Configuración de HSRP en Cisco: interface vlan 10 → ip address 10.20.30.2 255.255.255.0 → standby 10 ip 10.20.30.1 → standby 10 priority 110 → standby 10 preempt. El segundo switch usa la .3, la misma IP virtual y la prioridad 100. En los PC, la puerta de enlace es la 10.20.30.1.
- En Linux, VRRP lo da keepalived: vrrp_instance con state, interface, virtual_router_id, priority y virtual_ipaddress. Se comprueba con keepalived -t.
- Repartir sin GLBP: hacer activo a un switch para unas VLAN y al otro para el resto, y que cada uno sea también la raíz de STP de sus VLAN.
- Se comprueba con show standby brief o show vrrp brief.

### 16. Más órdenes de Cisco IOS para el supuesto
Completa la configuración básica del switch con enrutamiento, agregación, filtrado y administración.

| Te piden | Orden | En qué te fijas |
| --- | --- | --- |
| Enrutar entre VLAN en un switch de capa 3 | ip routing; interface vlan 10; ip address 10.20.30.1 255.255.255.0; no shutdown | La IP de la SVI es la puerta de enlace de esa VLAN |
| Enrutar entre VLAN con un router (router on a stick) | interface g0/0.10; encapsulation dot1q 10; ip address 10.20.30.1 255.255.255.0 | Una subinterfaz por VLAN; el puerto del switch va en modo troncal |
| Agregar enlaces con LACP | interface range g0/1-2; channel-group 1 mode active | active y passive son LACP; desirable y auto, PAgP (de Cisco); on no negocia. Passive con passive no forma el canal |
| Puerta de enlace de un switch de capa 2 | ip default-gateway 10.20.99.1 | Solo sirve para administrarlo a distancia; no enruta el tráfico de los usuarios |
| Ruta estática y ruta por defecto | ip route 10.50.0.0 255.255.0.0 10.20.99.2; ip route 0.0.0.0 0.0.0.0 203.0.113.1 | Destino, máscara y siguiente salto |
| Permitir solo HTTPS hacia un servidor | ip access-list extended WEB; permit tcp 10.20.30.0 0.0.0.255 host 10.20.40.10 eq 443; en la interfaz, ip access-group WEB in | La máscara va INVERTIDA (wildcard): /24 es 0.0.0.255. Al final hay un deny implícito de todo |
| Salir a Internet con una sola IP pública (PAT) | access-list 1 permit 10.20.0.0 0.0.255.255; ip nat inside source list 1 interface g0/1 overload | overload es lo que permite compartir la IP. Hay que marcar ip nat inside e ip nat outside en las interfaces |
| Administrar solo por SSH | line vty 0 15; transport input ssh; login local | Antes: hostname, ip domain-name, crypto key generate rsa y un usuario local |
| Elegir la raíz de STP | spanning-tree vlan 10 root primary | Baja la prioridad del switch en esa VLAN |
| Frenar servidores DHCP falsos | ip dhcp snooping; ip dhcp snooping vlan 10; en el puerto del servidor, ip dhcp snooping trust | Todos los puertos son no confiables salvo los marcados |
| Copiar el tráfico de un puerto a una sonda (SPAN) | monitor session 1 source interface g0/1; monitor session 1 destination interface g0/24 | Es la réplica de puertos que necesitan un IDS o Wireshark |
| Ver interfaces, rutas y vecinos | show ip interface brief; show ip route; show etherchannel summary; show cdp neighbors; show lldp neighbors | En show ip route: C conectada, S estática, O OSPF, D EIGRP, B BGP y S* ruta por defecto |
| Guardar la configuración | copy running-config startup-config (o write memory) | running-config está en la RAM y se pierde al apagar; startup-config, en la NVRAM |

- ACL estándar (1 a 99 y 1300 a 1999): solo mira la IP de ORIGEN; se pone cerca del destino. ACL extendida (100 a 199 y 2000 a 2699): origen, destino, protocolo y puertos; se pone cerca del origen.
- Las reglas se leen en orden y se aplica la PRIMERA que coincide: las más concretas, arriba. Una lista que solo tiene deny lo bloquea todo.
- Máscara inversa: 255.255.255.255 menos la máscara. Para /26 (255.255.255.192) es 0.0.0.63; para /20 (255.255.240.0), 0.0.15.255.

### 17. Cómo lo pregunta el tribunal
- Primera parte: definiciones de topologías (estrella, función de los terminadores en bus), qué especifica 802.3, CSMA/CD, el campo PCP de 802.1Q, número de estándar de RSTP (802.1w), BPDU, trama jumbo (9.000 bytes), 1000BASE-SX, QSFP+ (40 Gbit/s), PoE (último estándar 802.3bt, PoE++ en Tipos 3 y 4), SOHO, qué dispositivo usa tablas de encaminamiento (router), MAC sticky.
- Supuesto: elegir la categoría de cableado para una velocidad y distancia (Cat 6A para 10 Gbit/s a 100 m; Cat 8 para unos 30 Gbit/s), dimensionar PoE para cámaras o puntos de acceso, diseñar VLAN y troncales.

### Trampas típicas del tribunal INAP
- El último estándar PoE es el 802.3bt (PoE++), no el 802.3at (PoE+).
- PoE++ se divide en Tipo 3 (60 W) y Tipo 4 (90-100 W).
- 1000BASE-SX es fibra MULTIMODO; 1000BASE-LX admite monomodo.
- QSFP+ es 40 Gbit/s; QSFP28 es 100 Gbit/s; SFP+ es 10 Gbit/s.
- RSTP es 802.1w; STP es 802.1D; MSTP es 802.1s.
- La prioridad (CoS) en la etiqueta 802.1Q va en el campo PCP (3 bits), no en el VID.
- CSMA/CD detecta colisiones (Ethernet); CSMA/CA las evita (wifi).
- 802.3 es Ethernet; 802.11 es wifi; 802.5 es Token Ring.
- Los terminadores de un bus absorben la señal para evitar reflexiones; no amplifican.
- Un hub es de capa 1 y forma un único dominio de colisión; el switch separa dominios de colisión; el router, de difusión.
- El dispositivo que usa tablas de encaminamiento es el router (el switch usa una tabla MAC).
- Una MAC sticky se aprende dinámicamente pero queda en la configuración.
- Las tramas jumbo llevan unos 9.000 bytes de carga útil; la MTU estándar es 1500.
- SOHO significa Small Office, Home Office.
- El puente raíz es el de MENOR identificador, no el de mayor prioridad numérica.
- Para comunicar dos VLAN hace falta un equipo de capa 3.
- Un switch separa dominios de colisión, y las VLAN, los de difusión.
- Shutdown es la acción por defecto de port security.
- PortFast se usa solo en puertos de equipos finales.
- LACP es el estándar IEEE; PAgP es de Cisco.
- «switchport trunk allowed vlan 20» sustituye la lista; para añadir se usa «add».
- Un equipo de 70 W exige PoE 802.3bt de Tipo 4.
- PoE PASIVO no cumple ningún estándar IEEE y no negocia; el activo (802.3af, at, bt), sí.
- En HSRP y VRRP gana la prioridad más ALTA; en STP, el identificador más BAJO.
- LACP: active con active o active con passive. Passive con passive no funciona, porque ninguno empieza.
- Toda ACL de Cisco termina en un deny de todo que no se ve.
- ACL estándar, cerca del destino; ACL extendida, cerca del origen.

### Flashcards de memorización rápida
- **P:** Topología en estrella **R:** Todos los nodos conectados directamente a un nodo central.
- **P:** Función de los terminadores en un bus **R:** Absorber la energía de la señal al final del cable y evitar reflexiones.
- **P:** Qué especifica IEEE 802.3 **R:** Ethernet: métodos de acceso y transmisión.
- **P:** CSMA/CD **R:** Acceso múltiple con detección de portadora y detección de colisiones.
- **P:** Campos de la etiqueta 802.1Q **R:** TPID (0x8100), PCP (3 bits, prioridad), DEI (1 bit) y VID (12 bits).
- **P:** Paquetes de STP **R:** BPDU (Bridge Protocol Data Units).
- **P:** Estándar de RSTP **R:** IEEE 802.1w.
- **P:** Trama jumbo **R:** Carga útil de hasta unos 9.000 bytes.
- **P:** 1000BASE-SX **R:** Gigabit Ethernet sobre fibra multimodo (850 nm).
- **P:** Velocidad de QSFP+ **R:** Hasta 40 Gbit/s.
- **P:** Versiones de PoE **R:** 802.3af (15,4 W), 802.3at PoE+ (30 W), 802.3bt PoE++ (Tipo 3 60 W, Tipo 4 90-100 W).
- **P:** Cable para unos 30 Gbit/s **R:** Categoría 8 (hasta 30 m).
- **P:** MAC sticky **R:** Aprendida dinámicamente, pasa a la configuración en ejecución y puede guardarse.
- **P:** Dispositivo con tabla de encaminamiento **R:** Router (capa 3).
- **P:** Agregación de enlaces **R:** IEEE 802.3ad / 802.1AX con LACP.
- **P:** Red y difusión de 10.20.30.0/26 **R:** 10.20.30.0 y 10.20.30.63.
- **P:** Difusión de 10.1.248.0/21 **R:** 10.1.255.255.
- **P:** Elección del puente raíz en STP **R:** Menor identificador: prioridad y, si empatan, menor MAC.
- **P:** Acciones de port security **R:** Protect, restrict y shutdown (por defecto).
- **P:** ¿Qué necesita el DHCP para llegar a otra VLAN? **R:** Un agente de reenvío (DHCP relay).
- **P:** PoE activo frente a PoE pasivo **R:** Activo: normalizado por IEEE, detecta y negocia. Pasivo: tensión fija, sin estándar IEEE ni negociación.
- **P:** Alcance de 10GBASE-SR, LR y ER **R:** SR: 300 m (OM3) o 400 m (OM4). LR: 10 km. ER: 40 km.
- **P:** ¿Para qué sirven HSRP y VRRP? ¿Cuál es el estándar? **R:** Para que varios routers compartan una puerta de enlace virtual y uno releve a otro. VRRP es el estándar; HSRP es de Cisco.
- **P:** ¿Qué protocolo de redundancia de puerta de enlace reparte además la carga? **R:** GLBP, de Cisco.
- **P:** ¿Cuál es la máscara inversa (wildcard) de una /26? **R:** 0.0.0.63
- **P:** ¿Diferencia entre running-config y startup-config? **R:** running-config: la que está en uso, en RAM. startup-config: la que se carga al arrancar, en NVRAM.
- **P:** ¿Dónde se coloca una ACL estándar y dónde una extendida? **R:** La estándar, cerca del destino (solo mira el origen); la extendida, cerca del origen.

### Preguntas oficiales reales INAP 2019-2025 (19 preguntas)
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
15. **[2025]** Según el modelo de referencia para redes locales de la IEEE, la capa de enlace de datos se divide en dos subcapas. ¿Cuál de ellas se encarga de la sincronización de tramas, control de flujo y la detección de errores de transmisión independientemente del medio físico?
   - **Respuesta correcta:** Subcapa de Control de Enlace Lógico (LLC).
   - **Clave:** La subcapa LLC (IEEE 802.2) se encarga de la sincronización de tramas, el control de flujo y la detección de errores con independencia del medio. La subcapa MAC depende del medio y controla el acceso a él.
16. **[2025]** ¿Qué dispositivo de interconexión de redes es capaz de segmentar los dominios de colisión, pero mantiene un único dominio de difusión?
   - **Respuesta correcta:** Un switch.
   - **Clave:** Cada puerto de un switch es un dominio de colisión distinto, pero todos los puertos (sin VLAN) comparten un mismo dominio de difusión. El router separa también los dominios de difusión y el hub no separa ninguno.
17. **[2024]** Indique la respuesta INCORRECTA respecto a PoE (Power over Ethernet):
   - **Respuesta correcta:** El último estándar de PoE activo es el IEEE 802.3at.
   - **Clave:** El estándar PoE activo más reciente es IEEE 802.3bt (PoE++, hasta 60 o 90 W), posterior a 802.3af (15,4 W) y 802.3at (30 W).
18. **[2022]** Dentro de la topología de las redes de área local, aquella que se caracteriza por existir un enlace punto a punto directo entre los Equipos Terminal de Datos (DTE) vecinos que operan en un solo sentido, se denomina:
   - **Respuesta correcta:** Topología de anillo.
   - **Clave:** En la topología en anillo, cada equipo se conecta punto a punto con sus vecinos y los datos circulan en un solo sentido (por ejemplo, Token Ring o FDDI).
19. **[2022]** Indique la respuesta correcta respecto a correspondencia entre los grupos de trabajo de la familia IEEE 802 y su nomenclatura:
   - **Respuesta correcta:** 802.11 – Wireless LAN
   - **Clave:** 802.11 son las redes de área local inalámbricas. 802.1 son los protocolos de capa superior y de puenteo, 802.3 Ethernet y 802.19 la coexistencia inalámbrica.
