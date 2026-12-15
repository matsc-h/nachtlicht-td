// Prüft die Kartenerzeugung und spielt Nächte mit einem einfachen Bot durch.
// node tools/sim.mjs  [nächte]
import { makeLevel, Game, TOWERS, GROUND, carryOver } from '../src/core.js';
const N = +(process.argv[2] || 15);
let bonus = 0;
for (let n = 1; n <= N; n++) {
  const br = [], sp = [];
  for (let s = 0; s < 200; s++) { const L = makeLevel(n, 1000 + s * 31 + n); br.push(L.branches); sp.push(L.spawns.length); }
  const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
  const multi = br.filter((b) => b > 1).length / 2;
  // Bot: baut gleichmäßig neben den Weg, rüstet auf
  const g = new Game(n, 4242 + n, bonus);
  const L = g.level;
  const spots = [];
  for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (L.grid[y * L.W + x] === GROUND) {
    let near = 0; for (const ro of L.routes) for (const [a, b] of ro.tiles) if (Math.abs(a - x) + Math.abs(b - y) <= 2) near++;
    spots.push([near, x, y]);
  }
  spots.sort((a, b) => b[0] - a[0]);
  const types = ['nachtlicht', 'atem', 'nachtlicht', 'kette', 'lampe', 'nachtlicht', 'kette', 'lampe'];
  let k = 0;
  while (g.state !== 'won' && g.state !== 'lost') {
    for (;;) {
      const ty = types[k % types.length];
      const up = g.towers.find((t) => t.level < 4);
      if (g.mut >= TOWERS[ty].cost && k < spots.length) { g.build(ty, spots[k][1], spots[k][2]); k++; continue; }
      if (up && g.towers.length >= 6 && g.upgrade(up)) continue;
      break;
    }
    g.startWave();
    let t = 0; while (g.state === 'wave' && t < 2000) { g.step(1 / 30); t += 1 / 30; }
  }
  bonus = g.state === 'won' ? carryOver(g) : 0;
  console.log(`Nacht ${String(n).padStart(2)}: Karte ${L.W}x${L.H}, Wege Ø${avg(br)} (mehrere: ${multi}%), Eingänge Ø${avg(sp)} | Bot: ${g.state} Welle ${g.wave}/${g.waves} Ruhe ${g.ruhe} Türme ${g.towers.length} Mitnahme ${bonus}`);
}
