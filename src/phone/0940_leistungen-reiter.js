/* 18.12.2026 Leistungen-Reiter: Tippen wählt, Pfeiltasten wechseln */
(function(){const w=document.querySelector('.lsr');if(!w)return;
const t=[...w.querySelectorAll('[role=tab]')],p=[...w.querySelectorAll('[role=tabpanel]')];
function on(i,f){t.forEach((b,k)=>{const a=k===i;b.setAttribute('aria-selected',a?'true':'false');b.tabIndex=a?0:-1;p[k].classList.toggle('aus',!a);p[k].setAttribute('aria-hidden',a?'false':'true')});w.dataset.on=String(i+1);if(f)t[i].focus();}
t.forEach((b,k)=>{b.addEventListener('click',()=>on(k));
 b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();on((k+d+t.length)%t.length,1);}});});
on(0);})();
