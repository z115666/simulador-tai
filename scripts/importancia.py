"""Asigna cada pregunta (oficial o propia) al apartado del tema que mejor la responde y escribe data/importancia.js.
La app usa esa asignación para la estrella ★ de cada apartado, para practicar un apartado suelto y para ir del fallo a su explicación.
Uso: python3 scripts/importancia.py [--muestra N]. Se ejecuta después de cambiar apartados de un tema."""
import json,re,math,sys,glob,random,unicodedata
from collections import Counter,defaultdict
norm=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
PARA=set('que los las del una uno con por para son sin mas como esta entre sus este esa ese cual cuales siguiente siguientes indique senale correcta incorrecta falsa respecto segun sobre cuando donde puede pueden sera seria tipo opcion respuesta afirmaciones afirmacion ninguna todas anteriores tiene tienen utiliza permite'.split())
def tk(s): return [w[:7] if w.isalpha() else w for w in re.findall(r'[a-z0-9@#+.:/_-]*[a-z0-9@#+]',norm(s)) if len(w)>1 and w not in PARA]
cat=json.load(open('examenes_json/catalogo_oficiales.json')); bank=json.load(open('data/bank.json')); qs=defaultdict(list)
def pon(id_,q,b=None,oficial=False):
    b,t,c=q.get('b') or b,q.get('t'),q.get('c')
    if b and t and isinstance(c,int) and c<len(q.get('o',[])): qs[f"{b}-{t}"].append((id_,q['q'],q['o'][c],q.get('e') or '',oficial))
# Los identificadores son los mismos que construye assets/app.js.
for e in cat['examenes']:
    for i,q in enumerate(e['preguntas']): pon(f"OF-{e['id']}-{i}",q,oficial=True)
for s in cat['supuestos']+bank.get('supuestos',[]):
    for i,q in enumerate(s['preguntas']): pon(q.get('id') or f"{s['id']}-{i}",q,s.get('b'),s['id'].startswith('OF-'))
for q in bank['preguntas']: pon(q['id'],q)
out={}; mu=[]; tot=sin=0
for f in glob.glob('temario/fuentes/*-*.json'):
    t=re.search(r'([IV]+-\d+)\.json',f)[1]; d=json.load(open(f,encoding='utf-8')); S=[]
    for i,s in enumerate(d['secciones']):
        if re.search(r'C[oó]mo lo pregunta|resuelt|[Ee]jercicios|[Tt]razas|[Cc]asos',s['h']): continue
        tx=s['h']+' '+s['h']+' '+json.dumps([s.get('p'),s.get('tabla'),s.get('lista')],ensure_ascii=False); S.append((i,Counter(tk(tx))))
    df=Counter(w for _,c in S for w in c); N=len(S); av=sum(sum(c.values()) for _,c in S)/N
    idf={w:math.log(1+(N-n+.5)/(n+.5)) for w,n in df.items()}
    r={}
    for id_,q,ok,e,of in qs[t]:
        tot+=1; Q=Counter(tk(q)); 
        for w in tk(ok): Q[w]+=2
        for w in tk(e): Q[w]+=.5
        sc=sorted(((sum(min(n,3)*idf[w]*c[w]*2.2/(c[w]+1.2*(.4+.6*sum(c.values())/av)) for w,n in Q.items() if w in c),i) for i,c in S),reverse=True)
        if sc[0][0]<3: sin+=1; continue
        r[id_]=sc[0][1]
        if of: mu.append((t,q[:150],ok[:80],d['secciones'][sc[0][1]]['h'],round(sc[0][0]/max(sc[1][0],.1),2)))
    out[t]=r
ids={i:n for r in out.values() for i,n in r.items()}
# Formato compacto: por examen o supuesto, una lista por posición (-1 = sin apartado claro); las propias, por identificador.
L={}
for o in cat['examenes']: L['OF-'+o['id']]=[ids.pop(f"OF-{o['id']}-{i}",-1) for i in range(len(o['preguntas']))]
for o in cat['supuestos']: L[o['id']]=[ids.pop(f"{o['id']}-{i}",-1) for i in range(len(o['preguntas']))]
js=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
open('data/importancia.js','w',encoding='utf-8').write('/* Apartado (posición desde 0) que explica cada pregunta. Generado con scripts/importancia.py: asignación automática por contenido, orientativa. */\nwindow.TAI_APARTADOS = {"listas":'+js(L)+',"ids":'+js(ids)+'};\n')
print('preguntas',tot,'sin apartado claro',sin)
if '--muestra' in sys.argv:
    random.seed(7)
    for m in random.sample(mu,int(sys.argv[-1])): print(m)
