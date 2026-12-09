#!/usr/bin/env python3
"""QA de datos de TAI Campus. Uso: python3 scripts/qa_validate.py  (sale con código 1 si hay errores).
Comprueba: programa de 34 temas, temario completo y bien formado, preguntas válidas y clasificadas,
supuestos con 20 + reserva, coherencia entre ficheros generados y ausencia de patrones inseguros."""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors, warns = [], []
def err(m): errors.append(m)

def load_js(rel, var):
    """Evalúa un fichero de datos JS con Node y devuelve la variable global como JSON."""
    code = f"global.window={{}};require({json.dumps(os.path.join(ROOT, rel))});process.stdout.write(JSON.stringify(window.{var}))"
    return json.loads(subprocess.check_output(["node", "-e", code]))

prog = load_js("data/programa.js", "TAI_PROGRAMA")
temas = [(t["b"], t["t"]) for t in prog["temas"]]
if len(temas) != 34: err(f"El programa debe tener 34 temas y tiene {len(temas)}")
for b, n in {"I": 9, "II": 6, "III": 9, "IV": 10}.items():
    if sum(1 for x in temas if x[0] == b) != n: err(f"Bloque {b}: se esperaban {n} temas")
if sum(prog["reparto"].values()) != 80: err("El reparto del simulacro debe sumar 80")

tem = {}
for i, b in enumerate(["I", "II", "III", "IV"], 1):
    d = load_js(f"temario/data_blq{i}.js", "TAI_TEMARIO")
    for x in d.get(b, []):
        tem[(x["b"], x["t"])] = x
for k in temas:
    x = tem.get(k)
    if not x: err(f"Falta el tema {k[0]}.{k[1]} en el temario"); continue
    if not x.get("resumen") or not x.get("secciones"): err(f"Tema {k}: sin resumen o secciones")
    for s in x.get("secciones", []):
        if not s.get("h"): err(f"Tema {k}: sección sin título")
        if s.get("tabla") and any(len(r) != len(s["tabla"]["cols"]) for r in s["tabla"]["rows"]): err(f"Tema {k}: fila de tabla con columnas incorrectas en «{s['h']}»")
    for n in x.get("normas", []):
        if n.get("url") and not n["url"].startswith("https://"): err(f"Tema {k}: URL no https {n['url']}")
tj = load_js("data/tarjetas.js", "TAI_TARJETAS")
for k, arr in tj.items():
    b, t = k.split("-")
    if (b, int(t)) not in temas: err(f"tarjetas.js: tema inexistente {k}")
    for c in arr:
        if not c.get("f") or not c.get("b"): err(f"tarjetas.js {k}: tarjeta incompleta")
    if (b, int(t)) in tem: tem[(b, int(t))].setdefault("flashcards", []).extend(arr)
for k in temas:
    if k in tem and not tem[k].get("flashcards"): warns.append(f"Tema {k[0]}.{k[1]} sin tarjetas")
extra = set(tem) - set(temas)
if extra: err(f"Temas en el temario que no están en el programa: {sorted(extra)}")

def check_q(q, where, need_tema=True):
    if not isinstance(q.get("q"), str) or not q["q"].strip(): err(f"{where}: enunciado vacío")
    o = q.get("o")
    if not isinstance(o, list) or not 2 <= len(o) <= 4 or any(not str(x).strip() for x in o): err(f"{where}: opciones no válidas")
    elif not isinstance(q.get("c"), int) or not 0 <= q["c"] < len(o): err(f"{where}: respuesta correcta fuera de rango")
    if need_tema and (q.get("b"), q.get("t")) not in temas: err(f"{where}: tema {q.get('b')}.{q.get('t')} no existe en el programa")

cat = json.load(open(os.path.join(ROOT, "examenes_json", "catalogo_oficiales.json"), encoding="utf-8"))
js = open(os.path.join(ROOT, "examenes_json", "catalogo_oficiales.js"), encoding="utf-8").read()
if json.loads(js[js.index("{"):js.rindex("}") + 1]) != cat: err("catalogo_oficiales.js y .json no coinciden")
n_of = 0
for e in cat["examenes"]:
    seen = set()
    for i, q in enumerate(e["preguntas"]):
        check_q(q, f"{e['id']}#{i}"); n_of += 1
        k = (q["q"].strip().lower(), tuple(o.strip().lower() for o in q["o"]))
        if k in seen: err(f"{e['id']}#{i}: pregunta duplicada")
        seen.add(k)
    main = sum(1 for q in e["preguntas"] if not q.get("reserva"))
    if main > e.get("n1", 80): err(f"{e['id']}: más preguntas ordinarias de las previstas")
for s in cat["supuestos"]:
    if not s.get("contexto"): err(f"{s['id']}: sin enunciado")
    for i, q in enumerate(s["preguntas"]):
        check_q(q, f"{s['id']}#{i}"); n_of += 1
    if sum(1 for q in s["preguntas"] if not q.get("reserva")) > s.get("n", 20): err(f"{s['id']}: más de 20 preguntas ordinarias")

bank = json.load(open(os.path.join(ROOT, "data", "bank.json"), encoding="utf-8"))
if load_js("data/bank.js", "TAI_BANK") != bank: err("data/bank.js y data/bank.json no coinciden")
ids = set()
for q in bank["preguntas"]:
    check_q(q, f"BANK {q.get('id')}")
    if q["id"] in ids: err(f"BANK: id duplicado {q['id']}")
    ids.add(q["id"])

for rel in ["assets/app.js", "index.html", "sw.js"]:
    src = open(os.path.join(ROOT, rel), encoding="utf-8").read()
    if re.search(r"\beval\(|new Function\(|document\.write\(", src): err(f"{rel}: patrón inseguro (eval/new Function/document.write)")
html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
if re.search(r"<script>(?!\s*</script>)", html): err("index.html contiene scripts en línea (incompatibles con la CSP)")
sw = open(os.path.join(ROOT, "sw.js"), encoding="utf-8").read()
for a in re.findall(r"'\./([^']+)'", sw):
    if not os.path.exists(os.path.join(ROOT, a)): err(f"sw.js precachea un fichero inexistente: {a}")
man = json.load(open(os.path.join(ROOT, "manifest.json"), encoding="utf-8"))
for ic in man["icons"]:
    if not os.path.exists(os.path.join(ROOT, ic["src"])): err(f"manifest: icono inexistente {ic['src']}")

print(f"Tarjetas: {sum(len(x.get('flashcards', [])) for x in tem.values())} · Programa: {len(temas)} temas · Temario: {len(tem)} temas · Preguntas oficiales: {n_of} · Propias: {len(bank['preguntas'])}")
for w in warns: print("AVISO:", w)
for e in errors: print("ERROR:", e)
print("QA OK" if not errors else f"QA FALLIDO: {len(errors)} errores")
sys.exit(1 if errors else 0)
