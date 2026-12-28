import os
import re
import json
import pdfplumber

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF_DIR = os.path.join(RAIZ, "Examenes_TAI_oficiales")
OUT_DIR = os.path.join(RAIZ, "examenes_json")
VERIFIED_2025 = os.path.join(RAIZ, "scripts", "plantillas_2025_verificadas.json")
os.makedirs(OUT_DIR, exist_ok=True)

# ---------------------------------------------------------------------------
# 1. Conservative topic classifier (Anexo V, 32 temas)
#    Only assigns (b, t) when a strong domain cue is present; otherwise ("", None)
# ---------------------------------------------------------------------------
TOPIC_RULES = [
    # Bloque I: Specific laws (I.4-I.9) BEFORE Cortes/TC (I.2), Gobierno (I.3), and generic CE (I.1)
    ("I", 4, r"\btrebep\b|\brdl 5/2015\b|\bestatuto basico del empleado publico\b|\bley 19/2013\b|\btransparencia\b|\bbuen gobierno\b|\bagenda 2030\b|\bods\b|\bfuncionario(?:s)? de carrera\b|\bsubgrupo c1\b|\bempleado(?:s)? publico"),
    ("I", 5, r"\blo 3/2007\b|\blo 1/2004\b|\bviolencia de genero\b|\bigualdad efectiva\b|\bley 4/2023\b|\blgtbi\b|\bpersonas trans\b|\bley 39/2006\b|\bdependencia\b|\bdiscapacidad\b|\brdl 1/2013\b|\bplanes de igualdad\b"),
    ("I", 6, r"\beidas\b|\b910/2014\b|\b2024/1183\b|\bley 6/2020\b|\bley 59/2003\b|\bfirma electronica\b|\bsello electronico\b|\bdnie\b|\bdni electronico\b|\bley 34/2002\b|\blssi\b|\bagenda digital\b|\bservicios de confianza\b|\bautofirma\b|\bxades\b|\bpades\b|\bcades\b"),
    ("I", 7, r"\brgpd\b|\b2016/679\b|\blopdgdd\b|\blo 3/2018\b|\bproteccion de datos\b|\baepd\b|\bdelegado de proteccion de datos\b|\bderechos digitales\b|\b2024/1689\b|\breglamento.*inteligencia artificial\b|\baesia\b|\bfacilita\b"),
    ("I", 8, r"\besquema nacional de seguridad\b|\bens\b|\brd 311/2022\b|\brd 3/2010\b|\besquema nacional de interoperabilidad\b|\beni\b|\brd 4/2010\b|\bnotificacion(?:es)? electronica|\bley 39/2015\b|\bprocedimiento administrativo\b|\bregistro electronico\b|\blucia\b|\bines\b|\bnti\b|\bnorma(?:s)? tecnica(?:s)? de interoperabilidad\b"),
    ("I", 9, r"\brd 203/2021\b|\bsede electronica\b|\bpunto de acceso general\b|\bcarpeta ciudadana\b|\bcl@ve\b|\bclave pin\b|\bclave permanente\b|\bportal de internet\b|\bdir3\b|\bface\b|\bsir\b|\bdehu\b|\bred sara\b|\bley 40/2015\b"),
    ("I", 3, r"\bley 50/1997\b|\bconsejo de ministros\b|\bmocion de censura\b|\bcuestion de confianza\b|\bpresidente del gobierno\b|\bsecretarios de estado\b|\bdelegados del gobierno\b|\binvestidura\b|\bcese del gobierno\b|\barticulo\s*(?:9[7-9]|10[0-9]|11[0-5])\b.*constitucion"),
    ("I", 2, r"\bcortes generales\b|\bcongreso de los diputados\b|\bsenado\b|\bdiputacion permanente\b|\btribunal constitucional\b|\bdefensor del pueblo\b|\blo 3/1981\b|\blo 2/1979\b|\bmandato imperativo\b|\barticulo\s*(?:54|6[6-9]|7[0-9]|8[0-9]|9[0-6]|159|16[0-5])\b.*constitucion|\bcausas contra diputados\b|\bpeticiones individuales y colectivas\b"),
    ("I", 1, r"\bconstitucion espanola\b|\barticulo\s+(?:1[0-6]?\d|[1-9]\d?)\s+de la constitucion\b|\btitulo\s+(?:preliminar|i|ii)\b|\brecurso de amparo\b|\bsucesion al trono\b|\bestado de (?:alarma|excepcion|sitio)\b|\bcorona\b|\bderechos fundamentales\b"),

    # Bloque II: Tecnología básica
    ("II", 1, r"\bvon neumann\b|\bharvard\b|\bcpu\b|\balu\b|\bmemoria cache\b|\bdram\b|\bsram\b|\beprom\b|\bnvme\b|\bpcie\b|\bhdmi\b|\bdisplayport\b|\bhexadecimal\b|\bbinario\b|\bcomplemento a dos\b|\bperiferico\b"),
    ("II", 2, r"\bpila\b|\bstack\b|\bcola\b|\bqueue\b|\blifo\b|\bfifo\b|\barbol binario\b|\bavl\b|\bquicksort\b|\bmergesort\b|\bbusqueda binaria\b|\bcomplejidad\b|\btabla hash\b|\bfichero(?:s)? indexad\b|\bgrafo\b"),
    ("II", 3, r"\bplanificador\b|\bround robin\b|\bsjf\b|\bfcfs\b|\binterbloqueo\b|\bdeadlock\b|\bpaginacion\b|\bmemoria virtual\b|\bsem[aá]foro\b|\bntfs\b|\bext4\b|\bapfs\b|\bkernel\b|\bandroid\b|\bios\b"),
    ("II", 4, r"\boltp\b|\bolap\b|\bdata warehouse\b|\binteligencia de negocio\b|\bbusiness intelligence\b|\bcuadro de mando\b|\bmodelo en estrella\b|\bcopo de nieve\b|\baprendizaje supervisado\b|\baprendizaje no supervisado\b|\bllm\b|\brag\b|\bred neuronal\b|\bmineria de datos\b"),

    # Bloque III: Desarrollo de sistemas
    ("III", 1, r"\b1fn\b|\b2fn\b|\b3fn\b|\bbcnf\b|\bnormalizacion\b|\bdependencia(?:s)? (?:funcional|transitiva|parcial)\b|\bmodelo e/r\b|\bentidad[- ]relacion\b|\bintegridad referencial\b|\bclave (?:primaria|ajena|candidata|foranea)\b"),
    ("III", 2, r"\blenguaje(?:s)? (?:compilado|interpretado|de programacion)\b|\bpaso de parametros\b|\brecursiv\b|\bcompilador\b|\binterprete\b|\bpuntero\b|\btipado (?:fuerte|debil|estatico|dinamico)\b"),
    ("III", 3, r"\bsql\b|\bselect\b|\bgroup by\b|\bhaving\b|\bleft join\b|\binner join\b|\btrigger\b|\bdisparador\b|\bprocedimiento almacenado\b|\bddl\b|\bdml\b|\bdcl\b|\bacid\b|\bcommit\b|\brollback\b"),
    ("III", 4, r"\bpolimorfismo\b|\bencapsulamiento\b|\bherencia\b|\bsingleton\b|\bfactory\b|\bobserver\b|\badapter\b|\bfacade\b|\bpatron(?:es)? de diseno\b|\buml\b|\bdiagrama de (?:clases|secuencia|casos de uso|actividad|despliegue|componentes)\b"),
    ("III", 5, r"\bjakarta ee\b|\bjava ee\b|\bjvm\b|\b\.net\b|\bclr\b|\bjpa\b|\bejb\b|\bservlet\b|\bjsp\b|\bjsf\b|\bwar\b|\bear\b|\bjar\b|\bc#\b|\basp\.net\b|\bentity framework\b"),
    ("III", 6, r"\brest\b|\bsoap\b|\bwsdl\b|\buddi\b|\bgraphql\b|\bpruebas unitarias\b|\bpruebas de integracion\b|\bpruebas de regresion\b|\bcaja blanca\b|\bcaja negra\b|\bmvc\b|\bmulticapa\b|\bcliente/servidor\b|\bmetrica v3\b"),
    ("III", 7, r"\bhtml5?\b|\bcss3?\b|\bjavascript\b|\bdom\b|\bcors\b|\bajax\b|\bfetch\b|\bjson\b|\bxml\b|\bxpath\b|\bxslt\b|\bxsd\b|\bphp\b|\bnode\.js\b|\btypescript\b"),
    ("III", 8, r"\bwcag\b|\brd 1112/2018\b|\bune-en 301549\b|\baccesibilidad\b|\busabilidad\b|\bowasp\b|\bxss\b|\bcsrf\b|\binyeccion sql\b|\bsql injection\b|\bdesarrollo seguro\b|\bwai-aria\b"),
    ("III", 9, r"\bscrum\b|\bkanban\b|\bsprint\b|\bproduct owner\b|\bscrum master\b|\bbacklog\b|\bintegracion continua\b|\bci/cd\b|\bjenkins\b|\bgit\b|\bsubversion\b|\bsvn\b|\bdevops\b|\bmetodologia(?:s)? agil\b"),

    # Bloque IV: Sistemas y comunicaciones
    ("IV", 1, r"\bactive directory\b|\bgpo\b|\bdirectivas de grupo\b|\bsystemd\b|\bsystemctl\b|\b/etc/fstab\b|\b/etc/shadow\b|\b/etc/passwd\b|\bchmod\b|\bchown\b|\bcrontab\b|\bpowershell\b|\bwsus\b|\bkerberos\b|\bldap\b"),
    ("IV", 2, r"\braid\s*[015610]+\b|\bsan\b|\bnas\b|\biscsi\b|\bfibre channel\b|\bsmb\b|\bnfs\b|\bhipervisor\b|\besxi\b|\bkvm\b|\bhyper-v\b|\bcopia incremental\b|\bcopia diferencial\b|\bbackup\b|\b3-2-1\b|\bvmware\b"),
    ("IV", 3, r"\bsmtp\b|\bimap\b|\bpop3\b|\bregistro mx\b|\bspf\b|\bdkim\b|\bdmarc\b|\bdocker\b|\bkubernetes\b|\bcontenedor(?:es)?\b|\bmicroservicio\b|\biaas\b|\bpaas\b|\bsaas\b|\bcloud\b|\bnube\b"),
    ("IV", 4, r"\bdhcp\b|\bdns\b|\bvlan\b|\b802\.1q\b|\bsnmp\b|\b802\.1x\b|\bradius\b|\btacacs\b|\bntp\b|\bsyslog\b|\bsiem\b"),
    ("IV", 5, r"\bcifrado simetrico\b|\bcifrado asimetrico\b|\baes\b|\brsa\b|\bsha-256\b|\bmd5\b|\bfirma digital\b|\bpki\b|\bcertificado x\.509\b|\bocsp\b|\bcrl\b|\bsai\b|\bups\b|\bminimo privilegio\b|\bccn-cert\b|\bransomware\b|\biso/?iec 27001\b"),
    ("IV", 6, r"\bfibra optica\b|\bmonomodo\b|\bmultimodo\b|\bpar trenzado\b|\bcat\s*6\b|\bwi-fi\b|\b802\.11\b|\bwpa2\b|\bwpa3\b|\bbluetooth\b|\b5g\b|\blte\b|\brj-45\b|\batenuacion\b"),
    ("IV", 7, r"\bmodelo osi\b|\bcapa (?:fisica|de enlace|de red|de transporte|de sesion|de presentacion|de aplicacion)\b|\btcp/ip\b|\barp\b|\bicmp\b|\bipv4\b|\bipv6\b|\bsubred\b|\bmascara\b|\bcidr\b|\brfc 1918\b|\bnat\b|\bospf\b|\bbgp\b|\brip\b|\budp\b"),
    ("IV", 8, r"\bhttp\b|\bhttps\b|\btls\b|\bssl\b|\bhsts\b|\bquic\b|\bhttp/2\b|\bhttp/3\b|\bcodigo(?:s)? de estado\b|\b404\b|\b502\b|\b403\b|\bproxy inverso\b|\bapache\b|\bnginx\b|\biis\b"),
    ("IV", 9, r"\bdmz\b|\bipsec\b|\bvpn\b|\bwireguard\b|\bopenvpn\b|\bids\b|\bips\b|\bwaf\b|\bcortafuegos\b|\bfirewall\b|\bssh\b|\btelnet\b|\brdp\b|\bzero trust\b|\bbastion\b"),
    ("IV", 10, r"\bcsma/cd\b|\bcsma/ca\b|\bethernet\b|\b802\.3\b|\bswitch\b|\bspanning tree\b|\bstp\b|\b802\.1d\b|\btopologia\b|\bvrrp\b|\bhsrp\b|\bmac\b|\btrama\b|\bhub\b"),
]

