/* 6.12.2026 Auf breiten Bildschirmen (Desktop, Tablet) bleibt die App ein Handy-Streifen: die Seite leitet auf phone/rahmen.html um, das sie in einem 484 px breiten, zentrierten Rahmen zeigt (wie PASSAGE). Handys (kürzere Seite ≤ 600 px) bleiben unberührt. */
(function(){
 try{
  if(window.top!==window.self){document.addEventListener('DOMContentLoaded',function(){var a=document.querySelector('a.todesk[href*="index.html"]');if(a)a.target='_top';});return;}
  if(Math.min(innerWidth,innerHeight)<=600||Math.min(screen.width,screen.height)<=600)return;
  document.documentElement.style.visibility='hidden';
  location.replace('rahmen.html'+location.search+location.hash);
 }catch(e){}
})();
