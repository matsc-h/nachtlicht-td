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
export const GROUND = 0, PATH = 1, SPAWN = 2, GOAL = 3;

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

  // Zahl der wirklich verschiedenen Wege bis zum Bett
  const distinct = new Set(routeTiles.map((t) => t.map((p) => p.join(',')).join(';'))).size;
  return {
    night, seed, W, H, grid, spawns: spawnTiles, goal: goalTile,
    routes: routes.map((ro, i) => ({ spawn: ro.spawn, tiles: routeTiles[i], len: routeTiles[i].length })),
    branches: distinct,
  };
}

// ---------------------------------------------------------------- Inhalte
export const TOWERS = {
  nachtlicht: {
    name: 'Nachtlicht', cost: 50, dmg: 11, rate: 1.25, range: 2.6, kind: 'bolt', color: 0xffd27a,
    desc: 'Kleines warmes Licht. Schießt schnell auf einen Geist.',
  },
  atem: {
    name: 'Ruhiger Atem', cost: 70, dmg: 4, rate: 1, range: 2.1, kind: 'aura', slow: 0.35, color: 0x7fd8c8,
    desc: 'Wellen aus Ruhe. Bremst alle Geister in der Nähe und kitzelt sie leicht.',
  },
  kette: {
    name: 'Lichterkette', cost: 95, dmg: 9, rate: 0.9, range: 2.8, kind: 'chain', chain: 3, color: 0xff9ad5,
    desc: 'Springt von Geist zu Geist. Gut, wenn sie in Gruppen kommen.',
  },
  lampe: {
    name: 'Taschenlampe', cost: 125, dmg: 48, rate: 0.45, range: 4.6, kind: 'beam', color: 0xfff6d0,
    desc: 'Großer Strahl, große Reichweite, langsam. Zielt auf den stärksten Geist.',
  },
};
export const MAX_LEVEL = 4;

export function towerStats(type, level) {
  const b = TOWERS[type], m = level - 1;
  return {
    dmg: b.dmg * Math.pow(1.65, m),
    rate: b.rate * (1 + 0.12 * m),
    range: b.range * (1 + 0.12 * m),
    slow: b.slow ? Math.min(0.7, b.slow + 0.1 * m) : 0,
    chain: b.chain ? b.chain + m : 0,
  };
}
export const upgradeCost = (type, level) => Math.round(TOWERS[type].cost * (0.75 + 0.35 * level));
export const sellValue = (spent) => Math.round(spent * 0.7);

export const GHOSTS = {
  gruebel: { name: 'Grübelgeist', hp: 32, speed: 1.0, reward: 4, harm: 1, size: 0.42, color: 0xeef2ff },
  fluester: { name: 'Flüstern', hp: 17, speed: 1.9, reward: 2, harm: 1, size: 0.3, color: 0xb9d7ff },
  schatten: { name: 'Schatten', hp: 120, speed: 0.62, reward: 9, harm: 2, size: 0.55, color: 0x3a2d55, slowRes: 0.5 },
  zweifel: { name: 'Zweifel', hp: 48, speed: 1.05, reward: 5, harm: 1, size: 0.45, color: 0xc9f0b8, splits: 2 },
  albtraum: { name: 'Albtraum', hp: 650, speed: 0.48, reward: 40, harm: 5, size: 0.85, color: 0x5a1020, slowRes: 0.6, boss: true },
};

export const WHISPERS = [
  'Hab ich den Herd ausgemacht?', 'Was, wenn alle über mich reden?', 'Morgen wird schrecklich.',
  'Das war so peinlich damals.', 'Du schaffst das eh nicht.', 'Warum hast du das gesagt?',
  'Was war das für ein Geräusch?', 'Noch 4 Stunden Schlaf. Noch 3 …', 'Die Mail klang irgendwie sauer.',
  'Und wenn es doch was Schlimmes ist?', 'Alle anderen haben es im Griff.', 'Hast du abgeschlossen?',
];

export function nightWaves(night) { return 5 + Math.min(5, Math.floor(night / 2)); }
export const startMut = (night) => 110 + 20 * Math.min(night - 1, 12);
// Was man aus der letzten Nacht mitnimmt: 25 % von übrigem Mut und Turmwert
export const carryOver = (g) => Math.round(0.2 * (g.mut + g.towers.reduce((s, t) => s + t.spent, 0)));
export const START_RUHE = 20;
export const waveBonus = (wave) => 10 + 4 * wave;