# ---------------------------------------------------------------------------
# 2. Outdated legislation detector
# ---------------------------------------------------------------------------
OUTDATED_RULES = [
    (r"\b(?:rd|real decreto)\s*3/2010\b", "Norma derogada: el ENS RD 3/2010 fue sustituido por el RD 311/2022."),
    (r"\bley\s*59/2003\b", "Norma derogada: la Ley 59/2003 de firma electrónica fue sustituida por la Ley 6/2020 y eIDAS."),
    (r"\b(?:lo|ley organica)\s*15/1999\b|\b(?:rd|real decreto)\s*1720/2007\b", "Norma derogada: sustituida por el RGPD (UE) 2016/679 y la LO 3/2018 (LOPDGDD)."),
    (r"\bley\s*11/2007\b|\b(?:rd|real decreto)\s*1671/2009\b", "Norma derogada: sustituida por las Leyes 39/2015, 40/2015 y el RD 203/2021."),
    (r"\bley\s*30/1992\b", "Norma derogada: sustituida por las Leyes 39/2015 y 40/2015."),
    (r"\bley\s*7/2007\b", "Norma refundida: el EBEP (Ley 7/2007) fue refundido en el RDL 5/2015 (TREBEP)."),
    (r"\b(?:rd|real decreto)\s*1494/2007\b", "Norma derogada en accesibilidad web del sector público por el RD 1112/2018."),
    (r"\breglamento\s*\(ue\)\s*910/2014\b|\beidas\b", "Revisar vigencia: eIDAS (910/2014) fue modificado por el Reglamento (UE) 2024/1183 (eIDAS 2.0)."),
    (r"\barticulo\s*49\b.*constitucion|\bdisminuidos\b", "Revisar vigencia: el art. 49 CE fue reformado en febrero de 2024."),
]

