"""Comprueba en un navegador real que se puede elegir la corrección (al momento o al final) en todos los tests.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_correccion.py [carpeta_capturas]"""
import sys
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else None
mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,x)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1280,360):
        for tema in ('light','dark'):
            g=b.new_page(viewport={'width':w,'height':800}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
            g.goto('http://127.0.0.1:8765/#/tests'); g.wait_for_timeout(900)
            g.evaluate("t=>document.documentElement.dataset.theme=t",tema)
            hist=lambda:g.evaluate("(JSON.parse(Object.entries(localStorage).find(([k])=>k.endsWith('hist'))?.[1]||'[]')).length")
            def abrir(act):
                g.evaluate("location.hash='#/tests'"); g.wait_for_timeout(250)
                if not g.locator(f'main [data-act="{act}"]').count():
                    g.evaluate("a=>{const x=document.createElement('button');x.dataset.act=a;x.dataset.k='IV-7';document.querySelector('main').appendChild(x)}",act)
                g.locator(f'main [data-act="{act}"]').first.evaluate('e=>e.click()'); g.wait_for_timeout(200)
                return g.locator('#dlgCorr[open]').count()==1
            for act in ('sim','oficial','oficial1','sup'):
                h0=hist()
                ver(f'{w} {tema} {act}: pregunta',abrir(act))
                ver(f'{act}: por defecto al final',g.evaluate("document.activeElement.dataset.corr")=='end')
                if act=='sim' and OUT: g.screenshot(path=f'{OUT}/dlg_{w}_{tema}.png')
                ver(f'{act}: sin desborde',g.evaluate("(()=>{const d=document.querySelector('#dlgCorr');return d.scrollWidth<=d.clientWidth+1&&d.getBoundingClientRect().right<=innerWidth})()"))
                g.click('[data-corr=now]'); g.wait_for_timeout(200)
                g.locator('[data-opt]').first.click()
                ver(f'{act}: corrige al momento',g.locator('#exQ .feedback').count()==1)
                g.reload(); g.wait_for_timeout(700)
                g.evaluate("t=>document.documentElement.dataset.theme=t",tema)
                if g.locator('#dlg[open]').count(): g.click('#dlgOk'); g.wait_for_timeout(300)
                ver(f'{act}: al recargar sigue el test',g.locator('#exQ').count()==1)
                if g.locator('#exQ').count():
                    g.click('.exam-top [data-ex=finish]'); g.wait_for_timeout(150)
                    ver(f'{act}: avisa si quedan sin responder',g.locator('#dlg[open]').count()==1); g.click('#dlgOk'); g.wait_for_timeout(300)
                    ver(f'{act}: práctica fuera del historial',hist()==h0 and 'como práctica' in g.inner_text('#exam'))
                    g.locator('.exam-top [data-ex=close]').click()
                ver(f'{act}: recuerda la elección',abrir(act) and g.evaluate("document.activeElement.dataset.corr")=='now')
                g.click('[data-corr=end]'); g.wait_for_timeout(200); g.locator('[data-opt]').first.click()
                ver(f'{act}: al final no revela',g.locator('#exQ .feedback').count()==0 and g.locator('.opt.correct,.opt.wrong').count()==0)
                g.click('.exam-top [data-ex=finish]'); g.click('#dlgOk'); g.wait_for_timeout(300)
                ver(f'{act}: al final sí entra en el historial',hist()==h0+1); g.locator('.exam-top [data-ex=close]').click()
            ver('Escape cancela',abrir('sim')); g.keyboard.press('Escape'); g.wait_for_timeout(100)
            ver('sin test tras cancelar',g.locator('#dlgCorr').count()==0 and g.evaluate("document.querySelector('#exam').hidden"))
            # test a medida: usa su propio selector, sin preguntar otra vez
            g.evaluate("location.hash='#/tests'"); g.wait_for_timeout(200)
            g.select_option('#bMode','exam'); g.click('[data-act=build]'); g.wait_for_timeout(200)
            ver('a medida no pregunta dos veces',g.locator('#dlgCorr').count()==0 and g.locator('#exQ').count()==1)
            g.click('.exam-top [data-ex=quit]'); g.click('#dlgOk'); g.wait_for_timeout(200)
            # sesión guiada
            g.evaluate("a=>{const x=document.createElement('button');x.dataset.act='sess';document.querySelector('main').appendChild(x);x.click()}",0); g.wait_for_timeout(400)
            [(g.locator('#sessBar [data-sess=next]').click(), g.wait_for_timeout(300)) for _ in range(3)]
            ver('sesión guiada pregunta',g.locator('#dlgCorr[open]').count()==1 and g.evaluate("document.activeElement.dataset.corr")=='now')
            g.keyboard.press('Escape'); g.wait_for_timeout(100); g.click('#toast button'); g.wait_for_timeout(300)
            ver('sesión: se puede retomar',g.locator('#dlgCorr[open]').count()==1); g.click('[data-corr=end]'); g.wait_for_timeout(200)
            g.locator('[data-opt]').first.click(); ver('test de tema al final no revela',g.locator('#exQ .feedback').count()==0)
            ver('sin errores de JavaScript',not er,er); g.close()
    b.close()
print('CORRECCIÓN OK' if not mal else f'{mal} FALLOS'); sys.exit(1 if mal else 0)
