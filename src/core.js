// Nachtlicht – Spiellogik ohne DOM und ohne three.js (läuft auch in Node, siehe tools/sim.js).
// Karte, Wege, Wellen, Türme, Geister. main.js zeichnet nur, was hier passiert.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- Karte
// Wege laufen über ein grobes Knotengitter: Knoten (cx,cy) liegt auf Kachel (2cx+1, 2cy+1),
// die Kachel dazwischen wird beim Verbinden zum Weg. So bleiben getrennte Wege immer
// mindestens eine Kachel auseinander, und zwischen ihnen kann man bauen.
export const GROUND = 0, PATH = 1, SPAWN = 2, GOAL = 3, CLUTTER = 4;
// Arten von Kram, der Felder blockiert (nur Optik, alle gleich unbebaubar)
export const CLUTTER_KINDS = ['socken', 'waesche', 'decke', 'korb', 'buecher', 'schuhe'];

function dijkstra(NX, NY, starts, isTarget, blocked, weight) {
  const N = NX * NY, dist = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1);
  const open = [];
  for (const s of starts) { dist[s] = 0; open.push(s); }
  const done = new Uint8Array(N);
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (dist[open[i]] < dist[open[bi]]) bi = i;
    const u = open.splice(bi, 1)[0];
    if (done[u]) continue;
    done[u] = 1;
    if (isTarget(u)) {
      const out = [];
      for (let v = u; v !== -1; v = prev[v]) out.push(v);
      return out.reverse();
    }
    const ux = u % NX, uy = (u / NX) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const vx = ux + dx, vy = uy + dy;
      if (vx < 0 || vy < 0 || vx >= NX || vy >= NY) continue;
      const v = vy * NX + vx;
      if (done[v] || (blocked(v) && !isTarget(v))) continue;
      const d = dist[u] + weight(u, v);
      if (d < dist[v]) { dist[v] = d; prev[v] = u; open.push(v); }
    }
  }
  return null;
}

// Wie viele getrennte Wege eine Nacht hat. Am Anfang einer, später immer öfter zwei oder drei,
// aber nie garantiert: manche Nächte bleiben bewusst einfach.
export function routePlan(night, r) {
  let alts = 0, spawns = 1;
  if (night >= 3 && r() < Math.min(0.5, 0.1 + 0.05 * night)) alts = 1;
  if (night >= 8 && r() < Math.min(0.4, 0.03 * night)) alts++;
  if (night >= 5 && r() < Math.min(0.4, 0.03 * night)) spawns = 2;
  if (night >= 14 && r() < 0.25) spawns = 3;
  return { alts, spawns };
}

export function makeLevel(night, seed) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const lv = tryLevel(night, seed + attempt * 7919);
    if (lv) return lv;
  }
  throw new Error('Keine Karte gefunden');
}

function tryLevel(night, seed) {
  const r = rng(seed);
  const NX = 7 + Math.min(4, Math.floor(night / 3));
  const NY = 5 + Math.min(2, Math.floor(night / 4));
  const W = 2 * NX + 1, H = 2 * NY + 1;
  const plan = routePlan(night, r);
  const id = (x, y) => y * NX + x;
  const used = new Set();
  const wcache = new Map();
  const weight = (u, v) => {
    const k = u < v ? u * 9999 + v : v * 9999 + u;
    if (!wcache.has(k)) wcache.set(k, 1 + r() * 5);
    return wcache.get(k);
  };

  // Hauptweg: links rein, rechts zum Bett
  const sy = Math.floor(r() * NY), gy = Math.floor(r() * NY);
  // Über ein bis zwei Zwischenpunkte, damit der Weg durchs ganze Zimmer schlängelt
  const stops = [id(0, sy)];
  const nw = 2 + Math.floor(r() * 2) + (NX >= 9 ? 1 : 0);
  for (let k = 0; k < nw; k++) {
    const fx = (k + 1) / (nw + 1);
    const wx = Math.max(1, Math.min(NX - 2, Math.round(fx * (NX - 1) + (r() - 0.5) * 2)));
    const wy = (k % 2 === 0) === (sy < NY / 2) ? NY - 1 - Math.floor(r() * 2) : Math.floor(r() * 2);
    stops.push(id(wx, wy));
  }
  stops.push(id(NX - 1, gy));
  let main = [stops[0]];
  for (let k = 1; k < stops.length; k++) {
    const seen = new Set(main);
    const end = stops[k];
    if (seen.has(end)) return null;
    const seg = dijkstra(NX, NY, [main[main.length - 1]], (u) => u === end, (u) => seen.has(u), weight);
    if (!seg) return null;
    main = main.concat(seg.slice(1));
  }
  // Zielknoten darf nur am Ende vorkommen
  if (main.indexOf(id(NX - 1, gy)) !== main.length - 1) return null;
  if (main.length < NX + 3) return null;
  main.forEach((n) => used.add(n));
  const spawnTiles = [[0, 2 * sy + 1]];
  const goalTile = [W - 1, 2 * gy + 1];
  const routes = [{ spawn: 0, nodes: main }];

  // Abzweigungen: Weg verlässt den Hauptweg und kommt später wieder dazu
  let altsMade = 0;
  for (let k = 0; k < 30 && altsMade < plan.alts; k++) {
    const i = Math.floor(r() * (main.length - 4));
    const j = i + 3 + Math.floor(r() * Math.min(8, main.length - i - 3));
    if (j >= main.length) continue;
    const a = main[i], b = main[j];
    const alt = dijkstra(NX, NY, [a], (u) => u === b, (u) => used.has(u) && u !== a, weight);
    if (!alt || alt.length < 4 || alt.length > (j - i + 1) * 2.2 + 2) continue;
    alt.slice(1, -1).forEach((n) => used.add(n));
    for (const ro of routes.slice()) {
      const ia = ro.nodes.indexOf(a), ib = ro.nodes.indexOf(b);
      if (ia >= 0 && ib > ia) routes.push({ spawn: ro.spawn, nodes: [...ro.nodes.slice(0, ia), ...alt, ...ro.nodes.slice(ib + 1)] });
    }
    altsMade++;
  }

  // Weitere Eingänge oben oder unten, die irgendwo in die bestehenden Wege münden
  let spawnsMade = 1;
  for (let k = 0; k < 30 && spawnsMade < plan.spawns; k++) {
    const top = r() < 0.5;
    const cx = 1 + Math.floor(r() * (NX - 3));
    const cy = top ? 0 : NY - 1;
    const s = id(cx, cy);
    if (used.has(s)) continue;
    const tile = [2 * cx + 1, top ? 0 : H - 1];
    if (spawnTiles.some((t) => t[0] === tile[0] && t[1] === tile[1])) continue;
    const mainSet = new Set(main);
    // Mündung nur in die erste Hälfte bis drei Viertel des Hauptwegs, damit der Weg zählt
    const join = new Set(main.slice(1, Math.floor(main.length * 0.75)));
    const p = dijkstra(NX, NY, [s], (u) => join.has(u), (u) => used.has(u), weight);
    if (!p || p.length < 3) continue;
    p.slice(0, -1).forEach((n) => used.add(n));
    const j = p[p.length - 1];
    const si = spawnTiles.length;
    spawnTiles.push(tile);
    for (const ro of routes.slice()) {
      if (ro.spawn !== 0) continue;
      const ij = ro.nodes.indexOf(j);
      if (ij >= 0) routes.push({ spawn: si, nodes: [...p.slice(0, -1), ...ro.nodes.slice(ij)] });
    }
    spawnsMade++;
    void mainSet;
  }

  // Kacheln
  const grid = new Uint8Array(W * H);
  const T = (x, y) => y * W + x;
  const tilesOf = (ro) => {
    const out = [spawnTiles[ro.spawn]];
    const n0 = ro.nodes[0];
    let px = 2 * (n0 % NX) + 1, py = 2 * Math.floor(n0 / NX) + 1;
    out.push([px, py]);
    for (let q = 1; q < ro.nodes.length; q++) {
      const n = ro.nodes[q], x = 2 * (n % NX) + 1, y = 2 * Math.floor(n / NX) + 1;
      out.push([(px + x) / 2, (py + y) / 2], [x, y]);
      px = x; py = y;
    }
    out.push(goalTile);
    return out;
  };
  const routeTiles = routes.map(tilesOf);
  for (const rt of routeTiles) for (const [x, y] of rt) grid[T(x, y)] = PATH;
  spawnTiles.forEach(([x, y]) => (grid[T(x, y)] = SPAWN));
  grid[T(goalTile[0], goalTile[1])] = GOAL;

  // Kram auf dem Boden: zufällige Felder, auf denen man nicht bauen kann (ca. 10–15 %)
  const clutter = [];
  const share = 0.1 + r() * 0.05;
  for (let i = 0; i < W * H; i++) {
    if (grid[i] !== GROUND || r() >= share) continue;
    grid[i] = CLUTTER;
    clutter.push({ x: i % W, y: Math.floor(i / W), kind: CLUTTER_KINDS[Math.floor(r() * CLUTTER_KINDS.length)], rot: r() * Math.PI * 2, v: r() });
  }

  // Zahl der wirklich verschiedenen Wege bis zum Bett
  const distinct = new Set(routeTiles.map((t) => t.map((p) => p.join(',')).join(';'))).size;
  return {
    night, seed, W, H, grid, clutter, spawns: spawnTiles, goal: goalTile,
    routes: routes.map((ro, i) => ({ spawn: ro.spawn, tiles: routeTiles[i], len: routeTiles[i].length })),
    branches: distinct,
  };
}

// ---------------------------------------------------------------- Inhalte
// Drei Schadensarten. Geister können gegen eine Art resistent (<1) oder anfällig (>1) sein.
export const DTYPES = {
  licht: { name: 'Licht', color: '#ffd27a' },
  funken: { name: 'Funken', color: '#ff9ad5' },
  waerme: { name: 'Wärme', color: '#ff8a4c' },
};

