# 28.11.2026: Look-Audit (in PASSAGE-Projekt: AUDIT_LOOK_2026-11-28.md):
# Schriftgrößen nur 12/14/16: „Alle Projekte / Alle Links“ und die Zahl 13 -> 12 px (.12em wie die Balken), DE | EN 11 -> 12 px.
# ↑-Knopf (#toTop) wird ausgeblendet, solange die Zoom-Kreise der Karte (.mz) im Bild sind (lagen übereinander).
# Knöpfe „aktualisieren“ / „start“ 36 -> 44 px (groß).
# Aufruf: python3 tools/look_phone_patch.py
import re
p='phone/index.html';s=open(p,encoding='utf-8').read()
BLK=('<style id="look-css">/* 28.11. Look-Audit */'
 'html body .cvb.more .mo .de{font-size:12px!important;letter-spacing:.12em!important}html body .cvb.more .mo .mn{font-size:12px!important}'
 'html body #ddlang button{font-size:12px!important}html body #updbtn,html body #homebtn{height:44px!important}'
 'html body.mzv #toTop#toTop{opacity:0!important;pointer-events:none!important}</style>'
 '<script id="look-js">(function(){var z=document.querySelector(".mz");if(!z||!("IntersectionObserver" in window))return;'
 'new IntersectionObserver(function(e){document.body.classList.toggle("mzv",e[0].isIntersecting);},{threshold:0}).observe(z);})();</script>')
s=re.sub(r'<style id="look-css">.*?</script>','',s,flags=re.S)
s=s.replace('</body>',BLK+'\n</body>',1)
s=re.sub(r'const V="\d+"','const V="20261128214500"',s,count=1)
open(p,'w',encoding='utf-8').write(s)
open('phone/version.json','w').write('{"v": "20261128214500"}')
print('ok')
