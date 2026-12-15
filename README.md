# Nachtlicht

Ein simples 3D-Tower-Defense im Browser (three.js). Es ist Nacht, du kannst nicht schlafen, und aus dem Schrank
kriechen Grübelgeister, Zweifel und Schatten in Richtung Bett. Du stellst Lichter auf und hältst sie auf, bis es Morgen wird.
Gleiche Welt wie *Drowning in Pills*: Angst, Ruhe, Gedanken, die einem nachts hinterherschleichen.

## Spielen

`index.html` im Browser öffnen. Kein Server, keine Installation: `game.js` ist schon gebaut.
Spielstand liegt im `localStorage`: erreichte Nacht, mitgenommener Mut, Ton und die laufende Nacht selbst.
Das Zimmer (Seed, oben als „Zimmer“ angezeigt) bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen und
beim Wiederholen nach einer Panikattacke. Türme, Mut, Ruhe und Welle werden in jeder Bauphase gemerkt; lädt man
mitten in einer Welle neu, geht es am Anfang dieser Welle weiter.

**Bedienung:** Licht unten wählen (oder Tasten 1–4), dann auf ein freies Feld klicken (mit Umschalt mehrere hintereinander).
Turm anklicken zum Verbessern (U), Verkaufen (V) und Ziel wählen. Leertaste startet die nächste Welle, F ändert das Tempo,
P pausiert, I blendet die Beschreibungen unter den Lichtern ein und aus. Kamera: ziehen dreht, Mausrad zoomt, rechte Maustaste schiebt.

## Mechaniken

- **Nächte** sind die Level. Jede Nacht ist ein neues, zufällig erzeugtes Zimmer mit 5 bis 10 Wellen. Danach nimmt man
  25 % von übrigem Mut und Turmwert in die nächste Nacht mit.
- **Mehrere Wege:** Am Anfang führt ein Weg zum Bett. Ab Nacht 3 gibt es immer öfter Abzweigungen, ab Nacht 5 auch
  zusätzliche Schränke (Eingänge) oben oder unten, später beides. Geister wählen ihren Weg zufällig, man muss also
  priorisieren, wo das Licht steht. Die Zahl der Wege steht oben, und vor jeder Welle fließen Irrlichter alle Wege entlang.
- **Ruhe** (20) sind die Leben. Ein Geist am Bett kostet 1, ein Schatten 2, ein Albtraum 5. Bei 0: Panikattacke.
- **Mut** ist das Geld: pro aufgelöstem Geist und pro geschaffter Welle.
- **Stärker werdende Gegner:** Leben wachsen pro Nacht um 17 % und pro Welle um 14 %, es kommen mehr Geister,
  neue Arten kommen dazu, und jede Nacht endet mit einem Albtraum (Boss, in Nacht 1 ein kleiner).
- **Vorschau:** Oben links steht, was in der nächsten Welle kommt.

### Lichter (Türme), je 4 Stufen

| Licht | Kosten | Was es tut |
|---|---|---|
| Nachtlicht | 50 | schnelle kleine Lichtkugeln auf einen Geist |
| Ruhiger Atem | 70 | Wellen aus Ruhe, bremst alle Geister in der Nähe (35 % bis 65 %), wenig Schaden |
| Lichterkette | 95 | springt von Geist zu Geist (3 bis 6 Sprünge) |
| Taschenlampe | 125 | starker Strahl mit großer Reichweite, langsam, zielt auf den stärksten Geist |

Jede Stufe: Schaden ×1,65, +12 % Schussrate, +12 % Reichweite. Verkaufen gibt 70 % zurück.
Ziel wählbar: vorderster, hinterster oder stärkster Geist. Ein grün pulsierender Ring am Boden zeigt, dass ein Turm gerade verbessert werden kann.

### Geister

| Geist | Besonderheit |
|---|---|
| Grübelgeist | normal |
| Flüstern | klein und schnell |
| Schatten | zäh, langsam, lässt sich nur halb so gut bremsen, kostet 2 Ruhe |
| Zweifel | zerfällt beim Auflösen in zwei Flüstern |
| Albtraum | Boss am Ende jeder Nacht (in Nacht 1 schwächer), kostet 5 Ruhe |

Manche Geister flüstern beim Auftauchen einen Gedanken („Hab ich den Herd ausgemacht?“).

## Dateien

- `src/core.js` – Regeln ohne DOM und three.js: Kartenerzeugung, Wellen, Türme, Geister (läuft auch in Node)
- `src/main.js` – 3D-Darstellung, Eingabe, Oberfläche
- `src/sound.js` – erzeugte Klänge über WebAudio, keine Dateien
- `index.html` – Layout und Styles
- `game.js` – gebautes Bundle (nach Änderungen in `src/` neu bauen)
- `tools/sim.mjs` – prüft die Kartenerzeugung und lässt einen einfachen Bot Nächte spielen: `node tools/sim.mjs [nächte]`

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
