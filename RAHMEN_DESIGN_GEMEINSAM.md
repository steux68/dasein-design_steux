# Gemeinsamer Design-Standard · DOCH!, PASSAGE, dasein-App

**Stand 01.01.2027.** Eine Datei, überall gleich: in den drei Repos & im Projekt „P97_DOCH!“. Wer etwas ändert, ändert alle vier Kopien. Hier steht nur, was **heute gilt**; Abgelöstes steht kurz ganz unten.

Grundregel: **angleichen, nichts dazuerfinden.** Gleiche Aufgabe = gleiches Aussehen. Keine neue Farbe, Größe, Linie oder Abstand ohne Mock-up & Ja von Steuart.

## 1 · Arbeitsweise
- Zuerst Mock-up an der echten App (vorher / nachher), beste Lösung nennen, dann bauen. **Pushen nur nach Steuarts Ja.** Danach testen & berichten.
- Im App-Text „&“ statt „und“. Kein „Demo“, „Entwurf“, „coming soon“, „noch zu prüfen“ in der Oberfläche.
- So wenige Reize wie möglich: wo Grau/Weiß die Ordnung schon zeigt, keine zusätzliche Linie. Grammatik lieber als Bild, Muster oder Spiel als mit mehr Text.
- Farbe nie allein: immer auch Zeichen, Wort, Linie oder Platz (Rot-Grün-Schwäche).
- Vor großen Änderungen den alten Stand als Branch sichern (`vor-…`).
- **Nicht mehr vorschlagen (Steuart):** Kontrast, kleine Schrift & kleine Tippflächen als Prüfpunkt (05.12.); Spalten oder Namen der Website ändern (12.12.); runde Kartenknöpfe (+ − Haus) ändern; Farben für TeKaMoLo.

## 2 · Fest, nicht anfassen: Banner
- „Mein Ziel“ ist in PASSAGE (bis 31.12.2026 „Was PASSAGE bietet“) & DOCH! immer genau gleich groß: Punktlinie bis Punktlinie **97,5 px** (1,5 + 18 + 60 + 18). Symbol 44 × 46 px bei 16 px, Text bei 72 px, Titel 22 px, Pfeilspitze im weißen 26-px-Kreis.
- Allgemeine Abstandsregeln gelten hier nicht. Eine Datei je App: PASSAGE `1480_banner-fest.css`, DOCH! `2510_banner-fest.css`. `tests/banner_check.py` misst nach. Ändern nur auf Steuarts ausdrücklichen Wunsch, dann in beiden Apps. Die dasein-App hat kein Banner. **PASSAGE & DOCH! (31.12.2026 / 01.01.2027, Steuart):** Das Banner liegt auf einer eigenen kleinen Karte (96 px = 18 + 60 + 18), ohne Punktlinie darunter; alle Maße bleiben (PASSAGE `1710_titel-linie.css`, DOCH! `2510_banner-fest.css`).

## 3 · Schrift
- **Carlito** (Regular, Bold) & **Lato Light** als `CarlitoLeicht` (`size-adjust:89%`). Größen: **35 / 22 / 16 / 14 / 12 / 11 px**.
- Leicht ab 15 px (Lauftext, Antworten, große Beschriftungen), darunter Regular. Fettes bleibt fett.
- Nie leicht: Logo, Wortmarke **dasein-design**, Kapiteltitel, alte Serifenwörter.
- **Kursiv (DOCH!, 29.12.):** Deutsche Wörter, über die ein Erklärtext spricht, stehen kursiv (Lato Light Italic als Schnitt von `CarlitoLeicht`). Von Hand markiert, keine Automatik; nur in Erklärungen (Lernen & Theorie), nicht in Übungssätzen, Überschriften, Beispielzeilen oder schon Fettem. Teile `2694_kursiv`, Prüfung `tests/kursiv_check.py`.
- Übungssatz & Ergebnis 22 px leicht, Artikel-Nomen 22 px fett. PASSAGE-Fragen 16 px fett.

## 4 · Abstände & Kanten
- Leiter: **0 / 4 / 8 / 12 / 18 / 24 px**. Gewollte Ausnahmen: 16 px (Textkante), 36 px (Platz neben Pfeilen), 48 px (Aktionszeile), 88 px (Spalte „Warum“), 92 px (Platz über der unteren Leiste).
- **Eine linke Kante bei 16 px**, rechts genauso: Titel, Zeichen, Kreise, Texte. Flächen, Bilder & Zeitleisten gehen bis zur Rahmenlinie (8 px, PASSAGE & dasein-App 7 px).
- Kapitelkarte (seit 01.01.2027): Kartenkante → Titelschrift rund **18 px**, Schrift → Punktlinie rund **18 px**, Linie → Inhalt **12 px**, Inhalt → Kartenende **12 px**. Die festen Banner behalten ihre 18 px.
- Unter dem Kopf: **12 px** von der unteren Punktlinie bis zum Inhalt, auf jeder Seite; die Reiter stehen überall gleich hoch.
- Zwei Spalten: `repeat(2,minmax(0,1fr))`; lange Wörter umbrechen.
- PASSAGE Link-Kacheln (25.12.2026): flach, 2 Spalten, mind. 72 px; Zeichen 36 px links, Name 14 px & Zusatz 12 px rechts. Ersetzt die Quadrate. Teil `1570_links-flach.css`.

