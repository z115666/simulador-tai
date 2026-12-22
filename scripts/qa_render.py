"""Comprueba que los temas se ven sin errores ni desbordes a 1280 y 360 px y que se generan al imprimir.
Uso (con un servidor en 127.0.0.1:8765): python3 scripts/qa_render.py IV-2 IV-3"""
import sys
from playwright.sync_api import sync_playwright
mal=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for k in sys.argv[1:]:
        for w in (1280,360):
            g=b.new_page(viewport={'width':w,'height':800}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
            g.add_init_script('window.print=()=>{}')
            g.goto(f'http://127.0.0.1:8765/#/temario/{k}'); g.wait_for_timeout(1200)
            sw=g.evaluate('document.documentElement.scrollWidth'); h=g.locator('main h2').count()
            g.evaluate("s=>{const b=document.createElement('button');b.dataset.print=s;document.querySelector('main').appendChild(b);b.click()}",k); g.wait_for_timeout(300)
            pr=g.evaluate("document.querySelector('#printArea').innerHTML.length"); ok=not er and sw<=w and h>5 and pr>5000; mal+=not ok
            print('OK ' if ok else 'MAL',k,w,'h2',h,'ancho',sw,'impresión',pr,er); g.close()
    b.close()
sys.exit(1 if mal else 0)
