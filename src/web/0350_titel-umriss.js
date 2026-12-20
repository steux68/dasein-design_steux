/* 20.12.2026: Umriss-Titel für die Website (wie src/phone/0960_titel-umriss.js). */
(function(){const N='http://www.w3.org/2000/svg';
 document.querySelectorAll('.rz h3').forEach(h=>{if(h.querySelector(':scope>svg.umr'))return;
  const s=document.createElementNS(N,'svg'),t=document.createElementNS(N,'text');s.setAttribute('class','umr');s.setAttribute('aria-hidden','true');
  t.setAttribute('x','.6');t.setAttribute('y','.86em');t.textContent=h.textContent.trim().toUpperCase();s.appendChild(t);h.appendChild(s);});
})();
