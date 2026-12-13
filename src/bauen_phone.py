#!/usr/bin/env python3
"""dasein-App · phone/index.html aus den Quellteilen in src/phone/ bauen (wie PASSAGE, 29.11.2026).

So wird gearbeitet:
  1. Den passenden Teil in src/phone/ ändern (CSS, JS oder HTML; Reihenfolge steht in teile.json).
  2. python3 src/bauen_phone.py           -> neue Version (Zeitstempel) in phone/version.txt & .json, schreibt phone/index.html
  3. python3 tests/rundgang_phone.py      -> Rundgang durch alle Tabs & Pop-ups (läuft auch automatisch bei jedem Push)
phone/index.html nie direkt ändern: sie wird beim nächsten Bauen überschrieben.
  --gleich    bauen ohne neue Version (z. B. nach reinem Aufräumen)
  --pruefen   nur vergleichen, ob phone/index.html zum Quellstand passt (für den automatischen Test)
"""
import json, os, sys, time

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = os.path.join(root, 'src', 'phone')
vtxt = os.path.join(root, 'phone', 'version.txt')

def bauen(version):
    teile = json.load(open(os.path.join(app, 'teile.json'), encoding='utf8'))
    out, spaet, im_body = [], [], False   # Styles hinter <body> kommen in den Kopf: sonst greifen sie erst nach dem ersten Zeichnen und die Seite springt (Layout-Verschiebung)
    for t in teile:
        text = t['text'] if 'text' in t else open(os.path.join(app, t['datei']), encoding='utf8', newline='').read()
        if t['art'] == 'style' and text.count('{') != text.count('}'):   # halb gelöschte CSS-Regel bricht alles danach
            sys.exit('Klammern { } passen nicht in %s' % t.get('datei'))
        teil = text if t['art'] == 'html' else t['tag'] + text + '</%s>' % t['art']
        if t['art'] == 'style' and im_body: spaet.append(teil); continue
        if t['art'] == 'html' and '<body' in text: im_body = True
        out.append(teil)
    html = '\n'.join(out)
    if spaet: html = html.replace('</head>', '\n'.join(spaet) + '\n</head>', 1)
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from filigran import filigran
    return filigran(html.replace('{{VERSION}}', version)), len(teile)

ziel = os.path.join(root, 'phone', 'index.html')
version = open(vtxt, encoding='utf8').read().strip()
if '--pruefen' in sys.argv:
    html, n = bauen(version)
    if open(ziel, encoding='utf8', newline='').read() != html:
        print('phone/index.html passt NICHT zum Quellstand in src/phone/. Bitte python3 src/bauen_phone.py ausführen und mit committen.')
        sys.exit(1)
    print('phone/index.html passt zum Quellstand (Version %s)' % version); sys.exit(0)
if '--gleich' not in sys.argv:
    version = time.strftime('%Y%m%d%H%M%S')
    open(vtxt, 'w', encoding='utf8').write(version)
    open(os.path.join(root, 'phone', 'version.json'), 'w', encoding='utf8').write(json.dumps({'v': version}) + '\n')
html, n = bauen(version)
open(ziel, 'w', encoding='utf8', newline='').write(html)
print('phone/index.html gebaut: %d Teile, %d KB, Version %s' % (n, len(html.encode('utf8')) // 1024, version))
