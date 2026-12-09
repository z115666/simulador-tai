#!/usr/bin/env python3
"""Añade o actualiza supuestos prácticos propios en data/bank.json.

Uso: python3 scripts/add_supuestos_propios.py sup1.json sup2.json ...

Cada fichero: {"id","b","titulo","contexto","preguntas":[[b, t, enunciado, CORRECTA,
inc1, inc2, inc3, explicación, reserva(0/1)], ...]}. 20 preguntas + 5 de reserva.
Las opciones se mezclan con la misma regla determinista que el banco propio.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from merge_banco_propio import BANK, BANK_JS, reorder  # noqa: E402

# Tema de cada pregunta del supuesto S4-1 (no lo tenía asignado)
S41_TEMAS = [('IV', 4), ('IV', 7), ('IV', 7), ('IV', 10), ('IV', 2), ('IV', 9), ('IV', 8), ('IV', 9), ('IV', 8), ('IV', 2),
             ('IV', 2), ('I', 8), ('IV', 5), ('IV', 4), ('IV', 4), ('IV', 10), ('IV', 5), ('IV', 2), ('IV', 1), ('I', 8)]


def main(files):
    bank = json.loads(BANK.read_text(encoding='utf-8'))
    sups = {s['id']: s for s in bank['supuestos']}
    s41 = sups.get('S4-1')
    if s41:
        for p, (b, t) in zip(s41['preguntas'], S41_TEMAS):
            p['b'], p['t'] = b, t
    errors = []
    for f in files:
        d = json.loads(Path(f).read_text(encoding='utf-8'))
        main_n = sum(1 for r in d['preguntas'] if not r[8])
        res_n = len(d['preguntas']) - main_n
        if (main_n, res_n) != (20, 5):
            errors.append(f"{d['id']}: {main_n} + {res_n} preguntas (se esperan 20 + 5)")
        preg = []
        for i, r in enumerate(d['preguntas'], 1):
            b, t, q, *opts, e, res = r
            qid = f"{d['id']}-{i}"
            if len({o.strip().lower() for o in opts}) != 4:
                errors.append(f'{qid}: opciones duplicadas')
            if re.search(r'\b(opci[oó]n|respuesta|letra)\s+[A-D]\b|\([a-dA-D]\)', e):
                errors.append(f'{qid}: la explicación cita una letra')
            o, c = reorder(qid, opts, 0)
            p = {'id': qid, 'b': b, 't': int(t), 'q': q, 'o': o, 'c': c, 'e': e}
            if res:
                p['reserva'] = True
            preg.append(p)
        sups[d['id']] = {'id': d['id'], 'b': d['b'], 'titulo': d['titulo'], 'contexto': d['contexto'], 'preguntas': preg}
    if errors:
        print('\n'.join(errors))
        sys.exit(1)
    bank['supuestos'] = sorted(sups.values(), key=lambda s: (s['b'], s['id']))
    BANK.write_text(json.dumps(bank, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    BANK_JS.write_text('/* Banco de preguntas y supuesto de elaboración propia (no oficiales). '
                       'Generado desde data/bank.json */\nwindow.TAI_BANK = '
                       + json.dumps(bank, ensure_ascii=False) + ';\n', encoding='utf-8')
    for s in bank['supuestos']:
        cs = [p['c'] for p in s['preguntas']]
        print(s['id'], len(s['preguntas']), 'posiciones', {k: cs.count(k) for k in range(4)})


if __name__ == '__main__':
    main(sys.argv[1:])
