"""Comprueba el repaso espaciado, la racha, las copias, las dos pestañas y la actualización sin conexión, adelantando el reloj.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_funcionamiento.py"""
import json, sys, datetime as dt
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8765/'; mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,'' if ok else x)
T0=dt.datetime(2026,12,28,21,0)
def ls(g,k): return g.evaluate("k=>JSON.parse(localStorage.getItem('tai_'+k))",k)
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':1280,'height':800},accept_downloads=True,timezone_id='Europe/Madrid'); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.clock.install(time=T0); g.goto(U+'#/tests'); g.wait_for_timeout(600)
    def hora(d,h): g.clock.set_system_time(T0.replace(hour=h)+dt.timedelta(days=d))
    pend=lambda:g.evaluate("(()=>{location.hash='#/inicio';dispatchEvent(new HashChangeEvent('hashchange'));return +document.querySelector('main [data-act=repaso] b').textContent.match(/\\d+/)[0]})()")
    def responde(bien):
        """Responde en el repaso inteligente la única pregunta pendiente."""
        g.locator('main [data-act=repaso]').first.click(); g.click('[data-corr=now]'); g.wait_for_timeout(100)
        n=g.evaluate("TAI_APP.EX.qs.length"); i=g.evaluate("b=>{const q=TAI_APP.EX.qs[0];return b?q.c:(q.c+1)%q.o.length}",bien)
        g.locator(f'[data-opt="{i}"]').click(); g.click('.exam-top [data-ex=finish]'); g.wait_for_timeout(100); g.locator('.exam-top [data-ex=close]').click(); return n
    # fallo un lunes a las 21:00
    qid=g.evaluate("TAI_APP.Q.find(q=>q.origen==='propia'&&!q.sup).id")
    g.evaluate("id=>{localStorage.setItem('tai_fallos',JSON.stringify({[id]:0}));localStorage.setItem('tai_srs',JSON.stringify({[id]:{iv:1,due:Date.now()+864e5}}))}",qid); g.reload(); g.wait_for_timeout(500)
    ver('un fallo queda pendiente el mismo día',pend()==1)
    responde(True); s=ls(g,'srs')[qid]
    ver('corregirlo el mismo día no alarga el intervalo',s['iv']==1,s); ver('y desaparece de los pendientes de hoy',pend()==0,pend())
    hora(1,9); ver('vuelve al día siguiente desde primera hora',pend()==1,pend())
    responde(True); s=ls(g,'srs')[qid]; ver('acierto cuando toca: pasa a 3 días',s['iv']==3,s); ver('deja de ser fallo',qid not in ls(g,'fallos'))
    hora(3,23); ver('no aparece antes de tiempo',pend()==0); hora(4,8); ver('aparece a los 3 días',pend()==1)
    responde(False); s=ls(g,'srs')[qid]; ver('si falla, vuelve a 1 día y a pendientes',s['iv']==1 and pend()==1,s)
    # tope de 30: primero fallos y lo más atrasado
    g.evaluate("""()=>{const q=TAI_APP.Q.slice(0,60),s={};q.forEach((x,i)=>s[x.id]={iv:3,due:Date.now()-(i+1)*864e5});localStorage.setItem('tai_srs',JSON.stringify(s));localStorage.setItem('tai_fallos','{}')}"""); g.reload(); g.wait_for_timeout(500); pend()
    g.locator('main [data-act=repaso]').first.click(); g.click('[data-corr=now]'); g.wait_for_timeout(100)
    ver('con acumulación salen los 30 más atrasados',g.evaluate("(()=>{const v=new Set(TAI_APP.Q.slice(30,60).map(q=>q.id));const e=TAI_APP.EX.qs;return e.length===30&&e.every(q=>v.has(q.id))})()"))
    # Escape no borra el test a medias
    g.locator('[data-opt="0"]').click(); g.wait_for_timeout(400); g.reload(); g.wait_for_timeout(500); g.keyboard.press('Escape'); g.wait_for_timeout(100)
    ver('Escape conserva el test sin terminar',ls(g,'session') is not None); g.reload(); g.wait_for_timeout(500); g.click('#dlgCancel'); ver('Descartar sí lo borra',ls(g,'session') is None)
    # racha
    g.evaluate("localStorage.setItem('tai_streak',JSON.stringify({days:9,last:'2026-12-20'}))"); g.goto(U+'#/progreso'); g.reload(); g.wait_for_timeout(500)
    ver('racha rota se muestra a 0 en Progreso',g.locator('.kpi',has_text='días de racha').locator('b').inner_text()=='0')
    # aviso y copia
    g.evaluate("localStorage.setItem('tai_act',JSON.stringify({'2026-12-28':{q:5},'2026-12-29':{q:5},'2026-12-30':{q:5}}))"); g.goto(U+'#/inicio'); g.reload(); g.wait_for_timeout(500)
    ver('avisa de guardar copia',g.locator('#copiaAviso').count()==1)
    g.click('#copiaAviso [data-act=copiano]'); g.reload(); g.wait_for_timeout(500); ver('«Más tarde» lo calla',g.locator('#copiaAviso').count()==0)
    hora(9,9); g.reload(); g.wait_for_timeout(500); ver('y vuelve a los 3 días',g.locator('#copiaAviso').count()==1)
    with g.expect_download() as d: g.click('#copiaAviso [data-act=export]')
    f='/tmp/copia_tai.json'; d.value.save_as(f); j=json.load(open(f)); ver('la copia lleva el progreso',len(j['srs'])==60 and j['cfg'].get('copia')); g.reload(); g.wait_for_timeout(500); ver('tras copiar no avisa',g.locator('#copiaAviso').count()==0)
    g.evaluate("localStorage.setItem('tai_srs','{}')"); g.goto(U+'#/progreso'); g.reload(); g.wait_for_timeout(500)
    with g.expect_file_chooser() as fc: g.locator('main [data-act=importprog]').first.click()
    fc.value.set_files(f); g.wait_for_timeout(300); g.click('[data-eli=sustituir]'); g.wait_for_timeout(300); g.clock.run_for(1000); g.wait_for_timeout(900)
    ver('la copia se restaura entera',len(ls(g,'srs'))==60)
    # dos pestañas
    h=c.new_page(); h.goto(U+'#/tests'); h.wait_for_timeout(500)
    h.evaluate("localStorage.setItem('tai_notas',JSON.stringify({'I-1':'nota de la otra pestaña'}))"); g.wait_for_timeout(200)
    g.goto(U+'#/temario/IV-7'); g.wait_for_timeout(300); g.locator('[data-note]').fill('mi nota'); g.clock.run_for(600); g.wait_for_timeout(200)
    ver('dos pestañas no se pisan',set(ls(g,'notas'))=={'I-1','IV-7'},ls(g,'notas')); h.close()
    ver('sin errores de JavaScript',not er,er); c.close()
    # actualizar sin conexión
    c=b.new_context(); g=c.new_page(); g.goto(U); g.wait_for_timeout(2500); g.reload(); g.wait_for_timeout(500); c.set_offline(True); g.goto(U+'#/ajustes'); g.wait_for_timeout(300)
    g.locator('main [data-act=forceupd]').click(); g.wait_for_timeout(700); ver('sin conexión avisa y no borra nada','No hay conexión' in g.inner_text('#dlgText') and g.evaluate("caches.keys().then(k=>k.length)")==1)
    g.click('#dlgOk'); g.reload(); g.wait_for_timeout(500); ver('la app sigue abriendo sin conexión',g.locator('h1').count()==1)
    c.set_offline(False); g.locator('main [data-act=forceupd]').click(); g.wait_for_timeout(1800); ver('con conexión actualiza',g.locator('h1').count()==1 and 'v=' not in g.url)
    b.close()
print('FUNCIONAMIENTO OK' if not mal else f'{mal} FALLOS'); sys.exit(1 if mal else 0)