def normalize_ascii(s):
    rep = str.maketrans("áéíóúüñÁÉÍÓÚÜÑ", "aeiouunAEIOUUN")
    return s.translate(rep).lower()

def classify_topic(text, default_b=""):
    norm = normalize_ascii(text)
    for b, t, pat in TOPIC_RULES:
        if default_b and b != default_b:
            continue
        if re.search(pat, norm):
            return b, t
    return (default_b, None) if default_b else ("", None)

def detect_outdated_leg(text):
    norm = normalize_ascii(text)
    notes = []
    for pat, msg in OUTDATED_RULES:
        if re.search(pat, norm):
            notes.append(msg)
    return " ".join(notes)

# ---------------------------------------------------------------------------
# 3. Plantilla PDF parser (3-column coordinate-aware)
# ---------------------------------------------------------------------------
def parse_plantilla_pdf(pdf_path):
    with pdfplumber.open(pdf_path) as pdf:
        pg = pdf.pages[0]
        w = pg.width
        words = pg.extract_words(use_text_flow=False, keep_blank_chars=False)
        # Split into 3 columns by x0
        cols = [[], [], []]
        for wd in words:
            if wd["top"] < 70:
                continue  # skip header box
            if wd["x0"] < w * 0.34:
                cols[0].append(wd)
            elif wd["x0"] < w * 0.65:
                cols[1].append(wd)
            else:
                cols[2].append(wd)

        # Reconstruct lines within each column
        col_lines = []
        for col in cols:
            col.sort(key=lambda d: (round(d["top"] / 3), d["x0"]))
            lines = []
            cur_y = None
            cur_tokens = []
            for wd in col:
                if cur_y is None or abs(wd["top"] - cur_y) > 4.5:
                    if cur_tokens:
                        lines.append(" ".join(t["text"] for t in sorted(cur_tokens, key=lambda x: x["x0"])))
                    cur_y = wd["top"]
                    cur_tokens = [wd]
                else:
                    cur_tokens.append(wd)
            if cur_tokens:
                lines.append(" ".join(t["text"] for t in sorted(cur_tokens, key=lambda x: x["x0"])))
            col_lines.extend(lines)

    data = {
        "primera": {},
        "primera_reserva": {},
        "supuesto1": {},
        "supuesto1_reserva": {},
        "supuesto2": {},
        "supuesto2_reserva": {},
    }
    section = "primera"
    for line in col_lines:
        low = line.strip().lower()
        if "primera parte" in low:
            section = "primera"
            continue
        if "supuesto ii" in low or "supuesto 2" in low:
            section = "supuesto2"
            continue
        if "supuesto i" in low or "supuesto 1" in low:
            section = "supuesto1"
            continue
        if "reserva" in low:
            if section in ("primera", "supuesto1", "supuesto2"):
                section = section + "_reserva"
            continue
        m = re.match(r"^(\d{1,2})\s*[\.\-\)]\s*([a-dA-D]|ANULADA)\b", line.strip(), re.I)
        if m:
            num = m.group(1)
            val = m.group(2).upper() if m.group(2).upper() == "ANULADA" else m.group(2).lower()
            data[section][num] = val
    return data

