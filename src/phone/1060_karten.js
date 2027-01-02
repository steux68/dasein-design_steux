/* 01.01.2027 Karten: merkt am body, ob „Werk“ offen ist (weiße Karten mit Schatten; Stil in 1060_karten.css); im Wunder bleibt alles weiß */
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
  const s=alt||document.createElement("span");s.className="bmg";s.textContent=L.length>4?L.slice(0,3).join(" · ")+" … "+L.length+" Projekte":L.join(" · ");
  if(alt)return;const t=v.querySelector("b"),w=document.createElement("span");w.className="bmtx";t.before(w);w.append(t,s);});
 fuell();new MutationObserver(()=>{if(P.classList.contains("an"))fuell();}).observe(P,{attributes:true,attributeFilter:["class"]});
})(0);
/* Kante über der unteren Leiste (01.01.2027): liegt dort gerade die Lücke zwischen zwei Karten, verschwindet sie; --kl & --kr sind die Kartenränder, von der Leiste aus gemessen */
(function(){const n=document.querySelector("nav.tabA"),r=e=>e.getBoundingClientRect();if(!n)return;let w=0;
 /* Wunder: eine Karte hinter allem. Sie beginnt 12 px unter dem Kopf & endet am Seitenende genau an der Kante; gemessen vom Bilderfeld aus */
 const wunder=(S,g,y)=>{const o=r(g).top-r(S).top+S.scrollTop,e=S.scrollHeight-(r(S).bottom-y);g.style.setProperty("--wo",o-12+"px");g.style.setProperty("--wu",e-o-g.offsetHeight+"px");};
 const karten=()=>{const S=document.getElementById("wonder"),g=document.getElementById("wgrid");if(!document.body.classList.contains("kheim")){if(!g||!S.offsetHeight)return [];const b=r(g);wunder(S,g,r(n).top-4);return [[-1e6,1e6,b.left-9,b.right+9]];}
  return [...document.querySelectorAll("main>section.pg")].filter(s=>s.offsetHeight).map(s=>{const b=r(s);return [b.top+(s.id==="start"?12:0),b.bottom,b.left+7,b.right-7];});};
 const pruef=()=>{w=0;if(n.hidden)return;const N=r(n),K=karten(),y=N.top-4;if(!N.height||!K.length)return;
  n.style.setProperty("--kl",K[0][2]-N.left+"px");n.style.setProperty("--kr",N.right-K[0][3]+"px");n.classList.toggle("luecke",!K.some(k=>y>k[0]&&y<=k[1]+1));};
 const bald=()=>{if(!w)w=requestAnimationFrame(pruef);};
 window.addEventListener("scroll",bald,{passive:true});addEventListener("resize",bald);new MutationObserver(bald).observe(n,{attributes:true,attributeFilter:["hidden"]});new MutationObserver(bald).observe(document.body,{attributes:true,attributeFilter:["class"]});
 {const g=document.getElementById("wgrid");if(g&&window.ResizeObserver)new ResizeObserver(bald).observe(g);}
 [0,400,1500].forEach(t=>setTimeout(bald,t));
})();
