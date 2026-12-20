# Gemeinsamer Design-Standard (DOCH!, PASSAGE, dasein-App)

Grundregel: **angleichen, nichts dazuerfinden.** Gleiche Aufgabe = gleiches Aussehen.

## Kapitel-Look · Stand 19.12.2026 (Steuart) – GILT, ersetzt Kapitelband, Kapitelkästen & Randlos-Endkanten der drei Phone-Apps
- **Titel:** graue **gepunktete Umriss-Buchstaben** (SVG-Strich #6e6e6a, 1,2 px, Punktmuster 0 / 2,1, runde Enden), **links** bündig an der linken Linie, **kein Farbband**, keine Umlautpunkte in Bandfarbe. Schrift wie bisher (35 px, Großbuchstaben). Lesetext bleibt echter Text (Screenreader), die Umrisse sind `aria-hidden`.
- **Trennung:** **eine** gepunktete Linie (L2, 1,5 px #b8b8b8) am Ende jedes Kapitels – auch die Titelseite –, direkt darunter ein **weicher Schatten** (Fassung F: 11 px hoch, von rgba(0,0,0,.13) sanft bis 0, genau unter der Linie, über die ganze Breite gleich). Keine zweite Linie, keine Kantenstreifen, keine Kastenschatten, keine Punktreihen. Seitenende: nur die Linie.
- **Abstände (überall gleich, gemessen 20.12.2026):** sichtbarer Inhalt → Linie **37 px** und Linie → Titelschrift **37 px** (Box 33 px, Schrift sitzt ca. 4 px tiefer); Titel → Text 18 px. Karten („Mein Ziel“, „Was PASSAGE bietet“) sind ein eigenes Kapitel: 37 px Weiß oben & unten, Linie + Schatten oben & unten. Gilt auch für Titelseite (außer dasein-App: dort ca. 73 px, Pins fest) und Seitenende. Beim Ändern von Inhalt nachmessen (Skript-Idee: Textzeilen-/Box-Unterkanten bis Linie), die Werte stehen als `padding-bottom` je Kapitel am Ende der Umriss-Teile.
- **Unten, Reiter:** die vier inaktiven Reiter **blasser** (Kapitelfarbe 38 % auf Weiß, Symbol & Text #6e6e6a); aktiver Reiter wie bisher (Farbe + Schatten, 2 px angehoben).
- **Gebaut:** dasein-App `0950_titel-umriss.css` + `0960_titel-umriss.js`; DOCH! `2490_kapitel-umriss.css` + `2491_kapitel-umriss.js`; PASSAGE `1460_kapitel-umriss.css` + `1461_kapitel-umriss.js`. Wer den Look ändern will, ändert **diese Dateien**, nicht die alten Band-Regeln (die sind nur überdeckt).
- **Fallen:** alte Regeln haben `:not(#zN)` mit `!important` – neue brauchen gleich viele oder mehr `:not(#zN)` (+ `html body`). Titelseite `overflow:clip` schneidet ein `::after` unten ab: Schatten daher als `::before` am Anfang des nächsten Kapitels. Prüfen: 360 px, Linie & Schatten lückenlos, `standard_check.py` (Sonderwerte 33 / 15 px sind gewollt → `--basis`).
- Ausprobiert & verworfen: bewegter Titel (hineingleitend), Punktreihen als Schatten (H, G), zwei Linien.
- Der Desktop-Webauftritt ist **nicht** umgestellt.

## Kapitelband (Seitentitel) · Stand 14.12.2026
- Titel in dunkler Kapitelfarbe auf blassem Band, Band nur so hoch wie die Großbuchstaben.
- **Keine Linie unter dem Titel**, auch keine gepunktete. Die erste Zwischenüberschrift direkt darunter hat weder Linie noch eigenen Abstand.
- **Buchstaben ganz links**, bündig mit der Bandkante & dem Text darunter (18 px vom Rand). Kein Innenabstand, kein heller Rand vor dem ersten Buchstaben.
- **Weiß unter dem Band:** sichtbar rund 20 px, in allen drei Apps gleich (Außenabstand 18 px; 12 px, wenn die Seite mit Text beginnt, weil die Zeile selbst Weiß mitbringt).

## Aufklapp-Zeilen („Mehr …“) · Stand 14.12.2026
- Runder Knopf immer mit **Pfeil nach unten** (offen: nach oben). Kein Plus, kein Minus. Auch bei Lebensläufen & Impressum, in Apps & Website.
- Ein Wort überall: **„Mehr …“** (Mehr Lebenslauf, Mehr Bio, Mehr Redewendungen, Mehr Projekte), offen **„Weniger …“**. Nicht „ganz“, „ganzer“ oder „alle“.
- **Punktlinie darüber & darunter**, außer die Zeile schließt einen Kapitelkasten ab: dann **keine Linien** (die Kastenkante trennt schon) & wenig Abstand zur Kante (4 px dasein App, 8 px DOCH!).
- **Kompakt:** Zeile 44 px hoch, darunter kein zusätzlicher Abstand.

## Schrift
35 / 22 / 16 / 14 / 12 / 11 px, Carlito (Ersatz Lato). Kopfzeile in Pop-ups: 14 px fett, Großbuchstaben, Sperrung .12em.

## Abstände
Nur 0 / 4 / 8 / 12 / 18 / 24 px. Seitenrand 18 px. Keine negativen Abstände.

## Linien (6 Arten)
L1 gestrichelter Rahmen 1px #b8b8b8 · L2 gepunktete Trennlinie 1.5px #b8b8b8 · L3 3px Zugehörigkeit · L4 aktiv: Neon + weicher Schatten `0 2px 6px rgba(0,0,0,.28), 0 0 0 1px rgba(0,0,0,.06)` · L5 Rolle · L6 Fehler rot gestrichelt.

## Farben
Neon #cdff3e nur für aktiv. Rot #e30613 Marke & Fehler. Band #e9e9e6. Richtig #1e7d34 auf #e8f3ea mit ✓. Fälle: Nom #ededeb · Akk #f0be83 · Dat #c3ccfc · Gen #a98ae0.

## Bausteine
- Reiter & Auswahlknöpfe: 32 px, grau #ebebeb, aktiv Neon + Schatten, Fuge 2px.
- Aktionsknöpfe: 48 px, grau, weicher Schatten.
- Tab-Leiste unten: 72 px, Zeichen 24 px, aktiv in Kapitelfarbe, 2 px angehoben; Platz darunter 92 px.
- Pop-ups: Kopfzeile 32 px, eckiges × links, keine runden Knöpfe oder Karten.
- Tippfläche mindestens 44 × 44 px.
- Bilder nur gemeinfrei / CC / eigen / mit Erlaubnis, immer mit Nachweis.

## Arbeitsweise
Bei großen Änderungen zuerst Vorher/Nachher-Bild, dann bauen, `tests/rundgang*.py` & `python3 tests/standard_check.py`, pushen, auf Deutsch berichten.

## Chapter boxes, «Ohne Seiten» (14.12., Steuart)
- Every chapter on the scrolling page is a white box reaching the dashed frame lines, with the soft L4 shadow **above & below only, never at the sides**. Content width unchanged. Title page without box.
- Built: PASSAGE `1405_kapitelkaesten.css`, DOCH! `2407_kapitelkaesten.css` (a shadowed strip between chapters, as they have no wrapper), dasein app `0870_kapitelkaesten.css`. The desktop website is unchanged.
- Going back: remove the file's entry from `teile.json`, raise the version & rebuild.


## Randlos in der dasein-design-Phone-App (16.12.2026)
- Gleiche Regeln wie in DOCH! („Randlos, Stand 16.12.2026“), gebaut in `src/phone/0880_randlos.css` + `0670_tableiste.js`.
- Kapitelkästen bis zum Bildschirmrand, Bänder und Text von Linie zu Linie (8 px). Linien & Ticks über allem, vier Ticks je Seite.
- Seitenende: Unterkante des letzten Kastens am unteren Tick (`--endpb`). Titelseite unverändert.
- Titelseite (17.12.): Karte beginnt direkt unter der Kopfzeile, ohne Lücke (wie DOCH! & PASSAGE); Ende der Karte → 18 px Abstand → Anfang Über uns. Gebaut in `src/phone/0920_titelkarte.css`.
- Noch offen: Kopfzeile, Leistungen-Seite (Mock-up A/B), Impressum-Leiste auf der Linie prüfen.
