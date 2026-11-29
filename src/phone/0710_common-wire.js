/* Audit 27.11., Punkt 7 (common.js): Zurück schließt zuerst das Bild-Pop-up, dann das Projekt-Pop-up, dann wonder, dann nach oben, dann verlässt es die Seite */
(function(){if(!window.AppBack)return;const $=id=>document.getElementById(id),P=AppCommon.press,sw=$('wsw'),wp=$('wpop'),wd=$('wonder');let toTop=false;
 const dl=()=>document.querySelectorAll('dialog[open]'),won=()=>!!sw&&sw.getAttribute('aria-pressed')==='true';
 AppBack
  .add({open:()=>!!wp&&!wp.hidden,close:()=>{if(!P('wback'))wp.hidden=true;}})
  .add({open:()=>dl().length>0,close:()=>{const a=dl();a[a.length-1].close();}})
  .add({open:won,close:()=>{sw.click();}})
  .add({open:()=>{if(toTop){if(scrollY<60)toTop=false;return false;}return scrollY>=60;},
        close:()=>{toTop=true;scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}})
  .init();
 addEventListener('scroll',()=>{if(toTop&&scrollY<60)toTop=false;},{passive:true});
})();