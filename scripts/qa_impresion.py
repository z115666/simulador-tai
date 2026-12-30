"""Genera el PDF de cada tema como lo haría el navegador y comprueba que se puede estudiar en papel:
nada fuera del margen, todo el contenido del tema presente, títulos con su número y su texto, y sin hojas casi vacías.
Uso (con un servidor en 127.0.0.1:8765 y pdftotext instalado): python3 scripts/qa_impresion.py [--margen] [--letra "Open Sans"] [temas]
La letra cambia según el equipo (Segoe UI en Windows): conviene pasarlo con más de una."""
import html,json,re,subprocess,sys,tempfile,unicodedata,os
from playwright.sync_api import sync_playwright
a=sys.argv[1:]; margen='--margen' in a; letra=a[a.index('--letra')+1] if '--letra' in a else ''
TODOS=[f'{b}-{i}' for b,n in (('I',9),('II',6),('III',9),('IV',10)) for i in range(1,n+1)]
ts=[x for x in a if x in TODOS] or TODOS
n=lambda s: re.sub(r'[\s\u200b‐\-]+','',unicodedata.normalize('NFKC',html.unescape(s)).replace('\xad','').replace('**','').replace('`','')).lower()
z=lambda s: re.sub(r'\W+','',s).lower()
FUERA="""()=>{const A=document.querySelector('#printArea'),W=A.getBoundingClientRect(),r=[];for(const e of A.querySelectorAll('table,pre,td,th,li,p,h1,h2,h3')){const c=e.getBoundingClientRect();if(c.right>W.right+2||e.scrollWidth>e.clientWidth+3)r.push(e.tagName+': '+e.textContent.slice(0,50))}return r.slice(0,4)}"""
mal=pags=0; dest=os.environ.get('PDF_DIR') or tempfile.mkdtemp()
with sync_playwright() as p:
    b=p.chromium.launch()
    for t in ts:
        g=b.new_page(viewport={'width':1280,'height':800}); av=[]; g.on('pageerror',lambda e:av.append('error '+str(e)))
        g.add_init_script('window.print=()=>{}'); g.goto(f'http://127.0.0.1:8765/#/temario/{t}'); g.wait_for_timeout(1000)
        g.evaluate("s=>{const b=document.createElement('button');b.dataset.print=s;document.querySelector('main').appendChild(b);b.click()}",t); g.wait_for_timeout(300)
        if margen: g.evaluate("document.querySelector('#printArea').classList.add('con-margen')")
        if letra: g.add_style_tag(content=f'@media print{{#printArea .pt{{font-family:"{letra}"!important}}}}')
        f=f'{dest}/{t}.pdf'; g.pdf(path=f,prefer_css_page_size=True)
        g.emulate_media(media='print'); g.set_viewport_size({'width':680,'height':1000}); av+=['fuera del margen '+x for x in g.evaluate(FUERA)]; g.close()
        x=subprocess.run(['pdftotext','-layout',f,'-'],capture_output=True,text=True).stdout.split('\f')[:-1]
        N=n(subprocess.run(['pdftotext',f,'-'],capture_output=True,text=True).stdout); pags+=len(x)
        S=json.load(open(f'temario/fuentes/{t}.json',encoding='utf-8'))['secciones']
        for s in S:
            q=s.get('p') or []; q=[q] if isinstance(q,str) else q
            for y in [s['h']]+q+(s.get('lista') or [])+[str(c) for r in (s.get('tabla') or {}).get('rows',[]) for c in r]:
                w=y.split(); tr=[' '.join(w[i:i+4]) for i in range(0,max(1,len(w)-3),4)]
                if sum(bool(n(k)) and n(k) not in N for k in tr)>max(2,len(tr)*.25): av.append('falta '+y[:60])
        H=[z(re.sub(r'^\d+\.\s*','',s['h'])) for s in S]
        for i,h in enumerate(x,1):
            L=[l for l in h.split('\n') if l.strip() and 'Oposición TAI C1' not in l]
            if not L: av.append(f'pág. {i} vacía'); continue
            u=re.sub(r'^\d+','',z(re.sub(r'★.*','',L[-1])))
            if u in H: av.append(f'pág. {i}: título solo al pie: '+L[-1].strip()[:50])
            if re.fullmatch(r'\d{1,2}|[▲✔✓]',L[0].strip()): av.append(f'pág. {i}: número suelto arriba')
            if len(h.split())<70: av.append(f'pág. {i} casi vacía')
        mal+=len(av); print(t,len(x),'págs.',*av[:5],sep=' · ' if av else ' ')
    b.close()
print(f'IMPRESIÓN {"OK" if not mal else "CON AVISOS: "+str(mal)} · {pags} páginas'); sys.exit(1 if mal else 0)
