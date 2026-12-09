#!/usr/bin/env python3
"""Reclasifica todas las preguntas (propias, oficiales INAP y supuestos) al programa
oficial de 34 temas del Anexo V (BOE-A-2026-24839): Bloque I (9), II (6), III (9), IV (10).

Método reproducible y auditable:
  1. Puntuación por palabras clave de cada tema (reglas de abajo).
  2. Prior de la etiqueta anterior (mapeada del antiguo Bloque II de 4 temas).
  3. En los exámenes oficiales, el INAP ordena las preguntas siguiendo el programa,
     así que se aplica un Viterbi que favorece una secuencia de temas no decreciente.
  4. Las correcciones manuales (OVERRIDES) mandan sobre todo lo anterior.

Uso:  python3 scripts/reclasificar_34_temas.py [--dry-run] [--report]
Salida: examenes_json/*.json, catalogo_oficiales.json/.js y data/bank.js actualizados,
        y scripts/reclasificacion_informe.tsv para revisión humana.
"""
import json, re, sys, unicodedata, glob, os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))

TEMAS = [('I', i) for i in range(1, 10)] + [('II', i) for i in range(1, 7)] + \
        [('III', i) for i in range(1, 10)] + [('IV', i) for i in range(1, 11)]
IDX = {k: n for n, k in enumerate(TEMAS)}

def norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')

