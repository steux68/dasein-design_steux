/* 10.12.2026 (Steuart): Schalter für die leichtere Schrift. LEICHT=false: alles wie vorher (Carlito).
   Text ab 15 px (wie er am Bildschirm erscheint) wird Lato Light (= Carlito leicht), kleinere Schrift bleibt Carlito normal.
   AUS: Bereiche, die nie leicht werden (z. B. Logo, Wortmarke). */
(function(){var LEICHT=true,AUS='.logo,.dd,.chrome';if(!LEICHT)return;var h=document.documentElement;h.classList.add('leicht');
var q=[],on=false,RX=/^"?(Carlito|CarlitoLeicht)/;
function size(e,s){var f=parseFloat(s.fontSize),w=e.offsetWidth,hh=e.offsetHeight;if(w>0&&hh>0){var r=e.getBoundingClientRect();if(r.width>0&&r.height>0)f*=Math.sqrt(r.width*r.height/(w*hh))}return f}
function one(e){var c=e.classList;if(!c)return;var s=getComputedStyle(e);
if(!RX.test(s.fontFamily))return;
var k=(AUS&&e.closest&&e.closest(AUS))||size(e,s)<15?'kl15':'lt15',o=k==='kl15'?'lt15':'kl15';if(c.contains(o))c.remove(o);if(!c.contains(k))c.add(k);}
function mark(root){if(!root||root.nodeType!==1)return;one(root);var a=root.getElementsByTagName('*');for(var i=0;i<a.length;i++)one(a[i]);}
function run(){on=false;var r=q;q=[];for(var i=0;i<r.length;i++)if(r[i].isConnected)mark(r[i]);}
function later(n){if(q.indexOf(n)<0)q.push(n);if(!on){on=true;(window.requestAnimationFrame||setTimeout)(run)}}
function same(a,b){if(typeof b!=='string')b=b&&b.baseVal||'';var x=(a+' ').replace(/\b(kl15|lt15) /g,'').trim(),y=(b+' ').replace(/\b(kl15|lt15) /g,'').trim();return x===y}
function start(){mark(document.body);new MutationObserver(function(m){for(var i=0;i<m.length;i++){var r=m[i];if(r.type==='attributes'){if(r.attributeName==='class'&&r.oldValue!==null&&same(r.oldValue,r.target.className))continue;later(r.target)}else{var a=r.addedNodes;for(var j=0;j<a.length;j++)if(a[j].nodeType===1)later(a[j])}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['class','data-mode']})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();})();
