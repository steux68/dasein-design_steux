# phone: schnelle Fehler aus der Übergabe vom 29.11.2026 (Audit F1, F4, Platzhalter). Aufruf aus dem Repo-Ordner.
# F1: das unsichtbare 44-px-Tippfeld (.cvb::before) hing am nächsten positionierten Vorfahren & lag über dem Nachbarknopf:
#     Cuongs "ganzer Lebenslauf" öffnete Steuarts Lebenslauf. Lösung: .cvb{position:relative}
# F4: die gestrichelten Rahmenlinien lagen über Text & Fotos (z-index 45). Jetzt dahinter (z-index:-1), wie in PASSAGE.
# Platzhalter: "smaller text example" unter den Projekt-Kacheln & im alt-Text entfernt.
import sys, json, time
p='phone/index.html'; s=open(p,encoding='utf-8').read()
if '/* quickfix-29nov */' in s: print('schon angewendet'); sys.exit(0)
CSS='''
/* quickfix-29nov */
.cvb{position:relative}
.rule{z-index:-1}
'''
i=s.rindex('</style>'); s=s[:i]+CSS+s[i:]
n=s.count('smaller text example')
s=s.replace('<small>smaller text example</small>','').replace('smaller text example','')
old=s[s.index('const V="')+9:][:14]
V=time.strftime('%Y%m%d%H%M%S')
s=s.replace(f'"{old}"',f'"{V}"')
open(p,'w',encoding='utf-8').write(s)
open('phone/version.json','w').write(json.dumps({"v":V})+'\n')
open('phone/version.txt','w').write(V)
print('ok', n, 'Platzhalter entfernt, Version', old, '->', V)
