# Nachtlicht

Ein simples 3D-Tower-Defense im Browser (three.js). Es ist Nacht, du kannst nicht schlafen, und aus dem Schrank
kriechen Grübelgeister, Zweifel und Schatten in Richtung Bett. Du stellst Lichter auf und hältst sie auf, bis es Morgen wird.
Gleiche Welt wie *Drowning in Pills*: Angst, Ruhe, Gedanken, die einem nachts hinterherschleichen.

## Spielen

Online: https://matsc-h.github.io/nachtlicht-td/ (wird bei jedem Push auf `main` neu veröffentlicht, siehe `.github/workflows/pages.yml`).
Lokal: `index.html` im Browser öffnen. Kein Server, keine Installation: `game.js` ist schon gebaut.
Spielstand liegt im `localStorage`: erreichte Nacht, mitgenommener Mut, Ton und die laufende Nacht selbst.
Das Zimmer (Seed, oben als „Zimmer“ angezeigt) bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen und
beim Wiederholen nach einer Panikattacke. Türme, Mut, Ruhe und Welle werden in jeder Bauphase gemerkt; lädt man
mitten in einer Welle neu, geht es am Anfang dieser Welle weiter.

Unten rechts (am Handy oben rechts) steht die Version, auf GitHub Pages mit Commit und Zeitpunkt der Veröffentlichung.
Bei größeren Änderungen die Versionsnummer in `index.html` und `package.json` hochzählen.

**Handy:** „▴ Lichter“ unten öffnet das Kaufmenü als Fach (halbe Höhe, Kategorien, zwei Spalten). Turm antippen wählt ihn und schließt das Fach,
dann Feld antippen (zeigt Platz und Reichweite), nochmal tippen baut. Tippen ins Zimmer schließt das Fach. Während einer Welle pausiert
das Spiel, solange das Fach offen ist oder ein Turm gesetzt wird; danach läuft es weiter. Beim ersten Öffnen kommt ein Hinweis,
im Fach schaltet „⏸ beim Bauen“ das ab (`save.sheetPause`).
Ein Finger dreht die Kamera, zwei Finger zoomen und schieben. Im Hochformat schaut die Kamera von der Seite, damit
die lange Seite des Zimmers das Handy ausfüllt. Geister in der Vorschau antippen zeigt ihre Resistenzen.

**Bedienung (Computer):** Turm im Kaufmenü rechts wählen (oder Tasten 1–9 und 0 für die ersten zehn in Listenreihenfolge), dann auf ein freies Feld klicken (mit Umschalt mehrere hintereinander).
Oben im Kaufmenü stehen immer die Kategorien (Licht, Funken, Wärme, Hilfe), die in der einen Liste an die passende Stelle
springen, und „Texte“ blendet die Beschreibungen ein und aus (gleich wie „Beschreibungen“ im Menü und Taste I).
Neue Türme sortieren sich über ihre Schadensart ein.
Oben links „Welle & Nacht“: was noch kommt, Handy-Buffs, Turmpreise und Geister-Buffs der Nacht. Erscheint zu Beginn jeder Nacht
und Welle 6 s lang, sonst per Klick; 📌 heftet es an. Der Auto-Knopf füllt einen Ring bis zum Start der nächsten Welle.
Im Menü (⚙ Menü) gibt es „Grafik: einfach“: ohne Schatten, volle statt Retina-Pixel, weniger Partikel, kein Regen, keine Irrlichter
(Kantenglättung ab dem nächsten Laden). Ruckelt eine Welle länger unter 30 Bildern pro Sekunde, weist das Spiel einmal darauf hin.
Leistung: Die Schattenkarte wird nur bei Änderungen (Türme, Kram, Wände) und sonst 4× pro Sekunde neu gezeichnet, Geister werfen keinen Schatten.
Turm anklicken zum Verbessern (U), Verkaufen (V) und Ziel wählen. Leertaste startet die nächste Welle, F ändert das Tempo,
P pausiert, I blendet die Beschreibungen unter den Lichtern ein und aus. Kamera: ziehen dreht, Mausrad zoomt, rechte Maustaste schiebt.

