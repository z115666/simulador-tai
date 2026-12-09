#!/usr/bin/env python3
"""Integra en el catálogo los exámenes de promoción interna (PI) del TAI ya
convertidos con importar_examen_inap.py (examenes_json/fuentes/PI*.json).

Formato PI: ejercicio único con primera parte de 50 preguntas (+5 de reserva) y un
supuesto a elegir de 12 preguntas (+3 de reserva); 90 minutos en total.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from reclasificar_34_temas import classify_exam, classify_free  # noqa: E402

EJ = ROOT / 'examenes_json'
# fuente, id, título, año, bloque de cada supuesto (I, II) y figuras por bloque
PI = [
    ('PI2025A', 'TAI_PI_2025_modeloA', 'TAI PI 2025 modelo A (promoción interna)', '2025', ('III', 'IV'),
     {'III': [('TAI_LI_2025A_III_modelo_datos.png', 'Modelo de datos de EDUCA-DATA 2030: tablas CENTRO_EDUCATIVO, PROGRAMA_FORMATIVO, INDICADOR, ALUMNO y MATRICULA con sus claves primarias, claves ajenas y cardinalidades.')]}),
    ('PI2024A', 'TAI_PI_2024_modeloA', 'TAI PI 2024 modelo A (promoción interna)', '2024', ('IV', 'III'),
     {'III': [('TAI_LI_2024A_III_modelo_datos.png', 'Modelo de datos del sistema de becas: Interesado, SolicitudBeca, FicheroAdjunto, CuerpoBecado y Estado, con claves primarias en negrita y claves ajenas en cursiva.')]}),
    ('PI2022', 'TAI_PI_2022_OEP2020_2022', 'TAI PI 2022 (OEP 2020-2022, promoción interna)', '2022', ('III', 'IV'),
     {'III': [('TAI_LI_2023_III_diagrama_clases.png', 'Diagrama de clases: Solicitud Representación, Trámite (relación con multiplicidades SR>T y T>SR por determinar) y Notificación (1 a 0..1).')],
      'IV': [('TAI_LI_2023_IV_modelo_A.png', 'Modelo A: red única 10.20.30.0/24 con router a Internet, PCs de usuarios, servidores de aplicaciones y de bases de datos.'),
             ('TAI_LI_2023_IV_modelo_B.png', 'Modelo B: clúster de cortafuegos que separa las subredes de DMZ, PCs de usuario, aplicaciones y bases de datos.')]}),
    ('PI2019', 'TAI_PI_2019_OEP2019', 'TAI PI 2019 (OEP 2019, promoción interna)', '2019', ('III', 'IV'),
     {'III': [('TAI_LI_2019_III_diagrama_clases.png', 'Diagrama de clases: Solicitud (1..N) presentada por Opositor (1); Solicitud (1..N) pertenece a Proceso (1); Proceso (1) consta de Ejercicio (1..N).')]}),
    ('PI2018', 'TAI_PI_2018_OEP2018', 'TAI PI 2018 (OEP 2018, promoción interna)', '2018', ('III', 'IV'),
     {'III': [('TAI_PI_2018_III_modelo_ER.png', 'Modelo E/R inacabado: Municipio (1) – Calle (1..N); Calle (1) – TramoCalle (1..N); TipoZona relacionada con FranjaHoraria y TramoCalle con cardinalidades por determinar (¿?) y con Tarifa (1:1).')]}),
]
NOTA = 'Promoción interna: 50 preguntas + 5 de reserva y un supuesto de 12 + 3 de reserva, 90 minutos en total y cada error resta 1/4. Sirve para practicar, aunque su programa es más reducido que el del turno libre.'
L = 'abcd'


def main():
    cat_path = EJ / 'catalogo_oficiales.json'
    cat = json.loads(cat_path.read_text('utf-8'))
    for src, eid, tit, anio, bloques, figs in PI:
        d = json.loads((EJ / 'fuentes' / f'{src}.json').read_text('utf-8'))
        partes = d['partes']
        p1 = partes[0]['preguntas']
        for q in p1:
            q['e'] = f"Respuesta según la plantilla definitiva del INAP: {L[q['c']]}) {q['o'][q['c']]}"
        for (b, t), q in zip(classify_exam(p1, eid), p1):
            q['b'], q['t'] = b, t
        cat['examenes'] = [e for e in cat['examenes'] if e['id'] != eid]
        cat['examenes'].append({'id': eid, 'titulo': tit, 'anio': anio, 'turno': 'PI', 'n1': 50, 'minTotal': 90, 'pen': 0.25, 'nota': NOTA, 'preguntas': p1})
        cat['supuestos'] = [s for s in cat['supuestos'] if not s['id'].startswith(f'OF-{eid}-')]
        for num, (parte, b) in enumerate(zip(partes[1:], bloques), 1):
            sid = f'OF-{eid}-{b}'
            for i, q in enumerate(parte['preguntas']):
                q['e'] = f"Respuesta según la plantilla definitiva del INAP: {L[q['c']]}) {q['o'][q['c']]}"
                q['b'], q['t'] = classify_free({**q, 'b': b}, f'{sid}#{i}', restrict_block=b)
            sup = {'id': sid, 'b': b, 'anio': anio, 'turno': 'PI', 'n': 12, 'pen': 0.25,
                   'titulo': f"{tit.split(' (')[0]} · Supuesto {'I' * num} ({'Desarrollo' if b == 'III' else 'Sistemas'}) · PI",
                   'contexto': parte['contexto'], 'preguntas': parte['preguntas']}
            if b in figs:
                sup['img'] = [{'src': f'assets/img/supuestos/{f}', 'alt': alt} for f, alt in figs[b]]
            cat['supuestos'].append(sup)
        print(eid, len(p1), [len(p['preguntas']) for p in partes[1:]])
    cat_path.write_text(json.dumps(cat, ensure_ascii=False), 'utf-8')
    (EJ / 'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = ' + json.dumps(cat, ensure_ascii=False) + ';\n', 'utf-8')


if __name__ == '__main__':
    main()
