#!/usr/bin/env python3
"""Contrasta los datos numéricos del temario con el texto consolidado del BOE (verificacion/boe).

Para cada frase que cita artículos comprueba: (1) que el artículo existe en alguna norma del tema y
(2) que cada cifra, plazo o mayoría de la frase aparece en alguno de los artículos citados.
Lo que no casa NO es necesariamente un error: es la lista que hay que revisar a mano.
Uso: python3 scripts/verificar_boe.py [I-1 I-2 …] [--resumen]
"""
import glob, json, re, subprocess, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
B = ROOT / 'verificacion' / 'boe'
ORD = {'primero': 1, 'segundo': 2, 'tercero': 3, 'cuarto': 4, 'quinto': 5, 'sexto': 6, 'septimo': 7, 'octavo': 8,
       'noveno': 9, 'decimo': 10, 'once': 11, 'undecimo': 11, 'doce': 12, 'duodecimo': 12, 'trece': 13, 'catorce': 14, 'quince': 15,
       'dieciseis': 16, 'diecisiete': 17, 'dieciocho': 18, 'diecinueve': 19, 'veinte': 20}
U = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce',
     'quince', 'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiun', 'veintidos', 'veintitres', 'veinticuatro',
     'veinticinco', 'veintiseis', 'veintisiete', 'veintiocho', 'veintinueve']