## Mechaniken

- **15 Nächte bis zum Morgen.** Nacht 15 ist die letzte: Nach dem normalen Albtraum kommt *der große Albtraum*
  (2,6-fache Leben, ruft dreimal Verstärkung, kostet 10 Ruhe). Danach gibt es einen Abspann mit Gesamtstatistik, und
  man kann wählen, ob man endlos weiterspielt (Nacht 16, 17 … wie bisher immer schwerer) oder von vorn anfängt.
- **Nächte** sind die Level. Jede Nacht ist ein neues, zufällig erzeugtes Zimmer mit 5 bis 10 Wellen. Danach nimmt man
  20 % von übrigem Mut und Turmwert in die nächste Nacht mit.
- **Mehrere Wege:** Am Anfang führt ein Weg zum Bett. Ab Nacht 3 gibt es immer öfter Abzweigungen, ab Nacht 5 auch
  zusätzliche Schränke (Eingänge) oben oder unten, später beides. Geister wählen ihren Weg zufällig, man muss also
  priorisieren, wo die Türme stehen. Die Zahl der Wege steht oben, und vor jeder Welle fließen Irrlichter alle Wege entlang.
- **Kram auf dem Boden:** 10–15 % der freien Felder sind zufällig mit Socken, Wäschehaufen, zerknüllter Bettwäsche,
  Wäschekörben, Bücherstapeln oder Schuhen belegt. Dort kann man nicht bauen.
- **Ruhe** (20) sind die Leben. Bei 0: Panikattacke.
- **Mut** ist das Geld: pro aufgelöstem Geist und pro geschaffter Welle (10 + 4 × Welle).
- **Stärker werdende Gegner:** Leben wachsen pro Nacht um 12 % und pro Welle um 20 %, Geister werden etwas schneller,
  es kommen mehr, neue Arten kommen dazu, und jede Nacht endet mit einem Albtraum (in Nacht 1 ein kleiner).
  Taucht eine Art zum ersten Mal auf, erklärt ein Hinweis, was sie kann.
- **Vorschau:** Oben links steht, was in der nächsten Welle kommt. Fährt man über einen Geist, sieht man Effekt und Resistenzen.

### Schadensarten

*Licht*, *Funken* und *Wärme*. Geister können gegen eine Art resistent oder anfällig sein. Markierte Geister
(Tagebuch) nehmen mehr Schaden von allen Arten.

### Türme, je 4 Stufen

Stufe I → II verbessert nur die Werte (Schaden ×1,5, +10 % Schussrate, +8 % Reichweite). Beim Schritt auf Stufe III
wählt man einen von zwei Pfaden, Stufe IV verstärkt den Pfad. Verkaufen gibt 70 % zurück. Ziel wählbar bei Türmen,
die zielen: vorderster, hinterster oder stärkster Geist. Ein grün pulsierender Ring zeigt, dass ein Turm gerade
verbessert werden kann.

