#!/usr/bin/env python3
"""Karten der Website: Jeder Titel & jeder Inhalt liegt ganz in seiner Karte, zwischen zwei Karten sind 12 px.
Misst bei großen & kleinen Fenstern, auch am Handy mit Desktop-Ansicht (Fehler vom 01.01.2027: nur große Fenster waren geprüft)."""
import os, sys, threading, functools, http.server
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """()=>{const F=[],R=e=>e.getBoundingClientRect();let vor=null;
document.querySelectorAll('.rz').forEach(z=>{const K=[...z.querySelectorAll('.kt')].sort((a,b)=>R(a).top-R(b).top),k=R(z).width/z.offsetWidth;
 const q=K[0].offsetWidth?R(K[0]).width/K[0].offsetWidth:k;
 K.forEach(c=>{const r=R(c);if(vor!==null&&Math.abs((r.top-vor)/q-12)>1.5)F.push(z.className+': Abstand '+((r.top-vor)/q).toFixed(1)+' statt 12');vor=r.bottom;});
 z.querySelectorAll('h3,.pdfl,.lks,.lkt,.adr,.mapbox,.imps,.imprw,.tiles,.cvx,.kks').forEach(e=>{const r=R(e);if(r.height<1)return;
  if(!K.some(c=>{const b=R(c);return r.top>=b.top-1&&r.bottom<=b.bottom+1;}))F.push(z.className+': '+e.tagName+'.'+e.className+' ragt aus der Karte');});});return F;}"""


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
fehler = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, handy in ((1920, 1080, 0), (1440, 900, 0), (1366, 650, 0), (1024, 768, 0), (384, 783, 1)):
        c = b.new_context(viewport={'width': w, 'height': h}, screen={'width': w, 'height': h}, is_mobile=bool(handy), service_workers='block')
        c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        g = c.new_page()
        g.goto('http://127.0.0.1:%d/index.html?desktop=1' % srv.server_port)
        g.wait_for_selector('.rz .kt', state='attached', timeout=20000)
        g.wait_for_timeout(2500)
        fehler += ['%d × %d  %s' % (w, h, f) for f in g.evaluate(JS)]
        c.close()
    b.close()
if fehler:
    print('KARTEN DER WEBSITE STIMMEN NICHT:')
    for f in fehler:
        print('  ' + f)
    sys.exit(1)
print('Karten der Website: alle Inhalte in ihrer Karte, Abstand 12 px')
