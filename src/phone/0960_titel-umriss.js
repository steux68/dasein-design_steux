/* 19.12.2026 PROBE: Umriss-Titel als SVG-Text (gepunktete Kontur geht nur als SVG-Strich). Lesetext bleibt im aria-label. */
(function(){const N='http://www.w3.org/2000/svg';
 function um(h){const b=h.querySelector(':scope>span.bt');if(!b||h.querySelector(':scope>svg.umr'))return;
  const s=document.createElementNS(N,'svg'),t=document.createElementNS(N,'text');s.setAttribute('class','umr');s.setAttribute('aria-hidden','true');
  t.setAttribute('y','.89em');t.textContent=(h.dataset.bt||'').toUpperCase();s.appendChild(t);h.appendChild(s);h.classList.add('um');
  /* bündig an der linken Linie: 0770_baender.js misst den leeren Rand des ersten Buchstabens (margin-left), + halbe Punktbreite */
  const x=()=>t.setAttribute('x',((parseFloat(b.style.marginLeft)||0)+.6).toFixed(2));x();new MutationObserver(x).observe(b,{attributes:true,attributeFilter:['style']});}
 document.querySelectorAll('h2.secH').forEach(h=>{um(h);new MutationObserver(()=>um(h)).observe(h,{childList:true});});
})();
