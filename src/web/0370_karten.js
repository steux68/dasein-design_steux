/* 01.01.2027 Karten: legt die weißen Karten hinter den Inhalt (Stil in 0370_karten.css). Downloads & Kontakt haben zwei Karten; --k2 = Anfang der zweiten */
(function(){
 const Z=[...document.querySelectorAll('.rz')],zwei={'rz-dl':'.lkt','rz-ko':'.imps'};
 const karte=c=>{const i=document.createElement('i');i.className='kt'+c;i.setAttribute('aria-hidden','true');return i;};
 const P=[];
 Z.forEach(z=>{const k=Object.keys(zwei).find(x=>z.classList.contains(x)),t=k&&z.querySelector(zwei[k]);
  if(t){z.prepend(karte(' oben'),karte(' unten'));P.push([z,t]);}else z.prepend(karte(''));});
 const mess=()=>P.forEach(([z,t])=>{const y=Math.round(t.getBoundingClientRect().top-z.getBoundingClientRect().top-12)+'px';if(z.style.getPropertyValue('--k2')!==y)z.style.setProperty('--k2',y);});
 mess();addEventListener('resize',mess);
 if(window.ResizeObserver){const ro=new ResizeObserver(mess);P.forEach(([z])=>ro.observe(z));}
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mess);
})();