// Eine Welle als Liste [Zeitpunkt, Geisterart, hp-Faktor]
export function makeWave(night, wave, r) {
  const total = nightWaves(night);
  const hpMul = Math.pow(1.24, night - 1) * (1 + 0.2 * (wave - 1));
  const count = 6 + 2 * wave + night;
  const pool = [['gruebel', 5]];
  if (wave >= 2 || night >= 2) pool.push(['fluester', 3]);
  if (night >= 2 && wave >= 3) pool.push(['schatten', 1.5 + night * 0.15]);
  if (night >= 3) pool.push(['zweifel', 2]);
  const sum = pool.reduce((s, p) => s + p[1], 0);
  const out = [];
  let t = 0;
  // Manchmal kommen die Geister in Schüben statt gleichmäßig
  const bursty = r() < 0.35;
  for (let i = 0; i < count; i++) {
    let x = r() * sum, type = pool[0][0];
    for (const [k, w] of pool) { if ((x -= w) < 0) { type = k; break; } }
    out.push([t, type, hpMul]);
    t += bursty ? (i % 5 === 4 ? 3.2 : 0.35) : Math.max(0.45, 1.1 - night * 0.03 - wave * 0.02);
  }
  // Jede Nacht endet mit einem Albtraum, in Nacht 1 ein kleiner
  if (wave === total) out.push([t + 2, 'albtraum', hpMul * (night === 1 ? 0.45 : 0.7 + night * 0.08)]);
  return out;
}

// ---------------------------------------------------------------- Simulation
export class Game {
  constructor(night, seed, bonus = 0) {
    this.night = night;
    this.seed = seed;
    this.level = makeLevel(night, seed);
    this.r = rng(seed ^ 0x9e3779b9);
    this.mut = startMut(night) + bonus;
    this.ruhe = START_RUHE;
    this.wave = 0;
    this.waves = nightWaves(night);
    this.towers = [];
    this.ghosts = [];
    this.queue = [];
    this.waveTime = 0;
    this.state = 'build'; // build | wave | won | lost
    this.events = []; // für die Darstellung: {t:'shot'|'beam'|'chain'|'pulse'|'die'|'leak'|'spawn'|'split', ...}
    this.nextId = 1;
    this.stats = { killed: 0, leaked: 0, built: 0 };
    this.routesBySpawn = this.level.spawns.map((_, s) => this.level.routes.filter((ro) => ro.spawn === s));
    this.occupied = new Set();
    this.preview = makeWave(night, 1, this.r);
  }

  tileAt(x, y) {
    const L = this.level;
    if (x < 0 || y < 0 || x >= L.W || y >= L.H) return -1;
    return L.grid[y * L.W + x];
  }
  canBuild(x, y) { return this.tileAt(x, y) === GROUND && !this.occupied.has(x + ',' + y); }
  towerAt(x, y) { return this.towers.find((t) => t.x === x && t.y === y); }

  build(type, x, y) {
    const c = TOWERS[type].cost;
    if (!this.canBuild(x, y) || this.mut < c || this.state === 'won' || this.state === 'lost') return null;
    this.mut -= c;
    const t = { id: this.nextId++, type, x, y, level: 1, spent: c, cd: 0, target: 'first', aim: null };
    this.towers.push(t);
    this.occupied.add(x + ',' + y);
    this.stats.built++;
    return t;
  }
  upgrade(t) {
    if (t.level >= MAX_LEVEL) return false;
    const c = upgradeCost(t.type, t.level);
    if (this.mut < c) return false;
    this.mut -= c; t.spent += c; t.level++;
    return true;
  }
  sell(t) {
    this.mut += sellValue(t.spent);
    this.towers = this.towers.filter((o) => o !== t);
    this.occupied.delete(t.x + ',' + t.y);
  }

  startWave() {
    if (this.state !== 'build') return false;
    this.wave++;
    this.queue = this.preview;
    this.preview = this.wave < this.waves ? makeWave(this.night, this.wave + 1, this.r) : null;
    this.waveTime = 0;
    this.state = 'wave';
    return true;
  }

