// Prüft die Kartenerzeugung und lässt einen klugen Bot Nächte hintereinander spielen.
// node tools/sim.mjs [nächte] [seeds]
import { makeLevel, Game, TOWERS, GROUND, GHOSTS, carryOver, towerStats, upgradeCost, BALANCE, charmChoices, FINAL_NIGHT, ADAPT } from '../src/core.js';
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
// Pfade, die der Bot wählt (Standard B; PATH=a nimmt überall A)
const PATHS = { nachtlicht: 'b', lampe: 'a', kette: 'a', atem: 'b', waerme: 'b', tagebuch: 'b', leuchtturm: 'a', spieluhr: 'a', kerze: 'a', lavalampe: 'b', projektor: 'b', kuscheltier: 'a', wecker: 'b', traumfaenger: 'a', drohne: 'b', plasma: 'a', wunderkerze: 'b' };
if (process.env.PATH_ALL) for (const k in PATHS) PATHS[k] = process.env.PATH_ALL;
const ORDER = ['nachtlicht', 'nachtlicht', 'waerme', 'kette', 'atem', 'lampe', 'nachtlicht', 'kette', 'waerme', 'lampe'];
// Kluger Bot (Standard): folgt der Empfehlung der Nacht mit den jeweils guten Lichtern der Schadensart
const SMART = !process.env.OLDBOT;
const BEST = {
  licht: ['nachtlicht', 'projektor', 'nachtlicht', 'leuchtturm'],
  funken: ['wunderkerze', 'plasma', 'wecker', 'kette'],
  waerme: ['waerme', 'kerze', 'drohne', 'waerme'],
};
const CHARM_PRIO = ['sterne', 'socken', 'stein', 'werkzeug', 'spardose', 'kakao', 'kissen', 'teddy', 'kerze', 'spieluhr', 'lesezeichen'];

function botBuild(g, k) {
  const L = g.level;
  const want = () => {
    const invis = (g.preview || []).some(([, t]) => GHOSTS[t].invisible) && !g.towers.some((t) => t.type === 'tagebuch');
    if (invis) return 'tagebuch';
    if (SMART) {
      // Unsichtbare kommen diese Nacht: rechtzeitig Tagebücher (ab Nacht 6 zwei) dort, wo die Lichter stehen
      const diaries = g.towers.filter((t) => t.type === 'tagebuch').length;
      if ((g.themes || []).includes('dunkel') && g.towers.length >= 3 && diaries < (g.night >= 6 ? 2 : 1)) return 'tagebuch';
      const adv = g.advice || { good: [], bad: [] };
      if (k.i % 6 === 5) return 'atem';
      let d = adv.good.length ? adv.good[k.i % adv.good.length] : ['licht', 'funken', 'waerme'][k.i % 3];
      if (adv.bad.includes(d)) d = ['licht', 'funken', 'waerme'].find((x) => !adv.bad.includes(x));
      const list = BEST[d];
      return list[Math.floor(k.i / 2) % list.length];
    }
    let ty = ORDER[k.i % ORDER.length];
    // Themen-Nächte: wie ein Spieler, der der Empfehlung folgt (schwache Art meiden, empfohlene bevorzugen)
    if (!process.env.NOTHEME && g.advice) {
      const best = { licht: 'nachtlicht', funken: 'kette', waerme: 'waerme' };
      if (g.advice.bad.includes(TOWERS[ty].dtype) || (g.advice.good.length && k.i % 2 === 0)) ty = best[g.advice.good[k.i % Math.max(1, g.advice.good.length)] || 'funken'];
      if (g.advice.bad.includes(TOWERS[ty].dtype)) ty = 'atem';
    }
    return ty;
  };
  const flyers = (g.themes || []).includes('sturm') && g.night > 1;
  const place = (ty) => {
    const r = Math.min(6, towerStats(ty, 1).range);
    let best = null;
    for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (g.canBuild(x, y)) {
      let c = coverage(L, x, y, r);
      // Fliegende Geister kommen diese Nacht: auch ihre Luftlinie zählt (halb so viel)
      if (SMART && flyers) for (let sp = 0; sp < L.spawns.length; sp++) { const fr = g.flyRoute(sp); for (const [a, b] of fr.tiles) if ((a - x) ** 2 + (b - y) ** 2 <= r * r) c += 0.25 / L.spawns.length; }
      // Tagebuch dorthin, wo schon viele Lichter in Reichweite stehen (sonst sieht keiner die Unsichtbaren)
      if (SMART && ty === 'tagebuch') c *= 1 + g.towers.filter((t) => TOWERS[t.type].dtype && (t.x - x) ** 2 + (t.y - y) ** 2 <= r * r).length;
      if (!best || c > best[0]) best = [c, x, y];
    }
    return best && g.build(ty, best[1], best[2]);
  };
  const uc = (t) => g.upCost(t, t.path || PATHS[t.type]);
  for (let guard = 0; guard < 80; guard++) {
    const ty = want();
    const ups = g.towers.filter((t) => t.level < 4).sort((a, b) => a.level - b.level || uc(a) - uc(b));
    const up = ups.find((t) => g.mut >= uc(t)) || ups[0];
    const canUp = up && g.mut >= uc(up);
    const canBuild = g.mut >= g.costOf(ty) && !g.isLocked(ty);
    const wantBuild = g.towers.length < (SMART ? 4 + g.night : 4 + 2 * g.night) || ty === 'tagebuch' || !up;
    if (wantBuild && canBuild && place(ty)) { k.i++; continue; }
    if (canUp) { g.upgrade(up, PATHS[up.type]); continue; }
    if (canBuild && place(ty)) { k.i++; continue; }
    if (g.mut >= g.costOf('nachtlicht') && place('nachtlicht')) continue;
    if (!canBuild) k.i++;
    break;
  }
}