| Turm | Kosten | Art | Was er tut | Pfad A | Pfad B |
|---|---|---|---|---|---|
| Nachtlicht | 50 | Licht | schnell, ein Ziel | Geschwisterlicht: 2 (IV: 3) Ziele | Nachglühen: Brennschaden 3 s |
| Ruhiger Atem | 65 | – | kein Schaden, bremst 20 % (bis 35 %) | Bauchatmung: viel größere Reichweite | Luft anhalten: hält alle 4 s den stärksten Geist 1 s (IV: 1,5 s) an |
| Lichterkette | 90 | Funken | springt zu 3 Geistern, Schilde ×2 | Ganzer Weihnachtsbaum: +2 (IV: +4) Sprünge | Sicherung raus: Schilde ×4, betäubt kurz |
| Wärmflasche | 85 | Wärme | Fläche rundherum, kurze Reichweite | Kuschelhöhle: größerer Bereich | Frisch aufgebrüht: +50 % Schaden |
| Taschenlampe | 120 | Licht | großer Strahl, große Reichweite, langsam | Unterm Bett nachsehen: doppelter Schaden, gegen Bosse dreifach | Röntgenblick: trifft alles auf der Linie |
| Tagebuch | 75 | – | deckt Unsichtbare auf, +25 % Schaden in Reichweite | Gedankenkarte: größere Reichweite | Schwarz auf Weiß: +20 % mehr Schaden |
| Leuchtturm | 140 | Licht | ganzes Zimmer außer 2 Feldern davor, Kram blockiert die Sicht, sehr langsam, sehr harter Treffer | Nebelhorn: betäubt 1 s (IV: 1,5 s), 40 % Schaden daneben | Fresnel-Linse: unter 35 % (IV: 45 %) Leben sofort aufgelöst, außer Bosse |
| Kerze | 60 | Wärme | 5 Schaden, jeder Treffer legt eine Glut (4 s, 4/s je Glut, stapelt bis 4 + Stufe) | Duftkerze: Glut auch bei 2 (IV: 3) Geistern daneben | Kerzenreihe: 4 Gluten mehr, je 30 % stärker |
| Spieluhr | 95 | – | alle 5 s schlafen Geister in Reichweite 1 s (+0,15 s je Stufe) ein, danach 2,5 s wach; Bosse nie | Schlaflied: 60 % länger, Reichweite +15 % | Karussell: doppelt so oft, Schlaf ×0,7 |
| Lavalampe | 100 | Wärme | Minenleger: alle 3,3 s eine Wachsblase auf ein Wegfeld in Reichweite (max. 3 + Stufe), platzt beim Drüberlaufen (Explosion 0,9), Flieger lösen nichts aus; Blasen bleiben die ganze Nacht | Klebewachs: halber Schaden, 3 s (IV: 4 s) 50 % langsamer und +20 % Schaden nehmen | Großer Blubb: +80 % Schaden, Explosion 1,3 (IV: 1,5) |
| Sternenprojektor | 110 | Licht | Zone: 8 Schaden/s, bremst 12 %, +10 % Schaden, Flieger stürzen einmal 1,2 s ab | Milchstraße: Reichweite ×1,4 | Sternschnuppe: alle 3 s ×9 (IV: ×12) auf den stärksten Geist in der Zone |
| Kuscheltier | 80 | – | Türme in 1,5 Feldern: +15 % Schaden (+5 % je Stufe), mehrere zählen nicht doppelt | Kuschelbande: +15 % mehr | Gute-Nacht-Kuss: +20 % (IV: 30 %) Feuerrate |
| Wecker | 130 | Funken | lädt 5 s, dann 38 Schaden an bis zu 5 Geister in Reichweite 3 und 0,3 s betäubt | Schlummertaste: doppelt so oft, 60 % Schaden | Doppelglocke: Rate ×0,6, Schaden ×2,2, 4 Ziele mehr |
| Traumfänger | 120 | – | fängt pro Welle den stärksten Geist in Reichweite ganz weg (zerfällt nicht, gibt Mut), ab III zwei; nie Bosse oder gute Gedanken | Großes Netz: +1 (IV: +2) Fänge, Reichweite +20 % | Gute Träume: +1 Ruhe je Fang |
| Wärme-Drohne | 105 | Wärme | Drohne kreist im Abstand 1 um den Turm, 22 Schaden 2× pro Sekunde an allem in 1 Feld, Flieger doppelt | Schwarm: zweite Drohne | Turbo: schneller, +60 % Schaden, Bereich 1,2 |

### Geister

| Geist | ab Nacht | Besonderheit | Resistenzen |
|---|---|---|---|
| Grübelgeist | 1 | normal | – |
| Flüstern | 1 | klein und schnell | Wärme −40 % |
| Zweifel | 2 | zerfällt in zwei Flüstern | Funken +30 % |
| Schatten | 2 | zäh, halb so gut zu bremsen, kostet 2 Ruhe | Licht −50 %, Wärme +50 % |
| Abwehr | 3 | Schild (80 % der Leben), Funken brechen ihn schneller | Wärme −20 % |
| Sorgenwolke | 4 | groß, langsam, platzt in 5 Flüstern, kostet 2 Ruhe | Funken −40 %, Licht +25 % |
| Grübelschleife | 5 | heilt Geister in der Nähe | Licht −25 %, Funken +30 % |
| Verdrängung | 5 | unsichtbar, nur in Reichweite eines Tagebuchs angreifbar | – |
| Gedankensprung | 5 | fliegt in Luftlinie vom Schrank zum Bett, über alles hinweg | Wärme −30 % |
| Albtraum | 1 | Boss am Ende jeder Nacht, nicht zu bremsen, ruft bei 50 % und 25 % Leben Geister, kostet 5 Ruhe | Licht −20 % |

