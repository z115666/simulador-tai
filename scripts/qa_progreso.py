"""Comprueba en un navegador real: combinar copias de dos dispositivos, deshacer, informe semanal y aviso de errores.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_progreso.py [carpeta_capturas]"""
import json, sys, urllib.parse as up
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8765/'; OUT=sys.argv[1] if len(sys.argv)>1 else None; mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,'' if ok else x)
def ls(g,k): return g.evaluate("k=>JSON.parse(localStorage.getItem('tai_'+k))",k)
def ir(g,h): g.goto(U+h); g.reload(); g.wait_for_timeout(500)
def test(g,k,n,bien):
    """Responde n preguntas del tema k con corrección al momento."""
    g.evaluate("k=>{const x=document.createElement('button');x.dataset.act='tema';x.dataset.k=k;document.querySelector('main').appendChild(x);x.click()}",k); g.click('[data-corr=now]'); g.wait_for_timeout(100)
    for _ in range(n):
        i=g.evaluate("b=>{const e=TAI_APP.EX,q=e.qs[e.i];return b?q.c:(q.c+1)%q.o.length}",bien); g.click(f'[data-opt="{i}"]')
        if not bien: g.locator('#exQ [data-tag=despiste]').click()
        g.locator('[data-ex=next]:visible').first.click()
    g.click('.exam-top [data-ex=quit]'); g.click('#dlgOk'); g.wait_for_timeout(100)
def exporta(g,f):
    ir(g,'#/progreso')
    with g.expect_download() as d: g.locator('main [data-act=export]').last.click()
    d.value.save_as(f)
def trae(g,f,modo):
    ir(g,'#/progreso')
    with g.expect_file_chooser() as fc: g.locator('main [data-act=importprog]').click()
    fc.value.set_files(f); g.wait_for_timeout(300)
    if modo: g.click(f'[data-eli={modo}]'); g.wait_for_timeout(1500)
