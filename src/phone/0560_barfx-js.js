(function(){
var held=[],t0=0,stuck=new WeakMap(),scm=new WeakMap(),raf=0,ready=0;
function on(e){var b=e.target&&e.target.closest?e.target.closest(".hb"):null;if(!b)return;b.classList.remove("lock");b.classList.add("hold");held.push(b);t0=Date.now();}
function off(){var l=held;held=[];if(!l.length)return;var w=Math.max(0,170-(Date.now()-t0));setTimeout(function(){l.forEach(function(b){b.classList.remove("hold")})},w);}
document.addEventListener("touchstart",on,{passive:true,capture:true});
document.addEventListener("mousedown",on,true);
["touchend","touchcancel","mouseup","dragend","blur"].forEach(function(n){addEventListener(n,off,true)});
function scr(b){var c=scm.get(b);if(c!==undefined)return c;var e=b;c=null;while((e=e.parentElement)){var o=getComputedStyle(e).overflowY;if(o==="auto"||o==="scroll"){c=e;break}}scm.set(b,c);return c;}
function check(){raf=0;var bars=document.querySelectorAll(".hb"),i,b,r,c,ct,top,s;
 for(i=0;i<bars.length;i++){b=bars[i];r=b.getBoundingClientRect();c=scr(b);ct=c?c.getBoundingClientRect().top:0;top=parseFloat(getComputedStyle(b).top);if(isNaN(top))top=0;
  s=r.height>0&&r.top<=ct+top+1&&r.top>=ct-2;
  if(ready&&s&&stuck.get(b)===false&&!b.classList.contains("hold")){b.classList.remove("lock");void b.offsetWidth;b.classList.add("lock");(function(x){setTimeout(function(){x.classList.remove("lock")},700)})(b);}
  stuck.set(b,s);}
 ready=1;}
document.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(check)},{passive:true,capture:true});
setTimeout(check,300);
})();