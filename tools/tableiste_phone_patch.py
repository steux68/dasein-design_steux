# phone: Tab-Leiste unten & Rahmen wie PASSAGE ("Ein Rahmen, drei Welten", 29.11.2026, Variante A).
# Vorlage: PASSAGE src/app/1170_tableiste.css, 1180_tableiste.js, 0850_ticks-js.js.
# Tabs: Über uns (Titelseite + Über uns) · Leistungen · Projekte · Links (Downloads & Links) · Kontakt (+ Impressum).
# Werk | Wunder bleibt oben rechts. Aufruf aus dem Repo-Ordner. Ersetzt sich selbst bei erneutem Aufruf.
import sys, json, time, re
p='phone/index.html'; s=open(p,encoding='utf-8').read()
A,B='<!--tableiste-->','<!--/tableiste-->'
s=re.sub(re.escape(A)+'.*?'+re.escape(B),'',s,flags=re.S)

CSS=r'''
/* Tab-Leiste unten, eine Seite pro Tab (wie PASSAGE 1170_tableiste.css) */
header .logo{transform:translateY(-5px)}header .logo>span{position:relative}header .logo .tag{position:absolute;left:2px;top:calc(100% - 1px);font:600 11px/1 Carlito,Calibri,sans-serif;letter-spacing:.06em;color:#555;white-space:nowrap;font-style:normal;pointer-events:none}
.enT{position:fixed;z-index:60;background:#333;color:#fff;font:600 13px/1.2 Carlito,Calibri,sans-serif;padding:7px 11px;border-radius:6px;opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .2s;pointer-events:none}.enT.on{opacity:1;transform:none}
/* F5 Tippflaechen & Kontrast */#ddlang button{position:relative}#ddlang button::after{content:"";position:absolute;top:-1px;bottom:-5px;left:-6px;right:-3px}#ddlang button[data-l="en"]::after{left:-3px;right:-6px}#ddlang button[data-l="en"]{opacity:1!important;color:#757571}header .logo::after{content:"";position:absolute;left:0;right:0;top:-3px;bottom:-3px}a[href^="tel:"]::after,a[href^="mailto:"]::after{top:-13px;bottom:-13px}#us a[href^="tel:"]::after{top:-11px;bottom:-1px}#us a[href^="mailto:"]::after{top:-1px;bottom:-11px}#legal a[href^="tel:"]::after,#legal a[href^="mailto:"]::after{top:-15px;bottom:-15px}#zin,#zout,#zhome,#toTop{position:relative}#zin::before,#zout::before,#zhome::before,#toTop::before{content:"";position:absolute;left:-4px;right:-4px;top:-4px;bottom:-4px}#zin::before{bottom:-2px}#zout::before{top:-2px}#toTop::before{left:-5px;right:-5px;top:-5px;bottom:-5px}body.tabs #toTop{position:fixed}.ucr{color:#666}
body.tabs .hb,body.tabs .pbar,body.tabs .sbar,body.tabs .bar,body.tabs.stack::after{display:none!important}
body.tabs main{padding-top:var(--head)!important;padding-bottom:84px!important}
body.tabs main>section.pg{scroll-snap-align:none;margin-top:0!important}
body.tabs[data-tab=us] main>section.pg:not(#start):not(#us),
body.tabs[data-tab=services] main>section.pg:not(#services),
body.tabs[data-tab=projects] main>section.pg:not(#projects),
body.tabs[data-tab=downloads] main>section.pg:not(#downloads),
body.tabs[data-tab=contact] main>section.pg:not(#contact):not(#legal){display:none!important}
/* Titelseite allein bis zur Leiste */
body.tabs #start{min-height:calc(var(--vh,100dvh) - var(--head) - 70px)!important;height:auto!important}
.tabA{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:calc(min(100%,484px) - 14px);height:64px;z-index:44;box-sizing:content-box;
 background:#fbfbf8;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;padding:6px 7px env(safe-area-inset-bottom,0px)}
.tabA[hidden]{display:none}
.tabA button{all:unset;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;margin-bottom:6px;min-width:0;
 font:500 12px/1 Carlito,Calibri,Lato,sans-serif;color:#3a3c37;cursor:pointer;-webkit-tap-highlight-color:transparent;
 border:1px solid rgba(0,0,0,.08);background:var(--c);background:color-mix(in srgb,var(--c) 72%,#fff)}
.tabA button span{max-width:100%;overflow:hidden;text-overflow:clip;white-space:nowrap;padding:0}
@media (max-width:330px){.tabA button span{letter-spacing:-.04em}}
.tabA button:focus-visible{outline:2px solid #1a1a1a;outline-offset:-2px}
.tabA svg{width:22px;height:22px;flex:none;fill:none;stroke:#2a2b27;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.tabA button[aria-current=page]{background:var(--d);background:color-mix(in srgb,var(--d) 80%,#fff);font-weight:700;color:#111}
.tabA button[aria-current=page]::before{content:"";position:absolute;left:0;right:0;top:-1px;height:3px;background:#1a1a1a}
.tabA button[data-k=us]{--c:#f4c6cc;--d:#e8919c}.tabA button[data-k=services]{--c:#d6c6ef;--d:#b49be0}
.tabA button[data-k=projects]{--c:#cfe6a0;--d:#a9d15c}.tabA button[data-k=downloads]{--c:#b9d0f2;--d:#86aee8}
.tabA button[data-k=contact]{--c:#f2c9a6;--d:#e6a06a}
/* Seitentitel wie PASSAGE */
h2.secH{font:700 20px/1 Carlito,Calibri,Lato,sans-serif!important;letter-spacing:.04em;text-transform:uppercase;color:#444;
 margin:0 0 6px!important;padding:0 0 7px;border-bottom:1.5px dotted #b8b8b8}
body.tabs section.pg>.body>h2.secH:first-child,body.tabs section.pg>h2.secH:first-child{margin-top:var(--secT,10px)!important}
/* Rahmen: Linien gehen oben durch die Titelleiste (die Leiste malt sie selbst, weil sie weiß ist); keine Mittellinie */
body.tabs .rule.m{display:none!important}
body.tabs header{background:repeating-linear-gradient(to bottom,var(--line) 0 4px,transparent 4px 7px) 7px 0/1px 100% no-repeat,
 repeating-linear-gradient(to bottom,var(--line) 0 4px,transparent 4px 7px) calc(100% - 7px) 0/1px 100% no-repeat,#fff!important}
/* Scroll-Anzeige: kleines rotes Rechteck auf der rechten Linie */
.scrR{position:fixed;width:3px;background:var(--red,#e30613);z-index:46;pointer-events:none;opacity:0;transition:opacity .3s}
.scrR.on{opacity:.9}
/* Leistungen ist jetzt eine eigene Seite: Text ganz zeigen, doppelte Überschrift weg */
body.tabs #services p.lab{display:none}
body.tabs #services .cut{max-height:none!important}
body.tabs #services .cut::after{display:none!important}
body.tabs #services .more[data-g=g-svc]{display:none!important}
/* Copyright senkrecht rechts, nur auf der Titelseite (wie PASSAGE): Käfer, Credit, [Impressum]; fliegt herein */
.crail{--cw:250px;position:fixed;right:calc(18px - var(--cw) / 2);bottom:calc(84px + 72px + var(--cw) / 2 - 12px);width:var(--cw);height:24px;z-index:30;
 display:flex;align-items:center;justify-content:flex-start;gap:8px;white-space:nowrap;font:12px/1 Carlito,Calibri,Lato,sans-serif;
 transform:rotate(-90deg) translateY(44px);opacity:0;pointer-events:none;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s}
.crail.on{transform:rotate(-90deg);opacity:1;pointer-events:auto}
.crail img{height:20px;width:auto;display:block;flex:none}
.crail img.mk{height:18px;transform:rotate(90deg)}
.crail span b{font-weight:700}
.crail span{color:#c00010}
.crail button{all:unset;position:relative;font-size:12px;font-weight:700;letter-spacing:.06em;color:#1a5fd0;background:#dfe9fa;padding:1px 8px 2px;line-height:1.2;cursor:pointer}
.crail button::after{content:"";position:absolute;left:-8px;right:-8px;top:-14px;bottom:-14px}
.crail button:focus-visible{outline:2px solid #1a1a1a;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.crail{transition:none}}
/* Kunden-Leitfäden ausblenden, bis die PDFs da sind (Steuart 29.11.) */
body.tabs #downloads .body>p.lab.first,body.tabs #downloads .body>p.lab.first+p.intro,body.tabs #downloads ul.pdfs{display:none!important}
/* Ende des Impressums: Käfer aufrecht über Logo & Copyright (wie PASSAGE) */
#legal .finm img.finbug{display:block;height:110px!important;width:auto!important;max-width:none!important;margin:0 auto 8px!important}
.finbugw{display:flex;justify-content:center}
body.tabs #toTop{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}
'''