# Palabras clave por tema (sin tildes, en minúsculas). Peso 3 = muy específica, 1 = genérica.
KW = {
 ('I',1): {3:['constitucion espanola','art. 1 de la ce','titulo preliminar','sucesion al trono','la corona','derechos fundamentales','recurso de amparo','reforma constitucional','estado de alarma','estado de excepcion','estado de sitio','regencia','refrendo'],1:['constitucion','ce ','rey','libertades publicas']},
 ('I',2): {3:['cortes generales','congreso de los diputados','senado','tribunal constitucional','defensor del pueblo','diputados','senadores','circunscripcion electoral','iniciativa legislativa','ley organica','decreto-ley','decreto legislativo'],1:['camaras','legislatura']},
 ('I',3): {3:['consejo de ministros','presidente del gobierno','ley 50/1997','ley del gobierno','mocion de censura','cuestion de confianza','vicepresidente','comisiones delegadas','secretarios de estado','ley 40/2015','administracion general del estado','subsecretario','delegado del gobierno'],1:['gobierno','ministro','ministerio']},
 ('I',4): {3:['trebep','estatuto basico del empleado publico','real decreto legislativo 5/2015','funcionario de carrera','personal laboral','funcionarios interinos','situaciones administrativas','ley 19/2013','transparencia','acceso a la informacion publica','buen gobierno','consejo de transparencia','agenda 2030','objetivos de desarrollo sostenible','ods','gobierno abierto','incompatibilidades','ley 53/1984','plan de gobierno abierto'],1:['empleado publico','empleados publicos','funcionario']},
 ('I',5): {3:['igualdad efectiva','ley organica 3/2007','violencia de genero','ley organica 1/2004','lgtbi','ley 4/2023','personas trans','discapacidad','dependencia','ley 39/2006','real decreto legislativo 1/2013','plan de igualdad','acoso sexual','ley 15/2022','paridad'],1:['igualdad','mujeres']},
 ('I',6): {3:['sociedad de la informacion','firma electronica','eidas','ley 6/2020','documento nacional de identidad','dni electronico','dnie','agenda digital','espana digital','ley 56/2007','factura electronica','ley 34/2002','lssi','certificado cualificado','prestadores de servicios de confianza','sello de tiempo','cartera europea de identidad'],1:['certificado electronico','certificados electronicos','firma']},
 ('I',7): {3:['proteccion de datos','rgpd','reglamento general de proteccion','ley organica 3/2018','lopdgdd','delegado de proteccion','derechos digitales','agencia espanola de proteccion','aepd','reglamento europeo de inteligencia artificial','reglamento de ia','reglamento (ue) 2024/1689','ley de ia','responsable del tratamiento','encargado del tratamiento','evaluacion de impacto'],1:['datos personales','tratamiento de datos']},
 ('I',8): {3:['ley 39/2015','procedimiento administrativo comun','esquema nacional de seguridad','real decreto 311/2022','ens','esquema nacional de interoperabilidad','eni','real decreto 4/2010','ccn-stic 8','normas tecnicas de interoperabilidad','expediente electronico','documento electronico','notificaciones electronicas','categoria de seguridad','declaracion de aplicabilidad','perfil de cumplimiento'],1:['interoperabilidad','administracion electronica']},
 ('I',9): {3:['sede electronica','real decreto 203/2021','cl@ve','clave pin','clave permanente','plataforma de intermediacion','punto de acceso general','carpeta ciudadana','sistema de interconexion de registros','geiser','orve','notific@','dehu','@firma','red sara','infraestructuras y servicios comunes','registro electronico','apoderamientos','habilita','fire','port@firmas','inside','archive'],1:['identificacion y autenticacion','canales']},
 ('II',1): {3:['unidad de control','alu','unidad aritmetico','registro de instruccion','contador de programa','memoria cache','cache l1','nivel de cache','von neumann','harvard','risc','cisc','bus del sistema','complemento a 2','complemento a dos','hexadecimal','binario','octal','ieee 754','coma flotante','placa base','chipset','memoria ram','dram','sram','eprom','microprocesador','nucleos','pipeline','sistema de informacion: elementos'],1:['procesador','cpu','memoria principal','bit','byte']},
 ('II',2): {3:['periferico','usb','hdmi','displayport','thunderbolt','lightning','impresora','impresion','ipp','ssd','hdd','disco duro','latencia rotacional','nvme','sata','m.2','pcie','resolucion','pantalla','monitor','escaner','digitalizacion','videoconferencia','webcam','tinta','laser','toner','ppp','dpi','raton','teclado','sas ','interfaz hardware','conector','bluray','cinta lto','lto'],1:['almacenamiento','dispositivo']},
 ('II',3): {3:['arbol binario','arboles','arbol ','rojo-negro','2-3-4','avl','grafo','grafos','pila','tad','tipo abstracto','lista enlazada','cola ','ordenacion','quicksort','mergesort','burbuja','complejidad','o(n','hash','tabla de dispersion','dijkstra','preorden','inorden','postorden','organizacion de ficheros','fichero secuencial','indexado','csv','rfc 4180','formato de fichero','formatos de','av1','codec','jpeg','png','mp4','json','yaml','pdf/a','odf','ooxml'],1:['algoritmo','estructura de datos','fichero']},
 ('II',4): {3:['sistema operativo','sistemas operativos','kernel','nucleo del sistema','planificacion de cpu','planificacion','quantum','round robin','proceso','procesos','hilo','hilos','multitarea','interbloqueo','semaforo','memoria virtual','paginacion','segmentacion','bloque de control','pcb','android','ios','macos','windows 11','windows 10','dalvik','art ','apk','sandbox','hal ','capas de personalizacion','one ui'],1:['windows','unix','linux']},
 ('II',5): {3:['sistema gestor de bases de datos','sgbd','sgdb','orientada a objetos','orientadas a objetos','oid','oql','odmg','nosql','mongodb','cassandra','redis','neo4j','cypher','orientada a grafos','clave-valor','documental','columnar','acid','teorema cap','base de datos distribuida','diccionario de datos','arquitectura ansi/sparc','tres niveles','transaccion','sgbdr','sgbdoo','codd'],1:['base de datos','bases de datos']},
 ('II',6): {3:['inteligencia artificial','machine learning','aprendizaje automatico','aprendizaje profundo','deep learning','red neuronal','redes neuronales','llm','modelo de lenguaje','ia generativa','procesamiento del lenguaje natural','inteligencia de negocio','business intelligence','data warehouse','almacen de datos','datamart','data mart','olap','oltp','molap','rolap','holap','kimball','inmon','cubo','tabla de hechos','dimension','cuadro de mando','balanced scorecard','kpi','mineria de datos','data mining','etl','big data','outrigger','copo de nieve','estrella'],1:['ia ','prompt']},
 ('III',1): {3:['entidad/relacion','entidad-relacion','modelo e/r','entidad','atributo','cardinalidad','normalizacion','forma normal','1fn','2fn','3fn','fnbc','boyce','dependencia funcional','clave primaria','clave candidata','clave ajena','clave foranea','integridad referencial','diseno logico','diseno fisico','diseno conceptual','modelo relacional','anomalias','tupla','grado de una relacion','algebra relacional'],1:['tabla','relacion']},
 ('III',2): {3:['lenguaje de programacion','lenguajes de programacion','tipo de dato','tipos de datos','bucle','do...while','do…while','while','recursividad','recursivo','subprograma','paso por valor','paso por referencia','compilador','interprete','compilado','python','c++','operador','operacion logica','x^y','variable','array','vector','estructura de control','tipado','acoplamiento','cohesion','diseno modular'],1:['programa','funcion']},
 ('III',3): {3:['sql','select','insert','update','delete from','group by','having','join','inner join','left join','where','procedimiento almacenado','procedimientos almacenados','disparador','disparadores','trigger','ddl','dml','dcl','grant','revoke','create table','alter table','vista','cursor','commit','rollback','pl/sql','t-sql','evento'],1:['consulta']},
 ('III',4): {3:['orientada a objetos','orientacion a objetos','poo','clase','clases','herencia','polimorfismo','sobrecarga','encapsulamiento','encapsulacion','abstraccion','patron de diseno','patrones','singleton','factory','observer','decorator','mvc','uml','diagrama de','casos de uso','solid','inversion de dependencias','grasp','generalizacion','agregacion','composicion','interfaz','metodo'],1:['objeto','objetos']},
 ('III',5): {3:['java ee','jakarta','j2ee','servlet','jsp','jsf','ejb','jpa','jdbc','jndi','jms','cdi','hibernate','spring','.net','c#','vb.net','clr','cil','msil','ensamblado','ensamblados','nuget','asp.net','blazor','maui','entity framework','razor','java','jvm','bytecode','abstract','implements','extends'],1:['framework']},
 ('III',6): {3:['cliente/servidor','cliente-servidor','multicapa','tres capas','n capas','servicio web','servicios web','soap','wsdl','uddi','rest','restful','api rest','graphql','grpc','json-rpc','xml-rpc','ws-security','ws-trust','ws-','soa','esb','oasis','saml','oauth','openid','middleware','rpc','corba','microservicio'],1:['servidor de aplicaciones','api']},
 ('III',7): {3:['html','css','javascript','typescript','dom','xml','xslt','xpath','xsd','dtd','navegador','motor web','gecko','blink','webkit','front-end','frontend','back-end','ajax','angular','react','vue','php','node.js','pwa','responsive','multidispositivo','multiplataforma','web components','webassembly','cookies','localstorage'],1:['web','pagina']},
 ('III',8): {3:['accesibilidad','wcag','une-en 301 549','en 301 549','real decreto 1112/2018','diseno universal','usabilidad','experiencia de usuario','heuristicas','nielsen','owasp','sast','dast','iast','xss','cross-site','inyeccion sql','sql injection','csrf','seguridad en el desarrollo','analisis de codigo','debilidades de una aplicacion','desarrollo seguro','ssdlc','confidencialidad','disponibilidad'],1:['seguridad']},
 ('III',9): {3:['git','repositorio','control de versiones','subversion','svn','merge','branch','commit','integracion continua','despliegue continuo','ci/cd','jenkins','gitlab','github','maven','gradle','scrum','kanban','sprint','agil','agiles','metrica v3','metrica','ciclo de vida','cascada','pruebas','prueba unitaria','junit','selenium','jmeter','pruebas de carga','sonarqube','raci','documentacion','javadoc','doxygen','devops','plataformas colaborativas','trabajo colaborativo','producto orientado a las pruebas'],1:['metodologia','proyecto']},
 ('IV',1): {3:['administracion del sistema','chmod','chown','ls ','mv ','cp ','grep','netstat','ss -','apt','apt-get','yum','dnf','systemctl','crontab','/etc','/var','/home','directorio','bash','shell','powershell','cmd','sfc','dism','regedit','registro de windows','windows server','directorio activo','active directory','gpo','directiva de grupo','objeto de directorio','unidad organizativa','servicios en ejecucion','tasklist','services.msc','sudo','root','journalctl','hostname','mkdir','tar ','gzip','uname','net localgroup','iisreset','iis','lvm','lvextend','auditd','fsck','dnf','firewall-cmd','sysctl','parche','actualizacion','mantenimiento'],1:['comando','linux','windows']},
 ('IV',2): {3:['administracion de bases de datos','dba','rman','oracle','tablespace','copia de seguridad','copias de seguridad','backup','respaldo','recuperacion','rto','rpo','incremental','diferencial','san','nas','das','iscsi','fibre channel','raid','almacenamiento en red','lun','virtualizacion','hipervisor','hypervisor','vmware','hyper-v','kvm','vdi','escritorio virtual','maquina virtual','ntfs','exfat','fat32','ext4','sistema de ficheros','formato de disco','deduplicacion'],1:['almacenamiento','disco']},
 ('IV',3): {3:['correo electronico','servidor de correo','smtp','pop3','imap','mx','dkim','spf','dmarc','mime','exchange','postfix','contenedor','contenedores','docker','kubernetes','pod','openshift','microservicios','cloud','nube','iaas','paas','saas','faas','serverless','nube hibrida','nube publica','nube privada','multicloud','nube sara'],1:['correo']},
 ('IV',4): {3:['administracion de redes','red de area local','vlan','dhcp','snmp','mib','monitorizacion','nagios','zabbix','prtg','netflow','trafico','gestion de usuarios','gestion de dispositivos','mdm','gestion de dispositivos moviles','byod','cope','apple business','apple school','intune','jamf','itsm','itil','service desk','inventario','glpi','otrs','ocs','ldap','radius','802.1x','acceso a la red'],1:['red local','usuarios']},
 ('IV',5): {3:['seguridad de los sistemas','seguridad fisica','seguridad logica','amenaza','amenazas','vulnerabilidad','vulnerabilidades','cve','nvd','malware','ransomware','troyano','gusano','phishing','vishing','smishing','ingenieria social','ataque','ataques','ddos','criptografia','cifrado','simetrico','asimetrico','rsa','aes','des','ecdsa','ecc','sha','md5','hash','firma digital','pki','autoridad de certificacion','cpd','centro de proceso','tia 942','tia-942','plenum','tier','sai','climatizacion','magerit','pilar','riesgos','analisis de riesgos','gestion de incidentes','incidencias','ccn-cert','lucia','claudia','carmen','microclaudia','siem','soc','control remoto','herramienta del ccn','soluciones de ciberseguridad','ccn'],1:['seguridad']},
 ('IV',6): {3:['medios de transmision','par trenzado','fibra optica','coaxial','monomodo','multimodo','conmutacion de circuitos','conmutacion de paquetes','frame relay','atm','mpls','rdsi','adsl','ftth','gpon','5g','4g','lte','umts','gsm','comunicaciones moviles','inalambrica','inalambricas','wifi','wi-fi','802.11','wpa','wpa2','wpa3','wps','bluetooth','piconet','scatternet','zigbee','lora','satelite','uit','itu','telefonia','voip','h.323','h.245','sip','videoconferencia','multiplexacion','modulacion','half duplex','full duplex','simplex','equipos terminales'],1:['comunicaciones','transmision']},
 ('IV',7): {3:['modelo osi','osi','tcp/ip','capa de','nivel de red','capa de transporte','capa de enlace','ipv4','ipv6','direccion ip','mascara','subred','cidr','tcp','udp','icmp','arp','rarp','igmp','ospf','bgp','rip','nat','puerto','three-way','ttl','fragmentacion','hosts','direccionamiento','enrutamiento','tabla de enrutamiento','next hop','ruta efectiva','pertenece la red','rango de hosts','spoofing'],1:['protocolo','paquete']},
 ('IV',8): {3:['internet','http','https','http/2','http/3','tls','ssl','dns','url','uri','w3c','ietf','icann','www','codigo de estado','cabecera http','get','post','ftp','sftp','ftps','arpanet','hsts','certificado ssl'],1:['web']},
 ('IV',9): {3:['seguridad perimetral','cortafuegos','firewall','dmz','ids','ips','waf','utm','proxy','proxy inverso','vpn','red privada virtual','redes privadas virtuales','ipsec','ike','ah ','esp','tunel','openvpn','wireguard','acceso remoto','ssh','rdp','nac','bastionado','seguridad en el puesto','antivirus','edr','xdr','honeypot','segmentacion de red','zero trust','emma','visibilidad y control sobre la red'],1:['red','seguridad']},
 ('IV',10): {3:['red local','redes locales','topologia','topologias','bus','anillo','estrella','malla','ethernet','802.3','csma/cd','csma/ca','token ring','token','fddi','hub','concentrador','switch','conmutador','puente','bridge','router','encaminador','repetidor','gateway','pasarela','jumbo frame','jumboframe','mtu','stp','spanning tree','soho','cableado estructurado','categoria 6','cat6','10gbase','1000base','poe','direccion mac','tabla mac','dominio de colision'],1:['lan','interconexion']},
}
# Términos que restan en temas donde inducen a error (ej. «sesion», «capa» genérica)
OLD_II_MAP = {1: [('II',1), ('II',2)], 2: [('II',3)], 3: [('II',4)], 4: [('II',6)]}

