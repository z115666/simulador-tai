#!/usr/bin/env python3
"""Quita de enunciados, opciones y explicaciones de los exámenes oficiales los pies de
página del PDF que la conversión dejó pegados (p. ej. «2019 – TAI - LI Página 11 de 14»)."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIE = re.compile(r'\s*20\d\d\s*[–-]\s*TAI\s*-?\s*L\s*I?\s*(?:[–-]\s*)?(?:\(?\s*(?:MODELO\s+[AB]|EXTRAORDINARIO)\s*\)?)?\s*P[áa]gina\s+\d+\s+de\s+\d+', re.I)


def limpia(s):
    return PIE.sub('', s).rstrip() if isinstance(s, str) else s


def limpia_preguntas(qs):
    n = 0
    for p in qs:
        for k in ('q', 'e'):
            if k in p and PIE.search(p[k]):
                p[k] = limpia(p[k]); n += 1
        if any(PIE.search(o) for o in p['o']):
            p['o'] = [limpia(o) for o in p['o']]; n += 1
    return n


def main():
    total = 0
    cat_path = ROOT / 'examenes_json' / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    for x in cat['examenes'] + cat['supuestos']:
        total += limpia_preguntas(x['preguntas'])
        if PIE.search(x.get('contexto', '')):
            x['contexto'] = PIE.sub('', x['contexto']); total += 1
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (ROOT / 'examenes_json' / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')
    for f in sorted((ROOT / 'examenes_json').glob('TAI_LI_*.json')):
        d = json.loads(f.read_text('utf-8'))
        cambios = limpia_preguntas(d['preguntas'])
        if PIE.search(d.get('contexto', '')):
            d['contexto'] = PIE.sub('', d['contexto']); cambios += 1
        if cambios:
            f.write_text(json.dumps(d, ensure_ascii=False, indent=2), 'utf-8')
    print('Campos corregidos en el catálogo:', total)


if __name__ == '__main__':
    main()
