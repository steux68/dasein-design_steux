/* Bänder: Schrift füllt die Bandhöhe, lange Titel schmaler gestaucht, erster Buchstabe bündig links, Umlaute als Punkte in Bandfarbe über dem Band */
(function(){let busy=false,ro=null,mo=null;
 function key(h){const c=h.closest('[class*="rz-"]');const m=c&&/rz-(us|pr|dl|ko)/.exec(c.className);return m?m[1]:'';}
 function fit(){if(busy)return;busy=true;document.querySelectorAll('.rz h3').forEach(h=>{
  if(!h.querySelector(':scope>span.bt')){const t=h.textContent;h.dataset.bt=t;h.setAttribute('aria-label',t);const k=key(h);if(k&&h.id!=='impressum')h.dataset.bk=k;h.innerHTML='<span class="bt">'+t.replace(/&/g,'&amp;').replace(/[äöüÄÖÜ]/g,m=>'<span class="u">'+({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})[m]+'</span>')+'</span>';}
  if(!h.clientWidth)return;
  const sp=h.querySelector(':scope>span.bt');sp.style.transform='none';sp.style.marginLeft='0';const w=sp.offsetWidth,av=h.clientWidth*.96,k=w>av?av/w:1;
  sp.style.transform=k<1?'scaleX('+k.toFixed(3)+')':'none';
  const cs=getComputedStyle(h),F4=parseFloat(cs.fontSize)*4,cv=document.createElement('canvas');cv.width=Math.ceil(F4*1.5);cv.height=Math.ceil(F4*1.6);const c2=cv.getContext('2d');c2.font=cs.fontWeight+' '+F4+'px '+cs.fontFamily;c2.fillStyle='#000';c2.fillText(h.dataset.bt.charAt(0).toUpperCase(),40,F4*1.2);
  const id=c2.getImageData(0,0,cv.width,cv.height).data;let x0=cv.width;for(let y=0;y<cv.height;y+=2){for(let x=0;x<x0;x++){if(id[(y*cv.width+x)*4+3]>128){x0=x;break;}}}
  sp.style.marginLeft=(-0.3-((x0-40)/4)*k).toFixed(2)+'px';});
  busy=false;
  if(window.ResizeObserver&&!ro)ro=new ResizeObserver(()=>fit());
  if(!mo)mo=new MutationObserver(()=>fit());
  document.querySelectorAll('.rz h3').forEach(h=>{if(!h._bo){h._bo=1;if(ro)ro.observe(h);mo.observe(h,{childList:true});}});}
 window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);setTimeout(fit,300);setTimeout(fit,1500);setTimeout(fit,3500);})();
