/* 26.12.2026 (Steuart): Der Menü-Knopf weicht Knöpfen & Text aus; Ziehen nach innen öffnet. Auch auf der Titelseite (seit 27.12.), dort am festen Platz der früheren Lasche.
   27.12.: ruhiger. Er bewegt sich erst, wenn das Scrollen steht, möglichst oben; sitzt er oben frei, bleibt er. */
(function start(k){
 const G=document.getElementById('bmG');if(!G){if((k||0)<100)setTimeout(()=>start((k||0)+1),100);return;}
 /* eigener Pfeil: die alte Lasche bleibt unberührt und ist auf der Titelseite weiter zu sehen */
 const NS='http://www.w3.org/2000/svg',k2=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');
 k2.setAttribute('class','kn');k2.setAttribute('viewBox','0 0 44 44');k2.setAttribute('aria-hidden','true');p.setAttribute('d','M26 13L17 22L26 31');k2.appendChild(p);G.appendChild(k2);
 const TIPP='button,a,input,select,textarea,label,summary,[role=button],[role=tab],[data-t],[onclick]';
 function last(x,y){let n=0;const seen=new Set();
  for(const [dx,dy] of [[22,22],[6,22],[38,22],[22,6],[22,38],[9,9],[35,9],[9,35],[35,35]]){
   const e=document.elementsFromPoint(x+dx,y+dy).find(e=>e!==G&&!G.contains(e));if(!e||seen.has(e))continue;seen.add(e);
   if(e.closest(TIPP)||getComputedStyle(e).cursor==='pointer'){n+=100;continue;}
   for(const t of e.childNodes){if(t.nodeType!==3||!t.textContent.trim())continue;const r=document.createRange();r.selectNodeContents(t);
    if([...r.getClientRects()].some(c=>c.right>x&&c.left<x+44&&c.bottom>y&&c.top<y+44)){n+=1;break;}}}
  return n;}
 let wunsch=null,finger=false,uhr=0,neu=true,zuletzt=0;
 const RUHE=700,MERK='menue_knopf_y';
 try{const v=+localStorage.getItem(MERK);if(v>0)wunsch=v;}catch(e){}
 let war=false,heim=(parseFloat(G.style.top)||innerHeight*.45)+14;
 /* Titelseite: fester Platz; liegt dort ein Kreis mit Beschriftung (Handy quer), rückt er so wenig wie möglich weg. Ein selbst gewählter Platz bleibt, aber im Bild */
 function titelplatz(x){const oben=68,unten=Math.max(oben,innerHeight-84-48);if(wunsch!==null)return Math.min(unten,wunsch);
  const R=[...document.querySelectorAll('#start .pin b,#start .pin span')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.right>x&&r.left<x+44);
  const frei=y=>y>=oben&&y<=unten&&!R.some(r=>r.bottom+scrollY>y&&r.top+scrollY<y+44);
  for(let a=0;a<=unten;a+=4)for(const y of [heim-a,heim+a])if(frei(y))return y;return heim;}
 function platz(){if(finger||G.classList.contains('weg'))return;
  if(G.classList.contains('titel')){war=false;const li=G.classList.contains('li'),re=!li;if(G.classList.contains('rechts')!==re)G.classList.toggle('rechts');
   const tx=li?4:document.documentElement.clientWidth-48;G.style.left=tx+'px';G.style.top=titelplatz(tx)+'px';if(G.classList.contains('voll'))G.classList.remove('voll');return;}
  if(!war){war=true;neu=true;}
  const li=G.classList.contains('li'),W=document.documentElement.clientWidth,xs=li?[4,W-48]:[W-48,4],oben=68,unten=innerHeight-84-48;
  const w=Math.min(unten,Math.max(oben,wunsch===null?oben:wunsch));let best=null;
  /* stehen bleiben, wenn der Platz frei ist: nach dem Scrollen nur im oberen Drittel (oder am selbst gewählten Platz), sonst immer */
  const jx=parseFloat(G.style.left),jy=parseFloat(G.style.top),steht=xs.includes(jx)&&jy>=oben&&jy<=unten;
  const oft=neu;neu=false;
  if(steht&&last(jx,jy)<1&&(!oft||(wunsch===null?jy<=innerHeight/3:Math.abs(jy-w)<13))){if(G.classList.contains('voll'))G.classList.remove('voll');return;}
  /* erst der eigene Rand; nur wenn dort alles belegt ist, der andere */
  for(let s=0;s<2&&!(best&&best.n<1);s++){const x=xs[s];for(let a=0;a<=unten-oben;a+=12){for(const y of a?[w+a,w-a]:[w]){if(y<oben||y>unten)continue;const n=last(x,y)+a/10000+s/2;if(!best||n<best.n)best={n,x,y};}if(best&&best.n<1+s/2)break;}}
  const re=best.x>W/2;if(G.classList.contains('rechts')!==re)G.classList.toggle('rechts');G.style.left=best.x+'px';G.style.top=Math.round(best.y)+'px';if(G.classList.contains('voll')!==(best.n>=1))G.classList.toggle('voll');}
 /* erst schauen, wenn seit dem letzten Scrollen Ruhe ist & kein Finger auf der Seite liegt */
 let tipp=0;
 const lauf=()=>{uhr=0;const t=RUHE-(Date.now()-zuletzt);if(tipp>0||t>0){uhr=setTimeout(lauf,Math.max(t,200));return;}platz();};
 const bald=()=>{if(!uhr)uhr=setTimeout(lauf,250);};
 addEventListener('scroll',e=>{const t=e.target;if(t===document||t.clientHeight>innerHeight*.5){zuletzt=Date.now();neu=true;}bald();},{capture:true,passive:true});
 addEventListener('touchstart',e=>{if(!G.contains(e.target))tipp=e.touches.length;},{capture:true,passive:true});
 ['touchend','touchcancel'].forEach(n=>addEventListener(n,e=>{tipp=e.touches.length;bald();},{capture:true,passive:true}));
 addEventListener('resize',()=>{heim=(parseFloat(G.style.top)||innerHeight*.45)+14;neu=true;bald();});
 addEventListener('click',e=>{if(!G.contains(e.target))neu=true;bald();},true);
 new MutationObserver(bald).observe(document.querySelector('.app')||document.body,{childList:true,subtree:true});
 new MutationObserver(bald).observe(G,{attributes:true,attributeFilter:['class']});
 const selbst=()=>{if(G.classList.contains('titel'))G.style.left=(G.classList.contains('li')?4:document.documentElement.clientWidth-48)+'px';wunsch=parseFloat(G.style.top);try{localStorage.setItem(MERK,wunsch);}catch(e){}neu=false;bald();};
 let x0=null,y0=0,t0=0;
 G.addEventListener('pointerdown',e=>{finger=true;x0=e.clientX;y0=e.clientY;t0=Date.now();});
 G.addEventListener('pointermove',e=>{if(x0===null||G.classList.contains('hoch'))return;const dx=(e.clientX-x0)*(G.getBoundingClientRect().left<innerWidth/2?1:-1);if(dx>28&&Math.abs(e.clientY-y0)<40&&Date.now()-t0<400){x0=null;finger=false;G.click();}});
 const los=()=>{if(G.classList.contains('hoch'))setTimeout(selbst,60);finger=false;x0=null;bald();};
 G.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key))setTimeout(selbst,0);});
 G.addEventListener('pointerup',los,true);G.addEventListener('pointercancel',los);
 bald();
})();
