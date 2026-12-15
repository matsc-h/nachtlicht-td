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
