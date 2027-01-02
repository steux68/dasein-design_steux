"""dasein-Website (Desktop) · Rundgang durch alle Ansichten (wie tests/rundgang_phone.py, 29.11.2026).

Öffnet index.html wie ein Laptop (1280 × 800), geht durch alle Seiten, alle 11 Projekt-Pop-ups,
beide Lebensläufe, das ganze Impressum, Wunder mit Pop-up, die Suche und den EN-Hinweis.
Schlägt fehl bei JavaScript-Fehlern, sichtbaren Platzhaltern und kaputten Abläufen.
Bekannte offene Stellen (Impressum: ATU, Ministerium) werden nur gemeldet.
Aufruf im Repo-Ordner:  python3 tests/rundgang_web.py [--bilder ORDNER]
"""
import os, sys, re, subprocess, time
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad = re.compile(r'(?i)lorem|smaller text example|\bdemo\b|coming soon|undefined|NaN')
offen = re.compile(r'bitte ergänzen|bitte bestätigen|bitte prüfen|rechtlich zu prüfen')
bilder = sys.argv[sys.argv.index('--bilder') + 1] if '--bilder' in sys.argv else None
if bilder: os.makedirs(bilder, exist_ok=True)
PORT = 8767
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = f'http://localhost:{PORT}/index.html'
errs, hits, fails, notes = [], [], [], set(); seen = 0
STILL = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}'
try:
 with sync_playwright() as p:
  b = p.chromium.launch(args=['--no-sandbox'])
  c = b.new_context(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce', device_scale_factor=1)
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
  pg.goto(U); pg.wait_for_timeout(3000); chk('start')
  must(pg.evaluate("location.pathname").endswith('index.html'), 'bleibt auf der Desktop-Seite')
  for a in ['services', 'projects', 'downloads', 'contact']:
   pg.click(f'.hot.tab[href="#{a}"]'); pg.wait_for_timeout(1200)
   must(pg.evaluate(f"Math.abs(document.getElementById('{a}').getBoundingClientRect().top-document.getElementById('scroller').getBoundingClientRect().top)<4"), 'Seite ' + a)
   must(pg.evaluate(f"document.querySelector('.hot.tab[href=\"#{a}\"]').classList.contains('cur')"), 'Menü markiert ' + a)
   chk('seite-' + a)
  pg.click('.hot.tab[href="#services"]'); pg.wait_for_timeout(1000)
  must(pg.evaluate("document.querySelectorAll('.kl .kli').length") == 3, 'drei offene Leistungskarten mit Zeichen')
  must(pg.evaluate("document.querySelectorAll('.kk').length") == 0, 'Partnerschaft-Karte ist im Text über uns aufgegangen')
  chk('leistungskarten')
  for i in range(0):
   pg.locator('.kk').nth(i).hover(); pg.wait_for_timeout(600)
   must(pg.evaluate(f"getComputedStyle(document.querySelectorAll('.kk .kv')[{i}]).opacity") == '1', 'Klappkarte %d klappt auf' % i)
   if i == 0: chk('klappkarte-partnerschaft')
  pg.mouse.move(5, 5); pg.wait_for_timeout(500)
  for k in ('1', '2'):
   pg.click(f'.dcvn[data-k="{k}"]'); pg.wait_for_timeout(600)
   must(pg.evaluate(f"!document.getElementById('cvm{k}').hidden"), 'Lebenslauf %s geht auf' % k)
   chk('lebenslauf-' + k)
   pg.click(f'.dcvn[data-k="{k}"]'); pg.wait_for_timeout(500)
  pg.click('.hot.tab[href="#projects"]'); pg.wait_for_timeout(1000)
  n = pg.evaluate("document.querySelectorAll('.proj').length"); must(n == 11, 'elf Projekte')
  for i in range(n):
   pg.evaluate(f"document.querySelectorAll('.proj')[{i}].click()"); pg.wait_for_timeout(500)
   must(pg.evaluate("!!document.querySelector('dialog#lb[open]')"), 'Projekt-Pop-up %d geht auf' % i)
   chk('projekt-%02d' % i, foto=i < 2)
   pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
   must(not pg.evaluate("!!document.querySelector('dialog#lb[open]')"), 'Projekt-Pop-up %d geht zu' % i)
  pg.click('.hot.tab[href="#contact"]'); pg.wait_for_timeout(1000)
  pg.click('#dimp'); pg.wait_for_timeout(600)
  must(pg.evaluate("!document.getElementById('impmore').hidden"), 'Impressum geht auf')
  pg.evaluate("document.getElementById('scroller').scrollTo(0,document.getElementById('scroller').scrollHeight)"); pg.wait_for_timeout(500)
  chk('impressum-ganz')
  pg.click('#dimp'); pg.wait_for_timeout(400)
  pg.click('.hot.tab[href="#services"]'); pg.wait_for_timeout(1000)
  pg.click('.chrome.on a.impl.ib'); pg.wait_for_timeout(1500)
  must(pg.evaluate("!document.getElementById('impmore').hidden"), '[Impressum] rechts öffnet das Impressum')
  pg.click('#sbtn'); pg.wait_for_timeout(300); pg.fill('#sq', 'Wien'); pg.wait_for_timeout(600)
  must(pg.evaluate("document.querySelectorAll('#sres > *').length") > 0, 'Suche findet etwas'); chk('suche')
  pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
  pg.click('#dwsw'); pg.wait_for_timeout(1500)
  must(pg.evaluate("document.getElementById('dwsw').getAttribute('aria-pressed')") == 'true', 'Wunder geht auf'); chk('wunder')
  w = [x for x in pg.query_selector_all('.dwg') if x.is_visible()]
  must(len(w) > 10, 'Wunder-Bilder')
  if w:
   w[0].click(); pg.wait_for_timeout(700)
   must(pg.evaluate("!document.getElementById('dwpop').hidden"), 'Wunder-Pop-up geht auf'); chk('wunder-popup')
   must(not pg.evaluate("/\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\\b/.test(document.querySelector('.dwbody .d').textContent)"), 'Wunder-Datum auf Deutsch')
   for _ in range(4): pg.keyboard.press('Tab')
   must(pg.evaluate("document.getElementById('dwpop').contains(document.activeElement)"), 'Tab bleibt im Wunder-Pop-up')
   pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
  pg.click('#dwsw'); pg.wait_for_timeout(1000)
  must(pg.evaluate("document.getElementById('dwsw').getAttribute('aria-pressed')") == 'false', 'Wunder geht zu')
  # Hochkant (02.01.2027): das Plakat füllt die Höhe, jeder Reiter kommt an, nach dem Drehen ist alles wie vorher
  MASS = "JSON.stringify(['holder','stage','gl','nextp','contact'].map(i=>{const r=document.getElementById(i).getBoundingClientRect();return [r.x,r.width,r.height].map(Math.round)}))"
  pg.click('.hot.tab[href="#projects"]'); pg.wait_for_timeout(1000); quer = pg.evaluate(MASS)
  OBEN = "Math.abs(document.getElementById('%s').getBoundingClientRect().top-document.getElementById('scroller').getBoundingClientRect().top)<4"
  pg.set_viewport_size({'width': 820, 'height': 1180}); pg.wait_for_timeout(600)
  must(pg.evaluate("['stage','gl','scroller'].every(i=>{const r=document.getElementById(i).getBoundingClientRect();return Math.abs(r.top)<1.5&&Math.abs(r.height-innerHeight)<1.5})"), 'Hochkant: Plakat füllt die Höhe')
  must(pg.evaluate(OBEN % 'projects'), 'Hochkant: nach dem Drehen dieselbe Seite')
  for a in ['services', 'projects', 'downloads', 'contact']:
   pg.click(f'.hot.tab[href="#{a}"]'); pg.wait_for_timeout(1000)
   must(pg.evaluate(OBEN % a) and pg.evaluate(f"document.querySelector('.hot.tab[href=\"#{a}\"]').classList.contains('cur')"), 'Hochkant: Seite ' + a)
   chk('hoch-' + a)
  pg.evaluate("document.getElementById('scroller').scrollTo(0,0)"); pg.wait_for_timeout(500); chk('hoch-start')
  must(pg.evaluate("(()=>{const r=document.querySelector('#intro .frame').getBoundingClientRect();return Math.abs(r.top+r.height/2-innerHeight/2)<2})()"), 'Hochkant: Käfer in der Mitte')
  pg.click('.hot.tab[href="#projects"]'); pg.wait_for_timeout(1000)
  pg.set_viewport_size({'width': 1280, 'height': 800}); pg.wait_for_timeout(600)
  must(pg.evaluate(MASS) == quer and pg.evaluate(OBEN % 'projects'), 'Zurückgedreht: Querformat wie vorher')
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
import subprocess
karten = subprocess.call([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'karten_web_check.py')])  # 01.01.2027: Karten auch bei kleinen Fenstern
sys.exit(1 if errs or hits or fails or karten else 0)
