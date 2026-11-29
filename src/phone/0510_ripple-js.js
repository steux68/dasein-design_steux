(function(){
/* Tipp-Welle: schwarzer Punkt + graue Ringe, folgt dem Finger ein Stück */
var rp=null,rx=0,ry=0;
addEventListener("pointerdown",function(e){var r=document.createElement("div");r.className="rip";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.appendChild(r);rp=r;rx=e.clientX;ry=e.clientY;setTimeout(function(){r.remove();if(rp===r)rp=null},1400);},true);
function fol(x,y){if(!rp)return;var dx=Math.max(-70,Math.min(70,(x-rx)*.55)),dy=Math.max(-70,Math.min(70,(y-ry)*.55));rp.style.transform="translate("+dx+"px,"+dy+"px)";}
addEventListener("touchmove",function(e){var t=e.touches[0];if(t)fol(t.clientX,t.clientY)},{passive:true,capture:true});
addEventListener("mousemove",function(e){if(e.buttons)fol(e.clientX,e.clientY)},true);
})();