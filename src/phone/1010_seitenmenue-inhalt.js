/* Seitenmenü: was in der dasein-App im Menü steht. Alle Ziele benutzen die vorhandenen Knöpfe; die Namen kommen aus der Seite. */
(function los(){
const $=id=>document.getElementById(id),NAV=document.querySelector("nav.tabA");
if(!window.seitenMenue||!NAV||!document.querySelector("#projects .tile")||!$("lsr-t1")){setTimeout(los,200);return;}
const alle=q=>[...document.querySelectorAll(q)],knopf=k=>NAV.querySelector('button[data-k="'+k+'"]'),tab=k=>()=>knopf(k).click();
const wunder=()=>$("wsw").getAttribute("aria-pressed")==="true",BIO=()=>document.querySelector("#us p.lab.bcl");
const roll=f=>()=>{const h=()=>{const e=f(),k=document.querySelector("header").getBoundingClientRect().bottom;if(e)scrollTo({top:e.getBoundingClientRect().top+scrollY-k-8});};h();setTimeout(h,400);};
const leist=i=>()=>{tab("services")();$("lsr-t"+i).click();},T=()=>alle("#projects .tile");
seitenMenue({name:"dasein-design",merk:"dd_menue_ort",start:()=>document.querySelector("header a.logo").click(),
 logo:()=>'<span class="bmdd"><img src="../img/m-mark.png" alt="" width="200" height="200"><span>dasein<b>-design</b></span></span>',
 kapitel:()=>[
  ["us","Über uns",[["Partnerschaft",tab("us")],["Bio & Lebenslauf",roll(BIO)]]],
  ["services","Leistungen",[["IT",leist(1)],["Projekte",leist(2)],["Können",leist(3)]]],
  ["projects","Projekte",[["Kapitel ansehen",tab("projects")],...T().map((e,i)=>[e.querySelector(".cap").textContent.replace(/\s+/g," ").trim(),()=>T()[i].click()])]],
  ["downloads","Links",[["Links für Bauherren",tab("downloads")]]],
  ["contact","Kontakt",[["Büro",tab("contact")],["Impressum",()=>openImpressum()]]]],
 innen:wunder,
 raus(f){if(!wunder())return f();$("wsw").click();setTimeout(f,300);},
 hier(){if(wunder())return [null];const c=NAV.querySelector("[aria-current]");if(!c)return [null];const k=c.dataset.k;
  if(k==="services")return [k,Math.max(0,[1,2,3].findIndex(i=>$("lsr-t"+i).getAttribute("aria-selected")==="true"))];
  if(k==="us"&&BIO().getBoundingClientRect().top<innerHeight*.4)return [k,1];return [k,0];},
 titel:()=>!wunder()&&scrollY<innerHeight*.6,
 popup:()=>!!document.querySelector("dialog[open]")||!$("wpop").hidden});
})();