# Correcciones manuales tras revisión humana: clave = (examen_id o 'BANK', índice o id) → (b, t)
OVERRIDES_FILE = ROOT / 'scripts' / 'reclasificacion_overrides.json'
OVERRIDES = {k: v for k, v in (json.loads(OVERRIDES_FILE.read_text("utf-8")) if OVERRIDES_FILE.exists() else {}).items() if not k.startswith("_")}

def kw_scores(q):
    txt = ' ' + norm(q['q'] + ' ' + ' '.join(q.get('o', []))) + ' '
    qtxt = ' ' + norm(q['q']) + ' '
    sc = [0.0] * len(TEMAS)
    for k, groups in KW.items():
        s = 0.0
        for w, words in groups.items():
            for kw in words:
                if kw in qtxt: s += w * 1.0
                elif kw in txt: s += w * 0.35
        sc[IDX[k]] = s
    return sc

def prior_scores(q, mapped_old=True):
    sc = [0.0] * len(TEMAS)
    b, t = q.get('b'), q.get('t')
    if not b: return sc
    if b == 'II' and mapped_old:
        for k in OLD_II_MAP.get(int(t or 0), [('II', x) for x in range(1, 7)]):
            sc[IDX[k]] += 2.0
    elif t and (b, int(t)) in IDX:
        sc[IDX[(b, int(t))]] += 2.0
    else:
        for k in TEMAS:
            if k[0] == b: sc[IDX[k]] += 1.0
    return sc

