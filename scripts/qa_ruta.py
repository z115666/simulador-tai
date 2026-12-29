"""Comprueba en un navegador real la ruta de estudio: orden por puntos y supuesto elegido, tandas de 20, tema a medias,
tarjetas nuevas solo de temas abiertos, simulacro solo con oficiales, índice en el móvil, «Seguir por» y preguntas en papel.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_ruta.py [carpeta_salida]"""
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
            foto=lambda n:OUT and g.screenshot(path=f'{OUT}/{n}_{w}_{th}.png')
            cabe=lambda:g.evaluate('document.documentElement.scrollWidth')<=w
            ir=lambda h:(g.goto(U+h),g.wait_for_timeout(350))
            ir('#/plan'); g.wait_for_timeout(700); g.evaluate("t=>localStorage.setItem('tai_theme',t)",th); g.reload(); g.wait_for_timeout(400); print('--',w,th)
            orden=lambda:g.evaluate("[...document.querySelectorAll('.cal-list [data-act=plan]')].map(a=>a.dataset.k)")
            ver('Sistemas es el supuesto por defecto',g.input_value('#plSup')=='IV')
            g.select_option('#plSup',''); g.reload(); g.wait_for_timeout(500); ver('se respeta «aún no lo sé» si se elige',g.input_value('#plSup')=='')
            g.select_option('#plSup','IV'); s4=orden(); g.select_option('#plSup','III'); s3=orden(); foto('plan')
            ver('el orden sigue al supuesto',s4[0]=='IV-1' and s3[0]=='III-7' and s4!=s3 and cabe(),(s4,s3))
            ver('intercala Bloque I',any(k.startswith('I-') for k in s4[:3]),s4)
            ir('#/tests'); ver('el simulacro propone el supuesto elegido',g.locator('[name=simSup][value=III]').is_checked())
            ir('#/tarjetas')
            ver('sin temas abiertos no hay tarjetas nuevas','· 0 nuevas' in g.inner_text('main'),g.inner_text('main')[:400])
            ir('#/temario/III-7'); g.wait_for_timeout(300)
            m=g.locator('.toc-m'); ver('índice plegable solo en pantalla estrecha',m.is_visible()==(w<1100))
            if w<1100:
                m.locator('summary').click(); ver('el índice lleva la frecuencia ★',m.locator('.toc-imp').count()>5 and cabe()); foto('indice'); m.locator('summary').click()
            g.evaluate("document.querySelector('#sec-6').scrollIntoView()"); g.wait_for_timeout(700)
            ir('#/inicio'); ir('#/temario/III-7'); t=g.locator('.seguir a'); ver('ofrece seguir por donde ibas',t.count()==1 and t.get_attribute('data-goto')=='sec-6' and cabe(),t.count() and t.get_attribute('data-goto')); foto('seguir')
            t.click(); g.wait_for_timeout(1900); ver('lleva al apartado',abs(g.evaluate("document.querySelector('#sec-6').getBoundingClientRect().top"))<160)
            ir('#/tarjetas/hoy'); ver('la primera tarjeta es del tema en curso','III.7' in g.inner_text('.face-label'),g.inner_text('main')[:120])
            ir('#/temario/III-7'); g.locator('#practTit ~ .row [data-act=tema]').click(); g.wait_for_timeout(250); g.click('[data-corr=now]'); g.wait_for_timeout(250)
            n=g.evaluate('TAI_APP.EX.qs.length'); ver('tanda de 20',n==20,n)
            ver('la primera tanda es de oficiales',g.evaluate("TAI_APP.EX.qs.every(q=>q.origen==='oficial')"))
            for k in range(20):
                q=g.evaluate(f'TAI_APP.EX.qs[{k}].c'); g.locator('[data-opt]').nth(q if k%2 else (q+1)%4).click()
                (g.click('[data-ex=next]') if k<19 else g.click('#exAct [data-ex=next]'))
            g.wait_for_timeout(300); x=g.inner_text('#exam'); ver('resultado: 50 % y otra tanda','50 %' in x and 'Otra tanda de 20' in x); foto('resultado')
            g.locator('.exam-top [data-ex=close]').click(); ir('#/inicio'); x=g.inner_text('.next-step')
            ver('Inicio: terminar el tema a medias antes de abrir otro','Termina el tema III.7' in x and cabe(),x); foto('inicio')
            h=g.locator('.next-step a.btn.secondary').get_attribute('href'); ver('y enlaza con el apartado más fallado',h.startswith('#/temario/III-7/sec-'),h)
            ir('#/temario/III-7'); g.evaluate("window.print=()=>{}"); g.locator('[data-printmenu]').first.click(); g.wait_for_timeout(200); g.locator('[data-print="exam:III-7"]').click(); g.wait_for_timeout(200)
            x=g.evaluate("(()=>{const a=document.querySelector('#printArea');return {marcas:a.querySelectorAll('.pq-opts .ok').length,tic:/✓/.test(a.querySelector('.pq-list').textContent),q:a.querySelectorAll('.pq-q').length,s:a.querySelectorAll('.pq-sols .pq-sol').length,c:a.querySelectorAll('.pq-clave span').length}})()")
            ver('en papel, sin pistas y con soluciones aparte',x['marcas']==0 and not x['tic'] and x['q']==x['s']==x['c']>50,x)
            if OUT and w==1280 and th=='light': g.pdf(path=f'{OUT}/preguntas.pdf',format='A4',prefer_css_page_size=True,print_background=True)
            g.reload(); ir('#/tests'); g.click('[data-act=sim]'); g.wait_for_timeout(250); g.click('[data-corr=end]'); g.wait_for_timeout(300)
            r=g.evaluate("(()=>{const q=TAI_APP.EX.qs;return [q.length,q.filter(x=>x.origen!=='oficial'&&!/^OF-/.test(x.id)).length,q.filter(x=>x.parte===1).length]})()")
            ver('simulacro: todo oficial, 80 + supuesto',r[1]==0 and r[2]==80 and r[0]>=100,r)
            g.evaluate("localStorage.removeItem('tai_session')"); g.goto('about:blank'); ir('#/tests'); g.wait_for_timeout(300)
            d=g.locator('#dlg[open] #dlgCancel'); d.click() if d.count() else None
            g.evaluate("document.querySelector('#exam [data-ex=close]')&&0"); q=c.new_page(); q.on('pageerror',lambda e:er.append(str(e))); q.goto(U+'#/tests'); q.wait_for_timeout(400)
            d=q.locator('#dlg[open] #dlgCancel'); d.click() if d.count() else None; q.wait_for_timeout(200)
            q.click('[data-act=elige]'); q.wait_for_timeout(250); q.click('[data-corr=now]'); q.wait_for_timeout(250)
            r=q.evaluate("['IV','III'].map(b=>TAI_APP.EX.qs.filter(x=>x.rama===b&&x.origen==='oficial'||x.rama===b&&/^OF-/.test(x.id)).length)"); ver('prueba para elegir: 10 y 10 oficiales',r==[10,10],r)
            for k in range(20):
                z=q.evaluate(f'(q=>[q.c,q.rama])(TAI_APP.EX.qs[{k}])'); q.locator('[data-opt]').nth(z[0] if z[1]=='IV' else (z[0]+1)%4).click()
                (q.click('[data-ex=next]') if k<19 else q.click('#exAct [data-ex=next]'))
            q.wait_for_timeout(300); x=q.inner_text('#exam'); ver('resultado de la prueba','Hoy vas mejor en Sistemas' in x and '10,00' in x and q.evaluate('document.documentElement.scrollWidth')<=w,x[:500])
            OUT and q.screenshot(path=f'{OUT}/elige_{w}_{th}.png'); q.click('[data-act=elegir][data-b=IV]'); ver('elegir ordena el plan',q.evaluate("JSON.parse(localStorage.tai_cfg).sup")=='IV')
            if w==1280 and th=='light':
                q.goto(U+'#/temario/IV-1'); q.reload(); q.wait_for_timeout(500); q.evaluate("window.print=()=>{}")
                from pypdf import PdfReader; import io
                peor=[]
                for t in q.evaluate("Object.keys(window.TEMARIO||{}).length?Object.keys(window.TEMARIO):TAI_APP.TEMAS.map(t=>t.key)"):
                    q.goto(U+'#/temario/'+t); q.wait_for_timeout(120); q.locator('[data-printmenu]').first.click(); q.locator(f'[data-print="ficha:{t}"]').click(); q.wait_for_timeout(90)
                    b0=q.pdf(format='A4',prefer_css_page_size=True,print_background=True); np=len(PdfReader(io.BytesIO(b0)).pages)
                    OUT and open(f'{OUT}/ficha_{t}.pdf','wb').write(b0)
                    if np!=1: peor.append((t,np))
                ver('la ficha ocupa una cara en los 34 temas',not peor,peor)
                q.locator('[data-printmenu]').first.click(); q.check('#pMargen'); q.locator('.stack [data-print]').first.click(); q.wait_for_timeout(100)
                ver('margen para anotar',q.evaluate("document.querySelector('#printArea').classList.contains('con-margen')")); OUT and q.pdf(path=f'{OUT}/margen.pdf',format='A4',prefer_css_page_size=True,print_background=True)
            ver('sin errores de JavaScript',not er,er); c.close()
    b.close()
print('RUTA','OK' if not mal else f'{mal} fallos'); sys.exit(bool(mal))
