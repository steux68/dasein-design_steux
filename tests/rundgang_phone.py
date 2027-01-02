"""dasein-App · Rundgang durch alle Ansichten (wie PASSAGE tests/rundgang.py, 29.11.2026).

Öffnet phone/index.html wie ein Handy (390 × 844, Touch), geht durch alle 5 Tabs, alle Projekt-Pop-ups,
alle Lebensläufe, das ganze Impressum, Wunder mit Pop-up, den EN-Hinweis und die Zurück-Taste.
Schlägt fehl bei
  - JavaScript-Fehlern
  - sichtbaren Platzhaltern (Lorem, smaller text example, Demo …)
  - kaputten Abläufen (Pop-up geht nicht auf, Tab zeigt nichts …)
Bekannte offene Stellen (Impressum: ATU, Ministerium) werden nur gemeldet.
Aufruf im Repo-Ordner:  python3 tests/rundgang_phone.py [--bilder ORDNER]
  --bilder ORDNER  speichert von jeder Ansicht ein Bildschirmfoto (zum Vorher/Nachher-Vergleich)
Braucht:  pip install playwright && python3 -m playwright install chromium
"""
import os, sys, re, subprocess, time
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad = re.compile(r'(?i)lorem|smaller text example|\bdemo\b|PDF folgt|PDF follows|coming soon|undefined|NaN')
offen = re.compile(r'bitte ergänzen|bitte bestätigen|bitte prüfen|rechtlich zu prüfen')
bilder = sys.argv[sys.argv.index('--bilder') + 1] if '--bilder' in sys.argv else None
if bilder: os.makedirs(bilder, exist_ok=True)
PORT = 8766
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = f'http://localhost:{PORT}/phone/index.html'
errs, hits, fails, notes = [], [], [], set(); seen = 0
STILL = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}'
try:
 with sync_playwright() as p:
  b = p.chromium.launch(args=['--no-sandbox'])
  c = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, reduced_motion='reduce', device_scale_factor=1)
  c.route(re.compile(r'^https?://(?!localhost)'), lambda r: r.abort())
  pg = c.new_page()
  pg.on('pageerror', lambda e: errs.append(('pageerror', str(e))))
  pg.on('console', lambda m: m.type == 'error' and 'net::' not in m.text and 'Failed to load' not in m.text and errs.append(('console', m.text)))
  def chk(lbl, foto=True):
   global seen
   seen += 1
   t = pg.evaluate('document.body.innerText')
   for m in bad.finditer(t): hits.append((lbl, t[max(0, m.start()-40):m.end()+30].replace('\n', ' ')))
   for m in offen.finditer(t): notes.add(m.group(0))
   if bilder and foto:
    pg.add_style_tag(content=STILL); pg.wait_for_timeout(150)
    pg.screenshot(path=os.path.join(bilder, '%03d_%s.png' % (seen, re.sub(r'[^a-z0-9]+', '-', lbl.lower()))))
  def must(cond, lbl):
   if not cond: fails.append(lbl)
  pg.goto(U); pg.wait_for_timeout(2500); chk('start')
  must(pg.evaluate("document.querySelectorAll('.tabA button').length") == 5, 'fünf Tabs')
  for k in ['us', 'services', 'projects', 'downloads', 'contact']:
   pg.click(f'.tabA button[data-k="{k}"]'); pg.wait_for_timeout(500)
   must(pg.evaluate("document.body.dataset.tab") == k, 'Tab ' + k)
   must(pg.evaluate("document.querySelector('main').innerText.trim().length") > 50, 'Tab zeigt Inhalt ' + k)
   chk('tab-' + k)
   pg.evaluate("scrollTo(0,document.documentElement.scrollHeight)"); pg.wait_for_timeout(400); chk('tab-' + k + '-ende')
  # Seitenmenü: Lasche öffnet, erster Tipp klappt auf, Zurück schließt nur das Menü
  pg.wait_for_function("window.bmAuf&&!document.getElementById('bmG').classList.contains('weg')", timeout=8000)
  pg.click('#bmG'); pg.wait_for_timeout(500)
  must(pg.evaluate("bmAuf()&&document.querySelectorAll('#bmP .bmv').length===5"), 'Seitenmenü geht auf')
  if not pg.evaluate("document.querySelectorAll('#bmP .bmv')[2].getAttribute('aria-expanded')==='true'"): pg.click('#bmP .bma>li:nth-child(3)>.bmv')
  pg.wait_for_timeout(300); chk('seitenmenue')
  must(pg.evaluate("bmAuf()"), 'Seitenmenü bleibt beim Aufklappen offen')
  pg.evaluate("history.back()"); pg.wait_for_timeout(700)
  must(not pg.evaluate("bmAuf()"), 'Zurück schließt das Seitenmenü')
  # Lebensläufe
  pg.click('.tabA button[data-k="us"]'); pg.wait_for_timeout(1800)
  n = pg.evaluate("document.querySelectorAll('#us .cvb:not(.more)').length")
  for i in range(n):
   el = pg.query_selector_all('#us .cvb:not(.more)')[i]
   if el.is_visible():
    el.scroll_into_view_if_needed(); pg.wait_for_timeout(500); el.click(); pg.wait_for_timeout(900)   # gleich nach dem Scrollen zählt ein Tipp nicht; Knopf 0 & 1 öffnen, 2 & 3 schließen
    must(i > 1 or el.get_attribute('aria-expanded') == 'true', 'Lebenslauf %d geht auf' % i)
    must(pg.evaluate("e=>getComputedStyle(e.querySelector('.cvt'),'::after').content", el) == 'none', 'fremdes Wort im Knopf Lebenslauf %d' % i)
    chk('lebenslauf-%d' % i)
  # 24.12.: deutsche Fassung muss deutsch sein (Text geändert, aber lang.js vergessen?)
  must(pg.evaluate("""![...document.querySelectorAll('#g-bio p,#us .intro,#downloads .intro,#services p')].some(p=>/\\b(the|and|with|we)\\b/i.test(p.textContent))"""), 'englischer Text in der deutschen Fassung')
  # Projekt-Pop-ups
  pg.click('.tabA button[data-k="projects"]'); pg.wait_for_timeout(500)
  for b2 in pg.query_selector_all('#projects .more'):
   if b2.is_visible(): b2.click(); pg.wait_for_timeout(300)
  tiles = pg.evaluate("document.querySelectorAll('#projects .tile').length")
  must(tiles >= 11, 'elf Projekte')
  for i in range(tiles):
   t = pg.query_selector_all('#projects .tile')[i]
   t.scroll_into_view_if_needed(); t.click(); pg.wait_for_timeout(500)
   must(pg.evaluate("!!document.querySelector('dialog#lb[open]')"), 'Projekt-Pop-up %d geht auf' % i)
   chk('projekt-%02d' % i, foto=i < 2)
   pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
   must(not pg.evaluate("!!document.querySelector('dialog#lb[open]')"), 'Projekt-Pop-up %d geht zu' % i)
  # Niedrige Handys (iPhone mit Browserleisten, 02.01.2027): jede Angabe jedes Projekts ist zu sehen oder durch Wischen zu erreichen, nichts bleibt hinter der unteren Leiste
  for w0, h0 in [(390, 664), (320, 640), (844, 390)]:
   pg.set_viewport_size({'width': w0, 'height': h0}); pg.wait_for_timeout(500)
   for i in range(tiles):
    pg.evaluate("i=>document.querySelectorAll('#projects .tile')[i].click()", i); pg.wait_for_timeout(150)
    weg = pg.evaluate("""()=>{const L=document.getElementById('lb'),K=document.querySelector('.tabA button').getBoundingClientRect().top-8;
     const schiebt=e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight;
     return [...L.querySelectorAll('#lt,#tx p,#dl dt,#dl dd')].filter(x=>{
      for(let e=x;e&&L.contains(e);e=e.parentElement)if(schiebt(e))e.scrollTop=Math.max(0,e.scrollTop+x.getBoundingClientRect().bottom-K);
      const r=x.getBoundingClientRect();return r.bottom>K+1||r.top<L.getBoundingClientRect().top}).map(x=>x.textContent.slice(0,20))}""")
    must(not weg, 'Projekt-Pop-up %d bei %d x %d: nicht erreichbar: %s' % (i, w0, h0, ', '.join(weg)))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(50)
  pg.set_viewport_size({'width': 390, 'height': 844}); pg.wait_for_timeout(500)
  # Impressum ganz
  pg.click('.tabA button[data-k="contact"]'); pg.wait_for_timeout(400)
  for b2 in pg.query_selector_all('#legal .more, #legal .cvb'):
   if b2.is_visible(): b2.scroll_into_view_if_needed(); b2.click(); pg.wait_for_timeout(300)
  chk('impressum-ganz')
  # Wunder
  pg.click('#wsw'); pg.wait_for_timeout(1200)
  must(pg.evaluate("!document.getElementById('wonder').hidden"), 'Wunder geht auf')
  chk('wunder')
  w = [x for x in pg.query_selector_all('#wonder .wg') if x.is_visible()]
  must(len(w) > 10, 'Wunder-Bilder')
  if w:
   w[0].click(); pg.wait_for_timeout(700)
   must(pg.evaluate("!document.getElementById('wpop').hidden"), 'Wunder-Pop-up geht auf'); chk('wunder-popup')
   pg.go_back(); pg.wait_for_timeout(500)
   must(pg.evaluate("document.getElementById('wpop').hidden"), 'Zurück schließt Wunder-Pop-up')
  pg.click('#wsw'); pg.wait_for_timeout(800)
  must(pg.evaluate("document.getElementById('wonder').hidden"), 'Wunder geht zu')
  # EN-Hinweis
  pg.click('#ddlang button[data-l="en"]'); pg.wait_for_timeout(300)
  must(pg.evaluate("document.documentElement.lang") == 'de', 'bleibt Deutsch')
  must(pg.evaluate("!!document.querySelector('.enT.on')"), 'EN-Hinweis')
  b.close()
finally:
 srv.terminate()
print('Ansichten:', seen)
print('JS-Fehler:', len(errs)); [print(' ', e) for e in errs[:10]]
print('Platzhalter:', len(hits)); [print(' ', h) for h in hits[:20]]
print('Abläufe kaputt:', len(fails)); [print(' ', f) for f in fails]
if notes: print('Bekannt offen (nur Hinweis):', ', '.join(sorted(notes)))
sys.exit(1 if errs or hits or fails else 0)
