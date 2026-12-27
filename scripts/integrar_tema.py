#!/usr/bin/env python3
"""Integra temas ampliados (temario/fuentes/<B>-<T>.json) en temario/data_blqN.js.

Cada fuente sustituye por completo al tema con el mismo bloque y número. Se guarda una copia
del fichero de bloque anterior en versions/temario-<fecha>/ para poder revertir.
Uso: python3 scripts/integrar_tema.py [IV-7 ...]   (sin argumentos: todas las fuentes)
"""
import json, subprocess, sys, shutil, datetime, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
BLQ = {'I': 1, 'II': 2, 'III': 3, 'IV': 4}
CAMPOS = ['b', 't', 'tit', 'normas', 'resumen', 'clave', 'secciones', 'trampas', 'flashcards']

def cargar(n):
    js = f"global.window={{}};eval(require('fs').readFileSync('{ROOT}/temario/data_blq{n}.js','utf8'));" \
         "const T=window.TAI_TEMARIO;console.log(JSON.stringify(T[Object.keys(T)[0]]))"
    return json.loads(subprocess.check_output(['node', '-e', js]))

def validar(t):
    assert t['b'] in BLQ and isinstance(t['t'], int), 'b/t'
    for c in ['tit', 'resumen', 'clave', 'secciones', 'trampas']:
        assert t.get(c), f'falta {c}'
    for s in t['secciones']:
        assert s.get('h') and (s.get('p') or s.get('lista') or s.get('tabla')), s.get('h')
        if s.get('tabla'):
            n = len(s['tabla']['cols'])
            for r in s['tabla']['rows']:
                assert len(r) == n, f"fila con {len(r)} columnas en {s['h']}: {r[0]}"
    for f in t.get('flashcards', []):
        assert f.get('f') and f.get('b')
    for n in t.get('normas', []):
        assert n.get('nombre') and (not n.get('url') or n['url'].startswith('https://'))
    extra = set(t) - set(CAMPOS)
    assert not extra, f'campos desconocidos {extra}'

def main(keys):
    fuentes = sorted((ROOT / 'temario/fuentes').glob('*.json'))
    if keys:
        fuentes = [f for f in fuentes if f.stem in keys]
    por_bloque = {}
    for f in fuentes:
        t = json.loads(f.read_text(encoding='utf-8'))
        validar(t)
        por_bloque.setdefault(t['b'], []).append(t)
    hoy = datetime.date.today().isoformat()
    for b, temas in por_bloque.items():
        n = BLQ[b]
        ruta = ROOT / f'temario/data_blq{n}.js'
        copia = ROOT / f'versions/temario-{hoy}/data_blq{n}.js'
        if not copia.exists():
            copia.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ruta, copia)
        arr = cargar(n)
        cab = ruta.read_text(encoding='utf-8').split(f'window.TAI_TEMARIO.{b} = ')[0]
        for t in temas:
            i = next(i for i, x in enumerate(arr) if x['t'] == t['t'])
            arr[i] = {c: t[c] for c in CAMPOS if c in t}
            print(f"{b}-{t['t']}: {len(json.dumps(t, ensure_ascii=False).split())} palabras")
        ruta.write_text(cab + f'window.TAI_TEMARIO.{b} = ' + json.dumps(arr, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')

if __name__ == '__main__':
    main(sys.argv[1:])

# El recuento de preguntas oficiales por apartado depende de la posición de los apartados
import subprocess, sys as _s
subprocess.run([_s.executable, 'scripts/importancia.py'], check=True)