## 5 · Linien
| | Aussehen | Bedeutung |
|---|---|---|
| L1 | gestrichelt 4 / 3 | nur der Seitenrahmen & die Linie unter dem Kopf der Startseite |
| L2 | gepunktet 1 / 2 (1,5 px zwischen Kapiteln) | trennt Inhalt |
| L3 | 3 px unter einem Wort | Farbe von Fall oder Zeit; grau #8a8a86 = Verb (DOCH!, § 12) |
| L4 | Neon + Schatten `0 2px 6px rgba(0,0,0,.28), 0 0 0 1px rgba(0,0,0,.06)` | hier bist du / aktiv. Kein dunkler Strich mehr |
| L5 | Rollenlinie | führt / antwortet |
| L6 | rot gestrichelt | Fehler |

- Feine Linien A2 in den Apps: #8a8a86, 0,75 px waagrecht, 0,9 px senkrecht. In den Quellen 1 px & #b8b8b8 schreiben, `src/filigran.py` rechnet um. Die Website behält #b8b8b8.
- **Rahmen:** zwei senkrechte gestrichelte Linien, vier Ticks je Seite (oben, unten, zwei dazwischen), über allem, ruhig (35–50 %).
- **Listen:** Zeilen abwechselnd #f4f4f2 / weiß, beginnend mit Grau, **ohne Linie**. Kacheln: Schachbrett. Ausnahmen: Antworten im Spiel & das Seitenmenü (Punktlinien).

## 6 · Farben
- Vier Rollen: **Grau & Weiß** = Ordnung · **Rot** #e30613 = Marke, Etikett, Fehler · **Neon** #cdff3e = hier bist du · **Farbe** = nur Inhalt (Fälle, Zeiten, Artikel, Kapitel).
- Gewollte Neon-Ausnahmen: „Mehr …“-Kreis, Menü-Knopf, Hauptknopf „Weiter geht’s / Weiterlernen“.
- Text #1a1a1a / #222 / #3a3c37 / #6e6e6a · Flächen #ebebeb / #f4f4f2 / #fff · Linien #8a8a86 / #b8b8b8.
- Fälle: Nom #ededeb · Akk #f0be83 · Dat #c3ccfc · Gen #a98ae0.
- Kapitel DOCH! (`--kf`): Grammatik #b2cff1 · Tests #f3dd72 · Wörter #a5d9c3 · Geschichte #c9bae6 · Hilfsmittel #dededb. PASSAGE & dasein-App haben eigene fünf.
- **Richtig = #ebebeb + fett + ✓, falsch = rot + ✕.** Nie Grün oder Neon für „richtig“.
- Startkarte DOCH!: das wandernde Rot ist eine gewollte Ausnahme (`2460_rot-wandert.css`).

## 7 · Kopf
- **Startseiten, ein Maß (25.12.):** Logo beginnt bei x 16, Linie unter dem Kopf y 65 (0,75 px gestrichelt), Schalter x 281 / y 34 bei 384 px, rechtes Wort 45 px breit (kein Springen), DE | EN auf derselben Kante. Der Ring um den gelben Knopf ist klein & hört nach dem ersten Tipp auf. DOCH!-Logo 40,75 px hoch. Teile: DOCH! `2620` / `2621`, PASSAGE `1580`, dasein-App `1030` / `1031`.
- **Startseiten:** Logo links, Schalter rechts: 38 × 20 px, weiß, Rand 1 px #3a3c37, gelber Knopf, in beiden Stellungen gleich; aktives Wort fett. Studieren / Staunen · Wissen / Wunder · Werk / Wunder.
- **Alle anderen Seiten, Pop-ups, Seitenmenü & PASSAGE-Einzelseiten:** weißer Streifen 32 px (y 12–44) zwischen **zwei Punktlinien**, Quadrat 32 px mit Schatten bei 8 / 12 px (← zurück, × schließen, links), roter Titel bei x = 52, 14 px fett, Großbuchstaben, Sperrung .12em. In PASSAGE endet die obere Linie vor DE | EN. Teile: DOCH! `2570`, PASSAGE `1510`, dasein-App `1020`.
- **PASSAGE-Einzelseiten** (Gangarten, Skala, Reitsprache, Rassen): `einzelseite.js` / `.css` sind gebaut. Nach Änderungen am Seitenmenü `python3 src/einzelseite_inhalt.py`, dann `python3 src/einzelseite_bauen.py`. `theorie.html` leitet nur weiter.

