"""Comprueba en un navegador real los métodos de estudio: huecos, recuerdo libre, mapa mental y sesión guiada.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_estudio.py [carpeta_capturas]"""
import sys
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8765/'; OUT=sys.argv[1] if len(sys.argv)>1 else None; mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,'' if ok else x)
def ls(g,k): return g.evaluate("k=>JSON.parse(localStorage.getItem('tai_'+k))",k)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1280,360):
        for th in ('light','dark'):
            c=b.new_context(viewport={'width':w,'height':800}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
            g.goto(U); g.evaluate("t=>localStorage.setItem('tai_theme',t)",th); g.goto(U+'#/temario/IV-7'); g.reload(); g.wait_for_timeout(500)
            foto=lambda n:OUT and g.screenshot(path=f'{OUT}/{n}_{w}_{th}.png')
            cabe=lambda:g.evaluate('document.documentElement.scrollWidth')<=w
            ver(f'{w} {th}: el tema ofrece los tres métodos',g.locator('.met').count()==3 and cabe())
            # huecos
            g.locator('.met').first.click(); g.wait_for_timeout(200); ver('huecos: foco en el campo',g.evaluate("document.activeElement.id")=='hIn' and cabe())
            ver('no enseña la solución',g.evaluate("(()=>{const t=TAI_APP.HS.cola[0];return !document.querySelector('.hueco').textContent.includes(t.r)})()")); foto('huecos')
            r=g.evaluate("TAI_APP.HS.cola[0].r"); g.fill('#hIn',r.upper()); g.keyboard.press('Enter'); g.wait_for_timeout(100)
            ver('acierto en mayúsculas',g.locator('.feedback.ok').count()==1); ver('un acierto nuevo no llena las tarjetas',not ls(g,'fc'))
            g.keyboard.press('Enter'); g.wait_for_timeout(100); g.click('[data-met=h-pista]'); ver('pista',g.locator('text=Pista: empieza').count()==1)
            i2=g.evaluate("TAI_APP.HS.cola[1].id"); g.fill('#hIn','zzz'); g.keyboard.press('Enter'); g.wait_for_timeout(100); foto('huecos_mal')
            f=ls(g,'fc')[i2]; ver('el fallo entra en repaso para mañana',f['iv']==1 and f['reps']==0,f)
            g.click('[data-met=h-valia]'); g.wait_for_timeout(100); ver('«Mi respuesta valía» lo retira',i2 not in ls(g,'fc') and g.locator('.feedback.ok').count()==1)
            g.click('#hSig'); i3=g.evaluate("TAI_APP.HS.cola[2].id"); g.click('[data-met=h-nose]'); g.click('#hSig')
            for _ in range(7): g.click('[data-met=h-nose]'); g.click('#hSig')
            ver('resumen final',g.inner_text('h1')=='2 de 10 huecos bien' and cabe(),g.inner_text('h1')); foto('huecos_fin')
            g.click('[data-met=h-fallos]'); g.wait_for_timeout(100); ver('repetir los fallados',g.evaluate("TAI_APP.HS.cola.length")==8)
            g.evaluate("(()=>{const f=JSON.parse(localStorage.tai_fc);for(const k in f)f[k].due=Date.now()-1;localStorage.tai_fc=JSON.stringify(f)})()"); g.goto(U+'#/tarjetas/IV-7'); g.reload(); g.wait_for_timeout(500)
            ver('el hueco fallado sale en Tarjetas','_____' in g.inner_text('#fcCard'))
            # recuerdo libre
            g.goto(U+'#/recuerdo/IV-7'); g.wait_for_timeout(300); ver('recuerdo: lista de apartados',g.locator('.list-item').count()>8 and cabe()); g.locator('.fc-stage a.btn:not(.ghost)').click(); g.wait_for_timeout(200)
            t=g.evaluate("TAI_APP.RL.puntos[0]"); g.fill('#recTxt','<img src=x onerror=window.__x=1> '+t); g.reload(); g.wait_for_timeout(500); ver('el borrador sobrevive a una recarga',t[:20] in g.input_value('#recTxt'))
            g.click('[data-met=r-ver]'); g.wait_for_timeout(150); ver('sugiere lo mencionado',g.locator('[data-recp="0"]').is_checked()); ver('sin inyección',g.evaluate("!window.__x&&!document.querySelector('.rec-mio img')")); ver('recuerdo cabe',cabe()); foto('recuerdo')
            g.click('[data-met=r-guardar]'); g.wait_for_timeout(200); ver('guarda el resultado',len(ls(g,'recuerdo'))==1 and g.locator('text=Recordaste el').count()==1 and ls(g,'rec_borrador') is None)
            # mapa
            g.goto(U+'#/mapa/IV-7'); g.wait_for_timeout(300); ver('mapa: empieza plegado',g.locator('#mm ul ul:visible').count()==0 and cabe())
            g.locator('#mm > ul > li > button').nth(1).focus(); g.keyboard.press('ArrowRight'); ver('flecha derecha abre',g.locator('#mm > ul > li > button').nth(1).get_attribute('aria-expanded')=='true')
            g.keyboard.press('ArrowRight'); g.keyboard.press('ArrowDown'); g.keyboard.press('Enter'); foto('mapa'); g.keyboard.press('ArrowLeft'); g.keyboard.press('ArrowLeft'); g.keyboard.press('ArrowLeft'); ver('flecha izquierda cierra y sube',g.locator('#mm ul ul:visible').count()==0)
            g.click('[data-met=m-ramas]'); ver('mapa desplegado cabe',cabe(),g.evaluate('document.documentElement.scrollWidth'))
            if w==1280 and th=='light':
                g.evaluate("window.print=()=>{}"); g.click('[data-print="mapa:IV-7"]'); g.wait_for_timeout(200); g.emulate_media(media='print'); ver('mapa imprimible',g.locator('#printArea .pm-r').count()>10)
                if OUT: g.pdf(path=f'{OUT}/mapa.pdf',format='A4',prefer_css_page_size=True)
                g.emulate_media(media='screen')
                # los 34 temas abren en los tres métodos
                g.reload(); g.wait_for_timeout(400); m=g.evaluate("""async()=>{const r=[];for(const t of TAI_APP.TEMAS)for(const v of ['huecos','recuerdo','mapa']){location.hash=`#/${v}/${t.key}`;await new Promise(q=>setTimeout(q,25));if(!document.querySelector('#view h1')||(v==='huecos'&&!document.querySelector('#hIn')))r.push(v+t.key)}return r}"""); ver('los 34 temas abren en los tres métodos',not m,m)
                # sesión guiada completa
                g.evaluate("localStorage.tai_fallos=JSON.stringify({[TAI_APP.Q[0].id]:0})"); g.goto(U+'#/inicio'); g.reload(); g.wait_for_timeout(400); g.locator('[data-act=sess]').first.click(); s=[]
                for _ in range(6):
                    g.wait_for_timeout(250)
                    if not g.locator('#sessBar b').count(): break
                    s.append(g.inner_text('#sessBar b').split('·')[1].strip())
                    if g.locator('#dlgCorr[open]').count(): g.keyboard.press('Escape'); g.wait_for_timeout(100)
                    if g.locator('#dlg[open]').count(): g.click('#dlgOk')
                    g.click('#sessBar [data-sess=next]')
                ver('sesión guiada con los métodos',s==['Lectura del tema','Recuerdo libre','Completar huecos','Test del tema','Tarjetas del día','Repaso de fallos'],s)
            ver('sin errores de JavaScript',not er,er); c.close()
    c=b.new_context(); g=c.new_page(); g.goto(U); g.wait_for_timeout(2500); g.reload(); c.set_offline(True); g.goto(U+'#/mapa/II-1'); g.reload(); g.wait_for_timeout(500); ver('funciona sin conexión',g.locator('#mm').count()==1); b.close()
print('ESTUDIO OK' if not mal else f'{mal} FALLOS'); sys.exit(1 if mal else 0)
