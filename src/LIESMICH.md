# dasein-design · So ist der Code aufgebaut (seit 29.11.2026)

## Die App (phone/index.html)
`phone/index.html` wird **gebaut**, nicht direkt bearbeitet (wie bei PASSAGE).

- Die Quellen liegen in `src/phone/`: je ein CSS-, JS- oder HTML-Teil, nummeriert in der Reihenfolge, in der sie in der Seite stehen.
- `src/phone/teile.json` legt diese Reihenfolge fest. Ganz kurze HTML-Stücke stehen direkt darin.
- Die Version steht in `phone/version.txt` (& `version.json` für die Update-Prüfung). Beim Bauen wird `{{VERSION}}` ersetzt.

| Teil | Was drin ist |
|---|---|
| `0080_basis.css` | Grundaussehen der ganzen App |
| `0290_seite.html` | der ganze Inhalt: Titelseite, Über uns, Projekte, Links, Kontakt, Impressum, Wunder |
| `0300_app.js` | Pop-ups, Käfer, Wunder, Raster |
| `0320_karte.js` | Karte im Kontakt |
| `0660_tableiste.css` & `0670_tableiste.js` | Tab-Leiste unten, Seitentitel, Linien & Striche, Copyright-Leiste, Impressum-Ende, EN-Hinweis |
| `0710_common-wire.js` | Zurück-Taste (common.js) |

### Eine Änderung machen
1. Den passenden Teil in `src/phone/` ändern. Suchen hilft: `grep -l "crail" src/phone/*`.
2. `python3 src/bauen_phone.py`: neue Version & schreibt `phone/index.html`.
3. `python3 tests/rundgang_phone.py`: Rundgang durch alle Tabs, Lebensläufe, Projekte, Impressum, Wunder & EN-Hinweis.
   Mit `--bilder ORDNER` macht er von jeder Ansicht ein Foto; `python3 tests/vergleich.py VORHER NACHHER` zeigt, was sich verändert hat.
4. `phone/index.html` mit committen. Bei jedem Push prüft GitHub (`.github/workflows/test.yml`), ob sie zum Quellstand passt & der Rundgang fehlerfrei ist.

Das Bauen bricht ab, wenn in einem CSS-Teil die Klammern `{ }` nicht aufgehen (halb gelöschte Regel).

## Die Website (index.html, Desktop)
Genauso: `index.html` wird aus `src/web/` gebaut (Reihenfolge in `src/web/teile.json`), Version in `version.txt`.

| Teil | Was drin ist |
|---|---|
| `0060_basis.css` | Aussehen der Website (Plakat-Raster aus Figma) |
| `0080_seite.html` | der ganze Inhalt: Startseite, Über uns, Projekte, Downloads & Links, Kontakt, Impressum, Wunder |
| `0090_app.js` | Skalierung, Seitenwechsel, Pop-ups, Suche, Karte |
| `0100_wunder.js` | Wunder |
| `0195_de-only.js`, `0200/0210_en-hinweis` | vorerst nur Deutsch, EN zeigt „English version coming soon“ |

1. Teil in `src/web/` ändern.  2. `python3 src/bauen_web.py`.  3. `python3 tests/rundgang_web.py` (1280 × 800: alle Seiten, 11 Projekte, Lebensläufe, Impressum, Suche, Wunder, EN-Hinweis).  4. `index.html` mit committen.

## Weitere Werkzeuge
| Datei | Wofür |
|---|---|
| `tools/offline_liste.py` | Offline-Liste in `sw.js` neu erzeugen. Nach neuen Bildern laufen lassen. |
| `tools/imgdims.py` | Breite & Höhe in `<img>` eintragen |

Die alten Patch-Skripte & Figma-Generatoren (`tools/*_patch.py`, `phone.py`, `build.py`, `convert.py` usw., bis 29.11.2026) sind gelöscht. Sie stecken in der Git-Geschichte.
