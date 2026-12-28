#!/usr/bin/env python3
"""Testseite wort.html (28.12.2026): eine Seite aus Wörtern. Liest Texte & Bilder aus den Quellen der dasein-App.
python3 tools/wort_bauen.py  ->  wort.html (nirgends verlinkt, noindex). Die echte Website bleibt unverändert."""
import json, os, re, html
r = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lies = lambda p: open(os.path.join(r, p), encoding='utf8').read()
seite, app, bt, lang = lies('src/phone/0290_seite.html'), lies('src/phone/0300_app.js'), lies('src/phone/0295_bildtexte.js'), lies('lang.js')
TXT = {os.path.basename(k): json.loads('"%s"' % de) for k, de in re.findall(r'"([^"]+\.webp)":\["((?:[^"\\]|\\.)*)"', bt)}
pfad = lambda p: p.replace('../img/', 'img/')
text = lambda p: TXT.get(os.path.basename(p), '')
P = json.JSONDecoder().raw_decode(app[app.index('const P=') + 8:])[0]
projekte = [{'titel': p['t'], 'bilder': [{'src': pfad(i), 'text': text(i)} for i in p['imgs']]} for p in P]
wunder = []
for tag in re.findall(r'<button type="button" class="wg"[^>]*>', seite):
    a = dict(re.findall(r'data-(\w+)="([^"]*)"', tag))
    if 'img' in a:
        wunder.append({'src': pfad(a['img']), 'titel': html.unescape(a.get('line', '')), 'text': text(a['img'])})
links = []
block = seite[seite.index('id="g-links"'):seite.index('id="contact"')]
for url, innen in re.findall(r'<a [^>]*href="(https?://[^"]+)"[^>]*>(.*?)</a>', block, re.S):
    t = [html.unescape(x).strip() for x in re.sub(r'<[^>]+>', '\n', innen).split('\n') if x.strip()]
    if t: links.append({'url': url, 'name': t[0], 'text': ' '.join(t[1:])})
a = seite.index('id="g-legal"'); a = seite.index('>', a) + 1
legal = seite[a:seite.index('</section>', a)]
legal = legal[:legal.rfind('<button') if '<button' in legal else len(legal)]
legal = re.sub(r'\s(class|id|data-[\w-]+|style)="[^"]*"', '', legal)
legal = re.sub(r'(</div>\s*)+$', '', legal.strip())
legal = re.sub(r'^(<div>\s*)*<(h\d|p)>\s*IMPRESSUM\s*</\2>', r'\1', legal, flags=re.I)
p = lambda t: '<p>%s</p>' % t
bio = ['dasein-design ist ein Architektur- & Designbüro in Wien. Inhaber ist seit 2003 Cuong Tran-Viet; Steuart J Mackenzie Harrison, Architekt, arbeitet mit.',
       'Wir planen Wohnungen, Häuser, Höfe & Innenräume, dazu Möbel, Ausstellungen & Grafik.',
       'Beide haben an der Mackintosh School of Architecture in Glasgow studiert & sind als Architekten in Österreich (Ziviltechniker) & Großbritannien (ARB) eingetragen.',
       'Wir arbeiten auf Deutsch & Englisch & betreuen jedes Projekt selbst, vom Vorentwurf bis zur Bauaufsicht.']
leist = [('Vom Entwurf bis zur Baustelle', 'Wir übernehmen alle Phasen, vom Vorentwurf über die Ausführungsplanung bis zur örtlichen Bauaufsicht. Möbel & Grafik planen wir mit.'),
         ('Projekte', 'Seit 2003 planen wir kleine & mittlere Projekte, hauptsächlich in Wien: Einfamilienhäuser, Wohnungen & Kleingartenhäuser, eine Hotel-Pension, ein Büro, Ateliers mit Café-Bar & ein Klavier-Übungsstudio. Wir haben auch Ausstellungen & Möbel gestaltet.'),
         ('Digital', 'Wir planen digital, von der Skizze bis zum fertigen Plan, vor allem mit Archicad.')]
mensch = lambda n, rolle: '<div><h3>%s</h3><p>%s</p></div>' % (n, rolle)
buero = ''.join(map(p, bio)) + '<div class="zwei">' + mensch('Cuong Tran-Viet', 'Architekt · Inhaber') + mensch('Steuart J Mackenzie Harrison', 'Architekt · Mitarbeit') + '</div>'
D = {'projekte': projekte, 'wunder': wunder, 'links': links, 'impressum': legal, 'buero': buero,
     'leistungen': ''.join('<h3>%s</h3><p>%s</p>' % x for x in leist), 'saetze': bio + [t for _, t in leist]}
daten = json.dumps(D, ensure_ascii=False).replace('</', '<\\/')
out = ('<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  '<meta name="robots" content="noindex,nofollow"><title>dasein-design · Wortseite (Test)</title><link rel="icon" href="img/m-mark.png">'
  '<style>' + lies('src/wort/wort.css') + '</style></head><body><h1>dasein-design, Architektur & Design in Wien</h1><main aria-label="Alle Wörter"></main>'
  '<nav aria-label="Ansicht"><button type="button" data-art="streifen" aria-pressed="true">Streifen</button><button type="button" data-art="felder" aria-pressed="false">Felder</button><button type="button" data-farbe aria-pressed="false">Farbe</button></nav>'
  '<dialog aria-labelledby="dt"><div class="kopf"><button type="button">×</button><h2 id="dt"></h2></div><div class="innen"></div></dialog>'
  '<script>window.WD=' + daten + '</script><script>' + lies('src/wort/wort.js') + '</script></body></html>\n')
open(os.path.join(r, 'wort.html'), 'w', encoding='utf8').write(out)
c = out.replace('<body>', '<body data-art="collage">').replace('Wortseite (Test)', 'Collage (Test)')
c = re.sub(r'<nav aria-label="Ansicht">.*?</nav>', '<nav aria-label="Ansicht"><button type="button" data-bilder aria-pressed="true">Bilder</button><button type="button" data-kaefer>Käfer</button></nav>', c, count=1)
open(os.path.join(r, 'collage.html'), 'w', encoding='utf8').write(c)
print('wort.html', len(out) // 1024, 'KB ·', len(projekte), 'Projekte ·', len(wunder), 'Wunder ·', len(links), 'Links')