with sync_playwright() as p:
    b=p.chromium.launch(); er=[]
    def disp(w,th='light'):
        c=b.new_context(viewport={'width':w,'height':800},accept_downloads=True); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e))); g.goto(U); g.evaluate("t=>localStorage.setItem('tai_theme',t)",th); return c,g
    c1,pc=disp(1280); c2,mo=disp(360,'dark')
    ir(pc,'#/tests'); test(pc,'I-1',6,True); exporta(pc,'/tmp/a.json'); trae(mo,'/tmp/a.json','combinar')
    dia=pc.evaluate("TAI_APP.hoy"); q=lambda g:ls(g,'act')[dia]['q']
    ver('el móvil recibe lo del PC',q(mo)==6)
    ir(mo,'#/tests'); test(mo,'I-1',4,False); ir(pc,'#/tests'); test(pc,'IV-7',3,True)
    mo.goto(U+'#/temario/I-1'); mo.reload(); mo.wait_for_timeout(400); mo.locator('[data-note]').fill('nota móvil'); pc.goto(U+'#/temario/I-1'); pc.reload(); pc.wait_for_timeout(400); pc.locator('[data-note]').fill('nota pc'); pc.wait_for_timeout(600); mo.wait_for_timeout(600)
    exporta(mo,'/tmp/b.json'); antes=ls(pc,'stats'); trae(pc,'/tmp/b.json',None)
    ver('ofrece combinar y sustituir',pc.locator('[data-eli]').count()==3 and pc.evaluate("document.activeElement.dataset.eli")=='combinar')
    if OUT: pc.screenshot(path=f'{OUT}/copia.png')
    pc.keyboard.press('Escape'); ver('cancelar no cambia nada',ls(pc,'stats')==antes)
    trae(pc,'/tmp/b.json','combinar')
    ver('suma lo de los dos sin duplicar (6 + 4 + 3)',q(pc)==13,ls(pc,'act')); ver('respuestas del tema: 6 + 4',ls(pc,'stats')['I-1']['n']==10 and ls(pc,'stats')['I-1']['ok']==6)
    ver('los 4 fallos del móvil llegan',len(ls(pc,'fallos'))==4); n=ls(pc,'notas')['I-1']; ver('se conservan los dos apuntes','nota pc' in n and 'nota móvil' in n,n)
    e1={k:ls(pc,k) for k in('stats','fallos','srs','act','hist','notas')}; trae(pc,'/tmp/b.json','combinar'); ver('traerla dos veces no duplica',{k:ls(pc,k) for k in e1}==e1)
    exporta(pc,'/tmp/c.json'); trae(mo,'/tmp/c.json','combinar'); ver('los dos dispositivos quedan iguales',all(ls(mo,k)==e1[k] for k in('stats','fallos','srs','act')),)
    ir(pc,'#/progreso'); pc.click('[data-act=deshacer]'); pc.click('#dlgOk'); pc.wait_for_timeout(1500); ver('deshacer funciona y se retira',pc.locator('[data-act=deshacer]').count()==0 and q(pc)==13)
    # copia ajena o manipulada
    open('/tmp/x.json','w').write('{"hola":1}'); trae(pc,'/tmp/x.json',None); ver('rechaza un archivo ajeno','no es una copia' in pc.inner_text('#dlgText')); pc.click('#dlgOk')
    X='<img src=x onerror=window.__x=1>'; d=json.load(open('/tmp/c.json')); d['stats']['I-1']['n']=X; d['cfg']['goal']=X; d['notas']['I-1']=X; d['plan']['hour']=X; d['act'][dia]['q']=X; d['hist']=[{'tipo':'sim','tit':X,'fecha':1,'nota':50}]; json.dump(d,open('/tmp/y.json','w')); trae(pc,'/tmp/y.json','sustituir')
    for h in ('inicio','progreso','semana','plan','ajustes','temario/I-1'): ir(pc,'#/'+h)
    ver('una copia manipulada no ejecuta nada',pc.evaluate("!window.__x&&!document.querySelector('img[src=x]')"))
    # copia antigua (versión 3): solo sustituir
    d=json.load(open('/tmp/b.json')); d['version']=3; json.dump(d,open('/tmp/z.json','w')); trae(pc,'/tmp/z.json',None); ver('copia antigua: no ofrece combinar',pc.locator('[data-eli=combinar]').count()==0); pc.keyboard.press('Escape')
    # informe semanal
    mo.evaluate("(()=>{const s=JSON.parse(localStorage.tai_stats),D=864e5,n=Date.now();s['I-2']={last:[1,1,1,1,1,1,0,0,0,1,0,0],ts:[0,0,0,0,0,0,n-D,n-D+1,n-D+2,n-D+3,n-D+4,n-D+5]};s['I-3']={last:[0,0,0,0,0,1,1,1,1,1],ts:[0,0,0,0,0,n-9,n-8,n-7,n-6,n-5]};localStorage.tai_stats=JSON.stringify(s)})()")
    ir(mo,'#/semana'); t=mo.inner_text('main'); ver('informe: tema que baja','del 100 % al 17 %' in t,t); ver('informe: tema que sube','del 0 % al 100 %' in t); ver('informe: motivos','Despiste: 4 (100 %)' in t); ver('informe cabe en el móvil',mo.evaluate('document.documentElement.scrollWidth')<=360)
    if OUT: mo.screenshot(path=f'{OUT}/semana.png',full_page=True)
    mo.evaluate("window.print=()=>{}"); mo.click('[data-act=printsem]'); mo.wait_for_timeout(200); mo.emulate_media(media='print'); ver('informe imprimible',mo.locator('#printArea .pt h2').count()>=5)
    if OUT: mo.pdf(path=f'{OUT}/semana.pdf',format='A4',prefer_css_page_size=True)
    mo.emulate_media(media='screen'); c3,nu=disp(1280); ir(nu,'#/semana'); ver('informe sin datos','Hacen falta 5 respuestas' in nu.inner_text('main'))
    # aviso de error
    ir(mo,'#/tests'); mo.evaluate("window.__u=[];window.open=u=>{__u.push(u)};1"); mo.evaluate("(()=>{const x=document.createElement('button');x.dataset.act='tema';x.dataset.k='I-1';document.querySelector('main').appendChild(x);x.click()})()"); mo.click('[data-corr=end]'); mo.wait_for_timeout(100)
    ver('en modo examen no aparece antes de tiempo',mo.locator('#exQ [data-errq]').count()==0); mo.click('.exam-top [data-ex=quit]'); mo.click('#dlgOk'); mo.evaluate("(()=>{const x=document.createElement('button');x.dataset.act='tema';x.dataset.k='I-1';document.querySelector('main').appendChild(x);x.click()})()"); mo.click('[data-corr=now]'); mo.click('[data-opt="0"]')
    qid=mo.evaluate("TAI_APP.EX.qs[0].id"); mo.click('#exQ [data-errq]'); mo.wait_for_timeout(150); ver('avisa de que es público','Es público' in mo.inner_text('#sheet'))
    if OUT: mo.screenshot(path=f'{OUT}/error.png')
    mo.select_option('#errT','caducada'); mo.fill('#errX','Según el art. 30 & otros'); mo.click('[data-errgo]'); u=mo.evaluate("__u[0]"); w=up.urlparse(u); s=up.parse_qs(w.query)
    ver('incidencia rellenada',w.netloc=='github.com' and w.path=='/z115666/simulador-tai/issues/new' and s['title'][0]==f'[pregunta] {qid} · caducada' and 'art. 30 & otros' in s['body'][0] and len(u)<6000,u); ver('sin tokens ni identificador del dispositivo','token' not in u and mo.evaluate("JSON.parse(localStorage.tai_disp)") not in u)
    ver('sin errores de JavaScript',not er,er); b.close()
print('PROGRESO OK' if not mal else f'{mal} FALLOS'); sys.exit(1 if mal else 0)