// Stufe I und II sind für alle gleich, beim Schritt auf Stufe III wählt man Pfad A oder B.
export const TOWERS = {
  nachtlicht: {
    name: 'Nachtlicht', cost: 50, dtype: 'licht', dmg: 10, rate: 1.3, range: 2.6, kind: 'bolt', color: 0xffd27a,
    desc: 'Kleines warmes Licht. Schießt schnell auf einen Geist.',
    paths: {
      a: { name: 'Geschwisterlicht', desc: 'Schießt auf 2 Geister gleichzeitig, auf Stufe IV auf 3. Dafür 30 % weniger Schaden pro Treffer.', price: 1.1 },
      b: { name: 'Nachglühen', desc: 'Treffer brennen 3 s lang stark nach. Dafür schießt es 25 % langsamer.', price: 0.9 },
    },
  },
  lampe: {
    name: 'Taschenlampe', cost: 120, dtype: 'licht', dmg: 46, rate: 0.42, range: 4.6, kind: 'beam', color: 0xfff6d0,
    desc: 'Starker Strahl, große Reichweite, langsam. Zielt auf den stärksten Geist.',
    paths: {
      a: { name: 'Unterm Bett nachsehen', desc: 'Schaden ×2,5, gegen Albträume noch einmal ×1,5. Dafür 30 % langsamer und 15 % weniger Reichweite.', price: 1.2 },
      b: { name: 'Röntgenblick', desc: 'Der Strahl geht durch und trifft alles auf seiner Linie, 20 % mehr Reichweite. Dafür 30 % weniger Schaden.', price: 1 },
    },
  },
  kette: {
    name: 'Lichterkette', cost: 90, dtype: 'funken', dmg: 12, rate: 0.9, range: 2.8, kind: 'chain', chain: 3, color: 0xff9ad5,
    desc: 'Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.',
    paths: {
      a: { name: 'Ganzer Weihnachtsbaum', desc: 'Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr, und macht 30 % mehr Schaden. Dafür 15 % weniger Reichweite.', price: 1 },
      b: { name: 'Sicherung raus', desc: 'Vierfacher Schaden an Schilden, betäubt kurz. Dafür springt sie einmal weniger.', price: 0.9 },
    },
  },
  atem: {
    name: 'Ruhiger Atem', cost: 65, dtype: null, dmg: 0, rate: 0.25, range: 2.1, kind: 'aura', slow: 0.2, color: 0x7fd8c8,
    desc: 'Macht keinen Schaden, bremst aber Geister in der Nähe um 20 %.',
    paths: {
      a: { name: 'Bauchatmung', desc: '40 % mehr Reichweite. Dafür bremst er 5 Prozentpunkte weniger.', price: 1 },
      b: { name: 'Luft anhalten', desc: 'Hält alle 4 s den stärksten Geist in Reichweite kurz ganz an. Dafür 20 % weniger Reichweite.', price: 1.1 },
    },
  },
  waerme: {
    name: 'Wärmflasche', cost: 85, dtype: 'waerme', dmg: 11, rate: 0.8, range: 1.6, kind: 'splash', color: 0xff8a4c,
    desc: 'Kurze Reichweite, wärmt alle Geister rundherum. Gut gegen Gruppen.',
    paths: {
      a: { name: 'Kuschelhöhle', desc: '35 % größerer Bereich. Dafür 15 % weniger Schaden.', price: 1 },
      b: { name: 'Frisch aufgebrüht', desc: '60 % mehr Schaden. Dafür 15 % kleinerer Bereich.', price: 1.1 },
    },
  },
  tagebuch: {
    name: 'Tagebuch', cost: 75, dtype: null, dmg: 0, rate: 0, range: 2.4, kind: 'support', mark: 0.25, color: 0xc9a8ff,
    desc: 'Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.',
    paths: {
      a: { name: 'Gedankenkarte', desc: '50 % mehr Reichweite. Dafür wächst der Zusatzschaden nicht mehr mit.', price: 0.9 },
      b: { name: 'Schwarz auf Weiß', desc: 'Geister nehmen noch mehr Schaden (+20 Punkte). Dafür 20 % weniger Reichweite.', price: 1.1 },
    },
  },
  leuchtturm: {
    name: 'Leuchtturm', cost: 140, dtype: 'licht', dmg: 90, rate: 0.28, range: 99, minRange: 2, kind: 'snipe', color: 0xbfe8ff,
    desc: 'Sieht das ganze Zimmer außer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.',
    paths: {
      a: { name: 'Nebelhorn', desc: 'Der Treffer betäubt kurz und trifft Geister daneben mit 40 % Schaden. Dafür 25 % weniger Schaden.', price: 1 },
      b: { name: 'Fresnel-Linse', desc: 'Geister unter 35 % Leben lösen sich nach dem Treffer sofort auf (außer Bosse). Dafür 20 % langsamer.', price: 1.1 },
    },
  },
  // ---- v0.20: acht neue Türme
  spieluhr: {
    name: 'Spieluhr', cost: 80, dtype: null, dmg: 0, rate: 0.2, range: 2.2, kind: 'sleep', color: 0xb8c8ff,
    desc: 'Spielt alle 5 s eine Melodie: Geister in Reichweite schlafen kurz ein und bleiben stehen. Bosse schlafen nicht.',
    paths: {
      a: { name: 'Schlaflied', desc: 'Geister schlafen 60 % länger, 15 % mehr Reichweite. Dafür spielt sie 25 % seltener.', price: 1 },
      b: { name: 'Karussell', desc: 'Spielt doppelt so oft. Dafür 30 % kürzerer Schlaf und 10 % weniger Reichweite.', price: 1 },
    },
  },
  kerze: {
    name: 'Kerze', cost: 60, dtype: 'waerme', dmg: 5, rate: 0.8, range: 2.3, kind: 'ignite', color: 0xffb35a,
    desc: 'Billig. Zündet Geister an: jeder Treffer legt eine Glut dazu, die 4 s lang brennt. Gluten stapeln sich.',
    paths: {
      a: { name: 'Duftkerze', desc: 'Jeder Treffer legt auch bei 2 Geistern daneben eine Glut, auf Stufe IV bei 3. Dafür brennt jede Glut 20 % schwächer.', price: 1 },
      b: { name: 'Kerzenreihe', desc: '4 Gluten mehr pro Geist, jede brennt 30 % stärker. Dafür 20 % weniger Reichweite.', price: 0.9 },
    },
  },
  lavalampe: {
    name: 'Lavalampe', cost: 100, dtype: 'waerme', dmg: 40, rate: 0.3, range: 2.5, kind: 'mine', color: 0xff5a7a,
    desc: 'Schießt nicht. Legt Wachsblasen auf den Weg, die platzen, wenn ein Geist drüberläuft. Fliegende Geister lösen sie nicht aus.',
    paths: {
      a: { name: 'Klebewachs', desc: 'Blasen kleben: 3 s lang 50 % langsamer und 20 % mehr Schaden nehmen. Dafür 25 % weniger Schaden.', price: 0.9 },
      b: { name: 'Großer Blubb', desc: '80 % mehr Schaden und größere Explosion. Dafür 2 Blasen weniger und legt 25 % langsamer.', price: 1.1 },
    },
  },
  projektor: {
    name: 'Sternenprojektor', cost: 110, dtype: 'licht', dmg: 5, rate: 1, range: 2, kind: 'zone', slow: 0.12, mark: 0.1, color: 0x9fb8ff,
    desc: 'Wirft Sterne auf den Boden: Geister darin werden langsamer, nehmen mehr Schaden und leichte Licht-Schäden. Fliegende Geister stürzen kurz ab.',
    paths: {
      a: { name: 'Milchstraße', desc: '40 % größerer Sternenhimmel. Dafür bremst und markiert er 30 % schwächer.', price: 1 },
      b: { name: 'Sternschnuppe', desc: 'Alle 3 s trifft eine Sternschnuppe den stärksten Geist im Himmel hart. Dafür 20 % kleinerer Himmel.', price: 1.2 },
    },
  },
  kuscheltier: {
    name: 'Kuscheltier', cost: 80, dtype: null, dmg: 0, rate: 0, range: 1.5, kind: 'buff', color: 0xd9a27a,
    desc: 'Macht selbst nichts, aber Lichter auf den 8 Feldern rundherum machen 15 % mehr Schaden.',
    paths: {
      a: { name: 'Kuschelbande', desc: 'Lichter daneben machen noch einmal 15 Punkte mehr Schaden. Schneller werden sie nicht.', price: 1 },
      b: { name: 'Gute-Nacht-Kuss', desc: 'Lichter daneben feuern 20 % schneller, auf Stufe IV 30 %. Dafür 10 Punkte weniger Schaden-Bonus.', price: 1.1 },
    },
  },
  wecker: {
    name: 'Wecker', cost: 130, dtype: 'funken', dmg: 38, rate: 0.2, range: 3, kind: 'charge', color: 0xffe066,
    desc: 'Lädt sich 5 s auf und klingelt dann: Blitze treffen bis zu 5 Geister in Reichweite und betäuben kurz.',
    paths: {
      a: { name: 'Schlummertaste', desc: 'Klingelt doppelt so oft. Dafür 40 % weniger Schaden und halb so lange betäubt.', price: 1 },
      b: { name: 'Doppelglocke', desc: 'Mehr als doppelt so stark und trifft 4 Geister mehr. Dafür klingelt er 40 % seltener.', price: 1.2 },
    },
  },
  traumfaenger: {
    name: 'Traumfänger', cost: 120, dtype: null, dmg: 0, rate: 0, range: 1.8, kind: 'catch', color: 0xe0b0ff,
    desc: 'Fängt pro Welle den stärksten Geist in Reichweite ganz weg, ohne dass er zerfällt. Ab Stufe III zwei. Bosse nicht.',
    paths: {
      a: { name: 'Großes Netz', desc: 'Fängt einen Geist mehr pro Welle (Stufe IV: zwei), 20 % mehr Reichweite. Gibt keine Ruhe zurück.', price: 1.1 },
      b: { name: 'Gute Träume', desc: 'Jeder gefangene Geist gibt 1 Ruhe zurück. Dafür nur 1 Fang pro Welle.', price: 1 },
    },
  },
  // ---- v0.27: zwei Funken-Lichter
  plasma: {
    name: 'Plasmakugel', cost: 115, dtype: 'funken', dmg: 7, rate: 0, range: 2.4, kind: 'plasma', color: 0xd07aff,
    desc: 'Hält Dauerblitze auf bis zu 3 Geister. Je länger ein Blitz auf demselben Geist bleibt, desto stärker wird er (bis doppelt so stark).',
    paths: {
      a: { name: 'Hand auf der Kugel', desc: 'Alle Blitze auf einen Geist: 60 % mehr Schaden, lädt schneller und bis 3,5-fach auf. Dafür nur noch ein Ziel.', price: 1.1 },
      b: { name: 'Gewitterkugel', desc: 'Blitze auf 5 Geister, auf Stufe IV auf 6. Dafür laden sie sich nicht mehr auf.', price: 0.9 },
    },
  },
  wunderkerze: {
    name: 'Wunderkerze', cost: 60, dtype: 'funken', dmg: 5, rate: 2.2, range: 1.9, kind: 'cone', cone: 0.8, color: 0xff7ae0,
    desc: 'Billig, kurze Reichweite. Sprüht schnell Funken in einen Fächer und trifft alle Geister darin.',
    paths: {
      a: { name: 'Feuerwerk', desc: 'Von jedem getroffenen Geist springt ein Funke auf einen Geist daneben (halber Schaden). Dafür 15 % weniger Reichweite.', price: 1 },
      b: { name: 'Bengalisches Feuer', desc: 'Getroffene Geister sprühen 2 s lang weiter Funken (Funken-Schaden über Zeit). Dafür sprüht sie 30 % langsamer.', price: 0.9 },
    },
  },
  drohne: {
    name: 'Wärme-Drohne', cost: 105, dtype: 'waerme', dmg: 16, rate: 2, range: 2.1, kind: 'drone', color: 0xff9a5a,
    desc: 'Eine kleine Drohne kreist um das Licht und wärmt alles, was sie streift. Fliegende Geister trifft sie doppelt.',
    paths: {
      a: { name: 'Schwarm', desc: 'Eine zweite Drohne kreist gegenüber, beide machen 20 % weniger Schaden. Ein Geist wird pro Treffer nur einmal getroffen. Stark gegen Fliegende, gegen normale Geister schwächer als Turbo.', price: 1.1 },
      b: { name: 'Turbo', desc: 'Kreist schneller, 35 % mehr Schaden, größerer Wärmebereich. Stärker gegen normale Geister, trifft Fliegende aber nicht mehr doppelt.', price: 1 },
    },
  },
};
export const TOWER_ORDER = ['nachtlicht', 'atem', 'kette', 'waerme', 'lampe', 'tagebuch', 'leuchtturm', 'kerze', 'spieluhr', 'lavalampe', 'projektor', 'kuscheltier', 'wecker', 'plasma', 'wunderkerze', 'traumfaenger', 'drohne'];
export const MAX_LEVEL = 4;

export function towerStats(type, level, path = null) {
  const b = TOWERS[type], m = level - 1;
  const s = {
    dtype: b.dtype,
    dmg: b.dmg * Math.pow(1.5, m),
    rate: b.rate * (1 + 0.1 * m),
    range: b.range * (1 + 0.08 * m),
    slow: b.slow ? Math.min(0.35, b.slow + 0.05 * m) : 0,
    chain: b.chain || 0,
    mark: b.mark ? b.mark + 0.05 * m : 0,
    targets: 1, burn: 0, bossMul: 1, pierce: false, shieldMul: type === 'kette' ? 2 : 1, stun: 0, pause: 0,
    minRange: b.minRange || 0, splash: 0, execute: 0,
    ramp: 0, rampT: 0, cone: 0, jump: 0, spark: 0,
    sleep: 0, heat: 0, stacks: 0, spread: 0, mines: 0, blast: 0, glue: 0, ground: 0, star: 0, buffDmg: 0, buffRate: 0, charges: 0, heal: 0, drones: 0, hitR: 0, spin: 1, stunAll: 0, stunCh: 0,
  };
  if (b.range >= 50) s.range = b.range;
  const p = level >= 3 ? path : null, top = level >= 4;
  // Spezialisierung: Jeder Pfad macht ein, zwei Werte deutlich besser und dafür einen anderen schlechter.
  if (type === 'nachtlicht' && p === 'a') { s.targets = top ? 3 : 2; s.dmg *= 0.7; }
  if (type === 'nachtlicht' && p === 'b') { s.burn = s.dmg * (top ? 0.9 : 0.7); s.rate *= 0.75; }
  if (type === 'lampe' && p === 'a') { s.dmg *= 2.5; s.bossMul = 1.5; s.rate *= 0.7; s.range *= 0.85; }
  if (type === 'lampe' && p === 'b') { s.pierce = true; s.range *= 1.2; s.dmg *= 0.7; }
  if (type === 'kette' && p === 'a') { s.chain += top ? 4 : 2; s.dmg *= 1.3; s.range *= 0.85; }
  if (type === 'kette' && p === 'b') { s.shieldMul = 4; s.stun = top ? 0.5 : 0.3; s.stunCh = top ? 0.45 : 0.35; s.chain -= 1; }
  if (type === 'atem' && p === 'a') { s.range *= 1.4; s.slow -= 0.05; }
  if (type === 'atem' && p === 'b') { s.pause = top ? 1.5 : 1; s.stunCh = top ? 0.85 : 0.75; s.range *= 0.8; }
  if (type === 'waerme' && p === 'a') { s.range *= 1.35; s.dmg *= 0.85; }
  if (type === 'waerme' && p === 'b') { s.dmg *= 1.6; s.range *= 0.85; }
  if (type === 'tagebuch' && p === 'a') { s.range *= 1.5; s.mark = b.mark + 0.05; }
  if (type === 'tagebuch' && p === 'b') { s.mark += 0.2; s.range *= 0.8; }
  if (type === 'leuchtturm' && p === 'a') { s.stun = top ? 1.5 : 1; s.stunCh = top ? 0.7 : 0.6; s.splash = 0.4; s.dmg *= 0.75; }
  if (type === 'leuchtturm' && p === 'b') { s.execute = top ? 0.45 : 0.35; s.rate *= 0.8; }
  // ---- neue Türme
  if (type === 'spieluhr') {
    s.sleep = 1.5 + 0.15 * m; s.stunCh = 0.65;
    if (p === 'a') { s.stunCh = 0.8; s.sleep *= 1.6; s.range *= 1.15; s.rate *= 0.75; }
    if (p === 'b') { s.rate *= 2; s.sleep *= 0.7; s.range *= 0.9; }
  }
  if (type === 'kerze') {
    s.heat = 4 * Math.pow(1.5, m); s.stacks = 4 + m;
    if (p === 'a') { s.spread = top ? 3 : 2; s.heat *= 0.8; }
    if (p === 'b') { s.stacks += 4; s.heat *= 1.3; s.range *= 0.8; }
  }
  if (type === 'lavalampe') {
    s.mines = 3 + m; s.blast = 0.9;
    if (p === 'a') { s.dmg *= 0.75; s.glue = top ? 4 : 3; s.blast = 1.1; }
    if (p === 'b') { s.dmg *= 1.8; s.blast = top ? 1.5 : 1.3; s.mines -= 2; s.rate *= 0.75; }
  }
  if (type === 'projektor') {
    s.ground = 1.2;
    if (p === 'a') { s.range *= 1.4; s.slow *= 0.7; s.mark *= 0.7; }
    if (p === 'b') { s.star = s.dmg * (top ? 19.2 : 14.4); s.range *= 0.8; }
  }
  if (type === 'kuscheltier') {
    s.buffDmg = 0.15 + 0.05 * m;
    if (p === 'a') s.buffDmg += 0.15;
    if (p === 'b') { s.buffRate = top ? 0.3 : 0.2; s.buffDmg -= 0.1; }
  }
  if (type === 'wecker') {
    s.targets = 5; s.stunAll = 0.3; s.stunCh = 0.4;
    if (p === 'a') { s.rate *= 2; s.dmg *= 0.6; s.stunAll = 0.15; s.stunCh = 0.3; }
    if (p === 'b') { s.rate *= 0.6; s.dmg *= 2.2; s.targets += 4; }
  }
  if (type === 'traumfaenger') {
    s.charges = m >= 2 ? 2 : 1;
    if (p === 'a') { s.charges += top ? 2 : 1; s.range *= 1.2; }
    if (p === 'b') { s.heal = 1; s.charges = 1; }
  }
  if (type === 'plasma') {
    s.targets = 3; s.ramp = 1; s.rampT = 3;
    if (p === 'a') { s.targets = 1; s.dmg *= 1.6; s.ramp = 2.5; s.rampT = 2; }
    if (p === 'b') { s.targets = top ? 6 : 5; s.ramp = 0; }
  }
  if (type === 'wunderkerze') {
    s.cone = b.cone;
    if (p === 'a') { s.jump = 0.5; s.range *= 0.85; }
    if (p === 'b') { s.spark = s.dmg * (top ? 1.2 : 1); s.rate *= 0.7; }
  }
  if (type === 'drohne') {
    s.drones = 1; s.hitR = 1; s.orbit = 1; s.flyMul = 2;
    if (p === 'a') { s.drones = 2; s.dmg *= 0.8; }
    if (p === 'b') { s.dmg *= 1.35; s.hitR = 1.2; s.spin = 1.6; s.flyMul = 1; }
  }
  return s;
}
// Preis für den Schritt von Stufe level auf level + 1, als Anteil am Grundpreis: II günstig, IV am teuersten
export const UP_COST = [0.8, 1.3, 1.9];
// Ab Stufe III kostet jeder Pfad unterschiedlich viel (paths.x.price, Anteil am normalen Upgrade-Preis)
export const upgradeCost = (type, level, path = null) => Math.round(TOWERS[type].cost * UP_COST[level - 1] * (level >= 2 && path ? TOWERS[type].paths[path].price || 1 : 1));
export const sellValue = (spent) => Math.round(spent * 0.7);

