/* Website-Umbau „Lesbares Raster“ (29.11.2026): Menü, Klappkarten, Lebensläufe, Impressum */
(function(){
  const $=id=>document.getElementById(id), sc=$('scroller');
  /* Menü: Beschriftung in den Knöpfen (echte Schriftgröße, App-Farben per CSS) */
  const N={services:['über uns','01'],projects:['projekte','02'],downloads:['downloads & links','03'],contact:['kontakt','04']};
  document.querySelectorAll('.hot.tab').forEach(t=>{ const k=t.getAttribute('href').slice(1); if(!N[k]||t.querySelector('.tl')) return;
    const s=document.createElement('span'); s.className='tl'; s.innerHTML=N[k][0].replace('&','&amp;')+'<small>['+N[k][1]+']</small>'; t.appendChild(s); t.dataset.k=k; });
  /* Klappkarten: Maus darüber klappt auf (CSS); Tipp/Enter schaltet um */
  document.querySelectorAll('.kk').forEach(k=>{
    const set=on=>{ k.classList.toggle('on',on); k.setAttribute('aria-expanded',String(on)); };
    k.addEventListener('click',e=>{ if(e.target.closest('a')) return; const on=!k.classList.contains('on'); document.querySelectorAll('.kk.on').forEach(x=>{ x.classList.remove('on'); x.setAttribute('aria-expanded','false'); }); set(on); });
    k.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); k.click(); } if(e.key==='Escape') set(false); });
    k.addEventListener('mouseleave',()=>set(false));
  });
  document.addEventListener('click',e=>{ if(!e.target.closest('.kk')) document.querySelectorAll('.kk.on').forEach(x=>{ x.classList.remove('on'); x.setAttribute('aria-expanded','false'); }); });
  /* Lebenslauf & Impressum auf- und zuklappen */
  const tog=(b,box)=>{ if(!b||!box) return; b.addEventListener('click',()=>{ const on=b.getAttribute('aria-expanded')!=='true'; b.setAttribute('aria-expanded',String(on)); box.hidden=!on;
    document.querySelectorAll('.cvx').forEach(c=>c.classList.toggle('open',!!c.querySelector('.mo[aria-expanded="true"]'))); }); };
  document.querySelectorAll('.dcvn').forEach(b=>tog(b,$('cvm'+b.dataset.k)));
  tog($('dimp'),$('impmore'));
  /* beim Verlassen der Seite klappt alles wieder zu */
  document.addEventListener('pagechange',e=>{
    if(e.detail!=='services') document.querySelectorAll('.dcvn[aria-expanded="true"]').forEach(b=>b.click());
    if(e.detail!=='contact'){ const b=$('dimp'); if(b&&b.getAttribute('aria-expanded')==='true') b.click(); }
  });
  /* [Impressum] & § von überall: zum Kontakt, Impressum auf */
  const openImp=()=>{ const b=$('dimp'), h=$('impressum'); if(b&&b.getAttribute('aria-expanded')!=='true') b.click();
    if(h&&sc) sc.scrollTo({top:Math.max(0,h.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-60),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); };
  document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('[data-imp],.impb2'); if(!a) return; e.preventDefault(); e.stopImmediatePropagation(); setTimeout(openImp,30); },true);
  window.ddOpenImp=openImp;
})();
