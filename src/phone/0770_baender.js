/* Bänder: Schrift füllt die Bandhöhe, lange Titel schmaler gestaucht, erster Buchstabe bündig links, Umlaute als Punkte in Bandfarbe über dem Band */
(function(){/* gleiche Bandgröße in allen drei Apps: Größe so, dass das längste Wort aller Apps (und jedes sichtbare Band) gerade passt; nichts wird gestaucht */
const NAMES=['GRAMMATIK','TESTS','GRAMMATIKWÖRTER','REDEWENDUNGEN','GESCHICHTE','HILFSMITTEL','ZITATE','IMPRESSUM','DRESSURAUFGABEN','PFERDEWISSEN','MATERIAL & LINKS','ÜBER UNS','LEISTUNGEN','PROJEKTE','DOWNLOADS','KONTAKT'];
function BH(W){const cx=document.createElement('canvas').getContext('2d');cx.font='600 100px DdBand,Carlito,sans-serif';const all=NAMES.concat([...document.querySelectorAll('.secH')].map(x=>(x.dataset.t||x.dataset.bt||x.textContent||'').toUpperCase()));let m=0;all.forEach(n=>{m=Math.max(m,cx.measureText(n).width/100+n.length*.02);});return Math.min(34,W*.985/m/1.4286);}
let busy=false,ro=null,mo=null;
 function fit(){if(busy)return;busy=true;document.querySelectorAll('h2.secH').forEach(h=>{
  if(!h.querySelector(':scope>span.bt')){const t=h.textContent;h.dataset.bt=t;h.setAttribute('aria-label',t);h.innerHTML='<span class="bt">'+t.replace(/&/g,'&amp;').replace(/[äöüÄÖÜ]/g,m=>'<span class="u">'+({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})[m]+'</span>')+'</span>';}
  if(!h.clientWidth)return;
  const sp=h.querySelector(':scope>span.bt');h.style.setProperty('--bh',BH(h.clientWidth).toFixed(2)+'px');sp.style.transform='none';sp.style.marginLeft='0';const k=1;
  const cs=getComputedStyle(h),F4=parseFloat(cs.fontSize)*4,cv=document.createElement('canvas');cv.width=Math.ceil(F4*1.5);cv.height=Math.ceil(F4*1.6);const c2=cv.getContext('2d');c2.font='600 '+F4+'px '+cs.fontFamily;c2.fillStyle='#000';c2.fillText(h.dataset.bt.charAt(0).toUpperCase(),40,F4*1.2);
  const id=c2.getImageData(0,0,cv.width,cv.height).data;let x0=cv.width;for(let y=0;y<cv.height;y+=2){for(let x=0;x<x0;x++){if(id[(y*cv.width+x)*4+3]>128){x0=x;break;}}}
  sp.style.marginLeft=(-1-((x0-40)/4)*k).toFixed(2)+'px';sp.style.position='relative';sp.style.top='-.041em';});
  busy=false;
  if(window.ResizeObserver&&!ro)ro=new ResizeObserver(()=>fit());
  if(!mo)mo=new MutationObserver(()=>fit());
  document.querySelectorAll('h2.secH').forEach(h=>{if(!h._bo){h._bo=1;if(ro)ro.observe(h);mo.observe(h,{childList:true});}});}
 window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);setTimeout(fit,300);setTimeout(fit,1500);setTimeout(fit,3500);})();
