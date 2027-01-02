#!/usr/bin/env python3
"""Zeichnet den Käfer als Linienzeichnung nach (Steuart, 02.01.2027).
Quelle ist das echte Foto img/m-bug-up.webp: Umriss, Platten, Kratzer & Gelenke kommen aus dem Bild, nichts ist gespiegelt.
Ergebnis: img/kaefer-linien.svg (aufrecht, Handy) & img/kaefer-linien-quer.svg (liegend, Website). Linien weiß, die Seite legt sie mit "difference" auf.
Braucht opencv-python-headless, numpy, Pillow."""
import cv2, numpy as np, random, os
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
random.seed(7)
im=np.array(Image.open(R+'/img/m-bug-up.webp').convert('RGBA')); H,W=im.shape[:2]
a=im[...,3]; rgb=im[...,:3].astype(float); weiss=(rgb*(a[...,None]/255)+255*(1-a[...,None]/255)).astype(np.uint8)
mask=((a>60)&(weiss.min(2)<238)).astype(np.uint8)
mask=cv2.morphologyEx(mask,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
for u,v in (((396,156),(395,192)),((185,1112),(184,1142))): cv2.line(mask,u,v,1,6)   # zwei blasse Stellen im Foto: Fühler & Bein laufen durch
n,lab,st,_=cv2.connectedComponentsWithStats(mask)
for i in range(1,n):
    if st[i,4]<60: mask[lab==i]=0
grau=cv2.cvtColor(weiss,cv2.COLOR_RGB2GRAY)
tief=cv2.distanceTransform(mask,cv2.DIST_L2,5)
L={}                       # Strichstärke -> Pfade
def lin(w,p,zu=False): L.setdefault(w,[]).append('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in p)+('Z' if zu else ''))
knoten=[]
gy,gx=np.gradient(cv2.GaussianBlur(tief,(0,0),2))
def rein(c):               # Umriss ein Stück nach innen: liegt dann weiß auf dem dunklen Körper statt auf der Kante
    o=[]
    for x,y in c[:,0]:
        v=np.array([gx[y,x],gy[y,x]]); n=np.hypot(*v) or 1; d=tief[max(0,y-9):y+10,max(0,x-9):x+10].max()
        o.append(np.array([x,y])+v/n*min(4.2,d*.42))
    return np.array(o,np.float32)[:,None]
# 1 Umriss: kantig nachgezogen, Strich wechselt je Stück zwischen fein & kräftig
cs,hi=cv2.findContours(mask,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
for c,h in zip(cs,hi[0]):
    if cv2.contourArea(c)<(90 if h[3]<0 else 160): continue
    c=rein(c); p=cv2.approxPolyDP(c,2.4,True)[:,0].astype(float); k=len(p); i=0
    while i<k:
        m=random.randint(3,9); st_=[p[j%k] for j in range(i,min(i+m,k)+1)]
        x,y=np.mean(st_,0).astype(int); d=tief[max(0,y-14):y+14,max(0,x-14):x+14].max()
        lin(random.choice([3.4,4.4,5.4]) if d>17 else random.choice([2.2,3.0]),st_); i+=m
    for q in cv2.approxPolyDP(c,7,True)[:,0]: knoten.append((int(q[0]),int(q[1]),1))
# 2 Platten & Glanz: Höhenlinien der Helligkeit
g=cv2.bilateralFilter(cv2.medianBlur(grau,7),9,40,9); innen=cv2.erode(mask,np.ones((9,9),np.uint8))
for s,w,mn in ((62,1.6,420),(112,2.8,200),(170,1.5,130)):
    b=((g>s)&(innen>0)).astype(np.uint8); b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    for c in cv2.findContours(b,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c)<mn: continue
        p=cv2.approxPolyDP(c,3,True)[:,0]; lin(w,p,True)
        if cv2.contourArea(c)>300:
            for q in cv2.approxPolyDP(c,8,True)[:,0]: knoten.append((int(q[0]),int(q[1]),0))
# 2b Nähte: Kanten von Platten, Beinansätzen & Hinterleib, am Foto abgelesen (links & rechts verschieden)
NAHT=[[(203,350),(240,352),(300,365),(352,364),(398,345)],[(205,365),(228,385),(262,408),(290,400)],[(292,420),(340,418),(376,428)],
[(255,448),(285,440),(318,435),(350,446),(385,462)],[(258,460),(285,470),(300,481),(330,474),(358,476),(392,478),(432,481)],[(345,512),(372,517),(400,513)],[(204,500),(240,488),(275,470)],
[(245,550),(270,543),(305,540),(340,545),(366,560)],[(222,578),(245,572),(290,578),(305,584),(340,580),(366,582)],[(212,603),(240,608),(275,618),(305,627),(345,618),(380,600),(398,592)],
[(218,608),(205,650),(202,712)],[(390,606),(396,650),(396,722)],[(183,615),(175,680),(172,722)],[(412,600),(420,650),(424,725)],[(306,628),(303,660),(300,690),(312,718)],
[(170,722),(210,718),(255,717),(300,722),(350,728),(395,732),(430,738)],[(160,752),(205,765),(250,768),(300,768),(355,760),(400,765),(428,770)],
[(190,792),(250,785),(290,779),(335,783),(368,792),(396,790)],[(185,822),(230,812),(275,808),(330,812),(372,818),(396,812)],[(188,842),(240,834),(285,834),(340,842),(376,850)],
[(192,880),(245,872),(300,868),(345,878),(386,882)],[(205,920),(255,912),(305,906),(350,912),(372,918)],[(190,770),(186,830),(200,900),(214,935)],[(395,770),(396,830),(384,890),(362,930)]]
for z in NAHT:
    for u,v in zip(z,z[1:]): lin(random.choice([1.5,2.2,3.0,4.0]),[u,v])
    knoten+=[(x,y,1) for x,y in z]
for z in ([(300,800),(383,925)],[(305,803),(376,922)],[(300,790),(350,955)]): lin(1.0,z)
# 3 Kratzer & Nähte: gerade Striche aus dem Foto
seg=cv2.createLineSegmentDetector().detect(cv2.GaussianBlur(grau,(3,3),0))[0].reshape(-1,4)
for x1,y1,x2,y2 in seg:
    l=np.hypot(x2-x1,y2-y1); mx,my=int((x1+x2)/2),int((y1+y2)/2)
    if l>24 and innen[min(my,H-1),min(mx,W-1)]: lin(1.0,[(x1,y1),(x2,y2)])
# 4 Netz: feine Streben zwischen den Knoten, nur im Körper
K=[]
for x,y,r in sorted(knoten,key=lambda q:-q[2]):
    if all((x-u)**2+(y-v)**2>17**2 for u,v,_ in K): K.append((x,y,r))
sub=cv2.Subdiv2D((-5,-5,W+10,H+10))
for x,y,_ in K: sub.insert((float(x),float(y)))
weit=cv2.dilate(mask,np.ones((3,3),np.uint8))
for x1,y1,x2,y2 in sub.getEdgeList():
    if min(x1,y1,x2,y2)<0 or max(x1,x2)>=W or max(y1,y2)>=H: continue
    t=np.linspace(0,1,24); q=weit[(y1+(y2-y1)*t).astype(int),(x1+(x2-x1)*t).astype(int)]
    if q.mean()>.95: lin(random.choice([.8,.8,1.3]),[(x1,y1),(x2,y2)])
punkte=''.join(f'<circle cx="{x}" cy="{y}" r="{random.choice([2.6,3.4,3.4,5.2]) if r else random.choice([2,2.6,4])}"/>' for x,y,r in K)
innen_svg='<g fill="none" stroke="#fff" stroke-linejoin="round" stroke-linecap="round">'+''.join(f'<path stroke-width="{w}" d="{"".join(p)}"/>' for w,p in sorted(L.items()))+'</g><g fill="#fff">'+punkte+'</g>'
open(R+'/img/kaefer-linien.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">{innen_svg}</svg>\n')
# liegend: dieselbe Zeichnung, 90° gedreht & auf das liegende Foto gelegt (Lage aus beiden Umrissen gemessen)
b=np.array(Image.open(R+'/img/intro-bug-cut.webp'))[...,3]>110; HH,WW=b.shape; A=np.rot90(a>110,-1)
def box(m): y,x=np.where(m); return [np.percentile(x,.1),np.percentile(y,.1),np.percentile(x,99.9),np.percentile(y,99.9)]
p,q=box(A),box(b); sx=(q[2]-q[0])/(p[2]-p[0]); sy=(q[3]-q[1])/(p[3]-p[1]); tx,ty=q[0]-p[0]*sx,q[1]-p[1]*sy
print('quer: Maßstab',round(sx,3),round(sy,3),'| Knoten',len(K),'| KB',round(len(innen_svg)/1024))
open(R+'/img/kaefer-linien-quer.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WW} {HH}"><g transform="matrix(0 {sy:.4f} {-sx:.4f} 0 {tx+H*sx:.1f} {ty:.1f})">{innen_svg}</g></svg>\n')
