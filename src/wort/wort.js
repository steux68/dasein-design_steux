(function(){
const D=window.WD, main=document.querySelector('main'), dlg=document.querySelector('dialog'), innen=dlg.querySelector('.innen'), titel=dlg.querySelector('h2'), zur=dlg.querySelector('.kopf button');
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- Wörter ---------- */
const MENU={name:['dasein-design','o'],projekte:['Projekte','p'],buero:['Büro','o'],wunder:['Wunder','w'],kontakt:['Kontakt','k'],leistungen:['Leistungen','o'],links:['Links','o'],impressum:['Impressum','o']};
const texte=[].concat(D.saetze,D.wunder.map(w=>w.text),D.projekte.flatMap(p=>p.bilder.map(b=>b.text)));
const zahl=new Map(),form=new Map();
texte.forEach(t=>(t.replace(/Bild nach Handskizzen[^.]*J\.[^.]*\./,'').match(/[A-Za-zÄÖÜäöüß]{2,}/g)||[]).forEach(w=>{const k=w.toLowerCase();zahl.set(k,(zahl.get(k)||0)+1);if(!form.has(k)||w===k)form.set(k,w);}));
['dasein','design','steuart','mackenzie','harrison','ki'].concat(Object.keys(MENU).map(k=>MENU[k][0].toLowerCase())).forEach(k=>zahl.delete(k));
const klein=[...zahl].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([k,n])=>({t:form.get(k),n,typ:'wort',k:'o'}));
const proj=D.projekte.map((p,i)=>({t:p.titel.toLowerCase().replace(/^dd - /,''),typ:'projekt',i,k:'p'}));
const menu=id=>({t:MENU[id][0].toLowerCase(),typ:'menu',id,k:MENU[id][1],h:1});
let zufall=7;const rnd=()=>(zufall=(zufall*16807)%2147483647)/2147483647;
const mess=document.createElement('canvas').getContext('2d');
function zelle(o,x,y,w,h){
  if(w<=0||h<=0)return;
  const el=document.createElement(o&&(o.h||o.typ==='projekt'||(w>=24&&h>=24))?'button':'div');
  el.className='z k-'+(o?o.k:'o')+(o&&o.h?' h':'')+(o&&o.id==='name'?' name':'')+(o?'':' l');
  el.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
  if(o){
    mess.font=(o.h?600:500)+' 100px BSC';
    const b=mess.measureText(o.t).width/100;
    let s=Math.min((w-6)/b,h*(o.h?.82:.68)), hoch=false;
    const s2=Math.min((h-6)/b,w*(o.h?.82:.68)); if(s2>s*1.5){s=s2;hoch=true;}
    s=Math.max(s,3);
    el.innerHTML='<span style="font-size:'+s.toFixed(1)+'px'+(hoch?';writing-mode:vertical-rl;transform:rotate(180deg)':'')+'">'+E(o.t)+'</span>';
    if(el.tagName==='BUTTON'){el.type='button';el.setAttribute('aria-label',o.t);}else el.setAttribute('aria-hidden','true');
    el.onclick=()=>auf(o);
  }else el.setAttribute('aria-hidden','true');
  main.appendChild(el);
}
/* Streifen (wie das erste Bild): waagrechte Bänder; große Wörter, daneben Kleines & feine Striche */
function band(liste,y,h,W,gross){
  const fest=liste.reduce((a,c)=>a+c[1],0), rest=Math.max(0,1-fest);
  const teile=liste.map(c=>({o:c[0],w:c[1]*W}));
  let r=rest*W;
  while(r>0.5){const strich=rnd()<(gross?.82:.3); const w=Math.min(r,strich?2+rnd()*5:(h<30?22+rnd()*46:14+rnd()*30));
    teile.splice(Math.floor(rnd()*(teile.length+1)),0,{o:strich?null:klein[Math.floor(rnd()*klein.length)],w});r-=w;}
  let x=0;teile.forEach(t=>{zelle(t.o,x,y,t.w,h);x+=t.w;});
}
function reihe(os,y,h,W){const l=os.map(o=>({o,g:o.t.length+4}));const s=l.reduce((a,c)=>a+c.g,0);let x=0;l.forEach(c=>{const w=W*c.g/s;zelle(c.o,x,y,w,h);x+=w;});}
function streifen(W,H){
  const hoch=H>W, B=[];
  const s=(n)=>({a:n,l:[]}), g=(a,l)=>({a,l,gross:1}), z=(a,os)=>({a,os});
  if(!hoch) B.push(s(3.2),g(15,[[menu('name'),.6]]),s(3),g(20,[[menu('projekte'),.66]]),z(7,proj.slice(0,6)),z(7,proj.slice(6)),s(3),
     g(17,[[menu('buero'),.34],[menu('wunder'),.36]]),s(3),g(16,[[menu('kontakt'),.52]]),s(3),g(12,[[menu('leistungen'),.3],[menu('links'),.18],[menu('impressum'),.26]]),s(3));
  else B.push(s(2.5),g(10,[[menu('name'),.84]]),s(2.5),g(14,[[menu('projekte'),.86]]),z(5,proj.slice(0,2)),z(5,proj.slice(2,4)),z(5,proj.slice(4,6)),z(5,proj.slice(6,8)),z(5,proj.slice(8)),s(2.5),
     g(10,[[menu('buero'),.66]]),s(2.5),g(11,[[menu('wunder'),.78]]),s(2.5),g(11,[[menu('kontakt'),.8]]),s(2.5),g(8,[[menu('leistungen'),.76]]),g(7,[[menu('links'),.3],[menu('impressum'),.54]]),s(2.5));
  const sum=B.reduce((a,b)=>a+b.a,0);let y=0;
  B.forEach(b=>{const h=H*b.a/sum; b.os?reihe(b.os,y,h,W):band(b.l,y,h,W,b.gross); y+=h;});
}
/* Felder (wie das zweite Bild): jedes Wort ein Rechteck, so groß wie sein Gewicht */
function felder(W,H){
  const gew={name:24,projekte:30,buero:17,wunder:19,kontakt:21,leistungen:15,links:9,impressum:11};
  const liste=[].concat(Object.keys(MENU).map(id=>({o:menu(id),a:gew[id]})),proj.map(o=>({o,a:2.6})),klein.slice(0,Math.min(klein.length,W<700?150:380)).map(w=>({o:w,a:.12+Math.min(w.n,30)*.035})));
  const groß=liste.slice(0,8), rest=liste.slice(8); rest.sort(()=>rnd()-.5);
  const reihenfolge=['name','projekte','wunder','buero','kontakt','leistungen','links','impressum'].map(id=>groß.find(g=>g.o.id===id));
  const schritt=Math.floor(rest.length/8), ord=[];
  reihenfolge.forEach((g,i)=>{const teil=rest.slice(i*schritt,i===7?rest.length:(i+1)*schritt);const m=Math.floor(teil.length/2);ord.push(...teil.slice(0,m),g,...teil.slice(m));});
  (function teile(l,x,y,w,h){
    if(!l.length)return; if(l.length===1){zelle(l[0].o,x,y,w,h);return;}
    const s=l.reduce((a,c)=>a+c.a,0);let t=0,i=0,best=1e9,bi=1;
    for(i=0;i<l.length-1;i++){t+=l[i].a;const d=Math.abs(s/2-t);if(d<best){best=d;bi=i+1;}}
    const a=l.slice(0,bi),b=l.slice(bi),q=a.reduce((c,e)=>c+e.a,0)/s;
    if(w>=h){teile(a,x,y,w*q,h);teile(b,x+w*q,y,w*(1-q),h);}else{teile(a,x,y,w,h*q);teile(b,x,y+h*q,w,h*(1-q));}
  })(ord,0,0,W,H);
}
/* Collage: unten ein schwarzes Wortbild aus den eigenen Texten, darüber rote Ausschnitte */
function unterlage(W,H){
  const l=klein.slice(0,W<700?120:300).map((w,i)=>({o:w,a:Math.pow(w.n,.95)+.5}));
  const gross=l.splice(0,14);gross.forEach(g=>l.splice(Math.floor(rnd()*l.length),0,g));
  (function teile(l,x,y,w,h){
    if(!l.length)return; if(l.length===1){zelle(l[0].o,x,y,w,h);return;}
    const s=l.reduce((a,c)=>a+c.a,0);let t=0,best=1e9,bi=1;
    for(let i=0;i<l.length-1;i++){t+=l[i].a;const d=Math.abs(s/2-t);if(d<best){best=d;bi=i+1;}}
    const a=l.slice(0,bi),b=l.slice(bi),q=a.reduce((c,e)=>c+e.a,0)/s;
    if(w>=h*1.25){teile(a,x,y,w*q,h);teile(b,x+w*q,y,w*(1-q),h);}else{teile(a,x,y,w,h*q);teile(b,x,y+h*q,w,h*(1-q));}
  })(l,0,0,W,H);
}
/* Lage der Ausschnitte in Prozent: x, y, Breite, Höhe, Drehung */
const LAGE={hoch:{name:[4,3,88,10,-2],projekte:[10,17,86,14,1.5],buero:[3,36,52,11,-3],wunder:[30,50,68,12,2],kontakt:[5,65,76,12,-1.5],leistungen:[24,80,73,8,1],links:[4,90,34,8,-2],impressum:[46,90,50,7,2.5],
   b0:[62,33,34,15,4],b1:[3,49,25,13,-5],b2:[66,65,31,13,3]},
  quer:{name:[3,4,44,17,-2],projekte:[30,24,46,26,1.5],buero:[4,44,22,19,-3],wunder:[58,54,33,21,2],kontakt:[17,70,38,21,-1.5],leistungen:[63,8,33,13,2],links:[79,80,16,13,-2],impressum:[57,81,20,12,2.5],
   b0:[79,24,17,27,4],b1:[3,19,14,23,-5],b2:[41,50,14,22,-3]}};
let bilderAn=true,gelandet=false,lauf=0;
/* Käfer: fällt in Stücken über alles, setzt sich zusammen, sinkt Schicht für Schicht unter alles */
function kaefer(W,H){
  const quer=W>H, src=quer?'img/intro-bug-cut.webp':'img/m-bug-up.webp', r=quer?1600/1367:579/1276;
  let h=quer?H*1.08:H*.92,w=h*r; if(w>W*.96){w=W*.96;h=w/r;}
  const k=document.createElement('div');k.className='kaefer';k.setAttribute('aria-hidden','true');
  k.style.cssText='left:'+(W-w)/2+'px;top:'+(H-h)/2+'px;width:'+w+'px;height:'+h+'px';
  const ganz=()=>{k.innerHTML='<img src="'+src+'" alt="">';};
  main.appendChild(k);
  const unten=()=>{k.className='kaefer unten';ganz();gelandet=true;};
  if(gelandet||matchMedia('(prefers-reduced-motion: reduce)').matches){unten();return;}
  const nr=++lauf, C=3,R=4,P=[];
  for(let y=0;y<=R;y++){P[y]=[];for(let x=0;x<=C;x++)P[y][x]=[x/C*100+(x%C?(rnd()-.5)*16:0),y/R*100+(y%R?(rnd()-.5)*12:0)];}
  const teile=[];
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const t=document.createElement('img');t.src=src;t.alt='';
    t.style.clipPath='polygon('+[P[y][x],P[y][x+1],P[y+1][x+1],P[y+1][x]].map(p=>p[0].toFixed(1)+'% '+p[1].toFixed(1)+'%').join(',')+')';k.appendChild(t);teile.push(t);}
  const stop=document.createElement('button');stop.type='button';stop.className='weiter';stop.setAttribute('aria-label','Überspringen');main.appendChild(stop);
  let aus=false;const fertig=()=>{if(aus||nr!==lauf)return;aus=true;unten();k.getAnimations().forEach(a=>a.cancel());stop.remove();};
  stop.onclick=fertig;
  const bild=teile[0];
  (bild.decode?bild.decode():Promise.resolve()).catch(()=>{}).then(()=>{
    if(aus)return;
    teile.forEach(t=>t.animate([{transform:'translate('+((rnd()-.5)*W*.7)+'px,'+(-H*(1+rnd()*.6))+'px) rotate('+((rnd()-.5)*110)+'deg)'},{transform:'none'}],{duration:1200+rnd()*500,delay:rnd()*500,easing:'cubic-bezier(.25,.7,.3,1)',fill:'both'}));
    const nach=(ms,f)=>setTimeout(()=>{if(!aus&&nr===lauf)f();},ms);
    nach(2300,()=>{ganz();k.animate([{transform:'scale(1.06)'},{transform:'scale(.97)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'});});
    /* drei Schichten hinunter: unter die roten Wörter, unter die Bilder, unter das Wortbild */
    const stufe=(ms,z,sc,op,sch)=>nach(ms,()=>{k.style.zIndex=z;k.style.transition='transform .5s ease,opacity .5s ease,filter .5s ease';k.style.transform='scale('+sc+')';k.style.opacity=op;k.style.filter='drop-shadow(0 '+sch+'px '+sch*1.4+'px rgba(0,0,0,.3))';});
    stufe(3400,4,.95,.92,10);stufe(4200,2,.9,.7,5);stufe(5000,0,.86,.3,0);
    nach(5700,()=>{aus=true;k.style.cssText=k.style.cssText.replace(/(transform|opacity|filter|z-index|transition):[^;]+;/g,'');k.className='kaefer unten';stop.remove();gelandet=true;});
  });
}
function fetzen(o,p,W,H,bild){
  const el=document.createElement('button');el.type='button';el.className='f'+(bild?' foto':'');
  const w=W*p[2]/100,h=H*p[3]/100;
  el.style.cssText='left:'+W*p[0]/100+'px;top:'+H*p[1]/100+'px;width:'+w+'px;height:'+Math.max(h,44)+'px;transform:rotate('+p[4]+'deg)';
  if(bild){el.innerHTML='<span><img src="'+bild+'" alt=""></span>';el.setAttribute('aria-label',o.t);}
  else{mess.font='600 100px BSC';const s=Math.min((w-18)/(mess.measureText(o.t).width/100),Math.max(h,44)*.82);el.innerHTML='<span style="font-size:'+s.toFixed(1)+'px">'+E(o.t)+'</span>';
    const nw=Math.min(w,mess.measureText(o.t).width*s/100+16),nh=Math.max(44,s*1.02);el.style.width=nw+'px';el.style.height=nh+'px';el.style.left=W*p[0]/100+(w-nw)/2+'px';el.style.top=H*p[1]/100+(Math.max(h,44)-nh)/2+'px';}
  el.onclick=()=>auf(o);main.appendChild(el);
}
function collage(W,H){
  unterlage(W,H);
  kaefer(W,H);
  const L=LAGE[H>W?'hoch':'quer'];
  if(bilderAn)[1,6,3].forEach((n,i)=>fetzen(proj[n],L['b'+i],W,H,D.projekte[n].bilder[0].src));
  Object.keys(MENU).forEach(id=>fetzen(menu(id),L[id],W,H));
}
let art=document.body.dataset.art||'streifen';
function zeichnen(){zufall=7;main.textContent='';const W=main.clientWidth,H=main.clientHeight;art==='collage'?collage(W,H):art==='streifen'?streifen(W,H):felder(W,H);}
/* ---------- Fenster ---------- */
let weg=[];
function zeig(t,html,nach){titel.textContent=t;innen.innerHTML=html;innen.scrollTop=0;if(!dlg.open)dlg.showModal();zur.textContent=weg.length>1?'←':'×';zur.setAttribute('aria-label',weg.length>1?'Zurück':'Schließen');if(nach)nach();}
function geh(f){weg.push(f);f();}
zur.onclick=()=>{weg.pop();weg.length?weg[weg.length-1]():dlg.close();};
dlg.addEventListener('close',()=>{weg=[];});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
const bild=b=>'<figure><img src="'+b.src+'" alt="" loading="lazy"><figcaption>'+E(b.text)+'</figcaption></figure>';
const klick=(sel,f)=>innen.querySelectorAll(sel).forEach(b=>b.onclick=()=>f(+b.dataset.i));
function projekt(i){const p=D.projekte[i];geh(()=>{zeig(p.titel.replace(/^dd - /,''),'<div class="bilder">'+p.bilder.map(bild).join('')+'</div>'+(i<D.projekte.length-1?'<form><button type="button" class="senden" data-n>Nächstes Projekt →</button></form>':''));
  const n=innen.querySelector('[data-n]');if(n)n.onclick=()=>{weg.pop();projekt(i+1);};});}
const SEITEN={
 name:()=>SEITEN.buero(),
 projekte:()=>zeig('Projekte','<div class="raster">'+D.projekte.map((p,i)=>'<button type="button" data-i="'+i+'"'+(i%5===0?' class="gr"':'')+'><img src="'+p.bilder[0].src+'" alt="" loading="lazy"><span>'+E(p.titel.replace(/^dd - /,''))+'</span></button>').join('')+'</div>',()=>klick('.raster button',projekt)),
 buero:()=>zeig('Büro',D.buero),
 leistungen:()=>zeig('Leistungen',D.leistungen),
 wunder:()=>zeig('Wunder','<div class="wand">'+D.wunder.map((w,i)=>'<button type="button" data-i="'+i+'" aria-label="'+E(w.titel)+'"><img src="'+w.src+'" alt="" loading="lazy"></button>').join('')+'</div>',()=>klick('.wand button',i=>geh(()=>zeig(D.wunder[i].titel,'<div class="bilder">'+bild(D.wunder[i])+'</div>')))),
 links:()=>zeig('Links','<div class="zeilen">'+D.links.map(l=>'<a href="'+E(l.url)+'" target="_blank" rel="noopener"><b>'+E(l.name)+'</b><span>'+E(l.text)+'</span></a>').join('')+'</div>'),
 impressum:()=>zeig('Impressum','<div class="legal">'+D.impressum+'</div>'),
 kontakt:()=>zeig('Kontakt','<p><b>Cuong Tran-Viet</b>, Inhaber<br>dasein-design · Neulerchenfelderstrasse 42/6 · 1160 Wien<br><a href="tel:+436764822464">+43 676 4822 464</a></p><form><div class="wahl" role="group" aria-label="Worum geht es?">'+['Neubau','Umbau','Möbel','Etwas anderes'].map((x,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+x+'</button>').join('')+'</div><label>Name<input name="n" autocomplete="name"></label><label>Nachricht<textarea name="t" rows="5"></textarea></label><button class="senden">E-Mail an Cuong öffnen</button></form>',()=>{
   const f=innen.querySelector('form'),w=[...f.querySelectorAll('.wahl button')];w.forEach(b=>b.onclick=()=>w.forEach(x=>x.setAttribute('aria-pressed',x===b)));
   f.onsubmit=e=>{e.preventDefault();const a=w.find(x=>x.getAttribute('aria-pressed')==='true').textContent;location.href='mailto:cuong@dasein-design.net?subject='+encodeURIComponent('Anfrage: '+a)+'&body='+encodeURIComponent(f.t.value+'\n\n'+f.n.value);};})
};
function wort(w){const k=w.toLowerCase(),re=new RegExp('(^|[^A-Za-zÄÖÜäöüß])('+k+')(?![A-Za-zÄÖÜäöüß])','i');
  const alle=[].concat(D.wunder.map(x=>({src:x.src,text:x.text})),D.projekte.flatMap(p=>p.bilder),D.saetze.map(t=>({text:t})));
  const da=new Set();const t=alle.filter(x=>re.test(x.text)&&!da.has(x.text)&&da.add(x.text)).slice(0,8);
  geh(()=>zeig(w,'<div class="bilder">'+t.map(x=>{const m=E(x.text).replace(new RegExp('(^|[^A-Za-zÄÖÜäöüß])('+k+')(?![A-Za-zÄÖÜäöüß])','gi'),'$1<mark>$2</mark>');return x.src?'<figure><img src="'+x.src+'" alt="" loading="lazy"><figcaption>'+m+'</figcaption></figure>':'<p>'+m+'</p>';}).join('')+'</div>'));}
function auf(o){weg=[];o.typ==='menu'?geh(SEITEN[o.id]):o.typ==='projekt'?projekt(o.i):wort(o.t);}
document.querySelectorAll('nav [data-art]').forEach(b=>b.onclick=()=>{art=b.dataset.art;document.querySelectorAll('nav [data-art]').forEach(x=>x.setAttribute('aria-pressed',x===b));zeichnen();});
const kb=document.querySelector('nav [data-kaefer]');if(kb)kb.onclick=()=>{gelandet=false;zeichnen();};
const bb=document.querySelector('nav [data-bilder]');if(bb)bb.onclick=()=>{bilderAn=!bilderAn;bb.setAttribute('aria-pressed',bilderAn);zeichnen();};
const fb=document.querySelector('nav [data-farbe]');if(fb)fb.onclick=()=>{const a=document.body.classList.toggle('farbe');fb.setAttribute('aria-pressed',a);};
let tm,W0=innerWidth,H0=innerHeight;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(innerWidth!==W0||Math.abs(innerHeight-H0)>80){W0=innerWidth;H0=innerHeight;zeichnen();}},150);});
(document.fonts?Promise.all([document.fonts.load('500 20px BSC'),document.fonts.load('600 20px BSC')]):Promise.resolve()).then(zeichnen,zeichnen);
})();