def viterbi(emis, back_pen=6.0):
    n, K = len(emis), len(TEMAS)
    best = [emis[0][:]]; bp = [[-1] * K]
    for i in range(1, n):
        row, brow = [], []
        prev = best[-1]
        # máximo de prev[j] para j<=k (no decreciente) y global (retroceso penalizado)
        pref = []; m = -1e9; arg = 0
        for j in range(K):
            if prev[j] > m: m, arg = prev[j], j
            pref.append((m, arg))
        gmax = max(range(K), key=lambda j: prev[j])
        for k in range(K):
            a = pref[k]
            b = (prev[gmax] - back_pen, gmax)
            v, j = a if a[0] >= b[0] else b
            row.append(v + emis[i][k]); brow.append(j)
        best.append(row); bp.append(brow)
    k = max(range(K), key=lambda j: best[-1][j]); path = [k]
    for i in range(n - 1, 0, -1):
        k = bp[i][k]; path.append(k)
    return path[::-1]

def classify_exam(qs, exam_id):
    """Viterbi sobre las preguntas ordinarias; las de reserva (al final, fuera de orden) se clasifican libres."""
    main_idx = [i for i, q in enumerate(qs) if not q.get('reserva')]
    emis = []
    for i in main_idx:
        kw, pr = kw_scores(qs[i]), prior_scores(qs[i])
        emis.append([kw[j] + pr[j] for j in range(len(TEMAS))])
    path = dict(zip(main_idx, viterbi(emis))) if emis else {}
    out = []
    for i, q in enumerate(qs):
        key = f'{exam_id}#{i}'
        if key in OVERRIDES: out.append(tuple(OVERRIDES[key]))
        elif i in path: out.append(TEMAS[path[i]])
        else: out.append(classify_free(q, key))
    return out

