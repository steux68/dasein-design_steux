/* 01.01.2027 Karten: merkt am body, ob „Werk“ offen ist (grauer Grund, weiße Karten; Stil in 1060_karten.css); im Wunder bleibt alles weiß */
(function(){const w=document.getElementById("wonder"),m=()=>document.body.classList.toggle("kheim",!(w&&!w.hidden));
 if(w)new MutationObserver(m).observe(w,{attributes:true,attributeFilter:["hidden"]});
 m();
})();
/* Übersicht: unter jedem Kapitel steht, was darin steckt (wie PASSAGE 1710). Bei Projekten die ersten drei & die Anzahl, sonst würde es eine Liste */
(function los(n){
 const P=document.getElementById("bmP"),G=document.getElementById("bmG");if(!P||!G){if(n<100)setTimeout(()=>los(n+1),200);return;}
 const fuell=()=> P.querySelectorAll("li[data-k]").forEach(li=>{const v=li.querySelector(".bmv");const alt=v.querySelector(".bmg");
  if(li.dataset.k==="projects"){const T=document.querySelectorAll("#projects .tile .cap");/* Namen wie auf der Seite (das Menü wird manchmal vor den deutschen Bildtiteln gebaut) */
   [...li.querySelectorAll(".bmt")].slice(1).forEach((x,i)=>{if(T[i])x.textContent=T[i].textContent.replace(/\s+/g," ").trim();});}
  const L=[...li.querySelectorAll(".bmt")].map(x=>x.textContent.trim()).filter(t=>t!=="Kapitel ansehen");
  const s=alt||document.createElement("span");s.className="bmg";s.textContent=L.length>4?L.slice(0,3).join(" · ")+" … "+L.length+" Bilder":L.join(" · ");
  if(alt)return;const t=v.querySelector("b"),w=document.createElement("span");w.className="bmtx";t.before(w);w.append(t,s);});
 fuell();new MutationObserver(()=>{if(P.classList.contains("an"))fuell();}).observe(P,{attributes:true,attributeFilter:["class"]});
})(0);
