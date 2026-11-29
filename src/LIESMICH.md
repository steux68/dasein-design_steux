# dasein-App · So ist der Code aufgebaut (seit 29.11.2026)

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
Wird noch direkt bzw. mit den Skripten in `tools/` bearbeitet. Aufräumen wie bei der App folgt.

## Weitere Werkzeuge
| Datei | Wofür |
|---|---|
| `tools/offline_liste.py` | Offline-Liste in `sw.js` neu erzeugen. Nach neuen Bildern laufen lassen. |

Die alten Patch-Skripte der App (`tools/*_phone_patch.py`, `phone.py` usw., bis 29.11.2026) sind gelöscht. Sie stecken in der Git-Geschichte.
