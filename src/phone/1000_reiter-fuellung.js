/* 23.12.2026: gehört zu 1000_reiter-fuellung.css. Grenzen wie spy() in 0670_tableiste.js: ein Kapitel beginnt 90 px unter der Kopfzeile, ein Tipp landet genau unter ihr. */
(function(){
 const nav=document.querySelector('nav.tabA'),hd=document.querySelector('header');if(!nav||!hd)return;
 const K=[...nav.querySelectorAll('button')],S=K.map(b=>document.getElementById(b.dataset.k));if(S.some(s=>!s))return;
 let raf=0;
 function stand(){raf=0;const w=document.getElementById('wonder');if(w&&!w.hidden)return;
  const i=K.findIndex(b=>b.getAttribute('aria-current')==='page');if(i<0)return;
  const y=scrollY,kopf=hd.getBoundingClientRect().bottom,max=document.documentElement.scrollHeight-innerHeight,an=s=>s.getBoundingClientRect().top+y-kopf;
  const a=an(S[i]),e=i<S.length-1?Math.min(an(S[i+1])-90,max-4):max;
  /* kurzes letztes Kapitel: es kommt nie bis unter die Kopfzeile, also ab dort zählen, wo der Reiter wechselt */
  const v=a<e-90?a:a-90,p=e>v?Math.max(0,Math.min(1,(y-v)/(e-v))):1;
  K[i].style.setProperty('--p',(p*100).toFixed(1));}
 const req=()=>{if(!raf)raf=requestAnimationFrame(stand);};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
 new MutationObserver(req).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current','hidden']});
 if(window.ResizeObserver){const ro=new ResizeObserver(req);S.forEach(s=>ro.observe(s));}
 req();
})();
