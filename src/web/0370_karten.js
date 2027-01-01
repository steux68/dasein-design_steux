/* 01.01.2027 Karten: legt die weißen Karten hinter den Inhalt; wo sie liegen, sagt das Raster (0370_karten.css). Downloads & Kontakt haben zwei */
document.querySelectorAll('.rz').forEach(z=>{const zwei=z.matches('.rz-dl,.rz-ko');
 (zwei?[' oben',' unten']:['']).forEach(c=>{const i=document.createElement('i');i.className='kt'+c;i.setAttribute('aria-hidden','true');z.prepend(i);});});
