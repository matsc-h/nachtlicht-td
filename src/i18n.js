// Nachtlicht – Sprachen. Deutsch ist die Grundlage: fehlt ein Text in einer Sprache, steht dort der deutsche.
// Die Inhalte aus core.js (Türme, Geister, Flüstern) werden beim Umstellen direkt in den Objekten ersetzt,
// damit der übrige Code einfach TOWERS[k].name usw. lesen kann.
import { TOWERS, GHOSTS, DTYPES, WHISPERS } from './core.js';

export const LANGS = { de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français' };
const LOCALES = { de: 'de-DE', en: 'en-US', es: 'es-ES', fr: 'fr-FR' };

// Sprache aus dem Browser: erste bevorzugte Sprache, die wir haben. Sonst Deutsch.
export function detectLang() {
  const list = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
  for (const l of list) { const k = String(l || '').slice(0, 2).toLowerCase(); if (LANGS[k]) return k; }
  return 'de';
}

// ---------------------------------------------------------------- Oberflächentexte
const S = {
  de: {
    // Kopfleiste und Steuerung
    sNight: 'Nacht', sWave: 'Welle', sRuhe: 'Ruhe', sMut: 'Mut', sWege: 'Wege', sRoom: 'Zimmer',
    tRuhe: 'Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.',
    tMut: 'Mut bekommst du für jeden aufgelösten Geist und jede geschaffte Welle.',
    tWege: 'Wie viele verschiedene Wege zum Bett führen',
    tRoom: 'Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.',
    autoLong: 'automatisch', autoShort: 'auto', tAuto: 'Nächste Welle startet nach 4 s von selbst',
    info: 'Beschreibungen', tInfo: 'Beschreibungen unter den Lichtern ein- und ausblenden (I)',
    pause: 'Pause', resume: 'Weiter', speed: 'Tempo ×{s}', soundOn: 'Ton an', soundOff: 'Ton aus',
    startWave: 'Welle {n} starten', waveRunning: 'Welle läuft …', nextWave: 'Nächste Welle:',
    lastWaveDone: 'Letzte Welle geschafft, gleich ist Morgen.', invisible: '(unsichtbar)', resLbl: 'Schaden',
    tVer: 'Live-Version', local: '(lokal)', lang: 'Sprache',
    // Meldungen
    bossBig: 'Der große Albtraum ist da. Halt durch bis zum Morgen.', boss: 'Ein Albtraum kommt.',
    newGhost: 'Neu: {name}. {info}', summon: 'Der Albtraum ruft Verstärkung.',
    waveDone: 'Welle {w} geschafft · +{b} Mut',
    whisperBig: 'Du warst nie gut genug. Du wirst es nie sein.', whisperBoss: 'Was, wenn es nie aufhört?',
    tapAgain: 'Nochmal tippen zum Bauen.', cantBuild: 'Hier kann man nicht bauen.',
    tapNext: '{name}: Tippe auf das nächste Feld.', tapFree: 'Tippe auf ein freies Feld.', noMut: 'Nicht genug Mut.',
    wege: ({ n, sp }) => n === 1 ? 'Ein Weg führt zu deinem Bett.' : `${n} Wege führen zu deinem Bett${sp > 1 ? `, aus ${sp} Schränken` : ''}. Du musst entscheiden, was du schützt.`,
    lastNight: 'Die letzte Nacht. {wege} Am Ende wartet der große Albtraum.',
    nightBanner: ({ n, endless, wege }) => `Nacht ${n}${endless ? ' (endlos)' : ''} · ${wege}`,
    // Turm-Fenster
    tFirst: 'Vorderster', tLast: 'Hinterster', tStrong: 'Stärkster',
    close: 'Schließen', level: 'Stufe', path: 'Pfad', pathHint: 'Ab Stufe III wählst du einen Pfad. Das gilt bis zum Verkaufen.',
    fDtype: 'Schadensart', fDmg: 'Schaden', fRate: 'pro Sekunde', fRange: 'Reichweite', fSlow: 'Bremst', fChain: 'Sprünge',
    fTargets: 'Ziele', fBurn: 'Brennen/s', fMark: 'Mehr Schaden', fPause: 'Anhalten', aim: 'Ziel:',
    upgrade: 'Verbessern', maxLevel: 'Höchste Stufe', sell: 'Verkaufen',
    // Titel
    intro: 'Es ist spät, und du kannst nicht schlafen. Aus dem Schrank kriechen Grübelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.',
    introNote: 'Fünfzehn Nächte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zufälliges Zimmer. Später gibt es öfter mehrere Wege zum Bett: Dann reicht dein Mut nicht für alles, und du musst wählen.',
    hBuild: '<b>Bauen:</b> Turm unten wählen (oder 1–6), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.',
    hTower: '<b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel wählen. Ab Stufe III wählst du einen von zwei Pfaden.',
    hDtypes: '<b>Schadensarten:</b> Licht, Funken, Wärme. Manche Geister halten eine Art besser aus.',
    hDtypesTouch: 'Tippe auf die Geister in der Vorschau oben.', hDtypesMouse: 'Fahr über die Geister in der Vorschau oben links.',
    hMobile: '<b>Handy:</b> Turm unten wählen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.',
    hCamera: '<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.',
    hKeys: '<b>Leertaste</b> startet die nächste Welle, <b>F</b> ändert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.',
    cont: ({ n, w }) => `Weiter bei Nacht ${n}${w ? `, Welle ${w}` : ''}`,
    newRun: 'Nacht 1 beginnen', board: 'Bestenliste',
    best: 'Längste überstandene Nacht: {n}', bestDone: ' · Du hast den Morgen schon einmal erreicht.',
    // Bestenliste
    boardNote: 'Sortiert nach überstandenen Nächten, dann Welle, dann wenig verlorener Ruhe. ☀ = den Morgen erreicht.',
    lbLabel: 'In die Bestenliste eintragen:', lbPh: 'Dein Name', lbSend: 'Eintragen', lbNeedName: 'Gib einen Namen ein.',
    lbSending: 'Wird eingetragen …', lbDone: 'Eingetragen.', lbLoading: 'Bestenliste wird geladen …', lbEmpty: 'Noch niemand eingetragen.',
    cName: 'Name', cNights: 'Nächte', cWave: 'Welle', cLeaked: 'Ruhe verloren', morning: 'Den Morgen erreicht', back: 'Zurück',
    lbUnreachable: 'Bestenliste nicht erreichbar', lbWait: 'Bitte kurz warten.', lbFailed: 'Eintragen hat nicht geklappt.',
    // Enden
    mTitle: 'Morgen.',
    mText1: 'Die Sonne kommt durchs Fenster. Die Geister sind nicht für immer weg, das sind sie nie. Aber du weißt jetzt, wie man das Licht anlässt.',
    mText2: 'Fünfzehn Nächte. {k} Geister aufgelöst, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.',
    mNote: 'Du kannst hier aufhören. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.',
    endless: 'Endlos weiterspielen', restart: 'Von vorn', menu: 'Menü',
    wTitle: 'Die Nacht ist vorbei.',
    wText: ({ k, l }) => `Draußen wird es hell. ${k} Geister hast du aufgelöst${l ? `, ${l} sind bis zum Bett gekommen` : ', keiner kam bis zum Bett'}.`,
    wCarry: 'Du nimmst <b>{b} Mut</b> in die nächste Nacht mit. Sie wird dunkler.',
    wLast: 'Die nächste Nacht ist die letzte.', nightBtn: 'Nacht {n}',
    lTitle: 'Panikattacke.',
    lText: 'Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgelöst.',
    lNote: 'Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.',
    retry: 'Nacht {n} nochmal',
  },
  en: {
    sNight: 'Night', sWave: 'Wave', sRuhe: 'Calm', sMut: 'Courage', sWege: 'Paths', sRoom: 'Room',
    tRuhe: 'When a ghost reaches your bed, you lose calm. At 0: panic attack.',
    tMut: 'You earn courage for every ghost you dissolve and every wave you survive.',
    tWege: 'How many different paths lead to the bed',
    tRoom: 'ID of this room. Stays the same until you finish the night, even after reloading.',
    autoLong: 'automatic', autoShort: 'auto', tAuto: 'Next wave starts by itself after 4 s',
    info: 'Descriptions', tInfo: 'Show or hide descriptions under the lights (I)',
    pause: 'Pause', resume: 'Resume', speed: 'Speed ×{s}', soundOn: 'Sound on', soundOff: 'Sound off',
    startWave: 'Start wave {n}', waveRunning: 'Wave running …', nextWave: 'Next wave:',
    lastWaveDone: 'Last wave done, morning is almost here.', invisible: '(invisible)', resLbl: 'Damage',
    tVer: 'Live version', local: '(local)', lang: 'Language',
    bossBig: 'The Great Nightmare is here. Hold on until morning.', boss: 'A nightmare is coming.',
    newGhost: 'New: {name}. {info}', summon: 'The nightmare calls for backup.',
    waveDone: 'Wave {w} done · +{b} courage',
    whisperBig: 'You were never good enough. You never will be.', whisperBoss: 'What if it never stops?',
    tapAgain: 'Tap again to build.', cantBuild: 'You can’t build here.',
    tapNext: '{name}: tap the next tile.', tapFree: 'Tap a free tile.', noMut: 'Not enough courage.',
    wege: ({ n, sp }) => n === 1 ? 'One path leads to your bed.' : `${n} paths lead to your bed${sp > 1 ? `, from ${sp} closets` : ''}. You have to decide what to protect.`,
    lastNight: 'The last night. {wege} The Great Nightmare waits at the end.',
    nightBanner: ({ n, endless, wege }) => `Night ${n}${endless ? ' (endless)' : ''} · ${wege}`,
    tFirst: 'First', tLast: 'Last', tStrong: 'Strongest',
    close: 'Close', level: 'Level', path: 'Path', pathHint: 'From level III you pick a path. It stays until you sell.',
    fDtype: 'Damage type', fDmg: 'Damage', fRate: 'per second', fRange: 'Range', fSlow: 'Slows', fChain: 'Jumps',
    fTargets: 'Targets', fBurn: 'Burn/s', fMark: 'Extra damage', fPause: 'Freeze', aim: 'Target:',
    upgrade: 'Upgrade', maxLevel: 'Max level', sell: 'Sell',
    intro: 'It’s late and you can’t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.',
    introNote: 'Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won’t cover everything, and you have to choose.',
    hBuild: '<b>Build:</b> pick a tower below (or 1–6), then click a free tile. Hold Shift to build several.',
    hTower: '<b>Click a tower:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.',
    hDtypes: '<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.',
    hDtypesTouch: 'Tap the ghosts in the preview at the top.', hDtypesMouse: 'Hover the ghosts in the preview at the top left.',
    hMobile: '<b>Phone:</b> pick a tower below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.',
    hCamera: '<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.',
    hKeys: '<b>Space</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.',
    cont: ({ n, w }) => `Continue at night ${n}${w ? `, wave ${w}` : ''}`,
    newRun: 'Begin night 1', board: 'Leaderboard',
    best: 'Longest night survived: {n}', bestDone: ' · You have reached the morning before.',
    boardNote: 'Sorted by nights survived, then wave, then least calm lost. ☀ = reached the morning.',
    lbLabel: 'Add to the leaderboard:', lbPh: 'Your name', lbSend: 'Submit', lbNeedName: 'Enter a name.',
    lbSending: 'Submitting …', lbDone: 'Submitted.', lbLoading: 'Loading leaderboard …', lbEmpty: 'Nobody here yet.',
    cName: 'Name', cNights: 'Nights', cWave: 'Wave', cLeaked: 'Calm lost', morning: 'Reached the morning', back: 'Back',
    lbUnreachable: 'Leaderboard unreachable', lbWait: 'Please wait a moment.', lbFailed: 'Submitting didn’t work.',
    mTitle: 'Morning.',
    mText1: 'The sun comes through the window. The ghosts aren’t gone forever, they never are. But now you know how to keep the light on.',
    mText2: 'Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.',
    mNote: 'You can stop here. Or stay awake: from now on every night gets a little darker, without end.',
    endless: 'Keep playing endlessly', restart: 'Start over', menu: 'Menu',
    wTitle: 'The night is over.',
    wText: ({ k, l }) => `It’s getting light outside. You dissolved ${k} ghosts${l ? `, ${l} made it to the bed` : ', none made it to the bed'}.`,
    wCarry: 'You take <b>{b} courage</b> into the next night. It will be darker.',
    wLast: 'The next night is the last one.', nightBtn: 'Night {n}',
    lTitle: 'Panic attack.',
    lText: 'Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.',
    lNote: 'That’s okay. Breathe. Try again in the same room, or start over.',
    retry: 'Night {n} again',
  },
  es: {
    sNight: 'Noche', sWave: 'Oleada', sRuhe: 'Calma', sMut: 'Valor', sWege: 'Caminos', sRoom: 'Cuarto',
    tRuhe: 'Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de pánico.',
    tMut: 'Ganas valor por cada fantasma que disuelves y cada oleada que superas.',
    tWege: 'Cuántos caminos distintos llevan a la cama',
    tRoom: 'Código de este cuarto. No cambia hasta que superes la noche, aunque recargues.',
    autoLong: 'automático', autoShort: 'auto', tAuto: 'La siguiente oleada empieza sola tras 4 s',
    info: 'Descripciones', tInfo: 'Mostrar u ocultar las descripciones de las luces (I)',
    pause: 'Pausa', resume: 'Seguir', speed: 'Velocidad ×{s}', soundOn: 'Sonido sí', soundOff: 'Sonido no',
    startWave: 'Empezar oleada {n}', waveRunning: 'Oleada en curso …', nextWave: 'Siguiente oleada:',
    lastWaveDone: 'Última oleada superada, ya casi amanece.', invisible: '(invisible)', resLbl: 'Daño',
    tVer: 'Versión publicada', local: '(local)', lang: 'Idioma',
    bossBig: 'La Gran Pesadilla está aquí. Aguanta hasta el amanecer.', boss: 'Se acerca una pesadilla.',
    newGhost: 'Nuevo: {name}. {info}', summon: 'La pesadilla pide refuerzos.',
    waveDone: 'Oleada {w} superada · +{b} de valor',
    whisperBig: 'Nunca fuiste suficiente. Nunca lo serás.', whisperBoss: '¿Y si nunca termina?',
    tapAgain: 'Toca otra vez para construir.', cantBuild: 'Aquí no se puede construir.',
    tapNext: '{name}: toca la siguiente casilla.', tapFree: 'Toca una casilla libre.', noMut: 'No tienes suficiente valor.',
    wege: ({ n, sp }) => n === 1 ? 'Un camino lleva a tu cama.' : `${n} caminos llevan a tu cama${sp > 1 ? `, desde ${sp} armarios` : ''}. Tienes que decidir qué proteges.`,
    lastNight: 'La última noche. {wege} Al final espera la Gran Pesadilla.',
    nightBanner: ({ n, endless, wege }) => `Noche ${n}${endless ? ' (sin fin)' : ''} · ${wege}`,
    tFirst: 'Primero', tLast: 'Último', tStrong: 'Más fuerte',
    close: 'Cerrar', level: 'Nivel', path: 'Rama', pathHint: 'Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.',
    fDtype: 'Tipo de daño', fDmg: 'Daño', fRate: 'por segundo', fRange: 'Alcance', fSlow: 'Frena', fChain: 'Saltos',
    fTargets: 'Objetivos', fBurn: 'Quemadura/s', fMark: 'Daño extra', fPause: 'Detener', aim: 'Objetivo:',
    upgrade: 'Mejorar', maxLevel: 'Nivel máximo', sell: 'Vender',
    intro: 'Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.',
    introNote: 'Quince noches hasta el amanecer; después, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. Más adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendrás que elegir.',
    hBuild: '<b>Construir:</b> elige una torre abajo (o 1–6) y haz clic en una casilla libre. Con Mayús construyes varias.',
    hTower: '<b>Clic en una torre:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.',
    hDtypes: '<b>Tipos de daño:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.',
    hDtypesTouch: 'Toca los fantasmas en la vista previa de arriba.', hDtypesMouse: 'Pasa el ratón por los fantasmas en la vista previa arriba a la izquierda.',
    hMobile: '<b>Móvil:</b> elige una torre abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.',
    hCamera: '<b>Cámara:</b> arrastrar gira, la rueda hace zoom, el botón derecho desplaza.',
    hKeys: '<b>Espacio</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.',
    cont: ({ n, w }) => `Seguir en la noche ${n}${w ? `, oleada ${w}` : ''}`,
    newRun: 'Empezar la noche 1', board: 'Clasificación',
    best: 'Noche más larga superada: {n}', bestDone: ' · Ya llegaste al amanecer una vez.',
    boardNote: 'Ordenado por noches superadas, luego oleada, luego menos calma perdida. ☀ = llegó al amanecer.',
    lbLabel: 'Apuntarse en la clasificación:', lbPh: 'Tu nombre', lbSend: 'Apuntar', lbNeedName: 'Escribe un nombre.',
    lbSending: 'Apuntando …', lbDone: 'Listo.', lbLoading: 'Cargando clasificación …', lbEmpty: 'Todavía no hay nadie.',
    cName: 'Nombre', cNights: 'Noches', cWave: 'Oleada', cLeaked: 'Calma perdida', morning: 'Llegó al amanecer', back: 'Volver',
    lbUnreachable: 'No se puede acceder a la clasificación', lbWait: 'Espera un momento.', lbFailed: 'No se pudo apuntar.',
    mTitle: 'Amanece.',
    mText1: 'El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes cómo dejar la luz encendida.',
    mText2: 'Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun así te levantaste.',
    mNote: 'Puedes parar aquí. O seguir en vela: a partir de ahora cada noche es un poco más oscura, sin fin.',
    endless: 'Seguir sin fin', restart: 'Empezar de nuevo', menu: 'Menú',
    wTitle: 'La noche ha terminado.',
    wText: ({ k, l }) => `Fuera empieza a clarear. Has disuelto ${k} fantasmas${l ? `, ${l} llegaron a la cama` : ', ninguno llegó a la cama'}.`,
    wCarry: 'Te llevas <b>{b} de valor</b> a la siguiente noche. Será más oscura.',
    wLast: 'La próxima noche es la última.', nightBtn: 'Noche {n}',
    lTitle: 'Ataque de pánico.',
    lText: 'Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.',
    lNote: 'No pasa nada. Respira. Inténtalo otra vez en el mismo cuarto o empieza de nuevo.',
    retry: 'Repetir noche {n}',
  },
  fr: {
    sNight: 'Nuit', sWave: 'Vague', sRuhe: 'Calme', sMut: 'Courage', sWege: 'Chemins', sRoom: 'Chambre',
    tRuhe: 'Quand un fantôme atteint ton lit, tu perds du calme. À 0 : crise de panique.',
    tMut: 'Tu gagnes du courage pour chaque fantôme dissipé et chaque vague tenue.',
    tWege: 'Combien de chemins différents mènent au lit',
    tRoom: 'Code de cette chambre. Il reste le même jusqu’à la fin de la nuit, même après rechargement.',
    autoLong: 'automatique', autoShort: 'auto', tAuto: 'La vague suivante démarre seule après 4 s',
    info: 'Descriptions', tInfo: 'Afficher ou masquer les descriptions sous les lumières (I)',
    pause: 'Pause', resume: 'Reprendre', speed: 'Vitesse ×{s}', soundOn: 'Son activé', soundOff: 'Son coupé',
    startWave: 'Lancer la vague {n}', waveRunning: 'Vague en cours …', nextWave: 'Vague suivante :',
    lastWaveDone: 'Dernière vague tenue, le matin arrive.', invisible: '(invisible)', resLbl: 'Dégâts',
    tVer: 'Version en ligne', local: '(local)', lang: 'Langue',
    bossBig: 'Le Grand Cauchemar est là. Tiens bon jusqu’au matin.', boss: 'Un cauchemar arrive.',
    newGhost: 'Nouveau : {name}. {info}', summon: 'Le cauchemar appelle des renforts.',
    waveDone: 'Vague {w} tenue · +{b} courage',
    whisperBig: 'Tu n’as jamais été à la hauteur. Tu ne le seras jamais.', whisperBoss: 'Et si ça ne s’arrêtait jamais ?',
    tapAgain: 'Touche encore pour construire.', cantBuild: 'Impossible de construire ici.',
    tapNext: '{name} : touche la case suivante.', tapFree: 'Touche une case libre.', noMut: 'Pas assez de courage.',
    wege: ({ n, sp }) => n === 1 ? 'Un chemin mène à ton lit.' : `${n} chemins mènent à ton lit${sp > 1 ? `, depuis ${sp} placards` : ''}. Tu dois choisir ce que tu protèges.`,
    lastNight: 'La dernière nuit. {wege} Le Grand Cauchemar attend à la fin.',
    nightBanner: ({ n, endless, wege }) => `Nuit ${n}${endless ? ' (sans fin)' : ''} · ${wege}`,
    tFirst: 'Premier', tLast: 'Dernier', tStrong: 'Plus fort',
    close: 'Fermer', level: 'Niveau', path: 'Voie', pathHint: 'Au niveau III tu choisis une voie. Elle reste jusqu’à la vente.',
    fDtype: 'Type de dégâts', fDmg: 'Dégâts', fRate: 'par seconde', fRange: 'Portée', fSlow: 'Ralentit', fChain: 'Rebonds',
    fTargets: 'Cibles', fBurn: 'Brûlure/s', fMark: 'Dégâts en plus', fPause: 'Immobilise', aim: 'Cible :',
    upgrade: 'Améliorer', maxLevel: 'Niveau max', sell: 'Vendre',
    intro: 'Il est tard et tu n’arrives pas à dormir. Du placard sortent des fantômes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumières, respire calmement et retiens-les jusqu’au matin.',
    introNote: 'Quinze nuits jusqu’au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre aléatoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.',
    hBuild: '<b>Construire :</b> choisis une tour en bas (ou 1–6), puis clique sur une case libre. Avec Maj, construis-en plusieurs.',
    hTower: '<b>Clic sur une tour :</b> améliorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.',
    hDtypes: '<b>Types de dégâts :</b> lumière, étincelles, chaleur. Certains fantômes résistent mieux à un type.',
    hDtypesTouch: 'Touche les fantômes dans l’aperçu en haut.', hDtypesMouse: 'Survole les fantômes dans l’aperçu en haut à gauche.',
    hMobile: '<b>Mobile :</b> choisis une tour en bas, touche une case (montre la portée), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et déplacent.',
    hCamera: '<b>Caméra :</b> glisser fait pivoter, la molette zoome, le bouton droit déplace.',
    hKeys: '<b>Espace</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.',
    cont: ({ n, w }) => `Reprendre à la nuit ${n}${w ? `, vague ${w}` : ''}`,
    newRun: 'Commencer la nuit 1', board: 'Classement',
    best: 'Plus longue nuit tenue : {n}', bestDone: ' · Tu as déjà atteint le matin une fois.',
    boardNote: 'Trié par nuits tenues, puis vague, puis le moins de calme perdu. ☀ = a atteint le matin.',
    lbLabel: 'S’inscrire au classement :', lbPh: 'Ton nom', lbSend: 'Inscrire', lbNeedName: 'Entre un nom.',
    lbSending: 'Inscription …', lbDone: 'C’est fait.', lbLoading: 'Chargement du classement …', lbEmpty: 'Personne pour l’instant.',
    cName: 'Nom', cNights: 'Nuits', cWave: 'Vague', cLeaked: 'Calme perdu', morning: 'A atteint le matin', back: 'Retour',
    lbUnreachable: 'Classement inaccessible', lbWait: 'Attends un instant.', lbFailed: 'L’inscription n’a pas marché.',
    mTitle: 'Le matin.',
    mText1: 'Le soleil entre par la fenêtre. Les fantômes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumière allumée.',
    mText2: 'Quinze nuits. {k} fantômes dissipés, {l} sont arrivés jusqu’au lit, et pourtant, te voilà debout.',
    mNote: 'Tu peux t’arrêter ici. Ou continuer à veiller : désormais chaque nuit devient un peu plus sombre, sans fin.',
    endless: 'Continuer sans fin', restart: 'Recommencer', menu: 'Menu',
    wTitle: 'La nuit est finie.',
    wText: ({ k, l }) => `Dehors, le jour se lève. Tu as dissipé ${k} fantômes${l ? `, ${l} sont arrivés jusqu’au lit` : ', aucun n’est arrivé jusqu’au lit'}.`,
    wCarry: 'Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.',
    wLast: 'La prochaine nuit est la dernière.', nightBtn: 'Nuit {n}',
    lTitle: 'Crise de panique.',
    lText: 'Trop de pensées à la fois. Tu as tenu la nuit {n} jusqu’à la vague {w} et dissipé {k} fantômes.',
    lNote: 'Ce n’est pas grave. Respire. Réessaie dans la même chambre, ou recommence.',
    retry: 'Rejouer la nuit {n}',
  },
};

// ---------------------------------------------------------------- Inhalte aus core.js
// Türme: [Name, Beschreibung, [Pfad A Name, Text], [Pfad B Name, Text]]; Geister: [Name, Info]
const C = {
  en: {
    dtypes: { licht: 'Light', funken: 'Sparks', waerme: 'Warmth' },
    towers: {
      nachtlicht: ['Night Light', 'Small warm light. Fires quickly at one ghost.',
        ['Twin Light', 'Hits 2 ghosts at once, 3 at level IV.'], ['Smoulder', 'Hits keep burning: 3 s of extra light damage.']],
      lampe: ['Flashlight', 'Strong beam, long range, slow. Aims at the strongest ghost.',
        ['Focus', 'Double damage, triple against nightmares.'], ['X-Ray', 'The beam goes through and hits everything in its line.']],
      kette: ['Fairy Lights', 'Sparks jump from ghost to ghost. Break shields twice as fast.',
        ['Long Chain', 'Jumps to 2 more ghosts, 4 more at level IV.'], ['Short Circuit', 'Four times the damage to shields, stuns briefly.']],
      atem: ['Calm Breath', 'Deals no damage, but slows nearby ghosts by 20 %.',
        ['Deep Breath', 'Much larger range.'], ['Mindful Pause', 'Every 4 s, briefly stops the strongest ghost in range.']],
      waerme: ['Hot Water Bottle', 'Short range, warms every ghost around it. Good against groups.',
        ['Heated Blanket', 'Larger area.'], ['Red Hot', '50 % more damage.']],
      tagebuch: ['Diary', 'Reveals invisible ghosts. Ghosts in range take 25 % more damage.',
        ['Perspective', 'Larger range.'], ['Clarity', 'Ghosts take even more damage (+20 %).']],
    },
    ghosts: {
      gruebel: ['Brooding Ghost', 'A perfectly ordinary ghost.'],
      fluester: ['Whisper', 'Small and fast. Warmth barely catches it.'],
      zweifel: ['Doubt', 'Splits into two whispers when dissolved.'],
      schatten: ['Shadow', 'Tough. Halves light, weak to warmth. Costs 2 calm.'],
      wolke: ['Worry Cloud', 'Big and slow. Bursts into 5 whispers when dissolved.'],
      abwehr: ['Armour', 'Carries a shield. Sparks break it faster.'],
      schleife: ['Rumination Loop', 'Heals ghosts nearby. Weak to sparks.'],
      verdraengt: ['Repression', 'Invisible. Can only be attacked within a diary’s range.'],
      grossalb: ['The Great Nightmare', 'Final boss of the last night. Calls for backup three times. Costs 10 calm.'],
      albtraum: ['Nightmare', 'Boss. Can’t be slowed and summons ghosts. Costs 5 calm.'],
    },
    whispers: [
      'Did I turn off the stove?', 'What if everyone is talking about me?', 'Tomorrow will be awful.',
      'That was so embarrassing back then.', 'You won’t manage anyway.', 'Why did you say that?',
      'What was that noise?', '4 more hours of sleep. 3 more …', 'That email sounded kind of angry.',
      'What if it really is something bad?', 'Everyone else has it together.', 'Did you lock the door?',
    ],
  },
  es: {
    dtypes: { licht: 'Luz', funken: 'Chispas', waerme: 'Calor' },
    towers: {
      nachtlicht: ['Lamparita', 'Pequeña luz cálida. Dispara rápido a un fantasma.',
        ['Luz gemela', 'Dispara a 2 fantasmas a la vez, a 3 en el nivel IV.'], ['Rescoldo', 'Los impactos siguen quemando: 3 s de daño de luz extra.']],
      lampe: ['Linterna', 'Haz potente, gran alcance, lenta. Apunta al fantasma más fuerte.',
        ['Foco', 'Daño doble, triple contra pesadillas.'], ['Radiografía', 'El haz atraviesa y golpea todo lo que hay en su línea.']],
      kette: ['Guirnalda', 'Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de rápido.',
        ['Cadena larga', 'Salta a 2 fantasmas más, a 4 más en el nivel IV.'], ['Cortocircuito', 'Cuádruple daño a escudos, aturde un momento.']],
      atem: ['Respiración tranquila', 'No hace daño, pero frena un 20 % a los fantasmas cercanos.',
        ['Respiración profunda', 'Alcance mucho mayor.'], ['Pausa consciente', 'Cada 4 s detiene un momento al fantasma más fuerte en alcance.']],
      waerme: ['Bolsa de agua caliente', 'Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.',
        ['Manta eléctrica', 'Área más grande.'], ['Al rojo vivo', 'Un 50 % más de daño.']],
      tagebuch: ['Diario', 'Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % más de daño.',
        ['Perspectiva', 'Mayor alcance.'], ['Claridad', 'Los fantasmas reciben aún más daño (+20 %).']],
    },
    ghosts: {
      gruebel: ['Fantasma rumiante', 'Un fantasma de lo más normal.'],
      fluester: ['Susurro', 'Pequeño y rápido. El calor apenas le afecta.'],
      zweifel: ['Duda', 'Al disolverse se divide en dos susurros.'],
      schatten: ['Sombra', 'Resistente. Reduce la luz a la mitad, débil al calor. Cuesta 2 de calma.'],
      wolke: ['Nube de preocupación', 'Grande y lenta. Al disolverse estalla en 5 susurros.'],
      abwehr: ['Coraza', 'Lleva un escudo. Las chispas lo rompen más rápido.'],
      schleife: ['Bucle de rumiación', 'Cura a los fantasmas cercanos. Débil a las chispas.'],
      verdraengt: ['Represión', 'Invisible. Solo se le puede atacar dentro del alcance de un diario.'],
      grossalb: ['La Gran Pesadilla', 'Jefe final de la última noche. Pide refuerzos tres veces. Cuesta 10 de calma.'],
      albtraum: ['Pesadilla', 'Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma.'],
    },
    whispers: [
      '¿Apagué el fuego?', '¿Y si todos hablan de mí?', 'Mañana será horrible.',
      'Aquello fue tan vergonzoso.', 'Total, no lo vas a conseguir.', '¿Por qué dijiste eso?',
      '¿Qué fue ese ruido?', 'Quedan 4 horas de sueño. Quedan 3 …', 'Ese correo sonaba algo enfadado.',
      '¿Y si de verdad es algo grave?', 'Todos los demás lo tienen controlado.', '¿Cerraste con llave?',
    ],
  },
  fr: {
    dtypes: { licht: 'Lumière', funken: 'Étincelles', waerme: 'Chaleur' },
    towers: {
      nachtlicht: ['Veilleuse', 'Petite lumière chaude. Tire vite sur un fantôme.',
        ['Lumière jumelle', 'Tire sur 2 fantômes à la fois, 3 au niveau IV.'], ['Braise', 'Les coups continuent de brûler : 3 s de dégâts de lumière en plus.']],
      lampe: ['Lampe torche', 'Faisceau puissant, grande portée, lente. Vise le fantôme le plus fort.',
        ['Focus', 'Dégâts doublés, triplés contre les cauchemars.'], ['Radiographie', 'Le faisceau traverse et touche tout sur sa ligne.']],
      kette: ['Guirlande', 'Les étincelles sautent de fantôme en fantôme. Brisent les boucliers deux fois plus vite.',
        ['Longue chaîne', 'Saute vers 2 fantômes de plus, 4 de plus au niveau IV.'], ['Court-circuit', 'Dégâts quadruplés aux boucliers, étourdit brièvement.']],
      atem: ['Souffle calme', 'Ne fait pas de dégâts, mais ralentit de 20 % les fantômes proches.',
        ['Respiration profonde', 'Portée bien plus grande.'], ['Pause consciente', 'Toutes les 4 s, arrête brièvement le fantôme le plus fort à portée.']],
      waerme: ['Bouillotte', 'Courte portée, réchauffe tous les fantômes autour. Bonne contre les groupes.',
        ['Couverture chauffante', 'Zone plus grande.'], ['Brûlant', '50 % de dégâts en plus.']],
      tagebuch: ['Journal intime', 'Révèle les fantômes invisibles. Les fantômes à portée subissent 25 % de dégâts en plus.',
        ['Recul', 'Portée plus grande.'], ['Clarté', 'Les fantômes subissent encore plus de dégâts (+20 %).']],
    },
    ghosts: {
      gruebel: ['Fantôme ruminant', 'Un fantôme tout à fait ordinaire.'],
      fluester: ['Murmure', 'Petit et rapide. La chaleur l’atteint mal.'],
      zweifel: ['Doute', 'Se divise en deux murmures quand il est dissipé.'],
      schatten: ['Ombre', 'Coriace. Divise la lumière par deux, sensible à la chaleur. Coûte 2 de calme.'],
      wolke: ['Nuage de soucis', 'Grand et lent. Éclate en 5 murmures quand il est dissipé.'],
      abwehr: ['Carapace', 'Porte un bouclier. Les étincelles le brisent plus vite.'],
      schleife: ['Boucle de rumination', 'Soigne les fantômes proches. Sensible aux étincelles.'],
      verdraengt: ['Refoulement', 'Invisible. Ne peut être attaqué qu’à portée d’un journal intime.'],
      grossalb: ['Le Grand Cauchemar', 'Boss final de la dernière nuit. Appelle des renforts trois fois. Coûte 10 de calme.'],
      albtraum: ['Cauchemar', 'Boss. Impossible à ralentir, invoque des fantômes. Coûte 5 de calme.'],
    },
    whispers: [
      'J’ai bien éteint la plaque ?', 'Et si tout le monde parlait de moi ?', 'Demain sera horrible.',
      'C’était tellement gênant, cette fois-là.', 'De toute façon tu n’y arriveras pas.', 'Pourquoi tu as dit ça ?',
      'C’était quoi, ce bruit ?', 'Encore 4 heures de sommeil. Encore 3 …', 'Ce mail avait l’air un peu fâché.',
      'Et si c’était vraiment grave ?', 'Tous les autres s’en sortent.', 'Tu as fermé à clé ?',
    ],
  },
};
// Deutsch steht schon in core.js: beim Laden einmal merken, damit man zurückschalten kann.
C.de = {
  dtypes: Object.fromEntries(Object.entries(DTYPES).map(([k, d]) => [k, d.name])),
  towers: Object.fromEntries(Object.entries(TOWERS).map(([k, d]) => [k, [d.name, d.desc, [d.paths.a.name, d.paths.a.desc], [d.paths.b.name, d.paths.b.desc]]])),
  ghosts: Object.fromEntries(Object.entries(GHOSTS).map(([k, d]) => [k, [d.name, d.info]])),
  whispers: WHISPERS.slice(),
};

let cur = 'de';
export const lang = () => cur;
export const locale = () => LOCALES[cur];
export function setLang(l) {
  cur = LANGS[l] ? l : 'de';
  const c = C[cur], base = C.de;
  for (const k in DTYPES) DTYPES[k].name = c.dtypes[k] || base.dtypes[k];
  for (const k in TOWERS) {
    const [name, desc, a, b] = c.towers[k] || base.towers[k], d = TOWERS[k];
    d.name = name; d.desc = desc;
    d.paths.a.name = a[0]; d.paths.a.desc = a[1]; d.paths.b.name = b[0]; d.paths.b.desc = b[1];
  }
  for (const k in GHOSTS) { const [name, info] = c.ghosts[k] || base.ghosts[k]; GHOSTS[k].name = name; GHOSTS[k].info = info; }
  WHISPERS.splice(0, WHISPERS.length, ...c.whispers);
  if (typeof document !== 'undefined') document.documentElement.lang = cur;
}

// t('waveDone', { w: 2, b: 18 }) → Text in der aktuellen Sprache, {x} wird ersetzt
export function t(key, v = {}) {
  const s = S[cur][key] ?? S.de[key] ?? key;
  if (typeof s === 'function') return s(v);
  return s.replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
}

// Feste Texte in index.html: data-i18n="key" setzt den Text, data-i18n-title="key" den Tooltip
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  root.querySelectorAll('[data-i18n-title]').forEach((el) => (el.title = t(el.dataset.i18nTitle)));
}

// Für Tests: alle Sprachen haben dieselben Schlüssel und Inhalte
export const _check = () => {
  const miss = [];
  for (const l of Object.keys(LANGS)) {
    for (const k of Object.keys(S.de)) if (!(k in S[l])) miss.push(l + ':' + k);
    for (const k in TOWERS) if (!C[l].towers[k]) miss.push(l + ':tower:' + k);
    for (const k in GHOSTS) if (!C[l].ghosts[k]) miss.push(l + ':ghost:' + k);
    if (C[l].whispers.length !== C.de.whispers.length) miss.push(l + ':whispers');
  }
  return miss;
};
