import os, json, re, shutil

ROOT = r"D:\Examen_TAI"
JSON_DIR = os.path.join(ROOT, "examenes_json")

# Clean temporary helper scripts & rendered PNGs
for tmp in [
    r"scripts\discover_inap.py",
    r"scripts\inspect_pdfs.py",
    r"scripts\inspect_plantillas.py",
    r"scripts\check_all_pdfs.py",
    r"scripts\tmp_plantillas",
]:
    p = os.path.join(ROOT, tmp)
    if os.path.isdir(p):
        shutil.rmtree(p, ignore_errors=True)
    elif os.path.isfile(p):
        os.remove(p)

errors = []
total_q = 0
for fn in sorted(os.listdir(JSON_DIR)):
    if not fn.endswith(".json") or fn == "catalogo_oficiales.json":
        continue
    d = json.load(open(os.path.join(JSON_DIR, fn), encoding="utf-8"))
    qs = d.get("preguntas", [])
    seen = set()
    for i, q in enumerate(qs):
        if not isinstance(q.get("q"), str) or not q["q"].strip():
            errors.append(f"{fn}[{i}]: empty q")
        o = q.get("o")
        if not isinstance(o, list) or len(o) != 4 or any(not isinstance(x, str) or not x.strip() for x in o):
            errors.append(f"{fn}[{i}]: invalid options")
        c = q.get("c")
        if not isinstance(c, int) or c < 0 or c > 3:
            errors.append(f"{fn}[{i}]: invalid c={c}")
        k = q["q"].strip().lower()
        if k in seen:
            errors.append(f"{fn}[{i}]: duplicate question")
        seen.add(k)
    total_q += len(qs)

# Validate manifest.json
manifest = json.load(open(os.path.join(ROOT, "manifest.json"), encoding="utf-8"))
assert manifest["name"] and manifest["start_url"]

# Validate index.html embedded #bank JSON & JS basic checks
html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
m = re.search(r'<script type="application/json" id="bank">(.*?)</script>', html, re.S)
assert m, "Missing #bank JSON"
bank = json.loads(m.group(1))
assert len(bank["preguntas"]) == 155, f"Expected 155 own questions, got {len(bank['preguntas'])}"
assert "eval(" not in html, "Found eval() in index.html"

# Validate temario/data_blq*.js has all 32 topics
t_count = 0
for b in ("1", "2", "3", "4"):
    txt = open(os.path.join(ROOT, "temario", f"data_blq{b}.js"), encoding="utf-8").read()
    t_count += len(re.findall(r"b:\s*'[IV]+',\s*t:\s*\d+", txt))
assert t_count == 32, f"Expected 32 topics across temario/data_blq*.js, got {t_count}"

print(f"QA OK! Official questions validated: {total_q}, own questions: {len(bank['preguntas'])}, syllabus topics: {t_count}, errors: {len(errors)}")
if errors:
    for e in errors[:20]:
        print("  ERR:", e)
    raise SystemExit(1)