# ---------------------------------------------------------------------------
# 4. Cuestionario PDF parser
# ---------------------------------------------------------------------------
def clean_line(s):
    s = re.sub(r"\s+", " ", s).strip()
    return s

def extract_cuestionario_text(pdf_path):
    pages_txt = []
    with pdfplumber.open(pdf_path) as pdf:
        for i, pg in enumerate(pdf.pages):
            txt = pg.extract_text() or ""
            # Skip instruction cover page if it doesn't contain "PRIMERA PARTE"
            if i == 0 and "Instrucciones" in txt and "PRIMERA PARTE" not in txt:
                continue
            # Remove page footers like "Página 3 de 14" or "TAI-L"
            lines = []
            for ln in txt.splitlines():
                st = ln.strip()
                if re.match(r"^(?:P[aá]gina\s+\d+(?:\s+de\s+\d+)?|\d+\s*/\s*\d+|TAI[\-\s]?L.*|CUESTIONARIO\s+\d+.*|MODELO\s+[AB])$", st, re.I):
                    continue
                lines.append(ln)
            pages_txt.append("\n".join(lines))
    return "\n".join(pages_txt)

def parse_questions_block(text):
    """
    Parse numbered questions (1. ... a) ... b) ... c) ... d) ...) from a section text.
    Handles inline options like 'a) ... b) ...' on the same line!
    """
    # Normalize line breaks while keeping structure
    # Split inline options like "  b) " or " d) " onto new lines
    text = re.sub(r"(?<=[\.\?\!\)a-zA-Z0-9áéíóúüñ\"'»])\s+([b-d]\)\s+)", r"\n\1", text)
    # Also handle when a) is on same line after question mark or colon
    text = re.sub(r"(?<=[:\?])\s+(a\)\s+)", r"\n\1", text)

    lines = [l.rstrip() for l in text.splitlines() if l.strip()]
    questions = {}
    cur_num = None
    cur_q = []
    cur_opts = {}
    cur_opt = None
    in_reserva = False
    reserva_questions = {}

    def flush():
        nonlocal cur_num, cur_q, cur_opts, cur_opt
        if cur_num is not None:
            q_text = clean_line(" ".join(cur_q))
            opts = [clean_line(" ".join(cur_opts.get(k, []))) for k in ("a", "b", "c", "d")]
            target = reserva_questions if in_reserva else questions
            target[str(cur_num)] = {"q": q_text, "o": opts}
        cur_num = None
        cur_q = []
        cur_opts = {}
        cur_opt = None

    for ln in lines:
        st = ln.strip()
        if re.match(r"^(?:PREGUNTAS\s+DE\s+RESERVA|RESERVA)\b", st, re.I):
            flush()
            in_reserva = True
            continue
        # Detect new question start: "1. " or "80. " (must not be inside an option unless num == expected)
        mq = re.match(r"^(\d{1,2})\.\s+(.*)$", st)
        if mq:
            cand = int(mq.group(1))
            # Guard against numbered lists inside question stems (e.g., "1. algo")
            # A real question number is either 1 at start, or cur_num+1, or after d) option
            is_new_q = (
                cur_num is None
                or (cur_opt == "d")
                or (cand == cur_num + 1 and len(cur_opts) >= 4)
                or (in_reserva and cand in (1, 2, 3, 4, 5) and (cur_num is None or cand == cur_num + 1))
            )
            if is_new_q:
                flush()
                cur_num = cand
                cur_q = [mq.group(2)]
                continue

        mo = re.match(r"^([a-d])\)\s*(.*)$", st)
        if mo and cur_num is not None:
            cur_opt = mo.group(1)
            cur_opts[cur_opt] = [mo.group(2)]
            continue

        if cur_num is not None:
            if cur_opt is not None:
                cur_opts[cur_opt].append(st)
            else:
                cur_q.append(st)

    flush()
    return questions, reserva_questions

