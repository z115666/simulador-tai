"""Mueve preguntas oficiales a otro tema sin volver a ejecutar el clasificador completo.
Uso: python3 scripts/mover_preguntas.py movimientos.json
movimientos.json: lista de ["fragmento literal", "IV-5", "IV-7"] (fragmento, tema actual, tema nuevo). El fragmento se busca
en el enunciado y en la respuesta correcta: si el enunciado es genérico, usa el texto de la respuesta.
Aplica el cambio a todas las apariciones (también las repetidas en promoción interna), lo guarda en
reclasificacion_overrides.json y actualiza el catálogo y los ficheros por examen."""
import json,re,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent; J=R/'examenes_json'
cat=json.loads((J/'catalogo_oficiales.json').read_text('utf-8')); ovp=R/'scripts/reclasificacion_overrides.json'; ov=json.loads(ovp.read_text('utf-8')); tot=0
for frag,de,a in json.load(open(sys.argv[1],encoding='utf-8')):
    b0,t0=de.split('-'); b1,t1=a.split('-'); n=0
    for g in cat['examenes']+cat['supuestos']:
        for i,q in enumerate(g['preguntas']):
            if (frag in q['q'] or frag in q['o'][q['c']]) and (q.get('b') or g.get('b'))==b0 and str(q.get('t'))==t0:
                q['b'],q['t']=b1,int(t1); ov[f"{g['id']}#{i}"]=[b1,int(t1)]; n+=1
    assert n,('sin coincidencias',frag,de); tot+=n; print(n,de,'→',a,frag[:70])
(J/'catalogo_oficiales.json').write_text(json.dumps(cat,ensure_ascii=False),'utf-8')
(J/'catalogo_oficiales.js').write_text('window.TAI_OFICIALES = '+json.dumps(cat,ensure_ascii=False)+';\n','utf-8')
ovp.write_text(json.dumps(ov,ensure_ascii=False,indent=1),'utf-8')
def guarda(f,qs):
    if f.exists():
        d=json.loads(f.read_text('utf-8'))
        if 'preguntas' in d: d['preguntas']=qs; f.write_text(json.dumps(d,ensure_ascii=False,indent=2),'utf-8')
for e in cat['examenes']: guarda(J/f"{e['id']}_primera_parte.json",e['preguntas'])
for s in cat['supuestos']:
    m=re.match(r'OF-(.+)-(III|IV)$',s['id'])
    if m: guarda(J/f"{m[1]}_supuesto_{m[2]}.json",s['preguntas'])
print(tot,'preguntas movidas')
