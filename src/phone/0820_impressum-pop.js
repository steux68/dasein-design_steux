/* 12.12.2026 Steuart: Impressum ist keine Seite am Ende mehr, sondern ein Fenster mit Standardkopf.
   Es öffnet über [Impressum] auf der Titelseite und über den Pin „§ impressum“. Inhalt: Logo, update, home, Impressum & Datenschutz, desktop version. */
(function(){
 const leg=document.getElementById('legal');if(!leg||document.getElementById('impPop'))return;
 const top=leg.querySelector('.ucrtop'),box=leg.querySelector('#g-legal'),fin=leg.querySelector('.fin'),more=leg.querySelector('.cvb.more');
 if(!box)return;
 const dlg=document.createElement('dialog');dlg.id='impPop';dlg.setAttribute('aria-label','Impressum');
 dlg.innerHTML='<div class="iph"><button type="button" class="ix" aria-label="close">×</button><b>Impressum</b></div><div class="ipb"></div>';
 const body=dlg.querySelector('.ipb');
 /* Titel steht im Kopf; alles ausgeklappt */
 const lab=box.querySelector('p.lab');if(lab)lab.remove();
 box.className='box legal';box.removeAttribute('style');['data-show','data-extra'].forEach(a=>box.removeAttribute(a));
 if(more)more.remove();
 if(top)body.appendChild(top);body.appendChild(box);if(fin)body.appendChild(fin);
 leg.remove();document.body.appendChild(dlg);
 dlg.querySelector('.ix').addEventListener('click',()=>dlg.close());
 window.openImpressum=function(){if(dlg.open)return;dlg.showModal();body.scrollTop=0;};
})();
