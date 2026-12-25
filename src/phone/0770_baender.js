/* Bänder: Schrift füllt die Bandhöhe, lange Titel schmaler gestaucht, erster Buchstabe bündig links, Umlaute als Punkte in Bandfarbe über dem Band */
(function(){/* gleiche Bandgröße in allen drei Apps: Größe so, dass das längste Wort aller Apps (und jedes sichtbare Band) gerade passt; nichts wird gestaucht */
const NAMES=['GRAMMATIK','TESTS','GRAMMATIKWÖRTER','REDEWENDUNGEN','GESCHICHTE','HILFSMITTEL','ZITATE','IMPRESSUM','DRESSURAUFGABEN','PFERDEWISSEN','MATERIAL & LINKS','ÜBER UNS','LEISTUNGEN','PROJEKTE','DOWNLOADS','KONTAKT'];
function BH(W){const cx=document.createElement('canvas').getContext('2d');cx.font='600 100px DdBand,Carlito,sans-serif';const all=NAMES.concat([...document.querySelectorAll('.secH')].map(x=>(x.dataset.t||x.dataset.bt||x.textContent||'').toUpperCase()));let m=0;all.forEach(n=>{m=Math.max(m,cx.measureText(n).width/100+n.length*.02);});return Math.min(34,(W-32)*1.01/m/1.4286);}
let busy=false,ro=null,mo=null;let capR=0;function CAP(){if(!capR){const m=document.createElement('canvas').getContext('2d');m.font='600 200px DdBand,Carlito,sans-serif';const t=m.measureText('H');capR=(t.actualBoundingBoxAscent||140)/200;if(capR<.5||capR>.9)capR=.7;}return capR;}
 function fit(){if(busy)return;busy=true;document.querySelectorAll('h2.secH').forEach(h=>{
  if(!h.querySelector(':scope>span.bt')){const t=h.textContent;h.dataset.bt=t;h.setAttribute('aria-label',t);h.innerHTML='<span class="bt">'+t.replace(/&/g,'&amp;').replace(/[äöüÄÖÜ]/g,m=>'<span class="u">'+({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})[m]+'</span>')+'</span>';}
  if(!h.clientWidth)return;
  const sp=h.querySelector(':scope>span.bt');const bh=BH(h.clientWidth);h.style.setProperty('--bh',bh.toFixed(2)+'px');h.style.setProperty('font-size',((bh-1.2)/CAP()).toFixed(3)+'px','important');sp.style.transform='none';sp.style.marginLeft='0';sp.style.top='0';sp.style.position='relative';const k=1;
  const cs=getComputedStyle(h),F4=parseFloat(cs.fontSize)*4,cv=document.createElement('canvas');cv.width=Math.ceil(F4*1.5);cv.height=Math.ceil(F4*1.6);const c2=cv.getContext('2d');c2.font='600 '+F4+'px '+cs.fontFamily;c2.fillStyle='#000';c2.fillText(h.dataset.bt.charAt(0).toUpperCase(),40,F4*1.2);
  const id=c2.getImageData(0,0,cv.width,cv.height).data;let x0=cv.width;for(let y=0;y<cv.height;y+=2){for(let x=0;x<x0;x++){if(id[(y*cv.width+x)*4+3]>128){x0=x;break;}}}
  sp.style.marginLeft=(0-((x0-40)/4)*k).toFixed(2)+'px';
  /* Grundlinie genau auf die Unterkante des Bands: gemessen statt geschätzt, damit der Text auf jedem Handy/Browser am Band klebt */
  let pr=sp.querySelector(':scope>i.bl');if(!pr){pr=document.createElement('i');pr.className='bl';pr.setAttribute('aria-hidden','true');pr.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';sp.appendChild(pr);}
  const hr=h.getBoundingClientRect(),dy=hr.top+h.offsetHeight-pr.getBoundingClientRect().bottom;sp.style.top=dy.toFixed(2)+'px';
  /* Umlautpunkte: in Bandfarbe knapp über der Bandkante */
  const u=sp.querySelector('.u');if(u){h.style.setProperty('--dy',(hr.top-u.getBoundingClientRect().top).toFixed(2)+'px');}});
  busy=false;
  if(window.ResizeObserver&&!ro)ro=new ResizeObserver(()=>fit());
  if(!mo)mo=new MutationObserver(()=>fit());
  document.querySelectorAll('h2.secH').forEach(h=>{if(!h._bo){h._bo=1;if(ro)ro.observe(h);mo.observe(h,{childList:true});}});}
 window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{capR=0;fit()});setTimeout(fit,300);setTimeout(fit,1500);setTimeout(fit,3500);})();
