// Prüft die Kartenerzeugung und lässt einen klugen Bot Nächte hintereinander spielen.
// node tools/sim.mjs [nächte] [seeds]
import { makeLevel, Game, TOWERS, GROUND, GHOSTS, carryOver, towerStats, upgradeCost, BALANCE } from '../src/core.js';
const N = +(process.argv[2] || 12), SEEDS = +(process.argv[3] || 6);

// Wie viel Weg (gewichtet nach Anteil der Geister) ein Feld mit Reichweite r abdeckt
function coverage(L, x, y, r) {
  let c = 0;
  const per = L.spawns.map((_, s) => L.routes.filter((ro) => ro.spawn === s).length);
  const seen = new Map();
  L.routes.forEach((ro) => {
    const w = 1 / L.spawns.length / per[ro.spawn];
    for (const [a, b] of ro.tiles) if ((a - x) ** 2 + (b - y) ** 2 <= r * r) { const k = a + ',' + b; seen.set(k, (seen.get(k) || 0) + w); }
  });
  for (const v of seen.values()) c += Math.min(1, v);
  return c;
}
const PATHS = { nachtlicht: 'b', lampe: 'a', kette: 'a', atem: 'b', waerme: 'b', tagebuch: 'b' };
const ORDER = ['nachtlicht', 'nachtlicht', 'waerme', 'kette', 'atem', 'lampe', 'nachtlicht', 'kette', 'waerme', 'lampe'];

function botBuild(g, k) {
  const L = g.level;
  const want = () => {
    const invis = (g.preview || []).some(([, t]) => GHOSTS[t].invisible) && !g.towers.some((t) => t.type === 'tagebuch');
    if (invis) return 'tagebuch';
    let ty = ORDER[k.i % ORDER.length];
    // Themen-Nächte: wie ein Spieler, der der Empfehlung folgt (schwache Art meiden, empfohlene bevorzugen)
    if (!process.env.NOTHEME && g.advice) {
      const best = { licht: 'nachtlicht', funken: 'kette', waerme: 'waerme' };
      if (g.advice.bad.includes(TOWERS[ty].dtype) || (g.advice.good.length && k.i % 2 === 0)) ty = best[g.advice.good[k.i % Math.max(1, g.advice.good.length)] || 'funken'];
      if (g.advice.bad.includes(TOWERS[ty].dtype)) ty = 'atem';
    }
    return ty;
  };
  const place = (ty) => {
    const r = towerStats(ty, 1).range;
    let best = null;
    for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (g.canBuild(x, y)) {
      const c = coverage(L, x, y, r);
      if (!best || c > best[0]) best = [c, x, y];
    }
    return best && g.build(ty, best[1], best[2]);
  };
  for (let guard = 0; guard < 80; guard++) {
    const ty = want();
    const ups = g.towers.filter((t) => t.level < 4).sort((a, b) => a.level - b.level || upgradeCost(a.type, a.level, a.path || PATHS[a.type]) - upgradeCost(b.type, b.level, b.path || PATHS[b.type]));
    const up = ups.find((t) => g.mut >= upgradeCost(t.type, t.level, t.path || PATHS[t.type])) || ups[0];
    const canUp = up && g.mut >= upgradeCost(up.type, up.level, up.path || PATHS[up.type]);
    const canBuild = g.mut >= TOWERS[ty].cost;
    const wantBuild = g.towers.length < 4 + 2 * g.night || ty === 'tagebuch' || !up;
    if (wantBuild && canBuild && place(ty)) { k.i++; continue; }
    if (canUp) { g.upgrade(up, PATHS[up.type]); continue; }
    if (canBuild && place(ty)) { k.i++; continue; }
    if (g.mut >= TOWERS.nachtlicht.cost && place('nachtlicht')) continue;
    break;
  }
}

if (process.env.HPN) BALANCE.hpNight = +process.env.HPN;
if (process.env.HPW) BALANCE.hpWave = +process.env.HPW;
const res = [];
for (let s = 0; s < SEEDS; s++) {
  let bonus = 0, scale = 1, line = [], scales = [];
  for (let n = 1; n <= N; n++) {
    const g = new Game(n, 1234 + s * 977 + n * 31, bonus, { scale: process.env.NOADAPT ? 1 : scale, diff: process.env.DIFF || 'normal' });
    const k = { i: 0 };
    while (g.state !== 'won' && g.state !== 'lost') {
      botBuild(g, k);
      g.startWave();
      if (process.env.NOADAPT) g.scale = 1;
      // Bot schaltet Handys nach REACT Sekunden stumm (Standard 4, wie ein Mensch, der kurz hinschaut)
      const react = +(process.env.REACT ?? 4);
      let t = 0; while (g.state === 'wave' && t < 3000) { g.step(1 / 30); t += 1 / 30; for (const p of g.phones.slice()) { p.age = (p.age || 0) + 1 / 30; if (p.age > react) g.dismissPhone(p); } }
    }
    if (process.env.DBG) console.log(n, g.state, JSON.stringify(g.leakTypes), g.towers.map((t) => t.type[0] + t.level).join(' '), 'mut', Math.round(g.mut));
    if (g.state === 'lost') { line.push(`✗${n}(W${g.wave})`); break; }
    line.push(20 - g.ruhe);
    bonus = carryOver(g); scale = g.scale; scales.push(g.scale.toFixed(2));
  }
  res.push(line);
  console.log(`Seed ${s}: verlorene Ruhe je Nacht: ${line.join(' ')}   Geisterfaktor: ${scales.join(' ')}`);
}
if (process.env.MAPS) for (let n = 1; n <= N; n++) {
  const br = [];
  for (let s = 0; s < 200; s++) br.push(makeLevel(n, 1000 + s * 31 + n).branches);
  console.log(`Nacht ${n}: mehrere Wege in ${(br.filter((b) => b > 1).length / 2).toFixed(0)} %`);
}
