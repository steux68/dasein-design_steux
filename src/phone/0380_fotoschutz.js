/* no right-click / long-press menu and no dragging on pictures (24 Oct) - the link logos keep their menu */
(function(){ const ph=e=>{ const im=e.target.closest&&e.target.closest('img'); return im&&!im.closest('a[href^="http"]'); };
  document.addEventListener('contextmenu',e=>{ if(ph(e)) e.preventDefault(); },true);
  document.addEventListener('dragstart',e=>{ if(e.target.closest&&e.target.closest('img')) e.preventDefault(); },true); })();