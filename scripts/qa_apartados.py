"""Comprueba en un navegador real la práctica por apartado y el paso del fallo al apartado que lo explica.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_apartados.py [carpeta_capturas]"""
import sys
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8765/'; OUT=sys.argv[1] if len(sys.argv)>1 else None; mal=0
def ver(n,ok,x=''):
    global mal; mal+=not ok; print('OK ' if ok else 'MAL',n,'' if ok else x)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1280,360):
        for th in ('light','dark'):
            c=b.new_context(viewport={'width':w,'height':800}); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
            g.goto(U); g.evaluate("t=>localStorage.setItem('tai_theme',t)",th); g.goto(U+'#/temario/IV-7'); g.reload(); g.wait_for_timeout(500)
            foto=lambda n:OUT and g.screenshot(path=f'{OUT}/{n}_{w}_{th}.png')
            cabe=lambda:g.evaluate('document.documentElement.scrollWidth')<=w
            if w==1280 and th=='light':
                r=g.evaluate("""()=>{const A=TAI_APP,o={sin:0,mal:0,n:0};for(const q of A.Q){if(!q.b||!q.t)continue;o.n++;const i=A.apartadoDe(q);if(i==null)o.sin++;}return o}""")
                ver('casi todas las preguntas tienen apartado',r['sin']<=10,r)
            bt=g.locator('#rBody [data-act=apartado]'); ver(f'{w} {th}: hay práctica por apartado',bt.count()>5 and cabe())
            i=bt.nth(1).get_attribute('data-i'); n=int(bt.nth(1).inner_text().split('(')[1].split(')')[0])
            bt.nth(1).scroll_into_view_if_needed(); foto('apartado'); bt.nth(1).click(); g.wait_for_timeout(200); g.click('[data-corr=now]'); g.wait_for_timeout(250)
            ver('el test trae las preguntas anunciadas',g.evaluate('TAI_APP.EX.qs.length')==n)
            ver('todas son del apartado',g.evaluate("i=>TAI_APP.EX.qs.every(q=>TAI_APP.apartadoDe(q)==i&&q.b=='IV'&&q.t==7)",i))
            c0=g.evaluate('TAI_APP.EX.qs[0].c'); g.locator('[data-opt]').nth((c0+1)%4).click(); g.wait_for_timeout(100)
            v=g.locator('#exQ [data-ex=tema]'); ver('tras fallar enlaza con el apartado',v.get_attribute('data-i')==i); v.click(); g.wait_for_timeout(350)
            y=g.evaluate("i=>{const s=document.querySelector('#sheet #sec-'+i).getBoundingClientRect();return s.top}",i); ver('el panel abre en el apartado',-5<=y<200 and cabe(),y)
            ver('el panel no ofrece otro test encima',g.locator('#sheet [data-act=apartado]').count()==0); foto('donde')
            g.click('#sheet [data-close]')
            for k in range(1,n): g.click('[data-ex=next]'); q=g.evaluate(f'TAI_APP.EX.qs[{k}].c'); g.locator('[data-opt]').nth(q).click()
            g.click('#exAct [data-ex=next]'); g.wait_for_timeout(250); ver('resultados',g.inner_text('#exam h1')=='Resultados del test' and g.locator('.fail-links li').count()==1)
            ver('un apartado no marca el tema como estudiado',not g.evaluate("(JSON.parse(localStorage.tai_temario_check||'{}'))['IV-7']"))
            g.locator('.exam-top [data-ex=close]').click(); g.wait_for_timeout(300)
            ver('vuelve al mismo apartado',g.evaluate('location.hash')==f'#/temario/IV-7/sec-{i}' and abs(g.evaluate("i=>document.querySelector('#sec-'+i).getBoundingClientRect().top",i))<150)
            ver('avisa del fallo pendiente',g.locator('#sec-'+i+' .sec-ko').count()==1 and (w<1100 or g.locator('.reader-toc .toc-ko').count()==1)); foto('vuelta')
            g.goto(U+'#/progreso'); g.wait_for_timeout(300); f=g.locator('.flojos li'); ver('Progreso: apartado que se resiste',f.count()==1 and cabe()); f.first.scroll_into_view_if_needed(); foto('progreso')
            f.locator('[data-act=apartado]').click(); g.wait_for_timeout(200); g.click('[data-corr=now]'); g.wait_for_timeout(200)
            ver('primero la fallada',g.evaluate("Object.keys(JSON.parse(localStorage.tai_fallos))[0]==TAI_APP.EX.qs[0].id"))
            ver('sin errores de JavaScript',not er,er); c.close()
    b.close()
print('RESULTADO',mal,'fallos'); sys.exit(bool(mal))