def split_sections(full_text):
    # Locate SEGUNDA PARTE / SUPUESTO I / SUPUESTO II
    # Find Supuesto I and Supuesto II markers
    m_sup1 = re.search(r"\n\s*(?:SEGUNDA\s+PARTE\s*\n\s*)?(?:SUPUESTO\s+I\b|SUPUESTO\s+PR[AÁ]CTICO\s+I\b|BLOQUE\s+III[\s\-\.:]+SUPUESTO\s+I\b)", full_text, re.I)
    if not m_sup1:
        m_sup1 = re.search(r"\n\s*SUPUESTO\s+I\b", full_text, re.I)
    m_sup2 = None
    if m_sup1:
        m_sup2 = re.search(r"\n\s*SUPUESTO\s+II\b", full_text[m_sup1.end():], re.I)
        if m_sup2:
            sup2_start = m_sup1.end() + m_sup2.start()
        else:
            sup2_start = len(full_text)
        part1_text = full_text[:m_sup1.start()]
        sup1_text = full_text[m_sup1.start():sup2_start]
        sup2_text = full_text[sup2_start:]
    else:
        part1_text = full_text
        sup1_text = ""
        sup2_text = ""
    return part1_text, sup1_text, sup2_text

def extract_supuesto_context(sup_text):
    """Everything before question '1. ' is the context of the supuesto."""
    m = re.search(r"\n\s*1\.\s+", sup_text)
    if not m:
        return "", sup_text
    ctx = clean_line(sup_text[:m.start()])
    # Strip leading headers like SEGUNDA PARTE / SUPUESTO I
    ctx = re.sub(r"^(?:SEGUNDA\s+PARTE\s*)?(?:SUPUESTO\s+(?:II|I)\s*(?:\([^\)]+\))?\s*[\-\.:]*\s*)", "", ctx, flags=re.I)
    return ctx.strip(), sup_text[m.start():]

