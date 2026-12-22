"""Contrasta datos técnicos del temario (Bloques II, III y IV) con el texto de fuentes primarias.

Cada dato es (tema, dato, fuente, expresión regular). Fuentes: rfc:N, man:página, man5:, man7:, md:ruta, ws:orden.
Los documentos no se guardan en el repositorio: se descargan aparte en TAI_FUENTES
(paquetes doc-rfc y páginas de manual de Ubuntu; repositorios de documentación de GitHub).
Una coincidencia prueba ese dato concreto, no el tema entero. El registro está en verificacion/tecnica.json.
Uso: TAI_FUENTES=/ruta python3 scripts/verificar_tecnico.py
"""
import re,gzip,glob,os,sys,json,subprocess,functools
S=os.environ.get('TAI_FUENTES','/tmp/src').rstrip('/')+'/'
def norm(t):
    t=re.sub(r'\n+[^\n]*\[Page [^\]]*\]\n\f?\n*(RFC [^\n]*\n)?',' ',t)
    t=t.replace('\u2019',"'").replace('\u00a0',' ').replace('`','').replace('**','').replace('\\-','-')
    return re.sub(r'\s+',' ',t)
@functools.lru_cache(None)
def rfc(n):
    f=glob.glob(S+f'rfc/usr/share/doc/RFC/*/rfc{n}.txt*'); assert f,f'sin RFC {n}'
    b=open(f[0],'rb').read(); b=gzip.decompress(b) if f[0].endswith('gz') else b
    return norm(b.decode('utf-8','replace'))
@functools.lru_cache(None)
def man(p,sec=''):
    f=(glob.glob(S+f'man/usr/share/man/man{sec}/{p}.*') if sec else [])  or glob.glob(S+f'man/usr/share/man/man*/{p}.*') or glob.glob(S+f'man/usr/share/postgresql/*/man/man*/{p}.*'); assert f,f'sin man {p}'
    f=sorted(f)[0]
    r=subprocess.run(f'zcat -f "{f}" | mandoc -T ascii -O width=200 2>/dev/null | sed "s/.\\x08//g"',shell=True,capture_output=True,text=True).stdout
    return norm(re.sub(r'\x1b\[[0-9;]*m','',r).replace('‐\n','').replace('‐','-').replace('−','-'))
@functools.lru_cache(None)
def md(p):
    return norm(open(S+p,encoding='utf-8',errors='replace').read())
def ws(p): return md('ws/WindowsServerDocs/administration/windows-commands/'+p+'.md')
def src(s):
    k,_,v=s.partition(':')
    return {'rfc':rfc,'man':man,'md':md,'ws':ws,'man5':lambda x:man(x,'5'),'man7':lambda x:man(x,'7')}[k](v)
def run(D,verbose=True):
    ok=[];ko=[]
    for tema,dato,s,rx in D:
        try:
            t=src(s); m=re.search(rx,t,re.I)
        except Exception as e: m=None; t=''; ko.append((tema,dato,s,'ERR '+str(e)[:90])); continue
        if m: ok.append({'t':tema,'d':dato,'s':s,'p':t[max(0,m.start()-40):m.end()+40].strip()[:260]})
        else: ko.append((tema,dato,s,rx))
    if verbose:
        for k in ko: print('NO',k)
    print(len(ok),'ok',len(ko),'por revisar'); return ok,ko

if __name__=='__main__':
    AQUI=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ok,ko=run(json.load(open(os.path.join(AQUI,'verificacion','datos_tecnicos.json'),encoding='utf-8')))
    sys.exit(1 if ko else 0)
