/* contact + impressum (23 Oct): "full impressum" opens the whole text over the map; the § links open it from anywhere */
(function(){
  const fr=document.querySelector('#contact .frame'), b=document.getElementById('dimp'); if(!fr||!b) return;
  let here='', want=false;
  const set=on=>{ fr.classList.toggle('impo',on); document.documentElement.classList.toggle('impopen',on); b.setAttribute('aria-expanded',String(on));
    document.querySelectorAll('a.impl').forEach(a=>a.classList.toggle('cur',on)); };
  b.addEventListener('click',()=>set(!fr.classList.contains('impo')));
  document.addEventListener('pagechange',e=>{ here=e.detail; if(here==='contact'){ if(want){ want=false; set(true); } } else set(false); });
  document.addEventListener('click',e=>{ if(e.target.closest('[data-imp]')){ if(here==='contact') set(true); else want=true; } },true);
  if(window.ddImp) set(true);
})();