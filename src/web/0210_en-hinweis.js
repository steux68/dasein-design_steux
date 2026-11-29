(function(){var t;document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#ddlang button[data-l="en"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
 if(!t){t=document.createElement('div');t.className='enT';t.setAttribute('role','status');t.textContent='English version coming soon';document.body.appendChild(t);}
 var r=b.getBoundingClientRect();t.style.top=(r.bottom+6)+'px';t.style.right=Math.max(8,innerWidth-r.right-4)+'px';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},2600);},true);})();