Über jedem Geist steht immer ein Lebensbalken: grau, solange er nur läuft, kräftig rot, wenn ein Turm auf ihn zielt oder ihn trifft. Die Abwehr hat darüber einen blauen Schildbalken.

Manche Geister flüstern beim Auftauchen einen Gedanken („Hab ich den Herd ausgemacht?“).

## Nachts im Zimmer

- **Zimmer:** Holzdielen mit zufälligen Teppichen, Tapetenwände rundherum. Die Wand zur Kamera hin klappt automatisch auf Sockelhöhe weg.
- **Lichtschalter** (L): einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar.
- **Kram wegräumen:** Kram anklicken, für 25 + 5 × Nacht Mut wird das Feld bebaubar.
- **Schwierigkeit:** Einfach, Normal, Hart, Nightmare. Wird beim neuen Durchlauf gewählt (oder im ⚙-Menü, das startet neu). Ändert Geister pro Welle (75/100/125/150 %), mitwachsende Wellen (aus / bis 1,8× / bis 2,5× / bis 3× und nie weniger), Handy-Buffs (70 % und halbe Dauer / normal / 130 % / 130 % und dauerhaft) und Start-Ruhe (25/20/20/15). Das tägliche Zimmer ist immer Normal. Für die Stufe in der Bestenliste einmal `supabase/difficulty.sql` ausführen.
- **Besondere Felder (ab Nacht 5):** Felder mit viel Weg in der Nähe können einen Buff (▲) oder Debuff (▼) für den Turm darauf haben: Stärke, Reichweite oder Tempo. Seltenheit Gewöhnlich/Selten/Episch/Legendär (Ring-Farbe) bestimmt die Stärke. Je Nacht neu gewürfelt, Maus drüber oder antippen zeigt den Effekt. Je schwerer die Stufe, desto öfter Debuffs und desto stärker.
- **Geister je Nacht (ab Nacht 2):** Eine Geisterart (oder alle, dann halb so stark) bekommt mehr/weniger Leben (25 %), Tempo (15 %) oder Schaden (20 %). Einfach: 1 Buff, 2 Debuffs, Buffs schwächer. Normal: 1 + 1. Hart/Nightmare: 2 Buffs, 1 Debuff, Buffs stärker. Steht oben links unter der Wellen-Liste.
- **Turmpreise (Hart/Nightmare):** Jede Nacht kostet ein Turm mehr (+30/+50 %) und einer 15 % weniger. Ein Turm (nie das Nachtlicht) ist gesperrt: auf Hart in etwa jeder vierten Nacht, auf Nightmare in jeder zweiten. Damit es nie unmöglich wird: ist das Tagebuch gesperrt, kommen keine unsichtbaren Verdrängungen und keine Feed-Handys.
- **Mut je Stufe:** Einfach +20 %, Hart −10 %, Nightmare −20 %.
- **Mitwachsende Wellen:** Nach jeder Welle wird gemessen, wie weit die Geister im Schnitt kamen (Schrank = 0 %, Bett = 100 %). Unter 50 % kommen in der nächsten Welle mehr Geister, darüber weniger: bei 25 % Weg etwa +50 % Geister, höchstens ±50 % pro Welle, insgesamt ab 70 % bis zur Obergrenze der Schwierigkeit, über Nächte hinweg. Zusätzliche Geister (auch die Schatten aus „Ein Gedanke klopft an“) geben keinen Mut. Oben bei „Nächste Welle“ steht der aktuelle Wert.
- **Talismane:** Was man schon hat, wird pro Stück nur ein Drittel so oft angeboten. Gleiche stapeln abnehmend (1 → 1×, 2 → 1,5×, 3 → 1,75×).
- **Neue Version:** Auf GitHub Pages prüft das Spiel nach jeder Welle `version.json` und fragt, ob neu geladen werden soll.
- **Handys:** Ab Nacht 2 leuchtet manchmal ein Handy neben dem Weg auf. Es pingt alle paar Sekunden und buffert Geister im Umkreis von 2,5 Feldern, bis man es antippt. Die Art sieht man erst, wenn es leuchtet (Farbe), aktive Buffs stehen oben unter „Diese Welle noch“. Ein Buff läuft weiter, auch wenn das Handy schon stumm ist. Bosse bekommen Buffs nur halb so lang.
  - Nachricht (blau, ab Nacht 2): +40 % Tempo, 6 s
  - Anruf (grün, ab 3): Schild von 30 % der Leben, 10 s
  - Feed (pink, ab 4): unsichtbar, 8 s
  - Push-News (rot, ab 5): heilt 20 %, 30 % weniger Schaden, 6 s
  - Wecker (gelb, ab 8): alle Geister auf dem Feld +25 % Tempo, 12 s