// res: Schadens-Faktor je Art. Spezialeffekte stehen bei den Feldern darunter.
export const GHOSTS = {
  gruebel: { name: 'Grübelgeist', hp: 32, speed: 1.0, reward: 4, harm: 1, size: 0.42, color: 0xeef2ff, res: {},
    info: 'Ganz normaler Geist.' },
  fluester: { name: 'Flüstern', hp: 16, speed: 1.9, reward: 2, harm: 1, size: 0.3, color: 0xb9d7ff, res: { licht: 1.6, funken: 0.7 },
    info: 'Klein und schnell.' },
  zweifel: { name: 'Zweifel', ccRes: 0.1, hp: 46, speed: 1.05, reward: 5, harm: 1, size: 0.45, color: 0xc9f0b8, res: { funken: 1.6, waerme: 0.4 }, splits: 2,
    info: 'Teilt sich beim Auflösen in zwei Flüstern.' },
  schatten: { name: 'Schatten', ccRes: 0.5, hp: 120, speed: 0.62, reward: 9, harm: 2, size: 0.55, color: 0x3a2d55, res: { waerme: 1.7, licht: 0.35 }, slowRes: 0.5,
    info: 'Zäh und schwer zu bremsen. Kostet 2 Ruhe.' },
  wolke: { name: 'Sorgenwolke', ccRes: 0.3, hp: 170, speed: 0.55, reward: 8, harm: 2, size: 0.7, color: 0x8b93b8, res: { licht: 1.6, funken: 0.4 }, burst: 5,
    info: 'Groß und langsam. Platzt beim Auflösen in 5 Flüstern.' },
  abwehr: { name: 'Abwehr', ccRes: 0.4, hp: 60, speed: 0.9, reward: 7, harm: 1, size: 0.48, color: 0x9fc3d8, res: { funken: 1.5, waerme: 0.45 }, shield: 0.8,
    info: 'Trägt einen Schild, den Funken schneller brechen.' },
  schleife: { name: 'Grübelschleife', ccRes: 0.25, hp: 70, speed: 0.85, reward: 8, harm: 1, size: 0.46, color: 0x7fe0b0, res: { funken: 1.6, waerme: 0.4 }, heal: 0.06,
    info: 'Heilt Geister in ihrer Nähe.' },
  verdraengt: { name: 'Verdrängung', ccRes: 0.2, hp: 55, speed: 1.1, reward: 7, harm: 1, size: 0.44, color: 0xdad6ff, res: { waerme: 1.6, licht: 0.4 }, invisible: true,
    info: 'Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar.' },
  flug: { name: 'Gedankensprung', ccRes: 0.2, hp: 30, speed: 0.85, reward: 5, harm: 1, size: 0.38, color: 0xffb3de, res: { licht: 1.6, funken: 0.4 }, flies: true,
    info: 'Fliegt in Luftlinie vom Schrank zum Bett, über alles hinweg.' },
  grossalb: { name: 'Der große Albtraum', hp: 650, speed: 0.4, reward: 200, harm: 10, size: 1.3, color: 0x3a0816, res: { licht: 0.8 }, slowRes: 1, boss: true, summon: true, summonAt: [0.75, 0.5, 0.25],
    info: 'Endgegner der letzten Nacht. Ruft dreimal Verstärkung. Kostet 10 Ruhe.' },
  gold: { name: 'Guter Gedanke', ccRes: 0.5, hp: 34, speed: 2.5, reward: 0, harm: 0, size: 0.36, color: 0xffd84a, res: {}, gold: true,
    info: 'Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg.' },
  albtraum: { name: 'Albtraum', hp: 650, speed: 0.48, reward: 40, harm: 5, size: 0.85, color: 0x5a1020, res: { licht: 0.8 }, slowRes: 1, boss: true, summon: true,
    info: 'Boss. Lässt sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe.' },
};

// Zusätzliche Geister (mitwachsende Wellen, Schatten vom Anklopfen, ihre Abspaltungen) geben nur einen kleinen Teil Mut:
// Nacht 1 noch 20 %, je Nacht 1 Punkt weniger, ab Nacht 11 nur noch 10 %.
export const STUN_IMM = 5;
export const extraMut = (night) => Math.max(0.1, 0.2 - 0.01 * (night - 1));

export const WHISPERS = [
  'Hab ich den Herd ausgemacht?', 'Was, wenn alle über mich reden?', 'Morgen wird schrecklich.',
  'Das war so peinlich damals.', 'Du schaffst das eh nicht.', 'Warum hast du das gesagt?',
  'Was war das für ein Geräusch?', 'Noch 4 Stunden Schlaf. Noch 3 …', 'Die Mail klang irgendwie sauer.',
  'Und wenn es doch was Schlimmes ist?', 'Alle anderen haben es im Griff.', 'Hast du abgeschlossen?',
  'Hast du die Rechnung bezahlt?', 'Was, wenn du verschläfst?', 'Die haben bestimmt ohne dich geplant.',
  'Du hättest anrufen sollen.', 'Was denken eigentlich die Nachbarn?', 'Ist das Fenster wirklich zu?',
  'Hast du den Termin vergessen?', 'Du bist zu spät dran. Mit allem.', 'Warum schreibt keiner zurück?',
  'Morgen musst du früh raus.', 'War der Fleck am Arm gestern schon da?', 'Was, wenn das Geld nicht reicht?',
  'Du hast heute schon wieder nichts geschafft.', 'Weißt du noch, die fünfte Klasse?', 'Gleich klingelt der Wecker.',
  'Lädt das Handy überhaupt?', 'Die anderen sind alle schon weiter.', 'Psst. Bist du noch wach?',
];
// Eigene Sprüche je Geisterart (Bosse und der gute Gedanke sagen nur ihre eigenen)
export const GHOST_WHISPERS = {
  gruebel: ['Warum eigentlich …?', 'Lass uns das nochmal durchgehen.', 'Was hättest du anders machen können?', 'Moment, da war doch noch was.'],
  fluester: ['Psst …', 'Nur ganz kurz …', 'Hast du das gehört?', 'Ich sag ja nur …'],
  zweifel: ['Bist du dir sicher?', 'Das kannst du doch gar nicht.', 'Vielleicht war es doch falsch.', 'Und wenn du dich irrst?'],
  schatten: ['Ich war schon immer hier.', 'Was ist da unterm Bett?', 'Mach bloß kein Licht an …', 'Im Dunkeln sieht alles größer aus.'],
  wolke: ['Was, wenn … und dann … und dann?', 'Das wird alles zu viel.', 'Da braut sich was zusammen.', 'Die Sorgen werden mehr, nicht weniger.'],
  abwehr: ['Mir geht’s gut. Wirklich.', 'Darüber reden wir nicht.', 'Ist doch alles halb so wild.', 'Lass mich einfach in Ruhe.'],
  schleife: ['Und nochmal von vorne.', 'Herd aus? Herd aus? Herd aus?', 'Immer dasselbe, immer dasselbe.', 'Nur noch eine Runde.'],
  verdraengt: ['Daran denkst du jetzt nicht.', 'Das hast du doch vergessen, oder?', 'Ich bin gar nicht da.', 'Später. Irgendwann.'],
  flug: ['Ach, und übrigens …', 'Ganz anderes Thema!', 'Weißt du noch, damals?', 'Zack, schon bin ich da.'],
  albtraum: ['Was, wenn es nie aufhört?', 'Du kannst nicht weglaufen.', 'Ich komme jede Nacht wieder.', 'Hier endet jeder Gedanke.'],
  grossalb: ['Du warst nie gut genug. Du wirst es nie sein.', 'Alles, wovor du Angst hast, bin ich.', 'Diese Nacht gehört mir.', 'Jetzt sind nur noch wir zwei da.'],
  gold: ['Heute war eigentlich gar nicht so schlecht.', 'Du hast heute jemandem geholfen.', 'Morgen ist ein neuer Tag.', 'Du hast es bis hierhin geschafft.'],
};

// ---------------------------------------------------------------- Wetter, Ereignisse, Talismane
// Wetter je Nacht (aus dem Seed, also für alle im gleichen Zimmer gleich). Nacht 1 ist immer klar.
export const WEATHER = {
  klar: { name: 'Klare Nacht', info: 'Nichts Besonderes.' },
  vollmond: { name: 'Vollmond', info: 'Lichter mit Licht-Schaden reichen 15 % weiter.' },
  gewitter: { name: 'Gewitter', info: 'Funken springen einmal mehr.' },
  regen: { name: 'Regen', info: 'Alles ist ruhiger: Geister 8 % langsamer.' },
  nebel: { name: 'Nebel', info: 'Alle Lichter reichen 8 % weniger weit, dafür gibt es 15 % mehr Mut pro Geist.' },
};
// Handys: pingen alle paar Sekunden und geben Geistern im Umkreis einen Buff für ein paar Sekunden.
// Welche Art kommt, sieht man erst, wenn es auf dem Boden liegt.
export const PHONES = {
  msg: { name: 'Nachricht', info: 'Geister in der Nähe werden 6 s lang 40 % schneller.', fx: '+40 % Tempo', color: 0x6fb8ff, dur: 6, every: 3.5, from: 2, w: 3 },
  call: { name: 'Anruf', info: 'Geister in der Nähe bekommen 10 s lang ein Schild von 30 % ihrer Leben.', fx: '+30 % Schild', color: 0x6fe0a0, dur: 10, every: 5, from: 3, w: 2 },
  feed: { name: 'Feed', info: 'Geister in der Nähe werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.', fx: 'unsichtbar', color: 0xff8ad0, dur: 8, every: 5, from: 4, w: 2 },
  news: { name: 'Push-News', info: 'Heilt Geister in der Nähe um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.', fx: '+20 % Leben, +30 % Panzer', color: 0xff6a5a, dur: 6, every: 4.5, from: 5, w: 2 },
  alarm: { name: 'Wecker', info: 'Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.', fx: '+25 % Tempo (alle)', color: 0xffd25a, dur: 12, every: 9, from: 8, w: 1.5, global: true },
};
export const PHONE_R = 2.5;
// Kleinigkeiten für dich: ab Nacht 2, ab Welle 2 einmal pro Welle neben dem Weg. Antippen sammelt sie ein.
// Liegen SNACK_LIFE Sekunden, dann sind sie weg. Buffs gelten bis Ablauf, höchstens bis zum Ende der Welle.
export const SNACKS = {
  tee: { icon: '☕', name: 'Tasse Tee', info: 'Alle Lichter sind 12 s lang 25 % schneller.', fx: '+25 % Tempo', color: 0xe0a060, dur: 12, from: 2, w: 3 },
  keks: { icon: '🍪', name: 'Keks', info: 'Gibt sofort etwas Mut, in späteren Nächten mehr.', fx: '+Mut', color: 0xe8b878, from: 2, w: 3 },
  kakao: { icon: '🍫', name: 'Heiße Schokolade', info: 'Alle Lichter machen 10 s lang 25 % mehr Schaden.', fx: '+25 % Schaden', color: 0xb0704a, dur: 10, from: 3, w: 2.5 },
  decke: { icon: '🧣', name: 'Kuscheldecke', info: 'Alle Geister sind 8 s lang 25 % langsamer.', fx: '−25 % Geister-Tempo', color: 0x7fd0c0, dur: 8, from: 3, w: 2 },
  lavendel: { icon: '🌿', name: 'Lavendelsäckchen', info: 'Alle Lichter reichen 10 s lang 15 % weiter.', fx: '+15 % Reichweite', color: 0xb59cff, dur: 10, from: 4, w: 2 },
  milch: { icon: '🥛', name: 'Glas warme Milch', info: 'Gibt sofort 2 Ruhe zurück.', fx: '+2 Ruhe', color: 0xf4f0e6, from: 4, w: 1.5 },
};
export const SNACK_LIFE = 12;
export const snackMut = (night) => 10 + 4 * night;

export function pickWeather(night, seed) {
  if (night <= 1) return 'klar';
  const x = rng(seed ^ 0x51ed27)();
  return x < 0.4 ? 'klar' : x < 0.55 ? 'vollmond' : x < 0.7 ? 'gewitter' : x < 0.85 ? 'regen' : 'nebel';
}

// Ereignisse zwischen zwei Wellen: annehmen oder ablehnen. n = Nacht
export const EVENTS = {
  klopf: { name: 'Ein Gedanke klopft an', info: 'Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.', mut: (n) => 30 + 6 * n },
  tee: { name: 'Tee kochen', info: 'Kurz aufstehen und Tee machen: +2 Ruhe für {cost} Mut.', cost: (n) => 20 + 4 * n },
  fenster: { name: 'Fenster auf', info: 'Frische Luft: Die nächste Welle ist 15 % langsamer. Kostet {cost} Mut.', cost: (n) => 15 + 3 * n },
  fotos: { name: 'Alte Fotos', info: 'Schöne Erinnerungen: Alle Lichter machen in der nächsten Welle 20 % mehr Schaden. Kostet 1 Ruhe.' },
  gruebeln: { name: 'Lieber grübeln', info: 'Statt zu schlafen nachdenken: +{mut} Mut, aber die nächste Welle hat 20 % mehr Leben.', mut: (n) => 50 + 8 * n },
};
export const EVENT_ORDER = ['klopf', 'tee', 'fenster', 'fotos', 'gruebeln'];
export const eventVars = (id, n) => ({ mut: EVENTS[id].mut ? EVENTS[id].mut(n) : 0, cost: EVENTS[id].cost ? EVENTS[id].cost(n) : 0 });

