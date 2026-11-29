#!/usr/bin/env python3
"""dasein-Website (Desktop) · index.html aus den Quellteilen in src/web/ bauen (wie PASSAGE, 29.11.2026).

So wird gearbeitet:
  1. Den passenden Teil in src/web/ ändern (CSS, JS oder HTML; Reihenfolge steht in teile.json).
  2. python3 src/bauen_web.py           -> neue Version (Zeitstempel) in phone/version.txt & .json, schreibt index.html
  3. python3 tests/rundgang_web.py      -> Rundgang durch alle Tabs & Pop-ups (läuft auch automatisch bei jedem Push)
index.html nie direkt ändern: sie wird beim nächsten Bauen überschrieben.
  --gleich    bauen ohne neue Version (z. B. nach reinem Aufräumen)
  --pruefen   nur vergleichen, ob index.html zum Quellstand passt (für den automatischen Test)
"""
import json, os, sys, time

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = os.path.join(root, 'src', 'web')
vtxt = os.path.join(root, 'version.txt')

def bauen(version):
    teile = json.load(open(os.path.join(app, 'teile.json'), encoding='utf8'))
    out = []
    for t in teile:
        text = t['text'] if 'text' in t else open(os.path.join(app, t['datei']), encoding='utf8', newline='').read()
        if t['art'] == 'style' and text.count('{') != text.count('}'):   # halb gelöschte CSS-Regel bricht alles danach
            sys.exit('Klammern { } passen nicht in %s' % t.get('datei'))
        out.append(text if t['art'] == 'html' else t['tag'] + text + '</%s>' % t['art'])
    return ''.join(out).replace('{{VERSION}}', version), len(teile)

ziel = os.path.join(root, 'index.html')
version = open(vtxt, encoding='utf8').read().strip()
if '--pruefen' in sys.argv:
    html, n = bauen(version)
    if open(ziel, encoding='utf8', newline='').read() != html:
        print('index.html passt NICHT zum Quellstand in src/web/. Bitte python3 src/bauen_web.py ausführen und mit committen.')
        sys.exit(1)
    print('index.html passt zum Quellstand (Version %s)' % version); sys.exit(0)
if '--gleich' not in sys.argv:
    version = time.strftime('%Y%m%d%H%M%S')
    open(vtxt, 'w', encoding='utf8').write(version)
html, n = bauen(version)
open(ziel, 'w', encoding='utf8', newline='').write(html)
print('index.html gebaut: %d Teile, %d KB, Version %s' % (n, len(html.encode('utf8')) // 1024, version))
