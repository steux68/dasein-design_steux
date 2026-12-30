/* Feinschliff (30.12.2026): Das Wunder-Pop-up meldet sich als Dialog, der Fokus springt hinein & beim Schließen zurück zum Bild */
(()=>{const p=document.getElementById('wpop'),x=document.getElementById('wback');if(!p||!x)return;let vor=null;
p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','wpk');
new MutationObserver(()=>{if(!p.hidden){if(!p.contains(document.activeElement)){vor=document.activeElement;x.focus({preventScroll:true});}}else if(vor){if(vor.isConnected&&vor.checkVisibility())vor.focus({preventScroll:true});vor=null;}}).observe(p,{attributes:true,attributeFilter:['hidden']});})();
