"""Vorher/Nachher: vergleicht zwei Bilder-Ordner von rundgang_phone.py --bilder (gleiche Dateinamen).
Aufruf: python3 tests/vergleich.py VORHER NACHHER   -> listet Ansichten mit Unterschied, schreibt diff_*.png nach NACHHER"""
import os, sys
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]; n = 0
for f in sorted(os.listdir(a)):
    if not f.endswith('.png') or f.startswith('diff_'): continue
    if not os.path.exists(os.path.join(b, f)): print('fehlt:', f); n += 1; continue
    x, y = Image.open(os.path.join(a, f)).convert('RGB'), Image.open(os.path.join(b, f)).convert('RGB')
    if x.size != y.size: print('andere Größe:', f, x.size, y.size); n += 1; continue
    d = ImageChops.difference(x, y); box = d.getbbox()
    if box:
        px = sum(1 for v in [0]) * 0 + d.convert("L").point(lambda v: 255 if v > 24 else 0).histogram()[255]
        if px: print('anders: %-32s %6d px  %s' % (f, px, box)); n += 1; d.point(lambda v: min(255, v * 4)).save(os.path.join(b, 'diff_' + f))
print('gleich' if not n else '%d Ansichten anders' % n); sys.exit(1 if n else 0)
