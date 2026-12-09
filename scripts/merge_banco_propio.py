#!/usr/bin/env python3
"""Integra preguntas propias nuevas en data/bank.json y equilibra la posición
de la respuesta correcta con una mezcla determinista (semilla fija).

Uso:  python3 scripts/merge_banco_propio.py q1.json q2.json ...

Formato de entrada: [b, t, enunciado, CORRECTA, incorrecta1, incorrecta2,
incorrecta3, explicación] (la correcta siempre en primera posición).

Reglas:
- Las opciones tipo «Ninguna/Todas/Ambas … anteriores» no se mueven.
- Si todas las opciones empiezan por un número, se ordenan de menor a mayor
  (práctica habitual que evita pistas por posición).
- En el resto se baraja con random.Random(id) para que sea reproducible.
- Se re-mezclan también las preguntas propias ya existentes y el supuesto propio.
"""
import collections
import difflib
import json
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANK = ROOT / 'data' / 'bank.json'
BANK_JS = ROOT / 'data' / 'bank.js'

FIXED = re.compile(r'^(ningun[oa]s?|todas?|todos|ambas|ambos)\b|anteriores', re.I)
NUM = re.compile(r'^[−-]?\d[\d.]*(,\d+)?')


def leading_number(s):
    m = NUM.match(s.strip().replace(' ', ' '))
    if not m:
        return None
    txt = m.group(0).replace('−', '-').replace('.', '').replace(',', '.')
    try:
        return float(txt)
    except ValueError:
        return None


def reorder(qid, opts, correct_idx):
    correct = opts[correct_idx]
    fixed = {i: o for i, o in enumerate(opts) if FIXED.search(o)}
    movable = [o for i, o in enumerate(opts) if i not in fixed]
    nums = [leading_number(o) for o in movable]
    if movable and all(n is not None for n in nums) and len(set(nums)) == len(nums):
        movable = [o for _, o in sorted(zip(nums, movable))]
    else:
        random.Random('tai-' + qid).shuffle(movable)
    out, it = [], iter(movable)
    for i in range(len(opts)):
        out.append(fixed[i] if i in fixed else next(it))
    return out, out.index(correct)


def main(files):
    bank = json.loads(BANK.read_text(encoding='utf-8'))
    preg = bank['preguntas']
    existing_q = [(p['q'], p['o'][p['c']]) for p in preg]
    nxt = max(int(p['id'][1:]) for p in preg) + 1
    errors = []

    for f in files:
        for row in json.loads(Path(f).read_text(encoding='utf-8')):
            b, t, q, *opts, e = row
            if len(opts) != 4:
                errors.append(f'{f}: {q} no tiene 4 opciones')
                continue
            for old, old_ok in existing_q:
                ratio = difflib.SequenceMatcher(None, q.lower(), old.lower()).ratio()
                same = opts[0].strip().lower() == old_ok.strip().lower()
                if ratio > 0.97 or (ratio > 0.8 and same):
                    errors.append(f'Posible duplicado: «{q}» ~ «{old}»')
            preg.append({'id': f'P{nxt:03d}', 'b': b, 't': int(t), 'q': q, 'o': opts,
                         'c': 0, 'e': e, 'src': 'propia'})
            existing_q.append((q, opts[0]))
            nxt += 1

    allq = preg + [p for s in bank['supuestos'] for p in s['preguntas']]
    for p in allq:
        if len({o.strip().lower() for o in p['o']}) != len(p['o']):
            errors.append(f"{p['id']}: opciones duplicadas")
        if re.search(r'\b(opci[oó]n|respuesta|letra)\s+[A-D]\b|\([a-dA-D]\)', p.get('e', '')):
            errors.append(f"{p['id']}: la explicación cita una letra")
        p['o'], p['c'] = reorder(p['id'], p['o'], p['c'])

    if errors:
        print('\n'.join(errors))
        sys.exit(1)

    dist = collections.Counter(p['c'] for p in allq)
    n = len(allq)
    print('Preguntas propias:', len(preg), '· con supuesto:', n)
    print('Posición de la correcta:', {k: f'{v} ({v / n:.0%})' for k, v in sorted(dist.items())})
    if max(dist.values()) / n > 0.32:
        print('Distribución desequilibrada')
        sys.exit(1)
    per = collections.Counter(f"{p['b']}.{p['t']}" for p in preg)
    print('Mínimo por tema:', min(per.values()), '· máximo:', max(per.values()))

    BANK.write_text(json.dumps(bank, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    BANK_JS.write_text('/* Banco de preguntas y supuesto de elaboración propia (no oficiales). '
                       'Generado desde data/bank.json */\nwindow.TAI_BANK = '
                       + json.dumps(bank, ensure_ascii=False) + ';\n', encoding='utf-8')
    print('OK: data/bank.json y data/bank.js actualizados')


if __name__ == '__main__':
    main(sys.argv[1:])