JS=r'''
(function(){
 const $=id=>document.getElementById(id),main=document.querySelector('main');if(!main||!$('us'))return;
 const de=()=>!/^en/i.test(document.documentElement.lang||'de');
 /* Leistungen als eigene Seite (aus „Über uns“ herausgelöst) */
 if(!$('services')){const lab=[...$('us').querySelectorAll('p.lab')].find(x=>/SERVICES|LEISTUNGEN/i.test(x.textContent)),box=lab&&lab.closest('.box');
  const sv=document.createElement('section');sv.className='pg';sv.id='services';const bd=document.createElement('div');bd.className='body';sv.appendChild(bd);
  if(box)bd.appendChild(box);$('us').after(sv);}
 const ICON={
  us:'<circle cx="8.5" cy="7" r="3"/><circle cx="15.5" cy="7" r="3"/><path d="M3 20v-3a5 5 0 0 1 10 0v3M11 20v-3a5 5 0 0 1 10 0v3"/>',
  services:'<circle cx="12" cy="4.5" r="1.8"/><path d="M11 6.2 6 21M13 6.2 18 21M8 15h8"/>',
  projects:'<path d="M3 11 12 3.5l9 7.5M5.5 9v11h13V9M10 20v-6h4v6"/>',
  downloads:'<path d="M10 14a4 4 0 0 0 5.7 0l3.6-3.6a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0l-3.6 3.6a4 4 0 0 0 5.7 5.7l1.6-1.6"/>',
  contact:'<rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="m3.5 6.5 8.5 7 8.5-7"/>'};
 const TABS=[['us','Über uns','About us'],['services','Leistungen','Services'],['projects','Projekte','Projects'],['downloads','Links','Links'],['contact','Kontakt','Contact']];
 const TIT={us:['Über uns','About us'],services:['Leistungen','Services'],projects:['Projekte','Projects'],downloads:['Links','Links'],contact:['Kontakt','Contact'],legal:['Impressum','Impressum']};
 const OF={start:'us',us:'us',services:'services',projects:'projects',downloads:'downloads',contact:'contact',legal:'contact'};
 /* Seitentitel */
 const heads=[];Object.keys(TIT).forEach(id=>{const sec=$(id);if(!sec)return;const host=sec.querySelector(':scope>.body')||sec;let h=host.querySelector(':scope>h2.secH');
  if(!h){h=document.createElement('h2');h.className='secH';host.prepend(h);}h.dataset.t=id;heads.push(h);});
 /* Leiste */
 const nav=document.createElement('nav');nav.className='tabA';nav.setAttribute('aria-label','Bereiche');
 TABS.forEach(([k])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[k]+'</svg><span></span>';nav.appendChild(b);});
 document.body.appendChild(nav);document.body.classList.add('tabs');document.documentElement.classList.add('nomid');
 function words(){const i=de()?0:1;nav.querySelectorAll('button').forEach(b=>{b.querySelector('span').textContent=TABS.find(t=>t[0]===b.dataset.k)[1+i];});
  heads.forEach(h=>{h.textContent=TIT[h.dataset.t][i];});nav.setAttribute('aria-label',de()?'Bereiche':'Sections');}
 words();new MutationObserver(words).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 let tab='us',frei=true;/* frei: beim Öffnen ist noch kein Tab markiert */
 function mark(){nav.querySelectorAll('button').forEach(b=>{if(!frei&&b.dataset.k===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
 const head=()=>{const h=document.querySelector('header');return h?h.getBoundingClientRect().bottom:0;};
 const toEl=(el,sm)=>{if(!el)return;scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-head()),behavior:sm?'smooth':'auto'});};
 function wonderOff(){const w=$('wonder');if(w&&!w.hidden){const s=$('wsw');if(s)s.click();}}
 function setTab(k){setTimeout(()=>{try{crail()}catch(e){}},0);const ch=k!==document.body.dataset.tab;tab=k;document.body.dataset.tab=k;mark();if(window.AppBack)AppBack.sync();req();
  /* eingeklappte Raster (.cut) messen sich bei resize neu; versteckte Seiten hatten Höhe 0 */
  if(ch)dispatchEvent(new Event('resize'));}
 /* Tab wählen; target = Abschnitt, zu dem gesprungen wird */
 function go(k,target,sm){frei=false;wonderOff();const same=k===tab;setTab(k);
  requestAnimationFrame(()=>{if(target&&target!=='start'&&!(k!=='us'&&target===k)&&!(k==='contact'&&target==='contact'))toEl($(target),same&&sm);
   else if(k==='us'&&target!=='start')toEl($('us'),same&&sm);else scrollTo({top:0,behavior:same&&sm?'smooth':'auto'});});}
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.k,b.dataset.k,true);});
 /* alle Sprünge #us, #projects … (Kreise am Käfer, Logo) gehen über die Tabs */
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);
  if(!(id in OF))return;e.preventDefault();e.stopImmediatePropagation();
  if(id==='start'){wonderOff();frei=true;setTab('us');scrollTo(0,0);return;}go(OF[id],id,false);},true);
 /* Zurück-Taste: anderer Tab -> erster Tab, aber erst wenn kein Pop-up & kein Wunder offen ist (die schließt common-wire zuerst) */
 const busy=()=>!!document.querySelector('dialog[open]')||($('wpop')&&!$('wpop').hidden)||($('wsw')&&$('wsw').getAttribute('aria-pressed')==='true');
 if(window.AppBack)AppBack.add({open:()=>tab!=='us'&&!busy(),close:()=>{setTab('us');frei=true;mark();scrollTo(0,0);}});
 /* Titelseite allein bis zur Leiste */
 function vh(){document.documentElement.style.setProperty('--vh',innerHeight+'px');}
 vh();addEventListener('resize',vh);
 /* Striche wie PASSAGE 0850_ticks-js: oben unter der Titelleiste, unten direkt über der Leiste, in der Mitte genau dazwischen */
 function ticks(){const t=document.querySelector('.tk.t'),b=document.querySelector('.tk.b'),m=document.querySelector('.tk.m');if(!t||!b||!m)return;
  const set=(e,top)=>{e.style.setProperty('top',Math.round(top)+'px','important');e.style.setProperty('bottom','auto','important');e.style.setProperty('height','11px','important');};
  const tt=head()-2,bt=nav.hidden?innerHeight-11:nav.getBoundingClientRect().top-11;set(t,tt);set(b,bt);set(m,(tt+bt)/2);
  /* Seitentitel: Oberkante der Großbuchstaben auf Höhe des unteren oberen Strichs */
  document.documentElement.style.setProperty('--secT',Math.max(0,Math.round(tt+10-head()-3))+'px');}
 ticks();addEventListener('resize',ticks);setInterval(ticks,700);
 /* Scroll-Anzeige auf der rechten Linie */
 const ind=document.createElement('i');ind.className='scrR';ind.setAttribute('aria-hidden','true');document.body.appendChild(ind);
 const RR=document.querySelector('.rule.r');let raf=0;
 function upd(){raf=0;const w=$('wonder');if(w&&!w.hidden){ind.classList.remove('on');return;}
  const top=head()+8,bot=nav.getBoundingClientRect().top-8,H=bot-top,t=document.documentElement.scrollHeight,h=innerHeight;
  if(H<40||t<=h+4){ind.classList.remove('on');return;}
  const th=Math.max(14,Math.min(40,H*h/t)),x=RR?RR.getBoundingClientRect().left-1:innerWidth-9;
  ind.style.height=th+'px';ind.style.left=x+'px';ind.style.top=(top+(scrollY/(t-h))*(H-th))+'px';ind.classList.add('on');}
 function req(){if(!raf)raf=requestAnimationFrame(upd);}
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);setInterval(req,1000);
 /* Start per Adresse (#projects …) */
 const H0=(location.hash||'').slice(1);if(H0 in OF&&H0!=='start'){go(OF[H0],H0,false);}else{document.body.dataset.tab='us';mark();}

 /* Copyright-Leiste rechts auf der Titelseite */
 const cr=document.createElement('footer');cr.className='crail';
 cr.innerHTML='<img class="mk" src="../img/m-mark.png" alt="dasein-design" width="200" height="200"><span>© 2026 dasein<b>-design</b></span><button type="button">[Impressum]</button>';
 document.body.appendChild(cr);cr.querySelector('button').addEventListener('click',()=>go('contact','legal',false));
 function crail(){const st=$('start'),w=$('wonder');const on=tab==='us'&&st&&!(w&&!w.hidden)&&st.getBoundingClientRect().bottom>innerHeight*.6;cr.classList.toggle('on',!!on);}
 setTimeout(crail,900);addEventListener('scroll',crail,{passive:true});setInterval(crail,700);
 const fin=document.querySelector('#legal .finm');if(fin&&!fin.querySelector('.finbugw')){const w=document.createElement('div');w.className='finbugw';w.innerHTML='<img class="finbug" src="../img/m-bug-up.webp" alt="" loading="lazy">';fin.prepend(w);}
 const uc=document.querySelector('#legal .ucrtop'),fn=document.querySelector('#legal .fin');if(uc&&fn&&uc.nextElementSibling!==fn)fn.before(uc);
 const cp=document.querySelector('#legal .fin .copy');if(cp)cp.textContent='© 2026 dasein-design';
 /* Zeile unter dem Logo (Steuart: nur „Architektur & Design“) */
 const lg=document.querySelector('header .logo>span');if(lg&&!lg.querySelector('.tag')){const tg=document.createElement('em');tg.className='tag';lg.appendChild(tg);
  const tw=()=>{tg.textContent=de()?'Architektur & Design':'Architecture & Design';};tw();new MutationObserver(tw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
  /* EN vorerst aus: Knopf bleibt als Erinnerung, zeigt kurz einen Hinweis */
 let tst;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#ddlang button[data-l="en"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  if(!tst){tst=document.createElement('div');tst.className='enT';tst.setAttribute('role','status');tst.textContent='English version coming soon';document.body.appendChild(tst);}
  const r=b.getBoundingClientRect();tst.style.top=(r.bottom+6)+'px';tst.style.right=Math.max(8,innerWidth-r.right-4)+'px';tst.classList.add('on');clearTimeout(tst._t);tst._t=setTimeout(()=>tst.classList.remove('on'),2600);},true);
  /* deutsche Bildschirmleser-Texte (App vorerst nur Deutsch) */
 const AL={zin:'hineinzoomen',zout:'herauszoomen',zhome:'zurück zur Startansicht',toTop:'nach oben'};const al=()=>{for(const id in AL){const e=$(id);if(e&&e.getAttribute('aria-label')!==AL[id])e.setAttribute('aria-label',AL[id]);}};al();setTimeout(al,1500);
 window.daseinTab=k=>go(k,k,false);
})();
'''
LS='<script src="../lang.js'
PRE='<script id="de-only">try{localStorage.setItem("dd-lang","de")}catch(e){}</script>'
if PRE not in s and LS in s: s=s.replace(LS,PRE+LS,1)  # vorerst nur Deutsch (Steuart 29.11.)
OLD="var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b)return;"
NEW="var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b||document.body.classList.contains('tabs'))return;"
if OLD in s: s=s.replace(OLD,NEW)  # altes Strich-Skript schweigt im Tab-Modus (sonst flackern die Striche)
blk=A+'<style id="tableiste-css">'+CSS+'</style><script>'+JS+'</script>'+B
i=s.rindex('</body>'); s=s[:i]+blk+s[i:]
old=s[s.index('const V="')+9:][:14]; V=time.strftime('%Y%m%d%H%M%S')
s=s.replace(f'"{old}"',f'"{V}"'); open(p,'w',encoding='utf-8').write(s)
open('phone/version.json','w').write(json.dumps({"v":V})+'\n'); open('phone/version.txt','w').write(V)
print('ok',V)
