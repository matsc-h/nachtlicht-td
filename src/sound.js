// Kleine erzeugte Klänge über WebAudio, keine Dateien.
let ctx = null, master = null;
let muted = false;
try { muted = localStorage.getItem('nachtlicht-mute') === '1'; } catch (e) { /* kein Speicher */ }
const lastAt = {};

function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = 0.25;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', vol = 0.3, slide = 0, delay = 0 } = {}) {
  const c = ac(); if (!c) return;
  const t0 = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.02);
}

const SOUNDS = {
  shot: () => tone(880 + Math.random() * 120, 0.06, { type: 'triangle', vol: 0.05 }),
  beam: () => tone(1300, 0.18, { type: 'sawtooth', vol: 0.04, slide: 0.5 }),
  chain: () => tone(1600 + Math.random() * 300, 0.08, { type: 'square', vol: 0.025 }),
  pop: () => tone(520 + Math.random() * 200, 0.16, { vol: 0.08, slide: 2.2 }),
  leak: () => { tone(110, 0.5, { type: 'sawtooth', vol: 0.12, slide: 0.6 }); tone(70, 0.35, { vol: 0.2, delay: 0.05 }); },
  build: () => { tone(440, 0.08, { type: 'triangle', vol: 0.1 }); tone(660, 0.12, { type: 'triangle', vol: 0.1, delay: 0.06 }); },
  sell: () => tone(660, 0.18, { type: 'triangle', vol: 0.08, slide: 0.5 }),
  no: () => tone(160, 0.12, { type: 'square', vol: 0.05 }),
  start: () => { tone(220, 0.5, { vol: 0.08, slide: 1.5 }); },
  wave: () => [523, 659, 784].forEach((f, i) => tone(f, 0.25, { type: 'triangle', vol: 0.07, delay: i * 0.09 })),
  boss: () => { tone(55, 1.4, { type: 'sawtooth', vol: 0.12, slide: 0.8 }); tone(58, 1.4, { type: 'sawtooth', vol: 0.1, slide: 0.8 }); },
  win: () => [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.5, { type: 'triangle', vol: 0.08, delay: i * 0.12 })),
  phone: () => { tone(1320, 0.07, { type: 'square', vol: 0.04 }); tone(1320, 0.07, { type: 'square', vol: 0.04, delay: 0.12 }); },
  ping: () => { tone(1760, 0.05, { type: 'sine', vol: 0.035 }); tone(2200, 0.06, { type: 'sine', vol: 0.03, delay: 0.07 }); },
  alarm: () => { for (let i = 0; i < 4; i++) tone(i % 2 ? 1046 : 1318, 0.09, { type: 'square', vol: 0.035, delay: i * 0.11 }); },
  phoneOff: () => tone(500, 0.08, { type: 'triangle', vol: 0.06, slide: 0.6 }),
  light: () => { tone(1800, 0.03, { type: 'square', vol: 0.06 }); tone(260, 0.6, { vol: 0.08, slide: 1.4, delay: 0.03 }); },
  gold: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.18, { type: 'triangle', vol: 0.07, delay: i * 0.05 })),
  heart: () => { tone(60, 0.12, { vol: 0.25, slide: 0.7 }); tone(55, 0.12, { vol: 0.18, slide: 0.7, delay: 0.18 }); },
  thunder: () => { tone(45, 1.6, { type: 'sawtooth', vol: 0.06, slide: 0.6 }); tone(70, 0.9, { type: 'square', vol: 0.03, slide: 0.5, delay: 0.1 }); },
  charm: () => [659, 784, 1046].forEach((f, i) => tone(f, 0.3, { type: 'sine', vol: 0.08, delay: i * 0.08 })),
  ach: () => [523, 784, 1046, 1318].forEach((f, i) => tone(f, 0.22, { type: 'triangle', vol: 0.07, delay: i * 0.07 })),
  clear: () => tone(300, 0.2, { type: 'triangle', vol: 0.08, slide: 1.8 }),
  // neue Türme
  lullaby: () => [784, 659, 587, 523].forEach((f, i) => tone(f, 0.22, { type: 'sine', vol: 0.05, delay: i * 0.13 })),
  ring: () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 2093 : 2349, 0.05, { type: 'square', vol: 0.025, delay: i * 0.05 }); },
  boom: () => { tone(90 + Math.random() * 30, 0.25, { type: 'sawtooth', vol: 0.07, slide: 0.4 }); tone(400, 0.08, { vol: 0.05, slide: 0.3 }); },
  blub: () => tone(240 + Math.random() * 60, 0.12, { vol: 0.05, slide: 1.8 }),
  catch: () => [523, 698, 880].forEach((f, i) => tone(f, 0.2, { type: 'sine', vol: 0.06, delay: i * 0.06 })),
  star: () => tone(2600, 0.3, { type: 'sine', vol: 0.04, slide: 0.3 }),
  buzz: () => tone(180 + Math.random() * 40, 0.08, { type: 'sawtooth', vol: 0.02 }),
  lose: () => [300, 240, 190, 150].forEach((f, i) => tone(f, 0.45, { type: 'sawtooth', vol: 0.06, delay: i * 0.18 })),
};

export function sfx(name) {
  if (muted) return;
  const now = performance.now();
  // gleiche Geräusche nicht öfter als alle 45 ms, sonst wird es bei Tempo ×3 zu laut
  if (now - (lastAt[name] || 0) < 45) return;
  lastAt[name] = now;
  try { SOUNDS[name]?.(); } catch (e) { /* kein Ton ist auch okay */ }
}
export function setMuted(m) {
  muted = m;
  try { localStorage.setItem('nachtlicht-mute', m ? '1' : '0'); } catch (e) { /* kein Speicher */ }
}
export const isMuted = () => muted;

// Bei wenig Ruhe klingt alles dumpfer (Tiefpass vor dem Ausgang)
let muffle = null, muffled = false;
export function setMuffle(on) {
  if (on === muffled || !ctx) return;
  muffled = on;
  if (!muffle) { muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.frequency.value = 20000; master.disconnect(); master.connect(muffle); muffle.connect(ctx.destination); }
  muffle.frequency.setTargetAtTime(on ? 900 : 20000, ctx.currentTime, 0.4);
}
