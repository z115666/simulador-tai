#!/usr/bin/env python3
"""Sustituye los exámenes de turno libre 2019-2025 del catálogo por la conversión
nueva y verificada (examenes_json/fuentes/LI*.json, generada con importar_examen_inap.py).

Motivo: la conversión antigua tenía preguntas perdidas o desplazadas (p. ej. 2019
Supuesto I n.º 4-5, 2025 modelo A n.º 58-59, reserva 5 de 2024) y textos de
narración del supuesto pegados a las opciones. Se conservan tema y explicación de
cada pregunta cuando el enunciado y la respuesta correcta coinciden.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from reclasificar_34_temas import classify_exam, classify_free  # noqa: E402

EJ = ROOT / 'examenes_json'
N = lambda s: re.sub(r'[“”"‘’\'\s´`]', '', s.split('\n\n')[-1])[:90]
L = 'abcd'
# fuente, id del examen, bloque de cada supuesto (I, II), figuras por bloque
LI = [
    ('LI2025A', 'TAI_LI_2025_modeloA', ('III', 'IV'), {'III': [('TAI_LI_2025A_III_modelo_datos.png', 'Modelo de datos de EDUCA-DATA 2030: tablas CENTRO_EDUCATIVO, PROGRAMA_FORMATIVO, INDICADOR, ALUMNO y MATRICULA con sus claves primarias, claves ajenas y cardinalidades.')]}),
    ('LI2025E', 'TAI_LI_2025_extraordinario', ('III', 'IV'), {}),
    ('LI2024A', 'TAI_LI_2024_modeloA', ('III', 'IV'), {'III': [('TAI_LI_2024A_III_modelo_datos.png', 'Modelo de datos del sistema de becas: Interesado, SolicitudBeca, FicheroAdjunto, CuerpoBecado y Estado, con claves primarias en negrita y claves ajenas en cursiva.')]}),
    ('LI2023', 'TAI_LI_2023_modeloUnico', ('III', 'IV'), {'III': [('TAI_LI_2023_III_diagrama_clases.png', 'Diagrama de clases: Solicitud Representación, Trámite (relación con multiplicidades SR>T y T>SR por determinar) y Notificación (1 a 0..1).')],
        'IV': [('TAI_LI_2023_IV_modelo_A.png', 'Modelo A: red única 10.20.30.0/24 con router a Internet, PCs de usuarios, servidores de aplicaciones y de bases de datos.'), ('TAI_LI_2023_IV_modelo_B.png', 'Modelo B: clúster de cortafuegos que separa las subredes de DMZ, PCs de usuario, aplicaciones y bases de datos.')]}),
    ('LI2019', 'TAI_LI_2019_modeloUnico', ('III', 'IV'), {'III': [('TAI_LI_2019_III_diagrama_clases.png', 'Diagrama de clases: Solicitud (1..N) presentada por Opositor (1); Solicitud (1..N) pertenece a Proceso (1); Proceso (1) consta de Ejercicio (1..N).')]}),
]


def carry(new, old, key_prefix, block=None):
    """Copia b/t/e de la versión antigua cuando enunciado y respuesta coinciden."""
    idx = {}
    for q in old:
        idx.setdefault((N(q['q']), N(q['o'][q['c']])), q)
    kept = 0
    for i, q in enumerate(new):
        o = idx.get((N(q['q']), N(q['o'][q['c']])))
        if o and o.get('e') and '«' not in o['e'][-3:]:
            q['e'], q['b'], q['t'] = o['e'], o.get('b'), o.get('t'); kept += 1
        else:
            q['e'] = f"Respuesta según la plantilla definitiva del INAP: {L[q['c']]}) {q['o'][q['c']]}"
            q['b'], q['t'] = (classify_free({**q, 'b': block}, f'{key_prefix}#{i}', restrict_block=block) if block else (None, None))
    return kept


def main():
    cat_path = EJ / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    for src, eid, bloques, figs in LI:
        d = json.loads((EJ / 'fuentes' / f'{src}.json').read_text('utf-8'))['partes']
        ex = next(e for e in cat['examenes'] if e['id'] == eid)
        p1 = d[0]['preguntas']
        k1 = carry(p1, ex['preguntas'], eid)
        labels = classify_exam(p1, eid)
        for q, (b, t) in zip(p1, labels):
            if not q.get('b'):
                q['b'], q['t'] = b, t
        print(eid, 'primera parte', len(ex['preguntas']), '->', len(p1), f'(conservadas {k1})')
        ex['preguntas'] = p1
        for parte, b in zip(d[1:], bloques):
            sid = f'OF-{eid}-{b}'
            sup = next(s for s in cat['supuestos'] if s['id'] == sid)
            k = carry(parte['preguntas'], sup['preguntas'], sid, b)
            print(' ', sid, len(sup['preguntas']), '->', len(parte['preguntas']), f'(conservadas {k})')
            sup['preguntas'] = parte['preguntas']
            sup['contexto'] = parte['contexto']
            if b in figs:
                sup['img'] = [{'src': f'assets/img/supuestos/{f}', 'alt': alt} for f, alt in figs[b]]
        # ficheros individuales
        for f, qs in [(EJ / f'{eid}_primera_parte.json', p1)] + [(EJ / f'{eid}_supuesto_{b}.json', p['preguntas']) for p, b in zip(d[1:], bloques)]:
            if f.exists():
                j = json.loads(f.read_text('utf-8')); j['preguntas'] = qs
                f.write_text(json.dumps(j, ensure_ascii=False, indent=2), 'utf-8')
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (EJ / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')


if __name__ == '__main__':
    main()
