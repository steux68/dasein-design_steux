/* 6.12.2026 Datenschutz sichtbar verlinken (UX-Pickle-Audit): Link am Seitenende öffnet das Impressum und springt zur Datenschutzerklärung */
(function(){
 var fin=document.querySelector('#legal .finm');if(!fin||fin.querySelector('.dslink'))return;
 var a=document.createElement('a');a.className='dslink todesk';a.href='#datenschutz';a.textContent='Datenschutz';
 fin.insertBefore(a,fin.querySelector('.todesk'));
 a.addEventListener('click',function(e){e.preventDefault();
  var b=document.querySelector('#legal .cvb.more[data-g="g-legal"]');if(b&&b.getAttribute('aria-expanded')!=='true')b.click();
  setTimeout(function(){var h=[].slice.call(document.querySelectorAll('#g-legal h4')).filter(function(x){return /^Datenschutz$/.test(x.textContent.trim())})[0];if(h)h.scrollIntoView({behavior:'smooth',block:'start'});},350);});
})();
