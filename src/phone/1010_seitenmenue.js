/* Seitenmenü „Übersicht“ (23.12.2026, Steuart), gleich in PASSAGE & dasein-App; Vorbild DOCH! 2560/2561.
   Lasche antippen = Menü gleitet von ihrer Seite herein; lange drücken = verschieben, wird gemerkt.
   Kein Wischen am Rand (Zurück-Geste & Kurzwahl-Programme). Was im Menü steht, sagt die App: seitenMenue({…}), siehe nächster Teil. */
window.seitenMenue=function(A){
"use strict";
const NAV=document.querySelector("nav.tabA");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PF='<svg class="bmw2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
const Z=[];
let h='<i class="bmr l"></i><i class="bmr r"></i><i class="bmq"></i><div class="bmk"><button type="button" id="bmX" aria-label="Schließen">×</button><span>Übersicht</span></div><div class="bmb"><button type="button" class="bmw" aria-label="'+esc(A.name)+' zur Titelseite" data-z="'+(Z.push(A.start)-1)+'"><span class="bmlogo">'+A.logo()+'</span><small>zur Titelseite</small></button><ol class="bma">';
A.kapitel().forEach(([k,n,L])=>{const ic=A.zeichen?{outerHTML:A.zeichen(k)}:NAV.querySelector('button[data-k="'+k+'"] svg').cloneNode(true);if(!A.zeichen)ic.removeAttribute("class");
 h+='<li data-k="'+k+'"><button type="button" class="bmv" aria-expanded="false"><span class="bmic">'+ic.outerHTML+'</span><b>'+esc(n)+'</b>'+PF+'</button><div class="bmi" hidden>'+
  L.map(([t,f])=>'<button type="button" class="bmt" data-z="'+(Z.push(f)-1)+'">'+esc(t)+'</button>').join("")+'</div></li>';});
h+='</ol></div>';
const S=document.createElement("div"),P=document.createElement("div"),G=document.createElement("button");
S.id="bmS";P.id="bmP";P.setAttribute("role","dialog");P.setAttribute("aria-modal","true");P.setAttribute("aria-label","Übersicht");P.innerHTML=h;
G.id="bmG";G.type="button";G.className="weg";G.setAttribute("aria-label","Übersicht öffnen (lange drücken: verschieben)");
/* Streifen 7 px: vom Bildschirmrand genau bis zur gestrichelten Rahmenlinie */
G.innerHTML='<svg viewBox="0 0 30 72" aria-hidden="true"><path class="d" d="M7 .5L16 36L7 71.5"/><path class="s" d="M0 0H7V72H0Z"/></svg>';
document.body.append(G,S,P);
const B=P.querySelector(".bmb"),ruhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ---------- Aufklappen: immer nur ein Kapitel ---------- */
const nur=b=>P.querySelectorAll(".bmv").forEach(x=>{x.setAttribute("aria-expanded",String(x===b));x.nextElementSibling.hidden=x!==b;});
const klapp=b=>{const an=b.getAttribute("aria-expanded")!=="true";nur(an?b:null);if(!an)return;const o=B.getBoundingClientRect(),l=b.closest("li").getBoundingClientRect();
 if(l.top<o.top||l.bottom>o.bottom)B.scrollTo({top:B.scrollTop+l.top-o.top-4,behavior:ruhig()?"auto":"smooth"});};
/* ---------- Wo bin ich? A.hier() gibt [Kapitel, Zeile] ---------- */
function hier(){const [k,i]=A.hier();P.querySelectorAll(".bmt.on").forEach(x=>{x.classList.remove("on");x.removeAttribute("aria-current");});B.scrollTop=0;
 const li=k&&P.querySelector('li[data-k="'+k+'"]');nur(li?li.querySelector(".bmv"):null);if(!li)return;
 const e=li.querySelectorAll(".bmt")[i];if(!e)return;e.classList.add("on");e.setAttribute("aria-current","page");
 const o=B.getBoundingClientRect(),r=e.getBoundingClientRect();if(r.bottom>o.bottom)B.scrollTop=li.getBoundingClientRect().top-o.top-4;}
/* ---------- Auf & zu ---------- */
let auf=false,ort={s:"l",y:.6};const W=()=>P.offsetWidth,V=()=>ort.s==="l"?-1:1;
try{const o=JSON.parse(localStorage.getItem(A.merk));if(o&&(o.s==="l"||o.s==="r")&&o.y>=0&&o.y<=1)ort=o;}catch(e){}
const merken=()=>{try{localStorage.setItem(A.merk,JSON.stringify(ort));}catch(e){}};
const OBEN=68,UNTEN=()=>innerHeight-84-72;
const lage=(x,sanft)=>{P.classList.toggle("sanft",!!sanft);S.classList.toggle("sanft",!!sanft);P.style.transform="translateX("+V()*x+"px)";S.style.opacity=String(Math.max(0,1-x/W()));};
function platz(){const l=ort.s==="l",w=document.documentElement.clientWidth;G.classList.toggle("li",l);P.classList.toggle("li",l);G.style.left=l?"0px":(w-44)+"px";G.style.top=Math.round(Math.min(UNTEN(),Math.max(OBEN,ort.y*innerHeight)))+"px";if(!auf)lage(W()*1.05,false);}
const still=an=>{[...document.body.children].forEach(e=>{if(e!==P&&e!==S&&e!==G&&!/^(SCRIPT|STYLE)$/.test(e.tagName))e.inert=an;});};
function oeffne(){if(!auf)hier();auf=true;P.classList.add("an");S.classList.add("an");P.offsetWidth;lage(0,true);G.classList.add("weg");still(true);P.querySelector("#bmX").focus({preventScroll:true});if(window.AppBack)AppBack.sync();}
function schliesse(){auf=false;lage(W()*1.05,true);P.classList.remove("an");S.classList.remove("an");still(false);if(P.contains(document.activeElement))document.activeElement.blur();griff();if(window.AppBack)AppBack.sync();}
window.bmAuf=()=>auf;window.bmZu=schliesse;
/* Erst wenn der Verlaufs-Eintrag des Menüs weg ist, weitergehen (sonst löscht history.go den neuen Schritt) */
const tiefe=()=>{try{return (history.state&&history.state.cj)||0;}catch(e){return 0;}};
function dann(f,n0){const t0=Date.now();(function w(){if(tiefe()<n0||Date.now()-t0>900)setTimeout(f,40);else setTimeout(w,30);})();}
S.addEventListener("click",schliesse);
addEventListener("keydown",e=>{if(auf&&e.key==="Escape"){e.stopPropagation();e.preventDefault();schliesse();}},true);
P.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="bmX")return schliesse();
 if(b.classList.contains("bmv"))return klapp(b);
 if(b.dataset.z===undefined)return;
 const n=tiefe(),da=b.classList.contains("on")&&A.innen();schliesse();if(da)return;
 const f=Z[+b.dataset.z];n?dann(()=>A.raus(f),n):setTimeout(()=>A.raus(f),40);});