def combine_with_plantilla(q_dict, r_dict, ans_dict, ans_r_dict, default_b="", exam_label=""):
    letter_to_idx = {"a": 0, "b": 1, "c": 2, "d": 3}
    items = []
    anuladas = 0
    invalid = 0
    seen_q = set()

    def add_item(num_str, q_obj, ans_val, is_reserva=False):
        nonlocal anuladas, invalid
        if not ans_val or ans_val == "ANULADA":
            anuladas += 1
            return
        if ans_val not in letter_to_idx:
            invalid += 1
            return
        opts = q_obj["o"]
        if len(opts) != 4 or any(not o for o in opts):
            invalid += 1
            return
        q_norm = normalize_ascii(q_obj["q"])
        if q_norm in seen_q:
            return
        seen_q.add(q_norm)
        full_for_cls = q_obj["q"] + " " + " ".join(opts)
        b, t = classify_topic(full_for_cls, default_b=default_b)
        leg = detect_outdated_leg(full_for_cls)
        exp_parts = []
        if is_reserva:
            exp_parts.append(f"Pregunta de reserva #{num_str} ({exam_label}).")
        else:
            exp_parts.append(f"Pregunta oficial #{num_str} ({exam_label}).")
        if leg:
            exp_parts.append("⚠ " + leg)
        rec = {
            "q": q_obj["q"],
            "o": opts,
            "c": letter_to_idx[ans_val],
            "e": " ".join(exp_parts),
        }
        if b:
            rec["b"] = b
        if t is not None:
            rec["t"] = t
        if is_reserva:
            rec["reserva"] = True
        if leg:
            rec["leg_aviso"] = leg
        items.append(rec)

    for num in sorted(q_dict.keys(), key=lambda x: int(x)):
        add_item(num, q_dict[num], ans_dict.get(num), is_reserva=False)
    for num in sorted(r_dict.keys(), key=lambda x: int(x)):
        add_item(num, r_dict[num], ans_r_dict.get(num), is_reserva=True)

    return items, anuladas, invalid