// Talismane: nach jeder Nacht einen von drei aussuchen, gelten bis zum Ende des Durchlaufs (stapelbar)
export const CHARMS = {
  kissen: { name: 'Kuschelkissen', info: 'Nachtlichter reichen 12 % weiter.' },
  sterne: { name: 'Leuchtsterne', info: 'Licht macht 10 % mehr Schaden.' },
  socken: { name: 'Kuschelsocken', info: 'Wärme macht 15 % mehr Schaden.' },
  spieluhr: { name: 'Schäfchen zählen', info: 'Ruhiger Atem bremst 5 Prozentpunkte mehr.' },
  kerze: { name: 'Teelicht', info: 'Lichterketten springen einmal mehr.' },
  lesezeichen: { name: 'Lesezeichen', info: 'Tagebücher reichen 15 % weiter.' },
  teddy: { name: 'Teddy', info: 'Die erste Welle jeder Nacht ist 20 % langsamer.' },
  kakao: { name: 'Kakao', info: 'Jede Nacht startest du mit 2 Ruhe mehr.' },
  stein: { name: 'Glücksstein', info: 'Geister geben 15 % mehr Mut.' },
  werkzeug: { name: 'Schraubenzieher', info: 'Verbessern kostet 10 % weniger.' },
  spardose: { name: 'Spardose', info: 'Jede Nacht startest du mit 30 Mut mehr.' },
};
// Drei verschiedene zur Auswahl. Was man schon hat, kommt seltener: pro Stück nur ein Drittel so oft.
export function charmChoices(night, seed, owned = []) {
  const r = rng(seed ^ 0x7a11 ^ night * 131), out = [];
  const n = {}; for (const c of owned) n[c] = (n[c] || 0) + 1;
  while (out.length < 3) {
    const keys = Object.keys(CHARMS).filter((k) => !out.includes(k));
    const w = keys.map((k) => Math.pow(1 / 3, n[k] || 0));
    let x = r() * w.reduce((a, b) => a + b, 0), pick = keys[keys.length - 1];
    for (let i = 0; i < keys.length; i++) { x -= w[i]; if (x <= 0) { pick = keys[i]; break; } }
    out.push(pick);
  }
  return out;
}
export function charmStacks(list) {
  const n = {}, out = {};
  for (const c of list) n[c] = (n[c] || 0) + 1;
  for (const k in n) out[k] = 2 * (1 - Math.pow(0.5, n[k]));
  return out;
}