/* Wischen im Menü darf die Seite darunter nicht umblättern */
[P,S,G].forEach(e=>["touchstart","touchmove","touchend"].forEach(t=>e.addEventListener(t,x=>x.stopPropagation(),{passive:true})));
/* ---------- Menü zurückschieben ---------- */
let kl=0,kl2=0;
[P,S].forEach(el=>{let x0=null,y0,t0,an=false;
 el.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;t0=Date.now();an=false;});
 el.addEventListener("pointermove",e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;
  if(!an){if(Math.abs(dx)<8||Math.abs(dx)<1.5*Math.abs(dy))return;an=true;try{el.setPointerCapture(e.pointerId);}catch(x){}}
  lage(Math.max(0,V()*dx),false);});
 const fertig=(e,ab)=>{if(x0===null)return;const dx=ab?0:V()*(e.clientX-x0),v=dx/Math.max(1,Date.now()-t0);x0=null;if(an){kl=Date.now();dx>70||v>.4?schliesse():oeffne();}};
 el.addEventListener("pointerup",e=>fertig(e));el.addEventListener("pointercancel",e=>fertig(e,true));
 el.addEventListener("click",e=>{if(Date.now()-kl<350){e.stopImmediatePropagation();e.preventDefault();}},true);});
/* ---------- Lasche: lange drücken (0,45 s) hebt sie an, dann folgt sie dem Finger; beim Loslassen an den näheren Rand ---------- */
{let x0=null,y0=0,t=0,los=false;
 const ende=()=>{clearTimeout(t);x0=null;if(!los)return;los=false;kl2=Date.now();const b=G.getBoundingClientRect();ort={s:b.left+22<innerWidth/2?"l":"r",y:Math.min(1,Math.max(0,b.top/innerHeight))};G.classList.remove("hoch");platz();merken();griff();};
 G.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;los=false;try{G.setPointerCapture(e.pointerId);}catch(x){}
  t=setTimeout(()=>{los=true;G.classList.add("hoch");try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}},450);});
 G.addEventListener("pointermove",e=>{if(x0===null)return;if(!los){if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)clearTimeout(t);return;}
  G.style.left=Math.min(innerWidth-44,Math.max(0,e.clientX-22))+"px";G.style.top=Math.min(UNTEN(),Math.max(OBEN,e.clientY-36))+"px";});
 G.addEventListener("pointerup",ende);G.addEventListener("pointercancel",ende);
 G.addEventListener("contextmenu",e=>e.preventDefault());
 G.addEventListener("keydown",e=>{const d={ArrowUp:-.05,ArrowDown:.05}[e.key];if(d)ort.y=Math.min(1,Math.max(0,ort.y+d));else if(e.key==="ArrowLeft")ort.s="l";else if(e.key==="ArrowRight")ort.s="r";else return;e.preventDefault();platz();merken();});}
G.addEventListener("click",()=>{if(Date.now()-kl2>350)oeffne();});
/* ---------- Lasche immer da, nur nicht unter Pop-ups; rechts auch nicht auf der Titelseite (Impressum) ---------- */
function griff(){G.classList.toggle("titel",!!A.titel());G.classList.toggle("weg",auf||A.popup()||(ort.s==="r"&&A.titel()));}
platz();addEventListener("resize",platz);griff();setInterval(griff,300);
};