- **Wetter** je Nacht aus dem Seed: klar, Vollmond (Licht +15 % Reichweite), Gewitter (Funken +1 Sprung), Regen (Geister −8 % Tempo), Nebel (Reichweite −8 %, +15 % Mut).
- **Angebote** zwischen den Wellen (ab Nacht 2, 40 %): Gedanke klopft an, Tee, Fenster auf, alte Fotos, lieber grübeln.
- **Guter Gedanke:** seltener schneller goldener Geist (18 % pro Welle ab Nacht 2), gibt 40 + 8 × Nacht Mut, kostet nichts, wenn er durchkommt.
- **Talismane:** nach jeder Nacht 1 von 3, stapelbar, gelten bis „Von vorn“. Umwählen geht bis zum Start der nächsten Nacht.
- **Wenig Ruhe** (≤ 6): Rand pocht rot, Ton wird dumpf, Herzschlag, mehr Flüstern.
- **Tägliches Zimmer:** jeden Tag (UTC) ein Zimmer für alle, Nacht 6 ohne Mitgebrachtes, eigene Tagesbestenliste (`supabase/daily.sql`).
- **Errungenschaften:** 17 Stück, auf dem Titelbildschirm.
- **Spielstand-Code:** im Menü (⚙) oder auf dem Titelbildschirm. Fester Code aus 8 Zeichen, der Spielstand wird danach bei jeder Änderung an Supabase geschickt (`supabase/saves.sql`). In einem anderen Browser Code eingeben, und der Spielstand dort wird ersetzt.

## Balancing

`node tools/sim.mjs [nächte] [seeds]` lässt einen Bot Nächte hintereinander spielen. Er baut dort, wo ein Turm am
meisten Weg abdeckt, rüstet gleichmäßig auf und wählt feste Pfade. Ziel: Mit Strategie kommt man gut durch, verliert
aber immer mal ein paar Ruhe. Der Bot kommt meist bis Nacht 5–9 und verliert unterwegs immer wieder Ruhe; ein
Mensch, der Engstellen und Resistenzen ausnutzt, sollte weiter kommen.

## Bestenliste (Supabase)

Nach einer Panikattacke und nach Nacht 15 kann man sich mit Namen eintragen, im Menü gibt es die Top 20.
Sortiert wird nach überstandenen Nächten, dann Welle, dann wenig verlorener Ruhe.

Einrichtung: `supabase/schema.sql` im Supabase-SQL-Editor ausführen, dann Project URL und den öffentlichen
Schlüssel (anon/publishable, **nicht** service_role) in `src/leaderboard.js` eintragen und neu bauen. Ohne Eintrag ist
die Bestenliste ausgeblendet. Lesen darf jeder, Schreiben geht nur über die Funktion `submit_score`, die grobe
Unsinnswerte und Spam (gleicher Name innerhalb von 20 s) abfängt. Da das Spiel im Browser rechnet, lässt sich
Schummeln nicht ganz verhindern. Im Claude-Artefakt ist die Liste nicht erreichbar (fremde Server sind dort gesperrt).

