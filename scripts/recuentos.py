"""Comprueba que los recuentos de preguntas oficiales escritos en los temas coinciden con los de la app.
Uso: python3 scripts/recuentos.py [--corrige]. Cuenta como assets/app.js: sin las de promoción interna repetidas en ingreso libre."""
import json,re,glob,sys,unicodedata
n=lambda s:re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFD',str(s)) if unicodedata.category(c)!='Mn').lower()).strip()
cat=json.load(open('examenes_json/catalogo_oficiales.json',encoding='utf-8')); Q=[]
for g in cat['examenes']+cat['supuestos']:
    for q in g['preguntas']:
        if isinstance(q.get('c'),int): Q.append((f"{q.get('b') or g.get('b')}-{q.get('t')}",'PI' if '_PI_' in g['id'] else 'LI',n(q['q'])+'|'+n(q['o'][q['c']])))
vis=set(); C={}
for turno in ('LI','PI'):
    for k,t,key in Q:
        if t!=turno: continue
        if turno=='PI' and key in vis: continue
        vis.add(key); C[k]=C.get(k,0)+1
if __name__=='__main__':
    mal=0
    for f in sorted(glob.glob('temario/fuentes/*-*.json')):
        k=re.search(r'([IV]+-\d+)\.json',f)[1]; s=open(f,encoding='utf-8').read()
        def cambia(m):
            global mal
            if int(m[2])==C[k]: return m[0]
            mal+=1; print(k,m[2],'→',C[k]); return m[1]+str(C[k])+m[3]
        t=re.sub(r'((?<![\d.])\b)(\d+)( preguntas oficiales (?:entre 2018|de 2018|\(2018))',cambia,s)
        t=re.sub(r'(\b)(\d+)( de las [\d.]+ preguntas oficiales)',cambia,t)
        if t!=s and '--corrige' in sys.argv: open(f,'w',encoding='utf-8').write(t)
    print('RECUENTOS','corregidos' if mal and '--corrige' in sys.argv else 'OK' if not mal else f'{mal} distintos'); sys.exit(bool(mal and '--corrige' not in sys.argv))
