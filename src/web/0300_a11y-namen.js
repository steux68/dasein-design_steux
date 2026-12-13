/* 14.12. Barrierefreiheit: der sichtbare Text eines Knopfes/Links muss als ganze Wörter im zugänglichen Namen vorkommen (WCAG 2.5.3, Sprachsteuerung) */
(function(){function W(s){return String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()}
 function sp(e){[].forEach.call(e.querySelectorAll("*"),function(c){var n=c.nextSibling;if(n&&n.nodeType===1&&!/^(text|tspan)$/i.test(c.parentNode.nodeName))c.parentNode.insertBefore(document.createTextNode(" "),n)})}
 function run(){document.querySelectorAll("button[aria-label],a[aria-label],[role=link][aria-label],[role=button][aria-label]").forEach(function(e){
  var l=e.getAttribute("aria-label");if(!l||e.getAttribute("data-lcn")===l)return;var v=(e.innerText||"").replace(/\s+/g," ").trim();if(!v)return;
  if((" "+W(l)+" ").indexOf(" "+W(v)+" ")>=0&&(e.textContent.replace(/\s+/g," ").trim()===v||!e.querySelector("*")))return;
  sp(e);v=(e.innerText||"").replace(/\s+/g," ").trim();if((" "+W(l)+" ").indexOf(" "+W(v)+" ")>=0)return;
  var nl=e.classList.contains("pin")?v+" – "+l.split(" – ").pop():v+" – "+l;e.setAttribute("aria-label",nl);e.setAttribute("data-lcn",nl)})}
 [300,1200,3000].forEach(function(ms){setTimeout(run,ms)});addEventListener("click",function(){setTimeout(run,150)},true);addEventListener("keyup",function(){setTimeout(run,150)},true);
})();