**Live:** Wer beim Start eines Durchlaufs (Schwierigkeitswahl) einen Namen angibt, steht sofort in der Liste und wird
nach jeder Welle und Nacht aktualisiert. Laufende Runs tragen „● live“ (bis 20 Minuten nach der letzten Meldung),
der eigene Eintrag ist hervorgehoben und erscheint auch unter den Top 20. Die offene Liste lädt alle 15 s neu.
Über Reiter lässt sich nach Schwierigkeit filtern, „Alle“ ist die Standardansicht. Dafür einmal `supabase/live.sql`
ausführen: jeder Run bekommt eine zufällige Kennung und ein geheimes Token (nicht lesbar), nur damit lässt sich der
Eintrag über `live_score` ändern. Ohne live.sql trägt das Spiel wie bisher erst am Ende ein.

## Erste Schritte und Neuigkeiten

Die erste Welle eines Durchlaufs startet nur per Klick auf den großen Knopf in der Mitte (auch mit „Auto“). Beim
allerersten Spiel erklären kurze Hinweise Bauen, Starten, Aufwerten und Ruhe; das Kaufmenü (am Handy das Fach)
leuchtet, bis der erste Turm steht. „Tipps nochmal zeigen“ im Menü setzt das zurück.

Die Neuigkeiten im Menü stehen in `src/changelog.js` (Deutsch und Englisch, Spieler-Sprache). Bei jeder neuen Version
dort oben einen Eintrag ergänzen; ein Punkt am Knopf zeigt Spielern, dass es Neues gibt.

## Sprachen

Deutsch, Englisch, Spanisch und Französisch. Beim ersten Start nimmt das Spiel die erste passende Browsersprache,
sonst Deutsch. Umstellen geht auf dem Titelbildschirm und am Computer oben in der Leiste; die Wahl wird gespeichert.
Alle Texte stehen in `src/i18n.js`. Deutsch ist die Grundlage (Türme und Geister in `src/core.js`): fehlt ein Text
in einer Sprache, erscheint der deutsche.

## Dateien

- `src/core.js` – Regeln ohne DOM und three.js: Kartenerzeugung, Wellen, Türme, Geister (läuft auch in Node)
- `src/main.js` – 3D-Darstellung, Eingabe, Oberfläche
- `src/i18n.js` – Übersetzungen, Spracherkennung, Texte der Errungenschaften
- `supabase/daily.sql` – Tabelle und Funktion für die Tagesbestenliste
- `supabase/saves.sql` – Spielstand-Codes (nicht direkt lesbar, nur über save_game/load_game)
- `src/sound.js` – erzeugte Klänge über WebAudio, keine Dateien
- `index.html` – Layout und Styles
- `game.js` – gebautes Bundle (nach Änderungen in `src/` neu bauen)
- `tools/sim.mjs` – Balancing-Bot (siehe oben), mit `MAPS=1` auch der Anteil an Nächten mit mehreren Wegen

## Bauen

```
npm install
npm run build
```

## Kartenerzeugung

Wege laufen über ein grobes Knotengitter (jede zweite Kachel), dadurch liegen getrennte Wege immer mindestens
eine Kachel auseinander und man kann dazwischen bauen. Der Hauptweg geht von links über zwei bis vier Zwischenpunkte
zum Bett rechts. Abzweigungen verlassen den Hauptweg und treffen ihn später wieder, weitere Schränke münden irgendwo
in die erste drei Viertel des Wegs.

| Nacht | Karte | Anteil Nächte mit mehreren Wegen |
|---|---|---|
| 1–2 | 15×11 | 0 % |
| 3–4 | 17×11 bis 17×13 | ca. 20–30 % |
| 5–7 | 17×13 bis 19×13 | ca. 40–55 % |
| 8+ | bis 23×15 | ca. 70–90 % |
