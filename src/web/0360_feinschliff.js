/* Feinschliff (30.12.2026): Das Wunder-Pop-up meldet sich als Dialog; der Fokus springt hinein & kehrt zum Bild zurück (Tab bleibt drin: 0100_wunder.js) */
(()=>{const p=document.getElementById('dwpop'),x=document.getElementById('dwx');if(!p||!x)return;let vor=null;
p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','dwk');
new MutationObserver(()=>{if(!p.hidden){if(!p.contains(document.activeElement)){vor=document.activeElement;x.focus({preventScroll:true});}}else if(vor){if(vor.isConnected&&vor.checkVisibility())vor.focus({preventScroll:true});vor=null;}}).observe(p,{attributes:true,attributeFilter:['hidden']});})();
