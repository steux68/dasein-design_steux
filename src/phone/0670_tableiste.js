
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
 /* im Wunder ist kein Kapitel offen, also auch keines markiert */
 const imWunder=()=>{const w=$('wonder');return !!w&&!w.hidden;};
 function mark(){const aus=frei||imWunder();nav.querySelectorAll('button').forEach(b=>{if(!aus&&b.dataset.k===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
 if($('wonder'))new MutationObserver(mark).observe($('wonder'),{attributes:true,attributeFilter:['hidden']});
 const head=()=>{const h=document.querySelector('header');return h?h.getBoundingClientRect().bottom:0;};
 const oben=el=>el.getBoundingClientRect().top-head()-(document.body.classList.contains('kheim')&&el.matches('main>section.pg')?12:0);/* 12 px Lücke zwischen Kopf & Karte (01.01.2027) */
 const toEl=(el,sm)=>{if(!el)return;scrollTo({top:Math.max(0,oben(el)+scrollY),behavior:sm?'smooth':'auto'});};
 function wonderOff(){const w=$('wonder');if(w&&!w.hidden){const s=$('wsw');if(s)s.click();}}
 function setTab(k){setTimeout(()=>{try{crail()}catch(e){}},0);const ch=k!==document.body.dataset.tab;tab=k;document.body.dataset.tab=k;mark();if(window.AppBack)AppBack.sync();req();
  /* eingeklappte Raster (.cut) messen sich bei resize neu; versteckte Seiten hatten Höhe 0 */
  if(ch)dispatchEvent(new Event('resize'));}
 /* Tab wählen; target = Abschnitt, zu dem gesprungen wird */
 function go(k,target,sm){frei=false;wonderOff();setTab(k);lock=Date.now()+1200;
  requestAnimationFrame(()=>{const el=target==='start'?null:($(target)||$(k));if(!el){scrollTo({top:0,behavior:sm?'smooth':'auto'});return;}toEl(el,sm);
   /* Bilder darüber können beim Scrollen noch nachladen: am Ende genau nachrücken */
   const fix=()=>{if(Date.now()<lock+200&&Math.abs(oben(el))>3)toEl(el,false);};setTimeout(fix,650);setTimeout(fix,1100);});}
 /* beim Scrollen zeigt die Leiste, wo man ist (wie auf der Website) */
 const ORD=['start','us','services','projects','downloads','contact','legal'];let lock=0,spyR=0;
 function spy(){spyR=0;if(Date.now()<lock)return;const y=head()+90;let cur='start';ORD.forEach(id=>{const e=$(id);if(e&&e.getBoundingClientRect().top<=y)cur=id;});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur='legal';
  if(scrollY>innerHeight*.5)frei=false;const k=OF[cur];if(k!==tab){tab=k;document.body.dataset.tab=k;if(window.AppBack)AppBack.sync();}mark();try{crail()}catch(e){}}
 addEventListener('scroll',()=>{if(!spyR)spyR=requestAnimationFrame(spy);},{passive:true});
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.k,b.dataset.k,true);});
 /* alle Sprünge #us, #projects … (Kreise am Käfer, Logo) gehen über die Tabs */
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);
  if(id==='legal'&&window.openImpressum){e.preventDefault();e.stopImmediatePropagation();window.openImpressum();return;}
  if(!(id in OF))return;e.preventDefault();e.stopImmediatePropagation();
  if(id==='start'){wonderOff();frei=true;setTab('us');scrollTo(0,0);return;}go(OF[id],id,false);},true);
 /* Zurück-Taste: anderer Tab -> erster Tab, aber erst wenn kein Pop-up & kein Wunder offen ist (die schließt common-wire zuerst) */
 const busy=()=>!!document.querySelector('dialog[open]')||($('wpop')&&!$('wpop').hidden)||($('wsw')&&$('wsw').getAttribute('aria-pressed')==='true');
 if(window.AppBack)AppBack.add({open:()=>scrollY>innerHeight*.5&&!busy(),close:()=>{setTab('us');frei=true;mark();lock=Date.now()+900;scrollTo({top:0,behavior:'smooth'});}});
 /* Titelseite allein bis zur Leiste */
 function vh(){document.documentElement.style.setProperty('--vh',innerHeight+'px');}
 vh();addEventListener('resize',vh);
 /* Striche wie PASSAGE 0850_ticks-js: oben unter der Titelleiste, unten direkt über der Leiste, in der Mitte genau dazwischen */
 function ticks(){const t=document.querySelector('.tk.t'),b=document.querySelector('.tk.b'),m=document.querySelector('.tk.m');if(!t||!b||!m)return;
  const set=(e,top)=>{e.style.setProperty('top',Math.round(top)+'px','important');e.style.setProperty('bottom','auto','important');e.style.setProperty('height','11px','important');};
  const tt=head()-2,bt=nav.hidden?innerHeight-11:(()=>{const f=nav.querySelector('button');return (f?f.getBoundingClientRect().top:nav.getBoundingClientRect().top)-11;})();let m2=document.querySelector('.tk.m2');if(!m2){m2=document.createElement('i');m2.className='tk m m2';t.parentNode.appendChild(m2);}
  set(t,tt);set(b,bt);set(m,tt+(bt-tt)/3);set(m2,tt+2*(bt-tt)/3);document.documentElement.style.setProperty('--endpb',Math.max(0,Math.round(innerHeight-bt))+'px');
  /* Seitentitel: Oberkante der Großbuchstaben auf Höhe des unteren oberen Strichs */
  document.documentElement.style.setProperty('--secT',Math.max(0,Math.round(tt+10-head()-3))+'px');}
 ticks();addEventListener('resize',ticks);setInterval(ticks,700);
 /* Scroll-Anzeige auf der rechten Linie */
 const ind=document.createElement('i');ind.className='scrR';ind.setAttribute('aria-hidden','true');document.body.appendChild(ind);
 const RR=document.querySelector('.rule.r');let raf=0;
 function upd(){raf=0;const w=$('wonder');if(w&&!w.hidden){ind.classList.remove('on');return;}
  const top=head()+8,bot=nav.getBoundingClientRect().top-8,H=bot-top,t=document.documentElement.scrollHeight,h=innerHeight;
  if(H<40||t<=h*1.5){ind.classList.remove('on');return;}
  const th=Math.max(14,Math.min(40,H*h/t)),x=RR?RR.getBoundingClientRect().left-1:innerWidth-9;
  ind.style.height=th+'px';ind.style.left=x+'px';ind.style.top=(top+(scrollY/(t-h))*(H-th))+'px';ind.classList.add('on');}
 function req(){if(!raf)raf=requestAnimationFrame(upd);}
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);setInterval(req,1000);
 /* Start per Adresse (#projects …) */
 const H0=(location.hash||'').slice(1);if(H0 in OF&&H0!=='start'){go(OF[H0],H0,false);}else{document.body.dataset.tab='us';mark();}

 /* Copyright-Leiste rechts auf der Titelseite */
 const cr=document.createElement('footer');cr.className='crail';
 cr.innerHTML='<img class="mk" src="../img/m-mark.png" alt="dasein-design" width="200" height="200"><span>© 2026 dasein<b>-design</b></span><button type="button">[Impressum]</button>';
 document.body.appendChild(cr);cr.querySelector('button').addEventListener('click',()=>{if(window.openImpressum)window.openImpressum();});
 function crail(){const st=$('start'),w=$('wonder');const on=tab==='us'&&st&&!(w&&!w.hidden)&&st.getBoundingClientRect().bottom>innerHeight*.6;cr.classList.toggle('on',!!on);}
 setTimeout(crail,900);addEventListener('scroll',crail,{passive:true});setInterval(crail,700);
 /* aufrechter Käfer am Ende entfällt (Steuart 29.11.: steux-Käfer steht schon darüber) */
 /* 30.11. Steuart: Logo, update & home wieder direkt ÜBER dem Impressum (wie in PASSAGE & DOCH) */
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