def classify_free(q, key, restrict_block=None):
    if key in OVERRIDES: return tuple(OVERRIDES[key])
    kw, pr = kw_scores(q), prior_scores(q)
    best, bk = -1, None
    for i, k in enumerate(TEMAS):
        if restrict_block and k[0] != restrict_block: continue
        v = kw[i] + pr[i]
        if v > best: best, bk = v, k
    return bk

def main():
    dry = '--dry-run' in sys.argv
    cat_path = ROOT / 'examenes_json' / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    rep = ['origen\tidx\tantes\tdespues\tpregunta']
    changed = 0
    for e in cat['examenes']:
        labels = classify_exam(e['preguntas'], e['id'])
        for i, (q, (b, t)) in enumerate(zip(e['preguntas'], labels)):
            old = f"{q.get('b')}.{q.get('t')}"
            if (q.get('b'), q.get('t')) != (b, t): changed += 1
            rep.append(f"{e['id']}\t{i}\t{old}\t{b}.{t}\t{q['q'][:140]}")
            q['b'], q['t'] = b, t
    for s in cat['supuestos']:
        for i, q in enumerate(s['preguntas']):
            b, t = classify_free({**q, 'b': s['b'], 't': q.get('t')}, f"{s['id']}#{i}", restrict_block=s['b'])
            old = f"{q.get('b')}.{q.get('t')}"
            if (q.get('t')) != t: changed += 1
            rep.append(f"{s['id']}\t{i}\t{old}\t{b}.{t}\t{q['q'][:140]}")
            q['b'], q['t'] = b, t
    # Banco propio
    bank_path = ROOT / 'data' / 'bank.json'
    bank = json.loads(bank_path.read_text('utf-8'))
    for q in bank['preguntas']:
        if q.get('b') == 'II':
            b, t = classify_free(q, f"BANK#{q['id']}", restrict_block='II')
            rep.append(f"BANK\t{q['id']}\tII.{q.get('t')}\t{b}.{t}\t{q['q'][:140]}")
            if t != q.get('t'): changed += 1
            q['t'] = t
    (ROOT / 'scripts' / 'reclasificacion_informe.tsv').write_text('\n'.join(rep), 'utf-8')
    print(f'Cambios de clasificación: {changed}')
    if dry: return
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (ROOT / 'examenes_json' / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')
    bank_path.write_text(json.dumps(bank, ensure_ascii=False, indent=1), 'utf-8')
    # Ficheros individuales
    for e in cat['examenes']:
        f = ROOT / 'examenes_json' / f"{e['id']}_primera_parte.json"
        if f.exists():
            d = json.loads(f.read_text('utf-8')); d['preguntas'] = e['preguntas']
            f.write_text(json.dumps(d, ensure_ascii=False, indent=2), 'utf-8')
    for s in cat['supuestos']:
        m = re.match(r'OF-(.+)-(III|IV)$', s['id'])
        if m:
            f = ROOT / 'examenes_json' / f"{m.group(1)}_supuesto_{m.group(2)}.json"
            if f.exists():
                d = json.loads(f.read_text('utf-8'))
                if 'preguntas' in d: d['preguntas'] = s['preguntas']
                f.write_text(json.dumps(d, ensure_ascii=False, indent=2), 'utf-8')

if __name__ == '__main__':
    main()
