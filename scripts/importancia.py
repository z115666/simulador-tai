"""Asigna cada pregunta oficial al apartado del tema que mejor la responde y escribe data/importancia.js.
Uso: python3 scripts/importancia.py [--muestra N]. Se ejecuta después de cambiar apartados de un tema."""
import json,re,math,sys,glob,random,unicodedata
from collections import Counter,defaultdict
norm=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
PARA=set('que los las del una uno con por para son sin mas como esta entre sus este esa ese cual cuales siguiente siguientes indique senale correcta incorrecta falsa respecto segun sobre cuando donde puede pueden sera seria tipo opcion respuesta afirmaciones afirmacion ninguna todas anteriores tiene tienen utiliza permite'.split())
def tk(s): return [w[:7] if w.isalpha() else w for w in re.findall(r'[a-z0-9@#+.:/_-]*[a-z0-9@#+]',norm(s)) if len(w)>1 and w not in PARA]
cat=json.load(open('examenes_json/catalogo_oficiales.json')); qs=defaultdict(dict)
def walk(o):
    if isinstance(o,dict):
        if 'q' in o and 'b' in o and 't' in o:
            c=o.get('c'); ok=o['o'][c] if isinstance(c,int) and c<len(o.get('o',[])) else ''
            qs[f"{o['b']}-{o['t']}"].setdefault(norm(o['q']+ok)[:400],(o['q'],ok,o.get('e') or ''))
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(cat); out={}; mu=[]; tot=sin=0
for f in glob.glob('temario/fuentes/*-*.json'):
    t=re.search(r'([IV]+-\d+)\.json',f)[1]; d=json.load(open(f,encoding='utf-8')); S=[]
    for i,s in enumerate(d['secciones']):
        if re.search(r'C[oó]mo lo pregunta|resuelt|[Ee]jercicios|[Tt]razas|[Cc]asos',s['h']): continue
        tx=s['h']+' '+s['h']+' '+json.dumps([s.get('p'),s.get('tabla'),s.get('lista')],ensure_ascii=False); S.append((i,Counter(tk(tx))))
    df=Counter(w for _,c in S for w in c); N=len(S); av=sum(sum(c.values()) for _,c in S)/N
    idf={w:math.log(1+(N-n+.5)/(n+.5)) for w,n in df.items()}
    r=Counter()
    for q,ok,e in qs[t].values():
        tot+=1; Q=Counter(tk(q)); 
        for w in tk(ok): Q[w]+=2
        for w in tk(e): Q[w]+=.5
        sc=sorted(((sum(min(n,3)*idf[w]*c[w]*2.2/(c[w]+1.2*(.4+.6*sum(c.values())/av)) for w,n in Q.items() if w in c),i) for i,c in S),reverse=True)
        if sc[0][0]<3: sin+=1; continue
        r[sc[0][1]]+=1; mu.append((t,q[:150],ok[:80],d['secciones'][sc[0][1]]['h'],round(sc[0][0]/max(sc[1][0],.1),2)))
    out[t]={str(i):n for i,n in sorted(r.items())}
open('data/importancia.js','w',encoding='utf-8').write('/* Preguntas oficiales 2018-2025 por apartado (posición desde 0). Generado con scripts/importancia.py: asignación automática por contenido, orientativa. */\nwindow.TAI_IMPORTANCIA = '+json.dumps(dict(sorted(out.items())),ensure_ascii=False)+';\n')
print('preguntas',tot,'sin apartado claro',sin)
if '--muestra' in sys.argv:
    random.seed(7)
    for m in random.sample(mu,int(sys.argv[-1])): print(m)