DEC = {30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa'}


def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')


def palabra(n):
    if n < 30:
        return [U[n]] + (['una', 'uno'] if n == 1 else [])
    if n < 100:
        d, u = n // 10 * 10, n % 10
        return [DEC[d] + (' y ' + U[u] if u else '')]
    return {100: ['cien', 'ciento'], 200: ['doscient'], 300: ['trescient'], 350: ['trescientos cincuenta'], 400: ['cuatrocient'],
            500: ['quinient'], 600: ['seiscient'], 1000: ['mil']}.get(n, [])


def num_art(t):
    t = norm(t)
    m = re.search(r'art(?:iculo|\.)\s+(\d+)(?:\s*(bis|ter|quater|quinquies))?', t)
    if m:
        return m.group(1) + (' ' + m.group(2) if m.group(2) else '')
    m = re.search(r'articulo\s+([a-z]+)(?:\s+y?\s*([a-z]+))?', t)
    if m:
        w = m.group(1)
        if w in ORD:
            return str(ORD[w])
        for n in range(1, 100):
            if w + (' y ' + m.group(2) if m.group(2) and w in DEC.values() else '') in palabra(n):
                return str(n)
    return None


def leyes():
    idx = json.loads((B / 'indice.json').read_text('utf-8'))
    out = {}
    for i, v in idx.items():
        arts = {}
        for k, t in json.loads((B / f'{i}.json').read_text('utf-8')).items():
            n = num_art(k.split('|')[-1]) or num_art(t[:60])
            if n:
                arts.setdefault(n, '')
                arts[n] += ' ' + norm(t)
        num = re.search(r'(?:Ley Orgánica|Ley|Real Decreto Legislativo|Real Decreto)\s+(\d+/\d{4})', v['titulo'])
        out[i] = {'t': v['titulo'], 'n': num.group(1) if num else None, 'arts': arts, 'urls': v['urls']}
    return out


def frases(t):
    def seg(h, x):
        for f in re.split(r'(?<![Aa]rt)(?<![Aa]rts)(?<=[a-z\)»])\.\s+(?=[A-ZÁÉÍÓÚ¿«])|;\s+', x):
            yield h, f
    for x in t['clave'] + t['trampas']:
        yield from seg('', x)
    for s in t['secciones']:
        p = s.get('p') or []
        for x in ([p] if isinstance(p, str) else p) + s.get('lista', []):
            yield from seg(s['h'], x)
        tb = s.get('tabla')
        if tb:
            for r in tb['rows']:
                yield from seg(s['h'], ' | '.join(r) if not re.match(r'^\d+(\.\d+)?$', r[0]) else f'Art. {r[0]} | ' + ' | '.join(r[1:]))
    for f in t.get('flashcards', []):
        yield from seg('', f['f'] + ' => ' + f['b'])


ALIAS = [(r'\bCE\b|Constituci', '1978-31229'), (r'LOTC', '1979-23709'), (r'LOREG', '1985-11672'), (r'TREBEP|EBEP', '2015-11719'),
         (r'LPACAP', '2015-10565'), (r'LRJSP', '2015-10566'), (r'LOPDGDD', '2018-16673'), (r'\bENS\b', '2022-7191'), (r'\bENI\b', '2010-1331'),
         (r'LSSI', '2002-13758'), (r'Ley del Gobierno', '1997-25336'), (r'LOPJ|LECrim|Código|RGPD|Reglamento \(UE\)|\bRIA\b|TFUE|TUE', 'X')]


def cargar():
    js = ("const fs=require('fs');global.window={};for(const i of [1,2,3,4])eval(fs.readFileSync('temario/data_blq'+i+'.js','utf8'));"
          "console.log(JSON.stringify(window.TAI_TEMARIO))")
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def revisar(b, t, L):
    urls = {n['url'].replace('https://boe.es', 'https://www.boe.es') for n in t.get('normas', []) if n.get('url')}
    mias = {i: v for i, v in L.items() if urls & set(v['urls'])}
    ok, mal = 0, []
    for h, f in frases(t):
        refs = []
        for m in re.finditer(r'\b[Aa]rts?\.\s*((?:\d+(?:\.\d+)*(?:\s*(?:bis|ter))?(?:\.?[a-z]\))?(?:\s*(?:,|y|a|-|al)\s*)?)+)', f):
            g = m.group(1)
            for r in re.finditer(r'(\d+)-(\d+)', g):
                if int(r[2]) - int(r[1]) < 60:
                    refs += [str(x) for x in range(int(r[1]), int(r[2]) + 1)]
            refs += [re.sub(r'\s+', ' ', x) for x in re.findall(r'(?<![.\d])(\d+(?:\s(?:bis|ter))?)', g)]
        if not refs:
            continue
        cand = [i for i, v in mias.items() if v['n'] and re.search(r'\b' + re.escape(v['n'][:-4]) + '(' + v['n'][-4:] + ')', f)]
        cand += ['BOE-A-' + a for r, a in ALIAS if re.search(r, f)]
        if not cand:
            cand = [i for i, v in mias.items() if v['n'] and v['n'] in h] + ['BOE-A-' + a for r, a in ALIAS if re.search(r, h)]
        cand = [c for c in cand if c in L] or (list(mias) if 'BOE-A-X' not in cand else [])
        if not cand:
            continue
        txt = ' '.join(L[c]['arts'].get(r, '') for c in cand for r in set(refs))
        if not txt.strip():
            mal.append(('ART?', refs, f))
            continue
        g = norm(re.sub(r'\b[Aa]rts?\.\s*[\d.,\sya\-)(]+(?:bis|ter)?|\d+/\d{4}|\d{1,2}-\d{1,2}-\d{4}|\bde (?:19|20)\d\d\b|\(\d+(?:\.\d+)*(?:\.[a-z])?\)|\b\d+\.\d+(?:\.[a-z])?|\b\d+\.[ªº]|\b(?:19|20)\d\d\b', ' ', f))
        falt = []
        for n in re.findall(r'(?<![\d/])\d{1,3}(?:\.\d{3})*(?![\d/])', g):
            v = int(n.replace('.', ''))
            if not (re.search(r'(?<!\d)' + re.escape(n) + r'(?!\d)', txt) or any(re.search(r'\b' + w, txt) for w in palabra(v))):
                falt.append(n)
        for m, ws in (('mayoria absoluta', ['mayoria absoluta']), ('mayoria simple', ['mayoria simple']), ('dias habiles', ['dias habiles', 'dias']),
                      ('dias naturales', ['dias naturales', 'dias']), ('3/5', ['tres quintos']), ('2/3', ['dos tercios'])):
            if m in g and not any(w in txt for w in ws):
                falt.append(m)
        if falt:
            mal.append((','.join(falt), refs[:6], f))
        else:
            ok += 1
    return len(mias), ok, mal


def main():
    pide = [a for a in sys.argv[1:] if not a.startswith('--')]
    L, T = leyes(), cargar()
    for b in T:
        for t in T[b]:
            k = f"{b}-{t['t']}"
            if pide and k not in pide:
                continue
            n, ok, mal = revisar(b, t, L)
            if not n:
                continue
            print(f'== {k}: {n} normas · {ok} frases cuadran · {len(mal)} para revisar')
            if '--resumen' not in sys.argv:
                for x in mal:
                    print('  ', x[0], x[1], '|', x[2][:330])


if __name__ == '__main__':
    main()
