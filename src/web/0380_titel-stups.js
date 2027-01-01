/* 01.01.2027 (Steuart): das Grau im Titel sinkt einmal 5 px & kommt zurück, wie in den Apps (src/phone/0990_titel-stups.js). Hier scrollt #scroller. */
(function(){
 const sc=document.getElementById('scroller'),H=[...document.querySelectorAll('.rz h3')],mq=matchMedia('(prefers-reduced-motion: reduce)');if(!sc)return;
 const F='600 35px "Barlow Semi Condensed",Carlito,sans-serif',cx=document.createElement('canvas').getContext('2d');
 H.forEach(h=>{const u=h.querySelector(':scope>svg.umr');if(!u)return;u.querySelector('text').setAttribute('y','.89em');
  const g=u.cloneNode(true);g.setAttribute('class','umf');h.insertBefore(g,u);});
 /* erster Buchstabe bündig an der linken Kante */
 const kante=()=>{cx.font=F;H.forEach(h=>h.querySelectorAll('svg text').forEach(t=>t.setAttribute('x',(cx.measureText(t.textContent.charAt(0)).actualBoundingBoxLeft+.6).toFixed(2))));};
 kante();if(document.fonts)document.fonts.load(F).then(kante,()=>{});
 const scharf=new Set();let sprung=0,wart=0,ruhe=0;
 const aus=()=>document.getElementById('dwsw').getAttribute('aria-pressed')==='true';
 function stups(h){const g=h&&h.querySelector('svg.umf');if(!g||!g.animate||mq.matches||aus())return;
  g.animate([{transform:'translateY(0)',easing:'ease-out'},{transform:'translateY(5px)',offset:.35,easing:'ease-in-out'},{transform:'translateY(0)'}],{duration:420});}
 function schau(){if(mq.matches||aus())return;const r=sc.getBoundingClientRect(),P=r.top+r.height*.41;
  H.forEach(h=>{const y=h.getBoundingClientRect().top;if(y>P+4)scharf.add(h);else if(scharf.has(h)){scharf.delete(h);if(!sprung&&Date.now()>ruhe&&y>r.top)stups(h);}});}
 /* Tipp auf das Menü: erst wenn die Seite angekommen ist */
 document.querySelectorAll('.hot.tab').forEach(t=>t.addEventListener('click',()=>{if(mq.matches)return;const s=sprung=Date.now();ruhe=s+1500;clearInterval(wart);let still=0,y0=-1;
  wart=setInterval(()=>{const y=sc.scrollTop;still=y===y0?still+1:0;y0=y;const d=Date.now()-s;if((d>250&&still>1)||d>1800){clearInterval(wart);sprung=0;stups(document.querySelector(t.getAttribute('href')+' .rz h3'));}},50);}));
 sc.addEventListener('scroll',schau,{passive:true});schau();
})();
