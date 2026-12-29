"""Reescribe las opciones de preguntas propias para que la correcta no se delate por ser la más larga.
Uso: python3 scripts/reescribir_opciones.py cambios.json
cambios.json: {"P104":{"ok":"…","mal":["…","…","…"]}}. Conserva identificador, enunciado, explicación y posición de la correcta."""
import json,sys
P='data/bank.json'; J='data/bank.js'
d=json.load(open(P,encoding='utf-8')); Q={x['id']:x for x in d['preguntas']}; larga=0
for i,x in json.load(open(sys.argv[1],encoding='utf-8')).items():
    q=Q[i]; m=x['mal']; assert q['src']=='propia' and len(m)==3 and len({x['ok'],*m})==4,i
    m=list(m); m.insert(q['c'],x['ok']); q['o']=m; larga+=len(x['ok'])>max(map(len,x['mal']))
    if 'e' in x: q['e']=x['e']
raw=open(P,encoding='utf-8').read(); open(P,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
js=open(J,encoding='utf-8').read(); k=js.index('window.TAI_BANK'); open(J,'w',encoding='utf-8').write(js[:k]+'window.TAI_BANK = '+json.dumps(d,ensure_ascii=False)+';\n')
print('reescritas; correcta más larga en',larga)
