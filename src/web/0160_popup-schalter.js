/* 23 Oct: with the project pop-up open, a click on the work / wonder switch or a tab closes it and does that too */
(function(){ const lb=document.getElementById('lb'); if(!lb) return;
  lb.addEventListener('click',e=>{ if(e.target.closest('#lbp')) return; const x=e.clientX, y=e.clientY;
    requestAnimationFrame(()=>{ if(lb.open) return; const el=document.elementFromPoint(x,y), t=el&&el.closest('#dwsw,.hot.tab'); if(t) t.click(); }); });
})();