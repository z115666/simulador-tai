# Comprobación por cálculo de los ejemplos resueltos del temario (Bloques II y III)
import struct,math,heapq
r=[]
def ok(n,c): r.append((n,bool(c)))
ok('450 = 111000010 = 702 = 1C2',(bin(450)[2:],oct(450)[2:],'%X'%450)==('111000010','702','1C2'))
ok('C2 de -45 = D3','%X'%(-45&255)=='D3'); ok('-6,5 = C0D00000',struct.pack('>f',-6.5).hex()=='c0d00000')
ok('Gray 0..4',[x^(x>>1) for x in range(5)]==[0,1,3,2,6]); ok('Hamming m=4,8,64',[next(k for k in range(1,20) if 2**k>=m+k+1) for m in(4,8,64)]==[3,4,7])
ok('CD 1.411.200',44100*16*2==1411200); ok('Full HD',1920*1080*3==6220800 and round(6220800/2**20,2)==5.93)
ok('CPU 0,5 s',1e9*2/4e9==.5); ok('Amdahl 5,26',round(1/(.1+.9/10),2)==5.26); ok('Caché 64 conjuntos',32768//(64*8)==64); ok('AMAT 6',1+.05*100==6)
ok('Latencias',[round(30000/x,2) for x in(7200,10000,15000)]==[4.17,3,2]); ok('IOPS 79',round(1000/(8.5+30000/7200))==79)
ok('4K60 11,9',round(3840*2160*24*60/1e9,1)==11.9); w,h=round(210/25.4*200),round(297/25.4*200); ok('A4 200 ppp',(w,h)==(1654,2339) and round(w*h/8e6,2)==.48 and round(w*h*3/1e6,1)==11.6)
class N:
    def __init__(s,k): s.k=k;s.l=s.r=None
def ins(n,k):
    if n is None: return N(k)
    if k<n.k:n.l=ins(n.l,k)
    else:n.r=ins(n.r,k)
    return n
t=None
for k in(50,30,70,20,40,60,80): t=ins(t,k)
pre=lambda n:[] if not n else [n.k]+pre(n.l)+pre(n.r); ino=lambda n:[] if not n else ino(n.l)+[n.k]+ino(n.r); pos=lambda n:[] if not n else pos(n.l)+pos(n.r)+[n.k]
ok('Recorridos ABB',pre(t)==[50,30,20,40,70,60,80] and ino(t)==sorted(ino(t)) and pos(t)==[20,40,30,60,80,70,50])
def fifo(ref,m):
    q=[];f=0
    for x in ref:
        if x not in q:
            f+=1; q.append(x); q=q[-m:]
    return f
s=[1,2,3,4,1,2,5,1,2,3,4,5]; ok('Belady 9 y 10',(fifo(s,3),fifo(s,4))==(9,10))
def rr(b,q):
    rem=b[:];t=0;Q=list(range(len(b)));fin=[0]*len(b)
    while Q:
        i=Q.pop(0);d=min(q,rem[i]);t+=d;rem[i]-=d
        if rem[i]:Q.append(i)
        else:fin[i]=t
    return [fin[i]-b[i] for i in range(len(b))]
ok('Round Robin 4,5,4',rr([5,3,1],2)==[4,5,4]); ok('Página 00403 + A7C',(0x403A7C>>12,0x403A7C&0xfff)==(0x403,0xA7C))
ok('Bloqueo 13, 196, 770',(4096//300,4096-13*300,math.ceil(10000/13))==(13,196,770)); ok('Hash mod 7',{x%7 for x in(10,17,24)}=={3})
l=[5,1,4,2];ps=[]
for i in range(2):
    for j in range(3-i):
        if l[j]>l[j+1]: l[j],l[j+1]=l[j+1],l[j]
    ps.append(l[:])
ok('Burbuja',ps==[[1,4,2,5],[1,2,4,5]]); ok('99,9 % = 8 h 46 min',round(.001*365*24*60)==526)
f=lambda n:1 if n<3 else f(n-1)+f(n-2); ok('fib(6)=8',f(6)==8); ok('comprensión',[a*a for a in[3,2,1] if a>1]==[9,4]); ok('6^3=5',6^3==5); ok('Java*4',"Java"*4+"Linux"=="JavaJavaJavaJavaLinux")
ok('RAID con 6 discos',[(6)*4,5*4,4*4,3*4]==[24,20,16,12])
import ipaddress as ipa
red=lambda s:str(ipa.ip_interface(s).network)
ok('Redes /22',red('10.30.20.0/22')=='10.30.20.0/22' and red('10.30.22.0/22')=='10.30.20.0/22'); ok('IV.7 ejercicio 1',red('172.16.45.200/20')=='172.16.32.0/20')
from math import log2,log10
ok('Nyquist y Shannon',2*4000*log2(16)==32000 and round(3100*log2(1001))==30898); ok('Presupuesto óptico',round(20*.35+4*.5+2*.1,1)==9.2 and round(-9.2+20,1)==10.8); ok('23 dB = 200',round(10**2.3)==200)
ok('Métricas II.6',(970/1000,round(40/60,3),40/50,round(80/110,3),round(930/950,3))==(.97,.667,.8,.727,.979))
ok('Shannon 1 MHz y 20 dB',round(1e6*log2(101)/1e6,2)==6.66 and round(log2(21),2)==4.39 and 2*log2(16)==8); ok('Enlaces',20-95+6==-69 and (28-3-3)/.25==88)
ok('F1 66,7 %',round(2*.75*.6/1.35,3)==.667); ok('ROLLUP 16 y CUBE 20',(3*4+3+1,3*4+3+4+1)==(16,20)); ok('Multas RIA',(round(max(35e6,.07*1e9)),round(min(35e6,.07*1e7)))==(70000000,700000))
ok('RAID y copias IV.2',((5-2)*6,(8-2)*4,500+6*25,500+25*21,round(4e12*8/.8e9/3600))==(18,24,650,1025,11)); ok('Penalización RAID',(round(900/(.7+1.2)),round(900/(.7+.6)))==(474,692))
ok('Red IV.4',(2.25e9*8/60/1e6,round(2**32*8/1e9),divmod(165,8),2**10-2-30)==(300,34,(20,5),992)); ok('umask IV.1',(0o666&~0o027,0o777&~0o027,0o666&~0o033)==(0o640,0o750,0o644))
import struct
def ham(d):
    a,b,c,e=map(int,d); return [a^b^e,a^c^e,a,b^c^e,b,c,e]
def sind(w): return sum(p for p in(1,2,4) if sum(w[i-1] for i in range(1,8) if i&p)%2)
def crc(d,g):
    x=[*map(int,d)]+[0]*(len(g)-1)
    for i in range(len(d)):
        if x[i]:
            for j,k in enumerate(g): x[i+j]^=int(k)
    return ''.join(map(str,x[len(d):]))
ok('Hamming II.1',ham('1011')==[0,1,1,0,0,1,1] and sind([0,1,1,0,1,1,1])==5); ok('CRC II.1',crc('1101','1011')=='001'); ok('IEEE 41C80000 = 25',struct.unpack('>f',bytes.fromhex('41C80000'))[0]==25)
ok('II.1 varios',(100+50-256,2**36//2**30,5600e6*8/1e9,5+99,round(500/104,2),round(1.7/3,2),round(1+.05*(5+.2*80),2),.1+.2==.3)==(-106,64,44.8,104,4.81,.57,2.05,False)); ok('RTT IV.8',[n*40 for n in(4,3,2,1)]==[160,120,80,40])
ok('II.2 ejercicios',(round(4.5+3+64000/200e6*1000,2),1024*16*63*512,round(math.hypot(2560,1440)/27),round(2480*3508*500/1e9,2),12e9*8/480e6,round(600/1825,2),4e6*5400/8e9,200*8*50,round(3840*2160*30*120/1e9,1))==(7.82,528482304,109,4.35,200,.33,2.7,80000,29.9))
ok('II.3 ejercicios',(4*math.ceil(1000/3),249*80,[x%11 for x in(22,33,14,25,36,3)])==(1336,19920,[0,0,3,3,3,3]))
def srtf(J):
    r={k:b for k,(a,b) in J.items()};t=0;f={}
    while any(r.values()):
        k=min((k for k in J if J[k][0]<=t and r[k]),key=lambda k:(r[k],J[k][0]));r[k]-=1;t+=1
        if not r[k]: f[k]=t
    return {k:f[k]-sum(J[k]) for k in J}
ok('II.4 ejercicios',(srtf({'A':(0,8),'B':(1,4),'C':(2,2),'D':(3,5)}),round(.98*101+.02*201,2),5*2+1,(12+1024)*4)==({'A':11,'B':2,'C':0,'D':4},103,11,4144))
from itertools import combinations
def cierre(x,F):
    x=set(x); n=0
    while n!=len(x):
        n=len(x)
        for i,d in F:
            if set(i)<=x: x|=set(d)
    return x
def claves(R,F):
    k=[]
    for n in range(1,len(R)+1):
        for c in combinations(R,n):
            if cierre(c,F)==set(R) and not any(set(z)<=set(c) for z in k): k.append(''.join(c))
    return k
ok('Claves III.1',claves('ABCDE',[('AB','C'),('C','D'),('D','E')])==['AB'] and claves('AMP',[('P','M'),('AM','P')])==['AM','AP'])
ok('Quórum II.5',[x+y>5 for x,y in((3,3),(2,3),(2,4),(1,5))]==[True,False,True,True]); ok('Tablas III.1',4+1+2+1==8 and (3*2,3+2)==(6,5))
ok('Trazas III.2',(-7//2,sum(k for k in range(8) if k%2),2**5-1,2**4-1,200-256,sum(map(int,'2026')))==(-4,16,31,15,-56,10))
sal=[3000,2000,2000,None,1500]; v=[x for x in sal if x]; t='Corporate Floor'
ok('SQL III.3',(sum(v)/len(v),sum(v)/5,len(set(v)),[1+sum(y>x for y in v) for x in sorted(v,reverse=True)],t.find('or',t.find('or',2)+1)+1)==(2125,1700,3,[1,2,2,4],14))
import base64
ok('III.6 y III.7',(round(8760*.001,2),round(8760*.01,1),round(525600*.0001,1),200+20+10,base64.urlsafe_b64encode(b'{"alg":"HS256","typ":"JWT"}').decode())==(8.76,87.6,52.6,230,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'))
def _L(h):
    v=[int(h[i:i+2],16)/255 for i in(0,2,4)]; v=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v]; return .2126*v[0]+.7152*v[1]+.0722*v[2]
ok('Contraste III.8',[round(1.05/(_L(h)+.05),2) for h in('000000','767676','777777','ff0000')]==[21.0,4.54,4.48,4.0] and 78+9-1==86)
ok('Proyecto III.9',(max(3+5+4+2,3+2+4+2,3+2+6+2),(4+28+16)/6,(16-4)/6,9-7+2,120/24)==(14,8,2,4,5))
def _dh(v,n):
    q=sorted(((x/k,p) for p,x in v.items() for k in range(1,n+1)),reverse=True)[:n]; return {p:sum(a==p for _,a in q) for p in v}
import math,datetime as _d
ok("Bloque I",(_dh({'A':90000,'B':60000,'C':28000,'D':16000},5),350//2+1,350*3//5,math.ceil(700/3),max(20,.04*1000),min(35e6,.07*10e6),1500000+500000,_d.date(2026,10,6)+_d.timedelta(54),_d.date(2026,11,29)+_d.timedelta(25))==({'A':3,'B':2,'C':0,'D':0},176,210,234,40,.07*10e6,2000000,_d.date(2026,11,29),_d.date(2026,12,24)))
def _hab(f,n):
    while n: f+=_d.timedelta(1); n-=f.weekday()<5
    return f
ok("Bloque I, 26-12",(_hab(_d.date(2027,1,11),10),_d.date(2027,1,15).weekday(),_d.date(2027,2,15).weekday(),_d.date(2027,2,28).weekday(),_hab(_d.date(2027,2,28),1),350//10,math.ceil(11/2),math.ceil(13/2))==(_d.date(2027,1,25),4,0,6,_d.date(2027,3,1),35,6,7))
for n,c in r: 
    if not c: print('MAL',n)
print(len(r),'cálculos;',sum(c for _,c in r),'correctos')
