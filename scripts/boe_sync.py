#!/usr/bin/env python3
"""Vigilante del BOE: descarga el texto consolidado vigente de las normas citadas en el temario.

Fuente: API oficial de datos abiertos del BOE (legislación consolidada). Solo biblioteca estándar.
Guarda verificacion/boe/<ID>.json (artículo -> texto) y verificacion/boe/indice.json.
Si el texto de una norma ya registrada cambia, escribe el aviso en el fichero indicado con --aviso.
Uso: python3 scripts/boe_sync.py [--aviso fichero.md]
"""
import datetime, glob, hashlib, json, re, sys, time, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'verificacion' / 'boe'
API = 'https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/'
ID_RE = re.compile(r'BOE-A-\d{4}-\d{1,6}')


def get(url, accept='application/xml'):
    if not url.startswith('https://www.boe.es/'):
        raise ValueError('Origen no permitido: ' + url)
    req = urllib.request.Request(url, headers={'Accept': accept, 'User-Agent': 'simulador-tai (estudio personal)'})
    for n in range(3):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(20_000_000)
        except Exception:
            if n == 2:
                raise
            time.sleep(4 * (n + 1))


def citadas():
    """URL del BOE citadas en las normas de los temas -> temas que las citan."""
    src = ''.join(Path(p).read_text('utf-8') for p in sorted(glob.glob(str(ROOT / 'temario' / 'data_blq*.js'))))
    urls = set(re.findall(r'https://(?:www\.)?boe\.es/[^\s"\'\\]+', src))
    return sorted(u.replace('https://boe.es', 'https://www.boe.es') for u in urls)


def resolver(url):
    m = ID_RE.search(url)
    if m:
        return m.group(0)
    if '/eli/' in url:
        base = re.sub(r'/con$', '', url)
        for u in (base + '/con', base):
            try:
                m = ID_RE.search(get(u, 'text/html').decode('utf-8', 'replace'))
                if m:
                    return m.group(0)
            except Exception:
                pass
    return None


def texto(xml, hoy):
    arts, tit = {}, ''
    for b in ET.fromstring(xml).iter('bloque'):
        vs = [v for v in b.findall('version') if (v.get('fecha_vigencia') or '0') <= hoy]
        if not vs:
            continue
        v = max(vs, key=lambda x: (x.get('fecha_vigencia') or '0', x.get('fecha_publicacion') or '0'))
        ps = [re.sub(r'\s+', ' ', ''.join(p.itertext())).strip() for p in v.iter()
              if p.tag in ('p', 'tr') and not (p.get('class') or '').startswith(('nota', 'cita'))]
        k = (b.get('id') or '') + '|' + (b.get('titulo') or '')
        arts[k] = '\n'.join(x for x in ps if x)
    return arts


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    idx_p = OUT / 'indice.json'
    idx = json.loads(idx_p.read_text('utf-8')) if idx_p.exists() else {}
    hoy = datetime.date.today().strftime('%Y%m%d')
    cambios, fallos, mapa = [], [], {}
    for url in citadas():
        i = resolver(url)
        if not i:
            fallos.append(url)
            continue
        mapa.setdefault(i, []).append(url)
    for i, urls in sorted(mapa.items()):
        try:
            meta = ET.fromstring(get(API + i + '/metadatos'))
            tit = (meta.findtext('.//titulo') or '').strip()
            act = (meta.findtext('.//fecha_actualizacion') or '')[:8]
            arts = texto(get(API + i + '/texto'), hoy)
            if not arts:
                raise ValueError('sin texto')
        except Exception as e:
            fallos.append(f'{i} ({type(e).__name__})')
            continue
        h = hashlib.sha256(json.dumps(arts, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
        viejo = idx.get(i)
        if viejo and viejo['sha256'] != h:
            antes = json.loads((OUT / f'{i}.json').read_text('utf-8'))
            tocados = [k.split('|')[-1] for k in {**antes, **arts} if antes.get(k) != arts.get(k)]
            cambios.append((i, tit, tocados))
        if not viejo or viejo['sha256'] != h:
            (OUT / f'{i}.json').write_text(json.dumps(arts, ensure_ascii=False, indent=0), 'utf-8')
            idx[i] = {'titulo': tit, 'actualizada_boe': act, 'sha256': h, 'descargada': hoy, 'urls': urls}
        time.sleep(0.5)
    idx_p.write_text(json.dumps(idx, ensure_ascii=False, indent=1, sort_keys=True), 'utf-8')
    (OUT / 'sin_consolidar.txt').write_text('\n'.join(fallos) + '\n', 'utf-8')
    if cambios and '--aviso' in sys.argv:
        t = ['El BOE ha cambiado el texto consolidado de normas del temario. Revisa los temas que las citan.', '']
        for i, tit, tocados in cambios:
            t += [f'### {tit}', f'https://www.boe.es/buscar/act.php?id={i}', '',
                  'Partes cambiadas: ' + ', '.join(tocados[:25]), '']
        Path(sys.argv[sys.argv.index('--aviso') + 1]).write_text('\n'.join(t), 'utf-8')
    print(f'Normas: {len(idx)} · cambios: {len(cambios)} · sin texto consolidado: {len(fallos)}')
    if not idx:
        sys.exit(1)


if __name__ == '__main__':
    main()
