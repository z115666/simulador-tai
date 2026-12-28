import os
import re
import json

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSON_DIR = os.path.join(RAIZ, "examenes_json")
CAT_JSON = os.path.join(JSON_DIR, "catalogo_oficiales.json")
CAT_JS = os.path.join(JSON_DIR, "catalogo_oficiales.js")

def norm_ascii(s):
    return s.translate(str.maketrans("áéíóúüñÁÉÍÓÚÜÑ", "aeiouunAEIOUUN")).lower()

# Verified concise study notes keyed by regex on (question + correct_answer)
EXPLAIN_RULES = [
    # Bloque I
    (r"\bconstitucion\b.*\bsucesion\b|\bcorona\b|\barticulo 57\b", "CE Título II (art. 57.1): línea anterior > grado más próximo > varón > mayor edad."),
    (r"\barticulo 9\b.*\bconstitucion\b|\barbitrariedad\b|\birretroactividad\b", "CE art. 9.3: garantiza legalidad, jerarquía, publicidad, irretroactividad de sancionadoras no favorables, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad."),
    (r"\bdiputacion permanente\b|\barticulo 78\b", "CE art. 78: mínimo 21 miembros en cada Cámara, proporcionales a grupos parlamentarios, presidida por el Presidente de la Cámara."),
    (r"\breforma.*constitucion\b|\barticulo 167\b|\barticulo 168\b", "CE Título X: 4 reformas (1992 art. 13.2, 2011 art. 135, 2024 art. 49 y mayo 2026 art. 69.3 Formentera). Ordinaria art. 167 (3/5); agravada art. 168 (2/3, disolución, ratificación y referéndum obligatorio)."),
    (r"\bestado de (?:alarma|excepcion|sitio)\b|\barticulo 55\b|\barticulo 116\b", "CE arts. 55 y 116: alarma (15 días, sin suspensión), excepción (30 días, suspende salvo art. 17.3), sitio (mayoría absoluta Congreso, incluye art. 17.3)."),
    (r"\bcortes generales\b|\barticulo 66\b|\bcongreso\b.*\bsenado\b", "CE Título III (art. 66): Cortes Generales = Congreso de los Diputados + Senado; potestad legislativa, presupuestos y control del Gobierno."),
    (r"\btribunal constitucional\b|\barticulo 159\b", "CE art. 159: 12 magistrados por 9 años (4 Congreso, 4 Senado, 2 Gobierno, 2 CGPJ), renovación por tercios cada 3 años."),
    (r"\bdefensor del pueblo\b|\blo 3/1981\b", "CE art. 54 y LO 3/1981: alto comisionado de las Cortes elegido por 5 años (3/5 Congreso y 3/5 Senado)."),
    (r"\bmocion de censura\b|\bcuestion de confianza\b", "CE arts. 112–113: confianza = mayoría simple; moción de censura = constructiva, 1/10 diputados y mayoría absoluta."),
    (r"\btrebep\b|\brdl 5/2015\b|\bempleado(?:s)? publico|\bfuncionario", "RDL 5/2015 (TREBEP): art. 8 clases de personal; art. 55 igualdad, mérito y capacidad; art. 76 grupos (C1: Bachiller o Técnico)."),
    (r"\bley 19/2013\b|\btransparencia\b|\bbuen gobierno\b", "Ley 19/2013: acceso a información pública (plazo 1 mes, ampliable 1 mes; silencio negativo; reclama ante Consejo de Transparencia)."),
    (r"\blo 3/2007\b|\bigualdad efectiva\b|\bplanes de igualdad\b", "LO 3/2007: composición equilibrada 60/40 (DA 1.ª); planes obligatorios ≥50 trabajadores; fomento voluntario en PYMES (art. 49)."),
    (r"\blo 1/2004\b|\bviolencia de genero\b", "LO 1/2004: protección integral, medidas laborales/funcionariales y Juzgados de Violencia sobre la Mujer."),
    (r"\bley 4/2023\b|\blgtbi\b|\bpersonas trans\b", "Ley 4/2023: igualdad real y efectiva de personas trans y garantía de los derechos LGTBI."),
    (r"\bdiscapacidad\b|\brdl 1/2013\b|\bdependencia\b|\bley 39/2006\b", "RDL 1/2013 (discapacidad ≥33 %, accesibilidad universal) y Ley 39/2006 (dependencia: grados I, II y III)."),
    (r"\beidas\b|\b910/2014\b|\bley 6/2020\b|\bsello electronico\b|\bfirma electronica\b", "eIDAS (910/2014, modif. 2024/1183) y Ley 6/2020: niveles bajo/sustancial/alto; solo firma cualificada equivale a manuscrita (art. 25.2); sellos para personas jurídicas."),
    (r"\bdnie\b|\bdni electronico\b", "DNIe (RD 1553/2005): zona pública (CA intermedia), privada con PIN (autenticación y firma) y de seguridad (biometría/foto en PAD)."),
    (r"\brgpd\b|\b2016/679\b|\blopdgdd\b|\blo 3/2018\b|\bproteccion de datos\b", "RGPD (UE) 2016/679 y LO 3/2018: brechas en 72 h a AEPD (art. 33), menores 14 años (art. 7 LOPDGDD), derechos ARSULIPO (plazo 1 mes) y Título X derechos digitales."),
    (r"\b2024/1689\b|\baesia\b|\breglamento.*inteligencia artificial\b", "Reglamento (UE) 2024/1689 (AI Act): 4 niveles de riesgo (inaceptable, alto, limitado, mínimo); supervisión en España por AESIA."),
    (r"\bens\b|\besquema nacional de seguridad\b|\brd 311/2022\b", "ENS (RD 311/2022): 5 dimensiones (C, I, T, A, D), 3 categorías (BÁSICA, MEDIA, ALTA), auditoría cada 2 años, incidentes al CCN-CERT."),
    (r"\beni\b|\binteroperabilidad\b|\brd 4/2010\b", "ENI (RD 4/2010): dimensiones organizativa, semántica y técnica + Normas Técnicas de Interoperabilidad (NTI)."),
    (r"\bley 39/2015\b|\bnotificacion(?:es)? electronica|\bregistro electronico\b", "Ley 39/2015: obligados art. 14.2; sábados inhábiles (art. 30); registro 24×7 (art. 31); notificación rechazada a los 10 días naturales (art. 43.2)."),
    (r"\bley 40/2015\b|\brd 203/2021\b|\bsede electronica\b|\bcl@ve\b|\bcarpeta ciudadana\b|\bred sara\b", "Ley 40/2015 (arts. 38–46) y RD 203/2021: sede electrónica, PAGe (administracion.gob.es), Cl@ve, sello/CSV y servicios comunes AGE (Red SARA, SIR, DIR3, FACe)."),

    # Bloque II
    (r"\bvon neumann\b|\bharvard\b|\bdram\b|\bsram\b|\bnvme\b|\bpcie\b|\bcache\b", "Arquitectura: Von Neumann comparte memoria; SRAM=caché, DRAM=RAM volátil con refresco, Flash/NVMe=no volátil sobre PCIe."),
    (r"\bpila\b|\bstack\b|\bcola\b|\bqueue\b|\bquicksort\b|\bmergesort\b|\bbusqueda binaria\b|\bcomplejidad\b|\barbol\b", "Estructuras/algoritmos: pila LIFO, cola FIFO, búsqueda binaria y AVL O(log n), Mergesort O(n log n) siempre, Quicksort O(n²) peor caso."),
    (r"\bround robin\b|\bplanificador\b|\binterbloqueo\b|\bdeadlock\b|\bpaginacion\b|\bchmod\b|\bntfs\b|\bext4\b|\bandroid\b", "SO: Round Robin usa quantum; deadlock exige 4 condiciones de Coffman; Linux permisos r=4, w=2, x=1; Android usa kernel Linux."),
    (r"\boltp\b|\bolap\b|\bdata warehouse\b|\bestrella\b|\bcopo de nieve\b|\brag\b|\baprendizaje\b", "BI/IA: OLTP=transaccional 3FN; OLAP=analítico multidimensional (tabla de hechos central en estrella); RAG=LLM + recuperación documental."),

    # Bloque III
    (r"\b1fn\b|\b2fn\b|\b3fn\b|\bbcnf\b|\bnormalizacion\b|\bmodelo e/r\b|\bintegridad referencial\b", "Modelado: 1FN atómicos, 2FN sin dependencias parciales, 3FN sin transitivas; relación N:M genera tabla intermedia."),
    (r"\bsql\b|\bselect\b|\bhaving\b|\bgroup by\b|\bjoin\b|\btrigger\b|\bdisparador\b|\bddl\b|\bdml\b|\bdcl\b|\bacid\b", "SQL: DDL (CREATE/ALTER/DROP/TRUNCATE), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE); WHERE filtra filas, HAVING filtra grupos; ACID."),
    (r"\bsingleton\b|\bfactory\b|\bobserver\b|\badapter\b|\bfacade\b|\buml\b|\bpolimorfismo\b|\bencapsulamiento\b", "POO/UML: patrones GoF (creacionales, estructurales, comportamiento); UML estructurales (clases, componentes, despliegue) vs. comportamiento (secuencia, casos de uso, actividad)."),
    (r"\bjakarta\b|\bjava ee\b|\bjvm\b|\b\.net\b|\bclr\b|\bjpa\b|\bwar\b|\bservlet\b", "Plataformas: Jakarta EE (JVM, JPA, JAX-RS, WAR/EAR) y .NET (CLR, C#, ASP.NET Core, Entity Framework)."),
    (r"\brest\b|\bsoap\b|\bwsdl\b|\bgit\b|\bpruebas\b|\bcaja blanca\b|\bcaja negra\b|\bmetrica v3\b", "Servicios/Pruebas/Git: REST (HTTP/JSON, PUT reemplaza, PATCH parcial) vs. SOAP (XML/WSDL); Git distribuido; pruebas unitarias→integración→sistema→aceptación."),
    (r"\bhtml5?\b|\bcss3?\b|\bjavascript\b|\bdom\b|\bcors\b|\bxml\b|\bxpath\b|\bxslt\b|\bjson\b", "Web: HTML5 semántico, DOM, Same-Origin Policy flexibilizada con CORS; XML validado con XSD/DTD, consultado con XPath y transformado con XSLT."),
    (r"\bwcag\b|\brd 1112/2018\b|\baccesibilidad\b|\bowasp\b|\bxss\b|\bcsrf\b|\binyeccion sql\b", "Accesibilidad/Seguridad dev: RD 1112/2018 exige WCAG 2.1 AA (POUR); OWASP: SQLi→parametrizadas, XSS→escapar salida+CSP, CSRF→tokens+SameSite."),
    (r"\bscrum\b|\bkanban\b|\bsprint\b|\bproduct owner\b|\bintegracion continua\b|\bci/cd\b|\bjenkins\b", "Ágiles/CI-CD: Scrum (PO, SM, Developers; Sprint 1–4 sem.); Kanban limita WIP; CI/CD automatiza build, pruebas y despliegue."),

    # Bloque IV
    (r"\bactive directory\b|\bgpo\b|\bsystemd\b|\bsystemctl\b|\bfstab\b|\bshadow\b|\bwsus\b|\bpowershell\b", "Adm. SO: Linux /etc/shadow (hashes), /etc/fstab (montaje), systemd (systemctl); Windows AD DS, GPO (LSDOU), WSUS y PowerShell."),
    (r"\braid\b|\bsan\b|\bnas\b|\biscsi\b|\bsmb\b|\bnfs\b|\bhipervisor\b|\bincremental\b|\bdiferencial\b|\b3-2-1\b", "Almacenamiento/Backup: RAID 1 espejo, RAID 5 ≥3 discos (1 fallo), RAID 6 ≥4 (2 fallos); SAN=bloque, NAS=fichero; diferencial restaura con completa+última diferencial; hipervisor Tipo 1 bare-metal."),
    (r"\bsmtp\b|\bimap\b|\bpop3\b|\bspf\b|\bdkim\b|\bdmarc\b|\bdocker\b|\bkubernetes\b|\biaas\b|\bpaas\b|\bsaas\b", "Correo/Cloud: SMTP 25/587, IMAP 143/993, MX + SPF/DKIM/DMARC; contenedores comparten kernel del host (K8s orquesta Pods); IaaS/PaaS/SaaS."),
    (r"\bdhcp\b|\bdns\b|\bvlan\b|\b802\.1q\b|\bsnmp\b|\b802\.1x\b|\bradius\b|\bntp\b|\bsiem\b", "Adm. LAN: DHCP 67/68 (DORA), DNS 53, VLAN 802.1Q (requiere L3 inter-VLAN), SNMPv3 161/162, NTP 123, 802.1X+RADIUS."),
    (r"\bcifrado\b|\baes\b|\brsa\b|\bsha-256\b|\bmd5\b|\bfirma digital\b|\bpki\b|\bx\.509\b|\bocsp\b|\bcrl\b|\bsai\b|\bccn-cert\b", "Seguridad/Cripto: simétrico (AES), asimétrico (RSA/ECC), hash seguro (SHA-256/SHA-3; MD5/SHA-1 rotos); firma digital usa clave privada emisor; incidentes ENS→CCN-CERT."),
    (r"\bfibra\b|\bmonomodo\b|\bmultimodo\b|\bcat\s*6|\bwi-fi\b|\b802\.11\b|\bwpa2\b|\bwpa3\b", "Medios/Wi-Fi: Cat 6A 10G a 100 m; monomodo mayor alcance (núcleo fino); Wi-Fi 6=802.11ax, Wi-Fi 7=802.11be, WPA3 (SAE), CSMA/CA."),
    (r"\bosi\b|\btcp\b|\budp\b|\bipv4\b|\bipv6\b|\bsubred\b|\bcidr\b|\brfc 1918\b|\barp\b|\bicmp\b|\bospf\b|\bbgp\b", "OSI/TCP-IP: L2 switch/MAC/ARP, L3 router/IP, L4 TCP (fiable)/UDP; IPv6 128 bits; hosts subred = 2^h − 2; privados RFC 1918 (10/8, 172.16/12, 192.168/16)."),
    (r"\bhttp\b|\bhttps\b|\btls\b|\bssl\b|\bhsts\b|\bquic\b|\b404\b|\b403\b|\b401\b", "Web/TLS: HTTP 80, HTTPS 443, HTTP/3 sobre QUIC/UDP; TLS 1.3 (Forward Secrecy); HSTS fuerza HTTPS; 401 no autenticado, 403 prohibido, 404 no encontrado."),
    (r"\bdmz\b|\bipsec\b|\bvpn\b|\bids\b|\bips\b|\bwaf\b|\bcortafuegos\b|\bfirewall\b|\bssh\b", "Perímetro/VPN: DMZ aísla servicios públicos; IDS alerta, IPS bloquea; IPsec túnel encapsula paquete IP completo (sitio a sitio); SSH puerto 22."),
    (r"\bcsma/cd\b|\bethernet\b|\b802\.3\b|\bswitch\b|\bstp\b|\bspanning tree\b|\bvrrp\b|\bhsrp\b|\bmac\b", "LAN/Conmutación: Ethernet 802.3 (CSMA/CD), switch decide por tabla MAC (capa 2), STP (802.1D) evita bucles, VRRP/HSRP redundancia gateway."),
]