  spawnGhost(type, hpMul, at) {
    const g = GHOSTS[type];
    let route, d = 0;
    if (at) { route = at.route; d = at.d; } else {
      const s = Math.floor(this.r() * this.level.spawns.length);
      const opts = this.routesBySpawn[s];
      route = opts[Math.floor(this.r() * opts.length)];
    }
    const hp = Math.round(g.hp * hpMul);
    const gh = { id: this.nextId++, type, hp, max: hp, route, d, slow: 0, speed: g.speed * (0.92 + this.r() * 0.16), hpMul, x: 0, y: 0, alive: true };
    this.place(gh);
    this.ghosts.push(gh);
    this.events.push({ t: at ? 'split' : 'spawn', g: gh });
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

  hurt(g, dmg) {
    if (!g.alive) return;
    g.hp -= dmg;
    if (g.hp <= 0) {
      g.alive = false;
      this.mut += GHOSTS[g.type].reward;
      this.stats.killed++;
      this.events.push({ t: 'die', g });
      const sp = GHOSTS[g.type].splits;
      if (sp) for (let i = 0; i < sp; i++) this.spawnGhost('fluester', g.hpMul * 0.8, { route: g.route, d: Math.max(0, g.d - 0.25 * i) });
    }
  }

  inRange(t, range) {
    const out = [];
    for (const g of this.ghosts) if (g.alive && (g.x - t.x) ** 2 + (g.y - t.y) ** 2 <= range * range) out.push(g);
    return out;
  }

  pick(t, list) {
    if (!list.length) return null;
    const mode = t.type === 'lampe' && t.target === 'first' && !t.userSet ? 'strong' : t.target;
    const key = mode === 'strong' ? (g) => -g.hp : mode === 'last' ? (g) => -g.left : (g) => g.left;
    return list.reduce((best, g) => (key(g) < key(best) ? g : best));
  }

  step(dt) {
    if (this.state !== 'wave') return;
    this.waveTime += dt;
    while (this.queue.length && this.queue[0][0] <= this.waveTime) {
      const [, type, hpMul] = this.queue.shift();
      this.spawnGhost(type, hpMul);
    }

    for (const g of this.ghosts) g.slow = 0;
    // Türme
    for (const t of this.towers) {
      const s = towerStats(t.type, t.level), def = TOWERS[t.type];
      if (def.kind === 'aura') {
        for (const g of this.inRange(t, s.range)) g.slow = Math.max(g.slow, s.slow * (1 - (GHOSTS[g.type].slowRes || 0)));
      }
      t.cd -= dt;
      if (t.cd > 0) continue;
      const list = this.inRange(t, s.range);
      if (!list.length) { t.aim = null; continue; }
      t.cd = 1 / s.rate;
      if (def.kind === 'aura') {
        for (const g of list) this.hurt(g, s.dmg);
        this.events.push({ t: 'pulse', tower: t, range: s.range });
      } else if (def.kind === 'chain') {
        let cur = this.pick(t, list);
        const hit = [];
        let from = { x: t.x, y: t.y };
        for (let k = 0; k < s.chain && cur; k++) {
          hit.push(cur);
          this.events.push({ t: 'chain', tower: t, from: { ...from }, to: { x: cur.x, y: cur.y } });
          this.hurt(cur, s.dmg * Math.pow(0.85, k));
          from = { x: cur.x, y: cur.y };
          const c0 = cur;
          cur = this.ghosts.filter((g) => g.alive && !hit.includes(g) && (g.x - c0.x) ** 2 + (g.y - c0.y) ** 2 < 2.6)
            .sort((a, b) => (a.x - c0.x) ** 2 + (a.y - c0.y) ** 2 - ((b.x - c0.x) ** 2 + (b.y - c0.y) ** 2))[0];
        }
        t.aim = hit[0];
      } else {
        const g = this.pick(t, list);
        t.aim = g;
        this.hurt(g, s.dmg);
        this.events.push({ t: def.kind === 'beam' ? 'beam' : 'shot', tower: t, to: { x: g.x, y: g.y }, g });
      }
    }

    // Geister bewegen
    for (const g of this.ghosts) {
      if (!g.alive) continue;
      g.d += g.speed * (1 - g.slow) * dt;
      if (g.d >= g.route.tiles.length - 1) {
        g.alive = false;
        const harm = GHOSTS[g.type].harm;
        this.ruhe = Math.max(0, this.ruhe - harm);
        this.stats.leaked++;
        this.events.push({ t: 'leak', g, harm });
        continue;
      }
      this.place(g);
    }
    this.ghosts = this.ghosts.filter((g) => g.alive);

    if (this.ruhe <= 0) { this.state = 'lost'; return; }
    if (!this.queue.length && !this.ghosts.length) {
      this.mut += waveBonus(this.wave);
      if (this.wave >= this.waves) this.state = 'won';
      else this.state = 'build';
      this.events.push({ t: 'waveEnd', wave: this.wave });
    }
  }
}
