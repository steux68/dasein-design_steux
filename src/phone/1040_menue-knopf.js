/* 26.12.2026 (Steuart): Der Menü-Knopf weicht Knöpfen & Text aus; Ziehen nach innen öffnet. Auf der Titelseite bleibt die Lasche. */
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
 let wunsch=null,finger=false,uhr=0;
 let war=false;
 function platz(){if(finger||G.classList.contains('weg'))return;
  if(G.classList.contains('titel')){if(war){war=false;G.style.left=G.classList.contains('li')?'0px':(document.documentElement.clientWidth-44)+'px';if(wunsch!==null)G.style.top=wunsch+'px';}return;}
  if(!war){war=true;wunsch=null;}
  const li=G.classList.contains('li'),W=document.documentElement.clientWidth,xs=li?[4,W-48]:[W-48,4],oben=68,unten=innerHeight-84-48;
  if(wunsch===null)wunsch=parseFloat(G.style.top)||innerHeight*.6;
  const w=Math.min(unten,Math.max(oben,wunsch));let best=null;
  /* erst der eigene Rand; nur wenn dort alles belegt ist, der andere */
  for(let s=0;s<2&&!(best&&best.n<1);s++){const x=xs[s];for(let a=0;a<=unten-oben;a+=12){for(const y of a?[w+a,w-a]:[w]){if(y<oben||y>unten)continue;const n=last(x,y)+a/10000+s/2;if(!best||n<best.n)best={n,x,y};}if(best&&best.n<1+s/2)break;}}
  const re=best.x>W/2;if(G.classList.contains('rechts')!==re)G.classList.toggle('rechts');G.style.left=best.x+'px';G.style.top=Math.round(best.y)+'px';if(G.classList.contains('voll')!==(best.n>=1.5))G.classList.toggle('voll');}
 const bald=()=>{if(!uhr)uhr=setTimeout(()=>{uhr=0;platz();},250);};
 addEventListener('scroll',bald,{capture:true,passive:true});addEventListener('resize',()=>{wunsch=null;bald();});
 addEventListener('click',bald,true);
 new MutationObserver(bald).observe(document.querySelector('.app')||document.body,{childList:true,subtree:true});
 new MutationObserver(bald).observe(G,{attributes:true,attributeFilter:['class']});
 let x0=null,y0=0,t0=0;
 G.addEventListener('pointerdown',e=>{finger=true;x0=e.clientX;y0=e.clientY;t0=Date.now();});
 G.addEventListener('pointermove',e=>{if(x0===null||G.classList.contains('hoch'))return;const dx=(e.clientX-x0)*(G.getBoundingClientRect().left<innerWidth/2?1:-1);if(dx>28&&Math.abs(e.clientY-y0)<40&&Date.now()-t0<400){x0=null;finger=false;G.click();}});
 const los=()=>{if(G.classList.contains('hoch'))setTimeout(()=>{wunsch=parseFloat(G.style.top);bald();},60);finger=false;x0=null;bald();};
 G.addEventListener('keydown',()=>setTimeout(()=>{if(!G.classList.contains('titel')){wunsch=parseFloat(G.style.top);bald();}},0));
 G.addEventListener('pointerup',los,true);G.addEventListener('pointercancel',los);
 bald();
})();
