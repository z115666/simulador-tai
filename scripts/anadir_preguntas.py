"""Añade preguntas propias a data/bank.json y data/bank.js. Ejecutar desde la raíz del repositorio.
Uso: python3 scripts/anadir_preguntas.py nuevas.json
nuevas.json: lista de {"tema":"IV-2","q":"…","ok":"…","mal":["…","…","…"],"e":"explicación con su fuente"}
Baraja las opciones, omite enunciados repetidos y asigna el siguiente identificador."""
import json,random,sys
P='data/bank.json'; J='data/bank.js'
d=json.load(open(P,encoding='utf-8')); qs=d['preguntas']; old={x['q'] for x in qs}
n=max(int(x['id'][1:]) for x in qs if x['id'][1:].isdigit()); add=0; larga=0
for x in json.load(open(sys.argv[1],encoding='utf-8')):
    q,ok,m,e=x['q'],x['ok'],x['mal'],x['e']; b,t=x['tema'].split('-')
    if q in old: print('repetida:',q[:70]); continue
    assert len(m)==3 and len({ok,*m})==4 and e and b in('I','II','III','IV'),q
    n+=1; o=[ok]+m; random.Random(q).shuffle(o); larga+=len(ok)>max(map(len,m))
    qs.append({'id':f'P{n}','b':b,'t':int(t),'q':q,'o':o,'c':o.index(ok),'e':e,'src':'propia'}); old.add(q); add+=1
raw=open(P,encoding='utf-8').read(); s=json.dumps(d,ensure_ascii=False,indent=1)
open(P,'w',encoding='utf-8').write(s+('\n' if raw.endswith('\n') else ''))
js=open(J,encoding='utf-8').read(); i=js.index('window.TAI_BANK')
open(J,'w',encoding='utf-8').write(js[:i]+'window.TAI_BANK = '+json.dumps(d,ensure_ascii=False)+';\n')
print(f'{add} añadidas; total {len(qs)}. Correcta más larga en {larga} (lo normal es un 25 %).')
