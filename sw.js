/* Service-Worker: macht die dasein-design-App installierbar und lässt sie offline laufen (Audit F2, 29.11.2026, Muster PASSAGE).
   Beim ersten Start wird gespeichert, was die Handy-App braucht: Seite, Code, Schrift, Symbole, Bilder (Liste: tools/offline_liste.py).
   Seiten & Code: zuerst beim Server fragen, nach 3 Sekunden ohne Antwort die gespeicherte Fassung zeigen.
   Bilder & Schrift: zuerst aus dem Speicher, sonst laden und merken.
   Andere Server (Karte) werden nicht angefasst. version.json & version.txt gehen immer direkt zum Server. */
const CACHE='dd-offline-202612101111';
/*LISTE*/const SHELL=["./", "index.html", "phone/", "phone/index.html", "phone/common.js", "lang.js", "fonts.css", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
const REST=["fonts/carlito-latin-400-normal.woff2", "fonts/carlito-latin-700-normal.woff2", "fonts/carlito-latin-ext-400-normal.woff2", "fonts/carlito-latin-ext-700-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-ext-600-normal.woff2", "fonts/lato-latin-300-normal.woff2", "fonts/lato-latin-ext-300-normal.woff2", "img/bits-imgImage.webp", "img/bits-imgImage11.webp", "img/bits-imgImage13.webp", "img/bits-imgImage14.webp", "img/bits-imgImage15.webp", "img/bits-imgImage16.webp", "img/bits-imgImage6.webp", "img/bits-imgImage7.webp", "img/bits-imgImage9.webp", "img/ic-it.svg", "img/ic-projekte.svg", "img/ic-skills.svg", "img/intro-imgImage.webp", "img/m-bug-up.webp", "img/m-lg-Image.webp", "img/m-lg-Image1.webp", "img/m-lg-Image2.webp", "img/m-lg-Image3.webp", "img/m-lg-Rectangle329.webp", "img/m-lg-Rectangle331.webp", "img/m-lg-Rectangle332.webp", "img/m-lg-Rectangle333.webp", "img/m-lg-Rectangle334.webp", "img/m-lg-Rectangle335.webp", "img/m-lg-Rectangle336.webp", "img/m-lg-Rectangle337.webp", "img/m-lg-Rectangle338.webp", "img/m-lg-Rectangle345.webp", "img/m-lg-Rectangle346.webp", "img/m-mark.png", "img/m-portrait-cuong.webp", "img/m-portrait-steuart.webp", "img/p-akh-crate.webp", "img/p-banana-tape.webp", "img/p-boy-sunlight.webp", "img/p-carrots-plate.webp", "img/p-coffee-stain-paper.webp", "img/p-coffee-stain.webp", "img/p-drawing-grille.webp", "img/p-drawing-river-tower.webp", "img/p-face-lines.webp", "img/p-fly-drawing.webp", "img/p-folded-houses.webp", "img/p-haircut.webp", "img/p-horse-rider.webp", "img/p-letter-pappi.webp", "img/p-light-hole.webp", "img/p-light-switch.webp", "img/p-map-decon-cluster.webp", "img/p-map-river-grid.webp", "img/p-milk-glass.webp", "img/p-model-dock-side.webp", "img/p-model-dock-top.webp", "img/p-motion-blur-grey.webp", "img/p-overlay-drawing-render.webp", "img/p-plan-horizontal.webp", "img/p-plan-vertical.webp", "img/p-plastic-sheet-2.webp", "img/p-plastic-sheet.webp", "img/p-pocket-watch.webp", "img/p-render-concrete-tower.webp", "img/p-render-crystal-street.webp", "img/p-render-crystal.webp", "img/p-render-glass-dock.webp", "img/p-render-harbour-bridge.webp", "img/p-render-motorway-loop.webp", "img/p-render-spiky-harbour.webp", "img/p-render-spiky-tower.webp", "img/p-render-three-hazy.webp", "img/p-render-three-pink.webp", "img/p-render-three-towers.webp", "img/p-render-towers-blue.webp", "img/p-render-twin-towers.webp", "img/p-render-warehouse-figures.webp", "img/p-render-x-towers.webp", "img/p-section-boat.webp", "img/p-section-masters.webp", "img/p-section-trees.webp", "img/p-section-warehouse-2.webp", "img/p-section-warehouse-blue.webp", "img/p-sketchbook-hermit-crab.webp", "img/p-sketchbooks-colour.webp", "img/p-spiky-drawing.webp", "img/p-straw-drawing.webp", "img/p-streaks-green-yellow.webp", "img/p-streaks-orange.webp", "img/p-streaks-white-blue.webp", "img/p-tower-drawing-blue.webp", "img/p-tower-drawing-frame.webp", "img/p-triple-head.webp", "img/p-wasp-red.webp", "img/pdf.svg", "img/projects-imgDdLogoWithTextFinal13.webp", "img/projects-imgDdLogoWithTextFinal14.webp", "img/projects-imgImage1.webp", "img/projects-imgImage2.webp", "img/projects-imgImage3.webp", "img/projects-imgImage5.webp", "img/projects-imgImage6.webp", "img/projects-imgImage7.webp", "img/projects-imgImage8.webp", "img/steux.png"];/*ENDE*/

self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(k=>
  /* die Seite muss da sein; Bilder einzeln, ein fehlendes Bild bricht nichts ab */
  k.addAll(SHELL).catch(()=>{}).then(()=>Promise.allSettled(REST.map(u=>k.match(u).then(m=>m||k.add(u)))))));});

