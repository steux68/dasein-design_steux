
/* live map with the H pin; loaded last so it can never stop the page */
function initMap(){ try{
  const HOME=[48.211431,16.333964], el=document.getElementById('map');
  const map=L.map(el,{zoomControl:false,scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false,attributionControl:true});
  const home=a=>{ map.setView(HOME,17,{animate:false}); map.panBy([Math.min(110,el.clientWidth*.28),-30],{animate:false}); }; home();   /* pin left of centre so its address label fits */
  document.getElementById('zin').onclick=()=>map.zoomIn(); document.getElementById('zout').onclick=()=>map.zoomOut(); document.getElementById('zhome').onclick=()=>home();
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
  map.attributionControl.setPrefix(false);
  L.marker(HOME,{icon:L.divIcon({className:'',iconSize:[34,44],iconAnchor:[17,44],html:'<div class="pinH"><svg class="pinsvg" viewBox="0 0 40 52" aria-hidden="true"><path class="pb" d="M20 51C14.5 40.5 2 31 2 19A18 18 0 0 1 38 19C38 31 25.5 40.5 20 51Z"/><circle class="pw" cx="20" cy="19" r="14.5"/><g transform="translate(20 19) scale(1.12)"><path class="pr" d="M-5.31 7.88A9.5 9.5 0 1 1 5.31 7.88"/><path class="pa" transform="rotate(90)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="0" y="9.5">H</text></g></svg><div class="plab"><b class="dd">dasein-design</b><br>Neulerchenfelderstrasse 42/6<br>A-1160 Wien</div></div>'})}).addTo(map);
}catch(err){ console.warn('map not available',err); noMap(); } }
/* Audit F15: ohne Netz keine graue Fläche mit Knöpfen, sondern Adresse & Link zur Karte */
function noMap(){ const w=document.querySelector('.mapw'); if(!w||w.classList.contains('nomap')) return; w.classList.add('nomap');
  w.innerHTML='<p><b class="dd">dasein-<b>design</b></b><br>Neulerchenfelderstrasse 42/6<br>A-1160 Wien</p><p class="nmh" style="margin:0">Die Karte lädt nur mit Internet.</p>'; }
/* the map library is loaded only when the map is near the screen - keeps the first load light */
(function(){ let req=false; const el=document.getElementById('map'); if(!el) return;
  function loadMap(){ if(req) return; req=true;
    const css=document.createElement('link'); css.rel='stylesheet'; css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    const js=document.createElement('script'); js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; js.onload=initMap; js.onerror=()=>{ console.warn('map not available'); noMap(); }; document.head.appendChild(js); }
  if('IntersectionObserver' in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); loadMap(); } },{rootMargin:'900px 0px'}); io.observe(el); }
  else addEventListener('load',loadMap); })();

