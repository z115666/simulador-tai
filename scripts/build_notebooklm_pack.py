import os
import re
import json
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "notebooklm")
os.makedirs(OUT_DIR, exist_ok=True)

def parse_js_array(path):
    """Parse our clean JS array literal (single/double quotes, unquoted keys) in pure Python."""
    src = open(path, encoding="utf-8").read()
    # Extract from first '[' to last ']'
    body = src[src.index("["):src.rindex("]") + 1]
    out = []
    i, n = 0, len(body)
    while i < n:
        ch = body[i]
        if ch in ("'", '"'):
            q = ch
            i += 1
            buf = []
            while i < n:
                c = body[i]
                if c == "\\" and i + 1 < n:
                    nxt = body[i + 1]
                    if nxt == "'":
                        buf.append("'")
                    elif nxt == '"':
                        buf.append('\\"')
                    elif nxt in ("\\", "/", "b", "f", "n", "r", "t", "u"):
                        buf.append("\\" + nxt)
                    else:
                        buf.append(nxt)
                    i += 2
                elif c == q:
                    i += 1
                    break
                else:
                    if c == '"':
                        buf.append('\\"')
                    elif c == "\n":
                        buf.append("\\n")
                    else:
                        buf.append(c)
                    i += 1
            out.append('"' + "".join(buf) + '"')
        elif ch == "/" and i + 1 < n and body[i + 1] == "/":
            while i < n and body[i] != "\n":
                i += 1
        elif ch.isalpha() or ch == "_":
            j = i
            while j < n and (body[j].isalnum() or body[j] == "_"):
                j += 1
            word = body[i:j]
            k = j
            while k < n and body[k] in " \t\r\n":
                k += 1
            if k < n and body[k] == ":":
                out.append(f'"{word}"')
            else:
                out.append(word)
            i = j
        else:
            out.append(ch)
            i += 1
    s = "".join(out)
    # Remove trailing commas before ] or }
    s = re.sub(r",\s*([\]}])", r"\1", s)
    return json.loads(s)

temario = {
    b: parse_js_array(os.path.join(ROOT, "temario", f"data_blq{idx}.js"))
    for idx, b in enumerate(("I", "II", "III", "IV"), 1)
}

cat = json.load(open(os.path.join(ROOT, "examenes_json", "catalogo_oficiales.json"), encoding="utf-8"))
bank = json.load(open(os.path.join(ROOT, "data", "bank.json"), encoding="utf-8"))

# Index official questions by (b, t)
of_by_bt = {}
for ex in cat["examenes"]:
    for q in ex["preguntas"]:
        if q.get("b") and q.get("t"):
            of_by_bt.setdefault((q["b"], int(q["t"])), []).append((ex["anio"], ex["titulo"], q))

BLOQUE_TIT = {
    "I": "Bloque I: Organización del Estado y Administración Electrónica (Temas 1 a 9)",
    "II": "Bloque II: Tecnología Básica (Temas 1 a 6)",
    "III": "Bloque III: Desarrollo de Sistemas (Temas 1 a 9)",
    "IV": "Bloque IV: Sistemas y Comunicaciones (Temas 1 a 10)",
}

def render_topic_md(x):
    lines = []
    lines.append(f"## Tema {x['b']}.{x['t']}: {x['tit']}")
    if x.get("peso_inap"):
        lines.append(f"**Frecuencia en exámenes INAP:** {x['peso_inap']}")
    lines.append("")
    lines.append(x.get("resumen", ""))
    lines.append("")
    if x.get("clave"):
        lines.append("### Ideas clave para el examen")
        for k in x["clave"]:
            lines.append(f"- {k}")
        lines.append("")
    if x.get("normas"):
        lines.append("### Normativa y referencias oficiales")
        for n in x["normas"]:
            lines.append(f"- {n['nombre']}" + (f" ({n['url']})" if n.get('url') else ""))
        lines.append("")
    for s in x.get("secciones", []):
        lines.append(f"### {s['h']}")
        if s.get("p"):
            for para in (s["p"] if isinstance(s["p"], list) else [s["p"]]):
                lines.append(para)
                lines.append("")
        if s.get("tabla"):
            cols = s["tabla"]["cols"]
            lines.append("| " + " | ".join(cols) + " |")
            lines.append("| " + " | ".join(["---"] * len(cols)) + " |")
            for row in s["tabla"]["rows"]:
                lines.append("| " + " | ".join(str(c).replace("|", "/") for c in row) + " |")
            lines.append("")
        if s.get("lista"):
            for li in s["lista"]:
                lines.append(f"- {li}")
            lines.append("")
    if x.get("trampas"):
        lines.append("### Trampas típicas del tribunal INAP")
        for tr in x["trampas"]:
            lines.append(f"- {tr}")
        lines.append("")
    if x.get("flashcards"):
        lines.append("### Flashcards de memorización rápida")
        for fc in x["flashcards"]:
            lines.append(f"- **P:** {fc['f']} **R:** {fc['b']}")
        lines.append("")
    qs = of_by_bt.get((x["b"], int(x["t"])), [])
    if qs:
        lines.append(f"### Preguntas oficiales reales INAP 2019-2025 ({len(qs)} preguntas)")
        for idx, (anio, tit, q) in enumerate(qs, 1):
            ans = q["o"][q["c"]]
            lines.append(f"{idx}. **[{anio}]** {q['q']}")
            lines.append(f"   - **Respuesta correcta:** {ans}")
            if q.get("e"):
                lines.append(f"   - **Clave:** {q['e']}")
        lines.append("")
    return "\n".join(lines)

