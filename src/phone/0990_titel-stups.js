/* 22.12.2026, Nacht (Steuart): das Grau im Kapiteltitel sinkt einmal 5 px & kommt zurück, wie in DOCH! (2530) & PASSAGE (1490_kapitel-stand.js).
   Hier scrollt das Fenster. Die gepunktete Hülle (.umr aus 0960) bleibt stehen, das Grau (.umf) liegt darunter. */
(function(){
 const nav=document.querySelector('nav.tabA'),hd=document.querySelector('header');if(!nav||!hd)return;
 const H=[...document.querySelectorAll('main>section.pg h2.secH')],mq=matchMedia('(prefers-reduced-motion: reduce)');
 function grau(h){const u=h.querySelector(':scope>svg.umr');if(!u)return null;let g=h.querySelector(':scope>svg.umf');
  if(!g){g=u.cloneNode(true);g.setAttribute('class','umf');h.insertBefore(g,u);}
  const a=u.querySelector('text'),b=g.querySelector('text');if(b.getAttribute('x')!==a.getAttribute('x'))b.setAttribute('x',a.getAttribute('x'));if(b.textContent!==a.textContent)b.textContent=a.textContent;return g;}
 H.forEach(h=>{grau(h);new MutationObserver(()=>grau(h)).observe(h,{childList:true,subtree:true,attributes:true,attributeFilter:['x']});});
 const scharf=new Set(),TIEF=5,ZEIT=420;let sprung=0,wart=0,ruhe=0;/* ruhe: nach einem Tipp rücken Bilder noch nach, nicht doppelt bewegen */
 const oben=()=>hd.getBoundingClientRect().bottom,hoch=()=>nav.getBoundingClientRect().top-oben(),
  /* Höhe, auf der es passiert; das letzte Kapitel kommt nie so weit hinauf & bewegt sich deshalb tiefer */
  halt=h=>{const e=h.getBoundingClientRect().top-(document.documentElement.scrollHeight-innerHeight-scrollY);return Math.round(Math.min(oben()+hoch()-60,Math.max(oben()+hoch()*.41,e+hoch()*.2)));};
 const aus=()=>{const w=document.getElementById('wonder');return nav.hidden||!!(w&&!w.hidden);};
 function stups(h){const g=h&&grau(h);if(!g||!g.animate||mq.matches||aus())return;
  g.animate([{transform:'translateY(0)',easing:'ease-out'},{transform:'translateY('+TIEF+'px)',offset:.35,easing:'ease-in-out'},{transform:'translateY(0)'}],{duration:ZEIT});}
 function schau(){if(mq.matches||aus())return;
  H.forEach(h=>{const y=h.getBoundingClientRect().top,P=halt(h);
   if(y>P+4)scharf.add(h);
   else if(scharf.has(h)){scharf.delete(h);if(!sprung&&Date.now()>ruhe&&y>P-hoch()*.33)stups(h);}});}
 /* Tipp auf den Reiter: erst wenn die Seite angekommen ist */
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||mq.matches)return;const s=sprung=Date.now();ruhe=s+1500;clearInterval(wart);let still=0,y0=-1;
  wart=setInterval(()=>{const y=scrollY;still=y===y0?still+1:0;y0=y;const t=Date.now()-s;
   if((t>250&&still>1)||t>1500){clearInterval(wart);sprung=0;stups(document.querySelector('#'+b.dataset.k+' h2.secH'));}},50);});
 addEventListener('scroll',schau,{passive:true});schau();
})();
