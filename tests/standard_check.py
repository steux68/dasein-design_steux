#!/usr/bin/env python3
"""Einheit-Pruefer: haelt den Design-Standard (RAHMEN_DESIGN_GEMEINSAM.md) beim Bauen ein.
Prueft src/phone und src/web (CSS & JS) auf: Hex-Farben, font-size in px, Abstaende (padding/margin/gap) in px.
Ratsche: Der heutige Bestand steht in tests/standard_basis.json. Neue Werte oder mehr Vorkommen eines
Wertes als in der Basis lassen den Test scheitern. Bewusste Ausnahme: python3 tests/standard_check.py --basis
(danach Standard in RAHMEN_DESIGN_GEMEINSAM.md anpassen)."""
import re,glob,json,sys,collections,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEITER={0,4,8,12,18,24}
SCHRIFT={35,22,16,14,12,11}
# Standard-Farben: immer erlaubt, egal wie oft (Grautoene, Neon, Rot, Richtig, Falsch, Faelle)
ERLAUBT={'#fff','#000','#1a1a1a','#222','#3a3c37','#6e6e6a','#9a9a96','#b8b8b8','#ebebeb','#f4f4f2','#e4e4e0','#d6d6d2','#c9c9c4','#e9e9e6','#ededeb','#cdff3e','#e30613','#1e7d34','#e8f3ea','#fbe3e1','#f0be83','#c3ccfc','#a98ae0','#8a8a86','#555','#1a5fd0'}
def scan():
    c={'farbe':collections.Counter(),'schrift':collections.Counter(),'abstand':collections.Counter()}
    for f in sorted(glob.glob(R+'/src/phone/*.css')+glob.glob(R+'/src/phone/*.js')+glob.glob(R+'/src/web/*.css')+glob.glob(R+'/src/web/*.js')):
        s=open(f).read()
        s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
        for h in re.findall(r'#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b',s): 
            if h.lower() not in ERLAUBT: c['farbe'][h.lower()]+=1
        for v in re.findall(r'font-size\s*:\s*(\d+(?:\.\d+)?)px',s):
            if float(v) not in SCHRIFT: c['schrift'][v+'px']+=1
        for m in re.finditer(r'(?:padding|margin|gap)(?:-(?:top|right|bottom|left|block|inline))?\s*:\s*([^;}{]+)',s):
            for v in re.findall(r'(?<![\w.#-])(-?\d+(?:\.\d+)?)px',m.group(1)):
                if float(v) not in LEITER: c['abstand'][v+'px']+=1
    return {k:dict(v) for k,v in c.items()}
now=scan()
bp=R+'/tests/standard_basis.json'
if '--basis' in sys.argv:
    json.dump(now,open(bp,'w'),indent=0,sort_keys=True);print('Basis geschrieben:',{k:len(v) for k,v in now.items()});sys.exit(0)
base=json.load(open(bp))
bad=[]
for k in now:
    for v,n in now[k].items():
        if n>base.get(k,{}).get(v,0): bad.append('%s %s: %d (Basis %d)'%(k,v,n,base.get(k,{}).get(v,0)))
if bad:
    print('STANDARD VERLETZT (neue Abweichungen vom Design-Standard):');[print(' ',b) for b in bad];sys.exit(1)
print('Standard eingehalten (Farben %d, Schrift %d, Abstaende %d Sonderwerte im Bestand)'%tuple(len(base[k]) for k in('farbe','schrift','abstand')))
