# Offline-Liste für sw.js (Audit F2, 29.11.2026, nach dem Muster von PASSAGE src/offline_liste.py).
# Website: nur die Seite selbst (index.html), ihre Bilder werden beim ersten Ansehen gespeichert.
# Sucht alle eigenen Dateien, die phone/index.html braucht (Bilder, Schrift, Code), und schreibt sie zwischen
# /*LISTE*/ … /*ENDE*/ in sw.js. Neue Version im Cache-Namen, damit Handys den neuen Stand holen.
# Aufruf aus dem Repo-Ordner: python3 tools/offline_liste.py
import re, os, time
page=open('phone/index.html',encoding='utf-8').read()
SHELL=['./','index.html','phone/','phone/index.html','phone/common.js','lang.js','fonts.css','manifest.webmanifest',
       'icon-192.png','icon-512.png','apple-touch-icon.png']
SHELL=[u for u in SHELL if u.endswith('/') or os.path.isfile(u)]
rest=set()
for m in re.finditer(r'\.\./((?:img|fonts)/[A-Za-z0-9_\-./]+\.(?:webp|png|jpe?g|svg|gif|woff2?))',page): rest.add(m.group(1))
# Schriften aus fonts.css (nur Latin, das reicht für DE/EN)
if os.path.isfile('fonts.css'):
    for m in re.finditer(r'url\(([^)]+)\)',open('fonts.css',encoding='utf-8').read()):
        u=m.group(1).strip('\'" ')
        u=os.path.normpath(u).lstrip('./') if not u.startswith('fonts/') else u
        if 'latin' in u and os.path.isfile(u): rest.add(u)
# große Fotos (> 150 KB, meist nur in Pop-ups) nicht vorab laden: sie werden beim ersten Ansehen gespeichert
REST=sorted(u for u in rest if os.path.isfile(u) and (os.path.getsize(u)<=150_000 or u.endswith(('.svg','.woff2'))))
missing=sorted(u for u in rest if not os.path.isfile(u))
sw=open('sw.js',encoding='utf-8').read()
V=time.strftime('%Y%m%d%H%M')
liste='/*LISTE*/const SHELL='+repr(SHELL).replace("'",'"')+';\nconst REST='+repr(REST).replace("'",'"')+';/*ENDE*/'
sw=re.sub(r'/\*LISTE\*/.*?/\*ENDE\*/',lambda m:liste,sw,flags=re.S)
sw=re.sub(r"const CACHE='[^']*'","const CACHE='dd-offline-%s'"%V,sw)
open('sw.js','w',encoding='utf-8').write(sw)
size=sum(os.path.getsize(u) for u in REST+[s for s in SHELL if not s.endswith('/')])
print(len(SHELL),'shell,',len(REST),'Dateien,',round(size/1e6,1),'MB; fehlen:',missing)
