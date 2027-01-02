/* Käfer als Linienzeichnung über dem Foto (Steuart, 02.01.2027). Bild: img/kaefer-linien.svg, gezeichnet von tools/kaefer_linien.py */
(function(){ const K=document.getElementById('beetle'), st=K&&K.parentElement; if(!K) return;
  const L=document.createElement('div'); L.id='klin'; L.className='beetle'; L.setAttribute('aria-hidden','true'); L.innerHTML='<div class="whole"></div>';
  K.querySelectorAll('.bp').forEach(p=>L.appendChild(p.cloneNode(false))); K.after(L);
  const MASS=()=>L.offsetWidth;
  const E=(a,b)=>a+Math.random()*(b-a), ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches||!L.animate;
  let an=[], lauf=0;
  const los=f=>{ an.forEach(a=>a.cancel()); const ich=++lauf; L.classList.add('flug'); const W=L.offsetWidth, H=L.offsetHeight;
    an=[...L.querySelectorAll('.bp')].map(p=>{ const x=p.offsetLeft+p.offsetWidth/2-W/2, y=p.offsetTop+p.offsetHeight/2-H/2, n=Math.hypot(x,y)||1; return f(p,x,y,x/n,y/n); });
    Promise.all(an.map(a=>a.finished)).then(()=>{ if(ich===lauf){ an.forEach(a=>a.cancel()); an=[]; L.classList.remove('flug'); } }).catch(()=>{}); };
  /* Flug: groß & schwarz aus der Nähe herein, in Stücken; kurz vor dem Foto-Käfer offen stehen; einrasten, dann weiß auf dem Körper */
  const flug=()=>{ if(ruhig) return; const T=5000, M=MASS();
    los((p,x,y,ux,uy)=>{ const S=E(3,4.4), d=E(700,1300), l=E(3500,3850), w=E(.5,1)*M, g=E(.03,.085)*M;
      const fern=`translate(${x*(S-1)+ux*w}px,${y*(S-1)+uy*w}px) rotate(${E(-50,50)}deg) scale(${S})`, nah=`translate(${ux*g+x*.06}px,${uy*g+y*.06}px) scale(1.06)`;
      return p.animate([{offset:0,transform:fern,opacity:0},{offset:d/T,transform:fern,opacity:0,easing:'cubic-bezier(.3,.55,.25,1)'},{offset:(d+500)/T,opacity:1},
        {offset:l/T,transform:nah,opacity:1},{offset:4300/T,transform:nah,opacity:1,easing:'cubic-bezier(.6,0,.4,1.4)'},{offset:4580/T,transform:'none',opacity:1},{offset:1,transform:'none',opacity:1}],{duration:T,fill:'both'}); }); };
  /* ein Tipp: die Zeichnung geht etwas weiter auf als das Foto */
  const auf=()=>{ if(ruhig||an.length) return; const M=MASS();
    los((p,x,y,ux,uy)=>{ const g=E(.06,.16)*M, t=`translate(${ux*g}px,${uy*g}px) rotate(${E(-7,7)}deg)`;
      return p.animate([{transform:'none',offset:0,easing:'cubic-bezier(.2,.7,.3,1)'},{transform:t,offset:.24},{transform:t,offset:.8,easing:'cubic-bezier(.6,0,.4,1.4)'},{transform:'none',offset:1}],{duration:2150,fill:'both'}); }); };
  K.addEventListener('kaefer',e=>e.detail==='flug'?flug():auf());
  if(K.classList.contains('fly')) flug();
})();