## 8 · Kapitel
- **Titel:** gepunktete Umriss-Buchstaben (#6e6e6a, 1,2 px, 35 px, Großbuchstaben), innen Grau #b8b8b8. Kein Band, keine Kapitelfarbe. Der Umriss ist `aria-hidden`, der Lesetext bleibt echt.
- **Bewegung:** beim Vorbeiscrollen & nach dem Tipp auf den Reiter sinkt das Grau einmal 5 px & kommt zurück (420 ms). Bei „weniger Bewegung“ steht alles still.
- **Zwischen den Kapiteln:** 12 px weiße Lücke (Karten, nächster Punkt), keine Linie. **Am Seitenende keine Linie.** Innerhalb der Zitate (Staunen) trennt weiter die Punktlinie.
- **Karten (31.12.2026 PASSAGE, 01.01.2027 DOCH! & dasein-App, Steuart):** Auf der Startseite ist jedes Kapitel & die Titelseite eine weiße Karte auf **weißem** Grund (Steuart, 01.01.2027, 21:13; vorher #ebebeb), **eckig**, Abstand 12 px, Schatten L4 wie auf der Website, keine Punktlinie dazwischen. **Auch der Kopf ist eine Karte:** vom oberen Rand bis zur gestrichelten Linie, darunter dieselben 12 px Luft; die Ticks liegen genau an beiden Kanten. Kein grauer Grund mehr. **Ebenso über der unteren Leiste (22:52, Steuart):** Was man sieht, endet immer als Karte mit Schatten, 12 px über den fünf Feldern, schon beim Öffnen & auch beim Scrollen; die Felder schweben. Die letzte Karte endet genau an dieser Kante. Läuft eine Lücke vorbei, ist die Kante aus (`nav.tabA.luecke`). **Auch im Staunen & im Wunder (23:49, Steuart: der Einheit wegen):** Kopf als Karte, 12 px Luft, Inhalt als Karte, Kante unten. DOCH! Staunen = zwei Karten (Bilderrahmen, Zitate); PASSAGE & dasein-App Wunder = eine Karte mit Wörtern & Bildern. Die Kante der Karte liegt genau auf der senkrechten Rahmenlinie; Linien & Ticks bleiben & laufen durch die Lücken weiter. Inhalt so breit wie vorher. Karten, Knöpfe, Bilder & Pop-ups: alles eckig. Themen & Aufgaben haben keine Karten. Ein Tipp auf den Reiter stellt die Karte 12 px unter den Kopf. Teile PASSAGE `1700_karten`, DOCH! `2720_karten` (Titel & Inhalt liegen dort nebeneinander & bilden zusammen eine Karte), dasein-App `1060_karten`.
- **Punktlinie unter dem Kapiteltitel (31.12.2026, Steuart; seit 01.01.2027 alle drei Apps):** eingerückt bis zum ersten Buchstaben (16 px), rechts genauso. Weiß über & unter der Schrift gleich, rund 18 px (dafür 16 px Innenabstand unten am Titel, gewollte Ausnahme), nach der Linie 12 px bis zum Inhalt oder zur roten Zwischenzeile. Teile PASSAGE `1710_titel-linie.css`, DOCH! `2720_karten.css`, dasein-App `1060_karten.css`.
- **Reiter im Kapitel (01.01.2027, Steuart; nur PASSAGE, Pferdewissen):** vier Schieber, je genau drei Themen: Pferd (Anatomie, Gangarten, Rassen) · Verstehen (Sehen, Körpersprache, Situationen) · Reiten (Sitz, Hilfen, Skala) · Rüstzeug (Viereck, Ausrüstung, Reitsprache). Gleich viele Zeilen, damit nichts springt; ein neues Thema braucht darum einen Plan für alle vier. Antippen, schieben oder über die Karte wischen; zurück aus einem Thema steht man auf dessen Reiter. Dieselben Gruppen stehen in der Übersicht. Die Liste steht einmal in `0560_startseite.js` (`PW_GRUPPEN`), Teil `1720_wissen-reiter`.
- Unter dem ersten Titel zwei halbe Knöpfe, 56 px, Fuge 2 px: DOCH! „Weiter geht’s“ & „Nochmal“, PASSAGE „Weiterlernen“ & „Spielen“.

## 9 · Untere Leiste
- 72 px, fünf Felder, Zeichen 24 px als Linie, Schrift 12 px, Fuge 6 px, jedes Feld mit Schatten L4 statt Rand, die Leiste selbst weiß (01.01.2027, Steuart). Untere Luft `max(0px, env(safe-area-inset-bottom) - 18px)`.
- Inaktiv: Kapitelfarbe 38 % auf Weiß, Schrift & Zeichen #6e6e6a. Aktiv: 2 px angehoben, Schatten `0 3px 8px rgba(0,0,0,.30)`, fett; füllt sich 0–100 % mit dem Scrollen, Kante gepunktet, keine Zahl.
- Beim Öffnen ist nichts markiert. Die rote Scroll-Anzeige gibt es nur noch in der Theorie.

## 10 · Seitenmenü „Übersicht“ (alle drei Apps)
- **Menü-Knopf (seit 26.12., ab 27.12. auf allen Seiten):** runder Knopf, 44 px, Neon zu 55 % durchsichtig mit Schatten & Pfeil; ersetzt die Lasche. Titelseite: fester Platz, ohne Beschriftung. Sonst bewegt er sich erst, wenn das Scrollen steht, möglichst oben, & bleibt, wenn sein Platz frei ist; nicht auf Knöpfen & Text. DOCH! (30.12.): ist kein Platz frei, rückt er halb in den Rand (15 px sichtbar, Pfeil sichtbar), nicht mehr blasser. Antippen oder nach innen wischen = auf. Lange drücken (0,45 s) = verschieben, Platz wird gemerkt. Nicht unter Pop-ups; rechts nicht auf der Titelseite. DOCH! (29.12.): nie auf den Reitern Lernen · Spiel · Theorie oder der „Zuerst“-Zeile. In PASSAGE war er am 31.12. kurz von der Startseite verschwunden; seit 01.01.2027 wieder auf allen Seiten (Steuart).
- **Menü DOCH!, der Weg in die App (01.01.2027, Steuart: keine zweite App im Menü):** Suchfeld & drei Reiter Inhalt · A–Z · Fragen. **Inhalt = Wurzelwerk:** nur Überschriften, darunter ihr kleines Bild. Jede hat eine Linie (1 px #8a8a86) im Stamm, der nach unten dünner wird; kurze Wurzeln = Anzahl der Themen (nur Grammatik). Antippen schließt das Menü & öffnet die Stelle auf der echten Seite, bündig unter dem Kopf. Wo man ist: Linie 2 px schwarz, Name Neon. Oben „Grammatik“ (acht Gruppen), dann „Weitere Seiten“, zuletzt klein „Info & Impressum“. Kein Aufklappen, keine Regeltexte im Inhalt.
- **A–Z, Fragen & Suche (seit 24.12.):** zum Nachschlagen, dort klappt der erste Tipp auf, nur eines offen, nur das Offene ist eine Karte. Überall dieselbe Zeile: Name, darunter Beispielwörter, rechts ein Zeichen. Verweise bleiben im Menü, Knöpfe & lange Pfeile führen auf die Seite. Farbe nur für Fall, Zeit & Artikel, kein Fortschritt. Eigenes Haus (Shadow DOM): Die Stile der App gelten dort nicht.
- **Suche DOCH! (28.12.):** Zwei Wörter (mir oder mich) → die Frage aus „Dies oder das?“ zuerst & offen, die Reihenfolge ist egal. Tippfehler nur, wenn sonst nichts da ist: „Meintest du …?“, verglichen wird der Klang. Englische Fachwörter & Endungen (-en) führen zum Eintrag, angezeigt wird nur Deutsch. Ein neues Thema braucht in `2561` seine Wörter, Paare & `REG_PRE`.
- **Zuletzt gesucht (DOCH!, 29.12.):** Leeres Suchfeld antippen = die letzten 5 Suchen als Zeilen, „Mehr …“ zeigt alle (höchstens 50), „Löschen“ leert. Gemerkt erst bei Suchtaste oder Tipp auf ein Ergebnis, nur auf dem Gerät.
- **Alphabet in A–Z (24.12.):** Buchstaben 22 px leicht (unter 720 px Bildschirmhöhe 16 px), Leiste 36 px breit bis unter die Reiter. Neonkreis 30 px (24 px) mit L4-Schatten um den Buchstaben, den man gerade liest (Leselinie: ein Drittel der Liste); er wandert beim Scrollen mit. Antippen oder mit dem Daumen fahren springt hin.
- **Menü PASSAGE & dasein-App:** Kopf wie Abschnitt 7, darunter das Logo („zur Titelseite“), dann die fünf Kapitel mit Punktlinien dazwischen. Keine Farben, kein Grau, kein Fortschritt. Kapitel 58 px, Zeilen 44 px, Textachse 54 px. Der erste Tipp klappt auf, immer nur ein Kapitel offen. **PASSAGE & dasein-App (31.12. / 01.01., Steuart):** Unter jedem zugeklappten Kapitel steht grau (14 px), was darin steckt; das Kapitel ist dann mindestens 58 px hoch. Bei vielen Einträgen (Projekte) die ersten drei & die Anzahl.
- **Menü PASSAGE mit drei Reitern (01.01.2027, Steuart), wie DOCH!:** Logo, Suche (48 px), Reiter Inhalt · A–Z · Fragen. Das Menü ist zum Nachschlagen, „Mein Ziel“ führt hindurch. Inhalt = die fünf Kapitel. A–Z = Wortliste, Figuren (offen mit kleiner Zeichnung im Viereck), Themen & R1–R6; deutsche FN-Begriffe verweisen auf die österreichischen; Alphabet rechts wie in DOCH!. Fragen = Wege zur richtigen Seite, **keine Prüfungsfragen**; jede Antwort muss so auch in der App stehen. Zeile 48 px: Name fett, darunter grau, rechts das Thema; nur das Offene ist eine Karte. Die Suche findet Seiten, Wörter & Fragen, deutsch & englisch. Auch auf den Einzelseiten. Teile `1741` / `1742_menue-drei`; Wörter `1740` sind gebaut: nach Änderungen an `reitsprache.txt` oder den Figuren `python3 src/menue_worte.py`, dann `bauen.py` & `einzelseite_bauen.py`.
- Teile: DOCH! `2560` / `2561` (Daten) & `2610` / `2611`, Bilder `2605`; dieselben Beispielwörter auf der Grammatik-Seite `2612` / `2613`, PASSAGE `1119` / `1500`, dasein-App `0665` / `1010` (gleicher Motor, nur `…-inhalt.js` verschieden).

## 11 · Knöpfe, Reiter, Pfeile
- **Reiter & Auswahl:** 32 px, #ebebeb, 14 px, aktiv L4. Reiter sind Schieber: antippen oder ziehen. Darunter immer 12 px, nichts springt.
- **Aktionsknöpfe:** 48 px, grau, weicher Schatten; ausgegraut ohne Schatten.
- **Langer Pfeil →** 24 px: Übung starten. Gespiegelt **←**: zurück.
- **Pfeilspitze im weißen 26-px-Kreis:** blättern, Karte öffnen. An den Seitenrändern bei x 20 / 344. Geht es nicht weiter, bleibt sie blass stehen.
- **Winkel ⌄ / ⌃:** auf- & zuklappen auf derselben Seite. Nie „+“ oder „–“, nie nach rechts.
- **„Mehr …“ / „Weniger …“:** Neonkreis 30 px, roter Rand & Winkel, zwei Ringe. Text 12 px fett, Großbuchstaben, daneben „noch N“.
- **↗** nur klein im Text hinter Links ins Internet.
- Tippfläche mindestens 44 × 44 px; eine unsichtbare Fläche wächst nur in leeren Platz.

## 12 · Übungsseiten
- **Feste Plätze:** 1 Titel & Schieber · 2 gepunkteter Kasten (was ist gewählt) · 3 Satz mit zwei Pfeilen · 4 rotes Etikett, rechts höchstens ein Knopf · 5 Inhalt, dann Erklärzeilen. Pfeilmitte DOCH! 211 px, PASSAGE 239 px (Ausnahme Viereck, nächster Punkt).
- **Viereck (PASSAGE, 24.12.):** steht in Lernen, Spiel, Figuren & Figuren-Spiel immer **oben** (Oberkante y 152) & ist in allen vier **genau gleich groß**. Der Text richtet sich nach dem Viereck, nicht umgekehrt: Er hat überall denselben Platz (293 px, `--vtxt`), auch der längste muss hineinpassen. Passt er nicht, wird er gekürzt; Bedingungen („nur, wenn …“) bleiben ganz stehen. Nummer, Knöpfe, Antworten & Stand haben auf jeder Karte denselben Platz. Figuren-Spiel: Nach der Antwort steht die Erklärung am Platz der Frage. Buchstaben 14 px, X 12 px. Teile `1390_bild-oben.css`, `1391_viereck-mass.js`; `tests/rundgang.py` misst nach.
- **Vorbild ist DOCH! „Sehen“.** Dort steht die Tabelle still.
- **Spiel:** Kasten Fragen · Modus · Punkte. Antworten als Punktlinien-Zeilen. Danach Warum (mit „Regel →“), Stand. Es heißt überall „Spiel“, nicht „Quiz“.
- **Farbe erst nach der Antwort.** Der Farbschlüssel steht rechts neben „Antworten“ & zeigt nur die Farben dieses Satzes, mit den Wörtern aus dem Satz.
- Keine Nullen, solange nichts geübt ist.
- Lernen: kein „Spiel“-Knopf, der Schieber genügt.
- **Wörter im Satz (DOCH!, 28.12.):** Kasten #ebebeb & fett = das Wort, um das es geht. Strich 3 px #8a8a86 = Verb, 1 px = Bezugswort oder Nomen im Block. **Farbe im Satz nur für den Fall**, auch beim Relativpronomen. Subjekt ohne Kasten (außer Vorfeld & Nachfeld). Zeiten, Artikel, Bausteine & TeKaMoLo behalten ihre Farben. Teil `2650_kasten-farbe.css`.
- **Fall-Tabellen (DOCH!, Steuart 28.12.):** Die Einheit ist immer ein **Quadrat**, nie auf volle Breite gezogen: 56 px zum Lesen (Lernen, Theorie), 44 px in Sehen & Bausteine. Fuge 2 px weiß; ein Feld über zwei Einheiten ist genau zwei Quadrate groß, weiße Kerben zeigen die Einheit. Spaltennamen mittig über der Spalte, Fallnamen direkt neben der Zeile, Wörter 16 px. Teil `2660_quadrate.css`.
- **Lebende Tabelle (DOCH!, 28.12.):** Dasselbe Bild mit anderen Wörtern (der · ein · mein) bekommt Reiter direkt über der Tabelle, höchstens fünf. Die Quadrate stehen still, nur geänderte Wörter gleiten 8 px ein; Stamm leicht, Endung fett. Quadrat antippen zeigt darunter einen Satz an festem Platz. Verschiedene Abschnitte (Theorie) bleiben eine Liste. Teile `2670_lebende-tabelle`.
- **Fokus-Bild (DOCH!, 29.12.):** Der Satz steht, die Partikel springt vor das angetippte Wort. Darunter eine Reihe Quadrate (56 px): #ebebeb & ✓ = gilt, #f4f4f2 = gilt nicht, weiß mit Punktlinie = erwartet, Punktlinie unten = gemeintes Wort. Der Sinn steht darunter an festem Platz. Teile `0662_fokus`, `2680_fokus`.
- **Feste Präpositionen (DOCH!, 01.01.2027):** zwei Bilder. Turm: Verb, Nomen & Adjektiv untereinander, dazwischen Quadrate (56 px) mit Präposition & Fall; Wort, Präposition & Nomen stehen auf einer Schriftlinie. Gleiche Präposition = Felder verbunden, mit Kerben; andere = Fuge 2 px. Waage: Wörter (44 px, antippbar) stapeln sich über Dat oder Akk. Gewählt = #f4f4f2 & fett, der Satz steht darunter an festem Platz. Teile `0664_anprep`, `2681_anprep`.
- **Kanten im Spiel (DOCH!, 01.01.2027):** „Regel“, „Stand“ & „Warum“ bei 16 px, was dahinter steht bei 96 px, auch nach der Antwort. Auswahl unter ihrem Etikett. In Lernen 12 px zwischen Punktlinie & Erklärtext. In „Tippen“ muss der Hinweis das Grundwort nennen, wenn nach einer Endung gefragt ist. Teil `2710_feinschliff`.
- **Typische Fehler (DOCH!, 29.12.):** Ein Satz, korrigiert wie mit dem Rotstift: Falsches rot & durchgestrichen, Richtiges im Kasten (Fall in seiner Farbe), Grund unterstrichen, Bogen 1 px mit Pfeilspitze vom Grund zum Richtigen, sein Name ist die Regel. Darunter Name fett & kurzer Zusatz grau, Niveau rechts, sechs je Thema, in der Theorie nach den Ausnahmen (Artikel & Präpositionen: nach dem Überblick). Teile `0681_fehler`, `2690_fehler`.
- Farbdaten DOCH!: `2371_farbdaten.js`. Unklare Sätze bekommen keinen Eintrag.
- Mein Ziel (DOCH!): Schritte als Streifen auf einer Seite, mit Kreis 01 / 02 / 03; der spätere Schritt bleibt grau.
- **Beispiele in „Lernen“ (DOCH!, 29.12.):** eine Liste, Zeilen abwechselnd #f4f4f2 / weiß, keine grauen Kästchen, die wie Knöpfe aussehen. Teil `2691_liste-lernen`.
- **Alle Karten (DOCH!, 29.12.):** Der Kasten „Thema“ in Lernen (auf Karten ohne Kasten „Karte 1 / 20“) trägt einen Winkel ⌄ & öffnet die Liste aller Karten: 44-px-Zeilen abwechselnd, Nummer, Name fett, Beispiel grau, aktuelle Karte L4. Antippen springt & schließt, Zurück schließt zuerst die Liste. Teile `2692_kartenliste`.
- **Theorie klappt auf (DOCH!, 30.12.):** Zeile antippen öffnet sie in der Liste, kein Pop-up. Rechts Winkel ⌄ / ⌃, nur eine Zeile offen, nur sie ist eine Karte (weicher Schatten); ihr Titel bleibt beim Scrollen oben. Antippen oder Zurück schließt, Wischen = nächste / vorige Zeile. Menü-Knopf solange ausgeblendet. Stile für den Inhalt gelten für `#pb`, nie nur für `#pop`. Teile `2695_aufklappen`.
- **Hilfsmittel & Redewendungen (DOCH!, 30.12.):** eine Zeile je Gruppe, 52 px, abwechselnd #f4f4f2 / weiß: Name fett, darunter grau, was darin steckt, rechts Anzahl & Winkel ⌄. Je Kapitel nur eine Gruppe offen, nur sie ist eine Karte, ihr Titel bleibt beim Scrollen oben; Tipps stehen in der offenen Zeile. Kein „Mehr …“, keine Filterkästen, keine „Favoriten“. „Wusstest du …?“ bleibt offen. Teile `2696_hilfsmittel`.
- **Wortkarte (DOCH!, 30.12.):** Kursive Wörter mit eigenem Eintrag in A–Z tragen eine Punktlinie (wie die Verweise im Seitenmenü), je Text nur beim ersten Mal. Antippen: Der Eintrag kommt von unten, Kopf wie jedes Pop-up; das Wort steht auf #ebebeb & bleibt darüber sichtbar. Schließen: ×, daneben tippen, Zurück, nach unten wischen. Meint das Wort im Text etwas anderes als sein Eintrag, kommt die Stelle in `NICHT`. Teile `2697_wortkarte`.
- **Heute üben (DOCH!, 29.12.):** Zeile „01“ in Tests (dazu im Seitenmenü): 15 Fragen, höchstens 5 fällige Fehler, der Rest aus den schwächsten Themen. Darunter folgen Test 02 … Gemerkt üben 05.
- **DE | EN in Sehen · Zeiten (DOCH!, 29.12.):** Schalter rechts im Kopf, wie in PASSAGE. Nur die Sprache wechselt; Person, Verb, Zeit & Satzart bleiben, alles steht am selben Platz. Englisch hat den Kasten „Form“ & die Zeile „Deutsch“ dazu. Die App beginnt immer auf Deutsch. `VE` (`0648`) hat dieselbe Reihenfolge wie `VZ` (`0650`): Wer ein Verb ändert, ändert beide. Teile `0648_zeiten-en`, `2700_zeiten-en`.
- **Gemerkt üben (DOCH!, 29.12.):** Zeile „05 Gemerkt üben“ in Tests (dazu im Seitenmenü). Was ein ♡ hat, wird zur Runde im Spiel, keine eigene Grafik; unter der Antwort „Beispiel“ statt „Warum“. Nichts davon zählt für Fehlerliste, Bestwerte oder Weitermachen.

## 13 · Pop-ups, Impressum, Notizen
- Pop-up: Kopf siehe Abschnitt 7, eckig, × links, ohne runde Knöpfe oder Karten.
- Impressum ist ein Pop-up. Gleiche Ordnung überall: Logo · Neu laden / Start · Info & Anleitung · Hinweise · Impressum · Datenschutz · Bildnachweise · Version. Die senkrechte Leiste steht nur auf der Titelseite & gleitet beim Weiterblättern weg.
- **Notizen** in eckigen Klammern, 12 px, #6e6e6a, direkt hinter dem Wort: gestanden [in Deutschland: habe].
- Bilder nur gemeinfrei, CC, eigen oder mit Erlaubnis, immer mit Nachweis. Schriften & Bilder liegen in der App.
- PASSAGE: kein medizinischer Rat, nur „beobachten & melden“.

## 14 · Barrierefreiheit & Technik
- Name eines Knopfs enthält den sichtbaren Text. Eine h1 & ein main je Seite. Sichtbarer Fokus. „Weniger Bewegung“ beachten.
- Seiten aus nummerierten Teilen + `teile.json`; `index.html` nie von Hand ändern. Ausnahme: PASSAGE `gangarten`, `skala`, `rassen`, `reitsprache`, `theorie.html`.
- Vor jedem Push: Bau mit `--pruefen`, `tests/standard_check.py`, `tests/rundgang*.py`, bei DOCH! & PASSAGE `tests/banner_check.py`.
- Nie `:has()` mit `[style…]`. Ein MutationObserver, der selbst in seinen Bereich schreibt, braucht `takeRecords()`.
- Alte Regeln haben `:not(#zN)` mit `!important`; neue brauchen gleich viele oder mehr. Eine neue Zurück-Ebene für etwas, das über allem liegt, steht vor allen anderen `AppBack.add()`.
- Höhe der Titelseite aufrunden (`Math.ceil`), sonst blitzt eine Linie über der Leiste.

## 15 · Nur in einer App
- **DOCH!:** Grundgerüst = genau vier (Zeiten, Fälle, Bausteine, Artikel). Niveau-Schildchen & Nummernkreise (Tests, Mein Ziel) in Kapitelfarbe. Zitate (Staunen): Titel im Rahmenkasten, nur eine Punktlinie. Verben für Sehen in `VZ` (`0650`).
- **DOCH!, Grammatik-Seite (01.01.2027, Steuart):** acht Gruppen als Kacheln, zwei Spalten, 104 px, Schachbrett, ohne Fuge: kleines Bild, Name 16 px fett, Beispiele 14 px grau, Fortschritt, Winkel. Die Themen klappen unter der Zeile über die volle Breite auf; nur das Offene ist eine Karte, sein Name steht auf Neon. Kein Thema auf dem gewählten Niveau: blass, an seinem Platz. Höchstens neun Themen je Gruppe; die Ordnung steht nur in `0663_gruppen.js`, ein neues Thema braucht dort einen Platz. Kurioses (Österreichisch, Lange Wörter, Zungenbrecher) steht auf der Seite Wörter. Teile `2614_kacheln`.
- **Kleine Bilder (DOCH!, 01.01.2027):** höchstens fünf Quadrate (24 px, Fuge 2 px), nie ohne Namen; dasselbe Bild in Übersicht & auf der Seite. Farbe nur für Fall, Zeit & Fehler. Teil `2605_bilder.js`.
- **PASSAGE, Mein Ziel (01.01.2027, Steuart):** Das Banner führt hindurch, das Seitenmenü ist zum Nachschlagen. Eine Seite: 01 Aufgabe (R1–R6) · 02 Weg (Kurz 3, Gründlich 8, Alles 19 Schritte) · 03 Los mit „Weiter“ zum nächsten offenen Schritt. Zeile 56 px, Kreis 30 px auf gepunktetem Weg: offen weiß mit Zahl, jetzt L4, erledigt #ebebeb & ✓. ✓ bei Themen = geöffnet, Ansehen & Selbsttest = letzte Lektion, Spiel = alles richtig; der Kreis ändert es von Hand. Zurück aus einem Schritt führt auf die Seite zurück. Stand nur auf dem Gerät (`pa_ziel`). **Kein Prüfungsversprechen (Steuart, 01.01.2027):** Kein Ergebnis heißt „bestanden“, die App nennt sich nicht Prüfungsvorbereitung. Die Aufgaben R1–R6 sind vom OEPS, alle Fragen sind „Eigene Übungsfragen, nicht vom OEPS“; der Hinweis steht immer unter den Fragen & in der Info. Teile `1410` / `1411` (Banner), `1730_mein-ziel`.
- **dasein-App:** kein Banner, keine halben Knöpfe. Titelseite: Karte 12 px unter dem Kopf wie überall (§ 8), 18 px bis „Über uns“ (`0920`).
- **Desktop-Website:** eigenes Figma-Layout; alte Linien & alter Schalter. Nur auf Wunsch angleichen.
- **Desktop-Website, Karten (01.01.2027, Steuart):** jeder Abschnitt eine weiße Karte auf **weißem** Grund mit Schatten L4, **eckig** wie in den Apps, Abstand 12 px, Kanten auf den äußeren Spaltenlinien. Kein Grau um die Karten: Zwischen Menü & Seitentitel links gefällt es ihm nicht. Punktlinie unter jedem Titel. „Information“ nur so hoch wie ihr Inhalt. Kontakt (mit Karte) & Impressum sind zwei Karten. Startseite & Wunder ohne Karte. Titel wie in den Apps: Barlow Semi Condensed 35 px, gepunktete Hülle, innen #b8b8b8, sinkt einmal 5 px. Nie Plätze messen, das Raster legt die Karten (`tests/karten_web_check.py`). Teile `0370_karten.css/.js`, `0380_titel-stups.js`; zurück mit `vor-karten-web`.

## 16 · Zurückgehen
Branches: `vor-staunen-karten`, `vor-kante` & `vor-kopf-weiss` (alle drei), `vor-anprep` (DOCH!), `vor-baum` (DOCH!), `vor-karten` & `vor-eckig` (alle drei), `vor-eckig-web` (Website), `vor-redewendungen`, `vor-wortkarte`, `vor-hilfsmittel`, `vor-aufklappen`, `vor-zeiten-en`, `vor-fehler`, `vor-reparaturen`, `vor-kartenliste`, `vor-heute`, `vor-kursiv`, `vor-zuletzt`, `vor-gemerkt`, `vor-fokus`, `vor-suche`, `vor-lebende-tabelle`, `vor-kasten-farbe` (DOCH!), `vor-angleich-25-12` (alle drei), `vor-ein-kopf`, `vor-seitenmenue` (alle drei), `vor-kapitelwechsel` (DOCH!, PASSAGE), `vor-viereck-oben` & `vor-viereck-gleich` (PASSAGE), `archiv-2026-12-22-vor-frisch`, `archiv-2026-12-15-vor-randlos`, `vor-ziel` (DOCH!). Feine Linien: `FILIGRAN = False`. Leichte Schrift: `LEICHT = false`. Sonst den Teil aus `teile.json` nehmen, Version erhöhen, neu bauen.

## 17 · Abgelöst (nicht mehr bauen)
Kapitelband in Farbe (14.12.) · Kapitelkästen mit Schatten «Ohne Seiten» (14.12.) · Schatten F unter der Punktlinie (19.12.) · Abschlusskanten (16.12.) · Seitenrand 18 px · dunkler Strich unter Aktivem · roter Schalterknopf · „Was DOCH bietet“ · Seitenmenü mit Farbbalken · Kopf 66 px mit gestrichelter Linie · graue & farbige Pop-up-Leisten (23.12.) · DOCH!: Inhalt zum Aufklappen mit Themenkarten, Nummernkreise 01–07 auf der Grammatik-Seite, Gruppe „Wortschatz & Spaß“ (bis 01.01.2027) · Probe mit hohen Spalten zum Wischen (01.01.) · nur Punktlinie zwischen den Kapiteln auf Weiß (bis 31.12.) · runde Kapitelkarten, 8 px (31.12.–01.01.) · grauer Grund #ebebeb um die Karten, hinter Kopf & Leiste (31.12.–01.01.) · Viereck in Lernen unten, im Spiel fest 230 px, in Theorie kleiner (24.12.).