/* alte Speicher wegräumen */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==CACHE).map(x=>caches.delete(x))))
  .then(()=>self.clients.claim())));

const OFFLINE='<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>dasein-design · offline</title>'+
 '<body style="font-family:Carlito,Calibri,system-ui,sans-serif;font-size:16px;padding:24px;line-height:1.4"><p><b>Diese Seite ist offline noch nicht geladen.</b></p>'+
 '<p style="font-size:14px">Öffne dasein-design einmal mit Netz, dann ist die App gespeichert.</p><p><a href="phone/">Zur App</a></p></body></html>';

function merke(req,r){if(r&&r.status===200&&r.type==='basic'){const c=r.clone();caches.open(CACHE).then(k=>k.put(req,c)).catch(()=>{});}return r;}
function ausSpeicher(req){return caches.match(req,{ignoreSearch:true}).then(m=>{if(m)return m;
  const p=new URL(req.url).pathname;
  if(req.mode==='navigate'&&/\/(index\.html)?$/.test(p)&&!/\/phone\//.test(p))return caches.match('index.html',{ignoreSearch:true}).then(x=>x||caches.match('./',{ignoreSearch:true}));
  if(req.mode==='navigate'&&/\/phone\/?$/.test(p))return caches.match('phone/index.html',{ignoreSearch:true});
  if(req.mode==='navigate'&&/\/phone\/index\.html$/.test(p))return caches.match('phone/',{ignoreSearch:true});
  return m;});}
const offlineSeite=()=>new Response(OFFLINE,{headers:{'Content-Type':'text/html; charset=utf-8'}});

self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url);if(u.origin!==location.origin)return;
  if(/\/version\.(json|txt)$/.test(u.pathname))return; /* Versions-Prüfung immer direkt beim Server */
  if(/\.(jpe?g|png|webp|svg|gif|pdf|ico|woff2?)$/i.test(u.pathname)){
    e.respondWith(caches.match(q,{ignoreSearch:true}).then(m=>m||fetch(q).then(r=>merke(q,r))).catch(()=>Response.error()));
    return;
  }
  /* Seiten & Code: Netz mit 3 s Zeitlimit, dann Speicher; eine späte Netz-Antwort wird trotzdem gemerkt */
  const netz=fetch(q,{cache:'no-cache'}).then(r=>merke(q,r));
  e.respondWith(new Promise(ok=>{
    let fertig=false;const nimm=r=>{if(!fertig&&r){fertig=true;ok(r);}};
    const ersatz=()=>ausSpeicher(q).then(m=>{if(m)nimm(m);else netz.then(nimm,()=>nimm(q.mode==='navigate'?offlineSeite():Response.error()));});
    const t=setTimeout(ersatz,3000);
    netz.then(r=>{clearTimeout(t);nimm(r);},()=>{clearTimeout(t);ersatz();});
  }));
});