// Wochenzimmer (intern weiter „daily“): ein ganzer Durchlauf (Nacht 1 bis 15) auf Normal, für alle in derselben Woche gleich.
// Jede Nacht hat ihren Seed aus dem Montag der Woche und der Nummer der Nacht.
export function dailySeed(day) { let h = 2166136261; for (const c of 'nachtlicht-' + day) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export const weekSeed = (week, night) => dailySeed(week + '-n' + night);

// Nacht 15 ist die letzte: großer Endgegner, danach Abspann. Wer will, spielt danach endlos weiter.
export const FINAL_NIGHT = 15;
// Endlos-Modus: ab Nacht 16 eine Nachtregel, ab Nacht 20 zwei. Alle 5 Nächte (20, 25, …) eine Boss-Nacht.
export const RULES = {
  strom: { icon: '🌑', name: 'Stromausfall', info: 'Alle Lichter reichen 15 % weniger weit, dafür gibt jeder Geist 25 % mehr Mut.' },
  gewusel: { icon: '🐜', name: 'Gewusel', info: 'Doppelt so viele Geister mit je halbem Leben (und halbem Mut).' },
  schwer: { icon: '🪨', name: 'Schwere Gedanken', info: 'Halb so viele Geister mit je doppeltem Leben (und doppeltem Mut).' },
  geisterstunde: { icon: '👻', name: 'Geisterstunde', info: 'Jeder vierte Geist ist unsichtbar. Das Tagebuch deckt sie auf.' },
  wiedergaenger: { icon: '🔁', name: 'Wiedergänger', info: 'Aufgelöste Geister kommen mit 20 % Chance als kleiner Schatten zurück. Der gibt nur Bonus-Mut.' },
  dauerklingeln: { icon: '📱', name: 'Dauerklingeln', info: 'Doppelt so viele Handys, dafür gibt jedes stumm geschaltete Handy 15 Mut.' },
  snack: { icon: '🍪', name: 'Mitternachtssnack', info: 'Zwei Kleinigkeiten pro Welle, dafür sind die Geister 10 % schneller.' },
  liebling: { icon: '⭐', name: 'Lieblingslicht', info: 'Ein Licht kostet heute die Hälfte, das Verbessern auch.' },
  wucht: { icon: '🌪', name: 'Volle Wucht', info: 'Stärken und Schwächen der Geister wirken doppelt so stark.' },
  parade: { icon: '😈', name: 'Albtraum-Parade', info: 'Jede Welle endet mit einem Albtraum, nicht nur die letzte.' },
};
export const isBossNight = (night) => night > FINAL_NIGHT && night % 5 === 0;
export function pickRules(night, seed, prev = [], noInvis = false) {
  if (night <= FINAL_NIGHT) return [];
  const r = rng(seed ^ 0x5e1e ^ night * 7741);
  const n = night >= 20 ? 2 : 1;
  let cand = Object.keys(RULES).filter((k) => !prev.includes(k) && !(k === 'geisterstunde' && noInvis));
  const out = [];
  while (out.length < n && cand.length) {
    const k = cand[Math.floor(r() * cand.length)];
    out.push(k);
    // Gewusel und Schwere Gedanken heben sich auf: nie zusammen
    cand = cand.filter((x) => x !== k && !(k === 'gewusel' && x === 'schwer') && !(k === 'schwer' && x === 'gewusel'));
  }
  return out;
}
export function nightWaves(night) { return 5 + Math.min(5, Math.floor(night / 2)); }
export const startMut = (night) => 110 + 20 * Math.min(night - 1, 12);
// Was man aus der letzten Nacht mitnimmt: 20 % von übrigem Mut und Turmwert
export const carryOver = (g) => Math.round(0.2 * (g.mut + g.towers.reduce((s, t) => s + t.spent, 0)));
export const START_RUHE = 20;
export const waveBonus = (wave) => 10 + 4 * wave;

// Ab welcher Nacht und Welle eine Art auftaucht, und wie oft
const POOL = [
  ['gruebel', 1, 1, 5], ['fluester', 1, 2, 3], ['zweifel', 2, 1, 2], ['schatten', 2, 3, 1.5],
  ['wolke', 4, 2, 0.8], ['abwehr', 3, 2, 1.2], ['schleife', 5, 2, 1], ['verdraengt', 5, 3, 1], ['flug', 5, 1, 1],
];
export const BALANCE = { hpNight: 1.12, hpWave: 0.2 };

// Themen-Nächte: jede Nacht ein Thema (später zwei oder alle). Jede Welle bringt den nächsten Geist des Themas dazu.
// good/bad: Schadensart, die dagegen gut bzw. schlecht ist (passend zu den Resistenzen der Geister).
export const THEMES = {
  dunkel: { name: 'Dunkle Ecken', good: 'waerme', bad: 'licht', ghosts: ['schatten', 'verdraengt'] },
  karussell: { name: 'Gedankenkarussell', good: 'funken', bad: 'waerme', ghosts: ['zweifel', 'schleife', 'abwehr'] },
  sturm: { name: 'Sorgensturm', good: 'licht', bad: 'funken', ghosts: ['fluester', 'wolke', 'flug'] },
};
export const THEME_ORDER = ['dunkel', 'karussell', 'sturm'];
// Ab welcher Nacht zwei Themen gemischt kommen (Doppelnacht) und ab wann alle drei
export const THEME_MIX = { easy: [11, 99], normal: [8, 99], hard: [6, 11], nightmare: [4, 8] };
// hist: Themen der bisherigen Nächte dieses Durchlaufs (Liste von Listen), damit sich nichts direkt wiederholt
// und die Nächte 2–4 jedes Thema einmal zeigen.
export function pickThemes(night, seed, diffId = 'normal', hist = [], daily = false) {
  if (night === 1) return ['sturm'];
  // Nacht 2 sanft: Gedankenkarussell (Funken) statt der zähen Schatten
  if (night === 2 && !daily) return ['karussell'];
  const [two, all] = THEME_MIX[diffId] || THEME_MIX.normal;
  // Finale (und Endlos) mit allen drei Themen, außer auf Leicht und Normal: dort nie mehr als zwei auf einmal
  if (night >= FINAL_NIGHT && all < 99) return THEME_ORDER.slice();
  const r = rng(seed ^ 0x7e3a ^ night * 7919);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const n = daily ? 1 : night >= all ? 3 : night >= two ? 2 : 1;
  if (n === 3) return THEME_ORDER.slice();
  const last = hist.length ? hist[hist.length - 1] : [];
  const seen = new Set(hist.slice(1).flat());
  let cand = shuffle(THEME_ORDER);
  if (n === 1) {
    const fresh = cand.filter((k) => !seen.has(k) && !last.includes(k));
    if (night <= 4 && fresh.length) return [fresh[0]];
    const other = cand.filter((k) => !(last.length === 1 && last[0] === k));
    return [other[0] || cand[0]];
  }
  // zwei Themen: nicht genau dieselbe Paarung wie letzte Nacht
  let pair = cand.slice(0, 2);
  if (last.length === 2 && pair.every((k) => last.includes(k))) pair = [cand[2], cand[0]];
  return pair;
}
// Empfehlung für die Nacht: gute und schlechte Schadensarten (heben sich bei Mischung gegenseitig auf)
export function themeAdvice(themes, night = 2) {
  const good = new Set(themes.map((k) => THEMES[k].good)), bad = new Set(themes.map((k) => THEMES[k].bad));
  let clash = false;
  for (const d of [...good]) if (bad.has(d)) { good.delete(d); bad.delete(d); clash = true; }
  if (!clash) return { good: [...good], bad: [...bad] };
  // Widersprüchliche Themen (z. B. alle drei): nach den Geistern der Nacht gewichten. Früh eingeführte Geister
  // kommen in mehr Wellen vor und zählen mehr. Positiv = Geister nehmen von dieser Art mehr Schaden.
  const gs = themeGhosts(night, themes), score = {};
  let tot = 0;
  gs.forEach((k, i) => { const w = gs.length - i; tot += w; for (const d in DTYPES) score[d] = (score[d] || 0) + w * (((GHOSTS[k].res || {})[d] || 1) - 1); });
  const out = { good: [], bad: [], weighted: true };
  // die beste Art gilt als gut, die schlechteste als schwach, wenn sie sich klar abheben
  const ds = Object.keys(DTYPES).map((d) => [d, score[d] / Math.max(1, tot)]).sort((a, b) => b[1] - a[1]);
  if (ds[0][1] > 0.04) out.good.push(ds[0][0]);
  if (ds[ds.length - 1][1] < -0.04) out.bad.push(ds[ds.length - 1][0]);
  return out;
}
// Reihenfolge, in der die Geister der Themen eingeführt werden (bei mehreren Themen abwechselnd)
export function themeGhosts(night, themes) {
  if (night === 1) return ['fluester'];
  const lists = themes.map((k) => THEMES[k].ghosts), out = [];
  for (let i = 0; i < 3; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

// Eine Welle als Liste [Zeitpunkt, Geisterart, hp-Faktor]
// scale: dynamische Geisterzahl (siehe Game.adapt). Geister über der normalen Zahl geben nur extraMut(night) (20 % → 10 %) Mut.
// countMul: Schwierigkeitsstufe (zählt zur Grundzahl, diese Geister geben normal Mut).
export function makeWave(night, wave, r, scale = 1, countMul = 1, without = [], themes = null) {
  const total = nightWaves(night);
  const hpMul = Math.pow(BALANCE.hpNight, night - 1) * (1 + BALANCE.hpWave * (wave - 1));
  const base = Math.max(3, Math.round((6 + 2 * wave + Math.floor(night * 0.8)) * countMul));
  const count = Math.max(3, Math.round(base * scale));
  let pool;
  if (themes) {
    // Welle 1: Grübelgeist und der erste Geist des Themas, jede weitere Welle einer mehr (in Nacht 1 ab Welle 2)
    const tg = themeGhosts(night, themes);
    const k = night === 1 ? (wave >= 2 ? 1 : 0) : Math.min(tg.length, wave + Math.max(0, themes.length - 1));
    const on = tg.slice(0, k).filter((g) => !without.includes(g));
    pool = [['gruebel', on.length ? Math.max(1, 4 - on.length) : 5], ...on.map((g, i) => [g, i === on.length - 1 ? 3 : 2])];
  } else pool = POOL.filter(([k, n, w]) => (night > n || (night === n && wave >= w)) && !without.includes(k)).map(([k, , , wt]) => [k, wt]);
  const sum = pool.reduce((s, p) => s + p[1], 0);
  const out = [];
  let t = 0;
  // Manchmal kommen die Geister in Schüben statt gleichmäßig
  const bursty = r() < 0.35;
  for (let i = 0; i < count; i++) {
    let x = r() * sum, type = pool[0][0];
    for (const [k, w] of pool) { if ((x -= w) < 0) { type = k; break; } }
    out.push(i < base ? [t, type, hpMul] : [t, type, hpMul, 1]);
    const big = GHOSTS[type].hp > 100 ? 1.2 : 0;
    t += big + (bursty ? (i % 5 === 4 ? 3.2 : 0.35) : Math.max(0.45, 1.1 - night * 0.03 - wave * 0.02));
  }
  // Jede Nacht endet mit einem Albtraum, in Nacht 1 ein kleiner
  if (wave === total && (night === FINAL_NIGHT || isBossNight(night))) {
    out.push([t + 2, 'albtraum', hpMul * (0.7 + night * 0.08)]);
    out.push([t + 14, 'grossalb', hpMul * (0.7 + night * 0.08) * 2.6]);
  } else if (wave === total) out.push([t + 2, 'albtraum', hpMul * (night === 1 ? 0.45 : 0.7 + night * 0.08)]);
  return out;
}

// Schwierigkeitsstufen: Geister pro Welle, mitwachsende Wellen (bis max, nightmare nie weniger),
// Stärke und Dauer der Handy-Buffs (perm = bleiben, bis der Geist stirbt), Start-Ruhe.
export const DIFFS = {
  easy: { name: 'Einfach', info: 'Weniger Geister, keine mitwachsenden Wellen, schwächere und kürzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.', lvl: 0, count: 0.75, adapt: false, max: 1, buff: 0.7, dur: 0.5, ruhe: 25,
    mut: 1.2, tileGood: 0.75, tileBuff: 1.15, tileBad: 0.7, gUp: 1, gDown: 2, gUpMul: 0.6, gDownMul: 1.3 },
  normal: { name: 'Normal', info: 'Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.', lvl: 1, count: 1, adapt: true, max: 1.8, buff: 1, dur: 1, ruhe: 20,
    mut: 1, tileGood: 0.6, tileBuff: 1, tileBad: 1, gUp: 1, gDown: 1, gUpMul: 1, gDownMul: 1 },
  hard: { name: 'Hart', info: '25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % stärker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Licht teurer und eines billiger, selten eines gesperrt, 20 Ruhe.', lvl: 2, count: 1.25, adapt: true, max: 2.5, buff: 1.3, dur: 1, ruhe: 20,
    mut: 0.9, tileGood: 0.45, tileBuff: 0.85, tileBad: 1.25, towerUp: 1.3, towerDown: 0.85, lock: 0.25, gUp: 2, gDown: 1, gUpMul: 1.3, gDownMul: 0.8 },
  nightmare: { name: 'Nightmare', info: '50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % stärker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, Lichter teurer und manchmal eines gesperrt, 15 Ruhe.', lvl: 3, count: 1.5, adapt: true, max: 3, noDown: true, buff: 1.3, dur: 1, perm: true, ruhe: 15,
    mut: 0.8, tileGood: 0.3, tileBuff: 0.7, tileBad: 1.5, towerUp: 1.5, towerDown: 0.85, lock: 0.5, gUp: 2, gDown: 1, gUpMul: 1.6, gDownMul: 0.6 },
};
export const DIFF_ORDER = ['easy', 'normal', 'hard', 'nightmare'];

// Besondere Felder ab Nacht 5: Felder mit viel Weg in der Nähe bekommen Buffs oder Debuffs für den Turm darauf.
// Je Nacht neu gewürfelt (aus dem Seed). Seltenheit bestimmt die Stärke.
export const TILE_NIGHT = 5;
export const RARITY = [
  { id: 'common', name: 'Gewöhnlich', w: 60, color: 0xd8dce8 },
  { id: 'rare', name: 'Selten', w: 25, color: 0x5aa8ff },
  { id: 'epic', name: 'Episch', w: 11, color: 0xb070ff },
  { id: 'legendary', name: 'Legendär', w: 4, color: 0xffc23a },
];
export const TILE_STATS = {
  power: { name: 'Stärke', vals: [0.15, 0.3, 0.5, 0.8] },
  range: { name: 'Reichweite', vals: [0.1, 0.2, 0.3, 0.45] },
  speed: { name: 'Tempo', vals: [0.12, 0.25, 0.4, 0.6] },
};
export function rollTileMods(level, night, seed, diff) {
  if (night < TILE_NIGHT) return [];
  const r = rng(seed ^ 0x711e5 ^ night * 977), W = level.W, H = level.H;
  const pts = []; for (const ro of level.routes) for (const [x, y] of ro.tiles) pts.push([x, y]);
  const cand = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (level.grid[y * W + x] !== GROUND) continue;
    let v = 0; for (const [px, py] of pts) if ((px - x) ** 2 + (py - y) ** 2 <= 6.25) v++;
    if (v) cand.push({ x, y, v });
  }
  cand.sort((a, b) => b.v - a.v);
  const pool = cand.slice(0, Math.max(8, Math.round(cand.length * 0.25)));
  const n = Math.min(6, 2 + Math.floor((night - TILE_NIGHT) / 3)), out = [], wsum = RARITY.reduce((s, q) => s + q.w, 0);
  for (let i = 0; i < n && pool.length; i++) {
    const c = pool.splice(Math.floor(r() * pool.length), 1)[0];
    const good = r() < diff.tileGood;
    let x = r() * wsum, rar = 0; for (let k = 0; k < RARITY.length; k++) { x -= RARITY[k].w; if (x <= 0) { rar = k; break; } }
    const keys = Object.keys(TILE_STATS), stat = keys[Math.floor(r() * keys.length)];
    const base = TILE_STATS[stat].vals[rar];
    const v = good ? base * diff.tileBuff : -Math.min(0.7, base * 0.8 * diff.tileBad);
    out.push({ x: c.x, y: c.y, good, rar, stat, v: Math.round(v * 100) / 100 });
  }
  return out;
}
// Geister-Buffs und -Debuffs je Nacht (ab Nacht 2): eine Geisterart (oder alle, dann halb so stark)
// bekommt mehr/weniger Leben, Tempo oder nimmt weniger/mehr Schaden. Anzahl und Stärke je Schwierigkeit.
export const GHOST_MOD_BASE = { hp: 0.25, speed: 0.15, dmg: 0.2 };
export function rollGhostMods(night, seed, diff, themes = null) {
  if (night < 2) return [];
  const r = rng(seed ^ 0x6057 ^ night * 6151);
  const types = themes ? ['gruebel', ...themeGhosts(night, themes)] : POOL.filter(([, n]) => night >= n).map(([k]) => k), out = [], used = new Set();
  const one = (up) => {
    let type = r() < 0.25 ? '*' : types[Math.floor(r() * types.length)];
    const stats = Object.keys(GHOST_MOD_BASE), stat = stats[Math.floor(r() * stats.length)];
    if (used.has(type + stat)) type = '*';
    used.add(type + stat);
    let v = GHOST_MOD_BASE[stat] * (up ? diff.gUpMul : diff.gDownMul) * (type === '*' ? 0.5 : 1);
    // „Schaden“ heißt eingesteckter Schaden: ein Buff für Geister ist weniger Schaden
    const sign = (up ? 1 : -1) * (stat === 'dmg' ? -1 : 1);
    out.push({ type, stat, v: Math.round(sign * Math.min(0.6, v) * 100) / 100, up });
  };
  for (let i = 0; i < (diff.gUp || 0); i++) one(true);
  for (let i = 0; i < (diff.gDown || 0); i++) one(false);
  return out;
}

// Hart/Nightmare: jede Nacht wird ein Turm teurer, einer billiger, manchmal einer gesperrt (Hart 25 %, Nightmare 50 %)
export function rollTowerMods(night, seed, diff) {
  const out = { cost: {}, locked: null };
  if (!diff.towerUp || night < 2) return out;
  const r = rng(seed ^ 0x70e3 ^ night * 4099), keys = TOWER_ORDER.filter((k) => k !== 'nachtlicht');
  const pick = () => keys.splice(Math.floor(r() * keys.length), 1)[0];
  out.cost[pick()] = diff.towerUp;
  out.cost[pick()] = diff.towerDown;
  if (diff.lock && r() < diff.lock) out.locked = pick();
  return out;
}

// Zusätzliche Schatten (Angebot „Ein Gedanke klopft an“) gleichmäßig in die Welle mischen
export function addShadows(wave, n, scale = 1) {
  if (!wave || !wave.length) return;
  const k = Math.max(1, Math.round(n * scale)), end = wave[wave.length - 1][0], hp = wave[0][2];
  for (let i = 0; i < k; i++) wave.push([end * (i + 1) / (k + 1) + 0.2, 'schatten', hp, 1]);
  wave.sort((a, b) => a[0] - b[0]);
}

// Dynamische Geisterzahl: Ziel ist, dass Geister im Schnitt die Hälfte des Wegs schaffen.
// Kommen sie weniger weit, kommen in der nächsten Welle mehr, sonst weniger. Weich und begrenzt.
// step: höchstens so viel Änderung pro Welle; carry: Anteil der Abweichung von 1, der in die nächste Nacht mitgeht
export const ADAPT = { target: 0.5, gain: 1, step: 0.08, min: 0.7, max: 2.5, carry: 0.7 };
// Ruhe-Schutz: Pro Welle kosten normale Geister zusammen höchstens so viel Ruhe (Bosse zählen immer voll).
// Jedes Mal, wenn der Schutz greift, steigt er für den Rest des Durchlaufs eine Stufe: 5, dann 7, dann 10, danach gibt es keinen mehr.
export const RUHE_CAPS = [5, 7, 10];
// Aufschlag pro gleichem Licht, das schon im Zimmer steht (Anteil am Grundpreis)
export const DUP_COST = 0.15;

// ---------------------------------------------------------------- Simulation
export class Game {
  constructor(night, seed, bonus = 0, opts = {}) {
    this.night = night;
    this.seed = seed;
    this.daily = !!opts.daily;
    this.diffId = this.daily || !DIFFS[opts.diff] ? 'normal' : opts.diff;
    this.diff = DIFFS[this.diffId];
    this.towerMods = rollTowerMods(night, seed, this.diff);
    this.rules = this.daily ? [] : pickRules(night, seed, opts.prevRules || [], this.towerMods.locked === 'tagebuch');
    if (this.rules.includes('liebling')) {
      const c = TOWER_ORDER.filter((k) => k !== this.towerMods.locked);
      this.ruleFav = c[Math.floor(rng(seed ^ 0xfa7)() * c.length)];
    }
    this.spawnN = 0;
    this.themes = pickThemes(night, seed, this.diffId, opts.themeHist || [], this.daily);
    this.advice = themeAdvice(this.themes, night);
    this.ghostMods = rollGhostMods(night, seed, this.diff, this.themes);
    this.charms = opts.charms || [];
    // Gleiche Talismane stapeln abnehmend: 1 → 1, 2 → 1,5, 3 → 1,75 (jeder weitere halb so stark)
    this.cc = charmStacks(this.charms);
    this.weather = pickWeather(night, seed);
    this.level = makeLevel(night, seed);
    this.r = rng(seed ^ 0x9e3779b9);
    this.mut = startMut(night) + bonus + 30 * (this.cc.spardose || 0);
    this.maxRuhe = this.diff.ruhe + Math.round(2 * (this.cc.kakao || 0));
    // Ruhe wird über die Nächte mitgenommen: zu Beginn einer Nacht kommt die Hälfte der verlorenen Ruhe zurück.
    // opts.ruhe = fester Startwert (Neustart derselben Nacht), opts.prevRuhe = Ruhe am Ende der Nacht davor
    if (opts.ruhe != null) this.ruhe = Math.min(this.maxRuhe, opts.ruhe);
    else if (opts.prevRuhe != null) this.ruhe = Math.min(this.maxRuhe, opts.prevRuhe + Math.ceil((this.maxRuhe - opts.prevRuhe) / 2));
    else this.ruhe = this.maxRuhe;
    this.light = { used: false, t: 0 }; // Lichtschalter: einmal pro Nacht, ab Welle 3
    this.phones = [];
    this.snacks = []; this.snackPlan = []; this.pb = {};
    this.cleared = [];
    this.offer = null; // Ereignis zwischen zwei Wellen
    this.nextMods = { slow: 0, dmg: 0 };
    this.waveMods = { slow: 0, dmg: 0 };
    this.wave = 0;
    this.waves = nightWaves(night);
    this.towers = [];
    // Wachsblasen der Lavalampe: { x, y, owner: 'x,y' des Turms }
    this.mines = [];
    this.mineR = rng(seed ^ 0x3a7a);
    this.ghosts = [];
    this.queue = [];
    this.waveTime = 0;
    this.state = 'build'; // build | wave | won | lost
    this.waveLost = 0; // Ruhe, die normale Geister in dieser Welle schon gekostet haben
    this.capUsed = opts.capUsed || 0; // wie oft der Ruhe-Schutz in diesem Durchlauf schon gegriffen hat
    this.waveCap = Infinity; this.waveCapped = false;
    this.events = []; // für die Darstellung
    this.nextId = 1;
    this.stats = { killed: 0, leaked: 0, built: 0, gold: 0, cleared: 0, light: 0, phones: 0, snacks: 0 };
    this.routesBySpawn = this.level.spawns.map((_, s) => this.level.routes.filter((ro) => ro.spawn === s));
    this.occupied = new Set();
    this.seen = new Set();
    this.scale = this.diff.adapt ? Math.min(this.diff.max, Math.max(ADAPT.min, 1 + ((opts.scale || 1) - 1) * ADAPT.carry)) : 1;
    this.prog = []; this.lastProg = null; this.extraShadows = 0;
    this.preview = this.makeWave(1);
    this.tileMods = rollTileMods(this.level, night, seed, this.diff);
  }
  tileModAt(x, y) { return this.tileMods.find((m) => m.x === x && m.y === y); }
  rule(k) { return this.rules.includes(k); }
  // Preis der Nacht (Schwierigkeit, Endlos-Regel) ohne Aufschlag für gleiche Lichter
  nightCostOf(type) { return Math.round(TOWERS[type].cost * (this.towerMods.cost[type] || 1) * (this.ruleFav === type ? 0.5 : 1)); }
  // Jedes gleiche Licht, das schon steht, macht das nächste um DUP_COST des Grundpreises teurer (Verkaufen senkt es wieder)
  dupCount(type) { return this.towers.filter((t) => t.type === type).length; }
  costOf(type) { return Math.round(TOWERS[type].cost * (this.towerMods.cost[type] || 1) * (this.ruleFav === type ? 0.5 : 1) * (1 + DUP_COST * this.dupCount(type))); }
  isLocked(type) { return this.towerMods.locked === type; }
  gmod(type, stat) { let v = 0; for (const m of this.ghostMods) if (m.stat === stat && (m.type === '*' || m.type === type) && !GHOSTS[type].gold) v += m.v; return v; }

  tileAt(x, y) {
    const L = this.level;
    if (x < 0 || y < 0 || x >= L.W || y >= L.H) return -1;
    return L.grid[y * L.W + x];
  }
  canBuild(x, y) { return this.tileAt(x, y) === GROUND && !this.occupied.has(x + ',' + y); }
  towerAt(x, y) { return this.towers.find((t) => t.x === x && t.y === y); }
  stats_(t) { return this.statsFor(t.type, t.level, t.path, t.x, t.y); }
  // Werte mit Wetter, Talismanen und Ereignis der laufenden Welle
  statsFor(type, level, path, x, y) {
    const s = towerStats(type, level, path), c = this.cc, w = this.weather;
    const tm = x !== undefined && this.tileModAt(x, y);
    if (tm) {
      const k = 1 + tm.v;
      if (tm.stat === 'power') { s.dmg *= k; s.burn *= k; s.spark *= k; if (s.slow) s.slow = Math.min(0.5, s.slow * k); if (s.mark) s.mark *= k; }
      else if (tm.stat === 'range') { if (s.range < 50) s.range *= k; }
      else s.rate *= k;
    }
    if (w === 'vollmond' && s.dtype === 'licht') s.range *= 1.15;
    if (w === 'nebel') s.range *= 0.92;
    if (w === 'gewitter' && s.chain) s.chain += 1;
    if (type === 'nachtlicht' && c.kissen) s.range *= Math.pow(1.12, c.kissen);
    if (s.dtype === 'licht' && c.sterne) { s.dmg *= Math.pow(1.1, c.sterne); s.burn *= Math.pow(1.1, c.sterne); }
    if (s.dtype === 'waerme' && c.socken) s.dmg *= Math.pow(1.15, c.socken);
    if (s.slow && c.spieluhr) s.slow = Math.min(0.45, s.slow + 0.05 * c.spieluhr);
    if (s.chain && c.kerze) s.chain += Math.round(c.kerze);
    if (type === 'tagebuch' && c.lesezeichen) s.range *= Math.pow(1.15, c.lesezeichen);
    // Kuscheltier daneben: mehr Schaden und Tempo (mehrere zählen nicht doppelt, das stärkste gilt)
    if (x !== undefined && type !== 'kuscheltier') {
      const b = this.buffAt(x, y);
      if (b.dmg) { s.dmg *= 1 + b.dmg; s.burn *= 1 + b.dmg; s.heat *= 1 + b.dmg; s.star *= 1 + b.dmg; s.spark *= 1 + b.dmg; }
      if (b.rate) s.rate *= 1 + b.rate;
    }
    if (this.pbOn('tee')) s.rate *= 1.25;
    if (this.pbOn('kakao')) { s.dmg *= 1.25; s.burn *= 1.25; s.heat *= 1.25; s.star *= 1.25; s.spark *= 1.25; }
    if (this.pbOn('lavendel') && s.range < 50) s.range *= 1.15;
    if (this.rule('strom') && s.range < 50) s.range *= 0.85;
    if (this.state === 'wave' && this.waveMods.dmg) { s.dmg *= 1 + this.waveMods.dmg; s.burn *= 1 + this.waveMods.dmg; s.heat *= 1 + this.waveMods.dmg; s.star *= 1 + this.waveMods.dmg; s.spark *= 1 + this.waveMods.dmg; }
    return s;
  }
  buffAt(x, y) {
    const out = { dmg: 0, rate: 0 };
    for (const t of this.towers) {
      if (t.type !== 'kuscheltier' || (t.x === x && t.y === y)) continue;
      const k = towerStats(t.type, t.level, t.path);
      if ((t.x - x) ** 2 + (t.y - y) ** 2 > k.range * k.range) continue;
      out.dmg = Math.max(out.dmg, k.buffDmg); out.rate = Math.max(out.rate, k.buffRate);
    }
    return out;
  }
  // path: gewählter Pfad beim Schritt II → III; ohne Angabe der billigere der beiden (für „kann ich mir das leisten?“)
  upCost(t, path = null) {
    const p = path || t.path;
    if (!p && t.level === 2) return Math.min(this.upCost(t, 'a'), this.upCost(t, 'b'));
    return Math.round(upgradeCost(t.type, t.level, p) * (this.towerMods.cost[t.type] || 1) * (this.ruleFav === t.type ? 0.5 : 1) * Math.pow(0.9, this.cc.werkzeug || 0));
  }
  clearCost() { return 25 + 5 * this.night; }
  // Kram wegräumen: aus dem Feld wird bebaubarer Boden
  clearClutter(x, y) {
    const c = this.clearCost();
    if (this.tileAt(x, y) !== CLUTTER || this.mut < c || this.state === 'won' || this.state === 'lost') return false;
    this.mut -= c;
    this.level.grid[y * this.level.W + x] = GROUND;
    this.cleared.push([x, y]);
    this.stats.cleared++;
    return true;
  }
  canLight() { return this.state === 'wave' && this.wave >= 3 && !this.light.used; }
  useLight() {
    if (!this.canLight()) return false;
    this.light.used = true; this.light.t = 5; this.stats.light++;
    this.events.push({ t: 'light' });
    return true;
  }
  phoneAt(x, y) { return this.phones.find((p) => p.x === x && p.y === y); }
  snackAt(x, y) { return this.snacks.find((p) => p.x === x && p.y === y); }
  collectSnack(sn) {
    if (!this.snacks.includes(sn) || this.state !== 'wave') return false;
    this.snacks = this.snacks.filter((o) => o !== sn);
    const d = SNACKS[sn.kind];
    let v = 0;
    if (sn.kind === 'keks') { v = snackMut(this.night); this.mut += v; }
    else if (sn.kind === 'milch') { v = Math.min(2, this.maxRuhe - this.ruhe); this.ruhe += v; }
    else this.pb[sn.kind] = Math.max(this.pb[sn.kind] || 0, d.dur);
    this.stats.snacks++;
    this.events.push({ t: 'snackGot', p: sn, v });
    return true;
  }
  pbOn(k) { return this.state === 'wave' && this.pb[k] > 0; }
  dismissPhone(p) {
    if (!this.phones.includes(p)) return false;
    this.phones = this.phones.filter((o) => o !== p);
    this.stats.phones++;
    if (this.rule('dauerklingeln')) this.mut += 15;
    this.events.push({ t: 'phoneOff', p });
    return true;
  }
  // Zufall pro Welle aus dem Seed: gleich nach Neuladen und für alle im täglichen Zimmer
  waveRng(wave, salt) { return rng((this.seed ^ salt) + wave * 7919); }
  rollOffer() {
    this.offer = null;
    if (this.night < 2 || this.wave >= this.waves) return;
    const r = this.waveRng(this.wave, 0x0ffe5);
    if (r() > 0.4) return;
    const id = EVENT_ORDER[Math.floor(r() * EVENT_ORDER.length)];
    this.offer = { id, ...eventVars(id, this.night) };
  }
  canTakeOffer() {
    const o = this.offer;
    if (!o || this.state !== 'build') return false;
    if (o.cost && this.mut < o.cost) return false;
    if (o.id === 'fotos' && this.ruhe <= 1) return false;
    return true;
  }
  answerOffer(take) {
    const o = this.offer;
    if (!o) return false;
    if (take && !this.canTakeOffer()) return false;
    this.offer = null;
    if (!take) return true;
    if (o.id === 'klopf') {
      this.mut += o.mut;
      // +2 Schatten zur Grundzahl, bis die Nacht vorbei ist (mal Faktor der mitwachsenden Wellen)
      this.extraShadows += 2;
      addShadows(this.preview, 2, this.scale);
    } else if (o.id === 'tee') { this.mut -= o.cost; this.ruhe = Math.min(this.maxRuhe, this.ruhe + 2); }
    else if (o.id === 'fenster') { this.mut -= o.cost; this.nextMods.slow = 0.15; }
    else if (o.id === 'fotos') { this.ruhe -= 1; this.nextMods.dmg = 0.2; }
    else if (o.id === 'gruebeln') { this.mut += o.mut; for (const e of this.preview) e[2] *= 1.2; }
    return true;
  }

  build(type, x, y) {
    const c = this.costOf(type);
    if (this.isLocked(type) || !this.canBuild(x, y) || this.mut < c || this.state === 'won' || this.state === 'lost') return null;
    this.mut -= c;
    const t = { id: this.nextId++, type, x, y, level: 1, path: null, spent: c, cd: 0, cd2: 0, target: 'first', aim: null };
    this.towers.push(t);
    this.occupied.add(x + ',' + y);
    this.stats.built++;
    return t;
  }
  // Ab Stufe II → III muss ein Pfad gewählt werden
  needsPath(t) { return t.level === 2 && !t.path; }
  upgrade(t, path) {
    if (t.level >= MAX_LEVEL) return false;
    if (this.needsPath(t)) { if (path !== 'a' && path !== 'b') return false; }
    const c = this.upCost(t, path);
    if (this.mut < c) return false;
    if (this.needsPath(t)) t.path = path;
    this.mut -= c; t.spent += c; t.level++;
    return true;
  }
  sell(t) {
    this.mut += sellValue(t.spent);
    this.towers = this.towers.filter((o) => o !== t);
    this.occupied.delete(t.x + ',' + t.y);
    this.mines = this.mines.filter((m) => m.owner !== t.x + ',' + t.y);
  }

  startWave() {
    if (this.state !== 'build') return false;
    this.wave++;
    this.offer = null;
    this.waveMods = this.nextMods; this.nextMods = { slow: 0, dmg: 0 };
    if (this.wave === 1 && this.cc.teddy) this.waveMods.slow = Math.min(0.5, this.waveMods.slow + 0.2 * this.cc.teddy);
    this.queue = this.preview || [];
    // Seltener guter Gedanke und Handy-Benachrichtigung: Zufall pro Welle aus dem Seed
    const wr = this.waveRng(this.wave, 0x601d);
    const end = this.queue.length ? this.queue[this.queue.length - 1][0] : 10;
    if (this.night >= 2 && wr() < 0.18) {
      this.queue = this.queue.concat([[2 + wr() * Math.max(1, end - 2), 'gold', 1]]).sort((a, b) => a[0] - b[0]);
    }
    this.phonePlan = [];
    if (this.night >= 2 && wr() < 0.5) this.phonePlan.push([3 + wr() * Math.max(2, end * 0.6), this.pickPhone(wr)]);
    if (this.night >= 8 && wr() < 0.35) this.phonePlan.push([6 + wr() * Math.max(2, end * 0.7), this.pickPhone(wr)]);
    if (this.rule('dauerklingeln')) {
      const more = this.phonePlan.length ? this.phonePlan.map(([t]) => [t + 4 + wr() * 3, this.pickPhone(wr)]) : [[3 + wr() * Math.max(2, end * 0.5), this.pickPhone(wr)]];
      this.phonePlan.push(...more);
    }
    this.phonePlan.sort((a, b) => a[0] - b[0]);
    this.phoneR = this.waveRng(this.wave, 0xca11);
    // Kleinigkeit für dich: eigener Zufall, damit Handys und Geister gleich bleiben
    const sr = this.waveRng(this.wave, 0x7ea5);
    this.snackPlan = [];
    if (this.night >= 2 && this.wave >= 2) this.snackPlan.push([2 + sr() * Math.max(2, end * 0.5), this.pickSnack(sr)]);
    if (this.rule('snack') && this.wave >= 2) this.snackPlan.push([4 + sr() * Math.max(2, end * 0.8), this.pickSnack(sr)]);
    this.snackPlan.sort((a, b) => a[0] - b[0]);
    this.snackR = sr;
    this.prog = [];
    this.waveTime = 0;
    for (const t of this.towers) if (t.type === 'traumfaenger') t.charges = towerStats(t.type, t.level, t.path).charges;
    this.state = 'wave'; this.waveLost = 0; this.waveCap = RUHE_CAPS[this.capUsed] ?? Infinity; this.waveCapped = false;
    return true;
  }

  spawnGhost(type, hpMul, at, extra) {
    const g = GHOSTS[type];
    let route, d = 0;
    if (at) { route = at.route; d = at.d; } else {
      const s = Math.floor(this.r() * this.level.spawns.length);
      const opts = this.routesBySpawn[s];
      route = g.flies ? this.flyRoute(s) : opts[Math.floor(this.r() * opts.length)];
    }
    const hp = Math.round(g.hp * hpMul * (1 + this.gmod(type, 'hp')));
    const gh = {
      id: this.nextId++, type, hp, max: hp, route, d, extra: !!extra, slow: 0, stun: 0, burn: 0, burnDps: 0, mark: 0, visible: !g.invisible,
      shield: g.shield ? Math.round(hp * g.shield) : 0, shieldMax: g.shield ? Math.round(hp * g.shield) : 0,
      speed: g.speed * (0.92 + this.r() * 0.16) * (1 + Math.min(0.2, 0.01 * (this.night - 1))) * (1 + this.gmod(type, 'speed')), hpMul, x: 0, y: 0, alive: true, summoned: 0,
    };
    this.place(gh);
    this.ghosts.push(gh);
    const isNew = !at && !this.seen.has(type);
    this.seen.add(type);
    this.events.push({ t: at ? 'split' : 'spawn', g: gh, isNew });
    return gh;
  }

  // Position auf dem Weg aus zurückgelegter Strecke d (in Kacheln)
  place(g) {
    const tl = g.route.tiles, i = Math.min(tl.length - 2, Math.floor(g.d)), f = Math.min(1, g.d - i);
    const a = tl[i], b = tl[i + 1];
    g.x = a[0] + (b[0] - a[0]) * f;
    g.y = a[1] + (b[1] - a[1]) * f;
    g.left = tl.length - 1 - g.d;
  }

  // Schaden mit Art: Resistenz, Markierung (Tagebuch), Schild
  hurt(g, dmg, dtype, opt = {}) {
    if (!g.alive || dmg <= 0) return 0;
    const def = GHOSTS[g.type];
    let rs = dtype ? def.res[dtype] ?? 1 : 1;
    if (this.rule('wucht') && rs !== 1) rs = rs > 1 ? 1 + 2 * (rs - 1) : rs * rs;
    let d = dmg * rs * (1 + g.mark + (g.glueT > 0 ? g.glueMark : 0)) * (1 + this.gmod(g.type, 'dmg'));
    if (!opt.dot) g.lastHit = this.waveTime;
    if (def.boss && opt.bossMul) d *= opt.bossMul;
    if (g.bf && g.bf.news > 0) d *= 1 - Math.min(0.6, 0.3 * this.diff.buff);
    if (g.tsh > 0) {
      const into = Math.min(g.tsh, d);
      g.tsh -= into; d -= into;
    }
    if (g.shield > 0) {
      const sm = opt.shieldMul || 1;
      const into = Math.min(g.shield, d * sm);
      g.shield -= into;
      d -= into / sm;
      if (g.shield <= 0) this.events.push({ t: 'shieldBreak', g });
    }
    g.hp -= d;
    if (g.hp <= 0) this.kill(g);
    return d;
  }
  // Betäuben mit Chance: Licht-Chance × (1 − Betäubungs-Resistenz). Bosse immun.
  // Nach einer Betäubung ist der Geist für deren Dauer + STUN_IMM Sekunden immun.
  canStun(g) { return g.alive && GHOSTS[g.type].slowRes !== 1 && !(g.ccImm > 0); }
  tryStun(g, dur, ch) {
    if (!dur || !this.canStun(g)) return false;
    if (Math.random() >= ch * (1 - (GHOSTS[g.type].ccRes || 0))) { this.events.push({ t: 'stunMiss', g }); return false; }
    g.stun = Math.max(g.stun, dur); g.ccImm = g.stun + STUN_IMM;
    return true;
  }
  kill(g, noSplit = false) {
    g.alive = false;
    const def = GHOSTS[g.type];
    const base = (def.gold ? 40 + 8 * this.night : def.reward * this.diff.mut) * (g.extra ? extraMut(this.night) : 1) * (g.mutMul || 1) * (this.rule('strom') && !def.gold ? 1.25 : 1);
    if (!def.gold) this.prog.push(g.d / (g.route.tiles.length - 1));
    const mv = base * (this.weather === 'nebel' ? 1.15 : 1) * Math.pow(1.15, this.cc.stein || 0);
    if (g.extra) {
      // Bruchteile sammeln, damit auch kleine Geister bei 10–20 % genau so viel geben wie gedacht
      this.mutRest = (this.mutRest || 0) + mv;
      const w = Math.floor(this.mutRest + 1e-9);
      this.mutRest -= w; this.mut += w;
    } else this.mut += Math.round(mv);
    if (def.gold) this.stats.gold++;
    else this.stats.killed++;
    this.events.push({ t: 'die', g });
    const n = noSplit ? 0 : def.splits || def.burst || 0;
    for (let i = 0; i < n; i++) this.spawnGhost('fluester', g.hpMul * (def.burst ? 0.5 : 0.8), { route: g.route, d: Math.max(0, g.d - 0.18 * i) }, g.extra);
    // Wiedergänger: kommt manchmal als kleiner Schatten zurück (nur Bonus-Mut, kommt nicht nochmal)
    if (this.rule('wiedergaenger') && !def.boss && !def.gold && !g.revenant && this.r() < 0.2) {
      const s = this.spawnGhost('schatten', g.hpMul * 0.4, { route: g.route, d: Math.max(0, g.d - 0.3) }, 1);
      s.revenant = true;
    }
  }

  inRange(t, range, needVisible = true) {
    const out = [];
    for (const g of this.ghosts) if (g.alive && (!needVisible || g.visible) && (g.x - t.x) ** 2 + (g.y - t.y) ** 2 <= range * range) out.push(g);
    return out;
  }

  sortFor(t, list) {
    const mode = t.type === 'lampe' && t.target === 'first' && !t.userSet ? 'strong' : t.target;
    const key = mode === 'strong' ? (g) => -(g.hp + g.shield) : mode === 'last' ? (g) => -g.left : (g) => g.left;
    return list.slice().sort((a, b) => key(a) - key(b));
  }

  step(dt) {
    if (this.state !== 'wave') return;
    this.waveTime += dt;
    while (this.queue.length && this.queue[0][0] <= this.waveTime) {
      const [, type, hpMul, extra, mm] = this.queue.shift();
      const gh = this.spawnGhost(type, hpMul, null, extra);
      if (mm) gh.mutMul = mm;
      // Geisterstunde: jeder vierte normale Geist ist unsichtbar
      if (this.rule('geisterstunde') && !GHOSTS[type].boss && !GHOSTS[type].gold && ++this.spawnN % 4 === 0) { gh.invis = true; gh.visible = false; }
    }
    while (this.phonePlan && this.phonePlan.length && this.phonePlan[0][0] <= this.waveTime) {
      const [, kind] = this.phonePlan.shift();
      const p = this.placePhone(kind);
      if (p) { this.phones.push(p); this.events.push({ t: 'phone', p }); }
    }
    this.stepPhones(dt);
    while (this.snackPlan && this.snackPlan.length && this.snackPlan[0][0] <= this.waveTime) {
      const [, kind] = this.snackPlan.shift();
      const p = this.placeSnack(kind);
      if (p) { this.snacks.push(p); this.events.push({ t: 'snack', p }); }
    }
    for (const sn of this.snacks) sn.t -= dt;
    for (const sn of this.snacks.filter((o) => o.t <= 0)) this.events.push({ t: 'snackGone', p: sn });
    this.snacks = this.snacks.filter((o) => o.t > 0);
    for (const k in this.pb) if (this.pb[k] > 0) this.pb[k] = Math.max(0, this.pb[k] - dt);
    if (this.light.t > 0) this.light.t = Math.max(0, this.light.t - dt);

    // Zustände zurücksetzen, dann Hilfstürme (Bremsen, Aufdecken, Markieren) zuerst
    for (const g of this.ghosts) { g.slow = 0; g.mark = 0; g.visible = (!GHOSTS[g.type].invisible && !g.invis && !(g.bf && g.bf.feed > 0)) || this.light.t > 0; }
    for (const t of this.towers) {
      const s = this.stats_(t), kind = TOWERS[t.type].kind;
      if (kind === 'aura') {
        for (const g of this.inRange(t, s.range, false)) g.slow = Math.max(g.slow, s.slow * (1 - (GHOSTS[g.type].slowRes || 0)));
        if (s.pause) {
          t.cd2 -= dt;
          if (t.cd2 <= 0) {
            const c = this.sortFor({ type: 'x', target: 'strong' }, this.inRange(t, s.range).filter((g) => !GHOSTS[g.type].boss && this.canStun(g)))[0];
            if (c) { t.cd2 = 4; if (this.tryStun(c, s.pause, s.stunCh)) this.events.push({ t: 'pause', tower: t, g: c }); }
          }
        }
        t.pulseCd = (t.pulseCd || 0) - dt;
        if (t.pulseCd <= 0) { t.pulseCd = 2.5; this.events.push({ t: 'pulse', tower: t, range: s.range }); }
      } else if (kind === 'support') {
        for (const g of this.inRange(t, s.range, false)) { g.visible = true; g.mark = Math.max(g.mark, s.mark); }
      } else if (kind === 'zone') {
        // Sternenprojektor: bremst, markiert, brennt leicht; Flieger stürzen einmal kurz ab
        const inside = this.inRange(t, s.range, false);
        for (const g of inside) {
          g.slow = Math.max(g.slow, s.slow * (1 - (GHOSTS[g.type].slowRes || 0)));
          g.mark = Math.max(g.mark, s.mark);
          this.hurt(g, s.dmg * dt, s.dtype, { dot: true });
          if (g.alive && GHOSTS[g.type].flies && !g.grounded) { g.grounded = true; g.stun = Math.max(g.stun, s.ground); g.ccImm = Math.max(g.ccImm || 0, g.stun + STUN_IMM); this.events.push({ t: 'ground', tower: t, g }); }
        }
        if (s.star) {
          t.cd2 -= dt;
          if (t.cd2 <= 0) {
            const g = this.sortFor({ type: 'x', target: 'strong' }, inside.filter((h) => h.alive))[0];
            if (g) { t.cd2 = 3; t.aim = g; this.hurt(g, s.star, s.dtype, {}); this.events.push({ t: 'star', tower: t, to: { x: g.x, y: g.y }, g }); }
          }
        }
      } else if (kind === 'catch' && t.charges > 0) {
        // Traumfänger: den stärksten Geist in Reichweite ganz wegfangen (zerfällt nicht)
        const g = this.sortFor({ type: 'x', target: 'strong' }, this.inRange(t, s.range, false).filter((h) => !GHOSTS[h.type].boss && !GHOSTS[h.type].gold))[0];
        if (g) {
          t.charges--;
          this.events.push({ t: 'catch', tower: t, g, to: { x: g.x, y: g.y } });
          this.kill(g, true);
          if (s.heal) this.ruhe = Math.min(this.maxRuhe, this.ruhe + s.heal);
        }
      }
    }

    // Angreifende Türme
    for (const t of this.towers) {
      const s = this.stats_(t), def = TOWERS[t.type];
      if (def.kind === 'aura' || def.kind === 'support' || def.kind === 'zone' || def.kind === 'catch' || def.kind === 'buff') continue;
      if (def.kind === 'plasma') {
        // Plasmakugel: Dauerblitze; bleibt ein Blitz am selben Geist, lädt er sich auf
        const list = this.inRange(t, s.range);
        const old = t.beams || [], keep = old.filter((b) => b.g.alive && list.includes(b.g)).slice(0, s.targets);
        for (const g of this.sortFor(t, list)) { if (keep.length >= s.targets) break; if (!keep.some((b) => b.g === g)) keep.push({ g, time: 0 }); }
        t.beams = keep;
        t.aim = keep[0] ? keep[0].g : null;
        const o = { bossMul: s.bossMul, shieldMul: s.shieldMul, dot: true };
        for (const b of keep) {
          b.time += dt;
          const k = 1 + (s.ramp && s.rampT ? s.ramp * Math.min(1, b.time / s.rampT) : 0);
          b.k = k;
          b.g.lastHit = this.waveTime;
          this.hurt(b.g, s.dmg * k * dt, s.dtype, o);
        }
        continue;
      }
      t.cd -= dt;
      if (t.cd > 0) continue;
      if (def.kind === 'mine') {
        // Lavalampe: neue Blase auf ein freies Wegfeld in Reichweite, solange noch Platz ist
        const key = t.x + ',' + t.y, own = this.mines.filter((m) => m.owner === key).length;
        if (own < s.mines) {
          const free = this.pathTilesNear(t, s.range).filter(([x, y]) => !this.mines.some((m) => m.x === x && m.y === y));
          if (free.length) {
            const [x, y] = free[Math.floor(this.mineR() * free.length)];
            const m = { x, y, owner: key };
            this.mines.push(m);
            this.events.push({ t: 'mine', tower: t, m });
            t.cd = 1 / s.rate;
            continue;
          }
        }
        t.cd = 0.3;
        continue;
      }
      if (def.kind === 'sleep') {
        // Spieluhr: alle wachen Geister in Reichweite schlafen ein (Bosse nicht; danach kurz immun)
        const list = this.inRange(t, s.range, false).filter((g) => this.canStun(g));
        if (!list.length) { t.cd = 0.2; continue; }
        t.cd = 1 / s.rate;
        let n = 0;
        for (const g of list) if (this.tryStun(g, s.sleep, s.stunCh)) n++;
        this.events.push({ t: 'sleep', tower: t, range: s.range, n });
        continue;
      }
      if (def.kind === 'drone') {
        // Drohnen kreisen um den Turm und wärmen alles in ihrer Nähe, Flieger doppelt
        const pos = this.dronePos(t, s);
        const hit = new Set();
        for (const p of pos) for (const g of this.ghosts) if (g.alive && g.visible && !hit.has(g) && (g.x - p.x) ** 2 + (g.y - p.y) ** 2 <= s.hitR * s.hitR) hit.add(g);
        if (!hit.size) { t.cd = 0.08; t.aim = null; continue; }
        t.cd = 1 / s.rate;
        for (const g of hit) this.hurt(g, s.dmg * (GHOSTS[g.type].flies ? s.flyMul : 1), s.dtype, {});
        t.aim = [...hit][0];
        this.events.push({ t: 'drone', tower: t, pos });
        continue;
      }
      const list = this.inRange(t, s.range);
      if (!list.length) { t.aim = null; continue; }
      t.cd = 1 / s.rate;
      const o = { bossMul: s.bossMul, shieldMul: s.shieldMul };
      if (def.kind === 'splash') {
        for (const g of list) this.hurt(g, s.dmg, s.dtype, o);
        this.events.push({ t: 'splash', tower: t, range: s.range });
      } else if (def.kind === 'chain') {
        let cur = this.sortFor(t, list)[0];
        const hit = [];
        let from = { x: t.x, y: t.y };
        for (let k = 0; k < s.chain && cur; k++) {
          hit.push(cur);
          this.events.push({ t: 'chain', tower: t, from: { ...from }, to: { x: cur.x, y: cur.y }, first: k === 0 });
          this.hurt(cur, s.dmg * Math.pow(0.88, k), s.dtype, o);
          if (s.stun && cur.alive) this.tryStun(cur, s.stun, s.stunCh);
          from = { x: cur.x, y: cur.y };
          const c0 = cur;
          cur = this.ghosts.filter((g) => g.alive && g.visible && !hit.includes(g) && (g.x - c0.x) ** 2 + (g.y - c0.y) ** 2 < 2.6)
            .sort((a, b) => (a.x - c0.x) ** 2 + (a.y - c0.y) ** 2 - ((b.x - c0.x) ** 2 + (b.y - c0.y) ** 2))[0];
        }
        t.aim = hit[0];
      } else if (def.kind === 'snipe') {
        // Leuchtturm: ganzes Zimmer, aber nichts in den 2 Feldern direkt davor
        const far = list.filter((g) => (g.x - t.x) ** 2 + (g.y - t.y) ** 2 >= s.minRange * s.minRange && this.clearSight(t, g));
        if (!far.length) { t.aim = null; t.cd = 0.2; continue; }
        const g = this.sortFor(t, far)[0];
        t.aim = g;
        this.hurt(g, s.dmg, s.dtype, o);
        if (s.stun && g.alive) this.tryStun(g, s.stun, s.stunCh);
        if (s.splash) for (const h of this.ghosts) if (h !== g && h.alive && (h.x - g.x) ** 2 + (h.y - g.y) ** 2 < 1.44) this.hurt(h, s.dmg * s.splash, s.dtype, o);
        if (s.execute && g.alive && !GHOSTS[g.type].boss && g.hp / g.max < s.execute) { g.hp = 0; this.kill(g); }
        this.events.push({ t: 'snipe', tower: t, to: { x: g.x, y: g.y }, g });
      } else if (def.kind === 'beam') {
        const g = this.sortFor(t, list)[0];
        t.aim = g;
        if (s.pierce) {
          // Linie vom Turm durch das Ziel bis zum Ende der Reichweite
          const dx = g.x - t.x, dy = g.y - t.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
          for (const h of this.ghosts) {
            if (!h.alive || !h.visible) continue;
            const px = h.x - t.x, py = h.y - t.y, along = px * ux + py * uy;
            if (along < 0 || along > s.range) continue;
            if (Math.abs(px * uy - py * ux) < 0.45) this.hurt(h, s.dmg, s.dtype, o);
          }
          this.events.push({ t: 'beam', tower: t, to: { x: t.x + ux * s.range, y: t.y + uy * s.range }, wide: true });
        } else {
          this.hurt(g, s.dmg, s.dtype, o);
          this.events.push({ t: 'beam', tower: t, to: { x: g.x, y: g.y }, g });
        }
      } else if (def.kind === 'ignite') {
        // Kerze: Treffer plus eine Glut; Duftkerze legt auch Gluten bei Geistern daneben
        const g = this.sortFor(t, list)[0];
        t.aim = g;
        this.hurt(g, s.dmg, s.dtype, o);
        const glow = (h) => { if (!h.alive) return; h.heatMax = Math.max(h.heatMax || 0, s.stacks); h.heat = Math.min(h.heatMax, (h.heat || 0) + 1); h.heatT = 4; h.heatDps = Math.max(h.heatDps || 0, s.heat); };
        glow(g);
        if (s.spread) this.ghosts.filter((h) => h !== g && h.alive && (h.x - g.x) ** 2 + (h.y - g.y) ** 2 < 1.44).slice(0, s.spread).forEach(glow);
        this.events.push({ t: 'shot', tower: t, to: { x: g.x, y: g.y }, g });
      } else if (def.kind === 'cone') {
        // Wunderkerze: Funken-Fächer in Richtung des Ziels, trifft alle darin
        const g0 = this.sortFor(t, list)[0];
        const dx = g0.x - t.x, dy = g0.y - t.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
        const hit = list.filter((h) => { const px = h.x - t.x, py = h.y - t.y, d = Math.hypot(px, py); return d < 0.35 || (px * ux + py * uy) / d >= s.cone; });
        t.aim = g0;
        for (const g of hit) {
          this.hurt(g, s.dmg, s.dtype, o);
          if (s.spark && g.alive) { g.sparkT = 2; g.sparkDps = Math.max(g.sparkDps || 0, s.spark); }
          if (s.jump) {
            const n = this.ghosts.filter((h) => h !== g && h.alive && h.visible && !hit.includes(h) && (h.x - g.x) ** 2 + (h.y - g.y) ** 2 < 1.7)
              .sort((a, b) => (a.x - g.x) ** 2 + (a.y - g.y) ** 2 - ((b.x - g.x) ** 2 + (b.y - g.y) ** 2))[0];
            if (n) { this.hurt(n, s.dmg * s.jump, s.dtype, o); this.events.push({ t: 'chain', tower: t, from: { x: g.x, y: g.y }, to: { x: n.x, y: n.y }, first: false }); }
          }
        }
        this.events.push({ t: 'cone', tower: t, dir: Math.atan2(uy, ux), range: s.range, cone: s.cone });
      } else if (def.kind === 'charge') {
        // Wecker: klingelt, wenn aufgeladen und jemand in Reichweite ist
        const targets = this.sortFor(t, list).slice(0, s.targets);
        t.aim = targets[0];
        for (const g of targets) {
          this.hurt(g, s.dmg, s.dtype, o);
          if (g.alive) this.tryStun(g, s.stunAll, s.stunCh);
          this.events.push({ t: 'chain', tower: t, from: { x: t.x, y: t.y }, to: { x: g.x, y: g.y }, first: g === targets[0] });
        }
        this.events.push({ t: 'ring', tower: t, range: s.range });
      } else {
        const targets = this.sortFor(t, list).slice(0, s.targets);
        t.aim = targets[0];
        for (const g of targets) {
          this.hurt(g, s.dmg, s.dtype, o);
          if (s.burn && g.alive) { g.burn = 3; g.burnDps = Math.max(g.burnDps, s.burn); }
          this.events.push({ t: 'shot', tower: t, to: { x: g.x, y: g.y }, g });
        }
      }
    }

    // Geister: Brennen, Heilen, Herbeirufen, Bewegen
    for (const g of this.ghosts) {
      if (!g.alive) continue;
      const def = GHOSTS[g.type];
      if (g.burn > 0) { g.burn -= dt; this.hurt(g, g.burnDps * dt, 'licht', { dot: true }); if (!g.alive) continue; if (g.burn <= 0) g.burnDps = 0; }
      if (g.heatT > 0) { g.heatT -= dt; this.hurt(g, g.heat * g.heatDps * dt, 'waerme', { dot: true }); if (!g.alive) continue; if (g.heatT <= 0) { g.heat = 0; g.heatDps = 0; } }
      if (g.sparkT > 0) { g.sparkT -= dt; this.hurt(g, g.sparkDps * dt, 'funken', { dot: true }); if (!g.alive) continue; if (g.sparkT <= 0) g.sparkDps = 0; }
      if (g.glueT > 0) g.glueT -= dt;
      if (g.ccImm > 0) g.ccImm -= dt;
      if (def.heal) {
        g.healCd = (g.healCd || 0) - dt;
        if (g.healCd <= 0) {
          g.healCd = 1;
          for (const h of this.ghosts) if (h !== g && h.alive && !GHOSTS[h.type].boss && (h.x - g.x) ** 2 + (h.y - g.y) ** 2 < 2.25) h.hp = Math.min(h.max, h.hp + h.max * def.heal);
          this.events.push({ t: 'heal', g });
        }
      }
      if (def.summon) {
        const frac = g.hp / g.max;
        const at = def.summonAt || [0.5, 0.25];
        if (g.summoned < at.length && frac < at[g.summoned]) {
          g.summoned++;
          const mul = g.hpMul / (0.7 + this.night * 0.08) * 1.1 * (def.summonAt ? 1 / 2.6 : 1);
          const n = def.summonAt ? 8 : 5;
          for (let i = 0; i < n; i++) this.spawnGhost(i < 3 ? 'gruebel' : 'fluester', mul, { route: g.route, d: Math.max(0, g.d - 0.5 - i * 0.3) }, g.extra);
          this.events.push({ t: 'summon', g });
        }
      }
      if (g.stun > 0) { g.stun -= dt; continue; }
      g.d += g.speed * this.speedMul(g) * dt;
      if (g.d >= g.route.tiles.length - 1) {
        g.alive = false;
        let harm = def.harm;
        if (def.gold) { this.events.push({ t: 'goldGone', g }); continue; }
        let capped = false;
        if (!def.boss) {
          const h = Math.max(0, Math.min(harm, this.waveCap - this.waveLost));
          if (h < harm) { capped = true; if (!this.waveCapped) { this.waveCapped = true; this.capUsed++; } }
          harm = h; this.waveLost += harm;
        }
        this.ruhe = Math.max(0, this.ruhe - harm);
        this.prog.push(1);
        this.stats.leaked++;
        (this.leakTypes ||= {})[g.type] = (this.leakTypes[g.type] || 0) + 1;
        this.events.push({ t: 'leak', g, harm, capped, cap: this.waveCap, next: RUHE_CAPS[this.capUsed] });
        continue;
      }
      this.place(g);
      if (this.mines.length && !def.flies) this.checkMines(g);
    }
    this.ghosts = this.ghosts.filter((g) => g.alive);

    if (this.ruhe <= 0) { this.state = 'lost'; return; }
    if (!this.queue.length && !this.ghosts.length) {
      this.mut += waveBonus(this.wave);
      this.phones = []; this.phonePlan = []; this.light.t = 0;
      this.snacks = []; this.snackPlan = []; this.pb = {};
      this.waveMods = { slow: 0, dmg: 0 };
      this.adapt();
      this.preview = this.wave < this.waves ? this.makeWave(this.wave + 1) : null;
      if (this.preview && this.extraShadows) addShadows(this.preview, this.extraShadows, this.scale);
      if (this.wave >= this.waves) this.state = 'won';
      else { this.state = 'build'; this.rollOffer(); }
      this.events.push({ t: 'waveEnd', wave: this.wave });
    }
  }

  // Tempo eines Geists: Bremsen, Lichtschalter, Wetter, Ereignis, Handy in der Nähe
  speedMul(g) {
    let m = 1 - g.slow;
    if (g.glueT > 0) m *= 0.5;
    if (this.light.t > 0) m *= 0.5;
    if (this.weather === 'regen') m *= 0.92;
    if (this.waveMods.slow) m *= 1 - this.waveMods.slow;
    if (this.pbOn('decke')) m *= 0.75;
    if (this.rule('snack')) m *= 1.1;
    if (g.bf) { const b = this.diff.buff; if (g.bf.msg > 0) m *= 1 + 0.4 * b; if (g.bf.alarm > 0) m *= 1 + 0.25 * b; }
    return m;
  }
  // Wegfelder in Reichweite eines Turms (für die Wachsblasen)
  pathTilesNear(t, r) {
    const out = [], L = this.level, R = Math.ceil(r);
    for (let y = t.y - R; y <= t.y + R; y++) for (let x = t.x - R; x <= t.x + R; x++) {
      if ((x - t.x) ** 2 + (y - t.y) ** 2 > r * r) continue;
      const k = this.tileAt(x, y);
      if (k === PATH) out.push([x, y]);
    }
    return out;
  }
  // Läuft ein Geist über eine Wachsblase, platzt sie
  checkMines(g) {
    for (let i = 0; i < this.mines.length; i++) {
      const m = this.mines[i];
      if ((g.x - m.x) ** 2 + (g.y - m.y) ** 2 > 0.2) continue;
      const [ox, oy] = m.owner.split(',').map(Number), t = this.towerAt(ox, oy);
      this.mines.splice(i, 1);
      if (!t) return;
      const s = this.stats_(t);
      for (const h of this.ghosts) {
        if (!h.alive || GHOSTS[h.type].flies || (h.x - m.x) ** 2 + (h.y - m.y) ** 2 > s.blast * s.blast) continue;
        this.hurt(h, s.dmg, s.dtype, {});
        if (s.glue && h.alive) { h.glueT = s.glue; h.glueMark = 0.2; }
      }
      this.events.push({ t: 'boom', tower: t, m, blast: s.blast, glue: !!s.glue });
      return;
    }
  }
  // Wo die Drohnen gerade sind (kreisen um den Turm, gegenüber, wenn es zwei sind)
  dronePos(t, s) {
    const out = [], a0 = (this.waveTime || 0) * 1.6 * s.spin + t.id;
    for (let i = 0; i < s.drones; i++) { const a = a0 + (i * Math.PI * 2) / s.drones; out.push({ x: t.x + Math.cos(a) * s.orbit, y: t.y + Math.sin(a) * s.orbit }); }
    return out;
  }
  // Sichtlinie: herumliegender Kram blockiert den Leuchtturm (Wegräumen lohnt sich)
  clearSight(a, b) {
    const dx = b.x - a.x, dy = b.y - a.y, n = Math.ceil(Math.hypot(dx, dy) * 4);
    for (let i = 1; i < n; i++) {
      const x = Math.round(a.x + dx * i / n), y = Math.round(a.y + dy * i / n);
      if ((x !== a.x || y !== a.y) && this.tileAt(x, y) === CLUTTER) return false;
    }
    return true;
  }
  // Anteil des Wegs, den ein Turm an (x, y) sehen kann (für den Leuchtturm im Turmfenster)
  sightShare(x, y, minR = 0) {
    let n = 0, v = 0;
    for (const ro of this.level.routes) for (const [px, py] of ro.tiles) {
      if ((px - x) ** 2 + (py - y) ** 2 < minR * minR) continue;
      n++; if (this.clearSight({ x, y }, { x: px, y: py })) v++;
    }
    return n ? v / n : 0;
  }
  // Luftlinie vom Schrank zum Bett, in halben Feldern wie die normalen Wege
  flyRoute(s) {
    (this.flyRoutes ||= [])[s] ||= (() => {
      const [ax, ay] = this.level.spawns[s], [bx, by] = this.level.goal;
      const n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)), tiles = [];
      for (let i = 0; i <= n; i++) tiles.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]);
      return { spawn: s, tiles, len: tiles.length, fly: true };
    })();
    return this.flyRoutes[s];
  }
  // Wie weit kamen die Geister dieser Welle im Schnitt (0 = am Schrank, 1 = am Bett)?
  adapt() {
    if (!this.prog.length) return;
    const p = this.prog.reduce((a, b) => a + b, 0) / this.prog.length;
    this.lastProg = p;
    if (!this.diff.adapt) return;
    let ch = Math.max(-ADAPT.step, Math.min(ADAPT.step, (ADAPT.target - p) * ADAPT.gain));
    if (this.diff.noDown) ch = Math.max(0, ch);
    this.scale = Math.min(this.diff.max, Math.max(ADAPT.min, this.scale + ch));
  }
  // Gesperrter Turm darf eine Nacht nie unschaffbar machen: ohne Tagebuch keine unsichtbaren Geister
  makeWave(w) {
    let q = makeWave(this.night, w, this.r, this.scale, this.diff.count, this.isLocked('tagebuch') ? ['verdraengt'] : [], this.themes);
    const plain = (e) => !GHOSTS[e[1]].boss && !GHOSTS[e[1]].gold;
    if (this.rule('gewusel')) q = q.flatMap((e) => plain(e) ? [[e[0], e[1], e[2] * 0.5, e[3], 0.5], [e[0] + 0.3, e[1], e[2] * 0.5, e[3], 0.5]] : [e]);
    if (this.rule('schwer')) { let i = 0; q = q.filter((e) => !plain(e) || i++ % 2 === 0).map((e) => plain(e) ? [e[0], e[1], e[2] * 2, e[3], 2] : e); }
    if (this.rule('parade') && w < this.waves && q.length) {
      const hp = Math.pow(BALANCE.hpNight, this.night - 1) * (1 + BALANCE.hpWave * (w - 1));
      q.push([q[q.length - 1][0] + 2, 'albtraum', hp * (0.7 + this.night * 0.08) * 0.5]);
    }
    return q.sort((a, b) => a[0] - b[0]);
  }
  pickPhone(r) {
    const opts = Object.entries(PHONES).filter(([k, d]) => this.night >= d.from && !(k === 'feed' && this.isLocked('tagebuch')));
    // später in der Nacht werden die stärkeren Handys häufiger
    const late = (this.wave - 1) / Math.max(1, this.waves - 1);
    const w = opts.map(([k, d], i) => d.w * (1 + late * i * 0.5));
    let x = r() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < opts.length; i++) { x -= w[i]; if (x <= 0) return opts[i][0]; }
    return opts[opts.length - 1][0];
  }
  // Handys pingen, Buffs laufen ab
  stepPhones(dt) {
    for (const p of this.phones) {
      const d = PHONES[p.kind];
      p.cd -= dt;
      if (p.cd > 0) continue;
      p.cd = d.every;
      const hit = this.ghosts.filter((g) => g.alive && (d.global || (p.x - g.x) ** 2 + (p.y - g.y) ** 2 < PHONE_R * PHONE_R));
      for (const g of hit) this.buff(g, p.kind);
      this.events.push({ t: 'ping', p, n: hit.length });
    }
    for (const g of this.ghosts) {
      if (!g.bf) continue;
      for (const k in g.bf) {
        if (g.bf[k] <= 0) continue;
        g.bf[k] -= dt;
        if (g.bf[k] <= 0) { g.bf[k] = 0; if (k === 'call') g.tsh = 0; }
      }
    }
  }
  buff(g, kind) {
    const d = PHONES[kind], bf = (g.bf ||= {});
    // Bosse bekommen die Buffs nur halb so lang
    const D = this.diff;
    bf[kind] = D.perm ? Infinity : Math.max(bf[kind] || 0, d.dur * D.dur * (GHOSTS[g.type].boss ? 0.5 : 1));
    if (kind === 'call') { g.tshMax = Math.round(g.max * 0.3 * D.buff); g.tsh = Math.max(g.tsh || 0, g.tshMax); }
    if (kind === 'news') g.hp = Math.min(g.max, g.hp + g.max * 0.2 * D.buff);
  }
  // Wie viele Geister haben gerade welchen Buff, und wie lange noch höchstens
  activeBuffs() {
    const out = {};
    for (const g of this.ghosts) if (g.alive && g.bf) for (const k in g.bf) if (g.bf[k] > 0) {
      const o = (out[k] ||= { n: 0, t: 0 }); o.n++; o.t = Math.max(o.t, g.bf[k]);
    }
    return out;
  }
  pickSnack(r) {
    const opts = Object.entries(SNACKS).filter(([, d]) => this.night >= d.from);
    let x = r() * opts.reduce((a, [, d]) => a + d.w, 0);
    for (const [k, d] of opts) { x -= d.w; if (x <= 0) return k; }
    return opts[opts.length - 1][0];
  }
  // Kleinigkeit auf ein freies Feld ein, zwei Felder neben einem Weg legen
  placeSnack(kind) {
    const L = this.level, r = this.snackR || Math.random, cand = [], seen = new Set();
    for (const ro of L.routes) for (const [x, y] of ro.tiles.slice(2, -2)) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k)) continue; seen.add(k);
      if (this.tileAt(nx, ny) === GROUND && !this.occupied.has(k) && !this.phoneAt(nx, ny) && !this.snackAt(nx, ny)) cand.push([nx, ny]);
    }
    if (!cand.length) return null;
    const [x, y] = cand[Math.floor(r() * cand.length)];
    return { x, y, id: this.nextId++, kind, t: SNACK_LIFE };
  }
  // Handy auf ein freies Feld neben einem Weg legen
  placePhone(kind = 'msg') {
    const L = this.level, r = this.phoneR || Math.random, cand = [];
    for (const ro of L.routes) for (const [x, y] of ro.tiles.slice(2, -2)) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (this.tileAt(nx, ny) === GROUND && !this.occupied.has(nx + ',' + ny) && !this.phoneAt(nx, ny)) cand.push([nx, ny]);
    }
    if (!cand.length) return null;
    const [x, y] = cand[Math.floor(r() * cand.length)];
    return { x, y, id: this.nextId++, kind, cd: 1.5 };
  }
}