all_md = [
    "# Temario Completo Oposición TAI (C1) — Administración General del Estado",
    "Programa oficial Anexo V (Resolución de 24/11/2026, BOE-A-2026-24839). Actualizado a diciembre de 2026 (incluye 4.ª reforma CE art. 69.3, Reglamento UE 2024/1689 de IA, eIDAS 2.0, ENS RD 311/2022 y exámenes oficiales INAP 2019–2025).",
    ""
]

for b in ("I", "II", "III", "IV"):
    blq_lines = [
        f"# TAI 2027 · {BLOQUE_TIT[b]}",
        "Fuente preparada para estudio y NotebookLM (temario oficial Anexo V BOE-A-2026-24839 + preguntas reales INAP 2019–2025).",
        ""
    ]
    for x in temario[b]:
        md = render_topic_md(x)
        blq_lines.append(md)
        all_md.append(md)
    text = "\n".join(blq_lines)
    # Write both .md and .txt (NotebookLM accepts both .txt/.md and web URLs)
    for ext in ("txt", "md"):
        with open(os.path.join(OUT_DIR, f"Bloque_{b}.{ext}"), "w", encoding="utf-8") as f:
            f.write(text)
    print(f"OK Bloque_{b}.txt ({len(text):6d} chars)")

# Supuestos prácticos (1 propio + 10 oficiales INAP)
sup_lines = [
    "# TAI 2027 · Supuestos Prácticos Oficiales INAP (2019–2025) y Práctica",
    "Incluye los supuestos prácticos de Bloque IV (Sistemas) y Bloque III (Desarrollo) con enunciado completo, preguntas y respuestas oficiales definitivas.",
    ""
]
all_sups = bank.get("supuestos", []) + cat.get("supuestos", [])
for s in all_sups:
    sup_lines.append(f"## [{s.get('b','')}] {s['titulo']}")
    sup_lines.append("")
    sup_lines.append(f"**Enunciado / Contexto:** {s.get('contexto','')}")
    sup_lines.append("")
    for i, q in enumerate(s.get("preguntas", []), 1):
        ans = q["o"][q["c"]]
        sup_lines.append(f"{i}. {q['q']}")
        sup_lines.append(f"   - **Respuesta correcta:** {ans}")
        if q.get("e"):
            sup_lines.append(f"   - **Clave:** {q['e']}")
    sup_lines.append("")

sup_text = "\n".join(sup_lines)
for ext in ("txt", "md"):
    with open(os.path.join(OUT_DIR, f"Supuestos_Practicos.{ext}"), "w", encoding="utf-8") as f:
        f.write(sup_text)
print(f"OK Supuestos_Practicos.txt ({len(sup_text):6d} chars)")

# Una fuente por tema: permite pedir audios y repasos de un único tema con su dirección web
os.makedirs(os.path.join(OUT_DIR, "temas"), exist_ok=True)
for b in ("I", "II", "III", "IV"):
    for x in temario[b]:
        cab = f"# TAI 2027 · Tema {x['b']}.{x['t']}\nFuente de estudio de un solo tema (oposición TAI, C1, AGE).\n\n"
        with open(os.path.join(OUT_DIR, "temas", f"{x['b']}-{x['t']}.txt"), "w", encoding="utf-8") as f:
            f.write(cab + render_topic_md(x))
print("OK 34 fuentes por tema")

full_text = "\n".join(all_md)
with open(os.path.join(OUT_DIR, "Manual_Completo_34_Temas.txt"), "w", encoding="utf-8") as f:
    f.write(full_text)
print(f"OK Manual_Completo_34_Temas.txt ({len(full_text):6d} chars)")