# ---------------------------------------------------------------------------
# 5. Main pipeline
# ---------------------------------------------------------------------------
with open(VERIFIED_2025, "r", encoding="utf-8") as f:
    VERIFIED = json.load(f)

EXAMS = [
    {
        "id": "TAI_LI_2025_modeloA",
        "titulo": "TAI LI 2025 modelo A",
        "anio": "2025",
        "fecha_examen": "23/05/2026",
        "cuestionario": "TAI_LI_2025_cuestionario_modeloA.pdf",
        "plantilla": None,  # verified from scanned official PDF
        "verified_key": "TAI_LI_2025_modeloA",
    },
    {
        "id": "TAI_LI_2025_extraordinario",
        "titulo": "TAI LI 2025 extraordinario",
        "anio": "2025",
        "fecha_examen": "07/2026",
        "cuestionario": "TAI_LI_2025_cuestionario_extraordinario.pdf",
        "plantilla": None,
        "verified_key": "TAI_LI_2025_extraordinario",
    },
    {
        "id": "TAI_LI_2024_modeloA",
        "titulo": "TAI LI 2024 modelo A",
        "anio": "2024",
        "fecha_examen": "14/12/2024",
        "cuestionario": "TAI_LI_2024_cuestionario_modeloA.pdf",
        "plantilla": "TAI_LI_2024_plantilla_definitiva_modeloA.pdf",
        "verified_key": None,
    },
    {
        "id": "TAI_LI_2023_modeloUnico",
        "titulo": "TAI LI 2023 (OEP 2020-2022)",
        "anio": "2023",
        "fecha_examen": "17/09/2023",
        "cuestionario": "TAI_LI_2023_cuestionario_modeloUnico.pdf",
        "plantilla": "TAI_LI_2023_plantilla_definitiva_modeloUnico.pdf",
        "verified_key": None,
    },
    {
        "id": "TAI_LI_2019_modeloUnico",
        "titulo": "TAI LI 2019",
        "anio": "2019",
        "fecha_examen": "20/11/2021",
        "cuestionario": "TAI_LI_2019_cuestionario_modeloUnico.pdf",
        "plantilla": "TAI_LI_2019_plantilla_definitiva_modeloUnico.pdf",
        "verified_key": None,
    },
]

summary = []
catalogo = {"examenes": [], "supuestos": []}