// Versuche zur mitwachsenden Geisterzahl: ADAPT_STEP, ADAPT_GAIN, REGRESS (Anteil, um den der Faktor zwischen Nächten Richtung 1 zurückgeht)
if (process.env.ADAPT_STEP) ADAPT.step = +process.env.ADAPT_STEP;
if (process.env.ADAPT_GAIN) ADAPT.gain = +process.env.ADAPT_GAIN;
const REGRESS = +(process.env.REGRESS || 0);
if (process.env.HPN) BALANCE.hpNight = +process.env.HPN;
if (process.env.HPW) BALANCE.hpWave = +process.env.HPW;
const res = [], DIFF = process.env.DIFF || 'normal', REACT = +(process.env.REACT ?? 4), N_END = Math.min(N, FINAL_NIGHT);
const sum = { reached: [], won: 0, lost: [], scale: [] };
for (let s = 0; s < SEEDS; s++) {
  let bonus = 0, scale = 1, line = [], scales = [], charms = [], prevRuhe = null, capUsed = 0;
  for (let n = 1; n <= N; n++) {
    const seed = 1234 + s * 977 + n * 31;
    const g = new Game(n, seed, bonus, { scale: process.env.NOADAPT ? 1 : scale, diff: DIFF, charms: SMART ? charms : [], prevRuhe: process.env.NORUHE ? null : prevRuhe, capUsed });
    const k = { i: 0 }, start = g.ruhe;
    while (g.state !== 'won' && g.state !== 'lost') {
      botBuild(g, k);
      g.startWave();
      if (process.env.NOADAPT) g.scale = 1;
      // Bot schaltet Handys nach REACT Sekunden stumm und sammelt Kleinigkeiten nach REACT Sekunden ein (wie ein Mensch, der kurz hinschaut)
      let t = 0;
      while (g.state === 'wave' && t < 3000) {
        g.step(1 / 30); t += 1 / 30;
        for (const p of g.phones.slice()) { p.age = (p.age || 0) + 1 / 30; if (p.age > REACT) g.dismissPhone(p); }
        if (SMART) {
          for (const sn of (g.snacks || []).slice()) { sn.age = (sn.age || 0) + 1 / 30; if (sn.age > REACT) g.collectSnack(sn); }
          if (g.canLight() && g.ghosts.some((h) => h.alive && h.left < 3)) g.useLight();
        }
      }
    }
    if (process.env.DBG) console.log(n, g.state, JSON.stringify(g.leakTypes), g.towers.map((t) => t.type.slice(0, 4) + t.level + (t.path || '')).join(' '), 'mut', Math.round(g.mut), 'ruhe', g.ruhe);
    if (g.state === 'lost') { line.push(`✗${n}(W${g.wave})`); sum.reached.push(n); break; }
    line.push(start - g.ruhe); sum.lost.push(start - g.ruhe);
    prevRuhe = g.ruhe; capUsed = g.capUsed;
    if (SMART) { const ch = charmChoices(n, seed, charms); charms = charms.concat(CHARM_PRIO.find((c) => ch.includes(c)) || ch[0]); }
    bonus = carryOver(g); scale = 1 + (g.scale - 1) * (1 - REGRESS); scales.push(g.scale.toFixed(2)); sum.scale.push(g.scale);
    if (n === N) { sum.reached.push(n + 1); if (n >= FINAL_NIGHT) sum.won++; }
  }
  res.push(line);
  console.log(`Seed ${s}: verlorene Ruhe je Nacht: ${line.join(' ')}   Geisterfaktor: ${scales.join(' ')}`);
}
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
console.log(`${DIFF}: ${SEEDS} Läufe, im Schnitt bis Nacht ${avg(sum.reached).toFixed(1)}, ${sum.won} von ${SEEDS} schaffen Nacht ${N_END}, Ø verlorene Ruhe pro geschaffter Nacht ${avg(sum.lost).toFixed(1)}, Ø Geisterfaktor ${avg(sum.scale).toFixed(2)}`);
if (process.env.MAPS) for (let n = 1; n <= N; n++) {
  const br = [];
  for (let s = 0; s < 200; s++) br.push(makeLevel(n, 1000 + s * 31 + n).branches);
  console.log(`Nacht ${n}: mehrere Wege in ${(br.filter((b) => b > 1).length / 2).toFixed(0)} %`);
}
