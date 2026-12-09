#!/usr/bin/env python3
"""Aplica las explicaciones redactadas a mano (examenes_json/explicaciones/*.txt) al catálogo oficial.

Formato de cada línea:  índice|texto   o   índice|B.T|texto   (B.T reasigna el tema)
El fichero se llama <id del examen o supuesto>.<parte>.txt. Se comprueba que el índice existe.
Debe ejecutarse después de reconvertir_libres.py / integrar_promocion_interna.py.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EJ = ROOT / 'examenes_json'


def main():
    cat_path = EJ / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    items = {x['id']: x for x in cat['examenes'] + cat['supuestos']}
    ov_path = ROOT / 'scripts' / 'reclasificacion_overrides.json'
    ov = json.loads(ov_path.read_text('utf-8'))
    n = 0
    for f in sorted((EJ / 'explicaciones').glob('*.txt')):
        xid = f.name.split('.')[0]
        x = items[xid]
        for ln in f.read_text('utf-8').splitlines():
            if not ln.strip():
                continue
            parts = ln.split('|')
            i = int(parts[0])
            if len(parts) == 3 and re.fullmatch(r'(I|II|III|IV)\.\d+', parts[1]):
                b, t = parts[1].split('.')
                x['preguntas'][i]['b'], x['preguntas'][i]['t'] = b, int(t)
                ov[f'{xid}#{i}'] = [b, int(t)]
                text = parts[2]
            else:
                text = '|'.join(parts[1:])
            x['preguntas'][i]['e'] = text.strip()
            n += 1
    # 2.ª pasada: preguntas repetidas en otros exámenes (misma pregunta y mismas opciones en el mismo orden)
    def norm(t):
        return re.sub(r'[^0-9a-záéíóúüñ]+', ' ', str(t).lower()).strip()
    def key(q):
        return (norm(q['q']), tuple(norm(o) for o in q['o']), q['c'])
    def generica(q):
        return q.get('e', '').startswith('Respuesta según la plantilla')
    buenas = {}
    for x in items.values():
        for q in x['preguntas']:
            if not generica(q) and q.get('e'):
                buenas.setdefault(key(q), q['e'])
    r = 0
    for x in items.values():
        for q in x['preguntas']:
            if generica(q) and key(q) in buenas:
                q['e'] = buenas[key(q)]
                r += 1
    print('Explicaciones reutilizadas de preguntas idénticas:', r)
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (EJ / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')
    ov_path.write_text(json.dumps(ov, ensure_ascii=False, indent=1), 'utf-8')
    # ficheros individuales
    for e in cat['examenes']:
        p = EJ / f"{e['id']}_primera_parte.json"
        if p.exists():
            d = json.loads(p.read_text('utf-8')); d['preguntas'] = e['preguntas']; p.write_text(json.dumps(d, ensure_ascii=False, indent=2), 'utf-8')
    for s in cat['supuestos']:
        m = re.match(r'OF-(.+)-(III|IV)$', s['id'])
        if m:
            p = EJ / f"{m.group(1)}_supuesto_{m.group(2)}.json"
            if p.exists():
                d = json.loads(p.read_text('utf-8')); d['preguntas'] = s['preguntas']; p.write_text(json.dumps(d, ensure_ascii=False, indent=2), 'utf-8')
    print('Explicaciones aplicadas:', n)


if __name__ == '__main__':
    main()
