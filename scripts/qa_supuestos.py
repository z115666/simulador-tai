"""Comprueba en un navegador real la lista de supuestos: orden según el que se prepara y registro de los hechos.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_supuestos.py [carpeta_capturas]"""
import sys
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else None
mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,x)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1280,360):
        g=b.new_page(viewport={'width':w,'height':900}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('http://127.0.0.1:8765/#/tests'); g.wait_for_timeout(1200)
        prim=g.locator('#supuestos ~ .list .title')
        tit=g.locator('main .list-item:has([data-act=supread]) .title').all_text_contents()
        ver('primero Sistemas, 2025',"Sistemas" in tit[0] and '2025' in tit[0],tit[0])
        n=g.evaluate("window.TAI_OFICIALES.supuestos.length+window.TAI_BANK.supuestos.length")
        ver('están todos',len(tit)==n,(len(tit),n))
        corte=next(i for i,t in enumerate(tit) if 'Desarrollo' in t); ver('no se mezclan bloques',not any('Sistemas' in t for t in tit[corte:]),corte)
        ver('Desarrollo plegado pero disponible',g.evaluate("!document.querySelector('#supOtro').open") and g.locator('#supOtro [data-act=sup]').count()==n-corte)
        ver('avisa de los repetidos de promoción interna',g.locator('main .list-item:has-text("ya están en el de ingreso libre")').count()>=5)
        ver('siguiente sin hacer',tit[0] in g.inner_text('.notice.info:has-text("Siguiente sin hacer")'))
        if OUT: g.locator('#supuestos').scroll_into_view_if_needed(); g.screenshot(path=f'{OUT}/sup_{w}.png')
        ver('sin desborde',g.evaluate("document.documentElement.scrollWidth<=innerWidth"))
        g.click('[data-act=irsup]'); g.wait_for_timeout(500); y=g.evaluate("document.querySelector('#supuestos').getBoundingClientRect().top"); ver('el botón lleva a los supuestos',0<=y<300,round(y))
        def hacer(id,modo,resp):
            g.locator(f'main [data-act=sup][data-id="{id}"]').last.evaluate('e=>e.click()'); g.wait_for_timeout(200)
            g.click(f'[data-corr={modo}]'); g.wait_for_timeout(250)
            for _ in range(resp): g.locator('[data-opt]').first.click(); g.wait_for_timeout(30); g.locator('[data-ex=next]').first.click(); g.wait_for_timeout(30)
            g.click('.exam-top [data-ex=finish]'); g.click('#dlgOk'); g.wait_for_timeout(300); g.locator('.exam-top [data-ex=close]').click()
            g.evaluate("location.hash='#/'"); g.wait_for_timeout(300); g.evaluate("location.hash='#/tests'"); g.wait_for_timeout(500)
            return g.inner_text(f'main .list-item:has([data-act=supread][data-id="{id}"])')
        A='OF-TAI_LI_2025_modeloA-IV'
        ver('en blanco no cuenta','Sin hacer' in hacer(A,'end',0))
        ver('con 3 respuestas tampoco','Sin hacer' in hacer('OF-TAI_LI_2024_modeloA-IV','now',3))
        t=hacer(A,'now',12); ver('al momento: hecho sin nota','Hecho' in t and 'mejor nota' not in t and 'Repetir' in t)
        t=hacer(A,'end',12); ver('al final: 2 veces y nota','Hecho 2 veces' in t and 'mejor nota' in t,t.replace('\n',' ')[:160])
        ver('el siguiente ya es otro',tit[1] in g.inner_text('.notice.info:has-text("Siguiente sin hacer")'))
        ver('contador','1 de' in g.inner_text('#supuestos'))
        g.reload(); g.wait_for_timeout(1000); ver('se conserva al recargar','1 de' in g.inner_text('#supuestos'))
        g.evaluate("()=>{const k=Object.keys(localStorage).find(k=>k.endsWith('cfg'));const c=JSON.parse(localStorage[k]);c.sup='III';c.supV=1;localStorage[k]=JSON.stringify(c)}"); g.reload(); g.wait_for_timeout(1000)
        ver('con Desarrollo elegido va primero','Desarrollo' in g.locator('main .list-item:has([data-act=supread]) .title').first.inner_text())
        ver('sin errores de JavaScript',not er,er); g.close()
    b.close()
print('SUPUESTOS OK' if not mal else f'{mal} FALLOS'); sys.exit(1 if mal else 0)
