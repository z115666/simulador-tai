#!/usr/bin/env python3
"""Incorpora el examen TAI LI OEP 2018 (dos ejercicios) al catálogo oficial.

Fuente: cuestionarios escaneados y plantillas definitivas del INAP, transcritos
con OCR y revisados pregunta a pregunta contra el original (ver CHANGELOG).
Los datos ya revisados están en examenes_json/TAI_LI_2018_*.json; este script
solo los integra en catalogo_oficiales.json/.js (idempotente).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EJ = ROOT / 'examenes_json'
EID = 'TAI_LI_2018_OEP2018'


def main():
    p1 = json.loads((EJ / 'TAI_LI_2018_OEP2018_primer_ejercicio.json').read_text('utf-8'))
    s3 = json.loads((EJ / 'TAI_LI_2018_OEP2018_supuesto_III.json').read_text('utf-8'))
    s4 = json.loads((EJ / 'TAI_LI_2018_OEP2018_supuesto_IV.json').read_text('utf-8'))
    cat_path = EJ / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    cat['examenes'] = [e for e in cat['examenes'] if e['id'] != EID]
    cat['supuestos'] = [s for s in cat['supuestos'] if not s['id'].startswith(f'OF-{EID}-')]
    cat['examenes'].append({'id': EID, 'titulo': 'TAI LI 2018 (OEP 2018)', 'anio': '2018',
                            'n1': p1['n'], 'min1': p1['minutos'], 'nota': p1['nota'], 'preguntas': p1['preguntas']})
    for b, s in (('III', s3), ('IV', s4)):
        sup = {'id': f'OF-{EID}-{b}', 'b': b, 'anio': '2018', 'titulo': s['titulo'], 'contexto': s['contexto'],
               'n': s['n'], 'min': s['minutos'], 'preguntas': s['preguntas']}
        if s.get('img'):
            sup['img'] = s['img']
        cat['supuestos'].append(sup)
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (EJ / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')
    print('Examen 2018 integrado:', len(p1['preguntas']), '+', len(s3['preguntas']), '+', len(s4['preguntas']))


if __name__ == '__main__':
    main()
