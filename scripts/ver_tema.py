import json,sys
for k in sys.argv[1:]:
    d=json.load(open(f'temario/fuentes/{k}.json',encoding='utf-8'))
    print('#####',k); print('RES',d['resumen'])
    for x in d['clave']: print('K',x)
    for s in d['secciones']:
        print('##',s['h'])
        p=s.get('p'); 
        for x in ([p] if isinstance(p,str) else p or []): print(x)
        if s.get('tabla'):
            t=s['tabla']; print(' | '.join(t['cols']))
            for r in t['rows']: print(' | '.join(r))
        for x in s.get('lista',[]): print('-',x)
        ex={q:v for q,v in s.items() if q not in('h','p','tabla','lista')}
        if ex: print('EX',json.dumps(ex,ensure_ascii=False))
    for x in d['trampas']: print('T',x)
    for f in d['flashcards']: print('F',f['f'],'=>',f['b'])
