/* info-credit: update + home */(function(){var u=document.getElementById('updbtn'),h=document.getElementById('homebtn');
if(u)u.onclick=function(){u.style.opacity='.5';location.replace(location.pathname+'?v='+Date.now());};
if(h)h.onclick=function(){scrollTo({top:0,behavior:'smooth'});};})();