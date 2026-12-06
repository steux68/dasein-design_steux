/* Titelfarbe je Sektion: setzt data-bk (us/pr/dl/ko) an jede .rz h3; das Impressum bleibt grau */
(function(){
 function key(h){const c=h.closest('[class*="rz-"]');const m=c&&/rz-(us|pr|dl|ko)/.exec(c.className);return m?m[1]:'';}
 function mark(){document.querySelectorAll('.rz h3').forEach(h=>{const k=key(h);if(k&&h.id!=='impressum')h.dataset.bk=k;});}
 mark();document.addEventListener('DOMContentLoaded',mark);setTimeout(mark,300);setTimeout(mark,1500);
})();
