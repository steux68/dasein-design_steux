
(function(){
  const sc=document.getElementById('scroller'), pgs=[...sc.children];
  const chromes=[...document.querySelectorAll('.chrome')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(id,instant){const el=document.getElementById(id); if(el) sc.scrollTo({top:el.offsetTop,behavior:(instant||reduce)?'auto':'smooth'});}
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'); if(!a) return; e.preventDefault(); if(a.dataset.pending==='1') return; go(a.getAttribute('href').slice(1)); history.replaceState(null,'',a.getAttribute('href'));});
  let cur='', moved=false;
  const stage=document.getElementById('stage');
  document.querySelectorAll('.hot.tab').forEach((t,i)=>{
    const on=()=>stage.dataset.hover=i, off=()=>delete stage.dataset.hover;
    t.addEventListener('mouseenter',on); t.addEventListener('mouseleave',off); t.addEventListener('focus',on); t.addEventListener('blur',off);
  });
  function update(){
    const i=Math.max(0,Math.min(pgs.length-1,Math.round(sc.scrollTop/1024))), id=pgs[i].id;
    if(id===cur) return; if(cur==='contact'&&map) homeView(); /* leaving the contact page resets the map */ cur=id; document.dispatchEvent(new CustomEvent('pagechange',{detail:id})); chromes.forEach(c=>{c.classList.toggle('on',c.dataset.pg===id); c.classList.remove('arrive');}); const ch=chromes.find(c=>c.dataset.pg===id); void ch.offsetWidth; ch.classList.add('arrive'); const nx=document.getElementById('nextp'), k=pgs.findIndex(p=>p.id===id), last=k===pgs.length-1; nx.setAttribute('href','#'+(last?pgs[0].id:pgs[k+1].id)); nx.classList.toggle('up',last); if(id!=='intro') moved=true; const hint=id==='intro'&&!moved; nx.classList.toggle('hint',hint); nx.style.width=hint?'200px':'90px'; nx.lastChild.textContent=last?'top':(hint?'scroll or click the menu':'scroll'); document.querySelectorAll('.hot.tab').forEach(t=>t.classList.toggle('cur',t.getAttribute('href')==='#'+id));
  }
  sc.addEventListener('scroll',update,{passive:true});
  /* the page always scales itself to fit the window, so block browser zoom (Ctrl/Cmd + wheel, Ctrl/Cmd + plus/minus) */
  addEventListener('wheel',e=>{ if(e.ctrlKey||e.metaKey) e.preventDefault(); },{passive:false});
  addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&['+','-','=','_'].includes(e.key)) e.preventDefault(); });
  addEventListener('keydown',e=>{
    if(document.getElementById('lb').open) return;   /* the project pop-up has its own keys */
    const d={ArrowDown:1,PageDown:1,ArrowRight:1,' ':1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1}[e.key]; if(!d) return;
    e.preventDefault(); const i=Math.round(sc.scrollTop/1024)+d; go(pgs[Math.max(0,Math.min(pgs.length-1,i))].id);
  });
  let S=1, map=null;
  function fit(){
    const s=Math.min(innerWidth/1440,innerHeight/1024); S=s;
    document.documentElement.style.setProperty('--s',s);
    /* light grey dashed guide lines and tick marks, drawn on a canvas over everything in whole screen pixels,
       so every line is exactly one pixel thin and every dash is the same length */
    const dpr=devicePixelRatio||1, cv=document.getElementById('gl');
    document.documentElement.style.setProperty('--dpr',dpr);
    const W=Math.round(1440*s*dpr), H=Math.round(1024*s*dpr);
    cv.width=W; cv.height=H; cv.style.width=(W/dpr)+'px'; cv.style.height=(H/dpr)+'px';
    const g=cv.getContext('2d'); g.clearRect(0,0,W,H); g.fillStyle='#c4c4c4';
    const k=s*dpr, dash=Math.max(2,Math.round(5*k)), gap=Math.max(1,Math.round(2.5*k));
    [115,225,445,665,885,1105,1325].forEach(x=>{const X=Math.round(x*k); for(let y=0;y<H;y+=dash+gap) g.fillRect(X,y,1,Math.min(dash,H-y));});
    [25,50,60,240,250,430,440,620,630,810,820,1000,1010].forEach(y=>[105,1325].forEach(x=>{
      const Y=Math.round(y*k), X0=Math.round(x*k), X1=Math.round((x+10)*k);
      for(let X=X0;X<X1;X+=dash+gap) g.fillRect(X,Y,Math.min(dash,X1-X),1);}));
  }
  /* live map: positioned over the contact page's map area, scrolling with it, clipped to the content area */
  const HOME=[48.211431,16.333964], clip=document.getElementById('mapclip'), wrap=document.getElementById('mapwrap'), contact=document.getElementById('contact');
  function placeMap(){
    if(!map) return;
    const s=S, y=(contact.offsetTop-sc.scrollTop+60-32)*s;
    clip.style.cssText=`left:${225*s}px;top:${32*s}px;width:${1100*s}px;height:${992*s}px`;
    wrap.style.cssText=`left:${230*s}px;top:${y}px;width:${860*s}px;height:${560*s}px`;
    const mz=document.getElementById('mz'); mz.style.cssText=`left:${826*s}px;top:${240*s}px`;   /* a little in from the map's right edge */
    mz.querySelectorAll('button').forEach(b=>{b.style.width=b.style.height=(25*s)+'px';});
  }
  const VIEW=[48.211114,16.337330], VIEW_ZOOM=17;   // default view chosen by Steuart
  function homeView(z){ map.invalidateSize(); map.setView(VIEW,z||VIEW_ZOOM,{animate:false}); }
  function marker(){
    const s=S, W=34*s, H=44*s;
    return L.divIcon({className:'',iconSize:[W,H],iconAnchor:[W/2,H],
      html:`<div class="pinH" style="width:${W}px;height:${H}px;font-size:${12*s}px"><svg class="pinsvg" viewBox="0 0 40 52" aria-hidden="true"><path class="pb" d="M20 51C14.5 40.5 2 31 2 19A18 18 0 0 1 38 19C38 31 25.5 40.5 20 51Z"/><circle class="pw" cx="20" cy="19" r="14.5"/><g transform="translate(20 19) scale(1.12)"><path class="pr" d="M-5.31 7.88A9.5 9.5 0 1 1 5.31 7.88"/><path class="pa" transform="rotate(90)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="0.00" y="9.50">H</text></g></svg><div class="plab"><b>dasein-design</b><br>Neulerchenfelderstrasse 42/6<br>A-1160 Wien</div></div>`});
  }
  /* keep the address label inside the map: right of the pin by default, left near the right edge, below near the top */
  function flipLabel(){
    const el=pin&&pin.getElement(); if(!el) return; const box=el.querySelector('.pinH'), lab=el.querySelector('.plab'); if(!box||!lab) return;
    const pt=map.latLngToContainerPoint(HOME), sz=map.getSize(), W=box.offsetWidth, H=box.offsetHeight, lw=lab.offsetWidth, lh=lab.offsetHeight, m=6;
    box.classList.toggle('l', pt.x+W/2+lw+m>sz.x && pt.x-W/2-lw-m>0);
    box.classList.toggle('b', pt.y-H*.62-lh-m<0);
  }
  let pin=null;
  /* page first: scale it, show the menus and side bars; the map is added afterwards so it can never stop the page */
  fit(); addEventListener('resize',()=>{fit(); try{ if(map){placeMap(); homeView(map.getZoom()); pin.setIcon(marker()); flipLabel();} }catch(err){console.warn(err);} });
  if(location.hash) go(location.hash.slice(1),true);
  update();
  try{ 
  /* project pop-up */
  const P=[{"t": "dd - NEW LOGO & IDENTITY", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2024", "client": "dasein-design (own work)", "type": "corporate identity, logo", "status": "completed", "name": "dd - NEW LOGO & IDENTITY"}, "imgs": ["img/projects-imgDdLogoWithTextFinal13.webp", "img/p-fly-drawing.webp", "img/p-spiky-drawing.webp", "img/p-tower-drawing-frame.webp", "img/p-tower-drawing-up.webp", "img/p-sketchbooks-colour.webp", "img/p-overlay-drawing-render.webp", "img/p-map-decon-cluster.webp"]}, {"t": "SKI SLOPES IN SUMMER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Hinterstoder, Upper Austria", "date": "2019", "client": "regional tourism board", "type": "landscape study", "status": "study", "name": "SKI SLOPES IN SUMMER"}, "imgs": ["img/projects-imgDdLogoWithTextFinal14.webp", "img/p-motorway-gantry.webp", "img/p-horse-rider.webp", "img/p-render-twin-towers.webp", "img/p-section-sky-pen.webp", "img/p-render-x-towers.webp", "img/p-section-warehouse-blue.webp"]}, {"t": "AIDA - THE BEST COFFEE CHAIN", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 7, Neubau", "date": "2021", "client": "caf\u00e9 chain", "type": "interior refurbishment", "status": "completed", "name": "AIDA - THE BEST COFFEE CHAIN"}, "imgs": ["img/projects-imgImage6.webp", "img/p-coffee-stain.webp", "img/p-coffee-stain-paper.webp", "img/p-milk-glass.webp", "img/p-crates-black.webp", "img/p-render-spiky-harbour.webp", "img/p-section-masters.webp"]}, {"t": "MUSEUMS QUARTIER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 7, Museumsplatz", "date": "2018", "client": "cultural institution", "type": "exhibition design", "status": "completed", "name": "MUSEUMS QUARTIER"}, "imgs": ["img/projects-imgImage5.webp", "img/p-banana-tape.webp", "img/p-triple-head.webp", "img/p-tower-drawing-grey.webp", "img/p-render-three-towers.webp", "img/p-render-crystal.webp", "img/p-render-crystal-street.webp", "img/p-render-glass-dock.webp"]}, {"t": "dd - NEW BUSINESS CARDS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2025", "client": "dasein-design (own work)", "type": "graphic design, print", "status": "completed", "name": "dd - NEW BUSINESS CARDS"}, "imgs": ["img/intro-imgImage.webp", "img/p-paper-shreds.webp", "img/p-graffiti-nieder.webp", "img/p-sketchbook-wall.webp", "img/p-sketchbook-hermit-crab.webp", "img/p-section-warehouse-2.webp"]}, {"t": "WHO IS THIS GUY?", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien", "date": "2026", "client": "\u2013", "type": "portrait, about us", "status": "ongoing", "name": "WHO IS THIS GUY?"}, "imgs": ["img/p-straw-drawing.webp", "img/p-haircut.webp", "img/p-boy-sunlight.webp", "img/p-letter-pappi.webp", "img/p-face-lines.webp", "img/p-section-boat.webp"]}, {"t": "LIGHT AT THE END OF THE TUNNEL", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 10, Favoriten", "date": "2022", "client": "public client", "type": "lighting concept, underpass", "status": "competition entry", "name": "LIGHT AT THE END OF THE TUNNEL"}, "imgs": ["img/projects-imgImage8.webp", "img/p-light-hole.webp", "img/p-streaks-green-yellow.webp", "img/p-motion-blur-grey.webp", "img/p-render-motorway-loop.webp", "img/p-render-towers-blue.webp", "img/p-drawing-river-tower.webp"]}, {"t": "Hr. KARL SCHWANZER", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 3, Landstra\u00dfe", "date": "2020", "client": "research", "type": "architectural history, documentation", "status": "published", "name": "Hr. KARL SCHWANZER"}, "imgs": ["img/projects-imgImage3.webp", "img/p-section-trees.webp", "img/p-section-wide.webp", "img/p-section-blue.webp", "img/p-render-spiky-tower.webp", "img/p-render-concrete-tower.webp", "img/p-model-dock-top.webp", "img/p-model-dock-side.webp"]}, {"t": "MIRROR BALL & DISCO HALLS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 2, Prater", "date": "2017", "client": "private client", "type": "event space, interior", "status": "completed", "name": "MIRROR BALL & DISCO HALLS"}, "imgs": ["img/projects-imgImage1.webp", "img/p-carrots-plate.webp", "img/p-wasp-red.webp", "img/p-render-harbour-bridge.webp", "img/p-plan-vertical.webp", "img/p-render-warehouse-figures.webp"]}, {"t": "dd - OUR OLD LOGO", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien", "date": "2008", "client": "dasein-design (own work)", "type": "corporate identity", "status": "archived", "name": "dd - OUR OLD LOGO"}, "imgs": ["img/projects-imgImage2.webp", "img/p-torn-strips-drawing.webp", "img/p-torn-strips-photo.webp", "img/p-plan-horizontal.webp", "img/p-folded-houses.webp", "img/p-map-river-grid.webp", "img/p-map-river-blocks.webp"]}, {"t": "INTERIOR COURTYARDS", "x": ["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."], "d": {"place": "Wien 16, Ottakring", "date": "2023", "client": "housing cooperative", "type": "courtyard greening", "status": "under construction", "name": "INTERIOR COURTYARDS"}, "imgs": ["img/projects-imgImage7.webp", "img/p-light-switch.webp", "img/p-yellow-dots-box.webp", "img/p-plastic-sheet-2.webp", "img/p-flower-shadows.webp", "img/p-drawing-cranes.webp", "img/p-render-three-pink.webp", "img/p-render-three-hazy.webp"]}];
  const F=[["name", "project"], ["place", "place"], ["date", "date"], ["client", "client"], ["type", "type"], ["status", "status"]];
  const lb=document.getElementById('lb'), $=id=>document.getElementById(id), st=$('lbst');
  let pi=-1, ph=0;
  const two=n=>String(n).padStart(2,'0'), esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  function arrows(){}
  function show(p,f){
    const np=(p+P.length)%P.length, pr=P[np], newp=np!==pi; pi=np; ph=Math.max(0,Math.min(pr.imgs.length-1,f||0));
    const im=$('lbimg'); if(im.getAttribute('src')!==pr.imgs[ph]){ im.classList.add('ld'); im.onload=()=>im.classList.remove('ld'); im.src=pr.imgs[ph]; } im.alt=pr.t;
    $('lbk').innerHTML='projects <b>'+two(pi+1)+'</b> / '+two(P.length);
    if(newp){
      $('lbt').textContent=pr.t; $('lbtx').innerHTML=(Array.isArray(pr.x)?pr.x:[pr.x]).map(t=>'<p>'+esc(t)+'</p>').join('');
      $('lbdt').innerHTML=F.map(([k,l])=>'<dt>'+l+'</dt><dd>'+esc(pr.d[k]||'–')+'</dd>').join('');
      st.innerHTML=pr.imgs.map((s,k)=>'<button type="button" data-k="'+k+'" aria-label="photo '+(k+1)+'"><img src="'+s+'" alt=""></button>').join('');
      st.querySelectorAll('img').forEach(i=>i.addEventListener('load',arrows));
      st.scrollLeft=0;
    }
    $('lbsl').textContent='photos '+(ph+1)+' / '+pr.imgs.length;
    st.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('cur',k===ph)); { const n=pr.imgs.length, lo=Math.max(0,Math.min(ph-2,n-5)); st.querySelectorAll('button').forEach((b,k)=>{ b.hidden=k<lo||k>lo+4; }); const dd=$('lbdots'); if(dd.children.length!==n) dd.innerHTML=pr.imgs.map((s,k)=>'<i data-k="'+k+'"></i>').join(''); [...dd.children].forEach((x,k)=>{ x.classList.toggle('on',k===ph); x.classList.toggle('vis',k>=lo&&k<=lo+4); }); }
    const c=st.children[ph]; if(c&&lb.open){ const l=c.offsetLeft-st.offsetLeft; if(l<st.scrollLeft||l+c.offsetWidth>st.scrollLeft+st.clientWidth) st.scrollLeft=l-(st.clientWidth-c.offsetWidth)/2; }
    requestAnimationFrame(arrows);
  }
  /* left / right arrows walk through every photo, moving on to the next project at the end */
  function step(d){ const pr=P[pi], f=ph+d; if(f>=0&&f<pr.imgs.length) show(pi,f); else if(d>0) show(pi+1,0); else { const q=(pi-1+P.length)%P.length; show(q,P[q].imgs.length-1); } }
  document.querySelectorAll('.hot.proj').forEach(b=>b.addEventListener('click',()=>{ pi=-1; lb.showModal(); show(+b.dataset.p,0); $('lbp').focus({preventScroll:true}); }));
  $('lbx').onclick=()=>lb.close();
  $('lbprev').onclick=()=>step(-1); $('lbnext').onclick=()=>step(1);
  $('lbkp').onclick=()=>show(pi-1,0); $('lbkn').onclick=()=>show(pi+1,0);
  st.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) show(pi,+b.dataset.k); });
  st.addEventListener('scroll',arrows,{passive:true});
  $('lbsl0').onclick=()=>step(-1); $('lbsr0').onclick=()=>step(1);
  /* pulsing pointer over the project tiles */
  const pc=$('pcur');
  document.querySelectorAll('.hot.proj').forEach(b=>{
    b.addEventListener('mousemove',e=>{ pc.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; pc.classList.add('on'); });
    b.addEventListener('mouseleave',()=>pc.classList.remove('on'));
    b.addEventListener('click',()=>pc.classList.remove('on'));
  });
  /* over the photo: pulsing arrow pointer, pointing the way the click will go */
  const pa=$('pcar');
  [['lbprev','l'],['lbnext','r']].forEach(([id,d])=>{ const b=$(id);
    b.addEventListener('mousemove',e=>{ pa.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; pa.className='pcar on '+d; });
    b.addEventListener('mouseleave',()=>pa.className='pcar');
  });
  lb.addEventListener('close',()=>pa.className='pcar');
  /* a click beside the pop-up closes it */
  lb.addEventListener('click',e=>{ if(!e.target.closest('#lbp')) lb.close(); });
  lb.addEventListener('keydown',e=>{
    const d={ArrowRight:1,ArrowDown:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}[e.key]; if(!d) return;
    e.preventDefault(); e.stopPropagation(); step(d);
  });
  /* the mouse wheel scrolls the photo strip sideways (or the text), never the page underneath */
  lb.addEventListener('wheel',e=>{ e.preventDefault(); if(e.target.closest('.lbsw')) st.scrollLeft+=(e.deltaY||e.deltaX); else { const c=e.target.closest('.lbc'); if(c) c.scrollTop+=e.deltaY; } },{passive:false});
 }catch(err){ console.warn('project viewer not available',err); }

  /* start page: the beetle flies in as square-cut pieces, lands still apart with white gaps,
     pauses, then locks together - about 3.6 seconds, every time you arrive on the start page */
  try{
    const bug=document.getElementById('bug'), fr=bug&&bug.parentElement;
    if(bug && bug.animate && !reduce){
      const ps=[...bug.children], R=(a,b)=>a+Math.random()*(b-a);
      const T=3600, LOCK=3150, SNAP=260;   /* whole run, moment the pieces lock, how long the lock takes */
      let anims=[], run=0, playing=false, hov=[], isOpen=false;
      const play=()=>{
        anims.forEach(a=>a.cancel()); hov.forEach(a=>a.cancel()); hov=[]; isOpen=false; playing=true; const me=++run;
        fr.classList.add('bugplay');
        anims=ps.map(p=>{
          const ang=R(0,Math.PI*2), dist=R(700,1100), r=R(-160,160), d=R(0,750), fly=R(1500,1850);
          /* resting place before the lock: pushed outwards from the beetle's middle by a different amount each */
          const dx=+p.dataset.dx, dy=+p.dataset.dy, n=Math.hypot(dx,dy)||1, g=R(9,32);
          const k=Math.max(.55,Math.min(1,n*1.6)), ax=dx/n*g*k+R(-5,5), ay=dy/n*g*k+R(-5,5);
          const land=(d+fly)/T, hold=LOCK/T;
          return p.animate([
            {offset:0,transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px) rotate(${r}deg) scale(1.25)`,opacity:0,easing:'step-end'},
            {offset:d/T,transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px) rotate(${r}deg) scale(1.25)`,opacity:0,easing:'cubic-bezier(.2,.7,.3,1)'},
            {offset:(d+fly*.15)/T,opacity:1},
            {offset:land,transform:`translate(${ax}px,${ay}px)`,opacity:1},
            {offset:hold,transform:`translate(${ax}px,${ay}px)`,opacity:1,easing:'cubic-bezier(.6,0,.4,1.4)'},
            {offset:(LOCK+SNAP)/T,transform:'none',opacity:1},
            {offset:1,transform:'none',opacity:1}],
            {duration:T,fill:'both'});
        });
        /* all pieces locked: the real beetle takes over */
        Promise.all(anims.map(a=>a.finished)).then(()=>{ if(me===run){ playing=false; if(!isOpen) fr.classList.remove('bugplay'); } }).catch(()=>{});
      };
      /* pointer over the beetle: the pieces ease slightly apart, as just before they lock; they close again when it leaves */
      const X0=parseFloat(bug.style.left), Y0=parseFloat(bug.style.top), st=document.getElementById('stage'), intro=document.getElementById('intro');
      const RECTS=ps.map(p=>[X0+parseFloat(p.style.left), Y0+parseFloat(p.style.top), parseFloat(p.style.width), parseFloat(p.style.height)]);
      const OPEN=ps.map(p=>{ const dx=+p.dataset.dx, dy=+p.dataset.dy, n=Math.hypot(dx,dy)||1, g=R(5,15), k=Math.max(.55,Math.min(1,n*1.6));
        return `translate(${dx/n*g*k+R(-3,3)}px,${dy/n*g*k+R(-3,3)}px)`; });
      function setOpen(o){
        if(o===isOpen||playing) return; isOpen=o;
        const from=ps.map(p=>getComputedStyle(p).transform);
        hov.forEach(a=>a.cancel()); if(o) fr.classList.add('bugplay');
        hov=ps.map((p,i)=>p.animate([{transform:from[i]==='none'?'none':from[i],opacity:1},{transform:o?OPEN[i]:'none',opacity:1}],
          {duration:o?380:300,easing:o?'cubic-bezier(.2,.7,.3,1)':'cubic-bezier(.6,0,.4,1.3)',fill:'forwards'}));
        if(!o) Promise.all(hov.map(a=>a.finished)).then(()=>{ if(!isOpen&&!playing) fr.classList.remove('bugplay'); }).catch(()=>{});
      }
      addEventListener('mousemove',e=>{
        if(cur!=='intro'||playing){ if(isOpen&&!playing) setOpen(false); return; }
        const r=st.getBoundingClientRect(), s=r.width/1440, x=(e.clientX-r.left)/s, y=(e.clientY-r.top)/s+sc.scrollTop-intro.offsetTop;
        setOpen(RECTS.some(q=>x>=q[0]&&x<q[0]+q[2]&&y>=q[1]&&y<q[1]+q[3]));
      },{passive:true});
      document.addEventListener('mouseleave',()=>setOpen(false));
      document.addEventListener('pagechange',e=>{ if(e.detail==='intro') play(); });
      if(cur==='intro') play();
    }
  }catch(err){ console.warn('beetle animation skipped',err); }
  /* start page hint: pulsing dot that follows the pointer over the main area, with a note */
  try{
    const ih=document.getElementById('ihint'), st=document.getElementById('stage'), lab=ih&&ih.querySelector('.ilab');
    if(ih && matchMedia('(hover:hover)').matches){
      document.body.appendChild(ih);   /* outside the scaled page, so it sits exactly on the pointer */
      const hide=()=>{ ih.classList.remove('on'); document.body.classList.remove('ihoff'); };
      addEventListener('mousemove',e=>{
        const r=st.getBoundingClientRect(), s=r.width/1440, x=(e.clientX-r.left)/s, y=(e.clientY-r.top)/s;
        const lbOpen=document.getElementById('lb')&&document.getElementById('lb').open;
        const inMain=x>225&&x<1325&&y>32&&y<1024, onLink=e.target.closest('a,button');
        if(cur!=='intro'||lbOpen||!inMain||onLink){ hide(); return; }
        ih.style.transform=`translate(${e.clientX}px,${e.clientY}px)`; ih.classList.add('on'); document.body.classList.add('ihoff');
        const lw=lab.offsetWidth, lh=lab.offsetHeight, right=r.left+1325*s, top=r.top+32*s;
        ih.classList.toggle('l', e.clientX+14+lw+6>right);
        ih.classList.toggle('b', e.clientY-8-lh-6<top);
      },{passive:true});
      document.addEventListener('mouseleave',hide); document.addEventListener('pagechange',hide);
    }
  }catch(err){ console.warn('start page hint skipped',err); }

  /* numbered circles pulse when the pointer comes within about 80 px */
  try{
    const pins=[...document.querySelectorAll('.hot.pin')], st=document.getElementById('stage'), intro=document.getElementById('intro');
    if(pins.length && !reduce){
      const C=pins.map(a=>[a.offsetLeft+15,a.offsetTop+15]);
      addEventListener('mousemove',e=>{
        if(cur!=='intro'){ pins.forEach(a=>a.classList.remove('near')); return; }
        const r=st.getBoundingClientRect(), s=r.width/1440, x=(e.clientX-r.left)/s, y=(e.clientY-r.top)/s+sc.scrollTop-intro.offsetTop;
        let any=false; pins.forEach((a,i)=>{ const n=Math.hypot(x-C[i][0],y-C[i][1])<80; a.classList.toggle('near',n); any=any||n; });
        document.body.classList.toggle('pinnear',any);   /* near a circle its own label says it all: the hint note steps aside */
      },{passive:true});
      document.addEventListener('mouseleave',()=>pins.forEach(a=>a.classList.remove('near')));
    }
  }catch(err){ console.warn('pin pulse skipped',err); }

  /* menu tabs bob down a little on hover or when the pointer comes close below them (within about 45 px) */
  try{
    const tabs=[...document.querySelectorAll('.hot.tab')], st=document.getElementById('stage');
    if(tabs.length && !reduce){
      const T=tabs.map(a=>[a.offsetLeft,a.offsetLeft+a.offsetWidth,a.offsetTop+a.offsetHeight]);
      addEventListener('mousemove',e=>{
        const lbo=document.getElementById('lb'); if(lbo&&lbo.open){ delete st.dataset.bob; return; }
        const r=st.getBoundingClientRect(), s=r.width/1440, x=(e.clientX-r.left)/s, y=(e.clientY-r.top)/s;
        const k=tabs.findIndex((a,i)=>!a.classList.contains('cur')&&x>T[i][0]-20&&x<T[i][1]+20&&y>=0&&y<T[i][2]+45);
        if(k<0) delete st.dataset.bob; else st.dataset.bob=k;
      },{passive:true});
      document.addEventListener('mouseleave',()=>{ delete st.dataset.bob; });
    }
  }catch(err){ console.warn('tab ripple skipped',err); }


  /* site search */
  try{
    const sb=document.getElementById('sbtn'), pop=document.getElementById('spop'), q=document.getElementById('sq'), res=document.getElementById('sres');
    const NAMES={intro:'start',services:'us & our services',projects:'projects',downloads:'downloads & links',bits:'bits & bats',contact:'contact'};
    const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    let IDX=null, hits=[];
    function index(){ IDX=[]; pgs.forEach(pg=>pg.querySelectorAll('p').forEach(p=>{
      const t=p.textContent.replace(/[\s\u200b]+/g,' ').trim(); if(t.length>1) IDX.push({pg:pg.id,el:p,t,n:norm(t)}); })); }
    function find(s){ s=norm(s.trim()); if(s.length<2) return []; const out=[], seen=new Set(), per={};   /* at most 3 hits per page, 12 in all, so every page gets a say */
      for(const r of IDX){ const i=r.n.indexOf(s); if(i<0) continue; const k=r.pg+'|'+r.n; if(seen.has(k)||(per[r.pg]||0)>=3) continue; seen.add(k); per[r.pg]=(per[r.pg]||0)+1; out.push({r,i,len:s.length}); if(out.length>=12) break; }
      return out; }
    function show(){
      if(!IDX) index(); hits=find(q.value);
      if(q.value.trim().length<2){ res.innerHTML=''; return; }
      if(!hits.length){ res.innerHTML='<div class="snone">nothing found</div>'; return; }
      res.innerHTML=hits.map((h,k)=>{ const t=h.r.t, a=Math.max(0,h.i-28), b=Math.min(t.length,h.i+h.len+40);
        return '<button type="button" class="sr" role="listitem" data-k="'+k+'"><span class="sp">'+NAMES[h.r.pg]+'</span><span class="st">'+(a>0?'… ':'')+esc(t.slice(a,h.i))+'<mark>'+esc(t.slice(h.i,h.i+h.len))+'</mark>'+esc(t.slice(h.i+h.len,b))+(b<t.length?' …':'')+'</span></button>'; }).join('');
    }
    function open(){ pop.hidden=false; sb.setAttribute('aria-expanded','true'); q.focus(); q.select(); }
    function close(){ pop.hidden=true; sb.setAttribute('aria-expanded','false'); }
    function pick(k){ const h=hits[k]; if(!h) return; close(); go(h.r.pg);
      setTimeout(()=>{ h.r.el.classList.add('sflash'); setTimeout(()=>h.r.el.classList.remove('sflash'),1800); },650); }
    sb.addEventListener('click',e=>{ e.stopPropagation(); pop.hidden?open():close(); });
    q.addEventListener('input',show);
    q.addEventListener('keydown',e=>{ e.stopPropagation();
      if(e.key==='Escape'){ close(); sb.focus(); } else if(e.key==='Enter'){ pick(0); }
      else if(e.key==='ArrowDown'){ e.preventDefault(); const f=res.querySelector('.sr'); if(f) f.focus(); } });
    res.addEventListener('click',e=>{ const b=e.target.closest('.sr'); if(b) pick(+b.dataset.k); });
    res.addEventListener('keydown',e=>{ e.stopPropagation(); const b=e.target.closest('.sr'); if(!b) return;
      if(e.key==='ArrowDown'){ e.preventDefault(); (b.nextElementSibling||b).focus(); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); (b.previousElementSibling||q).focus(); }
      else if(e.key==='Escape'){ close(); sb.focus(); } });
    pop.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
    document.addEventListener('click',e=>{ if(!pop.hidden&&!e.target.closest('#spop,#sbtn')) close(); });
    document.addEventListener('pagechange',()=>{ if(document.activeElement!==q) close(); });
  }catch(err){ console.warn('search not available',err); }

  function initMap(){ try{
    if(window.L){
      clip.hidden=false; placeMap();
      map=L.map('livemap',{zoomControl:false,scrollWheelZoom:false,attributionControl:true});
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
      map.attributionControl.setPrefix(false);
      placeMap(); homeView();
      pin=L.marker(HOME,{icon:marker(),keyboard:false}).addTo(map); map.on('move zoom resize',flipLabel); flipLabel();
      document.getElementById('zin').onclick=()=>map.zoomIn();
      document.getElementById('zout').onclick=()=>map.zoomOut();
      document.getElementById('zhome').onclick=()=>map.flyTo(VIEW,VIEW_ZOOM,{duration:reduce?0:.6});   /* back to the start view */
      sc.addEventListener('scroll',placeMap,{passive:true});
      /* the map sits above the pages, so pass mouse-wheel scrolling on to the pages underneath */
      wrap.addEventListener('wheel',e=>{e.preventDefault(); sc.scrollBy({top:e.deltaY/S});},{passive:false});
    }
  }catch(err){ console.warn('map not available',err); clip.hidden=true; map=null; } }
  /* the map library is loaded only when it is about to be needed (downloads or contact page) - keeps the first load light */
  let mapReq=false;
  function loadMap(){ if(mapReq) return; mapReq=true;
    const css=document.createElement('link'); css.rel='stylesheet'; css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    const js=document.createElement('script'); js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; js.onload=initMap; js.onerror=()=>console.warn('map not available'); document.head.appendChild(js); }
  document.addEventListener('pagechange',e=>{ if(e.detail==='downloads'||e.detail==='contact') loadMap(); });
  if(cur==='downloads'||cur==='contact') loadMap();
})();
