/* Käfer als Linienzeichnung (Steuart, 02.01.2027), eine Datei für Handy & Website. Bild: img/kaefer-linien*.svg, gezeichnet von tools/kaefer_linien.py.
   Jeder Strich fliegt für sich als Stock herein (nicht in den Blöcken des Fotos), alle fügen sich zum Käfer; zuletzt setzen sich die Punkte auf die Gelenke.
   Im Flug zeichnet ein canvas, in Ruhe liegt das scharfe SVG auf dem Foto. */
(function(){
  const handy=document.getElementById('beetle'), K=handy||document.getElementById('bug'); if(!K) return;
  const bild=handy?'../img/kaefer-linien.svg':'img/kaefer-linien-quer.svg', VW=handy?579:1600, VH=handy?1276:1367;
  const L=document.createElement('div'), C=document.createElement('canvas'), c=C.getContext('2d');
  L.id='klin'; C.id='kstock'; [L,C].forEach(e=>e.setAttribute('aria-hidden','true')); if(handy) L.className='beetle'; else L.style.cssText=K.style.cssText;
  K.after(L,C);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!c) return;
  const E=(a,b)=>a+Math.random()*(b-a), raus=t=>1-Math.pow(1-t,3.2), weich=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, grenz=t=>t<0?0:t>1?1:t;
  let S=null, P=null, lauf=0, offen=null;
  const warten=fetch(bild).then(r=>r.text()).then(t=>{
    const d=new DOMParser().parseFromString(t,'image/svg+xml'), m=(d.querySelector('[transform]')?.getAttribute('transform').match(/-?[\d.]+/g)||[1,0,0,1,0,0]).map(Number);
    const um=(x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]; S=[]; P=[];
    d.querySelectorAll('path').forEach(p=>{ const w=+p.getAttribute('stroke-width');
      p.getAttribute('d').split('M').slice(1).forEach(q=>{ const z=q.endsWith('Z'), k=q.replace('Z','').split('L').map(s=>um(...s.split(' ').map(Number))); if(z) k.push(k[0]);
        for(let i=1;i<k.length;i++){ const [a,b]=k[i-1],[e,f]=k[i], l=Math.hypot(e-a,f-b); if(l>.5) S.push({x:(a+e)/2,y:(b+f)/2,l,r:Math.atan2(f-b,e-a),w}); } }); });
    d.querySelectorAll('circle').forEach(p=>{ const [x,y]=um(+p.getAttribute('cx'),+p.getAttribute('cy')); P.push({x,y,r:+p.getAttribute('r')}); });
  }).catch(()=>{ S=null; });
  /* Zeichenfläche: Handy = ganze Titelkarte, Website = Feld des Käfers, oben bis ans Menü; hochkant (0400_hochkant.css) das ganze Plakat, h = was oben & unten dazukommt */
  let M; const mass=()=>{ const F=handy?document.getElementById('start'):K.parentElement, o=L.offsetParent.getBoundingClientRect(), s=o.width/L.offsetParent.offsetWidth||1;
    const a=L.getBoundingClientRect(), h=document.documentElement.classList.contains('hoch')?(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ph'))-1024)/2*s:0, r=handy?F.getBoundingClientRect():{left:a.left,top:a.top-28*s-h,width:a.width,height:a.height+52*s+2*h}, d=Math.min(2,devicePixelRatio||1)*s, W=r.width/s, H=r.height/s;
    C.style.left=(r.left-o.left)/s+'px'; C.style.top=(r.top-o.top)/s+'px'; C.style.width=W+'px'; C.style.height=H+'px'; C.width=Math.round(W*d); C.height=Math.round(H*d);
    M={W,H,d,x:(a.left-r.left)/s,y:(a.top-r.top)/s,k:a.width/s/VW}; };
  const strich=(x,y,l,r,w)=>{ const u=Math.cos(r)*l/2, v=Math.sin(r)*l/2; c.lineWidth=w; c.beginPath(); c.moveTo(x-u,y-v); c.lineTo(x+u,y+v); c.stroke(); };
  const spiel=(T,vor,bei)=>warten.then(()=>{ if(!S) return; const ich=++lauf; mass(); vor(); L.classList.add('flug'); C.style.display='block'; const t0=performance.now();
    (function b(){ if(ich!==lauf) return; const t=window.KAEFER_T??performance.now()-t0;   /* KAEFER_T: fester Zeitpunkt für Prüfbilder */
      c.setTransform(M.d,0,0,M.d,0,0); c.clearRect(0,0,M.W,M.H); c.strokeStyle=c.fillStyle='#fff'; c.lineCap='round';
      if(t>=T){ C.style.display='none'; L.classList.remove('flug'); offen=null; return; }
      bei(t); requestAnimationFrame(b); })(); });
  const punkte=f=>P.forEach(p=>{ const r=p.r*M.k*f(p); if(r>.05){ c.beginPath(); c.arc(M.x+p.x*M.k,M.y+p.y*M.k,r,0,7); c.fill(); } });
  /* Flug: lange dicke Stöcke zuerst, feine Streben zuletzt */
  const flug=()=>{ offen='flug'; spiel(5000,()=>{ const D=Math.hypot(M.W,M.H);
      S.forEach(s=>{ const a=E(0,Math.PI*2), n=E(.55,1.05)*D; s.a=Math.cos(a)*n; s.b=Math.sin(a)*n; s.q=E(-2.6,2.6); s.L=Math.max(s.l*M.k*2.2,E(.05,.26)*Math.min(M.W,M.H)); s.g=E(1.6,3.4);
        s.t=(s.w>2?E(150,1700):s.w>1.3?E(500,2200):E(1100,2650)); s.d=E(1500,2050); });
      P.forEach(p=>{ p.t=E(3500,4450); }); },
    t=>{ S.forEach(s=>{ const z=(t-s.t)/s.d; if(z<=0) return; const e=raus(grenz(z)), u=1-e;
        strich(M.x+s.x*M.k+s.a*u,M.y+s.y*M.k+s.b*u,s.l*M.k+(s.L-s.l*M.k)*Math.min(1,u*1.5),s.r+s.q*u,s.w*M.k*(1+s.g*u)); });
      punkte(p=>{ const z=grenz((t-p.t)/320); return z<1?z*(1+1.6*(1-z)):1; }); }); };
  /* ein Tipp (Handy): die Stöcke fallen auseinander & finden wieder zusammen */
  const auf=()=>{ if(offen) return; offen='auf'; const mx=VW/2, my=VH*.45;
    spiel(2300,()=>S.forEach(s=>{ const x=s.x-mx, y=s.y-my, n=Math.hypot(x,y)||1, g=E(.04,.3)*VW*M.k; s.a=x/n*g+E(-14,14); s.b=y/n*g+E(-14,14); s.q=E(-1.3,1.3); }),
    t=>{ const u=t<1500?raus(grenz(t/520)):1-weich(grenz((t-1500)/760)); S.forEach(s=>strich(M.x+s.x*M.k+s.a*u,M.y+s.y*M.k+s.b*u,s.l*M.k*(1+u*.7),s.r+s.q*u,s.w*M.k)); punkte(()=>1-u); }); };
  K.addEventListener('kaefer',e=>e.detail==='auf'?auf():flug());
  if(K.classList.contains('fly')||K.parentElement.classList.contains('bugplay')) flug();
})();