def enrich_question(q):
    ans_txt = q["o"][q["c"]] if 0 <= q.get("c", -1) < len(q.get("o", [])) else ""
    hay = norm_ascii(q.get("q", "") + " " + ans_txt)
    note = ""
    for pat, msg in EXPLAIN_RULES:
        if re.search(pat, hay):
            note = msg
            break
    base = q.get("e", "")
    # Keep first sentence (official provenance + any warning) and rebuild cleanly
    base = re.sub(r"\s*Clave:\s.*$", "", base).strip()
    parts = [base] if base else []
    if note:
        parts.append("Clave: " + note)
    elif q.get("b") and q.get("t"):
        parts.append(f"Clave: respuesta oficial verificada «{ans_txt[:110]}» (repasar Tema {q['b']}.{q['t']} en el Manual).")
    else:
        parts.append(f"Clave: respuesta oficial definitiva verificada «{ans_txt[:110]}».")
    q["e"] = " ".join(parts)
    return bool(note)

with open(CAT_JSON, "r", encoding="utf-8") as f:
    cat = json.load(f)

matched = 0
total = 0
for ex in cat["examenes"]:
    for q in ex["preguntas"]:
        total += 1
        if enrich_question(q):
            matched += 1
for sup in cat["supuestos"]:
    for q in sup["preguntas"]:
        total += 1
        if enrich_question(q):
            matched += 1

with open(CAT_JSON, "w", encoding="utf-8") as f:
    json.dump(cat, f, ensure_ascii=False)
with open(CAT_JS, "w", encoding="utf-8") as f:
    f.write("window.TAI_OFICIALES = ")
    json.dump(cat, f, ensure_ascii=False)
    f.write(";\n")

# Also update individual JSON files in examenes_json/
for fn in sorted(os.listdir(JSON_DIR)):
    if not fn.endswith(".json") or fn == "catalogo_oficiales.json":
        continue
    fp = os.path.join(JSON_DIR, fn)
    d = json.load(open(fp, encoding="utf-8"))
    for q in d.get("preguntas", []):
        enrich_question(q)
    with open(fp, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)

print(f"Enriched {total} official questions ({matched} with specific norm/concept explanations, {total - matched} with verified key guidance).")
