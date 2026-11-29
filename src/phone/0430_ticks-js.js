(function(){var q=function(s){return document.querySelector(s)};
function vis(e){return e&&e.offsetParent!==null&&e.getBoundingClientRect().height>0;}
function place(){var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b||document.body.classList.contains('tabs'))return;
 if(!m){m=document.createElement('i');m.className='tk m';(t.parentNode).appendChild(m);}
 var off=function(e){return getComputedStyle(e).position==='fixed'?0:(e.offsetParent?e.offsetParent.getBoundingClientRect().top:0);};
 var tbs=[].filter.call(document.querySelectorAll('.titlebar'),vis),hl;
 if(tbs.length)hl=tbs[0].getBoundingClientRect().bottom;else{var hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));hl=isNaN(hd)?null:hd;}
 var bars=[].filter.call(document.querySelectorAll('.hb,.pbar'),vis),last=bars[bars.length-1],hs=document.getElementById('hscroll');
 function set(e,top,h){if(top===null){e.style.removeProperty('top');e.style.removeProperty('height');e.style.removeProperty('bottom');return;}e.style.setProperty('top',(Math.round((top-off(e))*3)/3)+'px','important');e.style.setProperty('bottom','auto','important');e.style.setProperty('height',h+'px','important');e.style.setProperty('display','block','important');}
 if(hl!==null)set(t,hl,11);
 set(m,innerHeight/2-5.5,11);
 var bl=null;bars.forEach(function(x){var l=x.getBoundingClientRect().left;if(bl===null||l<bl)bl=l;});if(bl!==null)document.documentElement.style.setProperty('--tw',Math.max(4,Math.round(bl-8))+'px');if(last){var rh=Math.round(last.getBoundingClientRect().height),bt=hs&&vis(hs)&&!last.classList.contains('pbar')?hs.getBoundingClientRect().bottom:innerHeight-(parseFloat(getComputedStyle(last).bottom)||0);set(b,bt-11,11);}else set(b,null);}
place();addEventListener('resize',place);setInterval(place,600);
})();