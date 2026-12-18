// Neuigkeiten für Spieler (im Menü unter „Neuigkeiten“). Neueste Version oben.
// Bei jeder neuen Version hier einen Eintrag ergänzen: kurz, in Spielersprache, Deutsch und Englisch
// (Spanisch und Französisch zeigen die englische Fassung).
export const CHANGELOG = [
  {
    v: '1.0.5', d: '2026-12-18',
    de: ['Jedes weitere gleiche Licht kostet 15 % vom Grundpreis mehr, zum Beispiel Nachtlicht 50, 57, 65, 73 Mut. Verkaufen senkt den Preis wieder, Upgrades kosten gleich viel. Der aktuelle Preis steht im Kaufmenü.'],
    en: ['Each further light of the same kind costs 15 % of its base price more, for example Night Light 50, 57, 65, 73 courage. Selling lowers the price again, upgrades cost the same. The current price is shown in the shop.'],
  },
  {
    v: '1.0.4', d: '2026-12-18',
    de: ['Nebel-Nächte sind nicht mehr so finster: Der Nebel ist jetzt ein heller Dunst statt fast schwarz, und man sieht weiter ins Zimmer.', 'Das ganze Zimmer ist einen Tick heller.'],
    en: ['Fog nights are no longer so gloomy: the fog is now a light haze instead of nearly black, and you can see further into the room.', 'The whole room is a touch brighter.'],
  },
  {
    v: '1.0.3', d: '2026-12-18',
    de: ['Das Wochenzimmer ist jetzt ein ganzer Durchlauf: Nacht 1 bis 15 auf Normal, mit denselben Zimmern für alle in dieser Woche. Es hat einen eigenen Spielstand, dein normaler Durchlauf bleibt unberührt.', 'Verlierst du im Wochenzimmer, geht es wieder ab Nacht 1 los (gleiche Zimmer). In der Wochen-Bestenliste zählt pro Name dein bester Versuch.'],
    en: ['The weekly room is now a full run: nights 1 to 15 on Normal, with the same rooms for everyone this week. It has its own save, your regular run stays untouched.', 'If you lose in the weekly room, you start again at night 1 (same rooms). The weekly leaderboard counts your best attempt per name.'],
  },
  {
    v: '1.0.2', d: '2026-12-18',
    de: ['Aus dem täglichen Zimmer wird das Wochenzimmer: ein Zimmer pro Kalenderwoche (Montag bis Sonntag), für alle gleich, mit eigener Wochen-Bestenliste. So bleibt mehr Zeit für den besten Versuch.'],
    en: ['The daily room becomes the weekly room: one room per calendar week (Monday to Sunday), the same for everyone, with its own weekly leaderboard. More time for your best attempt.'],
  },
  {
    v: '1.0.1', d: '2026-12-18',
    de: ['Jede Nacht startet jetzt mit dem Knopf „Welle 1 starten“ in der Mitte und wartet auf dich, auch wenn „Auto“ an ist.', 'Die Lichter im Laden leuchten zu Beginn jeder Nacht wieder als Hilfe, bis das erste Licht steht (auch am Handy).'],
    en: ['Every night now starts with the “Start wave 1” button in the middle and waits for you, even with “Auto” on.', 'The lights in the shop glow again as a hint at the start of every night until you place the first one (on phones too).'],
  },
  {
    v: '1.0.0', d: '2026-12-17',
    de: ['Nachtlicht 1.0! 15 Nächte, 17 Lichter mit Ausbaupfaden, Themen-Nächte, Talismane, Kleinigkeiten, tägliches Zimmer, Live-Bestenliste und ein Endlos-Modus mit wechselnden Nachtregeln. Danke fürs Spielen und gute Nacht.'],
    en: ['Nachtlicht 1.0! 15 nights, 17 lights with upgrade paths, theme nights, charms, treats, a daily room, a live leaderboard and an endless mode with changing night rules. Thanks for playing, and good night.'],
  },
  {
    v: '0.29.5', d: '2026-12-17',
    de: ['Der Ruhe-Schutz wird mit jedem Mal schwächer: Beim ersten Mal kostet eine Welle höchstens 5 Ruhe, beim zweiten Mal 7, dann 10, danach gibt es keinen Schutz mehr. Das gilt für den ganzen Durchlauf. Der Hinweis sagt dir, wie viel er beim nächsten Mal noch auffängt.'],
    en: ['The calm guard gets weaker each time: the first time a wave costs at most 5 calm, the second time 7, then 10, after that there is no guard anymore. This counts for the whole run. The notice tells you how much it will catch next time.'],
  },
  {
    v: '0.29.4', d: '2026-12-17',
    de: ['Verloren heißt jetzt wirklich verloren: Nach einer Panikattacke ist der Durchlauf vorbei und es geht wieder bei Nacht 1 los. „Nacht nochmal“ und „Nacht neu starten“ gibt es im Durchlauf nicht mehr (im täglichen Zimmer schon).'],
    en: ['Losing now really means losing: after a panic attack the run is over and you start again at night 1. “Night again” and “Restart night” are gone in runs (the daily room still has them).'],
  },
  {
    v: '0.29.3', d: '2026-12-17',
    de: ['Bestenliste: Auch Runs ohne Namen werden jetzt eingetragen, als „anonymous-“ mit einer kurzen Kennung.', 'Im Menü steht unter „Name“, wie du gerade in der Bestenliste heißt. Dort und in der Bestenliste selbst kannst du ihn jederzeit ändern, auch mitten im Run.'],
    en: ['Leaderboard: runs without a name are now listed too, as “anonymous-” with a short ID.', 'The menu shows under “Name” how you currently appear on the leaderboard. You can change it there or on the leaderboard itself at any time, even mid-run.'],
  },
  {
    v: '0.29.2', d: '2026-12-17',
    de: ['Auf Leicht und Normal kommen nie mehr alle drei Themen in einer Nacht, auch nicht im Finale. Höchstens zwei Themen mischen sich. Auf Hart und Nightmare bleibt es wie bisher.'],
    en: ['On Easy and Normal, all three themes never come in one night anymore, not even in the finale. At most two themes mix. Hard and Nightmare stay as before.'],
  },
  {
    v: '0.29.1', d: '2026-12-17',
    de: ['Ruhe-Schutz: Eine Welle kostet höchstens 5 Ruhe, Bosse zählen voll. Kommen mehr Geister durch, steht ein Hinweis oben. So endet ein Lauf nicht mehr schlagartig, nur weil eine Geisterart durchrutscht.', 'Die mitwachsende Geisterzahl ändert sich jetzt sanfter: pro Welle nur ein kleines Stück, und zur nächsten Nacht geht sie ein Stück zurück Richtung normal. Kein Springen mehr zwischen ganz vielen und ganz wenigen Geistern.'],
    en: ['Calm guard: a wave costs at most 5 calm, bosses count fully. If more ghosts get through, a notice appears at the top. A run no longer ends abruptly just because one ghost type slips through.', 'The growing ghost count now changes more gently: only a little per wave, and it eases back toward normal for the next night. No more jumping between very many and very few ghosts.'],
  },
  {
    v: '0.29.0', d: '2026-12-17',
    de: ['Endlos-Modus mit Nachtregeln: Ab Nacht 16 gilt jede Nacht eine Regel, ab Nacht 20 zwei, zum Beispiel Stromausfall, Gewusel, Geisterstunde, Wiedergänger oder Albtraum-Parade. Die Regeln stehen im Popup zum Nachtbeginn und oben links.', 'Alle 5 Nächte im Endlos-Modus (20, 25, 30 …) ist Boss-Nacht: Am Ende kommt wieder der Große Albtraum.'],
    en: ['Endless mode with night rules: from night 16 one rule applies each night, from night 20 two, e.g. power cut, swarm, witching hour, revenants or nightmare parade. The rules show in the night-start popup and in the top left.', 'Every 5 nights in endless mode (20, 25, 30 …) is a boss night: the Great Nightmare returns at the end.'],
  },
  {
    v: '0.28.10', d: '2026-12-17',
    de: ['Handy hochkant: Wählst du ein Licht, rückt die Karte kurz nach, damit Licht, Reichweite und Weg über dem Panel sichtbar bleiben. Die Info-Liste blendet sich solange aus, Verkaufen und Verbessern bleiben unten im Panel immer sichtbar.', 'Hinweise in der Bildmitte überdecken auf dem Handy nicht mehr die Info-Liste oben links.'],
    en: ['Phone in portrait: selecting a light nudges the map so the light, its range and the path stay visible above the panel. The info list hides meanwhile, and sell/upgrade stay pinned at the bottom of the panel.', 'On phones, messages in the middle no longer cover the info list in the top left.'],
  },
  {
    v: '0.28.9', d: '2026-12-17',
    de: ['Neu: Kleinigkeiten für dich. Ab Nacht 2 liegt ab der zweiten Welle einmal pro Welle etwas neben dem Weg: Tasse Tee (Lichter schneller), Keks (Mut), Heiße Schokolade (mehr Schaden), Kuscheldecke (Geister langsamer), Lavendelsäckchen (mehr Reichweite) oder ein Glas warme Milch (Ruhe). Antippen sammelt es ein, nach 12 Sekunden ist es weg.'],
    en: ['New: little treats for you. From night 2, from the second wave on, something lies next to the path once per wave: cup of tea (faster lights), cookie (courage), hot chocolate (more damage), cosy blanket (slower ghosts), lavender sachet (more range) or a glass of warm milk (calm). Tap to pick it up, it’s gone after 12 seconds.'],
  },
  {
    v: '0.28.8', d: '2026-12-17',
    de: ['Betäuben klappt nicht mehr immer: Jedes Licht hat eine eigene Chance (Lichterkette 35 %, Wecker 40 %, Leuchtturm 60 %, Spieluhr 65 %, Atem 75 %), und manche Geister lassen sich schwerer betäuben, Schatten und Guter Gedanke am wenigsten. Ein grauer Funke zeigt einen Fehlversuch.', 'Nach einer Betäubung ist ein Geist 5 Sekunden lang immun.'],
    en: ['Stuns no longer always work: every light has its own chance (Fairy lights 35 %, Alarm clock 40 %, Lighthouse 60 %, Music box 65 %, Breath 75 %), and some ghosts are harder to stun, Shadows and Good thoughts the most. A grey spark shows a miss.', 'After being stunned, a ghost is immune for 5 seconds.'],
  },
  {
    v: '0.28.7', d: '2026-12-17',
    de: ['Zusätzliche Geister geben in frühen Nächten mehr Mut: Nacht 1 noch 20 % von einem normalen Geist, danach jede Nacht etwas weniger, ab Nacht 11 nur noch 10 %.', 'Der Schwierigkeitsgrad steht jetzt gut sichtbar als farbiges Abzeichen neben „Nacht“ (zum Beispiel ▴ Hart). Drüberfahren zeigt, was er bedeutet.'],
    en: ['Extra ghosts give more courage in early nights: 20 % of a normal ghost in night 1, a bit less every night, down to 10 % from night 11.', 'The difficulty now shows as a clear coloured badge next to "Night" (for example ▴ Hard). Hover it to see what it means.'],
  },
  {
    v: '0.28.6', d: '2026-12-17',
    de: ['Zusätzliche Geister (mitwachsende Wellen, Schatten vom Anklopfen) geben wieder etwas Mut: 15 % von einem normalen Geist statt gar nichts.'],
    en: ['Extra ghosts (growing waves, shadows from a knocking thought) give some courage again: 15 % of a normal ghost instead of nothing.'],
  },
  {
    v: '0.28.5', d: '2026-12-17',
    de: ['Sternenprojektor: Er wirft jetzt einen sichtbaren Sternenhimmel auf den Boden. Eine dunkelblaue Fläche mit funkelnden Sternen und leuchtendem Rand dreht sich langsam mit. So siehst du genau, wo Geister gebremst werden.'],
    en: ['Star Projector: it now casts a visible starry sky on the floor. A dark blue area with twinkling stars and a glowing edge slowly turns with it, so you can see exactly where ghosts get slowed.'],
  },
  {
    v: '0.28.4', d: '2026-12-17',
    de: ['Mit der Maus über „Verbessern“ oder einem Pfad blinken die Wegfelder, die das Licht danach neu erreicht, grün. Felder, die wegfallen, blinken rot.'],
    en: ['Hovering “Upgrade” or a path makes the path tiles the light will newly reach blink green. Tiles it would lose blink red.'],
  },
  {
    v: '0.28.3', d: '2026-12-17',
    de: ['Klickst du ein Licht an (oder platzierst eins), sind die Wegfelder in seiner Reichweite leicht hervorgehoben. Dort richtet es Schaden an.'],
    en: ['When you select a light (or place one), the path tiles in its range are lightly highlighted. That is where it deals damage.'],
  },
  {
    v: '0.28.2', d: '2026-12-17',
    de: ['Das Ende einer Nacht kommt nicht mehr schlagartig: Der Boss zittert, schrumpft und löst sich auf, danach blendet „Die Nacht ist vorbei“ langsam ein.', 'Kuscheltier: Statt eines Kreises leuchten jetzt die 8 Felder rundherum, auf denen Lichter den Bonus bekommen.', 'Lädt ein gespeicherter Durchlauf nach einem Update nicht, startet die Nacht neu, statt hängen zu bleiben.'],
    en: ['The end of a night no longer comes abruptly: the boss trembles, shrinks and dissolves, then “The night is over” fades in.', 'Teddy Bear: instead of a circle, the 8 tiles around it light up, where lights get the bonus.', 'If a saved run does not load after an update, the night restarts instead of getting stuck.'],
  },
  {
    v: '0.28.1', d: '2026-12-17',
    de: ['Mit der Maus über „Verbessern“ oder einem Pfad zeigt ein pulsierender Ring auf dem Feld die neue Reichweite. Grün heißt weiter, rot heißt kürzer.'],
    en: ['Hovering “Upgrade” or a path shows the new range as a pulsing ring on the map. Green means farther, red means shorter.'],
  },
  {
    v: '0.28.0', d: '2026-12-17',
    de: ['Ruhe wird jetzt über die Nächte mitgenommen. Zu Beginn jeder Nacht kommt die Hälfte der verlorenen Ruhe zurück, nicht mehr alles. Startest du eine Nacht neu, beginnt sie mit der Ruhe von damals.', 'Nächte mit gemischten Themen zeigen für jedes Thema eine eigene Zeile, was gut und was schwach ist, und darunter, was unterm Strich am meisten bringt. Danach richten sich auch die grünen und roten Ränder im Kaufmenü.', '8 neue Hilfe-Tipps, jeweils einmal und genau im passenden Moment: Schilde, fliegende Geister, knappe Ruhe, besondere Felder, Wetter, Verbessern statt Kaufen, Verkaufen nach einer verlorenen Nacht und Tastenkürzel. Im Menü abschaltbar.'],
    en: ['Calm now carries over between nights. At the start of each night you get back half of the calm you lost, not all of it. Restarting a night begins with the calm you had back then.', 'Nights with mixed themes show one line per theme with what works well and poorly, plus what helps most overall. The green and red edges in the shop follow that.', '8 new help tips, each shown once at the right moment: shields, flying ghosts, low calm, special tiles, weather, upgrading instead of buying, selling after a lost night, and shortcuts. Can be turned off in the menu.'],
  },
  {
    v: '0.27.4', d: '2026-12-17',
    de: ['Wärme-Drohne: Die Pfade erklären jetzt klar, wann welcher besser ist. Schwarm ist stark gegen Fliegende, Turbo gegen normale Geister.'],
    en: ['Warm Drone: the paths now clearly say when each one is better. Swarm is strong against flyers, Turbo against normal ghosts.'],
  },
  {
    v: '0.27.3', d: '2026-12-17',
    de: ['Klicks auf Pause und Tempo kommen jetzt zuverlässig an.', 'Beim Platzieren eines Lichts lassen die Infos oben links Klicks durch, du kannst also auch dahinter bauen.', 'Der Leuchtturm hellt nicht mehr das ganze Zimmer auf, er hat nur noch einen kleinen Schein.', 'Auf Einfach und Normal: Kommt ein unsichtbarer Geist ans Bett und es steht kein Tagebuch, hält das Spiel an und erklärt, was hilft.'],
    en: ['Clicks on Pause and Speed now register reliably.', 'While placing a light, the info at the top left lets clicks through, so you can build behind it.', 'The lighthouse no longer lights up the whole room, it only has a small glow.', 'On Easy and Normal: if an invisible ghost reaches your bed and there is no Diary, the game pauses and explains what helps.'],
  },
  {
    v: '0.27.2', d: '2026-12-16',
    de: ['Die Geister haben viel mehr zu sagen: 18 neue allgemeine Sprüche und eigene Sprüche für jede Geisterart, auch für die Bosse und den guten Gedanken.', 'Neue Sprechblasen: halbdurchsichtige Gedankenblasen mit einem Schein in der Farbe des Geistes.'],
    en: ['Ghosts have a lot more to say: 18 new general lines plus their own lines for every ghost type, including bosses and the good thought.', 'New speech bubbles: translucent thought bubbles with a glow in the ghost’s colour.'],
  },
  {
    v: '0.27.1', d: '2026-12-16',
    de: ['Mit der Maus über einem Handy siehst du, was es gerade bei den Geistern bewirkt und dass Antippen es stumm schaltet.'],
    en: ['Hovering a phone shows what it does to ghosts right now, and that tapping it silences it.'],
  },
  {
    v: '0.27.0', d: '2026-12-16',
    de: ['Zwei neue Funken-Lichter: Die Plasmakugel hält Dauerblitze auf bis zu 3 Geister, die immer stärker werden, je länger sie am selben Geist bleiben. Die Wunderkerze ist billig und sprüht schnell Funken in einen Fächer.', 'Beide haben zwei Pfade mit Vor- und Nachteilen wie die anderen Lichter.'],
    en: ['Two new spark lights: the Plasma Ball holds lasting bolts on up to 3 ghosts that grow stronger the longer they stay on the same ghost. The Sparkler is cheap and quickly sprays sparks in a fan.', 'Both have two paths with upsides and downsides like the other lights.'],
  },
  {
    v: '0.26.5', d: '2026-12-16',
    de: ['Echte Spezialisierungen ab Stufe III: Jeder Pfad macht ein, zwei Werte deutlich besser und dafür einen anderen schlechter, zum Beispiel mehr Schaden, aber langsamer. Beim Drüberfahren siehst du Besseres in Grün und Schlechteres in Rot.', 'Die beiden Pfade kosten jetzt unterschiedlich viel.'],
    en: ['Real specializations from level III: each path makes one or two stats much better and another one worse, for example more damage but slower. Hovering shows better values in green and worse in red.', 'The two paths now cost different amounts.'],
  },
  {
    v: '0.26.4', d: '2026-12-16',
    de: ['Kommt mitten im Spiel eine neue Version, zeigt der Hinweis gleich an, was neu ist.'],
    en: ['When a new version arrives mid-game, the notice shows right away what is new.'],
  },
  {
    v: '0.26.3', d: '2026-12-16',
    de: ['Bei der Pfadwahl auf Stufe III zeigt das Licht beim Drüberfahren schon, welche Werte sich ändern. Besser in Grün, schlechter in Rot.', 'Im Licht-Fenster stehen jetzt auch Betäubung, Schaden daneben, Auflösen, Schild- und Boss-Schaden und Durchschlag.'],
    en: ['When choosing a path at level III, hovering a path already shows which stats change. Better in green, worse in red.', 'The light panel now also lists stun, splash damage, dissolving, shield and boss damage and piercing.'],
  },
  {
    v: '0.26.2', d: '2026-12-16',
    de: ['Die Bilder der Lichter im Tooltip sind jetzt groß und nah statt winzig und weit weg.'],
    en: ['Light pictures in the tooltip are now big and close instead of tiny and far away.'],
  },
  {
    v: '0.26.1', d: '2026-12-16',
    de: ['Über Lichter im Nacht-Info-Block erscheint jetzt eine Karte mit Bild, wie bei den Geistern.', 'Die Nacht-Infos sind ordentlicher: Überschrift in eigener Zeile, darunter die Lichter und Geister sauber nebeneinander aufgelistet.'],
    en: ['Hovering lights in the night info now shows a card with a picture, like the ghosts.', 'The night info is tidier: heading on its own line, lights and ghosts neatly listed below it.'],
  },
  {
    v: '0.26.0', d: '2026-12-16',
    de: [
      'Zum Start jeder Nacht zeigt eine Übersicht das Thema und alle Geister der Nacht mit Bild, und was gut und schwach gegen sie ist.',
      'Geister werden in jedem neuen Durchlauf wieder vorgestellt, nicht nur einmal für immer.',
      'Im Menü lässt sich die Geister-Übersicht abschalten.',
      'Die Nacht-Infos oben links (Thema, Preise der Lichter, Geister heute Nacht) sind eigene Blöcke im Stil der Wellenliste. Über Geister und Lichter darin erscheint ihr Tooltip.',
    ],
    en: [
      'At the start of every night an overview shows the theme and all ghosts of the night with pictures, and what works well or poorly against them.',
      'Ghosts are introduced again in every new run, not just once forever.',
      'The ghost overview can be turned off in the menu.',
      'The night info at the top left (theme, light prices, ghosts tonight) are separate blocks in the style of the wave list. Hovering ghosts and lights there shows their tooltip.',
    ],
  },
  {
    v: '0.25.3', d: '2026-12-16',
    de: ['Neue Upgrade-Preise: Stufe II ist günstiger, jede weitere Stufe deutlich teurer als die davor, Stufe IV ist der teuerste Schritt. Insgesamt etwas billiger als vorher.', 'Wird ein Licht in einer Nacht teurer oder billiger (Hart, Nightmare), gilt das jetzt auch für seine Upgrades.'],
    en: ['New upgrade prices: level II is cheaper, each further level costs clearly more than the one before, level IV is the most expensive step. A bit cheaper overall.', 'When a light costs more or less in a night (Hard, Nightmare), that now applies to its upgrades too.'],
  },
  {
    v: '0.25.2', d: '2026-12-16',
    de: ['Lichter neu abgestimmt: Sternenprojektor (Dauerschaden), Wärme-Drohne und Wärmflasche etwas schwächer. Lichterkette stärker, Weihnachtsbaum-Pfad mit 30 % mehr Schaden. Lavalampe stärker, Klebewachs weniger geschwächt. Spieluhr billiger (80 Mut) und Geister schlafen länger.'],
    en: ['Lights rebalanced: Star Projector (lasting damage), Warmth Drone and Hot-Water Bottle a bit weaker. Fairy Lights stronger, Christmas Tree path with 30 % more damage. Lava Lamp stronger, Sticky Wax weakened less. Music Box cheaper (80 courage) and ghosts sleep longer.'],
  },
  {
    v: '0.25.1', d: '2026-12-16',
    de: ['Klarere Worte bei den Geistern: statt „hält aus“ steht jetzt „wirkt kaum“ oder „wirkt etwas schwächer“.'],
    en: ['Clearer words on ghosts: instead of “shrugs off” it now says “barely works” or “works a bit less”.'],
  },
  {
    v: '0.25.0', d: '2026-12-16',
    de: [
      'Themen-Nächte: Jede Nacht hat ein Thema (Dunkle Ecken, Gedankenkarussell, Sorgensturm), jede Welle bringt einen weiteren Geist des Themas. Später kommen zwei oder alle Themen gemischt, auf Hart und Nightmare früher.',
      'Resistenzen sind deutlich spürbarer: Jeder Geist hat eine klare Schwäche und eine Schadensart, die er gut aushält.',
      'Neue Geister werden vor der Welle mit Bild vorgestellt, samt was gut und was schwach gegen sie ist.',
      'Im Kaufmenü zeigt ein grüner Rand, welche Lichter heute Nacht empfohlen sind, ein roter, welche schwach sind. Das Thema steht oben links.',
      'Eigene Tooltips im Spiel-Look direkt an der Maus, auch für besondere Felder. Über einem Geist in der Wellenliste erscheint seine Karte mit Bild.',
    ],
    en: [
      'Theme nights: every night has a theme (Dark Corners, Thought Carousel, Worry Storm), and each wave brings one more ghost of the theme. Later two or all themes mix, earlier on Hard and Nightmare.',
      'Resistances matter much more: every ghost has a clear weakness and a damage type it shrugs off.',
      'New ghosts are introduced with a picture before the wave, including what works well and what is weak against them.',
      'In the shop a green edge shows which lights are recommended tonight, a red one which are weak. The theme is shown at the top left.',
      'Own tooltips in the game’s look, right at the mouse, also for special tiles. Hovering a ghost in the wave list shows its card with a picture.',
    ],
  },
  {
    v: '0.24.1', d: '2026-12-16',
    de: ['Leuchtturm: Die Felder, die er wegen Kram nicht sieht, werden schon beim Platzieren rot angezeigt, nicht erst wenn er steht.'],
    en: ['Lighthouse: the tiles it cannot see because of clutter are shown in red while you place it, not only once it stands.'],
  },
  {
    v: '0.24.0', d: '2026-12-16',
    de: [
      'Neues Startfenster: oben „Spielen“ (Weiter, Neuer Durchlauf, Tägliches Zimmer) mit kurzer Erklärung je Knopf, darunter „Mehr“, die Anleitung zum Aufklappen.',
      'Die Liste oben links ist in kleine Blöcke geteilt (Welle, Handy-Buffs, Nacht). Am Handy läuft immer einer durch, Antippen springt weiter.',
      'Überall heißt es jetzt „Lichter“ statt „Türme“.',
      'Das Kaufmenü leuchtet am Anfang deutlich kräftiger.',
    ],
    en: [
      'New start window: “Play” at the top (Continue, New run, Daily room) with a short note on each button, “More” below, and the how-to as a fold-out.',
      'The list at the top left is split into small blocks (wave, phone buffs, night). On phones one at a time rotates through, tap to skip.',
      'Everything now says “lights” instead of “towers”.',
      'The shop glows much more strongly at the start.',
    ],
  },
  {
    v: '0.23.0', d: '2026-12-16',
    de: [
      'Erste Schritte: Beim Start eines Durchlaufs wartet die erste Welle, bis du auf den großen Knopf in der Mitte drückst, auch mit „Auto“.',
      'Kurze Hinweise beim allerersten Spiel: wie man Lichter aufstellt, die Welle startet und Lichter aufwertet. Das Kaufmenü leuchtet, bis dein erstes Licht steht.',
      'Neu im Menü: diese Neuigkeiten.',
    ],
    en: [
      'First steps: at the start of a run the first wave waits until you press the big button in the middle, even with “Auto”.',
      'Short tips in your very first game: how to place lights, start the wave and upgrade lights. The shop glows until your first light stands.',
      'New in the menu: these news.',
    ],
  },
  {
    v: '0.22.1', d: '2026-12-16',
    de: [
      'Behoben: Das Spiel hing sich beim Aufwerten mancher neuer Lichter (z. B. Lavalampe) auf Stufe II auf.',
      'Talismane: Du kannst nach einer Nacht frei umwählen. Es zählt der, der beim Start der nächsten Nacht ausgewählt ist.',
    ],
    en: [
      'Fixed: the game froze when upgrading some new lights (e.g. Lava Lamp) to level II.',
      'Charms: after a night you can switch freely. The one selected when the next night starts counts.',
    ],
  },
  {
    v: '0.22.0', d: '2026-12-16',
    de: [
      'Live-Bestenliste: Gib beim Start einen Namen ein und dein Run steht sofort in der Liste, nach jeder Welle aktualisiert. Laufende Runs tragen „● live“.',
      'Die Bestenliste lässt sich nach Schwierigkeit filtern, „Alle“ bleibt die Standardansicht.',
    ],
    en: [
      'Live leaderboard: enter a name at the start and your run shows up right away, updated after every wave. Running runs carry “● live”.',
      'The leaderboard can be filtered by difficulty, “All” stays the default view.',
    ],
  },
  {
    v: '0.21.0', d: '2026-12-16',
    de: [
      'Am Handy ist das Kaufmenü ein Fach zum Ausklappen.',
      'Am Handy pausiert das Spiel, während du baust. Das lässt sich im Fach mit „⏸ beim Bauen“ abschalten.',
    ],
    en: [
      'On phones the shop is a drawer you can pull open.',
      'On phones the game pauses while you build. Turn it off in the drawer with “⏸ while building”.',
    ],
  },
  {
    v: '0.20.1 – 0.20.4', d: '2026-12-16',
    de: [
      'Kaufmenü immer offen, mit Kategorien und einem Schalter für die Beschreibungen.',
      'Der Auto-Knopf ist dunkel, sein Ring zeigt gut sichtbar, wann die nächste Welle kommt.',
      'Behoben: Liste der Lichter am iPhone wieder wischbar, Kamera springt nicht mehr beim Umschalten der Texte.',
    ],
    en: [
      'The shop is always open, with categories and a switch for descriptions.',
      'The Auto button is dark, and its ring clearly shows when the next wave comes.',
      'Fixed: the list of lights scrolls again on iPhone, and the camera no longer jumps when toggling texts.',
    ],
  },
  {
    v: '0.20.0', d: '2026-12-16',
    de: [
      'Acht neue Lichter: Kerze, Spieluhr, Lavalampe (legt Wachsblasen als Minen auf den Weg), Sternenprojektor, Kuscheltier, Wecker, Traumfänger und Wärme-Drohne.',
      'Der Talisman „Spieluhr“ heißt jetzt „Schäfchen zählen“.',
    ],
    en: [
      'Eight new lights: Candle, Music Box, Lava Lamp (lays wax bubbles as mines on the path), Star Projector, Teddy Bear, Alarm Clock, Dreamcatcher and Warm Drone.',
      'The charm “Music Box” is now called “Counting Sheep”.',
    ],
  },
  {
    v: '0.19.0', d: '2026-12-16',
    de: [
      'Einfache Grafik im Menü für schwächere Geräte, und das Spiel läuft insgesamt flüssiger.',
      'Das Kaufmenü sitzt rechts, sortiert nach Kategorien.',
      'Die Liste oben links (Welle, Buffs, Preise) erscheint kurz zum Start und lässt sich ein- und anheften.',
      'Der Auto-Knopf zeigt mit einem Ring, wann die nächste Welle startet.',
    ],
    en: [
      'Simple graphics in the menu for weaker devices, and the game runs smoother overall.',
      'The shop sits on the right, sorted by category.',
      'The list at the top left (wave, buffs, prices) shows briefly at the start and can be toggled and pinned.',
      'The Auto button shows with a ring when the next wave starts.',
    ],
  },
  {
    v: '0.18.0 – 0.18.2', d: '2026-12-16',
    de: [
      'Jede Nacht können Geister stärker, schneller oder gefährlicher sein. Das steht unter der Wellenliste.',
      'Kram auf dem Boden versperrt dem Leuchtturm die Sicht, verdeckte Felder werden rot.',
      'Auf Hart und Nightmare ist manchmal ein Licht für die Nacht gesperrt. Es bleibt aber immer schaffbar.',
    ],
    en: [
      'Each night ghosts may be stronger, faster or more dangerous. It is shown under the wave list.',
      'Clutter on the floor blocks the Lighthouse’s view, hidden tiles turn red.',
      'On Hard and Nightmare a light is sometimes locked for the night. It always stays beatable.',
    ],
  },
  {
    v: '0.17.0 – 0.17.2', d: '2026-12-16',
    de: [
      'Besondere Felder ab Nacht 5 machen Lichter darauf stärker oder schwächer.',
      'Neues Licht Leuchtturm, der fast das ganze Zimmer sieht, und neuer Geist Gedankensprung, der direkt zum Bett fliegt.',
      'Einstellungen öffnen sich als Fenster, Preise der Lichter bleiben sichtbar.',
    ],
    en: [
      'Special tiles from night 5 make lights on them stronger or weaker.',
      'New light Lighthouse, which sees almost the whole room, and new ghost Leap of Thought, which flies straight to the bed.',
      'Settings open as a window, light prices of the night stay visible.',
    ],
  },
  {
    v: '0.16.0 – 0.16.1', d: '2026-12-15',
    de: [
      'Schwierigkeitsstufen Einfach, Normal, Hart und Nightmare. Die Stufe steht auch in der Bestenliste.',
      'Das Menü pausiert das Spiel.',
    ],
    en: [
      'Difficulty levels Easy, Normal, Hard and Nightmare. The level is also shown on the leaderboard.',
      'The menu pauses the game.',
    ],
  },
  {
    v: '0.15.0 – 0.15.4', d: '2026-12-15',
    de: [
      'Die Wellen passen sich an: Läuft es gut, kommen mehr Geister. Zusätzliche Geister geben keinen Mut.',
      'Talismane, die du schon hast, kommen seltener und wirken gestapelt schwächer.',
      'Upgrade-Wege haben jetzt Namen statt A und B.',
      'Nach einem Update meldet das Spiel, dass es eine neue Version gibt.',
    ],
    en: [
      'Waves adapt: if things go well, more ghosts come. Extra ghosts give no courage.',
      'Charms you already have show up less often and stack weaker.',
      'Upgrade paths now have names instead of A and B.',
      'After an update the game tells you a new version is available.',
    ],
  },
  {
    v: '0.14.0', d: '2026-12-15',
    de: ['Fünf Arten von Handys mit Effekten auf Zeit. Was ein Handy tut, siehst du erst, wenn es klingelt.'],
    en: ['Five kinds of phones with timed effects. You only see what a phone does once it rings.'],
  },
  {
    v: '0.13.0', d: '2026-12-15',
    de: ['Neuer Look fürs Zimmer: Dielen, Teppiche und Wände, die zur Kamera hin niedriger werden.'],
    en: ['New room look: floorboards, rugs and walls that get lower toward the camera.'],
  },
  {
    v: '≤ 0.12', d: '2026-12-15',
    de: [
      'Spielstand-Code, um im anderen Browser weiterzuspielen.',
      'Lichtschalter, Kram wegräumen, Handys, Wetter, Angebote zwischen den Wellen, guter Gedanke, Talismane, Herzschlag bei wenig Ruhe, tägliches Zimmer und Errungenschaften.',
      'Deutsch, Englisch, Spanisch und Französisch.',
      'Bestenliste, Handy-Oberfläche, Nacht 15 als großes Finale mit optionalem Endlosmodus.',
      'Sechs Lichter mit drei Schadensarten und Upgrade-Wegen, Geister mit Spezialfähigkeiten und Resistenzen.',
      'Die erste spielbare Version von Nachtlicht.',
    ],
    en: [
      'Save code to keep playing in another browser.',
      'Light switch, clearing clutter, phones, weather, offers between waves, good thought, charms, heartbeat at low calm, daily room and achievements.',
      'German, English, Spanish and French.',
      'Leaderboard, phone layout, night 15 as the big finale with optional endless mode.',
      'Six lights with three damage types and upgrade paths, ghosts with special abilities and resistances.',
      'The first playable version of Nachtlicht.',
    ],
  },
];
export const LATEST = CHANGELOG[0].v;
