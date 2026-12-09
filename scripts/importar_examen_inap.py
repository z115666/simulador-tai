#!/usr/bin/env python3
"""Convierte un cuestionario oficial del INAP (PDF con texto) y su plantilla
definitiva en el formato de examenes_json, separando primera parte y supuestos.

Uso:
  python3 scripts/importar_examen_inap.py CUESTIONARIO.pdf PLANTILLA.pdf ID "Título" AÑO SALIDA.json

- Elimina cabeceras y pies de página («2025 - TAI-P (MODELO A) Página 3 de 11»).
- Las preguntas ANULADAS en la plantilla definitiva se descartan (las de reserva
  las cubren en la app); las MODIFICADAS toman la respuesta definitiva.
- Las figuras del enunciado de cada supuesto se extraen como PNG en
  assets/img/supuestos/ y se enlazan en el campo img.
- No asigna tema: lo hace scripts/reclasificar_34_temas.py.

El resultado SIEMPRE debe revisarse a mano antes de publicarse (ver CHANGELOG).
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIE = re.compile(r'^\s*20\d\d\s*[–-]\s*TAI.*P[áa]gina\s+\d+\s+de\s+\d+\s*$|^\s*P[áa]gina\s+\d+\s+de\s+\d+\s*$|^\s*\d+\s*/\s*\d+\s*$', re.I)
SEC = re.compile(r'^\s*(PRIMERA PARTE|SEGUNDA PARTE|SUPUESTO\s+(?:PR[ÁA]CTICO\s+)?(?:I{1,2}|BLOQUE\s+I{3}|BLOQUE\s+IV|1|2)\b.*|BLOQUE\s+(?:III|IV)\b.*|PREGUNTAS DE RESERVA)\s*$', re.I)
QRE = re.compile(r'^\s{0,8}(\d{1,3})[\.\)]\s+(.*)$')
ORE = re.compile(r'^\s*([a-dA-D])\)\s*(.*)$')
CODE = re.compile(r'[{};]\s*$|^\s*[{}]|^\s*(public|private|protected|int|integer|var|let|const|return|if|while|for|class|def|function|Function|import|SELECT|FROM|WHERE|CREATE|<\?php|\$)\b|^\s*<[a-zA-Z!/?]|^\s*[A-Za-z]+:\s\S')
SPLIT_OPT = re.compile(r'(?<=\S)\s+(?=[b-dB-D]\)\s+\S)')


def pdf_text(pdf):
    out = subprocess.run(['pdftotext', '-layout', str(pdf), '-'], capture_output=True, text=True, check=True).stdout
    lines = []
    for ln in out.replace('\f', '\n').split('\n'):
        if PIE.match(ln):
            continue
        lines.append(ln.rstrip())
    return lines


def norm(s):
    s = re.sub(r'[ \t]+', ' ', s).strip()
    return s.replace('“', '"').replace('”', '"').replace('’', "'")


def reflow(lines):
    """Une las líneas cortadas por el ancho de página y conserva los saltos reales."""
    out = []
    for raw in lines:
        t = re.sub(r'^[-•·●▪◦]\s+', '• ', raw.strip())
        if not t:
            if out and out[-1] != '':
                out.append('')
            continue
        if out and out[-1] and len(out[-1].split('\n')[-1]) >= 95 and not re.match(r'^[-•·*]|^\d+[\.\)]\s', t):
            out[-1] += ' ' + t
        else:
            if out and out[-1]:
                out[-1] += '\n' + t
            else:
                out.append(t)
    return '\n\n'.join(x for x in out if x).strip()


def parse_block(lines):
    """Devuelve (contexto, preguntas, reservas) de un bloque de líneas."""
    ctx, main, res = [], [], []
    cur, target, want, started, pend = None, main, 1, False, []
    for ln in lines:
        s = ln.strip()
        if re.match(r'^PREGUNTAS DE RESERVA$', s, re.I):
            if cur: target.append(cur); cur = None
            target, want = res, 1
            continue
        m = QRE.match(ln)
        if m and int(m.group(1)) == want:
            if cur: target.append(cur)
            cur = {'q': [m.group(2)], 'o': [], 'pre': pend}; pend = []; want += 1; started = True
            continue
        if not started:
            ctx.append(ln)
            continue
        if cur is None:
            continue
        if not s:
            if pend: pend.append('')
            continue
        indent = len(ln) - len(ln.lstrip())
        if (len(cur['o']) == 4 and indent <= 2 and not ORE.match(ln)) or pend:
            # Texto narrativo intermedio del supuesto: precede a la siguiente pregunta
            pend.append(s)
            continue
        mo = ORE.match(ln)
        if mo and (len(cur['o']) < 4) and mo.group(1).lower() == 'abcd'[len(cur['o'])]:
            for part in SPLIT_OPT.split(ln.strip()):
                mp = ORE.match(part)
                if mp and len(cur['o']) < 4 and mp.group(1).lower() == 'abcd'[len(cur['o'])]:
                    cur['o'].append([mp.group(2)])
                elif cur['o']:
                    cur['o'][-1].append(part)
            continue
        (cur['o'][-1] if cur['o'] else cur['q']).append(s)
    if cur: target.append(cur)
    def fix(q):
        pre = reflow(q.get('pre') or [])
        parts = []
        for ln in q['q']:
            code = bool(CODE.search(ln))
            if parts and (code or parts[-1][1]):
                parts.append([ln.strip(), code]); continue
            if parts:
                parts[-1][0] += ' ' + ln.strip()
            else:
                parts.append([ln.strip(), code])
        qq = '\n'.join(norm(p[0]) for p in parts)
        return {'q': (pre + '\n\n' + qq) if pre else qq, 'o': [norm(' '.join(o)) for o in q['o']]}
    context = reflow(ctx)
    return context, [fix(q) for q in main], [fix(q) for q in res]


def parse_key(pdf):
    if '#' in str(pdf):  # plantilla verificada a mano: fichero.json#ID_EXAMEN
        f, eid = str(pdf).split('#')
        v = json.loads(Path(f).read_text('utf-8'))[eid]
        order = ['primera', 'primera_reserva', 'supuesto1', 'supuesto1_reserva', 'supuesto2', 'supuesto2_reserva']
        return [{'name': n.replace('_', ' de ').replace('primera de reserva', 'preguntas de reserva').replace('supuesto1 de reserva', 'preguntas de reserva').replace('supuesto2 de reserva', 'preguntas de reserva'),
                 'k': [str(v[n][str(i)]).upper() for i in range(1, len(v[n]) + 1)]} for n in order]
    t = subprocess.run(['pdftotext', '-raw', str(pdf), '-'], capture_output=True, text=True, check=True).stdout
    secs, cur = [], None
    for tok in re.finditer(r'(Primera [Pp]arte|Supuesto[^\n0-9]*|Reserva|Preguntas de reserva)|(\d{1,3})\.\s*(ANULADA|[a-dA-D])\b', t):
        if tok.group(1):
            name = tok.group(1).strip().lower()
            cur = {'name': name, 'k': []}; secs.append(cur)
        elif cur is not None:
            cur['k'].append(tok.group(3).upper())
    return secs


def main(cuest, plant, eid, titulo, anio, salida):
    lines = pdf_text(cuest)
    idx = [i for i, l in enumerate(lines) if SEC.match(l) and not re.match(r'^\s*PREGUNTAS DE RESERVA', l, re.I)]
    blocks = []
    for j, i in enumerate(idx):
        end = idx[j + 1] if j + 1 < len(idx) else len(lines)
        blocks.append((lines[i].strip(), lines[i + 1:end]))
    key = parse_key(plant)
    print('Secciones del cuestionario:', [b[0] for b in blocks])
    print('Secciones de la plantilla:', [(s['name'], len(s['k'])) for s in key])
    parsed = [parse_block(b[1]) for b in blocks]
    # Empareja: cada bloque tiene principal + reserva en la plantilla, en orden
    ki = 0
    out = []
    for (name, _), (ctx, main_q, res_q) in zip(blocks, parsed):
        km, kr = key[ki]['k'], key[ki + 1]['k'] if ki + 1 < len(key) and 'reserva' in key[ki + 1]['name'] else []
        ki += 2 if kr else 1
        assert len(km) == len(main_q), f'{name}: {len(main_q)} preguntas y {len(km)} respuestas'
        assert len(kr) == len(res_q), f'{name}: {len(res_q)} reservas y {len(kr)} respuestas'
        qs = []
        for q, k in list(zip(main_q, km)) + [(dict(q, reserva=True), k) for q, k in zip(res_q, kr)]:
            assert len(q['o']) == 4, f'{name}: opciones mal leídas en «{q["q"][:80]}» -> {q["o"]}'
            if k == 'ANULADA':
                continue
            qs.append(dict(q, c='ABCD'.index(k)))
        out.append({'seccion': name, 'contexto': ctx, 'preguntas': qs})
    Path(salida).write_text(json.dumps({'id': eid, 'titulo': titulo, 'anio': str(anio), 'partes': out}, ensure_ascii=False, indent=2), 'utf-8')
    for p in out:
        print(p['seccion'], len(p['preguntas']), 'preguntas (incl. reserva)')


if __name__ == '__main__':
    main(*sys.argv[1:7])