for ex in EXAMS:
    c_path = os.path.join(PDF_DIR, ex["cuestionario"])
    if ex["verified_key"]:
        plant = VERIFIED[ex["verified_key"]]
    else:
        plant = parse_plantilla_pdf(os.path.join(PDF_DIR, ex["plantilla"]))

    full_text = extract_cuestionario_text(c_path)
    p1_txt, s1_txt, s2_txt = split_sections(full_text)

    # Part 1
    q1, r1 = parse_questions_block(p1_txt)
    p1_items, p1_an, p1_inv = combine_with_plantilla(
        q1, r1, plant["primera"], plant["primera_reserva"], default_b="", exam_label=ex["titulo"]
    )
    out_p1 = {
        "titulo": f"{ex['titulo']} · Primera parte",
        "anio": ex["anio"],
        "preguntas": p1_items,
    }
    fn_p1 = f"{ex['id']}_primera_parte.json"
    with open(os.path.join(OUT_DIR, fn_p1), "w", encoding="utf-8") as f:
        json.dump(out_p1, f, ensure_ascii=False, indent=2)

    # Supuesto I (Bloque III - Desarrollo)
    ctx1, s1_body = extract_supuesto_context(s1_txt)
    qs1, rs1 = parse_questions_block(s1_body)
    s1_items, s1_an, s1_inv = combine_with_plantilla(
        qs1, rs1, plant["supuesto1"], plant["supuesto1_reserva"], default_b="III", exam_label=f"{ex['titulo']} · Supuesto I"
    )
    out_s1 = {
        "titulo": f"{ex['titulo']} · Supuesto I (Bloque III · Desarrollo)",
        "anio": ex["anio"],
        "contexto": ctx1,
        "preguntas": s1_items,
    }
    fn_s1 = f"{ex['id']}_supuesto_III.json"
    with open(os.path.join(OUT_DIR, fn_s1), "w", encoding="utf-8") as f:
        json.dump(out_s1, f, ensure_ascii=False, indent=2)

    # Supuesto II (Bloque IV - Sistemas)
    ctx2, s2_body = extract_supuesto_context(s2_txt)
    qs2, rs2 = parse_questions_block(s2_body)
    s2_items, s2_an, s2_inv = combine_with_plantilla(
        qs2, rs2, plant["supuesto2"], plant["supuesto2_reserva"], default_b="IV", exam_label=f"{ex['titulo']} · Supuesto II"
    )
    out_s2 = {
        "titulo": f"{ex['titulo']} · Supuesto II (Bloque IV · Sistemas)",
        "anio": ex["anio"],
        "contexto": ctx2,
        "preguntas": s2_items,
    }
    fn_s2 = f"{ex['id']}_supuesto_IV.json"
    with open(os.path.join(OUT_DIR, fn_s2), "w", encoding="utf-8") as f:
        json.dump(out_s2, f, ensure_ascii=False, indent=2)

    catalogo["examenes"].append({
        "id": ex["id"],
        "titulo": ex["titulo"],
        "anio": ex["anio"],
        "preguntas": p1_items,
    })
    if s1_items:
        catalogo["supuestos"].append({
            "id": f"OF-{ex['id']}-III",
            "b": "III",
            "anio": ex["anio"],
            "titulo": f"{ex['titulo']} · Supuesto I (Desarrollo)",
            "contexto": ctx1 or f"Supuesto práctico oficial Bloque III ({ex['titulo']}).",
            "preguntas": s1_items,
        })
    if s2_items:
        catalogo["supuestos"].append({
            "id": f"OF-{ex['id']}-IV",
            "b": "IV",
            "anio": ex["anio"],
            "titulo": f"{ex['titulo']} · Supuesto II (Sistemas)",
            "contexto": ctx2 or f"Supuesto práctico oficial Bloque IV ({ex['titulo']}).",
            "preguntas": s2_items,
        })

    for fn, items, an, inv in [
        (fn_p1, p1_items, p1_an, p1_inv),
        (fn_s1, s1_items, s1_an, s1_inv),
        (fn_s2, s2_items, s2_an, s2_inv),
    ]:
        cls_cnt = sum(1 for x in items if x.get("b") and x.get("t"))
        leg_cnt = sum(1 for x in items if x.get("leg_aviso"))
        summary.append((fn, len(items), an, inv, cls_cnt, leg_cnt))

with open(os.path.join(OUT_DIR, "catalogo_oficiales.json"), "w", encoding="utf-8") as f:
    json.dump(catalogo, f, ensure_ascii=False)
with open(os.path.join(OUT_DIR, "catalogo_oficiales.js"), "w", encoding="utf-8") as f:
    f.write("window.TAI_OFICIALES = ")
    json.dump(catalogo, f, ensure_ascii=False)
    f.write(";\n")

print(f"{'Archivo JSON':48s} | {'Valid':>5s} | {'Anul':>4s} | {'Err':>3s} | {'Clasif':>6s} | {'Leg⚠':>4s}")
print("-" * 86)
tot_v = tot_a = tot_e = tot_c = tot_l = 0
for fn, v, a, e, c, l in summary:
    tot_v += v; tot_a += a; tot_e += e; tot_c += c; tot_l += l
    print(f"{fn:48s} | {v:5d} | {a:4d} | {e:3d} | {c:6d} | {l:4d}")
print("-" * 86)
print(f"{'TOTAL':48s} | {tot_v:5d} | {tot_a:4d} | {tot_e:3d} | {tot_c:6d} | {tot_l:4d}")
