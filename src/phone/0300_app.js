
(function(){
  /* pop-ups: opened without blocking the page, so the side strip stays usable; a tap on the logo or a tab closes them and goes there */
  function openDlg(d){ d.show(); document.documentElement.classList.add('dlg'); }
  function closeDlgs(){ document.querySelectorAll('dialog[open]').forEach(d=>d.close()); document.documentElement.classList.remove('dlg'); }
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{ if(!document.querySelector('dialog[open]')) document.documentElement.classList.remove('dlg'); }));
  document.querySelectorAll('.tab,.logo').forEach(a=>a.addEventListener('click',closeDlgs));
  addEventListener('keydown',e=>{ if(e.key==='Escape') closeDlgs(); });
  /* an open CV closes by itself when it has been scrolled out of view */
  const cvio=new IntersectionObserver(es=>es.forEach(e=>{ const d=e.target; if(e.isIntersecting||!d.open) return;
    /* keep what is on screen where it is: measure a page that is in view before and after closing (some browsers do this by themselves) */
    const tp=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0, anchor=document.elementFromPoint(innerWidth*.6,tp+6), y0=anchor&&anchor.getBoundingClientRect().top;
    d.open=false; if(anchor){ const dy=anchor.getBoundingClientRect().top-y0; if(Math.abs(dy)>1) scrollBy({top:dy,behavior:'instant'}); } }));
  document.querySelectorAll('.cvp, .fold').forEach(d=>cvio.observe(d));
  document.querySelectorAll('.cvp, .fold').forEach(d=>d.addEventListener('toggle',()=>{
    document.querySelectorAll('.cvb[aria-controls="'+d.id+'"]').forEach(b=>b.setAttribute('aria-expanded',String(d.open))); }));
  document.querySelectorAll('.cvb[aria-controls]').forEach(b=>b.addEventListener('click',e=>{ if(!realTap(e)) return; const d=document.getElementById(b.getAttribute('aria-controls')), op=!d.open;
    document.querySelectorAll(d.classList.contains('fold')?'.fold[open]:not(#'+d.id+')':'.cvp[open]').forEach(x=>{ if(x!==d) x.open=false; });
    d.open=op; if(op&&!d.classList.contains('fold')) requestAnimationFrame(()=>d.scrollIntoView({behavior:'smooth',block:'start'}));
    else if(b.closest('.cvp')) document.getElementById('us').scrollIntoView({behavior:'smooth'}); }));
  /* long grids: cut after the first six, with "more links" / "more bits & bats" */
  const cuts=[...document.querySelectorAll('.cut')];
  const cutH=g=>{ const top=g.getBoundingClientRect().top, n=+g.dataset.show||6, ex=+g.dataset.extra||0; let b=0; [...g.children].slice(0,n).forEach(c=>{ b=Math.max(b,c.getBoundingClientRect().bottom); }); return b-top+ex; };
  const setCut=(g,open)=>{ g.classList.toggle('shut',!open); g.style.maxHeight=open?g.scrollHeight+'px':cutH(g)+'px';
    const b=document.querySelector('.more[data-g="'+g.id+'"]'); if(b) b.setAttribute('aria-expanded',String(open)); };
  cuts.forEach(g=>setCut(g,false));
  addEventListener('resize',()=>cuts.forEach(g=>setCut(g,!g.classList.contains('shut'))));
  let lastScroll=0, tap=null; addEventListener('scroll',()=>{ lastScroll=performance.now(); },{passive:true});
  addEventListener('pointerdown',e=>{ tap={x:e.clientX,y:e.clientY,t:performance.now(),moving:performance.now()-lastScroll<300}; },{passive:true,capture:true});
  const realTap=e=>{ if(!tap) return e.detail===0; return !tap.moving && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<12 && performance.now()-tap.t<800; };
  const reCut=()=>cuts.forEach(g=>{ if(g.classList.contains('shut')) setCut(g,false); });
  if(document.fonts) document.fonts.ready.then(reCut); addEventListener('load',reCut);
  document.querySelectorAll('.more').forEach(b=>b.addEventListener('click',e=>{ if(!realTap(e)) return; const g=document.getElementById(b.dataset.g), op=g.classList.contains('shut');
    setCut(g,op); if(!op) g.scrollIntoView({behavior:'smooth',block:'start'}); }));

  /* logo switch */
  /* work ○ wonder (trial): the switch opens the notebook over the page - six category bars, then the grid; a tap on a tile opens it */
  (function(){ const sw=document.getElementById('wsw'), wd=document.getElementById('wonder'); if(!sw||!wd) return;
    const wp=document.getElementById('wpop'), wb=document.getElementById('wpbody'), tiles=[...wd.querySelectorAll('.wg')]; let cur=0;
    const set=on=>{ document.querySelectorAll('dialog[open]').forEach(d=>d.close());   /* 23 Oct: the switch closes any open pop-up and goes straight to work or wonder */
      sw.setAttribute('aria-pressed',String(on)); wd.hidden=!on; if(!on) wp.hidden=true; document.documentElement.classList.toggle('dlg',on); if(on) wd.scrollTop=0; };
    sw.addEventListener('click',()=>set(sw.getAttribute('aria-pressed')!=='true'));
    const vis=()=>[...grid.querySelectorAll('.wg:not(.again)')];
    function pop(t){ const v=vis(); cur=v.indexOf(t); const d=t.dataset; let h='';
      const note=t.classList.contains('wnote');
      if(d.img) h='<div class="wph"><img class="wpi" src="'+d.img+'" alt="">'+document.getElementById('wparr').innerHTML+'</div><p class="wpd">'+d.when+'</p><p class="wpl">'+d.line+'</p>';
      else h='<div class="wsq'+(note?' n':'')+'">'+(note?'<i class="wpq">“</i>':'<small>'+d.src+'</small>')+'<p class="wpl'+(note?' q':'')+'">'+d.line+'</p>'
        +(d.url?'<a href="'+d.url+'" target="_blank" rel="noopener">read the article ↗</a>':'')+'</div><p class="wpd">'+d.when+'</p>';
      wb.innerHTML=h; wb.scrollTop=0; document.getElementById('wpk').innerHTML='wonder <b>'+String(cur+1).padStart(2,'0')+'</b> / '+v.length; wp.hidden=false; }
    tiles.forEach(t=>t.addEventListener('click',()=>pop(t)));
    /* with a category chosen, a tap anywhere outside the photos and labels brings all photos back */
    wd.addEventListener('click',e=>{ if(only===null||!wp.hidden) return; if(e.target.closest('.wg,.wfb,.wpop,a,button')) return;
      only=null; wd.querySelectorAll('.wfb').forEach(x=>x.classList.remove('on')); carpet(); });
    /* the carpet (23 Oct, 01:00): an ordered strip treemap - newest first, row by row, thin black lines; each photo in its own format inside its rectangle,
       the newer a little bigger; the six categories are rectangles of the same carpet with their word in it (sizes differ, not much). A word filters, again = all */
    const grid=document.getElementById('wgrid'), CATS=['banality', 'details', 'philosophy', 'light', 'traces', 'the city', 'material', 'creatures', 'signs', 'night'].map(c=>c.replace('&amp;','&')); let only=null;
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
    /* (23 Oct, 03:10) like the desktop: the photos on the page's own grid - its two columns (8 px apart) each split in two half-columns 5 px apart,
       rows of 0.9 x a half-column; pieces 1 x 1, a whole column (2 x 1), 1 x 2, 2 x 2 or now and then the full width (4 x 4); white rests; packed in order */
    function carpet(){ const W=grid.clientWidth; if(!W) return;
      const ph=tiles.filter(t=>!t.classList.contains('t')&&(only===null||t.dataset.cat===only));
      tiles.forEach(t=>t.hidden=true); grid.innerHTML='';
      const COLS=2, CG=8, CW=(W-CG)/2, G=4, RATIO=.95, EMPTY='wempty';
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
    /* (16 Dec) bridges: a few photos break the centre line - 3 x 3 pieces over two squares on one side and one on the other, about half the screen wide;
       the first pass only (not in the repeats), at photos 3, 10, 17 and 24, alternately leaning left (start at square 2) and right (start at square 3) */
    const BR={2:1,9:2,16:1,23:2};
    const bridge=(e,c)=>{ const w=3,h=3; for(let r=0;;r++){ if(!free(c,r,w,h)) continue; take(c,r,w,h);
      e.style.cssText=''; Object.assign(e.style,{position:'absolute',left:X(c)+'px',top:(r*PITCH)+'px',width:(X(c+w-1)+SW-X(c))+'px',height:HT(h)+'px'}); grid.appendChild(e); bottom=Math.max(bottom,r+h); return; } };
    ph.forEach((t,k)=>{ if(k%5===3){ const e=document.createElement('i'); e.className=EMPTY; place(e,1,1); }
      if(BR[k]){ t.hidden=false; bridge(t,BR[k]); return; }
      let [w,h]=SZ[n%SZ.length]; n++; t.hidden=false; place(t,w,h); });
    /* fill the screen: with all categories on, the photos come round again (repeats open the same post) until the carpet is well over a screen deep */
    if(only===null&&ph.length) for(let k=0; k<ph.length*3 && bottom*PITCH<innerHeight*2.2; k++){ const t=ph[(k*7+3)%ph.length], e=t.cloneNode(true); e.classList.add('again'); e.hidden=false;
      e.addEventListener('click',()=>pop(t)); if(k%5===3){ const x=document.createElement('i'); x.className=EMPTY; place(x,1,1); } let [w,h]=SZ[n%SZ.length]; n++; place(e,w,h); }
    grid.style.height=(bottom*PITCH)+'px'; }
    /* the ten categories: a fixed grid of five by two under the header, small coloured labels; the chosen one shows "×" (tap again = all) */
    const fl=document.createElement('div'); fl.className='wcats'; wd.insertBefore(fl,grid);
    const fb=CATS.map((c,k)=>{ const b=document.createElement('button'); b.type='button'; b.className='wfb'; b.innerHTML='<b>'+c+'</b>';
      b.addEventListener('click',()=>{ only=only===String(k)?null:String(k); fb.forEach((x,j)=>x.el.classList.toggle('on',only===String(j))); carpet(); wd.scrollTo({top:0}); });
      fl.appendChild(b); return {el:b}; });
    /* the beetle walks slowly in spaghetti loops across a white band above the categories, leaving a fading dotted trail */
    const band=document.createElement('div'); band.className='wband'; band.innerHTML='<canvas></canvas><img src="../img/m-bug-up.webp" alt="" width="579" height="1276">'; wd.insertBefore(band,fl);
    (function(){ const cv=band.querySelector('canvas'), tc=cv.getContext('2d'), bug=band.querySelector('img'); let W=0, H=0, g={x:30,y:40,a:90}, tgt={x:100,y:40}, dir=1, last=0, walked=0, fade=0, run=0;
      const R=(a,b)=>a+Math.random()*(b-a), pick=()=>{ let x=g.x+dir*R(40,90); if(x>W-25){ x=W-25; dir=-1; } if(x<25){ x=25; dir=1; } tgt={x,y:R(22,H-22)}; };
      const size=()=>{ W=band.clientWidth; H=band.clientHeight; cv.width=W*2; cv.height=H*2; tc.setTransform(2,0,0,2,0,0); };
      function step(t){ if(wd.hidden){ run=0; return; } const dt=Math.min(.05,(t-last)/1000||0); last=t; const dx=tgt.x-g.x, dy=tgt.y-g.y; if(Math.hypot(dx,dy)<20) pick();
        const want=Math.atan2(dy,dx)*180/Math.PI+90+Math.sin(t/420)*55; let da=((want-g.a+540)%360)-180; g.a+=Math.max(-140*dt,Math.min(140*dt,da));
        const sp=34*dt, h=(g.a-90)*Math.PI/180; g.x=Math.max(14,Math.min(W-14,g.x+Math.cos(h)*sp)); g.y=Math.max(14,Math.min(H-14,g.y+Math.sin(h)*sp));
        walked+=sp; if(walked>3){ walked=0; tc.fillStyle='rgba(58,60,55,.6)'; tc.beginPath(); tc.arc(g.x,g.y,.8,0,7); tc.fill(); }
        fade+=dt; if(fade>.12){ fade=0; tc.globalCompositeOperation='destination-out'; tc.fillStyle='rgba(0,0,0,.025)'; tc.fillRect(0,0,W,H); tc.globalCompositeOperation='source-over'; }
        bug.style.transform=`translate(${g.x}px,${g.y}px) rotate(${g.a}deg)`; run=requestAnimationFrame(step); }
      sw.addEventListener('click',()=>{ if(!wd.hidden&&!run){ size(); tc.clearRect(0,0,W,H); pick(); last=performance.now(); run=requestAnimationFrame(step); } }); })();
    sw.addEventListener('click',()=>requestAnimationFrame(carpet)); 
    const step=k=>{ const v=vis(); pop(v[(cur+k+v.length)%v.length]); };
    document.getElementById('wprev').onclick=()=>step(-1); document.getElementById('wnext').onclick=()=>step(1);
    document.getElementById('wback').onclick=()=>{ wp.hidden=true; };
    /* arrows on the photo and a swipe, as in the project pop-up (23 Oct) */
    wb.addEventListener('click',e=>{ const a=e.target.closest('.wph button'); if(a) step(+a.dataset.k); });
    let sx=null, sy=0;
    wb.addEventListener('touchstart',e=>{ const t=e.touches[0]; sx=t.clientX; sy=t.clientY; },{passive:true});
    wb.addEventListener('touchend',e=>{ if(sx===null) return; const t=e.changedTouches[0], dx=t.clientX-sx, dy=t.clientY-sy; sx=null;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3) step(dx<0?1:-1); },{passive:true});
    wp.addEventListener('click',e=>{ if(e.target===wp) wp.hidden=true; });   /* a tap on the veil beside the card goes back */
    document.querySelector('header .logo').addEventListener('click',()=>set(false));
    document.querySelectorAll('.tab,.pbar').forEach(t=>t.addEventListener('click',()=>set(false)));
    addEventListener('keydown',e=>{ if(e.key==='Escape'){ if(!wp.hidden) wp.hidden=true; else set(false); } });
    addEventListener('resize',()=>{ if(!wd.hidden) carpet(); }); })();
  const B=document.body;
  /* the arrow bar tucks 1px under the header (never a hairline gap where the page shows through); re-measured when fonts arrive or the header changes */
  const fitHead=()=>document.documentElement.style.setProperty('--head',Math.max(0,document.querySelector('header').getBoundingClientRect().height-1)+'px');
  if(document.fonts) document.fonts.ready.then(fitHead); if(window.ResizeObserver) new ResizeObserver(()=>fitHead()).observe(document.querySelector('header'));
  /* dotted leader lines: from the inner side of each circle across, then up or down onto the beetle, with a small arrowhead */
  const stage=document.querySelector('.stage'), leads=document.getElementById('leads'), btl=document.getElementById('beetle');
  function drawLeads(){
    const S=stage.getBoundingClientRect(), Bt=btl.getBoundingClientRect(); let h='', g='';
    stage.querySelectorAll('.pin').forEach(p=>{
      const c=p.querySelector('b').getBoundingClientRect(), left=p.classList.contains('l');
      const sx=(left?c.right:c.left)-S.left, sy=c.top+c.height/2-S.top;
      const tx=Bt.left+Bt.width*p.dataset.fx-S.left, ty=Bt.top+Bt.height*p.dataset.fy-S.top, d=ty>sy?1:-1, r=4.5;
      if(p.hasAttribute('data-up')){const ux=c.left+c.width/2-S.left, uy=c.top-S.top, sg=tx>ux?1:-1; h+=`<path d="M${ux} ${uy}V${ty}H${tx-sg*r}"/>`;}   /* 16.12.: § -Linie startet oben am Kreis, geht hoch und dann zur Seite, nicht über das Käferbein */
      else h+=`<path d="M${sx} ${sy}H${tx}V${ty-d*r}"/>`; g+=`<circle cx="${tx}" cy="${ty}" r="${r}"/>`;
    });
    leads.innerHTML=h; document.getElementById('leadots').innerHTML=g;
  }
  const relayout=()=>{ fitHead(); requestAnimationFrame(drawLeads); };
  addEventListener('resize',relayout);
  if(window.ResizeObserver) new ResizeObserver(()=>requestAnimationFrame(drawLeads)).observe(stage);   /* 11 Nov: redraw the lines whenever the stage changes size (fonts loading, browser bars on phones) */
  relayout();
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* current page: tab in yellow-lime, as on the desktop */
  const tabs=[...document.querySelectorAll('.tab')];
  const secs=[...document.querySelectorAll('.pg')];
  function mark(){ const y=innerHeight*.45; let id='start'; secs.forEach(s=>{ if(s.getBoundingClientRect().top<=y) id=s.id; });
    tabs.forEach(t=>t.classList.toggle('cur',t.dataset.pg===id)); rotTabs(id); }
  /* the tabs take turns: the current page's tab moves to the top and the rest follow in order (03, 04, 05, 01, 02);
     back on the start page they return to 01 … 05. They slide to their new places */
  let rotFor='start';
  function rotTabs(id){
    if(id===rotFor) return; rotFor=id;
    const n=tabs.length, c=Math.max(0,tabs.findIndex(t=>t.dataset.pg===id));
    const before=tabs.map(t=>t.getBoundingClientRect());
    tabs.forEach((t,k)=>{ t.style.order=id==='start'?k:(k-c+n)%n; });
    if(reduce) return;
    tabs.forEach((t,k)=>{ const a=t.getBoundingClientRect(), dx=before[k].left-a.left, dy=before[k].top-a.top;
      if(dx||dy) t.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.3,.7,.3,1)'}); });
  }
  addEventListener('scroll',mark,{passive:true}); addEventListener('resize',mark); mark();
  /* the upright beetle arrives as square-cut pieces, lands apart, pauses, locks */
  const bug=document.getElementById('beetle'), ps=[...bug.querySelectorAll('.bp')], R=(a,b)=>a+Math.random()*(b-a);
  let anims=[], run=0, flying=false;
  function play(){
    if(reduce||!bug.animate) return; anims.forEach(a=>a.cancel()); const me=++run; flying=true; bug.classList.add('fly');
    const W=bug.offsetWidth, T=3600, LOCK=3150, SNAP=260;
    anims=ps.map(p=>{
      const ang=R(0,Math.PI*2), dist=R(1.6,2.6)*W, r=R(-160,160), d=R(0,750), fly=R(1500,1850);
      const dx=+p.dataset.dx, dy=+p.dataset.dy, n=Math.hypot(dx,dy)||1, g=R(.025,.08)*W, k=Math.max(.55,Math.min(1,n*1.4));
      const ax=dx/n*g*k, ay=dy/n*g*k;
      return p.animate([
        {offset:0,transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px) rotate(${r}deg) scale(1.25)`,opacity:0,easing:'step-end'},
        {offset:d/T,transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px) rotate(${r}deg) scale(1.25)`,opacity:0,easing:'cubic-bezier(.2,.7,.3,1)'},
        {offset:(d+fly*.15)/T,opacity:1},
        {offset:(d+fly)/T,transform:`translate(${ax}px,${ay}px)`,opacity:1},
        {offset:LOCK/T,transform:`translate(${ax}px,${ay}px)`,opacity:1,easing:'cubic-bezier(.6,0,.4,1.4)'},
        {offset:(LOCK+SNAP)/T,transform:'none',opacity:1},{offset:1,transform:'none',opacity:1}],{duration:T,fill:'both'});
    });
    Promise.all(anims.map(a=>a.finished)).then(()=>{ if(me===run){ flying=false; bug.classList.remove('fly'); } }).catch(()=>{});
  }
  play();
  /* one tap: the beetle opens to the moment before the pieces lock - uneven white gaps - holds, then snaps shut */
  function openUp(){
    if(flying||!bug.animate) return; anims.forEach(a=>a.cancel()); const me=++run; bug.classList.add('fly'); const W=bug.offsetWidth;
    anims=ps.map(p=>{ const dx=+p.dataset.dx, dy=+p.dataset.dy, n=Math.hypot(dx,dy)||1, g=R(.025,.075)*W, k=Math.max(.55,Math.min(1,n*1.4)), t=`translate(${dx/n*g*k}px,${dy/n*g*k}px)`;
      return p.animate([{transform:'none',offset:0,easing:'cubic-bezier(.2,.7,.3,1)'},{transform:t,offset:.2},{transform:t,offset:.78,easing:'cubic-bezier(.6,0,.4,1.4)'},{transform:'none',offset:1}],{duration:1900,fill:'both'}); });
    Promise.all(anims.map(a=>a.finished)).then(()=>{ if(me===run) bug.classList.remove('fly'); }).catch(()=>{});
  }
  /* three taps: a red heart pops out of the beetle, zooms right in until it fills the screen, bursts into little hearts, and the page is back */
  const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.3s-7.6-4.7-10.1-9.4C.3 8.6 1.9 4.6 5.6 4.2c2.4-.3 4 1.1 6.4 3.5 2.4-2.4 4-3.8 6.4-3.5 3.7.4 5.3 4.4 3.7 7.7C19.6 16.6 12 21.3 12 21.3z"/></svg>';
  let hearting=false;
  function heart(){
    if(hearting||!document.body.animate) return; hearting=true;
    const b=bug.getBoundingClientRect(), cx=b.left+b.width/2, cy=b.top+b.height*.42;
    const fx=document.createElement('div'); fx.className='heartfx'; fx.innerHTML=HEART; document.body.appendChild(fx);
    const h=fx.firstChild, big=Math.hypot(innerWidth,innerHeight)/60*2.8, at=`translate(${cx}px,${cy}px)`;
    const zoom=h.animate([
      {transform:at+' scale(0)',opacity:1},
      {transform:at+' scale(1.3)',opacity:1,offset:.16,easing:'ease-out'},
      {transform:at+' scale(1)',opacity:1,offset:.24},
      {transform:at+' scale(1.12)',opacity:1,offset:.32},
      {transform:at+' scale(1)',opacity:1,offset:.4,easing:'cubic-bezier(.5,0,.9,.6)'},
      {transform:`translate(${innerWidth/2}px,${innerHeight*.6}px) scale(${big})`,opacity:1,offset:1}],{duration:reduce?600:1500,fill:'forwards'});
    fx.animate([{background:'rgba(227,6,19,0)',offset:0},{background:'rgba(227,6,19,0)',offset:.8},{background:'rgba(227,6,19,1)',offset:1}],{duration:reduce?600:1500,fill:'forwards'});   /* fully red at the peak */
    zoom.finished.then(()=>{
      fx.animate([{background:'rgba(227,6,19,1)'},{background:'rgba(227,6,19,0)'}],{duration:reduce?300:420,easing:'ease-in',fill:'forwards'});
      h.animate([{opacity:1},{opacity:0}],{duration:reduce?300:420,easing:'ease-in',fill:'forwards'});   /* the big heart breaks up */
      /* the burst: little hearts fly out from the middle of the screen and fade */
      const n=reduce?0:40, mx=innerWidth/2, my=innerHeight/2, bits=[];
      for(let i=0;i<n;i++){ const d=document.createElement('div'); d.innerHTML=HEART; const sv=d.firstChild; sv.classList.add('sm'); fx.appendChild(sv);
        const a=R(0,Math.PI*2), r=R(.35,.8)*Math.max(innerWidth,innerHeight), sc=R(.6,1.6), rot=R(-90,90);
        bits.push(sv.animate([{transform:`translate(${mx}px,${my}px) scale(${sc*2}) rotate(0deg)`,opacity:1},
          {transform:`translate(${mx+Math.cos(a)*r}px,${my+Math.sin(a)*r}px) scale(${sc}) rotate(${rot}deg)`,opacity:0}],{duration:R(700,1200),easing:'cubic-bezier(.1,.8,.3,1)',fill:'forwards'}).finished); }
      return Promise.all(bits);
    }).catch(()=>{}).then(()=>{ fx.remove(); hearting=false; });
  }
  let taps=[];
  bug.addEventListener('click',()=>{ const t=performance.now(); taps=taps.filter(x=>t-x<900); taps.push(t);
    if(taps.length>=3){ taps=[]; heart(); } else if(taps.length===1) openUp(); });
  let away=false; new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) away=true; else if(away){ away=false; play(); } }),{threshold:.6}).observe(document.getElementById('start'));
  /* project pop-up */
  const P=[{"t": "dd - NEW LOGO & IDENTITY", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2024", "client": "dasein-design (own work)", "type": "corporate identity, logo", "status": "completed", "name": "dd - NEW LOGO & IDENTITY"}, "imgs": ["../img/projects-imgDdLogoWithTextFinal13.webp", "../img/p-fly-drawing.webp", "../img/p-spiky-drawing.webp", "../img/p-tower-drawing-frame.webp", "../img/p-tower-drawing-up.webp", "../img/p-sketchbooks-colour.webp", "../img/p-overlay-drawing-render.webp", "../img/p-map-decon-cluster.webp"]}, {"t": "SKI SLOPES IN SUMMER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Hinterstoder, Upper Austria", "date": "2019", "client": "regional tourism board", "type": "landscape study", "status": "study", "name": "SKI SLOPES IN SUMMER"}, "imgs": ["../img/projects-imgDdLogoWithTextFinal14.webp", "../img/p-motorway-gantry.webp", "../img/p-render-twin-towers.webp", "../img/p-section-sky-pen.webp", "../img/p-render-x-towers.webp", "../img/p-section-warehouse-blue.webp"]}, {"t": "AIDA - THE BEST COFFEE CHAIN", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 7, Neubau", "date": "2021", "client": "caf\u00e9 chain", "type": "interior refurbishment", "status": "completed", "name": "AIDA - THE BEST COFFEE CHAIN"}, "imgs": ["../img/projects-imgImage6.webp", "../img/p-coffee-stain.webp", "../img/p-coffee-stain-paper.webp", "../img/p-milk-glass.webp", "../img/p-crates-black.webp", "../img/p-render-spiky-harbour.webp", "../img/p-section-masters.webp"]}, {"t": "MUSEUMS QUARTIER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 7, Museumsplatz", "date": "2018", "client": "cultural institution", "type": "exhibition design", "status": "completed", "name": "MUSEUMS QUARTIER"}, "imgs": ["../img/projects-imgImage5.webp", "../img/p-banana-tape.webp", "../img/p-tower-drawing-grey.webp", "../img/p-render-three-towers.webp", "../img/p-render-crystal.webp", "../img/p-render-crystal-street.webp", "../img/p-render-glass-dock.webp"]}, {"t": "dd - NEW BUSINESS CARDS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2025", "client": "dasein-design (own work)", "type": "graphic design, print", "status": "completed", "name": "dd - NEW BUSINESS CARDS"}, "imgs": ["../img/intro-imgImage.webp", "../img/p-paper-shreds.webp", "../img/p-graffiti-nieder.webp", "../img/p-sketchbook-wall.webp", "../img/p-sketchbook-hermit-crab.webp", "../img/p-section-warehouse-2.webp"]}, {"t": "WHO IS THIS GUY?", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien", "date": "2026", "client": "\u2013", "type": "portrait, about us", "status": "ongoing", "name": "WHO IS THIS GUY?"}, "imgs": ["../img/p-straw-drawing.webp", "../img/p-face-lines.webp", "../img/p-section-boat.webp"]}, {"t": "LIGHT AT THE END OF THE TUNNEL", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 10, Favoriten", "date": "2022", "client": "public client", "type": "lighting concept, underpass", "status": "competition entry", "name": "LIGHT AT THE END OF THE TUNNEL"}, "imgs": ["../img/projects-imgImage8.webp", "../img/p-light-hole.webp", "../img/p-streaks-green-yellow.webp", "../img/p-motion-blur-grey.webp", "../img/p-render-motorway-loop.webp", "../img/p-render-towers-blue.webp", "../img/p-drawing-river-tower.webp"]}, {"t": "Hr. KARL SCHWANZER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 3, Landstra\u00dfe", "date": "2020", "client": "research", "type": "architectural history, documentation", "status": "published", "name": "Hr. KARL SCHWANZER"}, "imgs": ["../img/projects-imgImage3.webp", "../img/p-section-trees.webp", "../img/p-section-wide.webp", "../img/p-section-blue.webp", "../img/p-render-spiky-tower.webp", "../img/p-render-concrete-tower.webp", "../img/p-model-dock-top.webp", "../img/p-model-dock-side.webp"]}, {"t": "MIRROR BALL & DISCO HALLS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 2, Prater", "date": "2017", "client": "private client", "type": "event space, interior", "status": "completed", "name": "MIRROR BALL & DISCO HALLS"}, "imgs": ["../img/projects-imgImage1.webp", "../img/p-carrots-plate.webp", "../img/p-wasp-red.webp", "../img/p-render-harbour-bridge.webp", "../img/p-plan-vertical.webp", "../img/p-render-warehouse-figures.webp"]}, {"t": "dd - OUR OLD LOGO", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien", "date": "2008", "client": "dasein-design (own work)", "type": "corporate identity", "status": "archived", "name": "dd - OUR OLD LOGO"}, "imgs": ["../img/projects-imgImage2.webp", "../img/p-torn-strips-drawing.webp", "../img/p-torn-strips-photo.webp", "../img/p-plan-horizontal.webp", "../img/p-folded-houses.webp", "../img/p-map-river-grid.webp", "../img/p-map-river-blocks.webp"]}, {"t": "INTERIOR COURTYARDS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2023", "client": "housing cooperative", "type": "courtyard greening", "status": "under construction", "name": "INTERIOR COURTYARDS"}, "imgs": ["../img/projects-imgImage7.webp", "../img/p-light-switch.webp", "../img/p-yellow-dots-box.webp", "../img/p-plastic-sheet-2.webp", "../img/p-flower-shadows.webp", "../img/p-drawing-cranes.webp", "../img/p-render-three-pink.webp", "../img/p-render-three-hazy.webp"]}], F=[["name", "project"], ["place", "place"], ["date", "date"], ["client", "client"], ["type", "type"], ["status", "status"]];
  const lb=document.getElementById('lb'), $=id=>document.getElementById(id), ph=$('ph'), dots=$('dots');
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'), two=n=>String(n).padStart(2,'0');
  let pi=0;
  function show(n){
    pi=(n+P.length)%P.length; const p=P[pi];
    $('lk').innerHTML='projects <b>'+two(pi+1)+'</b> / '+two(P.length);
    ph.innerHTML=p.imgs.map(s=>'<img src="'+s+'" alt="" loading="lazy">').join(''); ph.scrollLeft=0;
    dots.innerHTML=p.imgs.map((s,k)=>'<i class="'+(k?'':'on')+'"></i>').join('');
    $('lt').textContent=p.t; $('tx').innerHTML=(Array.isArray(p.x)?p.x:[p.x]).map(t=>'<p>'+esc(t)+'</p>').join('');
    $('dl').innerHTML=F.filter(([k])=>k!=='name').map(([k,l])=>'<dt>'+l+'</dt><dd>'+esc(p.d[k]||'–')+'</dd>').join('');
    lb.scrollTop=0;
  }
  /* W / E arrows on the photos: tap to slide to the previous / next photo; hidden at the first / last */
  const arrows=(box,w,e)=>{ const upd=()=>{ const k=Math.round(box.scrollLeft/box.clientWidth), n=box.children.length; w.disabled=k<=0; e.disabled=k>=n-1; };
    w.onclick=()=>box.scrollBy({left:-box.clientWidth,behavior:'smooth'}); e.onclick=()=>box.scrollBy({left:box.clientWidth,behavior:'smooth'});
    box.addEventListener('scroll',upd,{passive:true}); return upd; };
  const phUpd=arrows(ph,$('phw'),$('phe'));
  ph.addEventListener('scroll',()=>{ const k=Math.round(ph.scrollLeft/ph.clientWidth); [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===k)); },{passive:true});
  new MutationObserver(phUpd).observe(ph,{childList:true});
  /* N / S arrows in the bars: previous / next page */
  /* a tap on a circle, tab or page bar shows first: it lights up for a moment (0.28 s), then the page moves there */
  function tapGo(el,target){ el.classList.add('hit'); setTimeout(()=>{ target.scrollIntoView({behavior:'smooth'}); setTimeout(()=>el.classList.remove('hit'),500); },reduce?60:280); }
  document.querySelectorAll('.pin, .tab').forEach(a=>a.addEventListener('click',e=>{ const t=document.querySelector(a.getAttribute('href')); if(!t) return; e.preventDefault(); tapGo(a,t); }));
  /* ?stack=1: the page bars stack - passed pages at the top, pages still to come at the bottom; a tap on a bar goes to its page */
  if(document.body.classList.contains('pairs')){
    /* ?stack=2: half bars in three rows (about us | projects, downloads & links | bits & bats, contact | start). Each half rises on its own
       when its page arrives and locks in beside its partner like a jigsaw piece; pages still to come wait in their places at the bottom */
    const H=24, bars=[...document.querySelectorAll('.pg .pbar')], secs=bars.map(b=>b.closest('.pg')), ROWS=bars.length;
    bars.forEach((b,k)=>{ const r=k, right=k&1, sec=secs[k];
      sec.before(b);
      b.classList.add('hb', right?'hr':'hl');
      b.dataset.pc=k%5;   /* 1 Nov: each half bar its own pale colour for the start-page pulse, as in PASSAGE */
      b.style.top=`calc(var(--head) + var(--bar) + ${r*H}px)`; b.style.bottom=`calc(var(--bar) + var(--foot,0px) + env(safe-area-inset-bottom,0px) + ${(ROWS-1-r)*H}px)`;
      sec.style.scrollMarginTop=(r*H+24)+'px';   /* lands with its own half bar exactly in its place at the top */
      b.setAttribute('role','link'); b.tabIndex=0; b.addEventListener('click',()=>tapGo(b,sec)); });
    const up=b=>{ const r=b.getBoundingClientRect(); return r.bottom < innerHeight-parseFloat(getComputedStyle(b).bottom)-3; };   /* has left the bottom stack */
    const arrived=b=>b.getBoundingClientRect().top<=parseFloat(getComputedStyle(b).top)+2;   /* the moving bar stays lit until it has arrived at the top */
    const cur=()=>{ let c=-1; bars.forEach((b,k)=>{ if(up(b)) c=k; });
      bars.forEach((b,k)=>b.classList.toggle('on',k===c||(up(b)&&!arrived(b)))); document.body.classList.toggle('inpg',c>=0); };
    /* white backing behind the stacks, so no page shows through the empty half of a row */
    const bt=document.createElement('div'), bb=document.createElement('div'); bt.className='sback t'; bb.className='sback b'; document.body.append(bt,bb);
    const back=()=>{ const t0=document.querySelector('.bar.btop').getBoundingClientRect().bottom, b0=document.querySelector('.bar.bbot').getBoundingClientRect().top;
      let tb=t0, bt0=b0;
      const tmin=Math.min(...bars.map(x=>parseFloat(getComputedStyle(x).top)));
      bars.forEach(b=>{ const r=b.getBoundingClientRect(), top=parseFloat(getComputedStyle(b).top), bot=parseFloat(getComputedStyle(b).bottom);
        const st=r.top<=top+.5; b.classList.toggle('stt',st&&top<=tmin+.5); if(st) tb=Math.max(tb,r.bottom); if(r.bottom>=innerHeight-bot-.5) bt0=Math.min(bt0,r.top); });
      bt.style.top=t0+'px'; bt.style.height=Math.max(0,tb-t0)+'px'; bb.style.top=bt0+'px'; bb.style.height=Math.max(0,b0-bt0)+'px';
      document.body.classList.toggle('tstk',tb>t0+1); document.body.classList.toggle('bstk',bt0<b0-1); };
    addEventListener('scroll',back,{passive:true}); addEventListener('resize',back); back();
    addEventListener('scroll',cur,{passive:true}); cur();
  } else if(document.body.classList.contains('stack')){
    const H=22, bars=[...document.querySelectorAll('.pg .pbar')], n=bars.length;
    bars.forEach((b,k)=>{ const sec=b.closest('.pg'); sec.before(b);
      b.style.top=`calc(var(--head) + var(--bar) + ${k*H}px)`; b.style.bottom=`calc(var(--bar) + var(--foot,0px) + env(safe-area-inset-bottom,0px) + ${(n-1-k)*H}px)`;
      sec.style.scrollMarginTop=(k*H+22)+'px'; b.setAttribute('role','link'); b.tabIndex=0;
      b.addEventListener('click',()=>tapGo(b,sec)); });
    const up=b=>{ const r=b.getBoundingClientRect(); return r.bottom < innerHeight-parseFloat(getComputedStyle(b).bottom)-3; };   /* has left the bottom stack */
    const arrived=b=>b.getBoundingClientRect().top<=parseFloat(getComputedStyle(b).top)+2;   /* the moving bar stays lit until it has arrived at the top */
    const cur=()=>{ let c=-1; bars.forEach((b,k)=>{ if(up(b)) c=k; });
      bars.forEach((b,k)=>b.classList.toggle('on',k===c||(up(b)&&!arrived(b)))); document.body.classList.toggle('inpg',c>=0); };
    addEventListener('scroll',cur,{passive:true}); cur();
  }
  if(document.body.classList.contains('sec3')){ const secs=[...document.querySelectorAll('main > section.pg:not(#start)')];
    const mark=()=>{ const y=innerHeight*.45; let c=null; secs.forEach(x=>{ if(x.getBoundingClientRect().top<y) c=x; }); secs.forEach(x=>x.classList.toggle('cur',x===c)); };
    addEventListener('scroll',mark,{passive:true}); mark(); }
  const pages=[...document.querySelectorAll('.pg')], gN=$('goN'), gS=$('goS');
  const top0=()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  const sm=p=>parseFloat(getComputedStyle(p).scrollMarginTop)||0;
  const curIdx=()=>{ let i=0; pages.forEach((p,k)=>{ if(p.getBoundingClientRect().top<=top0()+sm(p)+4) i=k; }); return i; };
  const barUpd=()=>{ const i=curIdx(), atTop=scrollY<4, atEnd=i===pages.length-1||innerHeight+scrollY>=document.documentElement.scrollHeight-4;   /* the last page counts as the end as soon as it has arrived - no extra nudge */
    gN.disabled=atTop; gS.classList.toggle('top',atEnd); gS.setAttribute('aria-label',atEnd?'back to the top':'next page'); gS.classList.toggle('go',i===0&&atTop); };
  gS.onclick=()=>{ if(gS.classList.contains('top')){ scrollTo({top:0,behavior:'smooth'}); return; } const i=curIdx(); if(pages[i+1]) pages[i+1].scrollIntoView({behavior:'smooth'}); };
  gN.onclick=()=>{ const i=curIdx(), off=pages[i].getBoundingClientRect().top-top0()-sm(pages[i]); (off<-8?pages[i]:pages[Math.max(0,i-1)]).scrollIntoView({behavior:'smooth'}); };
  addEventListener('scroll',barUpd,{passive:true}); addEventListener('resize',barUpd); barUpd();
  document.querySelectorAll('.tile[data-p]').forEach(t=>t.addEventListener('click',()=>{ show(+t.dataset.p); openDlg(lb); }));
  $('lx').onclick=()=>lb.close();
  $('pp2').onclick=()=>show(pi-1); $('np2').onclick=()=>show(pi+1);
})();
