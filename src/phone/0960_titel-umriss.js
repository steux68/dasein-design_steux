/* 19.12.2026 PROBE: Umriss-Titel als SVG-Text (gepunktete Kontur geht nur als SVG-Strich). Lesetext bleibt im aria-label. */
(function(){const N='http://www.w3.org/2000/svg';
 function um(h){const b=h.querySelector(':scope>span.bt');if(!b||h.querySelector(':scope>svg.umr'))return;
  const s=document.createElementNS(N,'svg'),t=document.createElementNS(N,'text');s.setAttribute('class','umr');s.setAttribute('aria-hidden','true');
  t.setAttribute('y','.89em');t.textContent=(h.dataset.bt||'').toUpperCase();s.appendChild(t);h.appendChild(s);h.classList.add('um');
  /* bündig an der linken Linie: 0770_baender.js misst den leeren Rand des ersten Buchstabens (margin-left), + halbe Punktbreite */
  const x=()=>t.setAttribute('x',((parseFloat(b.style.marginLeft)||0)+.6).toFixed(2));x();new MutationObserver(x).observe(b,{attributes:true,attributeFilter:['style']});}
 document.querySelectorAll('h2.secH').forEach(h=>{um(h);new MutationObserver(()=>um(h)).observe(h,{childList:true});});
 /* Fassung mit Bewegung: nur mit ?anim in der Adresse (Probe). Titel gleitet unter dem Schatten des Kapitels darüber herein, jedes Mal wenn er ins Bild kommt. */
 if(/[?&]anim/.test(location.search)&&'IntersectionObserver' in window){document.documentElement.classList.add('anim');
  const io=new IntersectionObserver(es=>es.forEach(e=>{const h=e.target;
   if(e.isIntersecting){const sec=h.closest('section');let pv=sec&&sec.previousElementSibling;while(pv&&!pv.matches('section.pg'))pv=pv.previousElementSibling;const up=pv?Math.max(0,h.getBoundingClientRect().top-pv.getBoundingClientRect().bottom):30;
    h.style.setProperty('--up',up.toFixed(1)+'px');h.style.setProperty('--dy',(-(up+h.offsetHeight+6)).toFixed(1)+'px');requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('in')));}
   else h.classList.remove('in');}),{threshold:.5});
  document.querySelectorAll('h2.secH').forEach(h=>io.observe(h));}
})();
