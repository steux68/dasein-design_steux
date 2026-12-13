"""13.12.2026 (Steuart, Muster A2): feine Linien in mittlerem Grau. Schalter: FILIGRAN = False → alles wie vorher.
Wirkt nur auf die fertig gebaute Seite; die Quellteile bleiben unverändert."""
import re
FILIGRAN = True
GRAU, DICK = '#8a8a86', '.75px'

def filigran(s):
    if not FILIGRAN:
        return s
    # Farbe: nur dort, wo #b8b8b8 eine Linie zeichnet
    s = re.sub(r'#b8b8b8(?= 0 (?:\d|var\())', GRAU, s)
    s = re.sub(r'((?:dotted|dashed) )#b8b8b8', r'\g<1>' + GRAU, s)
    s = re.sub(r'(--(?:line|dot|c):)#b8b8b8', r'\g<1>' + GRAU, s)
    # Stärke
    s = re.sub(r'1\.5px dotted', '1px dotted', s)
    s = re.sub(r'(?<=100% )1px\b', DICK, s)
    s = re.sub(r'(?<![\d.])1px(?= 100%)', '.9px', s)   # senkrecht: darunter verschwinden einzelne Linien
    s = re.sub(r'(7px\)|18px|36px\)) 1px(?= no-repeat)', r'\g<1> ' + DICK, s)
    # Verbindungslinie in Sehen (SVG)
    s = s.replace('stroke="#b8b8b8" stroke-width="1.2"', 'stroke="%s" stroke-width=".9"' % GRAU)
    return s
