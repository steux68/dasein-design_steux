(function(){ const sw=document.getElementById('dwsw'), wo=document.getElementById('dwon'), ti=document.getElementById('dwtitle'); if(!sw||!wo) return;
  const sc=wo.querySelector('.dwsc'), grid=document.getElementById('dwgrid'), tiles=[...grid.querySelectorAll('.dwg')], pop=document.getElementById('dwpop'), body=document.getElementById('dwbody');
  const CATS=JSON.parse(wo.dataset.cats); let only=null, cur=0;
  const set=on=>{ document.documentElement.classList.toggle('dwopen',on); sw.setAttribute('aria-pressed',String(on)); wo.hidden=!on; ti.hidden=!on; if(!on) pop.hidden=true; else { carpet(); sc.scrollTop=0; requestAnimationFrame(nxl); } };
  sw.addEventListener('click',()=>set(sw.getAttribute('aria-pressed')!=='true'));
  document.querySelectorAll('.hot.tab,.hot.pin,.hot[href="#intro"],a.impl').forEach(a=>a.addEventListener('click',()=>set(false)));   /* 30 Oct: the dasein-design logo and the § impressum link close wonder too */
  addEventListener('wheel',e=>{ if(wo.hidden||!pop.hidden&&false) return; if(!e.target.closest||!e.target.closest('#dwon')) return; e.stopImmediatePropagation(); e.preventDefault(); sc.scrollTop+=e.deltaY; },{passive:false,capture:true});
  /* the scroll arrow at the foot works on wonder too: a screen further down, at the end "top" */
  const nx=document.getElementById('nextp');
  const nxl=()=>{ if(!nx||wo.hidden) return; const end=sc.scrollTop+sc.clientHeight>=sc.scrollHeight-4; nx.classList.toggle('up',end); nx.classList.remove('hint'); nx.style.width='110px'; if(end) nx.removeAttribute('aria-label'); else nx.setAttribute('aria-label','next page'); nx.lastChild.textContent=end?'back to the top':'scroll'; };
  sc.addEventListener('scroll',nxl,{passive:true});
  if(nx) addEventListener('click',e=>{ if(wo.hidden||!e.target.closest||!e.target.closest('#nextp')) return; e.preventDefault(); e.stopImmediatePropagation();
    const end=sc.scrollTop+sc.clientHeight>=sc.scrollHeight-4; sc.scrollTo({top:end?0:sc.scrollTop+sc.clientHeight-95,behavior:'smooth'}); },true);
  addEventListener('keydown',e=>{ if(wo.hidden) return; if(e.key==='Escape'){ if(!pop.hidden) pop.hidden=true; else set(false); e.stopImmediatePropagation(); }
    else if(!pop.hidden&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){ step(e.key==='ArrowLeft'?-1:1); e.stopImmediatePropagation(); }
    else if(!pop.hidden&&e.key==='Tab'){ /* Tab bleibt im Pop-up (30.12.2026) */ const b=[...pop.querySelectorAll('button')], i=b.indexOf(document.activeElement); e.preventDefault(); b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus(); e.stopImmediatePropagation(); } else e.stopImmediatePropagation(); },true);
  function lay(items,W){ const out=[]; let y=0, row=[];
    const worst=(r,h)=>Math.max(...r.map(o=>{ const w=o.a/h; return Math.max(w/h,h/w); }));
    const flush=()=>{ const sa=row.reduce((a,o)=>a+o.a,0), h=sa/W; let x=0; row.forEach(o=>{ const w=o.a/h; out.push({...o,x,y,w,h}); x+=w; }); y+=h; row=[]; };
    items.forEach(o=>{ if(!row.length){ row.push(o); return; } const h0=row.reduce((a,q)=>a+q.a,0)/W, r1=row.concat(o), h1=r1.reduce((a,q)=>a+q.a,0)/W;
      if(worst(r1,h1)<=worst(row,h0)) row.push(o); else { flush(); row.push(o); } }); if(row.length) flush(); return {out,h:y}; }
  function sq(items,x,y,w,h,out){ items=items.slice(); const tot=items.reduce((a,b)=>a+b.a,0), f=w*h/tot; items.forEach(o=>o.s=o.a*f);
    const worst=(r,len)=>{ const s=r.reduce((a,b)=>a+b.s,0); return Math.max(...r.map(o=>Math.max(len*len*o.s/(s*s), s*s/(len*len*o.s)))); };
    while(items.length){ const len=Math.min(w,h); let row=[items.shift()];
      while(items.length&&worst(row.concat(items[0]),len)<=worst(row,len)) row.push(items.shift());
      const s=row.reduce((a,b)=>a+b.s,0);
      if(w>=h){ const cw=s/h; let yy=y; row.forEach(o=>{ const ch=o.s/cw; out.push({...o,x,y:yy,w:cw,h:ch}); yy+=ch; }); x+=cw; w-=cw; }
      else { const rh=s/w; let xx=x; row.forEach(o=>{ const rw=o.s/rh; out.push({...o,x:xx,y,w:rw,h:rh}); xx+=rw; }); y+=rh; h-=rh; } } }
  /* the carpet: a treemap of many sizes, newest first, in runs that form blocks, the blocks laid row by row; a few white rests */
  /* the carpet (02:30): ten half-columns - two in each column of the site, 10 px apart, 20 px between columns - and rows of 85 + 10, so two rows
     make one row of the projects page; photos take 1 x 1, 2 x 1 (a whole column), 1 x 2, 2 x 2 or now and then 4 x 4, packed in order */
  function carpet(){ const ph=tiles.filter(t=>only===null||t.dataset.cat===only);
    tiles.forEach(t=>t.hidden=true); grid.querySelectorAll('.dwempty,.again').forEach(e=>e.remove());
    const COLS=5, CW=200, CG=20, G=7, RATIO=.9, EMPTY='dwempty';
    /* (08:10) each column of the page split in THREE, rows to match: mostly small pieces - squares, upright and wide rectangles - with the odd bigger one;
       a piece never straddles the gap between two columns unless it fills whole columns */
    const K=3, NC=COLS*K, SW=(CW-2*G)/K, PITCH=SW*RATIO+G;
    const X=c=>Math.floor(c/K)*(CW+CG)+(c%K)*(SW+G), WD=(c,w)=>w%K===0?(w/K)*CW+(w/K-1)*CG:w*SW+(w-1)*G, HT=h=>h*PITCH-G;
    const ok=(c,w)=>c+w<=NC&&(Math.floor(c/K)===Math.floor((c+w-1)/K)||(w%K===0&&c%K===0));
    const SZ=[[1,1],[2,1],[1,1],[1,2],[1,1],[2,2],[1,1],[2,1],[1,1],[1,1],[1,2],[3,2],[1,1],[2,1],[1,1],[1,1],[2,2],[1,2],[1,1],[2,1],[1,1],[3,3],[1,1],[1,2],[2,1]];
    const occ=[], free=(c,r,w,h)=>{ for(let y=r;y<r+h;y++) for(let x=c;x<c+w;x++){ if(occ[y]&&occ[y][x]) return false; } return true; };
    const take=(c,r,w,h)=>{ for(let y=r;y<r+h;y++){ occ[y]=occ[y]||[]; for(let x=c;x<c+w;x++) occ[y][x]=1; } };
    let bottom=0;
    const place=(e,w,h)=>{ if(w>NC) w=NC; for(let r=0;;r++) for(let c=0;c<NC;c++){ if(!ok(c,w)||!free(c,r,w,h)) continue; take(c,r,w,h);
      e.style.cssText=''; Object.assign(e.style,{position:'absolute',left:X(c)+'px',top:(r*PITCH)+'px',width:WD(c,w)+'px',height:HT(h)+'px'}); grid.appendChild(e); bottom=Math.max(bottom,r+h); return; } };
    let n=0;
    ph.forEach((t,k)=>{ if(k%5===3){ const e=document.createElement('i'); e.className=EMPTY; place(e,1,1); }
      let [w,h]=SZ[n%SZ.length]; n++; t.hidden=false; place(t,w,h); });
    /* fill the screen: with all categories on, the photos come round again (repeats open the same post) until the carpet is well over a screen deep */
    if(only===null&&ph.length) for(let k=0; k<ph.length*(document.documentElement.classList.contains('hoch')?8:3) && bottom*PITCH<sc.clientHeight*1.6; k++){ const t=ph[(k*7+3)%ph.length], e=t.cloneNode(true); e.classList.add('again'); e.hidden=false;
      e.addEventListener('click',()=>show(t)); if(k%5===3){ const x=document.createElement('i'); x.className=EMPTY; place(x,1,1); } let [w,h]=SZ[n%SZ.length]; n++; place(e,w,h); }
    grid.style.height=(bottom*PITCH)+'px'; }
  /* the beetle wanders over wonder in curves, quick but not frantic, leaving a dotted trail that slowly fades; it stays put while the photos scroll */
  /* (02:58) only in the white band between the tabs and the category row, slowly, in spaghetti loops from left to right and back */
  (function(){ const bug=document.getElementById('dwbug'), cv=document.getElementById('dwtrail'), tc=cv.getContext('2d'); const W=1100, H=216;
    cv.width=W*2; cv.height=H*2; tc.setTransform(2,0,0,2,0,0);
    let g={x:60,y:108,a:90}, tgt={x:600,y:500}, last=0, walked=0, fade=0, run=0;
    let dir=1; const R=(a,b)=>a+Math.random()*(b-a), pick=()=>{ let x=g.x+dir*R(70,160); if(x>W-50){ x=W-50; dir=-1; } if(x<50){ x=50; dir=1; } tgt={x,y:R(55,H-55)}; };
    function step(t){ if(wo.hidden){ run=0; return; } const dt=Math.min(.05,(t-last)/1000||0); last=t;
      const dx=tgt.x-g.x, dy=tgt.y-g.y; if(Math.hypot(dx,dy)<40) pick();
      const want=Math.atan2(dy,dx)*180/Math.PI+90+Math.sin(t/420)*55; let da=((want-g.a+540)%360)-180;
      g.a+=Math.max(-140*dt,Math.min(140*dt,da)); const sp=70*dt, h=(g.a-90)*Math.PI/180;
      g.x=Math.max(30,Math.min(W-30,g.x+Math.cos(h)*sp)); g.y=Math.max(40,Math.min(H-40,g.y+Math.sin(h)*sp));
      walked+=sp; if(walked>4){ walked=0; tc.fillStyle='rgba(58,60,55,.6)'; tc.beginPath(); tc.arc(g.x,g.y,1,0,7); tc.fill(); }
      fade+=dt; if(fade>.12){ fade=0; tc.globalCompositeOperation='destination-out'; tc.fillStyle='rgba(0,0,0,.025)'; tc.fillRect(0,0,W,H); tc.globalCompositeOperation='source-over'; }
      bug.style.transform=`translate(${g.x}px,${g.y}px) rotate(${g.a}deg)`; run=requestAnimationFrame(step); }
    sw.addEventListener('click',()=>{ if(!wo.hidden&&!run){ tc.clearRect(0,0,W,H); pick(); last=performance.now(); run=requestAnimationFrame(step); } });
  })();
  /* the categories: a row of half-column labels */
  const fl=wo.querySelector('.dwfloat');
  const fb=CATS.map((c,k)=>{ const b=document.createElement('button'); b.type='button'; b.className='dwfb'; b.innerHTML='<b>'+c+'</b><small>['+String(k+1).padStart(2,'0')+']</small>';
    b.addEventListener('click',()=>{ only=only===String(k)?null:String(k); fb.forEach((x,j)=>x.el.classList.toggle('on',only===String(j))); carpet(); sc.scrollTop=0; });
    b.style.left=(Math.floor(k/2)*220+(k%2)*105)+'px'; fl.appendChild(b); return {el:b,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.02,vy:(Math.random()-.5)*.02}; });
  let fla=0, flt=0;
  function drift(t){ if(wo.hidden){ fla=0; return; } const dt=Math.min(.05,(t-flt)/1000||0); flt=t; const FW=fl.clientWidth, FH=fl.clientHeight;
    if(pop.hidden) fb.forEach(o=>{ o.vx+=(Math.random()-.5)*.004*dt*60; o.vy+=(Math.random()-.5)*.004*dt*60; const sp=Math.hypot(o.vx,o.vy), mx=.03;
      if(sp>mx){ o.vx*=mx/sp; o.vy*=mx/sp; } o.x+=o.vx*dt; o.y+=o.vy*dt;
      if(o.x<0||o.x>1){ o.vx*=-1; o.x=Math.max(0,Math.min(1,o.x)); } if(o.y<0||o.y>1){ o.vy*=-1; o.y=Math.max(0,Math.min(1,o.y)); }
      o.el.style.transform=`translate(${o.x*(FW-o.el.offsetWidth)}px,${o.y*(FH-o.el.offsetHeight)}px)`; });
    fla=requestAnimationFrame(drift); }
  /* the pop-up: a square card, the photo whole, date and one sentence; previous / next; a click beside it goes back */
  const vis=()=>tiles.filter(t=>!t.hidden);
  /* Datum auf Deutsch, wie in der Handy-App (30.12.2026): Thu 22 Oct → Do 22. Okt */
  const wann=s=>document.documentElement.lang==='en'?s:s.replace(/^(\w+) (\d+) Oct/,(m,t,n)=>({Mon:'Mo',Tue:'Di',Wed:'Mi',Thu:'Do',Fri:'Fr',Sat:'Sa',Sun:'So'}[t]||t)+' '+n+'. Okt');
  function show(t){ const v=vis(); cur=v.indexOf(t); const d=t.dataset;
    body.innerHTML='<img src="'+d.img+'" alt=""><p class="d">'+wann(d.when)+'</p><p class="l">'+d.line+'</p>'+'<p class="dwt">'+bildtext(d.img)+'</p>';
    document.getElementById('dwk').innerHTML='wonder <b>'+String(cur+1).padStart(2,'0')+'</b> / '+v.length; pop.hidden=false; }
  /* gedreht: der Teppich wird für die neue Höhe neu gelegt */
  let hoch=document.documentElement.classList.contains('hoch'); addEventListener('resize',()=>{ const h=document.documentElement.classList.contains('hoch'); if(h===hoch) return; hoch=h; if(!wo.hidden){ carpet(); nxl(); } });
  const step=k=>{ const v=vis(); show(v[(cur+k+v.length)%v.length]); };
  tiles.forEach(t=>t.addEventListener('click',()=>show(t)));
  /* with a category chosen, a click anywhere outside the photos and labels brings all photos back */
  wo.addEventListener('click',e=>{ if(only===null||!pop.hidden) return; if(e.target.closest('.dwg,.dwfb,.dwpop,a,button')) return;
    only=null; wo.querySelectorAll('.dwfb').forEach(x=>x.classList.remove('on')); carpet(); });
  document.getElementById('dwprev').onclick=()=>step(-1); document.getElementById('dwnext').onclick=()=>step(1);
  document.getElementById('dwx').onclick=()=>{ pop.hidden=true; }; pop.addEventListener('click',e=>{ if(e.target===pop) pop.hidden=true; });
  /* over the photo: the floating W / E arrow of the project pop-up; a click on the left half goes back, on the right half on (23 Oct) */
  const ar=document.createElement('div'); ar.className='pcar'; ar.setAttribute('aria-hidden','true'); ar.innerHTML="<svg class=\"ar cw\" width=\"28\" height=\"28\" viewBox=\"-12 -12 24 24\" aria-hidden=\"true\"><circle class=\"tr\" r=\"9.5\"/><circle class=\"tr tr2\" r=\"9.5\"/><path class=\"rg\" d=\"M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31\"/><path class=\"dt\" transform=\"rotate(180)\" d=\"M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z\"/><text x=\"-9.50\" y=\"0.00\">W</text></svg><svg class=\"ar ce\" width=\"28\" height=\"28\" viewBox=\"-12 -12 24 24\" aria-hidden=\"true\"><circle class=\"tr\" r=\"9.5\"/><circle class=\"tr tr2\" r=\"9.5\"/><path class=\"rg\" d=\"M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31\"/><path class=\"dt\" transform=\"rotate(0)\" d=\"M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z\"/><text x=\"9.50\" y=\"0.00\">E</text></svg>"; document.body.appendChild(ar);
  const half=(e,im)=>{ const r=im.getBoundingClientRect(); return e.clientX<r.left+r.width/2?'l':'r'; };
  body.addEventListener('mousemove',e=>{ const im=e.target.closest('img'); if(!im){ ar.className='pcar'; return; }
    ar.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; ar.className='pcar on '+half(e,im); });
  body.addEventListener('mouseleave',()=>ar.className='pcar');
  body.addEventListener('click',e=>{ const im=e.target.closest('img'); if(!im) return; step(half(e,im)==='l'?-1:1);
    requestAnimationFrame(()=>{ ar.className='pcar on '+half(e,body.querySelector('img')); }); });
  new MutationObserver(()=>{ if(pop.hidden) ar.className='pcar'; }).observe(pop,{attributes:true,attributeFilter:['hidden']});
  /* a swipe on a touch screen steps too (23 Oct) */
  let sx=null, sy=0;
  body.addEventListener('touchstart',e=>{ const t=e.touches[0]; sx=t.clientX; sy=t.clientY; },{passive:true});
  body.addEventListener('touchend',e=>{ if(sx===null) return; const t=e.changedTouches[0], dx=t.clientX-sx, dy=t.clientY-sy; sx=null;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){ e.preventDefault(); step(dx<0?1:-1); } });
})();