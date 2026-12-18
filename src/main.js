// Nachtlicht – Darstellung (three.js) und Bedienung. Die Regeln stehen in core.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, AmbientLight,
  BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, LatheGeometry, PlaneGeometry, RingGeometry, ConeGeometry, CircleGeometry,
  MeshStandardMaterial, MeshBasicMaterial, Mesh, Group, InstancedMesh, Object3D, Vector2, Vector3, Raycaster, Plane,
  CanvasTexture, AdditiveBlending, DoubleSide, SRGBColorSpace, PCFShadowMap, BufferGeometry, Float32BufferAttribute,
  LineBasicMaterial, Line, MathUtils, Points, PointsMaterial, Box3,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Game, FINAL_NIGHT, DUP_COST, THEMES, themeGhosts, TOWERS, TOWER_ORDER, DTYPES, GHOSTS, WHISPERS, GHOST_WHISPERS, makeWave, waveBonus, MAX_LEVEL, GROUND, PATH, CLUTTER, towerStats, upgradeCost, sellValue, carryOver, rng,
  WEATHER, EVENTS, CHARMS, PHONES, PHONE_R, SNACKS, SNACK_LIFE, snackMut, RULES, isBossNight, DIFFS, DIFF_ORDER, RARITY, TILE_STATS, charmChoices, weekSeed, nightWaves,
} from './core.js';
import { sfx, setMuted, isMuted, setMuffle } from './sound.js';
import { enabled as lbEnabled, topScores, submitScore, liveScore, liveReady, ownScore, topWeek, CONFIG as LB, newCode, cleanCode, showCode, cloudSave, cloudLoad } from './leaderboard.js';
import { CHANGELOG, LATEST } from './changelog.js';
import { t as tr, setLang, lang, locale, detectLang, applyStatic, LANGS, ach, ACH_ORDER } from './i18n.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'nachtlicht-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { /* ohne Speicher spielen */ }
const save = Object.assign({ best: 0, night: 1, bonus: 0, auto: false, info: true, seenTypes: [], finished: false, total: { killed: 0, leaked: 0 }, charms: [], ach: {}, life: { killed: 0, gold: 0, phones: 0 } }, saved);
setLang(save.lang || detectLang());
const store = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* egal */ } scheduleCloud(); };
// Spielstand-Code: Sobald man sich einen Code geholt hat, geht jede Änderung (gesammelt alle paar Sekunden) an Supabase
let cloudT = 0, cloudAt = '';
const stamp = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`; };
function scheduleCloud(now) {
  if (!save.cloud || !lbEnabled()) return;
  clearTimeout(cloudT);
  cloudT = setTimeout(async () => {
    try { await cloudSave(save.cloud, save); cloudAt = stamp(); } catch (e) { cloudAt = ''; }
    const el = document.getElementById('cloudStatus'); if (el) el.textContent = cloudAt ? tr('codeSynced', { t: cloudAt }) : tr('lbUnreachable');
  }, now ? 50 : 3000);
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- three.js Grundgerüst
// Einfache Grafik (⚙): ohne Schatten, volle Pixel statt Retina, weniger Partikel, kein Regen und keine Irrlichter.
// Kantenglättung lässt sich nur beim Start festlegen, sie greift also ab dem nächsten Laden.
const renderer = new WebGLRenderer({ antialias: !save.low, powerPreference: 'high-performance' });
renderer.setPixelRatio(save.low ? 1 : Math.min(2, devicePixelRatio));
renderer.outputColorSpace = SRGBColorSpace;
renderer.shadowMap.enabled = !save.low;
renderer.shadowMap.type = PCFShadowMap;
// Die Schattenkarte wird nur neu gezeichnet, wenn sich etwas Schattenwerfendes ändert (Türme, Wände, Kram),
// sonst kostet sie jedes Bild noch einmal alle Draw-Calls.
renderer.shadowMap.autoUpdate = false;
let shadowDirty = true, shadowT = 0, shadowSig = '';
const dirtyShadow = () => { shadowDirty = true; };
renderer.domElement.id = 'view';
document.body.prepend(renderer.domElement);

const scene = new Scene();
scene.background = new Color(0x080b16);
scene.fog = new Fog(0x080b16, 18, 42);
const camera = new PerspectiveCamera(45, 1, 0.1, 200);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = 1.25;
controls.minDistance = 6;
controls.maxDistance = 40;
controls.mouseButtons = { LEFT: 0, MIDDLE: 1, RIGHT: 2 }; // drehen, zoomen, schieben

// Grundhelligkeit (v1.0.4 einen Tick heller)
const HEMI = 1.08, AMB = 0.78;
const hemi = new HemisphereLight(0x6a7cc9, 0x120c1c, HEMI);
const amb = new AmbientLight(0x222244, AMB);
scene.add(hemi, amb);
const moon = new DirectionalLight(0xaab8ff, 1.85);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.bias = -0.0008;
scene.add(moon, moon.target);

const isTouch = matchMedia('(pointer: coarse)').matches;
const isSmall = () => innerWidth <= 760 || innerHeight <= 500;
function resize() {
  document.documentElement.style.setProperty('--hdr', document.querySelector('header').offsetHeight + 'px');
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  viewOffset();
  if (typeof game !== 'undefined' && game) fitCamera();
}
// Kamera so stellen, dass das ganze Zimmer zu sehen ist. Im Hochformat von der Seite, damit die lange Seite
// der Karte von oben nach unten läuft und das Handy ausgenutzt wird.
function fitCamera() {
  // Nur der Teil neben dem Kaufmenü zählt
  const L = game.level, aspect = camera.aspect * (1 - sideW() / innerWidth);
  const portrait = aspect < 0.85;
  const across = (portrait ? L.H : L.W) + 2, deep = (portrait ? L.W : L.H) + 2;
  const v = MathUtils.degToRad(camera.fov / 2), hz = Math.atan(Math.tan(v) * aspect);
  let dist = Math.max((across / 2) / Math.tan(hz), (deep / 2) * 0.9 / Math.tan(v)) + deep * (portrait ? 0.1 : 0.25);
  if (isSmall()) dist *= portrait ? 1.0 : innerHeight <= 500 ? 1.25 : 1.12; // Platz für die Leisten oben und unten
  const dir = portrait ? new Vector3(0.62, 0.78, 0) : new Vector3(0, 0.8, 0.6);
  controls.target.set(portrait ? 0.4 : 0, 0, portrait ? 0 : 0.5); camShift.set(0, 0, 0); camNudge = null;
  camera.position.copy(controls.target).addScaledVector(dir.normalize(), dist);
  controls.maxDistance = Math.max(40, dist * 1.6);
  const fogMul = game.weather === 'nebel' ? 0.8 : 1;
  scene.fog.near = dist * 0.7 * fogMul; scene.fog.far = dist * 1.9 * fogMul;
  controls.update();
}
addEventListener('resize', resize);
resize();

// Weicher Lichtfleck als Textur (für Lichtkegel am Boden)
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
})();
const glowMat = (color, opacity = 0.5) => new MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false });
const planeGeo = new PlaneGeometry(1, 1);
const std = (color, extra = {}) => new MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });

// ---------------------------------------------------------------- Zustand
let game = null, world = null, W2 = 0, H2 = 0;
let speed = 1, paused = false, buildType = null, selected = null;
let camNudge = null, camShift = new Vector3(); // Kamera-Schub fürs Panel auf dem Handy (siehe nudgeCam)
const ghostViews = new Map(), towerViews = new Map(), fx = [], clutterViews = new Map(), phoneViews = new Map(), snackViews = new Map();
let rain = null, thunderT = 6, flashT = 0;
let wisps = null, hover = null, rangeRing = null, hugTiles = null, pathHi = null, pathHiKey = '', pathNew = null, pathNewKey = '', upRing = null, upFill = null, bedView = null, clock = 0;
const toWorld = (x, y, h = 0) => new Vector3(x - W2, h, y - H2);

// ---------------------------------------------------------------- Welt bauen
function buildWorld() {
  if (world) { scene.remove(world); world.traverse((o) => { if (o.geometry && o.geometry !== planeGeo) o.geometry.dispose(); }); }
  ghostViews.clear(); towerViews.clear(); clutterViews.clear(); phoneViews.clear(); snackViews.clear(); fx.length = 0;
  world = new Group();
  scene.add(world);
  const L = game.level;
  W2 = (L.W - 1) / 2; H2 = (L.H - 1) / 2;
  const r = rng(L.seed);

  // Boden: Teppich unter allem
  const rug = new Mesh(new BoxGeometry(L.W + 3, 0.2, L.H + 3), std(0x141a2c));
  rug.position.y = -0.42; rug.receiveShadow = true; world.add(rug);

  const ground = [], path = [];
  for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
    const v = L.grid[y * L.W + x];
    (v === GROUND || v === CLUTTER ? ground : path).push([x, y, v]);
  }
  const dummy = new Object3D();
  // Sockel der bebaubaren Felder (bilden die Kanten zum tieferliegenden Weg), oben drauf liegt der Fußboden
  const gMesh = new InstancedMesh(new BoxGeometry(1, 0.32, 1), std(0x3a2a22), ground.length);
  ground.forEach(([x, y], i) => {
    dummy.position.copy(toWorld(x, y, -0.165)); dummy.updateMatrix();
    gMesh.setMatrixAt(i, dummy.matrix);
  });
  gMesh.receiveShadow = true; world.add(gMesh);
  const floor = new Mesh(new PlaneGeometry(L.W, L.H), new MeshStandardMaterial({ map: floorTexture(L, r), roughness: 0.8, metalness: 0, alphaTest: 0.5 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.001, 0); floor.receiveShadow = true; world.add(floor);
  buildWalls(L, r);
  const pMesh = new InstancedMesh(new BoxGeometry(1, 0.12, 1), std(0x7a6f9e, { emissive: 0x2a1f45 }), path.length);
  path.forEach(([x, y], i) => {
    dummy.position.copy(toWorld(x, y, -0.3)); dummy.updateMatrix();
    pMesh.setMatrixAt(i, dummy.matrix);
    pMesh.setColorAt(i, new Color(0x7a6f9e).multiplyScalar(0.9 + r() * 0.15));
  });
  pMesh.receiveShadow = true; world.add(pMesh);

  // Kram am Rand: Bücher, Bauklötze, Socken – damit es nach Zimmer aussieht
  const junkCols = [0x7a4b5c, 0x3f6d7a, 0x8a7a4a, 0x4b4f7a, 0x6a3f3f];
  for (let i = 0; i < 26; i++) {
    const side = Math.floor(r() * 4);
    const x = side < 2 ? -1.4 + r() * (L.W + 1.8) : side === 2 ? -1.5 : L.W + 0.5;
    const y = side >= 2 ? -1.4 + r() * (L.H + 1.8) : side === 0 ? -1.5 : L.H + 0.5;
    const h = 0.12 + r() * 0.3;
    const m = new Mesh(new BoxGeometry(0.3 + r() * 0.5, h, 0.3 + r() * 0.4), std(junkCols[i % 5]));
    m.position.copy(toWorld(x, y, -0.32 + h / 2)); m.rotation.y = r() * 3; m.castShadow = true;
    world.add(m);
  }

  // Kram auf unbebaubaren Feldern
  for (const c of L.clutter) {
    const m = makeClutter(c);
    m.position.copy(toWorld(c.x, c.y, 0));
    m.rotation.y = c.rot;
    m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    world.add(m);
    clutterViews.set(c.x + ',' + c.y, m);
  }
  // Regen (nur bei Regenwetter)
  rain = null;
  if (game.weather === 'regen' && !reduceMotion) {
    const n = 700, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (r() - 0.5) * (L.W + 4); pos[i * 3 + 1] = r() * 9; pos[i * 3 + 2] = (r() - 0.5) * (L.H + 4); }
    const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
    rain = new Points(geo, new PointsMaterial({ color: 0x9fb8ff, size: 0.06, transparent: true, opacity: 0.55, depthWrite: false }));
    rain.visible = !save.low;
    world.add(rain);
  }
  moon.intensity = game.weather === 'vollmond' ? 2.85 : game.weather === 'nebel' ? 1.5 : 1.85;
  // Nebel ist graublau statt fast schwarz, damit er nach Dunst aussieht und nicht alles verdunkelt
  const fogCol = game.weather === 'nebel' ? 0x1e2438 : 0x080b16;
  scene.fog.color.setHex(fogCol); scene.background.setHex(fogCol);

  // Eingänge: Schränke mit Spalt, aus dem es violett leuchtet
  L.spawns.forEach(([x, y]) => {
    const g = new Group();
    const body = new Mesh(new BoxGeometry(0.9, 1.5, 0.55), std(0x2a2030));
    body.position.y = 0.45; body.castShadow = true; g.add(body);
    const slit = new Mesh(new BoxGeometry(0.06, 1.2, 0.58), new MeshBasicMaterial({ color: 0xb48cff }));
    slit.position.y = 0.45; g.add(slit);
    const glow = new Mesh(planeGeo, glowMat(0x9b6bff, 0.9));
    glow.rotation.x = -Math.PI / 2; glow.scale.setScalar(2.2); glow.position.y = -0.22; g.add(glow);
    g.position.copy(toWorld(x, y, 0));
    // Tür zeigt ins Zimmer
    if (x === 0) g.rotation.y = Math.PI / 2; else if (y === 0) g.rotation.y = 0; else g.rotation.y = Math.PI;
    if (x === 0) g.position.x -= 0.2; else if (y === 0) g.position.z -= 0.2; else g.position.z += 0.2;
    world.add(g);
  });

  // Ziel: das Bett
  {
    const [x, y] = L.goal;
    const g = new Group();
    const frame = new Mesh(new BoxGeometry(1.5, 0.3, 1.1), std(0x6e5641)); frame.position.y = -0.05;
    const mattress = new Mesh(new BoxGeometry(1.4, 0.2, 1.0), std(0xdfe4ea)); mattress.position.y = 0.2;
    const blanket = new Mesh(new BoxGeometry(0.95, 0.24, 1.04), std(0x3d6ea8)); blanket.position.set(-0.25, 0.24, 0);
    const pillow = new Mesh(new BoxGeometry(0.32, 0.14, 0.75), std(0xf6f2ea)); pillow.position.set(0.5, 0.36, 0);
    const head = new Mesh(new BoxGeometry(0.12, 0.8, 1.1), std(0x6e5641)); head.position.set(0.74, 0.25, 0);
    const bear = new Mesh(new SphereGeometry(0.13, 16, 12), std(0xb07a4a)); bear.position.set(0.2, 0.42, 0.25);
    for (const m of [frame, mattress, blanket, pillow, head, bear]) { m.castShadow = true; m.receiveShadow = true; g.add(m); }
    const glow = new Mesh(planeGeo, glowMat(0xffd28a, 0.55)); glow.rotation.x = -Math.PI / 2; glow.scale.setScalar(3.2); glow.position.y = -0.22;
    g.add(glow);
    g.position.copy(toWorld(x, y, 0)); g.position.x += 0.35;
    world.add(g);
    bedView = { g, glow, shake: 0 };
  }

  // Irrlichter, die alle Wege entlangfließen: zeigt Verzweigungen schon vor der Welle
  const count = L.routes.length * 6;
  wisps = new InstancedMesh(new SphereGeometry(0.06, 8, 6), new MeshBasicMaterial({ color: 0xc8a8ff, transparent: true, opacity: 0.8 }), count);
  wisps.userData.items = [];
  L.routes.forEach((ro) => { for (let i = 0; i < 6; i++) wisps.userData.items.push({ ro, d: (i / 6) * ro.len }); });
  wisps.visible = !save.low;
  world.add(wisps);

  // Markierung unter dem Mauszeiger und Reichweitenring
  hover = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0.35, depthWrite: false }));
  hover.rotation.x = -Math.PI / 2; hover.scale.setScalar(0.96); hover.visible = false; world.add(hover);
  rangeRing = new Mesh(new RingGeometry(0.96, 1, 64), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: DoubleSide, depthWrite: false }));
  rangeRing.rotation.x = -Math.PI / 2; rangeRing.visible = false; world.add(rangeRing);
  hugTiles = new InstancedMesh(new PlaneGeometry(0.92, 0.92), new MeshBasicMaterial({ color: 0xffb98a, transparent: true, opacity: 0.3, depthWrite: false, side: DoubleSide }), 8);
  hugTiles.visible = false; hugTiles.renderOrder = 2; world.add(hugTiles);
  pathHi = new InstancedMesh(new PlaneGeometry(0.98, 0.98), new MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.18, depthWrite: false, side: DoubleSide }), 400);
  pathHi.count = 0; pathHi.visible = false; pathHi.renderOrder = 1; world.add(pathHi); pathHiKey = '';
  pathNew = new InstancedMesh(new PlaneGeometry(0.98, 0.98), new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0.4, depthWrite: false, side: DoubleSide }), 200);
  pathNew.count = 0; pathNew.visible = false; pathNew.renderOrder = 2; world.add(pathNew); pathNewKey = '';
  // Vorschau der Reichweite nach dem Verbessern: Ring plus zarte Fläche
  upRing = new Mesh(new RingGeometry(0.94, 1, 64), new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0.7, side: DoubleSide, depthWrite: false }));
  upRing.rotation.x = -Math.PI / 2; upRing.visible = false; world.add(upRing);
  upFill = new Mesh(new CircleGeometry(1, 64), new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0.08, side: DoubleSide, depthWrite: false }));
  upFill.rotation.x = -Math.PI / 2; upFill.visible = false; world.add(upFill);

  // Kamera und Mondlicht an die Kartengröße anpassen
  const span = Math.max(L.W, L.H * 1.4);
  fitCamera();
  moon.position.set(-L.W * 0.4, 14, -L.H * 0.6);
  const sc = moon.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 50;
  sc.updateProjectionMatrix();
}

// ---------------------------------------------------------------- Fußboden und Wände
// Ein Bild für den ganzen Boden: Holzdielen, ein paar zufällige Teppiche und ein feines Raster, damit man
// die Felder zum Bauen noch erkennt. Wegfelder bleiben durchsichtig (dort sieht man den tieferen Weg).
const RUG_COLS = [['#7a3b4c', '#c98a6a'], ['#2f5170', '#9fc0d8'], ['#4f6b45', '#d8c98a'], ['#6e5a2f', '#e0c890'], ['#54407a', '#c9a8ff'], ['#7a4a2a', '#e8b07a']];
function floorTexture(L, r) {
  const T = 64, cv = document.createElement('canvas');
  cv.width = L.W * T; cv.height = L.H * T;
  const c = cv.getContext('2d');
  // Dielen: lange Bretter quer, versetzte Stöße, leicht unterschiedliche Töne
  const boardH = T / 3;
  for (let y = 0; y < cv.height; y += boardH) {
    let x = -r() * T * 3;
    while (x < cv.width) {
      const len = T * (2 + r() * 3), l = 30 + r() * 10, h = 22 + r() * 8;
      c.fillStyle = `hsl(${h},${32 + r() * 10}%,${l}%)`;
      c.fillRect(x, y, len, boardH);
      c.strokeStyle = 'rgba(30,18,10,.18)'; c.lineWidth = 1;
      for (let k = 0; k < 3; k++) { const yy = y + 3 + r() * (boardH - 6); c.beginPath(); c.moveTo(x, yy); c.bezierCurveTo(x + len * 0.3, yy + 2, x + len * 0.6, yy - 2, x + len, yy + r() * 2); c.stroke(); }
      c.fillStyle = 'rgba(20,12,6,.55)'; c.fillRect(x, y, 2, boardH);
      x += len;
    }
    c.fillStyle = 'rgba(20,12,6,.5)'; c.fillRect(0, y, cv.width, 1.5);
  }
  // Teppiche
  const n = 2 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const w = (3 + Math.floor(r() * 4)) * T, h = (2 + Math.floor(r() * 3)) * T;
    const x = Math.floor(r() * (L.W * T - w)), y = Math.floor(r() * (L.H * T - h));
    const [a, b] = RUG_COLS[Math.floor(r() * RUG_COLS.length)], kind = Math.floor(r() * 3), round = r() < 0.35;
    c.save();
    c.beginPath();
    if (round) c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); else c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = a; c.fillRect(x, y, w, h);
    c.fillStyle = b;
    if (kind === 0) { for (let k = 0; k < w; k += 18) c.fillRect(x + k, y, 6, h); } // Streifen
    else if (kind === 1) { for (let yy = y + 14; yy < y + h; yy += 28) for (let xx = x + 14 + ((yy / 28) % 2) * 14; xx < x + w; xx += 28) { c.beginPath(); c.moveTo(xx, yy - 8); c.lineTo(xx + 8, yy); c.lineTo(xx, yy + 8); c.lineTo(xx - 8, yy); c.fill(); } } // Rauten
    else { c.globalAlpha = 0.5; for (let k = 0; k < 40; k++) { c.beginPath(); c.arc(x + r() * w, y + r() * h, 3 + r() * 6, 0, Math.PI * 2); c.fill(); } c.globalAlpha = 1; } // Tupfen
    // Rand
    c.strokeStyle = b; c.lineWidth = 7; c.globalAlpha = 0.9;
    c.beginPath(); if (round) c.ellipse(x + w / 2, y + h / 2, w / 2 - 10, h / 2 - 10, 0, 0, Math.PI * 2); else c.rect(x + 10, y + 10, w - 20, h - 20); c.stroke();
    c.globalAlpha = 1;
    // etwas Flor
    for (let k = 0; k < w * h / 60; k++) { c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; c.fillRect(x + r() * w, y + r() * h, 2, 2); }
    c.restore();
  }
  // feines Raster für die Felder
  c.strokeStyle = 'rgba(10,8,20,.32)'; c.lineWidth = 1.5;
  for (let x = 0; x <= L.W; x++) { c.beginPath(); c.moveTo(x * T, 0); c.lineTo(x * T, cv.height); c.stroke(); }
  for (let y = 0; y <= L.H; y++) { c.beginPath(); c.moveTo(0, y * T); c.lineTo(cv.width, y * T); c.stroke(); }
  // Weg ausschneiden
  for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
    const v = L.grid[y * L.W + x];
    if (v !== GROUND && v !== CLUTTER) c.clearRect(x * T, y * T, T, T);
  }
  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

// Wände rundum. Die Wände zwischen Kamera und Zimmer werden flach (nur Sockel), die anderen stehen ganz,
// so sieht man ins Zimmer wie in ein Puppenhaus.
let walls = [];
const WALL_H = 2.8;
function wallpaper(r) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const c = cv.getContext('2d');
  const hue = [220, 260, 160, 20][Math.floor(r() * 4)];
  c.fillStyle = `hsl(${hue},22%,26%)`; c.fillRect(0, 0, 256, 256);
  c.fillStyle = `hsla(${hue},25%,36%,.6)`;
  for (let x = 0; x < 256; x += 32) c.fillRect(x, 0, 10, 256);
  c.fillStyle = `hsla(${hue},30%,50%,.25)`;
  for (let y = 16; y < 256; y += 48) for (let x = 21; x < 256; x += 32) { c.beginPath(); c.arc(x, y + ((x / 32) % 2) * 24, 4, 0, Math.PI * 2); c.fill(); }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = 1000; // RepeatWrapping
  return t;
}
function buildWalls(L, r) {
  walls = [];
  const tex = wallpaper(r);
  const W = L.W + 3, H = L.H + 3, th = 0.18;
  const sides = [
    { n: new Vector3(0, 0, -1), len: W, pos: new Vector3(0, 0, -H / 2), rot: 0 },
    { n: new Vector3(0, 0, 1), len: W, pos: new Vector3(0, 0, H / 2), rot: Math.PI },
    { n: new Vector3(-1, 0, 0), len: H, pos: new Vector3(-W / 2, 0, 0), rot: Math.PI / 2 },
    { n: new Vector3(1, 0, 0), len: H, pos: new Vector3(W / 2, 0, 0), rot: -Math.PI / 2 },
  ];
  const winSide = Math.floor(r() * 4);
  sides.forEach((sd, i) => {
    const g = new Group(); g.position.copy(sd.pos); g.position.y = -0.32; g.rotation.y = sd.rot;
    const t = tex.clone(); t.needsUpdate = true; t.repeat.set(sd.len / 1.6, WALL_H / 1.6);
    const wallMat = new MeshStandardMaterial({ map: t, roughness: 0.95 });
    const body = new Mesh(new BoxGeometry(sd.len + th, WALL_H, th), wallMat);
    body.position.y = WALL_H / 2; body.receiveShadow = true; g.add(body);
    const base = new Mesh(new BoxGeometry(sd.len + th + 0.02, 0.22, th + 0.06), std(0xd8d0c0)); base.position.y = 0.11; g.add(base);
    const decor = new Group(); g.add(decor);
    // Fenster mit Mondlicht auf einer Wand, sonst Bilderrahmen oder Poster
    if (i === winSide) {
      const fw = Math.min(2.6, sd.len * 0.3), fx = (r() - 0.5) * (sd.len - fw - 2);
      const pane = new Mesh(planeGeo, new MeshBasicMaterial({ color: game.weather === 'gewitter' || game.weather === 'regen' ? 0x2a3550 : 0x34477a })); pane.scale.set(fw, 1.3, 1); pane.position.set(fx, 1.6, th / 2 + 0.01); decor.add(pane);
      const moonD = new Mesh(new SphereGeometry(0.16, 16, 10), new MeshBasicMaterial({ color: 0xf4f0d8 })); moonD.position.set(fx + fw * 0.25, 1.85, th / 2 + 0.02); moonD.scale.z = 0.2; decor.add(moonD);
      const glow = new Mesh(planeGeo, glowMat(0xaab8ff, 0.35)); glow.scale.set(fw * 1.8, 2.4, 1); glow.position.set(fx, 1.6, th / 2 + 0.03); decor.add(glow);
      const frameMat = std(0xe8e2d4);
      for (const [w, h, x, y] of [[fw + 0.16, 0.08, 0, 0.69], [fw + 0.16, 0.12, 0, -0.69], [0.08, 1.4, -fw / 2 - 0.04, 0], [0.08, 1.4, fw / 2 + 0.04, 0], [0.05, 1.3, 0, 0]]) {
        const f = new Mesh(new BoxGeometry(w, h, 0.08), frameMat); f.position.set(fx + x, 1.6 + y, th / 2 + 0.04); decor.add(f);
      }
      const sill = new Mesh(new BoxGeometry(fw + 0.4, 0.06, 0.22), frameMat); sill.position.set(fx, 0.9, th / 2 + 0.1); decor.add(sill);
    } else {
      const k = 1 + Math.floor(r() * 2);
      for (let j = 0; j < k; j++) {
        const fw = 0.5 + r() * 0.6, fh = 0.4 + r() * 0.5, fx = (r() - 0.5) * (sd.len - 3);
        const frame = new Mesh(new BoxGeometry(fw + 0.1, fh + 0.1, 0.05), std(r() < 0.5 ? 0x2a1d14 : 0xbfa77a)); frame.position.set(fx, 1.5 + r() * 0.5, th / 2 + 0.025); decor.add(frame);
        const pic = new Mesh(planeGeo, std(new Color().setHSL(r(), 0.35, 0.35))); pic.scale.set(fw, fh, 1); pic.position.copy(frame.position).setZ(th / 2 + 0.052); decor.add(pic);
      }
    }
    decor.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    world.add(g);
    walls.push({ g, body, decor, n: sd.n, h: 1 });
  });
}
function updateWalls(dt) {
  const cam = camera.position.clone().sub(controls.target).setY(0).normalize();
  for (const w of walls) {
    // Wand zeigt zur Kamera: flach machen, damit sie nichts verdeckt
    const front = w.n.dot(cam) > 0.25;
    const target = front ? 0.12 : 1;
    if (Math.abs(target - w.h) < 0.002) continue;
    w.h += (target - w.h) * Math.min(1, dt * 6);
    shadowDirty = true;
    w.body.scale.y = w.h; w.body.position.y = (WALL_H * w.h) / 2;
    w.decor.visible = w.h > 0.8;
  }
}

// ---------------------------------------------------------------- Kram (unbebaubar)
const clothCols = [0x8a4b5c, 0x3f6d7a, 0x6a7a3a, 0x4b4f9a, 0x9a6a3a, 0x777777, 0xb0a090];
const blob = new SphereGeometry(0.5, 14, 10);
function makeClutter(c) {
  const g = new Group();
  const col = (i) => clothCols[Math.floor(c.v * 97 + i * 3) % clothCols.length];
  const add = (geo, color, sx, sy, sz, x, y, z, ry = 0, rz = 0) => {
    const m = new Mesh(geo, std(color)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.set(0, ry, rz); g.add(m); return m;
  };
  if (c.kind === 'socken') {
    // zwei dreckige Socken und ein Hauch Mief
    for (const [i, x, z, r] of [[0, -0.12, 0.05, 0.4], [1, 0.14, -0.1, -0.9]]) {
      const sock = new Group(); sock.position.set(x, 0, z); sock.rotation.y = r; g.add(sock);
      const leg = new Mesh(new CylinderGeometry(0.07, 0.07, 0.34, 10), std(col(i))); leg.rotation.z = Math.PI / 2; leg.position.y = 0.07; sock.add(leg);
      const foot = new Mesh(new CylinderGeometry(0.075, 0.075, 0.18, 10), std(col(i))); foot.position.set(0.2, 0.07, 0.07); foot.rotation.x = Math.PI / 2; sock.add(foot);
      const toe = new Mesh(new SphereGeometry(0.078, 10, 8), std(0x5a4a3a)); toe.position.set(0.2, 0.07, 0.16); sock.add(toe);
    }
    const mief = new Mesh(blob, new MeshBasicMaterial({ color: 0x9adf6a, transparent: true, opacity: 0.12, depthWrite: false }));
    mief.scale.set(0.5, 0.3, 0.5); mief.position.y = 0.35; g.add(mief);
  } else if (c.kind === 'waesche') {
    // Kleiderhaufen
    add(blob, col(0), 0.85, 0.32, 0.7, 0, 0.12, 0);
    add(blob, col(1), 0.55, 0.26, 0.5, 0.12, 0.26, -0.08, 0.6);
    add(blob, col(2), 0.45, 0.22, 0.4, -0.15, 0.3, 0.1, 1.2);
    add(new BoxGeometry(0.5, 0.03, 0.12), col(3), 1, 1, 1, 0.1, 0.38, 0.12, 0.4, 0.2); // Ärmel
  } else if (c.kind === 'decke') {
    // zerknüllte Bettwäsche
    add(blob, 0xdfe4ea, 0.95, 0.28, 0.85, 0, 0.1, 0);
    add(blob, 0x3d6ea8, 0.7, 0.3, 0.6, -0.08, 0.2, 0.05, 0.8);
    add(blob, 0xdfe4ea, 0.4, 0.22, 0.35, 0.2, 0.28, -0.1);
  } else if (c.kind === 'korb') {
    // Wäschekorb, übervoll
    const basket = new Mesh(new CylinderGeometry(0.36, 0.3, 0.42, 16, 1, true), std(0xb08a5a, { side: DoubleSide })); basket.position.y = 0.21; g.add(basket);
    add(new CylinderGeometry(0.3, 0.3, 0.02, 16), 0x9a7a4a, 1, 1, 1, 0, 0.01, 0);
    add(blob, col(0), 0.62, 0.35, 0.62, 0, 0.42, 0);
    add(blob, col(4), 0.3, 0.2, 0.3, 0.15, 0.56, 0.05);
  } else if (c.kind === 'buecher') {
    // Bücherstapel, schief
    for (let i = 0; i < 3 + Math.floor(c.v * 3); i++) add(new BoxGeometry(0.5, 0.09, 0.36), col(i + 2), 1, 1, 1, (i % 2) * 0.03, 0.045 + i * 0.09, 0, (i * 0.35) % 0.9);
  } else {
    // Schuhe, umgekippt
    for (const [i, x, z, r, tilt] of [[0, -0.12, 0, 0.3, 0], [1, 0.15, 0.08, -0.6, 1.2]]) {
      const shoe = new Group(); shoe.position.set(x, 0, z); shoe.rotation.set(0, r, 0); g.add(shoe);
      const inner = new Group(); inner.rotation.x = tilt * 0.9; shoe.add(inner);
      const sole = new Mesh(new BoxGeometry(0.16, 0.04, 0.4), std(0xeeeeee)); sole.position.y = 0.04; inner.add(sole);
      const top = new Mesh(new BoxGeometry(0.15, 0.12, 0.3), std(col(i + 1))); top.position.set(0, 0.11, -0.04); inner.add(top);
    }
  }
  return g;
}

// ---------------------------------------------------------------- Geister
const ghostGeo = (() => {
  // Kuppel oben, Saum unten mit Wellen
  const pts = [];
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * (Math.PI / 2); pts.push(new Vector2(Math.sin(a) * 0.5, 0.55 + Math.cos(a) * 0.5)); }
  pts.reverse();
  pts.push(new Vector2(0.52, 0.2), new Vector2(0.56, 0));
  const g = new LatheGeometry(pts, 28);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y < 0.05) { const a = Math.atan2(p.getZ(i), p.getX(i)); p.setY(i, y + Math.sin(a * 7) * 0.08); }
  }
  g.computeVertexNormals();
  return g;
})();
const eyeGeo = new SphereGeometry(0.075, 10, 8);
const mouthGeo = new SphereGeometry(0.06, 10, 8);

// Jede Geisterart hat ihre eigene Form und Bewegung. Alle Teile des Körpers teilen sich ein Material,
// damit Färbungen (gebremst, brennend, betäubt) überall greifen. Blickrichtung ist +x.
function buildGhostLook(type, def, g) {
  const glow = type === 'gold' ? 1 : type === 'schatten' || def.boss ? 0.15 : 0.35;
  const opacity = { schatten: 0.95, verdraengt: 0.55, wolke: 0.88, abwehr: 0.95, albtraum: 0.95 }[type] ?? 0.82;
  const mat = std(def.color, { emissive: def.color, emissiveIntensity: glow, transparent: true, opacity, roughness: 0.5 });
  // Geister werfen keinen Schatten: sie leuchten selbst, und so muss die Schattenkarte nicht jedes Bild neu
  const part = (geo, x = 0, y = 0, z = 0, parent = g) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const dark = new MeshBasicMaterial({ color: 0x111118 });
  const eyes = (x, y, spread, sc, color = 0x111118, parent = g) => {
    const em = color === 0x111118 ? dark : new MeshBasicMaterial({ color });
    for (const s of [-1, 1]) { const e = new Mesh(eyeGeo, em); e.position.set(x, y, s * spread); e.scale.set(0.6 * sc, 1.3 * sc, sc); parent.add(e); }
  };
  const shadowDisc = (r, color = 0x000000, op = 0.45) => {
    const d = new Mesh(planeGeo, new MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity: op, depthWrite: false }));
    d.rotation.x = -Math.PI / 2; d.scale.setScalar(r); d.position.y = 0.02; return d;
  };
  let body, anim = null, extra = null, hover = 0.12;

  if (type === 'fluester') {
    // Irrlicht: Kopf mit langem Schweif, schlängelt sich schnell
    body = part(new SphereGeometry(0.34, 18, 14), 0.1, 0.55, 0);
    const tail = new Mesh(new ConeGeometry(0.3, 0.95, 16), mat); tail.rotation.z = Math.PI / 2; tail.position.set(-0.45, 0.55, 0); g.add(tail);
    eyes(0.38, 0.6, 0.1, 0.7);
    hover = 0.25;
    anim = (v, dt) => { v.g.position.z = Math.sin(v.phase * 3) * 0.14; tail.scale.set(1 + Math.sin(v.phase * 6) * 0.15, 1, 1); tail.rotation.y = Math.sin(v.phase * 3) * 0.4; };
  } else if (type === 'zweifel') {
    // Zwei zusammengewachsene Köpfe, die ständig auseinander wollen
    const left = new Group(), right = new Group(); g.add(left, right);
    body = part(new SphereGeometry(0.34, 18, 14), 0, 0.5, 0, left);
    part(new SphereGeometry(0.34, 18, 14), 0, 0.5, 0, right);
    for (const [grp, s] of [[left, -1], [right, 1]]) {
      const e = new Mesh(eyeGeo, dark); e.position.set(0.3, 0.6, s * 0.05); e.scale.set(0.8, 1.6, 1.2); grp.add(e);
      const brow = new Mesh(new BoxGeometry(0.03, 0.03, 0.16), dark); brow.position.set(0.32, 0.76, s * 0.04); brow.rotation.x = s * 0.5; grp.add(brow);
    }
    anim = (v) => { const k = 0.17 + Math.sin(v.phase * 1.3) * 0.07; left.position.set(0, Math.sin(v.phase) * 0.06, -k); right.position.set(0, -Math.sin(v.phase) * 0.06, k); left.rotation.x = -0.15; right.rotation.x = 0.15; };
  } else if (type === 'schatten') {
    // Hohe, gebückte Gestalt mit langen Armen, gleitet am Boden
    const fig = new Group(); fig.rotation.z = -0.18; g.add(fig);
    body = part(new CylinderGeometry(0.16, 0.34, 1.25, 14), 0, 0.62, 0, fig);
    part(new SphereGeometry(0.2, 14, 12), 0.05, 1.38, 0, fig);
    const arms = [];
    for (const s of [-1, 1]) {
      const arm = new Group(); arm.position.set(0.02, 1.15, s * 0.22); fig.add(arm);
      const a = new Mesh(new CylinderGeometry(0.035, 0.05, 0.95, 8), mat); a.position.y = -0.47; arm.add(a);
      arms.push(arm);
    }
    eyes(0.2, 1.42, 0.08, 0.6, 0xc79bff, fig);
    g.add(shadowDisc(1.6, 0x000000, 0.6));
    hover = 0;
    anim = (v) => { v.g.position.y = 0; arms.forEach((a, i) => { a.rotation.z = Math.sin(v.phase * 1.2 + i * Math.PI) * 0.35 + 0.2; }); fig.rotation.x = Math.sin(v.phase * 0.6) * 0.06; };
  } else if (type === 'wolke') {
    // Dunkle Sorgenwolke, schwebt hoch, es regnet heraus
    body = part(new SphereGeometry(0.42, 16, 12), 0, 0.95, 0);
    for (const [x, y, z, r] of [[-0.35, 0.88, 0.25, 0.3], [0.3, 0.9, -0.28, 0.32], [-0.2, 1.15, -0.2, 0.3], [0.25, 1.1, 0.22, 0.28], [0.05, 0.82, 0.42, 0.25]]) part(new SphereGeometry(r, 14, 10), x, y, z);
    eyes(0.4, 1.0, 0.13, 0.9);
    const browL = new Mesh(new BoxGeometry(0.03, 0.03, 0.18), dark); browL.position.set(0.42, 1.16, 0.12); browL.rotation.x = 0.4; g.add(browL);
    const browR = browL.clone(); browR.position.z = -0.12; browR.rotation.x = -0.4; g.add(browR);
    const dropMat = new MeshBasicMaterial({ color: 0x9fc8ff, transparent: true, opacity: 0.8 });
    const drops = [];
    for (let i = 0; i < 9; i++) { const d = new Mesh(new CylinderGeometry(0.015, 0.015, 0.14, 4), dropMat); d.position.set((Math.random() - 0.5) * 0.7, Math.random() * 0.6, (Math.random() - 0.5) * 0.7); g.add(d); drops.push(d); }
    hover = 0.35;
    anim = (v, dt) => { for (const d of drops) { d.position.y -= dt * 2.2; if (d.position.y < -0.3) d.position.y = 0.6; } };
  } else if (type === 'abwehr') {
    // Stachelkugel, die sich einrollt und rollt
    const ball = new Group(); ball.position.y = 0.45; g.add(ball);
    body = part(new SphereGeometry(0.36, 18, 14), 0, 0, 0, ball);
    const spike = new ConeGeometry(0.08, 0.36, 6);
    for (let i = 0; i < 26; i++) {
      const yy = 1 - (i / 25) * 2, rr = Math.sqrt(1 - yy * yy), th = i * 2.39996;
      const dir = new Vector3(Math.cos(th) * rr, yy, Math.sin(th) * rr);
      const sp = new Mesh(spike, mat); sp.position.copy(dir.clone().multiplyScalar(0.42)); sp.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir); ball.add(sp);
    }
    eyes(0.34, 0.5, 0.11, 0.7);
    hover = 0.02;
    anim = (v, dt, gh) => { ball.rotation.z -= dt * gh.speed * (1 - gh.slow) * 2.6 * (gh.stun > 0 ? 0 : 1); v.g.position.y = Math.abs(Math.sin(v.phase * 2)) * 0.05; };
  } else if (type === 'schleife') {
    // Endlosschleife: ein Ring, der rollt, mit einem großen Auge in der Mitte
    const ring = new Group(); ring.position.y = 0.55; g.add(ring);
    body = part(new TorusGeometry(0.36, 0.13, 12, 32), 0, 0, 0, ring);
    for (let i = 0; i < 4; i++) { const k = new Mesh(new SphereGeometry(0.07, 8, 6), mat); const a = (i / 4) * Math.PI * 2; k.position.set(Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.13); ring.add(k); }
    const eyeW = new Mesh(new SphereGeometry(0.17, 14, 12), new MeshBasicMaterial({ color: 0xf4fff8 })); eyeW.position.y = 0.55; g.add(eyeW);
    const pupil = new Mesh(new SphereGeometry(0.08, 10, 8), dark); pupil.position.set(0.13, 0.55, 0); g.add(pupil);
    extra = new Mesh(new TorusGeometry(0.42, 0.03, 8, 32), new MeshBasicMaterial({ color: 0x7fe0b0, transparent: true, opacity: 0.8 })); extra.rotation.x = Math.PI / 2; extra.position.y = 1.15; g.add(extra);
    hover = 0.05;
    anim = (v, dt, gh) => { ring.rotation.z -= dt * 3 * (gh.stun > 0 ? 0 : 1); pupil.position.z = Math.sin(v.phase * 0.7) * 0.06; };
  } else if (type === 'verdraengt') {
    // Ein Schleier ohne Gesicht, nur zwei leere Löcher
    const veilGeo = new CylinderGeometry(0.22, 0.42, 1.0, 20, 6, true);
    const pos = veilGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < -0.3) { const a = Math.atan2(pos.getZ(i), pos.getX(i)); pos.setY(i, y + Math.sin(a * 5) * 0.08); } }
    veilGeo.computeVertexNormals();
    mat.side = DoubleSide;
    body = part(veilGeo, 0, 0.6, 0);
    part(new SphereGeometry(0.22, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, 1.1, 0);
    eyes(0.2, 0.95, 0.08, 0.8);
    anim = (v) => { body.scale.set(1 + Math.sin(v.phase * 2) * 0.06, 1, 1 + Math.cos(v.phase * 2) * 0.06); v.g.rotation.x = Math.sin(v.phase * 0.8) * 0.1; };
  } else if (def.boss) {
    // Albtraum: dunkles großes Laken mit Hörnern, Krone und Tentakeln
    body = part(ghostGeo);
    eyes(0.42, 0.68, 0.17, 1.2, 0xff3344);
    const mouth = new Mesh(new BoxGeometry(0.05, 0.08, 0.36), new MeshBasicMaterial({ color: 0xff3344 })); mouth.position.set(0.47, 0.42, 0); g.add(mouth);
    for (const s of [-1, 1]) { const h = new Mesh(new ConeGeometry(0.08, 0.34, 8), std(0x220008)); h.position.set(0, 1.1, s * 0.24); h.rotation.x = s * 0.5; g.add(h); }
    const tents = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2, t = new Group(); t.position.set(Math.cos(a) * 0.4, 0.05, Math.sin(a) * 0.4); g.add(t);
      const c = new Mesh(new ConeGeometry(0.07, 0.9, 8), mat); c.rotation.x = Math.PI; c.position.y = -0.2; t.add(c); tents.push([t, a]);
    }
    g.add(shadowDisc(2.6, 0xff2040, 0.5));
    hover = 0.3;
    anim = (v) => { tents.forEach(([t, a], i) => { t.rotation.set(Math.sin(v.phase + i) * 0.4 * Math.cos(a), 0, Math.sin(v.phase + i) * 0.4 * Math.sin(a)); }); };
  } else if (type === 'flug') {
    // Gedankensprung: kleiner Kopf mit flatternden Flügeln, fliegt hoch über allem
    body = part(new SphereGeometry(0.32, 16, 12), 0, 0.5, 0);
    eyes(0.3, 0.56, 0.1, 0.7);
    const wingMat = new MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false });
    const wings = [];
    for (const s of [-1, 1]) { const w = new Mesh(new CircleGeometry(0.42, 3), wingMat); w.position.set(-0.05, 0.6, s * 0.22); w.rotation.x = Math.PI / 2; w.userData.s = s; g.add(w); wings.push(w); }
    g.add(shadowDisc(1.2, 0x000000, 0.3));
    hover = 0.9;
    anim = (v) => { for (const w of wings) w.rotation.x = Math.PI / 2 + w.userData.s * Math.sin(v.phase * 9) * 0.7; };
  } else if (type === 'gold') {
    // Guter Gedanke: kleines goldenes Leuchten mit kreisenden Funkeln
    body = part(new SphereGeometry(0.42, 18, 14), 0, 0.5, 0);
    eyes(0.36, 0.58, 0.12, 0.8);
    extra = new Group(); extra.position.y = 0.5; g.add(extra);
    for (let i = 0; i < 4; i++) { const sp = new Mesh(planeGeo, glowMat(0xfff2a0, 0.9)); const a = (i / 4) * Math.PI * 2; sp.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0); sp.scale.setScalar(0.35); extra.add(sp); }
    g.add(shadowDisc(2.2, 0xffd84a, 0.6));
    anim = (v) => { v.g.rotation.y += 0.02; };
  } else {
    // Grübelgeist: das klassische Laken, legt grübelnd den Kopf schief
    body = part(ghostGeo);
    eyes(0.42, 0.68, 0.15, 1);
    const mouth = new Mesh(mouthGeo, dark); mouth.position.set(0.44, 0.46, 0); mouth.scale.set(0.5, 1.4, 0.9); g.add(mouth);
    anim = (v) => { v.g.rotation.x = Math.sin(v.phase * 0.5) * 0.14; };
  }
  body.userData.glow = glow;
  return { body, anim, extra, opacity, hover };
}

function makeGhost(gh) {
  const def = GHOSTS[gh.type];
  const g = new Group();
  const look = buildGhostLook(gh.type, def, g);
  const body = look.body, extra = look.extra || null;
  g.scale.setScalar(def.size * 2);
  const bar = new Group();
  const bg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.6, depthTest: false }));
  const fg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0xff8aa8, transparent: true, depthTest: false }));
  bg.scale.set(0.7, 0.08, 1); fg.scale.set(0.68, 0.06, 1); fg.position.z = 0.001;
  bg.renderOrder = 10; fg.renderOrder = 11;
  bar.add(bg, fg);
  // Schildbalken (Abwehr) direkt über dem Lebensbalken
  let sbg = null, sfg = null;
  if (gh.shieldMax) {
    sbg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.6, depthTest: false }));
    sfg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x6fc8ff, transparent: true, depthTest: false }));
    sbg.scale.set(0.7, 0.06, 1); sbg.position.y = 0.075; sfg.scale.set(0.68, 0.04, 1); sfg.position.set(0, 0.075, 0.001);
    sbg.renderOrder = 10; sfg.renderOrder = 11; bar.add(sbg, sfg);
  }
  const root = new Group(); root.add(g, bar);
  // Schild (Abwehr) und Markierung (Tagebuch)
  let shield = null;
  if (gh.shieldMax) { shield = new Mesh(new SphereGeometry(0.75, 20, 14), new MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.25, blending: AdditiveBlending, depthWrite: false })); shield.position.y = 0.55; g.add(shield); }
  const mark = new Mesh(new RingGeometry(0.32, 0.4, 24), new MeshBasicMaterial({ color: 0xc9a8ff, transparent: true, opacity: 0.8, side: DoubleSide, depthWrite: false }));
  mark.rotation.x = -Math.PI / 2; mark.position.y = 0.03; mark.visible = false; root.add(mark);
  // Handy-Buffs: farbiger Ring am Boden, darüber ein grüner Balken für das Anruf-Schild
  const aura = new Mesh(new RingGeometry(0.42, 0.56, 28), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
  aura.rotation.x = -Math.PI / 2; aura.position.y = 0.04; aura.visible = false; root.add(aura);
  const tfg = new Mesh(planeGeo, new MeshBasicMaterial({ color: PHONES.call.color, transparent: true, depthTest: false }));
  tfg.scale.set(0.68, 0.04, 1); tfg.position.set(0, -0.07, 0.002); tfg.renderOrder = 12; tfg.visible = false; bar.add(tfg);
  world.add(root);
  const v = { root, g, body, bar, bg, fg, sbg, sfg, shield, mark, aura, tfg, extra, anim: look.anim, baseOpacity: look.opacity, hover: look.hover ?? 0.12, phase: Math.random() * 6, dying: 0, last: toWorld(gh.x, gh.y) };
  root.position.copy(toWorld(gh.x, gh.y));
  ghostViews.set(gh.id, v);
  return v;
}

// ---------------------------------------------------------------- Türme
const upGeo = new RingGeometry(0.4, 0.5, 40);
function makeTower(t) {
  const def = TOWERS[t.type];
  const g = new Group();
  const base = new Mesh(new CylinderGeometry(0.36, 0.42, 0.22, 20), std(0x3a3f55));
  base.position.y = 0.11; base.castShadow = true; base.receiveShadow = true; g.add(base);
  const lightMat = new MeshStandardMaterial({ color: def.color, emissive: def.color, emissiveIntensity: 1.4 });
  const head = new Group(); g.add(head);
  if (t.type === 'nachtlicht') {
    const post = new Mesh(new CylinderGeometry(0.05, 0.07, 0.5, 10), std(0xb9b2a6)); post.position.y = 0.45; g.add(post);
    const bulb = new Mesh(new SphereGeometry(0.18, 18, 14), lightMat); bulb.position.y = 0.78; head.add(bulb);
    const shade = new Mesh(new CylinderGeometry(0.12, 0.24, 0.18, 16, 1, true), std(0xf1e3c8, { side: DoubleSide })); shade.position.y = 0.92; head.add(shade);
  } else if (t.type === 'atem') {
    const orb = new Mesh(new SphereGeometry(0.22, 20, 16), new MeshStandardMaterial({ color: def.color, emissive: def.color, emissiveIntensity: 0.8, transparent: true, opacity: 0.7 }));
    orb.position.y = 0.6; head.add(orb);
    const ring = new Mesh(new TorusGeometry(0.32, 0.03, 8, 32), lightMat); ring.position.y = 0.6; ring.rotation.x = Math.PI / 2; head.add(ring);
    head.userData.orb = orb;
  } else if (t.type === 'kette') {
    const pole = new Mesh(new CylinderGeometry(0.04, 0.05, 0.9, 8), std(0x6e5641)); pole.position.y = 0.6; g.add(pole);
    const cols = [0xff9ad5, 0xffd27a, 0x8fe3ff, 0xa6ff9a, 0xc9a8ff];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, y = 0.35 + (i / 10) * 0.65;
      const b = new Mesh(new SphereGeometry(0.06, 8, 6), new MeshStandardMaterial({ color: cols[i % 5], emissive: cols[i % 5], emissiveIntensity: 1.5 }));
      b.position.set(Math.cos(a) * 0.2, y, Math.sin(a) * 0.2); head.add(b);
    }
  } else if (t.type === 'lampe') {
    const stand = new Mesh(new CylinderGeometry(0.06, 0.06, 0.35, 8), std(0x555a6e)); stand.position.y = 0.38; g.add(stand);
    head.position.y = 0.6;
    const body = new Mesh(new CylinderGeometry(0.09, 0.09, 0.5, 14), std(0x2b2f3f, { metalness: 0.5, roughness: 0.4 }));
    body.rotation.z = Math.PI / 2; head.add(body);
    const front = new Mesh(new CylinderGeometry(0.16, 0.1, 0.14, 16), std(0x2b2f3f, { metalness: 0.5 })); front.rotation.z = -Math.PI / 2; front.position.x = 0.3; head.add(front);
    const lens = new Mesh(new CylinderGeometry(0.14, 0.14, 0.02, 16), lightMat); lens.rotation.z = Math.PI / 2; lens.position.x = 0.38; head.add(lens);
  } else if (t.type === 'waerme') {
    const bottle = new Mesh(new BoxGeometry(0.42, 0.5, 0.2), std(0xd2553a, { roughness: 0.6 }));
    bottle.position.y = 0.5; head.add(bottle);
    const neck = new Mesh(new CylinderGeometry(0.07, 0.09, 0.12, 12), std(0xd2553a)); neck.position.y = 0.8; head.add(neck);
    const cap = new Mesh(new CylinderGeometry(0.08, 0.08, 0.08, 12), std(0x333333)); cap.position.y = 0.89; head.add(cap);
    const heart = new Mesh(new SphereGeometry(0.08, 12, 10), lightMat); heart.position.set(0, 0.5, 0.11); heart.scale.z = 0.4; head.add(heart);
  } else if (t.type === 'leuchtturm') {
    // Leuchtturm: rot-weiß gestreift, oben eine Lampe mit kreisendem Lichtkegel
    for (let i = 0; i < 4; i++) {
      const seg = new Mesh(new CylinderGeometry(0.2 - i * 0.025, 0.23 - i * 0.025, 0.24, 16), std(i % 2 ? 0xf2ecdf : 0xc8484a));
      seg.position.y = 0.32 + i * 0.24; seg.castShadow = true; g.add(seg);
    }
    head.position.y = 1.32;
    const lamp = new Mesh(new SphereGeometry(0.12, 14, 10), lightMat); head.add(lamp);
    const roof = new Mesh(new ConeGeometry(0.16, 0.18, 14), std(0x2b2f3f)); roof.position.y = 0.16; head.add(roof);
    const ray = new Mesh(planeGeo, glowMat(def.color, 0.5)); ray.rotation.x = -Math.PI / 2; ray.scale.set(1.6, 0.35, 1); ray.position.x = 0.8; head.add(ray);
  } else if (t.type === 'tagebuch') {
    head.position.y = 0.55;
    const cover = new Mesh(new BoxGeometry(0.46, 0.08, 0.36), std(0x5a3f7a)); head.add(cover);
    const pages = new Mesh(new BoxGeometry(0.42, 0.09, 0.32), std(0xf2ecdf)); pages.position.y = 0.02; head.add(pages);
    const lock = new Mesh(new BoxGeometry(0.06, 0.06, 0.06), lightMat); lock.position.set(0.24, 0.02, 0); head.add(lock);
    const eye = new Mesh(new TorusGeometry(0.14, 0.02, 8, 24), lightMat); eye.position.y = 0.3; head.add(eye);
    head.rotation.z = 0.2;
  } else if (t.type === 'spieluhr') {
    // Holzkästchen mit Kurbel, oben dreht sich ein kleiner Mond
    const box = new Mesh(new BoxGeometry(0.42, 0.26, 0.32), std(0x8a5a3a)); box.position.y = 0.35; g.add(box);
    const lid = new Mesh(new BoxGeometry(0.44, 0.04, 0.34), std(0xb07a4a)); lid.position.y = 0.5; g.add(lid);
    const crank = new Mesh(new TorusGeometry(0.06, 0.015, 6, 14), std(0xd8c080, { metalness: 0.6 })); crank.position.set(0.24, 0.35, 0); crank.rotation.y = Math.PI / 2; g.add(crank);
    head.position.y = 0.68;
    const pin = new Mesh(new CylinderGeometry(0.015, 0.015, 0.2, 6), std(0xd8c080)); head.add(pin);
    const moonM = new Mesh(new TorusGeometry(0.11, 0.045, 8, 20, Math.PI * 1.3), lightMat); moonM.position.set(0.12, 0.1, 0); moonM.rotation.z = 0.6; head.add(moonM);
    const star = new Mesh(new SphereGeometry(0.04, 8, 6), lightMat); star.position.set(-0.13, 0.12, 0); head.add(star);
  } else if (t.type === 'kerze') {
    const plate = new Mesh(new CylinderGeometry(0.2, 0.22, 0.04, 18), std(0xc9c2b4, { metalness: 0.4 })); plate.position.y = 0.24; g.add(plate);
    const wax = new Mesh(new CylinderGeometry(0.1, 0.1, 0.42, 16), std(0xf2e6cf)); wax.position.y = 0.47; g.add(wax);
    head.position.y = 0.74;
    const flame = new Mesh(new SphereGeometry(0.07, 12, 10), lightMat); flame.scale.set(0.8, 1.6, 0.8); head.add(flame);
    const halo = new Mesh(planeGeo, glowMat(def.color, 0.8)); halo.scale.setScalar(0.6); head.add(halo); head.userData.halo = halo;
    head.userData.flame = flame;
  } else if (t.type === 'lavalampe') {
    const foot = new Mesh(new CylinderGeometry(0.12, 0.2, 0.2, 16), std(0x6a6f86, { metalness: 0.5 })); foot.position.y = 0.32; g.add(foot);
    const glass = new Mesh(new CylinderGeometry(0.09, 0.14, 0.5, 16), new MeshStandardMaterial({ color: 0x6a1030, emissive: 0x5a0a24, emissiveIntensity: 0.6, transparent: true, opacity: 0.75 }));
    glass.position.y = 0.67; g.add(glass);
    const cap = new Mesh(new CylinderGeometry(0.06, 0.09, 0.1, 14), std(0x6a6f86, { metalness: 0.5 })); cap.position.y = 0.97; g.add(cap);
    head.position.y = 0.6;
    for (let i = 0; i < 3; i++) { const b = new Mesh(new SphereGeometry(0.05 + i * 0.012, 10, 8), lightMat); b.position.y = i * 0.12; head.add(b); }
  } else if (t.type === 'projektor') {
    head.position.y = 0.55;
    const ball = new Mesh(new SphereGeometry(0.22, 16, 12), new MeshStandardMaterial({ color: 0x1a2040, emissive: def.color, emissiveIntensity: 0.25, roughness: 0.4 })); head.add(ball);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, el = (i % 3 - 1) * 0.5;
      const dot = new Mesh(new SphereGeometry(0.025, 6, 5), lightMat); dot.position.set(Math.cos(a) * Math.cos(el) * 0.22, Math.sin(el) * 0.22, Math.sin(a) * Math.cos(el) * 0.22); head.add(dot);
    }
    // Sternenhimmel auf dem Boden: dunkelblaue Scheibe, funkelnde Sterne, Rand aus Licht; dreht sich langsam mit
    const sky = new Group(); sky.position.y = 0.035 - 0.0; g.add(sky);
    const disc = new Mesh(new CircleGeometry(1, 48), new MeshBasicMaterial({ color: 0x1b2a6a, transparent: true, opacity: 0.32, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; sky.add(disc);
    const haze = new Mesh(planeGeo, glowMat(0x7f9cff, 0.35)); haze.rotation.x = -Math.PI / 2; haze.scale.setScalar(2.1); haze.position.y = 0.002; sky.add(haze);
    const edge = new Mesh(new RingGeometry(0.97, 1, 64), new MeshBasicMaterial({ color: 0xbfd0ff, transparent: true, opacity: 0.45, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }));
    edge.rotation.x = -Math.PI / 2; edge.position.y = 0.004; sky.add(edge);
    const N = 46, stars = new InstancedMesh(planeGeo, new MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }), N);
    const o = new Object3D(), cs = [0xffffff, 0xdfe8ff, 0xfff2c4, 0xbfd0ff], tw = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.93, sz = i < 6 ? 0.2 + Math.random() * 0.08 : 0.06 + Math.random() * 0.08;
      o.position.set(Math.cos(a) * r, 0.006, Math.sin(a) * r); o.rotation.set(-Math.PI / 2, 0, 0); o.scale.setScalar(sz); o.updateMatrix();
      stars.setMatrixAt(i, o.matrix); stars.setColorAt(i, new Color(cs[i % cs.length])); tw.push([Math.random() * 6, 1.5 + Math.random() * 3, cs[i % cs.length]]);
    }
    sky.add(stars);
    head.userData.sky = { sky, stars, tw, edge, haze, col: new Color() };
  } else if (t.type === 'kuscheltier') {
    // Teddy: Bauch, Kopf, Ohren, Schnauze
    const fur = std(0xb07a52), light2 = std(0xe0b890);
    const belly = new Mesh(new SphereGeometry(0.2, 16, 12), fur); belly.position.y = 0.38; belly.scale.y = 1.1; g.add(belly);
    const tummy = new Mesh(new SphereGeometry(0.13, 12, 10), light2); tummy.position.set(0, 0.36, 0.1); tummy.scale.z = 0.5; g.add(tummy);
    head.position.y = 0.66;
    const skull = new Mesh(new SphereGeometry(0.15, 16, 12), fur); head.add(skull);
    for (const x of [-0.11, 0.11]) { const ear = new Mesh(new SphereGeometry(0.06, 10, 8), fur); ear.position.set(x, 0.12, 0); head.add(ear); }
    const snout = new Mesh(new SphereGeometry(0.06, 10, 8), light2); snout.position.set(0, -0.03, 0.13); head.add(snout);
    const heart = new Mesh(new SphereGeometry(0.04, 8, 6), new MeshStandardMaterial({ color: 0xff7a9a, emissive: 0xff7a9a, emissiveIntensity: 1 })); heart.position.set(0, 0.42, 0.19); g.add(heart);
  } else if (t.type === 'wecker') {
    head.position.y = 0.55;
    const face = new Mesh(new CylinderGeometry(0.22, 0.22, 0.12, 20), std(0xd8463c)); face.rotation.x = Math.PI / 2; head.add(face);
    const dial = new Mesh(new CircleGeometry(0.18, 20), new MeshBasicMaterial({ color: 0xfff4d8 })); dial.position.z = 0.062; head.add(dial);
    for (const x of [-0.13, 0.13]) { const bell = new Mesh(new SphereGeometry(0.09, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lightMat); bell.position.set(x, 0.2, 0); bell.rotation.z = -x * 2.5; head.add(bell); }
    const hand = new Mesh(new BoxGeometry(0.02, 0.13, 0.01), new MeshBasicMaterial({ color: 0x222222 })); hand.position.set(0, 0.05, 0.07); head.add(hand);
    for (const x of [-0.14, 0.14]) { const leg = new Mesh(new CylinderGeometry(0.02, 0.02, 0.2, 6), std(0x333333)); leg.position.set(x, 0.33, 0); g.add(leg); }
    head.userData.hand = hand;
  } else if (t.type === 'traumfaenger') {
    const pole = new Mesh(new CylinderGeometry(0.03, 0.04, 0.7, 8), std(0x8a6a4a)); pole.position.y = 0.55; g.add(pole);
    head.position.y = 0.95;
    const hoop = new Mesh(new TorusGeometry(0.22, 0.025, 8, 28), std(0xc9a070)); head.add(hoop);
    const web = new Mesh(new CircleGeometry(0.2, 8), new MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.35, side: DoubleSide, wireframe: true })); head.add(web);
    for (const x of [-0.12, 0, 0.12]) { const f = new Mesh(new ConeGeometry(0.035, 0.16, 6), lightMat); f.position.set(x, -0.32 - Math.abs(x) * 0.3, 0); f.rotation.z = Math.PI; head.add(f); }
  } else if (t.type === 'plasma') {
    // Plasmakugel: Glaskugel auf dunklem Fuß, innen ein leuchtender Kern
    const foot = new Mesh(new CylinderGeometry(0.14, 0.22, 0.22, 16), std(0x2b2f3f, { metalness: 0.5 })); foot.position.y = 0.33; g.add(foot);
    head.position.y = 0.66;
    const glass = new Mesh(new SphereGeometry(0.26, 22, 16), new MeshStandardMaterial({ color: 0x3a2050, emissive: def.color, emissiveIntensity: 0.25, transparent: true, opacity: 0.45, roughness: 0.1 }));
    head.add(glass);
    const core = new Mesh(new SphereGeometry(0.07, 12, 10), lightMat); head.add(core);
    head.userData.core = core;
  } else if (t.type === 'wunderkerze') {
    // Wunderkerze: Draht im Glas, oben sprüht ein Funkenball
    const jar = new Mesh(new CylinderGeometry(0.12, 0.1, 0.24, 14), new MeshStandardMaterial({ color: 0x9fb8c8, transparent: true, opacity: 0.55, roughness: 0.15 })); jar.position.y = 0.34; g.add(jar);
    const wire = new Mesh(new CylinderGeometry(0.012, 0.012, 0.6, 6), std(0x55505a, { metalness: 0.6 })); wire.position.set(0, 0.6, 0); wire.rotation.z = 0.15; g.add(wire);
    head.position.set(-0.04, 0.88, 0);
    const ball = new Mesh(new SphereGeometry(0.06, 10, 8), lightMat); head.add(ball);
    const halo = new Mesh(planeGeo, glowMat(def.color, 0.9)); halo.scale.setScalar(0.5); head.add(halo);
    for (let i = 0; i < 6; i++) { const sp = new Mesh(new BoxGeometry(0.012, 0.012, 0.16), lightMat); sp.rotation.set(Math.random() * 3, Math.random() * 3, 0); head.add(sp); }
    head.userData.halo = halo;
  } else if (t.type === 'drohne') {
    const pad = new Mesh(new CylinderGeometry(0.22, 0.22, 0.04, 18), std(0x2b2f3f)); pad.position.y = 0.24; g.add(pad);
    const hmark = new Mesh(new RingGeometry(0.1, 0.14, 20), lightMat); hmark.rotation.x = -Math.PI / 2; hmark.position.y = 0.27; g.add(hmark);
  }
  head.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  // Drohnen fliegen frei über dem Zimmer (nicht im Turm-Group, damit sie keine Drehung erben)
  const drones = [];
  if (t.type === 'drohne') for (let i = 0; i < 2; i++) drones.push(makeDrone(def.color));
  const pips = new Group(); g.add(pips);
  const glow = new Mesh(planeGeo, glowMat(def.color, 0.35)); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.01; g.add(glow);
  // Grüner Puls am Boden: dieser Turm lässt sich gerade verbessern
  const up = new Mesh(upGeo, new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }));
  up.rotation.x = -Math.PI / 2; up.position.y = 0.015; up.visible = false; g.add(up);
  g.position.copy(toWorld(t.x, t.y));
  world.add(g);
  const v = { g, head, pips, glow, up, pulse: 0, level: 0, pop: 1, drones };
  towerViews.set(t.id, v);
  refreshTower(t);
  return v;
}
const droneBody = new BoxGeometry(0.18, 0.05, 0.18), droneRotor = new CylinderGeometry(0.07, 0.07, 0.01, 12);
function makeDrone(color) {
  const d = new Group();
  d.add(new Mesh(droneBody, std(0x3a3f55, { metalness: 0.4 })));
  for (const [x, z] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) { const r = new Mesh(droneRotor, new MeshBasicMaterial({ color: 0xcfd6ff, transparent: true, opacity: 0.5 })); r.position.set(x, 0.04, z); d.add(r); }
  const core = new Mesh(new SphereGeometry(0.05, 10, 8), new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.6 })); core.position.y = -0.04; d.add(core);
  const warm = new Mesh(planeGeo, glowMat(color, 0.5)); warm.rotation.x = -Math.PI / 2; warm.position.y = -0.5; warm.scale.setScalar(1.6); d.add(warm);
  d.visible = false; world.add(d);
  return d;
}
function refreshTower(t) {
  const v = towerViews.get(t.id);
  const key = t.level + (t.path || '');
  if (!v || v.level === key) return;
  v.level = key;
  v.pips.clear();
  // Ringe am Sockel: gold = Stufe, ab Stufe III Farbe des Pfads (A gold, B türkis)
  for (let i = 1; i < t.level; i++) {
    const c = i >= 2 && t.path === 'b' ? 0x7fe8ff : 0xffd27a;
    const p = new Mesh(new TorusGeometry(0.39, 0.025, 6, 28), new MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.8 }));
    p.rotation.x = Math.PI / 2; p.position.y = 0.06 + i * 0.07; v.pips.add(p);
  }
  v.head.scale.setScalar(1 + (t.level - 1) * 0.12);
  // Lichter mit Reichweite übers ganze Zimmer (Leuchtturm) bekommen nur einen kleinen Schein, sonst hellt er das ganze Feld auf
  const rg = towerStats(t.type, t.level, t.path).range;
  v.glow.scale.setScalar(rg >= 20 ? 2.4 : rg * 1.1);
  if (v.head.userData.sky) { v.head.userData.sky.sky.scale.setScalar(rg); v.glow.visible = false; }
  v.pop = 1.35;
}

// ---------------------------------------------------------------- Effekte
// Obergrenze für gleichzeitige Effekte: bei vielen Türmen und Tempo ×3 entstehen sonst Hunderte Objekte pro Sekunde
const fxMax = () => (save.low ? 50 : 160);
function dropFx(i) { const f = fx[i]; world.remove(f.o); if (!sharedGeo.has(f.o.geometry)) f.o.geometry.dispose(); f.o.material.dispose(); fx.splice(i, 1); }
function addFx(o, life, update) { while (fx.length >= fxMax()) dropFx(0); world.add(o); fx.push({ o, life, max: life, update }); }
const beamGeo = new CylinderGeometry(1, 1, 1, 8, 1, true), fxRing = new RingGeometry(0.88, 1, 40);
const sharedGeo = new Set([beamGeo, fxRing]);
const boltGeo = new SphereGeometry(0.09, 10, 8);
sharedGeo.add(boltGeo);
function beamBetween(a, b, color, width, life) {
  const len = a.distanceTo(b);
  const m = new Mesh(beamGeo, new MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false }));
  m.scale.set(width, len, width);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
  addFx(m, life, (f, k) => { m.material.opacity = 0.9 * k; });
}
function zigzag(a, b, color) {
  const pts = [], n = 6;
  for (let i = 0; i <= n; i++) {
    const p = a.clone().lerp(b, i / n);
    if (i > 0 && i < n) p.add(new Vector3((Math.random() - 0.5) * 0.25, (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 0.25));
    pts.push(p.x, p.y, p.z);
  }
  const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(pts, 3));
  const l = new Line(geo, new LineBasicMaterial({ color, transparent: true, blending: AdditiveBlending }));
  addFx(l, 0.18, (f, k) => { l.material.opacity = k; });
}
function puff(pos, color, n = 8) {
  if (save.low) n = Math.ceil(n / 3);
  for (let i = 0; i < n; i++) {
    const m = new Mesh(boltGeo, new MeshBasicMaterial({ color, transparent: true, blending: AdditiveBlending, depthWrite: false }));
    m.position.copy(pos);
    const vel = new Vector3((Math.random() - 0.5) * 2, 0.8 + Math.random() * 1.5, (Math.random() - 0.5) * 2);
    addFx(m, 0.6, (f, k, dt) => { m.position.addScaledVector(vel, dt); m.material.opacity = k; m.scale.setScalar(0.5 + k); });
  }
}
const towerTop = (t) => toWorld(t.x, t.y, t.type === 'lampe' ? 0.62 : t.type === 'nachtlicht' ? 0.8 : t.type === 'leuchtturm' ? 1.32 : 0.65);
const ghostPos = (p) => toWorld(p.x, p.y, 0.45);

// Handy auf dem Boden: leuchtender Bildschirm und ein Kreis, in dem Geister schneller werden
const phoneGeo = new BoxGeometry(0.24, 0.04, 0.42);
// Wachsblasen der Lavalampe: wackelnde, leuchtende Kugeln auf dem Weg
const mineViews = new Map(), mineGeo = new SphereGeometry(0.14, 14, 10);
function syncMines() {
  for (const m of game.mines) {
    if (mineViews.has(m)) continue;
    const o = new Mesh(mineGeo, new MeshStandardMaterial({ color: 0xff5a7a, emissive: 0xff3a6a, emissiveIntensity: 0.9, transparent: true, opacity: 0.85 }));
    o.position.copy(toWorld(m.x, m.y, 0.12)); o.scale.setScalar(0.01); world.add(o);
    mineViews.set(m, o);
  }
  for (const [m, o] of mineViews) {
    if (!game.mines.includes(m) || o.parent !== world) { if (o.parent) o.parent.remove(o); o.material.dispose(); mineViews.delete(m); continue; }
    const k = Math.min(1, o.scale.x + 0.05);
    o.scale.set(k * (1 + Math.sin(clock * 3 + m.x) * 0.08), k * (1 - Math.sin(clock * 3 + m.x) * 0.08), k);
  }
}
function makePhone(p) {
  const g = new Group();
  const body = new Mesh(phoneGeo, std(0x15161c, { roughness: 0.3 })); body.position.y = 0.04; g.add(body);
  const col = PHONES[p.kind].color;
  const screen = new Mesh(planeGeo, new MeshBasicMaterial({ color: col })); screen.rotation.x = -Math.PI / 2; screen.scale.set(0.2, 0.36, 1); screen.position.y = 0.065; g.add(screen);
  const glow = new Mesh(planeGeo, glowMat(col, 0.7)); glow.rotation.x = -Math.PI / 2; glow.scale.setScalar(1.6); glow.position.y = 0.07; g.add(glow);
  const ring = new Mesh(new RingGeometry(PHONE_R - 0.1, PHONE_R, 48), new MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, side: DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; ring.visible = !PHONES[p.kind].global; g.add(ring);
  g.position.copy(toWorld(p.x, p.y, 0)); g.rotation.y = (p.id % 7) * 0.6;
  world.add(g);
  phoneViews.set(p.id, { g, screen, glow, ring, p });
}
// Kleinigkeiten für dich: kleine Modelle, die über dem Boden schweben und warm leuchten
function makeSnack(p) {
  const g = new Group(), body = new Group(), col = SNACKS[p.kind].color;
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); body.add(m); return m; };
  if (p.kind === 'tee' || p.kind === 'kakao') {
    const cup = p.kind === 'tee' ? 0xf2efe8 : 0x8a6ad0;
    add(new CylinderGeometry(0.11, 0.085, 0.15, 18), std(cup, { roughness: 0.4 }), 0, 0.075);
    const top = add(new CircleGeometry(0.095, 18), new MeshBasicMaterial({ color: col }), 0, 0.14); top.rotation.x = -Math.PI / 2;
    const h = add(new TorusGeometry(0.045, 0.015, 8, 14), std(cup, { roughness: 0.4 }), 0.115, 0.08); h.rotation.y = 0;
    for (let i = 0; i < 3; i++) add(new SphereGeometry(0.025 + i * 0.006, 8, 6), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }), (i - 1) * 0.03, 0.2 + i * 0.06).userData.steam = i;
  } else if (p.kind === 'keks') {
    add(new CylinderGeometry(0.15, 0.15, 0.045, 20), std(col, { roughness: 0.9 }), 0, 0.03);
    for (let i = 0; i < 6; i++) add(new SphereGeometry(0.022, 6, 5), std(0x4a2a18), Math.cos(i * 1.9) * 0.08, 0.055, Math.sin(i * 1.9) * 0.08);
  } else if (p.kind === 'milch') {
    add(new CylinderGeometry(0.085, 0.07, 0.24, 18), new MeshStandardMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.45, roughness: 0.1 }), 0, 0.12);
    add(new CylinderGeometry(0.078, 0.066, 0.19, 18), std(col, { roughness: 0.5 }), 0, 0.1);
  } else if (p.kind === 'lavendel') {
    const sack = add(new SphereGeometry(0.12, 14, 10), std(0xe8e0f4, { roughness: 1 }), 0, 0.11); sack.scale.set(1, 1.1, 0.8);
    add(new CylinderGeometry(0.03, 0.06, 0.08, 10), std(0xe8e0f4, { roughness: 1 }), 0, 0.24);
    add(new TorusGeometry(0.04, 0.012, 6, 12), std(col), 0, 0.22).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) add(new SphereGeometry(0.018, 6, 5), std(col, { emissive: col, emissiveIntensity: 0.4 }), (i - 1.5) * 0.02, 0.3 + (i % 2) * 0.02);
  } else {
    add(new BoxGeometry(0.36, 0.1, 0.28), std(col, { roughness: 1 }), 0, 0.05);
    add(new BoxGeometry(0.37, 0.02, 0.06), std(0xf2efe8, { roughness: 1 }), 0, 0.1, 0);
  }
  body.scale.setScalar(1.7); g.add(body);
  const glow = new Mesh(planeGeo, glowMat(0xffd27a, 0.6)); glow.rotation.x = -Math.PI / 2; glow.scale.setScalar(1.3); glow.position.y = 0.03; g.add(glow);
  const ring = new Mesh(new RingGeometry(0.4, 0.46, 32), new MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.5, side: DoubleSide, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.035; g.add(ring);
  g.position.copy(toWorld(p.x, p.y, 0)); body.rotation.y = (p.id % 5) * 0.9;
  world.add(g);
  snackViews.set(p.id, { g, body, glow, ring, p });
}
function removeSnack(id) { const v = snackViews.get(id); if (v) { world.remove(v.g); snackViews.delete(id); } }
function snackTipHtml(p) {
  const d = SNACKS[p.kind];
  return `<b style="color:#ffd27a">${d.icon} ${d.name}</b> <i>${p.kind === 'keks' ? '+' + snackMut(game.night) + ' ' + tr('sMut') : d.fx}</i><br>${d.info}<br><span style="opacity:.75">${tr('snackTap')}</span>`;
}
function removePhone(id) { const v = phoneViews.get(id); if (v) { world.remove(v.g); phoneViews.delete(id); } }

// Geist entfernen und seine eigenen Materialien freigeben (Geometrien sind geteilt)
function dropGhost(id) {
  const v = ghostViews.get(id);
  if (!v) return;
  world.remove(v.root); ghostViews.delete(id);
  v.root.traverse((o) => { if (o.material) o.material.dispose(); });
}
function groundRing(t, color, range, life) {
  const ring = new Mesh(fxRing, new MeshBasicMaterial({ color, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
  ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(t.x, t.y, 0.06));
  addFx(ring, life, (f, k) => { ring.scale.setScalar(0.3 + (1 - k) * range); ring.material.opacity = k * 0.7; });
}
// „z“ über schlafenden Geistern
let zTex = null;
function zzz(g) {
  if (!zTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#dfe6ff'; x.font = 'bold 48px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('z', 32, 34); zTex = new CanvasTexture(c); }
  const m = new Mesh(planeGeo, new MeshBasicMaterial({ map: zTex, transparent: true, depthWrite: false }));
  const p = ghostPos(g).add(new Vector3(0.2, 0.5, 0)); m.position.copy(p); m.scale.setScalar(0.35); m.quaternion.copy(camera.quaternion);
  addFx(m, 1.2, (f, k) => { m.position.y = p.y + (1 - k) * 0.6; m.material.opacity = k; });
}
let capNote = '';
function handleEvents() {
  for (const e of game.events) {
    if (e.t === 'spawn') {
      const gd = GHOSTS[e.g.type];
      if (gd.flies) tutShow('fly', 14);
      else if (e.g.shieldMax > 0) tutShow('shield', 14);
    }
    if (e.t === 'spawn' || e.t === 'split') {
      const v = makeGhost(e.g);
      if (e.t === 'split') v.g.scale.multiplyScalar(0.3);
      if (e.t === 'spawn' && (GHOSTS[e.g.type].boss || Math.random() < (GHOSTS[e.g.type].gold ? 0.5 : game.ruhe <= 6 ? 0.35 : 0.12))) whisper(e.g);
      if (e.g.type === 'grossalb') { banner(tr('bossBig'), 4000); sfx('boss'); }
      else if (GHOSTS[e.g.type].boss) { banner(tr('boss'), 2600); sfx('boss'); }
      else if (e.isNew && !save.seenTypes.includes(e.g.type)) {
        save.seenTypes.push(e.g.type); store();
        banner(tr('newGhost', { name: GHOSTS[e.g.type].name, info: GHOSTS[e.g.type].info }), 4200);
      }
    } else if (e.t === 'shot') {
      const a = towerTop(e.tower), b = ghostPos(e.to);
      const m = new Mesh(boltGeo, new MeshBasicMaterial({ color: TOWERS[e.tower.type].color }));
      addFx(m, 0.14, (f, k) => { m.position.copy(a).lerp(b, 1 - k); });
      sfx('shot');
    } else if (e.t === 'snipe') {
      beamBetween(towerTop(e.tower), ghostPos(e.to), 0xbfe8ff, 0.05, 0.35);
      const ring = new Mesh(new RingGeometry(0.5, 0.62, 28), new MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.to.x, e.to.y, 0.08));
      addFx(ring, 0.5, (f, k) => { ring.scale.setScalar(0.6 + (1 - k) * 1.4); ring.material.opacity = k; });
      sfx('beam');
    } else if (e.t === 'beam') {
      beamBetween(towerTop(e.tower), ghostPos(e.to), e.wide ? 0xbff6ff : 0xfff6d0, e.wide ? 0.12 : 0.07, 0.22);
      sfx('beam');
    } else if (e.t === 'chain') {
      zigzag(e.first || e.tower.type === 'wecker' ? toWorld(e.tower.x, e.tower.y, 0.9) : ghostPos(e.from), ghostPos(e.to), e.tower.type === 'wecker' ? 0xffe066 : 0xff9ad5);
      sfx('chain');
    } else if (e.t === 'cone') {
      const half = Math.acos(e.cone);
      const fan = new Mesh(new CircleGeometry(e.range, 16, -half, half * 2), new MeshBasicMaterial({ color: 0xff7ae0, transparent: true, opacity: 0.6, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      fan.rotation.x = -Math.PI / 2; fan.rotation.z = -e.dir; fan.position.copy(toWorld(e.tower.x, e.tower.y, 0.12));
      addFx(fan, 0.22, (f, k) => { fan.material.opacity = 0.6 * k; });
      if (!save.low) puff(toWorld(e.tower.x + Math.cos(e.dir) * e.range * 0.6, e.tower.y + Math.sin(e.dir) * e.range * 0.6, 0.3), 0xff9ae8, 3);
      if (Math.random() < 0.5) sfx('chain');
    } else if (e.t === 'ring') {
      groundRing(e.tower, 0xffe066, e.range, 0.5); const v = towerViews.get(e.tower.id); if (v) v.pulse = 1; sfx('ring');
    } else if (e.t === 'sleep') {
      groundRing(e.tower, 0xb8c8ff, e.range, 1.1); const v = towerViews.get(e.tower.id); if (v) v.pulse = 1; sfx('lullaby');
      for (const g of game.ghosts) if (g.stun > 0 && (g.x - e.tower.x) ** 2 + (g.y - e.tower.y) ** 2 <= e.range * e.range) zzz(g);
    } else if (e.t === 'mine') {
      sfx('blub');
    } else if (e.t === 'boom') {
      const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: e.glue ? 0xff7aa0 : 0xff5a3a, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.m.x, e.m.y, 0.08));
      addFx(ring, 0.45, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * e.blast); ring.material.opacity = k; });
      puff(toWorld(e.m.x, e.m.y, 0.2), e.glue ? 0xff7aa0 : 0xff6a4a, 6); sfx('boom');
    } else if (e.t === 'star') {
      beamBetween(ghostPos(e.to).add(new Vector3(-1.2, 3.5, -0.6)), ghostPos(e.to), 0xdfe8ff, 0.05, 0.3); puff(ghostPos(e.to), 0xdfe8ff, 5); sfx('star');
    } else if (e.t === 'ground') {
      puff(ghostPos(e.g), 0x9fb8ff, 5);
    } else if (e.t === 'catch') {
      beamBetween(toWorld(e.tower.x, e.tower.y, 0.95), ghostPos(e.to), 0xe0b0ff, 0.04, 0.4); puff(ghostPos(e.to), 0xe0b0ff, 10); sfx('catch');
    } else if (e.t === 'drone') {
      for (const p of e.pos) { const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: 0xff9a5a, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending })); ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(p.x, p.y, 0.1)); const r = game.stats_(e.tower).hitR; addFx(ring, 0.3, (f, k) => { ring.scale.setScalar(r * (0.5 + (1 - k) * 0.5)); ring.material.opacity = k * 0.6; }); }
      sfx('buzz');
    } else if (e.t === 'ping') {
      const d = PHONES[e.p.kind], R = d.global ? Math.max(game.level.W, game.level.H) * 0.75 : PHONE_R;
      const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: d.color, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.p.x, e.p.y, 0.06));
      addFx(ring, d.global ? 1.4 : 0.8, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * R); ring.material.opacity = k * 0.8; });
      sfx(e.p.kind === 'alarm' ? 'alarm' : 'ping');
    } else if (e.t === 'pulse') {
      const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: 0x7fd8c8, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.tower.x, e.tower.y, 0.05));
      addFx(ring, 0.9, (f, k) => { ring.scale.setScalar(0.3 + (1 - k) * e.range); ring.material.opacity = k * 0.7; });
      const v = towerViews.get(e.tower.id); if (v) v.pulse = 1;
    } else if (e.t === 'splash') {
      const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: 0xff8a4c, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.tower.x, e.tower.y, 0.08));
      addFx(ring, 0.4, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * e.range); ring.material.opacity = k * 0.8; });
      const v = towerViews.get(e.tower.id); if (v) v.pop = 1.12;
      sfx('chain');
    } else if (e.t === 'heal') {
      const ring = new Mesh(fxRing, new MeshBasicMaterial({ color: 0x7fe0b0, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.g.x, e.g.y, 0.06));
      addFx(ring, 0.7, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * 1.5); ring.material.opacity = k * 0.6; });
    } else if (e.t === 'shieldBreak') {
      puff(ghostPos(e.g), 0x9fd8ff, 10);
    } else if (e.t === 'pause') {
      puff(ghostPos(e.g), 0xffffff, 5);
    } else if (e.t === 'stunMiss') {
      if (e.g.alive) puff(ghostPos(e.g), 0x8a8f9a, 3);
    } else if (e.t === 'summon') {
      banner(tr('summon'), 2000); sfx('boss');
    } else if (e.t === 'die') {
      const v = ghostViews.get(e.g.id);
      if (v) { v.dying = GHOSTS[e.g.type].boss ? 1.8 : 0.5; v.dyingMax = v.dying; v.dyCol = GHOSTS[e.g.type].color; game.lastKill = e.g.type; puff(v.root.position.clone().setY(0.5), GHOSTS[e.g.type].color, GHOSTS[e.g.type].boss || GHOSTS[e.g.type].gold ? 24 : 8); }
      if (GHOSTS[e.g.type].gold) {
        sfx('gold'); save.life.gold++; store(); unlock('gold'); if (save.life.gold >= 10) unlock('gold10');
      } else sfx('pop');
    } else if (e.t === 'leak') {
      const v = ghostViews.get(e.g.id);
      if (v) dropGhost(e.g.id);
      // Ruhe-Schutz (siehe RUHE_CAPS): einmal pro Welle Bescheid sagen, wie viel er beim nächsten Mal noch auffängt
      if (e.capped && capNote !== game.night + ':' + game.wave) {
        capNote = game.night + ':' + game.wave;
        banner(tr('ruheCap', { n: e.cap }) + ' ' + (e.next ? tr('ruheCapNext', { n: e.next }) : tr('ruheCapLast')), 4200);
        save.capUsed = game.capUsed; store();
      }
      bedView.shake = e.harm ? 0.5 : 0.15;
      if (e.harm) flash();
      sfx('leak'); if (!tutSeen('leak')) tutShow('leak', 9);
      // Unsichtbarer Geist am Bett und kein Tagebuch auf dem Feld: auf Leicht und Normal einmal pro Nacht anhalten und erklären
      if (!e.g.visible && (game.diffId === 'easy' || game.diffId === 'normal') && !game.invisHint && !game.towers.some((t) => t.type === 'tagebuch')) { game.invisHint = true; setTimeout(invisHint, 250); }
    } else if (e.t === 'goldGone') {
      const v = ghostViews.get(e.g.id);
      if (v) dropGhost(e.g.id);
    } else if (e.t === 'light') {
      sfx('light'); banner(tr('lightOn'), 1200); unlock('light');
    } else if (e.t === 'phone') {
      makePhone(e.p); sfx('phone');
      if (!save.phoneSeen) { save.phoneSeen = true; store(); banner(tr('phoneMsg'), 4200); }
    } else if (e.t === 'snack') {
      makeSnack(e.p); sfx('star');
      if (!save.snackSeen) { save.snackSeen = true; store(); banner(tr('snackMsg'), 4200); }
    } else if (e.t === 'snackGot') {
      const v = snackViews.get(e.p.id); if (v) puff(v.g.position.clone().setY(0.3), 0xffd27a, 12);
      removeSnack(e.p.id); sfx('catch');
      const d = SNACKS[e.p.kind];
      toast(`${d.icon} ${d.name}: ${e.p.kind === 'keks' ? '+' + e.v + ' ' + tr('sMut') : e.p.kind === 'milch' ? '+' + e.v + ' ' + tr('sRuhe') : d.fx}`);
    } else if (e.t === 'snackGone') {
      const v = snackViews.get(e.p.id); if (v) puff(v.g.position.clone().setY(0.2), 0x8a8f9a, 6);
      removeSnack(e.p.id);
    } else if (e.t === 'phoneOff') {
      removePhone(e.p.id); sfx('phoneOff');
      save.life.phones++; store(); if (save.life.phones >= 10) unlock('phone10');
    } else if (e.t === 'waveEnd') {
      sfx('wave');
      buildPause();
      if (game.state === 'build') { banner(tr('waveDone', { w: e.wave, b: waveBonus(e.wave) }), 1800); checkUpdate(); pushLive(runEntry(game.night - 1, game.wave)); setTimeout(ghostIntro, 900); }
    }
  }
  game.events.length = 0;
}

// ---------------------------------------------------------------- Flüsterblasen und Hinweise
const bubbles = [];
function whisper(g) {
  const el = document.createElement('div');
  el.className = 'whisper';
  // Farbe des Geistes für den Schein der Gedankenblase
  el.style.setProperty('--c', '#' + GHOSTS[g.type].color.toString(16).padStart(6, '0'));
  // eigene Sprüche der Geisterart, sonst die allgemeinen; Bosse und der gute Gedanke nur ihre eigenen
  const d = GHOSTS[g.type], own = GHOST_WHISPERS[g.type], pick = (a) => a[Math.floor(Math.random() * a.length)];
  el.textContent = own && (d.boss || d.gold || g.type === 'grossalb' || Math.random() < 0.55) ? pick(own) : pick(WHISPERS);
  $('ui').appendChild(el);
  bubbles.push({ el, g, life: 3.2 });
}
function updateBubbles(dt) {
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.life -= dt;
    const v = ghostViews.get(b.g.id);
    if (b.life <= 0 || !v) { b.el.remove(); bubbles.splice(i, 1); continue; }
    const p = v.root.position.clone().setY(1.3).project(camera);
    b.el.style.transform = `translate(${(p.x * 0.5 + 0.5) * innerWidth}px, ${(-p.y * 0.5 + 0.5) * innerHeight}px) translate(-20px, calc(-100% - 14px))`;
    b.el.style.opacity = Math.min(1, b.life * 2);
  }
}
let bannerTimer = 0;
function banner(text, ms = 2200) {
  const el = $('banner');
  el.textContent = text; el.classList.add('on');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => el.classList.remove('on'), ms);
}
function flash() {
  const el = $('flash');
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}

// ---------------------------------------------------------------- Eingabe
const ray = new Raycaster(), mouse = new Vector2(), floor = new Plane(new Vector3(0, 1, 0), 0);
let downAt = null, hoverTile = null;
function tileFromEvent(ev) {
  const r = renderer.domElement.getBoundingClientRect();
  mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const p = new Vector3();
  if (!ray.ray.intersectPlane(floor, p)) return null;
  const x = Math.round(p.x + W2), y = Math.round(p.z + H2);
  if (x < 0 || y < 0 || x >= game.level.W || y >= game.level.H) return null;
  return { x, y };
}
renderer.domElement.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY, b: e.button }; setSheet(false); if (tipEl === renderer.domElement) { gtip.hidden = true; tipEl = null; modTipAt = ''; } });
let pending = null;
let modTipAt = '';
renderer.domElement.addEventListener('pointermove', (e) => {
  if (!game || e.pointerType === 'touch') return;
  hoverTile = tileFromEvent(e);
  // Maus über einem besonderen Feld: kurz zeigen, was es tut
  // Maus über einem Handy: was es gerade tut und dass Antippen es stumm schaltet
  const sn = hoverTile && game.snackAt(hoverTile.x, hoverTile.y);
  const ph = sn || (hoverTile && game.phoneAt(hoverTile.x, hoverTile.y));
  const m = !ph && hoverTile && game.tileModAt(hoverTile.x, hoverTile.y), key = sn ? 'sn' + sn.id : ph ? 'ph' + ph.id : m ? m.x + ',' + m.y : '';
  // als Tooltip direkt an der Maus (wie die übrigen Tooltips im Spiel)
  if (key !== modTipAt) {
    modTipAt = key;
    if (ph || m) { tipEl = renderer.domElement; gtip.className = ''; if (sn) gtip.innerHTML = snackTipHtml(sn); else if (ph) gtip.innerHTML = phoneTipHtml(ph); else gtip.textContent = tileModText(m); gtip.hidden = false; } else if (tipEl === renderer.domElement) { gtip.hidden = true; tipEl = null; }
  }
  if ((ph || m) && !gtip.hidden) placeTip(e);
});
renderer.domElement.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') { hoverTile = null; modTipAt = ''; if (tipEl === renderer.domElement) { gtip.hidden = true; tipEl = null; } } });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downAt || !game) return;
  const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
  const b = downAt.b; downAt = null;
  if (moved > 6) return;
  if (b === 2) { setBuild(null); select(null); return; }
  if (b !== 0) return;
  const t = tileFromEvent(e);
  hoverTile = t;
  if (!t) { select(null); return; }
  const sn = game.snackAt(t.x, t.y);
  if (sn) { if (paused) { sfx('no'); showTip(tr('phonePaused')); } else { game.collectSnack(sn); handleEvents(); } return; }
  const ph = game.phoneAt(t.x, t.y);
  // Handys nur im laufenden Spiel stummschalten, nicht in der Pause
  if (ph) { if (paused) { sfx('no'); showTip(tr('phonePaused')); } else { game.dismissPhone(ph); handleEvents(); } return; }
  const tower = game.towerAt(t.x, t.y);
  if (tower) { setBuild(null); select(tower); return; }
  if (!buildType && game.tileAt(t.x, t.y) === CLUTTER) { select({ clutter: true, x: t.x, y: t.y }); return; }
  if (!buildType && game.tileModAt(t.x, t.y)) { select(null); showTip(tileModText(game.tileModAt(t.x, t.y))); return; }
  if (buildType && e.pointerType === 'touch' && !(pending && pending.x === t.x && pending.y === t.y)) {
    // Auf dem Handy: erst antippen zeigt Platz und Reichweite, zweites Antippen baut
    pending = t; hoverTile = t; showTip((game.canBuild(t.x, t.y) ? tr('tapAgain') : tr('cantBuild')) + (game.tileModAt(t.x, t.y) ? ' ' + tileModText(game.tileModAt(t.x, t.y)) : ''));
    return;
  }
  if (buildType) {
    pending = null;
    if (game.canBuild(t.x, t.y)) {
      const nt = game.build(buildType, t.x, t.y);
      // Mit Bau-Pause am Handy endet das Bauen nach jedem Turm, damit das Spiel weiterläuft
      if (nt) { makeTower(nt); sfx('build'); tutDone('build'); if (buildPaused || (!e.shiftKey && game.mut < game.costOf(buildType))) setBuild(null); else if (isTouch) showTip(tr('tapNext', { name: TOWERS[buildType].name })); }
      else { sfx('no'); banner(tr('noMut'), 1200); }
    } else sfx('no');
    return;
  }
  select(null);
});
renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

function setBuild(type) {
  if (type && game && game.isLocked(type)) { sfx('no'); showTip(tr('lockedTip', { name: TOWERS[type].name })); return; }
  buildType = type && buildType !== type ? type : type ? null : null;
  pending = null;
  if (isTouch) hoverTile = null;
  if (type) select(null);
  showTip(buildType ? `${TOWERS[buildType].name}: ${save.info ? TOWERS[buildType].desc + ' ' : ''}${isTouch ? tr('tapFree') : ''}` : '');
  document.querySelectorAll('.tbtn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === buildType)));
  // Beim Platzieren lassen die Infos oben links Klicks aufs Feld durch
  document.body.classList.toggle('placing', !!buildType);
  if (type) setSheet(false);
  sheetLabel();
  buildPause();
}
// Handy: Spiel pausiert, solange das Fach offen ist oder ein Turm zum Bauen gewählt ist (abschaltbar)
let buildPaused = false;
const sheetOpen = () => { const b = document.getElementById('towers'); return !!(b && b.classList.contains('sheet')); };
function buildPause() {
  const want = !!(game && isSmall() && save.sheetPause !== false && (sheetOpen() || buildType) && game.state === 'wave');
  if (want && !paused) { paused = true; buildPaused = true; }
  else if (!want && buildPaused) { paused = false; buildPaused = false; }
}
function bpLabel() {
  const b = document.getElementById('bpBtn'); if (!b) return;
  b.setAttribute('aria-pressed', String(save.sheetPause !== false)); b.textContent = tr('bpBtn');
}
// Handy: Kaufmenü als Fach, das von unten aufklappt. Zu ist nur ein Knopf mit dem gewählten Turm zu sehen.
function setSheet(open) {
  const bar = $('towers'); if (!bar) return;
  bar.classList.toggle('sheet', !!open);
  const b = document.getElementById('sheetBtn'); if (b) b.setAttribute('aria-expanded', String(!!open));
  // Einmal beim ersten Öffnen erklären, dass das Spiel jetzt pausiert, und wie man das abschaltet
  const n = document.getElementById('bpNote');
  if (n) n.hidden = !(open && !save.sheetPauseSeen);
  buildPause();
}
function sheetLabel() {
  const b = document.getElementById('sheetBtn'); if (!b) return;
  const d = buildType && TOWERS[buildType];
  b.innerHTML = `<span class="chev" aria-hidden="true">▴</span> ${tr('shop')} <small>(${TOWER_ORDER.length})</small>${d ? `<span class="cur" style="--c:#${d.color.toString(16).padStart(6, '0')}"><span class="dot"></span>${d.name} · ${game ? game.costOf(buildType) : d.cost}</span>` : ''}`;
}
let tipTimer = 0;
function showTip(text) {
  const el = $('tip'); if (!el) return;
  el.textContent = text; el.hidden = !text;
  clearTimeout(tipTimer);
  if (text && !buildType) tipTimer = setTimeout(() => (el.hidden = true), 2500);
}
function select(t) {
  selected = t;
  renderPanel();
  updateSight();
  requestAnimationFrame(nudgeCam);
}
// Handy hochkant: Das Panel liegt unten über der Karte. Liegt das gewählte Licht dahinter,
// schiebt die Kamera kurz nach, damit Licht, Reichweite und Wegmarkierung sichtbar bleiben.
function groundAt(cx, cy) {
  const r = renderer.domElement.getBoundingClientRect();
  mouse.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const p = new Vector3();
  return ray.ray.intersectPlane(floor, p) ? p : null;
}
function nudgeCam() {
  const narrow = innerWidth <= 760 && innerHeight > 500;
  let want = new Vector3();
  if (narrow && selected && !selected.clutter) {
    const panel = $('panel'), top = panel.hidden ? innerHeight : panel.getBoundingClientRect().top;
    const head = 120, free = top - head;
    const sp = toWorld(selected.x, selected.y, 0).project(camera), sy = (-sp.y + 1) / 2 * innerHeight, sx = (sp.x + 1) / 2 * innerWidth;
    if (free > 120 && (sy > top - 30 || sy < head)) {
      const goal = groundAt(sx, head + free * 0.5), now = groundAt(sx, sy);
      if (goal && now) want = camShift.clone().add(now.sub(goal)).setY(0);
    } else want = camShift.clone();
  }
  if (want.distanceTo(camShift) < 0.05) return;
  camNudge = { from: camShift.clone(), to: want, t: 0 };
}
let selShown = false;
function stepCamNudge(dt) {
  // Panel offen: auf dem Handy blendet CSS die Info-Liste aus (body.hasSel), damit Platz für die Karte bleibt
  const on = !$('panel').hidden;
  if (on !== selShown) { selShown = on; document.body.classList.toggle('hasSel', on); if (on) requestAnimationFrame(nudgeCam); }
  if (!camNudge) return;
  camNudge.t = Math.min(1, camNudge.t + dt / 0.35);
  const k = 1 - Math.pow(1 - camNudge.t, 3);
  const next = camNudge.from.clone().lerp(camNudge.to, k), d = next.clone().sub(camShift);
  controls.target.add(d); camera.position.add(d); camShift.copy(next);
  if (camNudge.t >= 1) camNudge = null;
}
// Leuchtturm ausgewählt: Felder, die er wegen Kram nicht sieht, rötlich; die 2 Felder direkt davor grau
// Auch schon beim Platzieren: Vorschau für das Feld unter dem Zeiger
let sightMesh = null, sightKey = '';
function sightSource() {
  if (!game) return null;
  if (buildType && TOWERS[buildType].kind === 'snipe' && hoverTile && game.canBuild(hoverTile.x, hoverTile.y)) return { type: buildType, x: hoverTile.x, y: hoverTile.y, minRange: game.statsFor(buildType, 1, null, hoverTile.x, hoverTile.y).minRange, key: `p${hoverTile.x},${hoverTile.y}` };
  const t = selected;
  if (t && !t.clutter && TOWERS[t.type].kind === 'snipe') return { type: t.type, x: t.x, y: t.y, minRange: game.stats_(t).minRange, key: `s${t.id}:${t.level}${t.path || ''}` };
  return null;
}
function syncSight() {
  const src = sightSource();
  const key = src ? src.key + '|' + game.cleared.length : '';
  if (key !== sightKey) { sightKey = key; updateSight(src); }
}
function updateSight(t = sightSource()) {
  if (sightMesh) { sightMesh.parent && sightMesh.parent.remove(sightMesh); sightMesh.geometry.dispose(); sightMesh = null; }
  if (!t || !game) return;
  const L = game.level, minR = t.minRange, cells = [];
  for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
    if ((x === t.x && y === t.y) || game.tileAt(x, y) === CLUTTER) continue;
    const near = (x - t.x) ** 2 + (y - t.y) ** 2 < minR * minR;
    if (near) cells.push([x, y, 0]); else if (!game.clearSight(t, { x, y })) cells.push([x, y, 1]);
  }
  if (!cells.length) return;
  sightMesh = new InstancedMesh(new PlaneGeometry(0.96, 0.96), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, depthWrite: false }), cells.length);
  const o = new Object3D(), c = new Color();
  cells.forEach(([x, y, k], i) => {
    o.position.copy(toWorld(x, y, 0.03)); o.rotation.set(-Math.PI / 2, 0, 0); o.updateMatrix();
    sightMesh.setMatrixAt(i, o.matrix); sightMesh.setColorAt(i, c.setHex(k ? 0xff3d55 : 0x8a90a8));
  });
  sightMesh.renderOrder = 2;
  world.add(sightMesh);
}

addEventListener('keydown', (e) => {
  if (!game || e.target.closest('input,textarea')) return;
  const keys = barOrder();
  // Tasten 1–9 und 0 (= 10) wählen die ersten zehn Türme der Liste
  if (/^[0-9]$/.test(e.key) && keys[(+e.key || 10) - 1]) setBuild(keys[(+e.key || 10) - 1]);
  // Leertaste pausiert (auch wenn gerade ein Knopf den Fokus hat, sonst würde der zusätzlich ausgelöst), Enter startet die Welle
  else if (e.key === ' ') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); togglePause(); }
  else if (e.key === 'Enter' || e.key === 'n') { if (e.target.closest('button,select')) return; e.preventDefault(); startWave(); }
  else if (e.key === 'Escape') { if ($('ctl').classList.contains('open')) setOpen(false); else { setBuild(null); select(null); } }
  else if (e.key === 'u' && selected && !selected.clutter) doUpgrade();
  else if (e.key === 'v' && selected) doSell();
  else if (e.key === 'p') togglePause();
  else if (e.key === 'f') cycleSpeed();
  else if (e.key === 'i') $('infoBtn').click();
  else if (e.key === 'l') useLight();
});

// ---------------------------------------------------------------- Oberfläche
const fmt = (n) => Math.floor(n).toLocaleString(locale());
// Kaufmenü: eine Liste, nach Schadensart gruppiert. Zugeklappt nur Name und Preis, aufgeklappt mit
// Kategorien zum Springen und Beschreibungen. Neue Türme sortieren sich über ihre Schadensart von selbst ein.
const CATS = ['licht', 'funken', 'waerme', 'hilfe'];
const catOf = (k) => TOWERS[k].dtype || 'hilfe';
const catName = (c) => (c === 'hilfe' ? tr('catHelp') : DTYPES[c].name);
const catColor = (c) => (c === 'hilfe' ? '#9fd8c8' : DTYPES[c].color);
// Reihenfolge der Liste = Reihenfolge der Zifferntasten
const barOrder = () => CATS.flatMap((c) => TOWER_ORDER.filter((k) => catOf(k) === c));
function buildBar() {
  setTimeout(applyAdvice, 0);
  const bar = $('towers');
  // Kopf: Kategorien zum Springen und ein Schalter für die Beschreibungen (gleich wie im Menü)
  bar.innerHTML = `<button id="sheetBtn" class="small" aria-expanded="false" aria-controls="tlist"></button>
    <div id="bpNote" hidden><p>${tr('bpNote')}</p><div><button class="small" id="bpKeep">${tr('bpKeep')}</button><button class="small" id="bpOff">${tr('bpOff')}</button></div></div><div class="thead"><div class="tcats">${CATS.filter((c) => TOWER_ORDER.some((k) => catOf(k) === c)).map((c) => `<button class="small" data-cat="${c}" style="--c:${catColor(c)}">${catName(c)}</button>`).join('')}<button class="small" id="descBtn" aria-pressed="${!!save.info}" title="${tr('tInfo')}">${tr('descShort')}</button><button class="small" id="bpBtn" title="${tr('tBp')}"></button></div></div><div class="tlist" id="tlist"></div>`;
  const list = $('tlist');
  $('descBtn').onclick = () => $('infoBtn').click();
  $('sheetBtn').onclick = () => setSheet(!bar.classList.contains('sheet'));
  const bpSeen = (on) => { save.sheetPause = on; save.sheetPauseSeen = true; store(); $('bpNote').hidden = true; bpLabel(); buildPause(); };
  $('bpKeep').onclick = () => bpSeen(true);
  $('bpOff').onclick = () => bpSeen(false);
  $('bpBtn').onclick = () => { save.sheetPause = save.sheetPause === false; save.sheetPauseSeen = true; store(); $('bpNote').hidden = true; bpLabel(); buildPause(); };
  sheetLabel(); bpLabel();
  bar.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => {
    const h = list.querySelector(`[data-cath="${b.dataset.cat}"]`);
    if (h) list.scrollTo({ top: h.offsetTop - list.offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
  }));
  let cat = null;
  barOrder().map((k) => [k, TOWERS[k]]).forEach(([k, d], i) => {
    if (catOf(k) !== cat) {
      cat = catOf(k);
      const h = document.createElement('div'); h.className = 'tcat'; h.dataset.cath = cat; h.style.setProperty('--c', catColor(cat)); h.textContent = catName(cat);
      list.appendChild(h);
    }
    const b = document.createElement('button');
    b.className = 'tbtn'; b.dataset.type = k; b.setAttribute('aria-pressed', 'false');
    b.style.setProperty('--c', '#' + d.color.toString(16).padStart(6, '0'));
    const cost = game ? game.costOf(k) : d.cost, nc = game ? game.nightCostOf(k) : d.cost, locked = game && game.isLocked(k), cm = nc > d.cost ? 'up' : nc < d.cost ? 'down' : '';
    b.classList.toggle('locked', !!locked); b.disabled = !!locked;
    b.innerHTML = `<span class="dot"></span><b>${d.name}</b><span class="cost">${locked ? `<em class="lock">${tr('locked')}</em>` : `<span class="cv ${cm}">${cost}</span>`} ${tr('sMut')}${d.dtype ? ` · <i style="color:${DTYPES[d.dtype].color}">${DTYPES[d.dtype].name}</i>` : ''}</span><kbd>${i < 9 ? i + 1 : i === 9 ? 0 : ''}</kbd><small class="tdesc">${d.desc}</small>`;
    b.title = d.desc;
    b.onclick = () => setBuild(k);
    list.appendChild(b);
  });
  viewOffset();
}
// Am Rechner sitzt das Kaufmenü rechts: das Zimmer rückt um die halbe Breite nach links, damit nichts verdeckt wird
function sideW() { const bar = document.getElementById('towers'); return bar && !isSmall() ? bar.offsetWidth + 12 : 0; }
function viewOffset() {
  const w = innerWidth, h = innerHeight, side = sideW();
  if (side) camera.setViewOffset(w, h, side / 2, 0, w, h); else camera.clearViewOffset();
}
const targetNames = () => ({ first: tr('tFirst'), last: tr('tLast'), strong: tr('tStrong') });
const ROMAN = ['I', 'II', 'III', 'IV'];
// Text zu den Resistenzen eines Geists, z. B. "Licht ½, Wärme ×1,5"
function resText(type) {
  const r = GHOSTS[type].res;
  return Object.entries(r).map(([k, v]) => `${DTYPES[k].name} ${v < 1 ? '−' : '+'}${Math.round(Math.abs(1 - v) * 100)} %`).join(', ');
}
function panelKey() {
  const t = selected;
  if (!t || !game) return '';
  if (t.clutter) return `c${t.x},${t.y},${game.mut >= game.clearCost()}`;
  return [t.id, t.level, t.path, t.target, t.userSet, t.spent, t.level < MAX_LEVEL && game.mut >= game.upCost(t), game.state === 'wave'].join('|');
}
function renderClutterPanel(c) {
  const p = $('panel'), kind = (game.level.clutter.find((k) => k.x === c.x && k.y === c.y) || {}).kind || 'socken', cost = game.clearCost();
  p.hidden = false;
  p.innerHTML = `
    <button class="small close" id="panelClose" aria-label="${tr('close')}">✕</button>
    <h3>${tr('k_' + kind)}</h3>
    <p class="desc">${tr('clutterDesc')}</p>
    <div class="acts"><button id="clearBtn" ${game.mut < cost ? 'disabled' : ''}>${tr('clearBtn')} <b>${cost} ${tr('sMut')}</b></button></div>`;
  $('clearBtn').onclick = () => {
    if (!game.clearClutter(c.x, c.y)) { sfx('no'); return; }
    const m = clutterViews.get(c.x + ',' + c.y);
    if (m) { puff(m.position.clone().setY(0.3), 0xc9b8a0, 12); world.remove(m); clutterViews.delete(c.x + ',' + c.y); }
    game.level.clutter = game.level.clutter.filter((k) => !(k.x === c.x && k.y === c.y));
    sfx('clear'); select(null);
    if (game.stats.cleared >= 5) unlock('tidy');
  };
  $('panelClose').onclick = () => select(null);
  p.dataset.key = panelKey();
}
let pathHover = null; // { id, p }: Pfad, über dem die Maus bei der Pfadwahl steht
function renderPanel() {
  const p = $('panel');
  if (selected && selected.clutter) { if (game.tileAt(selected.x, selected.y) === CLUTTER) return renderClutterPanel(selected); selected = null; }
  if (!selected || !game.towers.includes(selected)) { p.hidden = true; selected = null; return; }
  const t = selected, d = TOWERS[t.type], s = game.stats_(t);
  const choose = game.needsPath(t);
  const uc = t.level < MAX_LEVEL ? game.upCost(t) : 0;
  // Bei der Pfadwahl zeigt Hovern über einen Pfad schon die Werte von Stufe III mit diesem Pfad
  const hp = choose && pathHover && pathHover.id === t.id ? pathHover.p : null;
  const next = t.level < MAX_LEVEL && !choose ? game.statsFor(t.type, t.level + 1, t.path, t.x, t.y) : hp ? game.statsFor(t.type, t.level + 1, hp, t.x, t.y) : null;
  // Verbesserungen grün, Verschlechterungen rot (low: kleiner ist besser, z. B. Sekunden bis zum nächsten Mal)
  const line = (label, a, b, f = (x) => x.toFixed(1), low = false) => `<div><span>${label}</span> ${f(a)}${b != null && f(b) !== f(a) ? ` <i class="${(b < a) !== low ? 'worse' : ''}">→ ${f(b)}</i>` : ''}</div>`;
  const pct = (x) => Math.round(x * 100) + ' %';
  const mode = t.type === 'lampe' && !t.userSet ? 'strong' : t.target;
  const aims = d.kind === 'bolt' || d.kind === 'beam' || d.kind === 'chain' || d.kind === 'snipe' || d.kind === 'ignite' || d.kind === 'charge';
  const pathInfo = t.path ? `<p class="pathnow"><b>${d.paths[t.path].name}:</b> ${d.paths[t.path].desc}</p>` : '';
  const pathBtns = choose ? `
    <p class="note">${tr('pathHint')}</p>
    <div class="paths">${['a', 'b'].map((k) => `
      <button class="pathbtn${hp === k ? ' hov' : ''}" data-p="${k}" ${game.mut < game.upCost(t, k) ? 'disabled' : ''}>
        <b>${d.paths[k].name}</b><small>${d.paths[k].desc}</small><em>${game.upCost(t, k)} ${tr('sMut')}</em>
      </button>`).join('')}</div>` : '';
  p.hidden = false;
  p.innerHTML = `
    <button class="small close" id="panelClose" aria-label="${tr('close')}">✕</button>
    <h3>${d.name} <small>${tr('level')} ${ROMAN[t.level - 1]}</small></h3>
    <p class="desc">${d.desc}</p>
    ${pathInfo}
    ${game.tileModAt(t.x, t.y) ? `<p class="tilemod">${tileModHtml(game.tileModAt(t.x, t.y))}</p>` : ''}
    <div class="facts">
      ${d.dtype ? `<div><span>${tr('fDtype')}</span> <i style="color:${DTYPES[d.dtype].color}">${DTYPES[d.dtype].name}</i></div>` : ''}
      ${s.dmg || next?.dmg ? line(tr('fDmg'), s.dmg, next?.dmg) : ''}
      ${s.rate && (s.dmg || next?.dmg) ? line(tr('fRate'), s.rate, next?.rate, (x) => x.toFixed(2)) : ''}
      ${line(tr('fRange'), s.range, next?.range, (x) => (x >= 50 ? '∞' : x.toFixed(1)))}
      ${d.kind === 'snipe' ? `<div><span>${tr('fSight')}</span> ${Math.round(game.sightShare(t.x, t.y, s.minRange) * 100)} %</div>` : ''}
      ${s.slow || next?.slow ? line(tr('fSlow'), s.slow, next?.slow, pct) : ''}
      ${s.chain || next?.chain ? line(tr('fChain'), s.chain, next?.chain, (x) => String(x)) : ''}
      ${s.targets > 1 || next?.targets > 1 ? line(tr('fTargets'), s.targets, next?.targets, (x) => String(x)) : ''}
      ${s.stun || next?.stun ? line(tr('fStun'), s.stun, next?.stun, (x) => x.toFixed(1) + ' s') : ''}
      ${s.stunCh || next?.stunCh ? line(tr('fStunCh'), s.stunCh, next?.stunCh, pct) : ''}
      ${s.splash || next?.splash ? line(tr('fSplash'), s.splash, next?.splash, pct) : ''}
      ${s.execute || next?.execute ? line(tr('fExecute'), s.execute, next?.execute, pct) : ''}
      ${s.shieldMul > 1 || next?.shieldMul > 1 ? line(tr('fShield'), s.shieldMul, next?.shieldMul, (x) => '×' + x) : ''}
      ${s.bossMul > 1 || next?.bossMul > 1 ? line(tr('fBoss'), s.bossMul, next?.bossMul, (x) => '×' + x) : ''}
      ${s.pierce || next?.pierce ? line(tr('fPierce'), +s.pierce, next && +next.pierce, (x) => (x ? tr('yes') : tr('no'))) : ''}
      ${s.ramp || next?.ramp ? line(tr('fRamp'), 1 + s.ramp, next && 1 + next.ramp, (x) => '×' + x.toFixed(1)) : ''}
      ${s.jump || next?.jump ? line(tr('fJump'), s.jump, next?.jump, pct) : ''}
      ${s.spark || next?.spark ? line(tr('fSpark'), s.spark, next?.spark) : ''}
      ${s.burn || next?.burn ? line(tr('fBurn'), s.burn, next?.burn) : ''}
      ${s.mark || next?.mark ? line(tr('fMark'), s.mark, next?.mark, pct) : ''}
      ${s.pause || next?.pause ? line(tr('fPause'), s.pause, next?.pause, (x) => x.toFixed(1) + ' s') : ''}
      ${s.sleep || next?.sleep ? line(tr('fSleep'), s.sleep, next?.sleep, (x) => x.toFixed(1) + ' s') : ''}
      ${s.sleep || d.kind === 'mine' || d.kind === 'charge' ? line(tr('fEvery'), 1 / s.rate, next && 1 / next.rate, (x) => x.toFixed(1) + ' s', true) : ''}
      ${s.heat || next?.heat ? line(tr('fHeat'), s.heat, next?.heat) : ''}
      ${s.stacks || next?.stacks ? line(tr('fStacks'), s.stacks, next?.stacks, (x) => String(x)) : ''}
      ${s.spread || next?.spread ? line(tr('fSpread'), s.spread, next?.spread, (x) => String(x)) : ''}
      ${s.mines || next?.mines ? line(tr('fMines'), s.mines, next?.mines, (x) => String(x)) : ''}
      ${s.blast || next?.blast ? line(tr('fBlast'), s.blast, next?.blast) : ''}
      ${s.glue || next?.glue ? line(tr('fGlue'), s.glue, next?.glue, (x) => x.toFixed(0) + ' s') : ''}
      ${s.star || next?.star ? line(tr('fStar'), s.star, next?.star) : ''}
      ${s.buffDmg || next?.buffDmg ? line(tr('fBuffDmg'), s.buffDmg, next?.buffDmg, pct) : ''}
      ${s.buffRate || next?.buffRate ? line(tr('fBuffRate'), s.buffRate, next?.buffRate, pct) : ''}
      ${s.charges || next?.charges ? line(tr('fCharges'), s.charges, next?.charges, (x) => String(x)) : ''}
      ${s.heal || next?.heal ? line(tr('fHeal'), s.heal, next?.heal, (x) => '+' + x) : ''}
      ${s.drones || next?.drones ? line(tr('fDrones'), s.drones, next?.drones, (x) => String(x)) : ''}
    </div>
    ${aims ? `<div class="target"><span>${tr('aim')}</span>${Object.entries(targetNames()).map(([k, n]) => `<button class="small" data-t="${k}" aria-pressed="${mode === k}">${n}</button>`).join('')}</div>` : ''}
    ${pathBtns}
    <div class="acts">
      ${choose ? '' : `<button id="upBtn" ${t.level >= MAX_LEVEL || game.mut < uc ? 'disabled' : ''}>${t.level < MAX_LEVEL ? `${tr('upgrade')} <b>${uc} ${tr('sMut')}</b>` : tr('maxLevel')}</button>`}
      <button id="sellBtn">${tr('sell')} <b>+${sellValue(t.spent)}</b></button>
    </div>`;
  p.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { t.target = b.dataset.t; t.userSet = true; renderPanel(); }));
  p.querySelectorAll('[data-p]').forEach((b) => {
    b.onclick = () => { pathHover = null; doUpgrade(b.dataset.p); };
    const on = () => { if (!pathHover || pathHover.p !== b.dataset.p || pathHover.id !== t.id) { pathHover = { id: t.id, p: b.dataset.p }; renderPanel(); } };
    const off = () => { if (pathHover && pathHover.p === b.dataset.p) { pathHover = null; renderPanel(); } };
    b.onmouseenter = on; b.onfocus = on; b.onmouseleave = off; b.onblur = off;
  });
  if ($('upBtn')) $('upBtn').onclick = () => doUpgrade();
  $('sellBtn').onclick = doSell;
  $('panelClose').onclick = () => select(null);
  p.dataset.key = panelKey();
}
function doUpgrade(path) {
  if (selected && game.upgrade(selected, path)) { refreshTower(selected); sfx('build'); if (selected.level >= MAX_LEVEL) unlock('maxed'); renderPanel(); }
}
function doSell() {
  if (!selected || selected.clutter) return;
  const v = towerViews.get(selected.id);
  if (v) { puff(v.g.position.clone().setY(0.4), 0xffd27a, 10); world.remove(v.g); v.drones.forEach((d) => world.remove(d)); towerViews.delete(selected.id); }
  game.sell(selected); sfx('sell'); select(null);
}

// Dynamische Geisterzahl als kleines Etikett, z. B. „+20 %“, mit Erklärung im Tooltip
function scaleTag(g) {
  const p = Math.round((g.scale - 1) * 100);
  if (!p || !g.preview) return '';
  const last = g.lastProg == null ? '' : ' ' + tr('scaleLast', { p: Math.round(g.lastProg * 100) });
  return ` <span class="scl ${p > 0 ? 'up' : 'down'}" title="${tr('scaleTip')}${last}">${p > 0 ? '+' : '−'}${Math.abs(p)} %</span>`;
}
// Turmpreise dieser Nacht (Hart/Nightmare): stehen die ganze Nacht unter der Wellen-Liste
// Thema der Nacht und welche Schadensarten heute gut bzw. schwach sind
const dtChip = (d, cls) => `<span class="dchip ${cls}" style="--c:${DTYPES[d].color}">${DTYPES[d].name}</span>`;
function themeLine(g) {
  if (!g.themes) return '';
  const dt = (d, cls, key) => `<span class="gh dt" style="--c:${DTYPES[d].color}">${DTYPES[d].name}</span><span class="tmod ${cls}">${tr(key)}</span>`;
  const items = [...g.advice.good.map((d) => dt(d, 'down', 'goodVs')), ...g.advice.bad.map((d) => dt(d, 'up', 'weakTonight'))];
  const row = (its) => `<div class="ilist">${its.map((x) => `<span class="ient">${x}</span>`).join('')}</div>`;
  // Widersprüchliche Themen: jedes Thema mit eigener Zeile, darunter was unterm Strich am meisten bringt
  if (g.advice.weighted) {
    const per = g.themes.map((k) => `<div class="ilist"><span class="ient"><i>${tr('theme_' + k)}:</i></span><span class="ient">${dt(THEMES[k].good, 'down', 'goodVs')}</span><span class="ient">${dt(THEMES[k].bad, 'up', 'badShort')}</span></div>`).join('');
    return `<b>${tr('themeLbl')}:</b> ${g.themes.map((k) => tr('theme_' + k)).join(' + ')}${per}${items.length ? `<div class="ilist"><span class="ient"><b>${tr('overall')}:</b></span>${items.map((x) => `<span class="ient">${x}</span>`).join('')}</div>` : ''}`;
  }
  return `<b>${tr('themeLbl')}:</b> ${g.themes.map((k) => tr('theme_' + k)).join(' + ')}${items.length ? row(items) : ''}`;
}
// Kaufmenü: Rand links grün (empfohlen) oder rot (schwach heute Nacht), Kategorie-Chips genauso
function applyAdvice() {
  if (!game) return;
  const adv = (d) => (game.advice.good.includes(d) ? 'good' : game.advice.bad.includes(d) ? 'bad' : '');
  document.querySelectorAll('.tbtn').forEach((b) => {
    const a = adv(TOWERS[b.dataset.type].dtype);
    b.classList.toggle('adv-good', a === 'good'); b.classList.toggle('adv-bad', a === 'bad');
    b.title = a ? tr(a === 'good' ? 'tRecGood' : 'tRecBad') : '';
  });
  document.querySelectorAll('[data-cat]').forEach((b) => { const a = adv(b.dataset.cat); b.classList.toggle('adv-good', a === 'good'); b.classList.toggle('adv-bad', a === 'bad'); });
}
// Neue Geister vor der Welle vorstellen: Bild, kurze Beschreibung, was gut und was schlecht dagegen ist
let thumbR = null;
const thumbCache = {};
function ghostThumb(type) { return thumbOf('g:' + type, (g) => buildGhostLook(type, GHOSTS[type], g)); }
// Lichter: Modell wie im Zimmer bauen, aus der Szene nehmen und einzeln fotografieren
function towerThumb(type) {
  return thumbOf('t:' + type, (g) => {
    const fake = { id: '__thumb_' + type, type, x: 0, y: 0, level: 1, path: null };
    const v = makeTower(fake);
    world.remove(v.g); towerViews.delete(fake.id);
    for (const d of v.drones) { world.remove(d); d.visible = true; d.position.set(0.35, 0.75, 0.2); g.add(d); }
    v.glow.visible = false; v.up.visible = false; v.g.position.set(0, 0, 0);
    if (v.head.userData.sky) v.head.userData.sky.sky.visible = false;
    g.add(v.g);
  });
}
function thumbOf(key, build) {
  const type = key;
  if (thumbCache[type] !== undefined) return thumbCache[type];
  try {
    if (!thumbR) { thumbR = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); thumbR.setPixelRatio(1); thumbR.setSize(180, 180); thumbR.outputColorSpace = SRGBColorSpace; }
    const sc = new Scene();
    sc.add(new HemisphereLight(0xdfe6ff, 0x30283a, 1.6));
    const dl = new DirectionalLight(0xffffff, 1.4); dl.position.set(3, 4, 2); sc.add(dl);
    const g = new Group(); build(g); sc.add(g);
    const box = new Box3();
    g.updateMatrixWorld(true);
    // nur sichtbare, echte Teile zählen: unsichtbare Reichweiten-Glows und flache Schein-Flächen würden das Bild winzig machen
    g.traverse((o) => { if (!o.isMesh || o.geometry === planeGeo) return; for (let p = o; p; p = p.parent) if (!p.visible) return; box.expandByObject(o); });
    if (box.isEmpty()) box.setFromObject(g);
    const c = box.getCenter(new Vector3()), sz = box.getSize(new Vector3()).length();
    const cam = new PerspectiveCamera(32, 1, 0.01, 100);
    cam.position.set(c.x + sz * 1.3, c.y + sz * 0.5, c.z + sz * 0.68); cam.lookAt(c);
    thumbR.render(sc, cam);
    thumbCache[type] = thumbR.domElement.toDataURL();
  } catch (e) { thumbCache[type] = ''; }
  return thumbCache[type];
}
// Licht-Karte für den Tooltip: Bild, Name, Schadensart, Beschreibung
function towerCard(k) {
  const d = TOWERS[k], img = towerThumb(k), dt = DTYPES[d.dtype];
  return `<div class="gcard">${img ? `<img src="${img}" alt="" width="120" height="120">` : ''}<div><b>${d.name}</b>${dt ? `<p class="gvs"><span class="dchip" style="--c:${dt.color}">${dt.name}</span></p>` : ''}<p>${d.desc}</p><p class="gvs">${tr('dupNote', { p: Math.round(DUP_COST * 100) })}</p></div></div>`;
}
// Geister-Karte: im Vorstellungs-Popup und als Tooltip über der Wellenliste
function ghostCard(k) {
  const d = GHOSTS[k], r = d.res || {}, good = Object.keys(r).filter((x) => r[x] > 1), bad = Object.keys(r).filter((x) => r[x] < 1);
  const img = ghostThumb(k);
  return `<div class="gcard">${img ? `<img src="${img}" alt="" width="120" height="120">` : ''}<div><b>${d.name}</b><p>${d.info}</p>${d.ccRes >= 0.2 ? `<p class="gvs">${tr(d.ccRes >= 0.5 ? 'cc3' : d.ccRes >= 0.3 ? 'cc2' : 'cc1')}</p>` : ''}
    ${good.length ? `<p class="gvs">${good.map((x) => dtChip(x, 'good')).join(' ')} ${tr('goodVs')}</p>` : ''}${[[bad.filter((x) => r[x] <= 0.6), 'badVs'], [bad.filter((x) => r[x] > 0.6), 'badVsMild']].filter(([l]) => l.length).map(([l, key]) => `<p class="gvs">${l.map((x) => dtChip(x, 'bad')).join(' ')} ${tr(key)}</p>`).join('')}</div></div>`;
}
// Eigener Tooltip im Spiel-Look statt dem des Browsers: für alles mit title, Geister bekommen ihre Karte
const gtip = document.createElement('div');
gtip.id = 'gtip'; gtip.hidden = true; document.body.appendChild(gtip);
let tipEl = null;
function placeTip(e) {
  const w = gtip.offsetWidth, h = gtip.offsetHeight;
  let x = e.clientX + 14, y = e.clientY + 18;
  if (x + w > innerWidth - 8) x = Math.max(8, e.clientX - w - 14);
  if (y + h > innerHeight - 8) y = Math.max(8, e.clientY - h - 14);
  gtip.style.left = x + 'px'; gtip.style.top = y + 'px';
}
document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return;
  const el = e.target.closest && e.target.closest('[title],[data-tip],[data-ghost],[data-tower]');
  if (!el) { if (tipEl !== renderer.domElement) { tipEl = null; gtip.hidden = true; } return; }
  if (el.hasAttribute('title')) { const t = el.getAttribute('title'); el.removeAttribute('title'); if (t) { el.dataset.tip = t; if (!el.hasAttribute('aria-label') && el.textContent.trim().length < 3) el.setAttribute('aria-label', t); } }
  const html = el.dataset.ghost && GHOSTS[el.dataset.ghost] ? ghostCard(el.dataset.ghost) : el.dataset.tower && TOWERS[el.dataset.tower] ? towerCard(el.dataset.tower) : el.dataset.tip ? esc(el.dataset.tip) : '';
  if (!html) { gtip.hidden = true; return; }
  tipEl = el; gtip.className = el.dataset.ghost || el.dataset.tower ? 'card' : ''; gtip.innerHTML = html; gtip.hidden = false; placeTip(e);
});
document.addEventListener('pointermove', (e) => {
  if (!tipEl || gtip.hidden) return;
  // Die Wellenliste wird während der Welle neu gezeichnet: dann das neue Element unter dem Zeiger nehmen
  if (!document.body.contains(tipEl)) {
    const el2 = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-ghost],[data-tip],[data-tower]');
    if (el2 && (el2.dataset.ghost || '') === (tipEl.dataset.ghost || '') && (el2.dataset.tower || '') === (tipEl.dataset.tower || '') && (el2.dataset.tip || '') === (tipEl.dataset.tip || '')) tipEl = el2;
    else { gtip.hidden = true; tipEl = null; return; }
  }
  placeTip(e);
});
document.addEventListener('pointerdown', () => { gtip.hidden = true; tipEl = null; modTipAt = ''; });
// Zum Start jeder Nacht: Thema und alle Geister der Nacht (abschaltbar im Menü). Danach gelten sie im Durchlauf als vorgestellt.
function nightOverview() {
  if (!game || save.introOff || game.state !== 'build' || game.wave > 0 || $('overlay').classList.contains('on')) return ghostIntro();
  const key = game.night + ':' + game.seed;
  if (save.ovShown === key) return ghostIntro();
  save.ovShown = key;
  const types = ['gruebel', ...themeGhosts(game.night, game.themes).filter((k) => !(k === 'verdraengt' && game.isLocked('tagebuch')))];
  types.push('albtraum'); if (game.night === FINAL_NIGHT || isBossNight(game.night)) types.push('grossalb');
  const run = save.introRun || (save.introRun = []);
  types.forEach((k) => { if (!run.includes(k)) run.push(k); if (!save.seenTypes.includes(k)) save.seenTypes.push(k); });
  store();
  const was = paused; paused = true;
  overlay(`<h2>${tr('sNight')} ${game.night} · ${game.themes.map((k) => tr('theme_' + k)).join(' + ')}</h2>
    <p class="gvs">${game.advice.good.length ? `${game.advice.good.map((d) => dtChip(d, 'good')).join(' ')} ${tr('goodVs')}` : ''}${game.advice.good.length && game.advice.bad.length ? ' · ' : ''}${game.advice.bad.length ? `${game.advice.bad.map((d) => dtChip(d, 'bad')).join(' ')} ${tr('weakTonight')}` : ''}</p>
    ${game.rules.map((k) => `<p class="rule"><b>${RULES[k].icon} ${RULES[k].name}</b>${k === 'liebling' ? ` (${tr('favToday', { t: TOWERS[game.ruleFav].name })})` : ''}: ${RULES[k].info}</p>`).join('')}${isBossNight(game.night) ? `<p class="rule"><b>😱 ${tr('bossNight')}</b></p>` : ''}
    <div class="ggrid">${types.map(ghostCard).join('')}</div>
    <p class="note">${tr('ovNote')}</p>
    <div class="acts"><button class="primary" id="introOk">${tr('newGhostsGo')}</button></div>`);
  $('introOk').onclick = () => { overlay(null); paused = was; };
}
function ghostIntro() {
  if (!game || save.introOff || game.state !== 'build' || !game.preview || $('overlay').classList.contains('on')) return;
  // pro Durchlauf neu (introRun wird bei „Neuer Durchlauf“ geleert)
  const seen = save.introRun || (save.introRun = []);
  const fresh = [...new Set(game.preview.map(([, k]) => k))].filter((k) => !seen.includes(k) && !GHOSTS[k].gold);
  if (!fresh.length) return;
  fresh.forEach((k) => { seen.push(k); if (!save.seenTypes.includes(k)) save.seenTypes.push(k); }); store();
  const was = paused; paused = true;
  overlay(`<h2>${tr('newGhosts')}</h2>${fresh.map(ghostCard).join('')}<div class="acts"><button class="primary" id="introOk">${tr('newGhostsGo')}</button></div>`);
  $('introOk').onclick = () => { overlay(null); paused = was; };
}
// Nacht-Infos als eigene kleine Blöcke im Stil der Wellenliste: Thema, Preise der Lichter, Geister heute Nacht
function towerModSummary(g) {
  const tm = g.towerMods, parts = Object.keys(tm.cost).map((k) => {
    const p = Math.round((tm.cost[k] - 1) * 100);
    return `<span class="gh lt" style="--c:${DTYPES[TOWERS[k].dtype] ? DTYPES[TOWERS[k].dtype].color : '#aab'}" data-tower="${k}">${TOWERS[k].name}</span><span class="tmod ${p > 0 ? 'up' : 'down'}">${p > 0 ? '+' : '−'}${Math.abs(p)} % ${tr('gPrice')}</span>`;
  });
  if (tm.locked) parts.push(`<span class="gh lt" style="--c:${DTYPES[TOWERS[tm.locked].dtype] ? DTYPES[TOWERS[tm.locked].dtype].color : '#aab'}" data-tower="${tm.locked}">${TOWERS[tm.locked].name}</span><span class="tmod lock">${tr('locked')}</span>`);
  const gm = g.ghostMods.map((m) => {
    const p = Math.round(Math.abs(m.v) * 100);
    const who = m.type === '*' ? `<span class="gh all">${tr('allGhosts')}</span>` : `<span class="gh" style="--c:#${GHOSTS[m.type].color.toString(16).padStart(6, '0')}" data-ghost="${m.type}">${GHOSTS[m.type].name}</span>`;
    // eingesteckter Schaden als Panzer: weniger Schaden = +Panzer
    const v = m.stat === 'dmg' ? -m.v : m.v;
    const what = `${v > 0 ? '+' : '−'}${p} % ${tr(m.stat === 'hp' ? 'gHp' : m.stat === 'speed' ? 'gSpeed' : 'gArmor')}`;
    // rot = gut für die Geister (schlecht für dich), grün = schlecht für die Geister
    return `${who}<span class="tmod ${m.up ? 'up' : 'down'}">${what}</span>`;
  });
  // Überschrift in eigener Zeile, Einträge darunter als saubere Liste (Name + Wert bleiben zusammen)
  const list = (label, items) => `<b>${label}</b><div class="ilist">${items.map((x) => `<span class="ient">${x}</span>`).join('')}</div>`;
  const rl = g.rules.map((k) => `<span class="gh rl" data-tip="${esc(RULES[k].info)}">${RULES[k].icon} ${RULES[k].name}${k === 'liebling' ? ` <i data-tower="${g.ruleFav}">${tr('favToday', { t: TOWERS[g.ruleFav].name })}</i>` : ''}</span>`);
  if (isBossNight(g.night)) rl.push(`<span class="gh rl">😱 ${tr('bossNight')}</span>`);
  return [rl.length ? list(tr('rulesLbl'), rl) : '', themeLine(g), parts.length ? list(tr('nightMods'), parts) : '', gm.length ? list(tr('ghostMods'), gm) : ''].filter(Boolean);
}
// Aktive Handy-Buffs, feste Reihenfolge, ganze Sekunden, damit die Zeile ruhig bleibt
function buffSummary(g) {
  const pk = Object.keys(SNACKS).filter((k) => g.pbOn(k));
  const mine = pk.length ? `<b>${tr('pbuffsLbl')}</b> ` + pk.map((k) => `<span class="gh" style="--c:#7fe0b0" title="${SNACKS[k].info}">${SNACKS[k].icon} ${SNACKS[k].name} <i>${SNACKS[k].fx}</i> · ${Math.ceil(g.pb[k])} s</span>`).join(' ') : '';
  return [mine, phoneBuffs(g)].filter(Boolean).join('<br>');
}
function phoneBuffs(g) {
  const b = g.activeBuffs(), ks = Object.keys(PHONES).filter((k) => b[k]);
  if (!ks.length) return '';
  return `<b>${tr('buffsLbl')}</b> ` + ks.map((k) => `<span class="gh" style="--c:#${PHONES[k].color.toString(16).padStart(6, '0')}" title="${PHONES[k].info}">📱 ${PHONES[k].name} <i>${PHONES[k].fx}</i> ${b[k].n}× · ${isFinite(b[k].t) ? Math.ceil(b[k].t) + ' s' : '∞'}</span>`).join(' ');
}
function waveSummary(list) {
  if (!list) return tr('lastWaveDone');
  const c = {};
  for (const [, type] of list) c[type] = (c[type] || 0) + 1;
  // feste Reihenfolge (wie in GHOSTS), damit die Liste beim Runterzählen nicht springt
  const order = Object.keys(GHOSTS);
  return Object.entries(c).sort((x, y) => order.indexOf(x[0]) - order.indexOf(y[0])).map(([k, n]) => {
    return `<span class="gh" style="--c:#${GHOSTS[k].color.toString(16).padStart(6, '0')}" data-ghost="${k}">${n}× ${GHOSTS[k].name}${GHOSTS[k].invisible ? ` <i>${tr('invisible')}</i>` : ''}</span>`;
  }).join(' ');
}
let hudCache = '';
// Info-Blöcke am Handy: alle 4 s der nächste, Antippen springt weiter
let infoIdx = 0, infoBlocks = 0, infoRot = 0;
const narrowInfo = matchMedia('(max-width:760px),(max-height:500px)');
function rotateInfo(step = 1) {
  if (infoBlocks < 2) return;
  infoIdx = (infoIdx + step) % infoBlocks;
  const bs = $('next').querySelectorAll('.iblk'), ds = $('next').querySelectorAll('.idots i');
  bs.forEach((b, i) => b.classList.toggle('cur', i === infoIdx));
  ds.forEach((d, i) => d.classList.toggle('on', i === infoIdx));
}
$('next').addEventListener('click', () => { if (narrowInfo.matches) { rotateInfo(); infoRot = performance.now(); } });
function renderHud() {
  const g = game;
  const key = [g.night, g.wave, g.ruhe, Math.floor(g.mut), g.state, speed, paused, g.offer && g.offer.id, g.light.used, g.charms.length, g.state === 'wave' ? g.queue.length + ':' + g.ghosts.length + ':' + buffSummary(g) : ''].join('|');
  if (key === hudCache) return;
  hudCache = key;
  stateTips(g);
  requestAnimationFrame(() => {
    const st = document.documentElement.style;
    st.setProperty('--hdr', document.querySelector('header').offsetHeight + 'px');
    // Turm-Fenster sitzt unter der Wellen-/Buff-Liste, damit es sie nicht verdeckt
    requestAnimationFrame(() => st.setProperty('--tl', Math.round($('topleft').getBoundingClientRect().bottom) + 'px'));
  });
  $('hNight').textContent = g.night > FINAL_NIGHT ? `${g.night} ∞` : `${g.night}/${FINAL_NIGHT}`;
  // kurzes Zeichen statt Namen, damit die Leiste nicht umbricht; der Name steht im Tooltip
  setHtml($('hDiff'), g.diff.lvl === 1 ? '' : `<b>${['▾', '', '▴', '▴▴'][g.diff.lvl]}</b><span>${esc(g.diff.name)}</span>`);
  $('hDiff').className = 'diff d' + g.diff.lvl; $('hDiff').dataset.tip = g.diff.name + ': ' + g.diff.info;
  $('hWave').textContent = `${g.wave}/${g.waves}`;
  $('hRuhe').textContent = g.ruhe;
  $('hMut').textContent = fmt(g.mut);
  $('ruheBar').style.width = Math.min(1, g.ruhe / g.maxRuhe) * 100 + '%';
  $('hWeather').textContent = WEATHER_ICON[g.weather];
  $('hWeatherBox').title = `${WEATHER[g.weather].name}: ${WEATHER[g.weather].info}`;
  $('hCharms').textContent = g.charms.length;
  $('hCharmBox').title = g.charms.length ? charmList(g.charms) : tr('charmNone');
  const lb = $('lightBtn');
  lb.disabled = !g.canLight();
  lb.classList.toggle('ready', g.canLight());
  renderOffer();
  $('hRuheBox').classList.toggle('hot', g.ruhe <= 6);
  const wb = $('waveBtn');
  wb.disabled = g.state !== 'build';
  wb.textContent = g.state === 'wave' ? tr('waveRunning') : tr('startWave', { n: g.wave + 1 });
  // In der Bauphase die nächste Welle, während der Welle was noch kommt und was noch unterwegs ist
  // (der gute Gedanke bleibt eine Überraschung, bis er da ist)
  const left = g.state === 'wave' ? g.queue.filter(([, k]) => k !== 'gold').concat(g.ghosts.map((h) => [0, h.type])) : null;
  // Drei Blöcke: Welle, Handy-Buffs, Nacht (Preise und Geister). Am Handy läuft immer einer durch.
  const blocks = [g.state === 'build' ? `<b>${tr('nextWave')}</b>${scaleTag(g)} ${waveSummary(g.preview)}`
    : left && left.length ? `<b>${tr('waveLeft')}</b> ${waveSummary(left)}` : '', g.state === 'wave' ? buffSummary(g) : '', ...towerModSummary(g)].filter(Boolean);
  infoBlocks = blocks.length;
  $('next').innerHTML = blocks.map((h, i) => `<div class="iblk${i === infoIdx % blocks.length ? ' cur' : ''}">${h}</div>`).join('')
    + (blocks.length > 1 ? `<div class="idots" aria-hidden="true">${blocks.map((_, i) => `<i class="${i === infoIdx % blocks.length ? 'on' : ''}"></i>`).join('')}</div>` : '');
  speedLabel();
  pauseLabel();
  document.querySelectorAll('.tbtn').forEach((b) => {
    const c = g.costOf(b.dataset.type);
    b.classList.toggle('poor', g.mut < c);
    // Preis steigt mit jedem gleichen Licht (DUP_COST), also hier mitziehen
    const cv = b.querySelector('.cv'); if (cv && cv.textContent !== String(c)) cv.textContent = c;
  });
  // Nur neu zeichnen, wenn sich etwas Sichtbares ändert (z. B. Verbessern wird bezahlbar). Bei jedem Mut-Punkt
  // neu zu zeichnen hat Klicks verschluckt, weil der Knopf zwischen Drücken und Loslassen ersetzt wurde.
  if (selected && $('panel').dataset.key !== panelKey()) renderPanel();
}

// ---------------------------------------------------------------- Erste Schritte
// Die erste Welle eines Durchlaufs startet nur per Klick (großer Knopf in der Mitte, Auto wartet).
// Hinweise erscheinen nur, bis man sie einmal erledigt hat (save.tut); bis der erste Turm steht, leuchtet das Kaufmenü.
const tutSeen = (k) => !!(save.tut && save.tut[k]);
function tutDone(k) { if (tutSeen(k)) return; save.tut = { ...(save.tut || {}), [k]: true }; store(); }
let tutCur = null, tutTimer = 0;
// Spätere Tipps (einmal pro Spielstand, genau im passenden Moment); im Menü abschaltbar
const LATE_TIPS = ['shield', 'fly', 'lowruhe', 'tile', 'weather', 'upbuy', 'sell', 'keys'];
function tutShow(k, autoHide = 0, vars = {}) {
  if (tutSeen(k) || tutCur === k) return;
  if (LATE_TIPS.includes(k) && (save.tipsOff || tutCur || $('overlay').classList.contains('on'))) return;
  tutCur = k;
  const el = $('tutHint');
  const ok = k === 'upgrade' || k === 'leak' || LATE_TIPS.includes(k);
  el.innerHTML = `<p>${tr('tut_' + k, vars)}</p>${ok ? `<button class="small" id="tutOk">${tr('tutOk')}</button>` : ''}`;
  el.hidden = false;
  if (ok) $('tutOk').onclick = () => tutHide(true);
  clearTimeout(tutTimer);
  if (autoHide) tutTimer = setTimeout(() => { if (tutCur === k) tutHide(true); }, autoHide * 1000);
}
function invisHint() {
  if (!game || $('overlay').classList.contains('on')) return;
  const was = paused; paused = true;
  overlay(`<h2>${tr('invisT')}</h2><p>${tr('invisText', { t: TOWERS.tagebuch.name })}</p><div class="acts"><button class="primary" id="invisOk">${tr('tutOk')}</button></div>`);
  $('invisOk').onclick = () => { overlay(null); paused = was; };
}
function tutHide(done) { if (tutCur && done) tutDone(tutCur); tutCur = null; $('tutHint').hidden = true; }
// Jede Nacht wartet Welle 1 auf einen Klick (Knopf in der Mitte), auch mit „Auto“
const firstGate = () => !!(game && game.state === 'build' && game.wave === 0);
function updateTut() {
  const ov = $('overlay').classList.contains('on') || $('setModal').classList.contains('on');
  const gate = firstGate() && !ov;
  // Am Handy nichts über das Brett legen, solange das Fach offen ist oder ein Turm platziert wird
  $('tutBox').hidden = !!(isTouch && $('towers').classList.contains('sheet'));
  if ($('startMid').hidden === gate) { $('startMid').hidden = !gate; $('startMid').textContent = tr('startWave', { n: 1 }); }
  // Lichter leuchten als Hilfe, bis in dieser Nacht das erste Licht steht
  $('towers').classList.toggle('tutGlow', gate && !game.towers.length);
  if (ov) { if (tutCur) $('tutHint').hidden = true; return; }
  if (tutCur) $('tutHint').hidden = false;
  if (gate) {
    if (!tutSeen('build')) tutShow('build');
    else if (!tutSeen('start')) { if (tutCur === 'build') tutHide(false); tutShow('start'); }
  } else if (tutCur === 'build' || tutCur === 'start') tutHide(false);
  if (game && game.state === 'build' && game.wave >= 1 && tutSeen('start') && !tutSeen('upgrade') && !tutCur) tutShow('upgrade');
}
$('startMid').onclick = () => startWave();

function startWave() {
  if (!game || !game.startWave()) return;
  tutDone('start'); if (tutCur === 'start') tutHide(false);
  sfx('start');
  flashInfo();
  buildPause();
}
// Liste oben links (Welle, Buffs, Preise): zum Start kurz zeigen, sonst über den Knopf ein- oder anheften
let infoT = 0, infoOpen = false, infoShown = null;
const INFO_FLASH = 6;
function flashInfo() { infoT = INFO_FLASH; }
function updateInfo(dt) {
  if (!paused && !$('overlay').classList.contains('on')) infoT = Math.max(0, infoT - dt);
  const on = !!(save.infoPin || infoOpen || infoT > 0);
  if (on === infoShown) return;
  infoShown = on;
  $('next').classList.toggle('off', !on);
  $('infoToggle').setAttribute('aria-expanded', String(on));
  hudCache = '';
}
$('infoToggle').onclick = () => { const on = infoShown; infoOpen = !on; infoT = 0; if (on && save.infoPin) { save.infoPin = false; store(); infoPinLabel(); } };
const infoPinLabel = () => { $('infoPin').setAttribute('aria-pressed', String(!!save.infoPin)); };
$('infoPin').onclick = () => { save.infoPin = !save.infoPin; if (!save.infoPin) infoOpen = false; store(); infoPinLabel(); };
infoPinLabel();
function useLight() {
  if (!game) return;
  if (!game.useLight()) { if (game.state === 'wave' && !game.light.used) showTip(tr('lightLater')); return; }
  handleEvents();
}
const OFFER_WAIT = 15;
const WEATHER_ICON = { klar: '✦', vollmond: '☾', gewitter: '⚡', regen: '☂', nebel: '≋' };
const charmList = (list) => { const c = {}; for (const k of list) c[k] = (c[k] || 0) + 1; return Object.entries(c).map(([k, n]) => `${CHARMS[k].name}${n > 1 ? ' ×' + n : ''}: ${CHARMS[k].info}`).join('\n'); };
// Angebot zwischen zwei Wellen
function renderOffer() {
  const el = $('offer'), o = game.offer;
  if (!o || game.state !== 'build') { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<b>${tr('offerTitle')}: ${EVENTS[o.id].name}</b><p>${EVENTS[o.id].info.replace('{mut}', o.mut).replace('{cost}', o.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${game.canTakeOffer() ? '' : 'disabled'}>${tr('take')}</button><button id="offerNo">${tr('skip')}</button></div>
    <span class="count" id="offerCount"></span>`;
  $('offerYes').onclick = () => { if (game.answerOffer(true)) { sfx('charm'); hudCache = ''; autoT = 0; } };
  $('offerNo').onclick = () => { game.answerOffer(false); hudCache = ''; autoT = 0; };
}
$('lightBtn').onclick = useLight;
// Einstellungen hinter dem Zahnrad (am Rechner); Klick daneben schließt
let menuSure = ''; // welcher Menüpunkt gerade auf Bestätigung wartet
// Offenes Menü pausiert das Spiel; beim Schließen geht es weiter, wenn das Menü pausiert hat.
// Menüpunkte schließen zuerst das Menü, Unterseiten merken sich danach selbst, ob pausiert war.
let menuPaused = false;
const setOpen = (on) => {
  if (on && !menuPaused && !paused && game) { paused = true; menuPaused = true; }
  if (!on && menuPaused) { paused = false; menuPaused = false; }
  $('ctl').classList.toggle('open', on); $('setModal').classList.toggle('on', on); $('setBtn').setAttribute('aria-expanded', String(on)); menuSure = ''; menuLabels();
};
function menuLabels() {
  const d = isWeek();
  $('menuMode').textContent = menuSure === 'mode' ? tr('sure') : d ? tr('toRun') : tr('daily');
  $('menuRestart').textContent = menuSure === 'restart' ? tr('sure') : tr('restartWeek');
  // Neu anfangen gibt es nur im Wochenzimmer (immer ab Nacht 1); im Durchlauf heißt verlieren: von vorn
  $('menuRestart').hidden = !(game && d);
  $('menuMode').classList.toggle('sure', menuSure === 'mode');
  $('menuRestart').classList.toggle('sure', menuSure === 'restart');
  $('menuBoard').hidden = !lbEnabled();
  $('menuName').hidden = !lbEnabled();
  $('menuName').textContent = tr('menuName', { n: lbName() });
  $('menuCode').hidden = !lbEnabled();
  $('menuCharms').hidden = !game;
  $('menuDiff').textContent = tr('menuDiff', { d: DIFFS[save.diff || 'normal'].name });
  $('menuDiff').hidden = d;
}
// Schwierigkeit wählen: startet immer einen neuen Durchlauf (Zurück ändert nichts)
function diffScreen(back) {
  const was = paused; paused = true;
  const cur = save.diff || 'normal', running = save.night > 1 || !!save.run;
  overlay(`<h2>${tr('diffTitle')}</h2>
    ${running ? `<p class="note">${tr('diffNote')}</p>` : ''}
    ${lbEnabled() ? `<div class="lbform"><label for="runName">${tr('liveName')}</label><div class="row"><input id="runName" maxlength="20" autocomplete="nickname" placeholder="${tr('lbPh')}" value="${esc(save.name || '')}"></div></div>` : ''}
    <div class="diffs">${DIFF_ORDER.map((k) => `<button data-diff="${k}" class="${k === cur ? 'cur' : ''}"><b>${DIFFS[k].name}</b><small>${DIFFS[k].info}</small></button>`).join('')}</div>
    <div class="acts"><button id="diffBack">${tr('back')}</button></div>`);
  document.querySelectorAll('[data-diff]').forEach((b) => (b.onclick = () => {
    const nm = document.getElementById('runName'); if (nm && nm.value.trim()) save.name = nm.value.trim().slice(0, 20);
    paused = false; sfx('start'); newRun(b.dataset.diff);
  }));
  $('diffBack').onclick = () => { paused = was; back(); };
}
$('menuDiff').onclick = () => { setOpen(false); diffScreen(() => overlay(null)); };
// Bestenliste mitten im Spiel: Spiel pausiert, Zurück schließt und spielt weiter
// Talismane: Zahl oben (oder Menüpunkt) öffnet die Liste, das Spiel pausiert solange
function charmScreen() {
  if (!game) return;
  const was = paused; paused = true;
  const c = {}; for (const k of game.charms) c[k] = (c[k] || 0) + 1;
  overlay(`<h2>${tr('sCharms')}</h2>
    ${game.charms.length ? `<ul class="achs">${Object.entries(c).map(([k, n]) => `<li class="got"><b>${CHARMS[k].name}${n > 1 ? ` ×${n} <small>(${tr('charmEff', { e: (2 * (1 - 0.5 ** n)).toLocaleString(locale()) })})</small>` : ''}</b><span>${CHARMS[k].info}</span></li>`).join('')}</ul>` : `<p class="note">${tr('charmNone')}</p>`}
    <p class="note">${tr('charmNote')}</p>
    <div class="acts"><button class="primary" id="charmBack">${tr('back')}</button></div>`);
  $('charmBack').onclick = () => { overlay(null); paused = was; };
}
$('hCharmBox').onclick = charmScreen;
// Wetter: Klick zeigt alle Wetterarten mit ihren Effekten, die heutige hervorgehoben
function weatherScreen() {
  if (!game) return;
  const was = paused; paused = true;
  overlay(`<h2>${tr('sWeather')}</h2>
    <ul class="achs">${Object.keys(WEATHER).map((k) => `<li class="${k === game.weather ? 'got' : ''}"><b>${WEATHER_ICON[k]} ${WEATHER[k].name}${k === game.weather ? ` · ${tr('tonight')}` : ''}</b><span>${WEATHER[k].info}</span></li>`).join('')}</ul>
    <p class="note">${tr('weatherNote')}</p>
    <div class="acts"><button class="primary" id="weatherBack">${tr('back')}</button></div>`);
  $('weatherBack').onclick = () => { overlay(null); paused = was; };
}
$('hWeatherBox').onclick = weatherScreen;
$('menuCharms').onclick = () => { setOpen(false); charmScreen(); };
// Neuigkeiten (Changelog in Spielersprache); ein Punkt am Knopf zeigt, dass es Neues gibt
const newsDot = () => $('menuNews').classList.toggle('new', save.newsSeen !== LATEST);
function newsScreen() {
  const was = paused, fromTitle = onTitle || !game; paused = true;
  save.newsSeen = LATEST; store(); newsDot();
  const L = lang() === 'de' ? 'de' : 'en';
  overlay(`<h2>${tr('news')}</h2><div class="news">${CHANGELOG.map((e) => `<h3>v${e.v}<small>${e.d}</small></h3><ul>${e[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div>
    <div class="acts"><button class="primary" id="newsBack">${tr('back')}</button></div>`);
  $('newsBack').onclick = () => { if (fromTitle) { paused = was; titleScreen(); } else { overlay(null); paused = was; } };
}
$('menuNews').onclick = () => { setOpen(false); newsScreen(); };
const introLabel = () => { $('menuIntro').textContent = tr(save.introOff ? 'introOff' : 'introOn'); $('menuIntro').setAttribute('aria-pressed', String(!save.introOff)); };
$('menuIntro').onclick = () => { save.introOff = !save.introOff; store(); introLabel(); };
introLabel();
const tipsLabel = () => { $('menuTipsOff').textContent = tr(save.tipsOff ? 'tipsOffLbl' : 'tipsOnLbl'); $('menuTipsOff').setAttribute('aria-pressed', String(!save.tipsOff)); };
$('menuTipsOff').onclick = () => { save.tipsOff = !save.tipsOff; store(); tipsLabel(); };
tipsLabel();
$('menuTips').onclick = () => { save.tut = {}; store(); tutHide(false); $('menuTips').textContent = tr('tipsDone'); setTimeout(() => ($('menuTips').textContent = tr('tipsReset')), 2500); };
newsDot();
$('menuCode').onclick = () => {
  setOpen(false);
  const was = paused; paused = true;
  codeScreen(() => { overlay(null); paused = was; });
};
$('menuName').onclick = () => {
  setOpen(false);
  const was = paused; paused = true;
  nameScreen(() => { overlay(null); paused = was; });
};
$('menuBoard').onclick = () => {
  setOpen(false);
  const was = paused; paused = true;
  boardReturn = () => { overlay(null); paused = was; boardReturn = titleScreen; };
  boardScreen('all');
};
$('menuMode').onclick = () => {
  if (game && menuSure !== 'mode') { menuSure = 'mode'; menuLabels(); return; }
  setOpen(false);
  snapshot();
  if (isWeek()) useSlot('run'); else enterWeek();
  continueRun();
};
$('menuRestart').onclick = () => {
  if (!game) return;
  if (menuSure !== 'restart') { menuSure = 'restart'; menuLabels(); return; }
  setOpen(false); sfx('start');
  if (isWeek()) weekRestart();
};
$('menuQuit').onclick = () => {
  setOpen(false);
  snapshot();
  game = null; paused = false;
  document.body.classList.remove('anxious', 'panic'); setMuffle(false);
  titleScreen();
};
function codeScreen(back) {
  if (!save.cloud) { save.cloud = newCode(); store(); scheduleCloud(true); }
  overlay(`<h2>${tr('saveCode')}</h2>
    <p class="note">${tr('codeInfo')}</p>
    <div class="codebox"><b id="codeShow">${showCode(save.cloud)}</b><button class="small" id="codeCopy">${tr('copy')}</button></div>
    <p class="note" id="cloudStatus">${cloudAt ? tr('codeSynced', { t: cloudAt }) : tr('codeSaving')}</p>
    <div class="lbform"><label for="codeIn">${tr('codeLoadLbl')}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${tr('loadBtn')}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${tr('back')}</button></div>`);
  $('codeBack').onclick = back;
  $('codeCopy').onclick = async () => { try { await navigator.clipboard.writeText(showCode(save.cloud)); $('codeCopy').textContent = tr('copied'); } catch (e) { /* manuell markieren */ } };
  let sure = '';
  $('codeLoad').onclick = async () => {
    const code = cleanCode($('codeIn').value);
    if (code.length !== 8) { $('codeStatus').textContent = tr('codeBad'); return; }
    if (sure !== code) { sure = code; $('codeLoad').textContent = tr('sure'); $('codeStatus').textContent = tr('codeWarn'); return; }
    $('codeLoad').disabled = true; $('codeStatus').textContent = tr('lbLoading');
    try {
      const data = await cloudLoad(code);
      if (!data || typeof data !== 'object') { $('codeStatus').textContent = tr('codeNone'); $('codeLoad').disabled = false; return; }
      localStorage.setItem(SAVE_KEY, JSON.stringify({ ...data, cloud: code }));
      location.reload();
    } catch (e) { $('codeStatus').textContent = e.message; $('codeLoad').disabled = false; }
  };
}
function continueRun() {
  sfx('start');
  if (save.over) return isWeek() ? weekRestart() : newRun(save.diff);
  if (save.night > 1 || save.run) startNight(save.night, save.bonus, save.seed, save.run);
  else if (isWeek()) startNight(1, 0);
  else newRun();
}
// Zwei Spielstände nebeneinander: der normale Durchlauf und das Wochenzimmer. Beim Wechsel werden die Felder des Runs getauscht.
const RUN_KEYS = ['night', 'bonus', 'seed', 'run', 'charms', 'charmPending', 'themeHist', 'rulesHist', 'ruheAt', 'ruheEnd', 'capUsed', 'total', 'runId', 'runToken', 'liveLast', 'over', 'scale', 'diff', 'introRun', 'ovShown', 'week'];
const freshRun = (diff) => ({ night: 1, bonus: 0, seed: null, run: null, charms: [], charmPending: null, themeHist: {}, rulesHist: {}, ruheAt: {}, ruheEnd: null, capUsed: 0, total: { killed: 0, leaked: 0 }, runId: null, runToken: null, liveLast: null, over: false, scale: 1, diff, introRun: [], ovShown: null, week: null });
function isWeek() { return save.mode === 'week'; }
function useSlot(mode) {
  const cur = save.mode || 'run';
  if (cur === mode) return;
  save.slots = save.slots || {};
  save.slots[cur] = Object.fromEntries(RUN_KEYS.map((k) => [k, save[k] ?? null]));
  const fresh = freshRun('normal'), s = save.slots[mode] || fresh;
  for (const k of RUN_KEYS) save[k] = s[k] ?? fresh[k];
  delete save.slots[mode];
  save.mode = mode; store();
}
// Ins Wochenzimmer: neue Woche = neuer Durchlauf ab Nacht 1, immer auf Normal
function enterWeek() {
  useSlot('week');
  if (save.week !== today()) { Object.assign(save, freshRun('normal'), { week: today() }); store(); }
}
// Wochenzimmer von vorn (nach Verlust oder auf Wunsch): dieselben Zimmer wieder ab Nacht 1
function weekRestart() {
  if (save.runId && save.liveLast) pushLive(save.liveLast, false, true).catch(() => {});
  Object.assign(save, freshRun('normal'), { week: save.week || today() }); store();
  startNight(1, 0);
}
$('setBtn').onclick = (e) => { e.stopPropagation(); setOpen(!$('ctl').classList.contains('open')); };
$('setClose').onclick = () => setOpen(false);
addEventListener('pointerdown', (e) => { if (!e.target.closest('#ctlSet,#setBtn')) setOpen(false); });
function cycleSpeed() { speed = speed === 1 ? 2 : speed === 2 ? 3 : 1; }
function togglePause() { paused = !paused; menuPaused = false; buildPaused = false; }
$('waveBtn').onclick = startWave;
// Antippen eines Geists in der Vorschau zeigt Effekt und Resistenzen (Handy hat kein Hover)
$('next').addEventListener('click', (e) => { const g = e.target.closest('.gh'); if (g && isTouch && GHOSTS[g.dataset.ghost]) showTip(`${GHOSTS[g.dataset.ghost].name}: ${GHOSTS[g.dataset.ghost].info}`); });
$('speedBtn').onclick = cycleSpeed;
$('pauseBtn').onclick = togglePause;
const applyInfo = () => {
  document.body.classList.toggle('noinfo', !save.info); $('infoBtn').setAttribute('aria-pressed', String(save.info));
  // Leiste bleibt gleich breit, damit Zimmer und Kamera beim Umschalten nicht springen
  const d = document.getElementById('descBtn'); if (d) d.setAttribute('aria-pressed', String(save.info));
};
$('infoBtn').onclick = () => { save.info = !save.info; store(); applyInfo(); };
applyInfo();
// Auto-Knopf: ein Ring füllt sich bis zum Start der nächsten Welle, während der Welle dreht er sich
const autoLabel = () => { $('autoBtn').setAttribute('aria-pressed', String(!!save.auto)); };
$('autoBtn').onclick = () => { save.auto = !save.auto; autoT = 0; store(); autoLabel(); };
autoLabel();
let autoP = -1, autoRun = null;
function autoRing(limit) {
  const run = !!(save.auto && game && game.state === 'wave');
  const p = save.auto && game && game.state === 'build' && !firstGate() ? Math.min(1, autoT / limit) : 0;
  if (run !== autoRun) { autoRun = run; $('autoBtn').classList.toggle('run', run); }
  if (Math.abs(p - autoP) > 0.004 || (p === 0) !== (autoP === 0)) { autoP = p; $('autoBtn').querySelector('.ring').style.setProperty('--p', p.toFixed(3)); }
}
// Auf dem Handy nur Kurzform (×2, Lautsprecher), damit der Wellen-Knopf Platz hat
const soundLabel = () => { const m = isMuted(), l = m ? tr('soundOff') : tr('soundOn'); $('soundBtn').innerHTML = `<span class="long">${l}</span><span class="short">${m ? '🔇' : '🔊'}</span>`; $('soundBtn').title = l; };
// Knopf-Inhalt nur bei echter Änderung neu setzen: renderHud läuft während der Welle mehrmals pro Sekunde,
// und ein zwischen Drücken und Loslassen ersetzter Inhalt verschluckt den Klick
function setHtml(el, html) { if (el.dataset.html !== html) { el.dataset.html = html; el.innerHTML = html; } }
function setTitle(el, t) { if (el.dataset.tip !== t && el.title !== t) el.title = t; }
function pauseLabel() { const l = paused ? tr('resume') : tr('pause'); setHtml($('pauseBtn'), `<span class="ico ${paused ? 'play' : 'pause'}"></span><span class="long"> ${l}</span>`); setTitle($('pauseBtn'), l + ' (P)'); $('pauseBtn').setAttribute('aria-pressed', String(paused)); }
function speedLabel() { const l = tr('speed', { s: speed }); setHtml($('speedBtn'), `<span class="long">${l.replace(/×\d+$/, '')}</span>×${speed}`); setTitle($('speedBtn'), l); }
$('soundBtn').onclick = () => { setMuted(!isMuted()); soundLabel(); };
soundLabel();
// Grafik: voll oder einfach. Wirkt sofort (Kantenglättung erst nach dem nächsten Laden).
const gfxLabel = () => { const l = save.low ? tr('gfxLow') : tr('gfxFull'); $('gfxBtn').textContent = l; $('gfxBtn').title = tr('tGfx'); $('gfxBtn').setAttribute('aria-pressed', String(!!save.low)); };
function setLow(on) {
  save.low = !!on; store();
  document.body.classList.toggle('low', save.low);
  renderer.setPixelRatio(save.low ? 1 : Math.min(2, devicePixelRatio));
  renderer.shadowMap.enabled = !save.low;
  shadowDirty = true;
  // Materialien müssen mit/ohne Schatten neu übersetzt werden
  scene.traverse((o) => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => (m.needsUpdate = true)); });
  if (rain) rain.visible = !save.low;
  if (wisps) wisps.visible = !save.low;
  resize();
  gfxLabel();
}
$('gfxBtn').onclick = () => setLow(!save.low);
document.body.classList.toggle('low', !!save.low);
gfxLabel();
// Läuft es dauerhaft ruckelig, einmal auf die einfache Grafik hinweisen
let fpsT = 0, fpsN = 0;
function watchFps(dt) {
  if (save.low || save.gfxHint || paused || !game || game.state !== 'wave') return;
  fpsT += dt; fpsN++;
  if (fpsT < 8) return;
  if (fpsN / fpsT < 30) { save.gfxHint = true; store(); showTip(tr('gfxHint')); }
  fpsT = 0; fpsN = 0;
}

// ---------------------------------------------------------------- Nächte
function overlay(html) {
  const o = $('overlay');
  onTitle = false;
  if (!html) { o.classList.remove('on', 'fade'); return; }
  $('ovBox').innerHTML = html;
  o.classList.add('on');
}
// Das Zimmer (Seed) bleibt gleich, bis die Nacht geschafft ist: nach Neuladen und beim Wiederholen.
function startNight(night, bonus, seed = null, run = null) {
  overlay(null);
  if (seed == null) seed = isWeek() ? weekSeed(save.week, night) : (Math.random() * 2 ** 31) | 0;
  if (save.charmPending) {
    save.charms = (save.charms || []).concat(save.charmPending); save.charmPending = null; store();
    if (save.charms.length >= 5) unlock('charms5');
  }
  const th = save.themeHist || {};
  const themeHist = Object.keys(th).map(Number).filter((n) => n < night).sort((a, b) => a - b).map((n) => th[n]);
  // Start-Ruhe: beim Neustart derselben Nacht wie damals, sonst aus dem Ende der Nacht davor
  const ra = save.ruheAt || {}, re = save.ruheEnd;
  const ruheOpt = ra[night] != null ? { ruhe: ra[night] } : re && re.night === night - 1 ? { prevRuhe: re.ruhe } : {};
  const rh = save.rulesHist || {};
  game = new Game(night, seed, bonus, { charms: save.charms || [], capUsed: save.capUsed || 0, scale: save.scale || 1, diff: save.diff || 'normal', themeHist, prevRules: rh[night - 1] || [], ...ruheOpt });
  save.rulesHist = { ...rh, [night]: game.rules };
  save.ruheAt = { ...ra, [night]: game.ruhe };
  save.themeHist = { ...th, [night]: game.themes };
  if (isWeek()) { game.weekly = true; game.week = save.week; }
  flashInfo();
  if (run && run.night === night && run.seed === seed) restoreRun(run);
  save.night = night; save.bonus = bonus; save.seed = seed;
  if (!run) save.run = null;
  store();
  setupNight();
  const n = game.level.branches, sp = game.level.spawns.length;
  const wegeText = (game.weekly ? tr('daily') + ' ' + weekLabel(game.week) + ' · ' : '') + tr('wege', { n, sp });
  if (night === FINAL_NIGHT) banner(tr('lastNight', { wege: wegeText }), 5200);
  else banner(tr('nightBanner', { n: night, endless: night > FINAL_NIGHT, wege: wegeText }) + (game.rules.length ? ' · ' + game.rules.map((k) => RULES[k].icon + ' ' + RULES[k].name).join(', ') : '') + (isBossNight(night) ? ' · ' + tr('bossNight') : ''), 5200);
  weatherBanner(4400);
  extrasBanner(game.weather === 'klar' ? 4400 : 8200);
}
// Wochenzimmer: ein Zimmer pro Woche (Montag bis Sonntag, UTC). Kennung = Datum des Montags (Seed und Bestenliste).
const today = () => { const d = new Date(), wd = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - wd)).toISOString().slice(0, 10); };
function weekNo(key) {
  const d = new Date(key + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 3); // Donnerstag der Woche bestimmt das Jahr (ISO 8601)
  const y0 = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  return 1 + Math.round(((d - y0) / 864e5 - 3 + ((y0.getUTCDay() + 6) % 7)) / 7);
}
const weekLabel = (key) => tr('weekLbl', { w: weekNo(key) });
function weatherBanner(delay) {
  if (game.weather === 'klar') return;
  const g = game;
  setTimeout(() => { if (game === g) banner(tr('weatherBanner', { name: WEATHER[g.weather].name, info: WEATHER[g.weather].info }), 3600); }, delay);
}
// Besondere Felder: Ring in der Farbe der Seltenheit, Pfeil hoch (gut) oder runter (schlecht)
const tileMarks = [];
const pctS = (v) => `${v > 0 ? '+' : '−'}${Math.round(Math.abs(v) * 100)} %`;
function phoneTipHtml(p) {
  const d = PHONES[p.kind], c = '#' + d.color.toString(16).padStart(6, '0');
  return `<b style="color:${c}">📱 ${d.name}</b> <i>${d.fx}</i><br>${d.info}<br><span style="opacity:.75">${tr('phoneTap')}</span>`;
}
function tileModText(m) {
  return tr('tileTip', { r: RARITY[m.rar].name, k: m.good ? tr('tileGood') : tr('tileBad'), v: pctS(m.v), s: TILE_STATS[m.stat].name });
}
function tileModHtml(m) {
  const c = '#' + RARITY[m.rar].color.toString(16).padStart(6, '0');
  return `<b style="color:${c}">${RARITY[m.rar].name} ${m.good ? '▲' : '▼'}</b> ${tr('tileHere', { v: pctS(m.v), s: TILE_STATS[m.stat].name })}`;
}
function buildTileMarks() {
  tileMarks.length = 0;
  for (const m of game.tileMods) {
    const g = new Group(); g.position.copy(toWorld(m.x, m.y, 0));
    const col = RARITY[m.rar].color;
    const ring = new Mesh(new RingGeometry(0.4, 0.48, 32), new MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, side: DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.025; g.add(ring);
    const glow = new Mesh(planeGeo, glowMat(col, 0.35)); glow.rotation.x = -Math.PI / 2; glow.scale.setScalar(1.1); glow.position.y = 0.02; g.add(glow);
    const arrow = new Mesh(new ConeGeometry(0.11, 0.24, 12), new MeshBasicMaterial({ color: m.good ? 0x6fe0a0 : 0xff6a5a }));
    if (!m.good) arrow.rotation.x = Math.PI;
    arrow.position.y = 0.4; g.add(arrow);
    world.add(g);
    tileMarks.push({ m, g, ring, arrow, glow, born: clock });
  }
}
function animTileMarks() {
  for (const v of tileMarks) {
    const built = !!game.towerAt(v.m.x, v.m.y), age = clock - v.born;
    v.arrow.visible = !built;
    v.arrow.position.y = 0.4 + Math.sin(clock * 2.4 + v.m.x) * 0.06;
    v.arrow.rotation.y += 0.03;
    // zu Beginn der Nacht ein paar Sekunden lang deutlich pulsieren
    const intro = Math.max(0, 1 - age / 6);
    v.ring.scale.setScalar(1 + intro * 0.35 * (0.5 + 0.5 * Math.sin(clock * 6)));
    v.glow.material.opacity = 0.25 + intro * 0.4 + (v.m.rar >= 2 ? 0.1 * Math.sin(clock * 3) : 0);
  }
}
function extrasBanner(delay) {
  const g = game, n = g.tileMods.length, tm = g.towerMods, up = Object.keys(tm.cost).find((k) => tm.cost[k] > 1), down = Object.keys(tm.cost).find((k) => tm.cost[k] < 1);
  const parts = [];
  if (n) parts.push(tr('tilesBanner', { n }));
  if (up) parts.push(tr('towerUpBanner', { name: TOWERS[up].name, p: Math.round((tm.cost[up] - 1) * 100) }));
  if (down) parts.push(tr('towerDownBanner', { name: TOWERS[down].name, p: Math.round((1 - tm.cost[down]) * 100) }));
  if (tm.locked) parts.push(tr('towerLockBanner', { name: TOWERS[tm.locked].name }));
  if (g.ghostMods.length) parts.push(tr('ghostModsBanner'));
  if (parts.length) setTimeout(() => { if (game === g) banner(parts.join(' '), 4600); }, delay);
}
function setupNight() {
  snapKey = '';
  buildWorld();
  buildTileMarks();
  buildBar();
  select(null); setBuild(null);
  hudCache = '';
  thunderT = 5; flashT = 0;
  $('hWege').textContent = game.level.branches;
  $('hSeed').textContent = game.weekly ? weekLabel(game.week) : seedName(game.seed);
  applyAdvice();
  setTimeout(nightOverview, 300);
  setTimeout(nightTips, 2500);
}
// Tipps zum Nachtbeginn: verlorene Nacht davor, besondere Felder, Wetter, Tastenkürzel (der Reihe nach, einer pro Nacht)
function nightTips() {
  if (!game || game.night === 1 && game.wave === 0 && !tutSeen('upgrade')) return;
  if (save.sellTip) { save.sellTip = false; store(); return tutShow('sell', 16); }
  if (game.tileMods.length && !tutSeen('tile')) return tutShow('tile', 14);
  if (game.weather !== 'klar' && !tutSeen('weather')) return tutShow('weather', 14, { w: WEATHER[game.weather].name, i: WEATHER[game.weather].info });
  if (!isTouch && game.night >= 2) tutShow('keys', 14);
}
// Tipps während der Bauphase und Welle (aus dem HUD-Takt)
function stateTips(g) {
  if (g.state === 'wave' && g.ruhe <= 6 && !g.light.used) tutShow('lowruhe', 14);
  if (g.state === 'build' && g.night >= 2 && g.towers.length && g.towers.every((t) => t.level === 1) && g.towers.some((t) => g.mut >= g.upCost(t))) tutShow('upbuy', 14);
}
// Sprachwahl: Knöpfe auf dem Titelbildschirm, kleine Auswahl oben in der Leiste
const langPicker = () => `<div class="langs" role="group" aria-label="${tr('lang')}">${Object.entries(LANGS).map(([k, n]) => `<button class="small" data-lang="${k}" aria-pressed="${k === lang()}">${n}</button>`).join('')}</div>`;
let onTitle = false;
function changeLang(l) {
  if (!LANGS[l]) return;
  save.lang = l; store(); setLang(l);
  applyStatic(); soundLabel(); gfxLabel(); applyBuildLabel(); introLabel(); tipsLabel();
  $('langSel').value = lang();
  if (game) {
    buildBar();
    document.querySelectorAll('.tbtn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === buildType)));
    hudCache = ''; renderHud(); renderPanel();
  } else ctlLabels();
  if (onTitle) titleScreen();
}
// Vor der ersten Nacht zeichnet renderHud noch nichts: Knöpfe einmal selbst beschriften
function ctlLabels() {
  speedLabel();
  pauseLabel();
  $('waveBtn').textContent = tr('startWave', { n: 1 });
}
ctlLabels();
$('langSel').value = lang();
$('langSel').onchange = (e) => changeLang(e.target.value);
$('ovBox').addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) changeLang(b.dataset.lang); });
applyStatic();
function titleScreen() {
  useSlot('run');
  const cont = !save.over && (save.night > 1 || !!save.run);
  const nCh = save.charms ? save.charms.length : 0;
  const big = (id, cls, title, sub) => `<button class="tcard ${cls}" id="${id}"><b>${title}</b><small>${sub}</small></button>`;
  // Oben: Spielen (Weiter, Neu, Tageszimmer), darunter Mehr, die Anleitung zum Aufklappen
  overlay(`
    <h1>Nachtlicht</h1>
    ${langPicker()}
    <p>${tr('intro')}</p>
    <h3 class="tsec">${tr('tPlay')}</h3>
    <div class="tplay">
      ${cont ? big('contBtn', 'primary', tr('cont', { n: save.night, w: save.run && save.run.wave ? save.run.wave + 1 : 0 }), tr('subCont', { d: DIFFS[save.diff || 'normal'].name, c: nCh })) : ''}
      ${big('newBtn', cont ? '' : 'primary', tr('newRunT'), cont ? tr('subNewWarn') : tr('subNew'))}
      ${big('dailyBtn', '', tr('daily'), weekSub())}
    </div>
    <h3 class="tsec">${tr('tMore')}</h3>
    <div class="tmore">
      ${lbEnabled() ? `<button id="boardBtn" class="small">${tr('board')}</button>` : ''}
      <button id="achBtn" class="small">${tr('achTitle')} ${ACH_ORDER.filter((k) => save.ach[k]).length}/${ACH_ORDER.length}</button>
      <button id="newsBtn" class="small${save.newsSeen !== LATEST ? ' new' : ''}">${tr('news')}</button>
      ${lbEnabled() ? `<button id="codeBtn" class="small">${tr('saveCode')}</button>` : ''}
    </div>
    <details class="howto"${cont || save.best ? '' : ' open'}><summary>${tr('tHow')}</summary>
    <p class="note">${tr('introNote')}</p>
    <ul class="help">
      ${isTouch ? '' : `<li>${tr('hBuild')}</li>`}
      <li>${tr('hTower')}</li>
      <li>${tr('hNew')}</li>
      <li>${tr('hDtypes')} ${isTouch ? tr('hDtypesTouch') : tr('hDtypesMouse')}</li>
      <li>${isTouch ? tr('hMobile') : tr('hCamera')}</li>
      ${isTouch ? '' : `<li>${tr('hKeys')}</li>`}
    </ul></details>
    ${save.best ? `<p class="note">${tr('best', { n: save.best })}${save.finished ? tr('bestDone') : ''}</p>` : ''}`);
  $('newsBtn').onclick = () => newsScreen();
  onTitle = true;
  $('newBtn').onclick = () => diffScreen(titleScreen);
  if ($('boardBtn')) $('boardBtn').onclick = () => boardScreen('all');
  $('dailyBtn').onclick = () => { enterWeek(); continueRun(); };
  $('achBtn').onclick = achScreen;
  if ($('codeBtn')) $('codeBtn').onclick = () => codeScreen(titleScreen);
  // Sollte ein alter Spielstand nach einem Update nicht mehr laden, nicht hängen bleiben: Nacht ohne den Zwischenstand neu starten
  if (cont) $('contBtn').onclick = () => {
    sfx('start');
    try { startNight(save.night, save.bonus, save.seed, save.run); } catch (e) {
      console.error(e); save.run = null; store();
      try { startNight(save.night, save.bonus, save.seed); } catch (e2) { console.error(e2); newRun(save.diff); }
    }
  };
  boardReturn = titleScreen;
}
// Untertitel des Wochenzimmers: Stand des eigenen Durchlaufs dieser Woche
function weekSub() {
  const w = (save.slots || {}).week, d = weekLabel(today());
  if (!w || w.week !== today()) return tr('subDaily', { d });
  if (w.over && w.night > FINAL_NIGHT) return tr('subWeekDone', { d });
  if (!w.over && (w.night > 1 || w.run)) return tr('subWeekCont', { d, n: w.night });
  return tr('subDaily', { d });
}
// Spielstand der laufenden Nacht: wird in jeder Bauphase gemerkt. Lädt man mitten in einer Welle neu,
// geht es am Anfang dieser Welle weiter.
let snapKey = '';
function snapshot() {
  if (!game || game.state !== 'build') return;
  const key = [game.wave, Math.floor(game.mut), game.ruhe, game.cleared.length, game.offer && game.offer.id, game.preview && game.preview.length, game.nextMods.slow, game.nextMods.dmg, game.towers.map((t) => t.id + ':' + t.level + t.target).join(',')].join('|');
  if (key === snapKey) return;
  snapKey = key;
  save.run = {
    night: game.night, seed: game.seed, wave: game.wave, mut: game.mut, ruhe: game.ruhe, stats: game.stats,
    towers: game.towers.map(({ type, x, y, level, path, spent, target, userSet }) => ({ type, x, y, level, path, spent, target, userSet })),
    cleared: game.cleared, mines: game.mines, lightUsed: game.light.used, offer: game.offer, nextMods: game.nextMods, preview: game.preview, scale: game.scale, shadows: game.extraShadows,
  };
  store();
}
function restoreRun(run) {
  game.wave = run.wave; game.mut = run.mut; game.ruhe = run.ruhe;
  Object.assign(game.stats, run.stats);
  for (const [x, y] of run.cleared || []) {
    if (game.tileAt(x, y) !== CLUTTER) continue;
    game.level.grid[y * game.level.W + x] = GROUND; game.cleared.push([x, y]);
    game.level.clutter = game.level.clutter.filter((k) => !(k.x === x && k.y === y));
  }
  game.light.used = !!run.lightUsed;
  game.mines = (run.mines || []).filter((m) => m && typeof m.owner === 'string');
  game.offer = run.offer || null;
  if (run.nextMods) game.nextMods = run.nextMods;
  for (const t of run.towers) {
    if (!game.canBuild(t.x, t.y) || !TOWERS[t.type]) continue;
    game.towers.push({ id: game.nextId++, cd: 0, aim: null, ...t });
    game.occupied.add(t.x + ',' + t.y);
  }
  if (run.scale) game.scale = run.scale;
  game.extraShadows = run.shadows || 0;
  game.preview = run.preview !== undefined ? run.preview : game.wave < game.waves ? game.makeWave(game.wave + 1) : null;
}
const seedName = (seed) => (seed >>> 0).toString(36).toUpperCase();

// ---------------------------------------------------------------- Bestenliste
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function lbFormHtml() {
  if (!lbEnabled()) return '';
  return `<div class="lbform"><label for="lbName">${tr('lbLabel')}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${tr('lbPh')}" value="${esc(save.name || '')}">
    <button id="lbSend">${tr('lbSend')}</button></div><span id="lbStatus" class="note" role="status"></span></div>`;
}
function wireLbForm(entry) {
  if (!lbEnabled() || !$('lbSend')) return;
  $('lbSend').onclick = async () => {
    const name = $('lbName').value.trim();
    if (!name) { $('lbStatus').textContent = tr('lbNeedName'); return; }
    save.name = name; store();
    $('lbSend').disabled = true; $('lbStatus').textContent = tr('lbSending');
    try {
      // Mit Live-Bestenliste wird der Eintrag dieses Runs aktualisiert, sonst wie früher neu eingetragen
      // Wochenzimmer nur über die Live-Liste, nie in die normale Bestenliste
      if (!(await pushLive(entry, game?.state !== 'lost', true))) {
        if (isWeek()) throw new Error(tr('lbFailed'));
        await submitScore({ name, lvl: DIFFS[save.diff || 'normal'].lvl, ...entry });
      }
      $('lbStatus').textContent = tr('lbDone'); if (isWeek()) showWeekBoard(save.week); else showBoard();
    }
    catch (e) { $('lbStatus').textContent = e.message; $('lbSend').disabled = false; }
  };
}
let boardOnly = null, boardTimer = 0;
async function showBoard(back, only = boardOnly) {
  boardOnly = only;
  const host = $('lbBoard') || (() => { const d = document.createElement('div'); d.id = 'lbBoard'; $('ovBox').appendChild(d); return d; })();
  const first = !host.querySelector('table');
  if (first) host.innerHTML = `<p class="note">${tr('lbLoading')}</p>`;
  // Filter nach Stufe; „Alle“ ist die Standardansicht
  const tabs = `<div class="langs lbtabs"><button class="small" data-lvl="" aria-pressed="${only == null}">${tr('lbAllLvl')}</button>${DIFF_ORDER.map((k, i) => `<button class="small" data-lvl="${i}" aria-pressed="${only === i}">${DIFFS[k].name}</button>`).join('')}</div>`;
  const isLive = (r) => r.live && r.updated_at && Date.now() - new Date(r.updated_at).getTime() < 20 * 60 * 1000;
  const row = (r, rank) => `<tr class="${r.run_id && r.run_id === save.runId ? 'me' : ''}"><td>${rank}</td><td>${esc(r.name)}${r.finished ? ` <span title="${tr('morning')}">☀</span>` : ''}${isLive(r) ? ` <span class="livetag" title="${tr('liveTip')}">● ${tr('liveTag')}</span>` : ''}</td><td>${DIFFS[DIFF_ORDER[r.lvl ?? 1]] ? DIFFS[DIFF_ORDER[r.lvl ?? 1]].name : ''}</td><td>${r.nights | 0}</td><td>${r.wave | 0}</td><td>${r.leaked | 0}</td></tr>`;
  try {
    const rows = await topScores(20, only);
    let mine = '';
    if (save.runId && !rows.some((r) => r.run_id === save.runId)) {
      const me = await ownScore(save.runId).catch(() => null);
      if (me && (only == null || me.lvl === only)) mine = row(me, '…');
    }
    const who = `<p class="note lbwho">${tr('lbYou', { n: esc(lbName()) })} <button class="small" id="lbRename">${tr('nameChange')}</button></p>`;
    host.innerHTML = tabs + who + (rows.length ? `<table class="lb"><thead><tr><th>#</th><th>${tr('cName')}</th><th>${tr('cDiff')}</th><th>${tr('cNights')}</th><th>${tr('cWave')}</th><th>${tr('cLeaked')}</th></tr></thead><tbody>${
      rows.map((r, i) => row(r, i + 1)).join('') + mine
    }</tbody></table>` : `<p class="note">${tr('lbEmpty')}</p>`);
  } catch (e) { host.innerHTML = tabs + `<p class="note">${esc(e.message)}</p>`; }
  host.querySelectorAll('[data-lvl]').forEach((b) => (b.onclick = () => showBoard(back, b.dataset.lvl === '' ? null : +b.dataset.lvl)));
  if ($('lbRename')) $('lbRename').onclick = () => { clearTimeout(boardTimer); const ret = boardReturn; nameScreen(() => { boardReturn = ret; boardScreen('all'); }); };
  if (back) { const b = document.createElement('div'); b.className = 'acts'; b.innerHTML = `<button id="lbBack">${tr('back')}</button>`; host.appendChild(b); $('lbBack').onclick = () => boardReturn(); }
  // Live: alle 15 s neu laden, solange die Liste offen ist
  clearTimeout(boardTimer);
  boardTimer = setTimeout(() => { if (document.body.contains(host) && $('overlay').classList.contains('on')) showBoard(back, boardOnly); }, 15000);
}
// ---------------------------------------------------------------- Live-Bestenliste
// Jeder Run hat eine zufällige Kennung und ein geheimes Token; nach jeder Welle wird der Stand gemeldet.
function ensureRun() {
  if (save.runId && save.runToken) return;
  const hex = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => b.toString(16).padStart(2, '0')).join('');
  save.runId = crypto.randomUUID ? crypto.randomUUID() : `${hex(4)}-${hex(2)}-4${hex(2).slice(1)}-a${hex(2).slice(1)}-${hex(6)}`;
  save.runToken = hex(24);
  store();
}
// Ohne eigenen Namen steht der Run als „anonymous-“ plus kurzer Kennung des Runs in der Liste
function lbName() {
  if (save.name) return save.name;
  ensureRun();
  return 'anonymous-' + save.runId.replace(/-/g, '').slice(0, 5);
}
// Name ansehen und ändern (Menü und Bestenliste). Leer = anonym. Der laufende Run wird gleich umbenannt.
function nameScreen(back) {
  overlay(`<h2>${tr('nameTitle')}</h2>
    <p class="note">${tr('nameInfo')}</p>
    <div class="lbform"><label for="nameIn">${tr('nameNow', { n: esc(lbName()) })}</label>
      <div class="row"><input id="nameIn" maxlength="20" autocomplete="nickname" placeholder="${esc(lbName())}" value="${esc(save.name || '')}"><button id="nameSave">${tr('nameSave')}</button></div>
      <span id="nameStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="nameBack">${tr('back')}</button></div>`);
  $('nameBack').onclick = back;
  const go = async () => {
    save.name = $('nameIn').value.trim().slice(0, 20); store();
    $('nameStatus').textContent = tr('nameSaved', { n: lbName() });
    $('nameIn').placeholder = lbName();
    if (game && save.liveLast) pushLive(save.liveLast, game.state !== 'lost', true).catch(() => {});
  };
  $('nameSave').onclick = go;
  $('nameIn').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}
let liveBusy = false;
async function pushLive(entry, live = true, force = false) {
  if (!lbEnabled() || !liveReady()) return false;
  if (liveBusy && !force) return false;
  ensureRun();
  liveBusy = true;
  const e = { run: save.runId, token: save.runToken, name: lbName(), lvl: DIFFS[save.diff || 'normal'].lvl, live, week: isWeek() ? save.week : null, ...entry };
  save.liveLast = { nights: e.nights, wave: e.wave, killed: e.killed, leaked: e.leaked };
  try { return await liveScore(e); } catch (err) { if (force) throw err; return false; } finally { liveBusy = false; }
}
// ---------------------------------------------------------------- Talismane
let charmOffer = null;
function charmPickHtml() {
  charmOffer = charmChoices(game.night, game.seed, save.charms || []);
  return `<div class="charmpick"><b>${tr('charmTitle')}</b><span class="note">${tr('charmNote')}</span>
    <div class="charms">${charmOffer.map((k) => `<button class="charm" data-charm="${k}"><b>${CHARMS[k].name}</b><small>${CHARMS[k].info}</small></button>`).join('')}</div></div>`;
}
function wireCharmPick() {
  document.querySelectorAll('[data-charm]').forEach((b) => (b.onclick = () => {
    // Nur vorgemerkt: umwählen geht bis zum Start der nächsten Nacht (dann zählt die Wahl)
    save.charmPending = b.dataset.charm; store();
    sfx('charm');
    document.querySelectorAll('[data-charm]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    $('nextBtn').disabled = false;
  }));
}
// ---------------------------------------------------------------- Errungenschaften
function unlock(id) {
  if (!save.ach || save.ach[id] || !ACH_ORDER.includes(id)) return;
  save.ach[id] = new Date().toISOString().slice(0, 10); store();
  sfx('ach');
  toast(`🏆 ${tr('achUnlocked', { name: ach(id).name })}`);
}
let toastTimer = 0;
function toast(text) {
  const el = $('toast');
  el.textContent = text; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 3600);
}
function nightAch() {
  const g = game, n = g.night;
  unlock('night1');
  if (n >= 5) unlock('night5');
  if (n >= 10) unlock('night10');
  if (n >= FINAL_NIGHT) unlock('morning');
  if (n >= 20) unlock('night20');
  if (n >= 3 && g.stats.leaked === 0) unlock('perfect');
  if (n >= 3 && g.towers.length && g.towers.every((t) => t.type === 'nachtlicht')) unlock('purist');
  if (g.ruhe === 1) unlock('closecall');
  save.life.killed += g.stats.killed; store();
  if (save.life.killed >= 2000) unlock('hunter');
}
function achScreen() {
  const got = ACH_ORDER.filter((k) => save.ach[k]).length;
  overlay(`<h2>${tr('achTitle')} <small class="note">${got}/${ACH_ORDER.length}</small></h2>
    <ul class="achs">${ACH_ORDER.map((k) => `<li class="${save.ach[k] ? 'got' : ''}"><b>${save.ach[k] ? '🏆' : '○'} ${ach(k).name}</b><span>${ach(k).desc}</span></li>`).join('')}</ul>
    <div class="acts"><button id="achBack">${tr('back')}</button></div>`);
  $('achBack').onclick = titleScreen;
}
// ---------------------------------------------------------------- Wochenzimmer
// Bestenliste der Woche: pro Name nur der beste Versuch
async function showWeekBoard(day, back) {
  const host = $('lbBoard') || (() => { const d = document.createElement('div'); d.id = 'lbBoard'; $('ovBox').appendChild(d); return d; })();
  host.innerHTML = `<p class="note">${tr('lbLoading')}</p>`;
  const isLive = (r) => r.live && r.updated_at && Date.now() - new Date(r.updated_at).getTime() < 20 * 60 * 1000;
  try {
    const seen = new Set(), rows = (await topWeek(day, 100)).filter((r) => !seen.has(r.name) && seen.add(r.name)).slice(0, 20);
    const mine = (r) => r.run_id && (r.run_id === save.runId || r.run_id === (save.slots?.week || {}).runId);
    host.innerHTML = rows.length ? `<table class="lb"><thead><tr><th>#</th><th>${tr('cName')}</th><th>${tr('cNights')}</th><th>${tr('cWave')}</th><th>${tr('cLeaked')}</th></tr></thead><tbody>${
      rows.map((r, i) => `<tr class="${mine(r) ? 'me' : ''}"><td>${i + 1}</td><td>${esc(r.name)}${r.finished ? ` <span title="${tr('morning')}">☀</span>` : ''}${isLive(r) ? ` <span class="livetag" title="${tr('liveTip')}">● ${tr('liveTag')}</span>` : ''}</td><td>${r.nights | 0}</td><td>${r.wave | 0}</td><td>${r.leaked | 0}</td></tr>`).join('')
    }</tbody></table>` : `<p class="note">${tr('lbEmpty')}</p>`;
  } catch (e) { host.innerHTML = `<p class="note">${esc(e.message)}</p>`; }
  if (back) { const b = document.createElement('div'); b.className = 'acts'; b.innerHTML = `<button id="lbBack">${tr('back')}</button>`; host.appendChild(b); $('lbBack').onclick = () => boardReturn(); }
}
let boardReturn = () => titleScreen();
function boardScreen(which) {
  overlay(`<h2>${tr('board')}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${which === 'all'}">${tr('boardAll')}</button><button class="small" data-board="day" aria-pressed="${which === 'day'}">${tr('boardToday')} · ${weekLabel(today())}</button></div>
    <p class="note">${which === 'all' ? tr('boardNote') : tr('dailyNote')}</p>`);
  document.querySelectorAll('[data-board]').forEach((b) => (b.onclick = () => boardScreen(b.dataset.board)));
  if (which === 'all') showBoard(true); else showWeekBoard(today(), true);
}

const runEntry = (nights, wave) => ({ nights, wave, killed: save.total.killed + (game?.stats.killed || 0), leaked: save.total.leaked + (game?.stats.leaked || 0) });

function newRun(diff) {
  useSlot('run');
  // alter Run ist vorbei: in der Bestenliste nicht mehr „live“
  if (save.runId && save.liveLast) pushLive(save.liveLast, false, true).catch(() => {});
  save.runId = null; save.runToken = null; save.liveLast = null; save.over = false;
  if (typeof diff === 'string' && DIFFS[diff]) save.diff = diff;
  Object.assign(save, freshRun(save.diff || 'normal')); store();
  startNight(1, 0);
}
function checkEnd() {
  if (game.state === 'won' && !game.ended) {
    nightAch();
    game.ended = true;
    const bonus = carryOver(game);
    if (!game.weekly) save.best = Math.max(save.best, game.night);
    save.night = game.night + 1; save.bonus = bonus; save.seed = null; save.run = null; save.scale = game.scale;
    save.ruheEnd = { night: game.night, ruhe: game.ruhe };
    save.total.killed += game.stats.killed; save.total.leaked += game.stats.leaked;
    store();
    pushLive({ nights: game.night, wave: 0, killed: save.total.killed, leaked: save.total.leaked });
    // Erst den letzten Geist (oft den Boss) in Ruhe verschwinden lassen, dann den Bildschirm einblenden
    const g0 = game, boss = !!(g0.lastKill && GHOSTS[g0.lastKill].boss);
    setTimeout(() => { if (game === g0) showWin(bonus); }, boss ? 2400 : 1300);
  } else if (game.state === 'lost' && !game.ended) {
    loseScreen();
  }
}
function showWin(bonus) {
    sfx('win');
    $('overlay').classList.add('fade');
    if (game.night === FINAL_NIGHT && game.weekly) return weekWin();
    if (game.night === FINAL_NIGHT) {
      save.finished = true; store();
      overlay(`
      <h1>${tr('mTitle')}</h1>
      <p>${tr('mText1')}</p>
      <p>${tr('mText2', { k: save.total.killed, l: save.total.leaked })}</p>
      <p class="note">${tr('mNote')}</p>
      ${charmPickHtml()}
      ${lbFormHtml()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${tr('endless')}</button><button id="restartBtn">${tr('restart')}</button><button id="menuBtn">${tr('menu')}</button></div>`);
      wireLbForm({ nights: FINAL_NIGHT, wave: 0, killed: save.total.killed, leaked: save.total.leaked });
      wireCharmPick();
      $('nextBtn').onclick = () => startNight(game.night + 1, bonus);
      $('restartBtn').onclick = newRun;
      $('menuBtn').onclick = titleScreen;
      return;
    }
    overlay(`
      <h2>${tr('wTitle')}</h2>
      <p>${tr('wText', { k: game.stats.killed, l: game.stats.leaked })}</p>
      <p>${tr('wCarry', { b: bonus })}</p>
      ${game.night + 1 === FINAL_NIGHT ? `<p><b>${tr('wLast')}</b></p>` : ''}
      ${charmPickHtml()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${tr('nightBtn', { n: game.night + 1 })}</button><button id="menuBtn">${tr('menu')}</button></div>`);
    $('nextBtn').onclick = () => startNight(game.night + 1, bonus);
    $('menuBtn').onclick = titleScreen;
    wireCharmPick();
}
// Wochenzimmer geschafft: kein Endlosmodus, der Durchlauf dieser Woche ist fertig (nochmal geht ab Nacht 1)
function weekWin() {
  unlock('daily');
  save.over = true; store();
  const entry = { nights: FINAL_NIGHT, wave: 0, killed: save.total.killed, leaked: save.total.leaked };
  pushLive(entry, false, true).catch(() => {});
  overlay(`
    <h1>${tr('weekWon')}</h1>
    <p>${tr('mText2', { k: save.total.killed, l: save.total.leaked })}</p>
    <p class="note">${tr('dailyTomorrow')}</p>
    ${lbFormHtml()}
    <div class="acts"><button class="primary" id="againBtn">${tr('restartWeek')}</button><button id="menuBtn">${tr('menu')}</button></div>`);
  wireLbForm(entry);
  if (lbEnabled()) showWeekBoard(save.week);
  $('againBtn').onclick = weekRestart;
  $('menuBtn').onclick = () => { game = null; titleScreen(); };
}
function loseScreen() {
    game.ended = true;
    sfx('lose');
    // Verloren = Durchlauf vorbei: kein Wiederholen der Nacht, „Weiter“ gibt es nicht mehr
    save.run = null; save.over = true; save.life.killed += game.stats.killed; if (!tutSeen('sell')) save.sellTip = true; store();
    pushLive(runEntry(game.night - 1, game.wave), false, true).catch(() => {});
    if (save.life.killed >= 2000) unlock('hunter');
    overlay(`
      <h2 class="bad">${tr('lTitle')}</h2>
      <p>${tr('lText', { n: game.night, w: game.wave, k: game.stats.killed })}</p>
      <p class="note">${tr('lNote')}</p>
      ${lbFormHtml()}
      <div class="acts"><button class="primary" id="restartBtn">${tr('restart')}</button><button id="menuBtn">${tr('menu')}</button></div>`);
    wireLbForm(runEntry(game.night - 1, game.wave));
    if (game.weekly) $('restartBtn').textContent = tr('restartWeek');
    $('restartBtn').onclick = () => (game.weekly ? weekRestart() : newRun(save.diff));
    $('menuBtn').onclick = () => { game = null; titleScreen(); };
}

// ---------------------------------------------------------------- Schleife
const dummy = new Object3D();
const aimed = new Set(), bk = [], PHONE_KEYS = Object.keys(PHONES);
let last = performance.now(), autoT = 0, hudT = 0;
function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
  last = now;
  clock += dt;
  if (game) {
    if (!paused && game.state === 'wave') {
      const steps = speed * 2;
      for (let i = 0; i < steps; i++) { game.step(dt / 2); handleEvents(); }
    } else handleEvents();
    // Automatisch: normal nach 4 s, bei offenem Angebot erst nach 15 s ohne Antwort (dann gilt es als abgelehnt)
    const limit = game.offer ? OFFER_WAIT : 4;
    if (game.state === 'build' && save.auto && !paused && !firstGate()) { autoT += dt; if (autoT > limit) { autoT = 0; startWave(); } } else autoT = 0;
    const oc = $('offerCount');
    autoRing(limit);
    updateInfo(dt);
    if (narrowInfo.matches && !paused && now - infoRot > 4000) { infoRot = now; rotateInfo(); }
    updateTut();
    if (oc) oc.textContent = game.offer && save.auto && game.state === 'build' ? tr('offerAuto', { s: Math.max(0, Math.ceil(limit - autoT)) }) : '';
    animate(dt);
    heartbeat(dt);
    watchFps(dt);
    // Während der Welle reicht die Leiste ~8× pro Sekunde; sonst kostet das ständige Neuschreiben Layout-Zeit
    hudT -= dt;
    if (game.state !== 'wave' || paused || hudT <= 0) { hudT = 0.12; renderHud(); }
    checkEnd();
    snapshot();
  }
  updateBubbles(dt);
  stepCamNudge(dt);
  controls.update();
  if (renderer.shadowMap.enabled) {
    // Schatten neu, wenn sich Türme oder Kram ändern, sonst nur 4× pro Sekunde (drehende Turmköpfe)
    const sig = game ? game.towers.length + ':' + game.towers.reduce((a, t) => a + t.level, 0) + ':' + game.cleared.length + ':' + (world && world.id) : '';
    if (sig !== shadowSig) { shadowSig = sig; shadowDirty = true; }
    shadowT -= dt;
    if (shadowDirty || shadowT <= 0) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; shadowT = 0.25; }
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// Wenig Ruhe: Rand pocht, Ton wird dumpf, Herzschlag
let beatT = 0;
function heartbeat(dt) {
  const on = game.state === 'wave' && game.ruhe <= 6, hard = on && game.ruhe <= 3;
  document.body.classList.toggle('anxious', on);
  document.body.classList.toggle('panic', hard);
  setMuffle(on);
  if (!on || paused) { beatT = 0; return; }
  beatT -= dt;
  if (beatT <= 0) { beatT = hard ? 0.7 : 1.05; sfx('heart'); }
}
function animate(dt) {
  updateWalls(dt);
  const fdt = paused ? 0 : dt * (game.state === 'wave' ? speed : 1);
  // Geister: einmal pro Bild sammeln, auf wen gezielt wird (statt für jeden Geist alle Türme durchzugehen)
  aimed.clear();
  for (const t of game.towers) if (t.aim) aimed.add(t.aim);
  for (const g of game.ghosts) {
    const v = ghostViews.get(g.id);
    if (!v) continue;
    const target = toWorld(g.x, g.y);
    const dx = target.x - v.root.position.x, dz = target.z - v.root.position.z;
    if (dx * dx + dz * dz > 1e-6) v.g.rotation.y = MathUtils.lerp(v.g.rotation.y, Math.atan2(-dz, dx), 0.2);
    v.root.position.copy(target);
    v.phase += fdt * 3;
    v.g.position.set(0, v.hover + Math.sin(v.phase) * 0.07, 0);
    if (v.anim) v.anim(v, fdt, g);
    const sc = GHOSTS[g.type].size * 2;
    if (v.g.scale.x < sc) v.g.scale.setScalar(Math.min(sc, v.g.scale.x + dt * 3));
    const base = GHOSTS[g.type].color;
    const tint = g.stun > 0 ? 0xffffff : g.burn > 0 || g.heatT > 0 ? 0xffa060 : g.glueT > 0 ? 0xff7aa0 : g.slow > 0 ? 0x9ff0e0 : base;
    v.body.material.emissiveIntensity = tint !== base ? 0.9 : v.body.userData.glow;
    v.body.material.color.setHex(tint);
    v.body.material.opacity = g.visible ? v.baseOpacity : 0.1 + 0.05 * Math.sin(clock * 5 + g.id);
    v.mark.visible = g.mark > 0 && g.visible;
    bk.length = 0;
    if (g.bf) for (const k of PHONE_KEYS) if (g.bf[k] > 0) bk.push(k);
    v.aura.visible = bk.length > 0 && g.visible;
    if (v.aura.visible) {
      // mehrere Buffs: Farbe wechselt reihum
      const k = bk[Math.floor(clock * 1.5) % bk.length];
      v.aura.material.color.setHex(PHONES[k].color);
      v.aura.material.opacity = 0.55 + 0.3 * Math.sin(clock * 6 + g.id);
      v.aura.rotation.z += fdt * 2;
    }
    v.tfg.visible = g.visible && g.tsh > 0;
    if (v.tfg.visible) { const kt = Math.min(1, g.tsh / g.tshMax); v.tfg.scale.x = 0.68 * kt; v.tfg.position.x = -0.34 * (1 - kt); }
    if (v.shield) { v.shield.visible = g.shield > 0; v.shield.scale.setScalar(0.7 + 0.3 * g.shield / g.shieldMax); v.shield.material.opacity = 0.15 + 0.1 * Math.sin(clock * 4); }
    if (v.extra) v.extra.rotation.z += fdt * 2;
    // Lebensbalken immer da: grau beim Laufen, kräftig, solange ein Turm auf den Geist zielt oder ihn trifft
    v.bar.visible = g.visible;
    if (g.visible) {
      const focus = aimed.has(g) || (g.lastHit !== undefined && game.waveTime - g.lastHit < 0.6);
      v.bar.position.y = sc * 1.15 + 0.25;
      v.bar.quaternion.copy(camera.quaternion);
      v.bar.scale.setScalar(focus ? 1.55 : 1.2);
      const k = Math.max(0, g.hp / g.max);
      v.fg.scale.x = 0.68 * k; v.fg.position.x = -0.34 * (1 - k);
      v.fg.material.color.setHex(focus ? 0xff3d6e : 0x9aa0ad);
      v.fg.material.opacity = focus ? 1 : 0.6;
      v.bg.material.opacity = focus ? 0.8 : 0.35;
      if (v.sfg) {
        const ks = Math.max(0, g.shield / g.shieldMax);
        v.sbg.visible = v.sfg.visible = ks > 0;
        v.sfg.scale.x = 0.68 * ks; v.sfg.position.x = -0.34 * (1 - ks);
        v.sfg.material.color.setHex(focus ? 0x3fb8ff : 0x7f9aac);
        v.sfg.material.opacity = focus ? 1 : 0.6;
        v.sbg.material.opacity = focus ? 0.8 : 0.35;
      }
    }
  }
  // gestorbene Geister ausblenden
  for (const [id, v] of ghostViews) {
    if (v.dying > 0) {
      v.dying -= dt;
      if (v.dyingMax > 1) {
        // Boss: zittert, schrumpft langsam und löst sich nach oben auf
        const k = v.dying / v.dyingMax;
        v.g.position.y += dt * 0.8;
        v.g.rotation.z = Math.sin(clock * 40) * 0.08 * k;
        v.g.scale.multiplyScalar(1 - dt * 0.6);
        v.body.material.opacity = Math.max(0, Math.min(1, k * 1.4));
        if (Math.random() < dt * 14) puff(v.root.position.clone().setY(0.6 + Math.random()), v.dyCol, 3);
      } else {
        v.g.position.y += dt * 2;
        v.body.material.opacity = Math.max(0, v.dying * 1.6);
      }
      v.bar.visible = false;
      if (v.dying <= 0) dropGhost(id);
    }
  }
  // Türme
  for (const t of game.towers) {
    const v = towerViews.get(t.id) || makeTower(t);
    if (v.pop > 1) { v.pop = Math.max(1, v.pop - dt * 2); v.g.scale.setScalar(v.pop); }
    const canUp = t.level < MAX_LEVEL && game.mut >= game.upCost(t);
    v.up.visible = canUp;
    if (canUp) {
      const k = 0.5 + 0.5 * Math.sin(clock * 3.2 + t.id);
      v.up.material.opacity = 0.35 + 0.5 * k;
      v.up.scale.setScalar(1 + 0.12 * k);
    }
    if (t.type === 'lampe' && t.aim && t.aim.alive) {
      const a = Math.atan2(-(t.aim.y - t.y), t.aim.x - t.x);
      v.head.rotation.y = MathUtils.lerp(v.head.rotation.y, a, 0.25);
    } else if (t.type === 'kette') v.head.rotation.y += dt * 0.8;
    else if (t.type === 'leuchtturm') {
      if (t.aim && t.aim.alive) v.head.rotation.y = MathUtils.lerp(v.head.rotation.y, Math.atan2(-(t.aim.y - t.y), t.aim.x - t.x), 0.2);
      else v.head.rotation.y += dt * 0.9;
    }
    else if (t.type === 'atem') {
      v.pulse = Math.max(0, v.pulse - dt * 1.5);
      const b = 1 + Math.sin(clock * 1.4) * 0.08 + v.pulse * 0.25;
      v.head.userData.orb.scale.setScalar(b);
      v.head.position.y = Math.sin(clock * 1.4) * 0.04;
    } else if (t.type === 'nachtlicht') v.glow.material.opacity = 0.3 + Math.sin(clock * 2 + t.id) * 0.05;
    else if (t.type === 'tagebuch') { v.head.rotation.y += dt * 0.6; v.head.position.y = 0.55 + Math.sin(clock * 1.6 + t.id) * 0.05; }
    else if (t.type === 'spieluhr') v.head.rotation.y += dt * (v.pulse > 0 ? 4 : 0.7);
    else if (t.type === 'kerze') { const f = 1 + Math.sin(clock * 13 + t.id) * 0.08 + Math.sin(clock * 7.3) * 0.05; v.head.userData.flame.scale.set(0.8 * f, 1.6 * f, 0.8 * f); }
    else if (t.type === 'lavalampe') v.head.children.forEach((b, i) => { b.position.y = ((clock * 0.12 + i * 0.33) % 1) * 0.42 - 0.12 + 0.05; });
    else if (t.type === 'projektor') {
      v.head.rotation.y += dt * 0.35;
      const sk = v.head.userData.sky;
      if (sk) {
        // Sternenhimmel dreht sich mit dem Kopf, die Sterne funkeln einzeln, der Rand atmet
        sk.sky.rotation.y = v.head.rotation.y * 0.5;
        sk.tw.forEach(([ph, sp, c], i) => { const k = save.low ? 0.8 : 0.45 + 0.55 * Math.max(0, Math.sin(clock * sp + ph)); sk.stars.setColorAt(i, sk.col.setHex(c).multiplyScalar(k)); });
        sk.stars.instanceColor.needsUpdate = true;
        sk.edge.material.opacity = 0.3 + 0.2 * Math.sin(clock * 1.6 + t.id);
        sk.haze.material.opacity = 0.28 + 0.1 * Math.sin(clock * 0.9 + t.id);
      }
    }
    else if (t.type === 'wecker') { v.head.userData.hand.rotation.z = -clock * 1.2; v.head.rotation.z = v.pulse > 0 ? Math.sin(clock * 50) * 0.12 * v.pulse : 0; }
    else if (t.type === 'traumfaenger') v.head.rotation.y = Math.sin(clock * 0.8 + t.id) * 0.4;
    else if (t.type === 'plasma') {
      const n = (t.beams || []).filter((b) => b.g.alive).length;
      v.head.userData.core.scale.setScalar(1 + n * 0.25 + Math.sin(clock * 20) * 0.1 * Math.min(1, n));
      // Dauerblitze: alle paar Hundertstel ein neuer Zickzack zu jedem Ziel
      v.zap = (v.zap || 0) - dt;
      if (n && v.zap <= 0 && game.state === 'wave') {
        v.zap = 0.07;
        const top = toWorld(t.x, t.y, 0.66);
        for (const b of t.beams) if (b.g.alive) zigzag(top, ghostPos(b.g), (b.k || 1) > 1.8 ? 0xffffff : 0xd07aff);
      }
    } else if (t.type === 'wunderkerze') { v.head.rotation.y += dt * 6; v.head.userData.halo.scale.setScalar(0.45 + Math.random() * 0.15); }
    if (v.pulse > 0 && t.type !== 'atem') v.pulse = Math.max(0, v.pulse - dt * 2);
    if (v.drones.length) {
      const st = game.stats_(t), pos = game.dronePos(t, st);
      v.drones.forEach((d, i) => {
        d.visible = i < pos.length;
        if (!d.visible) return;
        d.position.copy(toWorld(pos[i].x, pos[i].y, 0.75 + Math.sin(clock * 3 + i) * 0.05));
        d.rotation.y += dt * 9;
      });
    }
  }
  syncMines();
  // Effekte
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.life -= dt;
    if (f.life <= 0) { dropFx(i); continue; }
    f.update(f, f.life / f.max, dt);
  }
  // Irrlichter auf den Wegen (nur in der Bauphase deutlich)
  const items = save.low ? [] : wisps.userData.items;
  const showW = game.state === 'build' ? 1 : 0.25;
  wisps.material.opacity = MathUtils.lerp(wisps.material.opacity, 0.8 * showW, 0.05);
  items.forEach((w, i) => {
    w.d = (w.d + dt * 1.6) % (w.ro.len - 1);
    const tl = w.ro.tiles, j = Math.floor(w.d), f = w.d - j, a = tl[j], b = tl[j + 1];
    dummy.position.copy(toWorld(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0.05 + Math.sin(clock * 4 + i) * 0.04));
    dummy.updateMatrix();
    wisps.setMatrixAt(i, dummy.matrix);
  });
  if (items.length) wisps.instanceMatrix.needsUpdate = true;
  // Bett
  if (bedView.shake > 0) {
    bedView.shake -= dt;
    bedView.g.rotation.z = Math.sin(clock * 60) * 0.04 * bedView.shake;
    bedView.glow.material.color.setHex(0xff5566);
  } else { bedView.g.rotation.z = 0; bedView.glow.material.color.setHex(0xffd28a); }
  bedView.glow.material.opacity = 0.35 + Math.min(1, game.ruhe / 20) * 0.35;
  // Bau-Vorschau
  syncSight();
  let showRange = null;
  if (hoverTile && buildType) {
    const ok = game.canBuild(hoverTile.x, hoverTile.y) && game.mut >= TOWERS[buildType].cost;
    hover.visible = true;
    hover.position.copy(toWorld(hoverTile.x, hoverTile.y, 0.02));
    hover.material.color.setHex(ok ? 0x7cf0a0 : 0xff6677);
    if (game.canBuild(hoverTile.x, hoverTile.y)) { const r = game.statsFor(buildType, 1, null, hoverTile.x, hoverTile.y).range; showRange = r < 50 ? { x: hoverTile.x, y: hoverTile.y, r, type: buildType } : null; }
  } else if (selected && selected.clutter) {
    hover.visible = true; hover.position.copy(toWorld(selected.x, selected.y, 0.02)); hover.material.color.setHex(0xffd27a);
  } else hover.visible = false;
  if (selected && !selected.clutter) { const r = game.stats_(selected).range; showRange = r < 50 ? { x: selected.x, y: selected.y, r, type: selected.type } : null; }
  // Wegfelder in Reichweite leicht hervorheben (dort richtet das Licht Schaden an)
  const pk = showRange && showRange.type !== 'kuscheltier' ? showRange.x + ',' + showRange.y + ',' + showRange.r.toFixed(2) + ',' + game.level.routes.length : '';
  if (pk !== pathHiKey) {
    pathHiKey = pk;
    let n = 0;
    if (pk) {
      const minR = towerStats(showRange.type, 1, null).minRange || 0, seen = new Set(), o = new Object3D();
      for (const ro of game.level.routes) for (const [x, y] of ro.tiles) {
        const k = x + ',' + y, d2 = (x - showRange.x) ** 2 + (y - showRange.y) ** 2;
        if (seen.has(k) || d2 > showRange.r * showRange.r || d2 < minR * minR || n >= 400) continue;
        seen.add(k);
        o.position.copy(toWorld(x, y, 0.025)); o.rotation.set(-Math.PI / 2, 0, 0); o.updateMatrix(); pathHi.setMatrixAt(n++, o.matrix);
      }
    }
    pathHi.count = n; pathHi.instanceMatrix.needsUpdate = true;
  }
  pathHi.visible = !!pk && pathHi.count > 0;
  // Kuscheltier wirkt auf die 8 Felder rundherum: diese Felder markieren statt eines Kreises
  const hug = showRange && showRange.type === 'kuscheltier';
  rangeRing.visible = !!showRange && !hug;
  if (showRange) { rangeRing.position.copy(toWorld(showRange.x, showRange.y, 0.03)); rangeRing.scale.setScalar(showRange.r); }
  hugTiles.visible = !!hug;
  if (hug) {
    const o = new Object3D(); let i = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      o.position.copy(toWorld(showRange.x + dx, showRange.y + dy, 0.03)); o.rotation.set(-Math.PI / 2, 0, 0); o.updateMatrix();
      hugTiles.setMatrixAt(i++, o.matrix);
    }
    hugTiles.instanceMatrix.needsUpdate = true;
    hugTiles.material.opacity = 0.4 + 0.12 * Math.sin(clock * 4);
  }
  // Maus über Verbessern oder einem Pfad: neue Reichweite als zweiter, pulsierender Ring (auch wenn noch zu teuer)
  let nextR = null;
  if (selected && !selected.clutter && selected.level < MAX_LEVEL && showRange) {
    const hb = $('panel').querySelector('.pathbtn:hover,#upBtn:hover');
    if (hb) {
      const path = hb.dataset.p || selected.path;
      const r = game.statsFor(selected.type, selected.level + 1, path, selected.x, selected.y).range;
      if (r < 50 && Math.abs(r - showRange.r) > 0.01) nextR = r;
    }
  }
  // Wegfelder, die durch das Upgrade dazukommen (grün) oder wegfallen (rot), blinken
  const nk = nextR != null ? selected.id + ',' + nextR.toFixed(2) + ',' + showRange.r.toFixed(2) : '';
  if (nk !== pathNewKey) {
    pathNewKey = nk;
    let n = 0;
    if (nk) {
      const minR = towerStats(selected.type, 1, null).minRange || 0, seen = new Set(), o = new Object3D();
      const lo = Math.min(nextR, showRange.r), hi = Math.max(nextR, showRange.r);
      for (const ro of game.level.routes) for (const [x, y] of ro.tiles) {
        const k = x + ',' + y, d2 = (x - selected.x) ** 2 + (y - selected.y) ** 2;
        if (seen.has(k) || d2 <= lo * lo || d2 > hi * hi || d2 < minR * minR || n >= 200) continue;
        seen.add(k);
        o.position.copy(toWorld(x, y, 0.03)); o.rotation.set(-Math.PI / 2, 0, 0); o.updateMatrix(); pathNew.setMatrixAt(n++, o.matrix);
      }
      pathNew.material.color.setHex(nextR > showRange.r ? 0x7cf0a0 : 0xff6677);
    }
    pathNew.count = n; pathNew.instanceMatrix.needsUpdate = true;
  }
  pathNew.visible = !!nk && pathNew.count > 0;
  if (pathNew.visible) pathNew.material.opacity = 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(clock * 7));
  upRing.visible = nextR != null;
  if (nextR != null) {
    upRing.position.copy(toWorld(selected.x, selected.y, 0.035)); upRing.scale.setScalar(nextR);
    upRing.material.color.setHex(nextR > showRange.r ? 0x7cf0a0 : 0xff8a7a);
    upRing.material.opacity = 0.55 + 0.3 * Math.sin(clock * 5);
    upFill.visible = true; upFill.position.copy(upRing.position); upFill.scale.setScalar(nextR);
    upFill.material.color.copy(upRing.material.color);
  } else upFill.visible = false;
  renderer.domElement.style.cursor = buildType ? 'crosshair' : hoverTile && (game.towerAt(hoverTile.x, hoverTile.y) || game.phoneAt(hoverTile.x, hoverTile.y) || game.snackAt(hoverTile.x, hoverTile.y) || game.tileAt(hoverTile.x, hoverTile.y) === CLUTTER) ? 'pointer' : 'grab';
  animTileMarks();
  // Kleinigkeiten schweben, drehen sich und blinken kurz bevor sie weg sind
  for (const [id, v] of snackViews) {
    if (!game.snacks.includes(v.p)) { removeSnack(id); continue; }
    v.body.position.y = 0.12 + Math.sin(clock * 2.2 + id) * 0.05; v.body.rotation.y += dt * 0.8;
    const end = v.p.t < 3 ? (Math.sin(clock * 14) > 0 ? 0.25 : 1) : 1;
    v.glow.material.opacity = (0.45 + 0.25 * Math.sin(clock * 3)) * end;
    v.ring.material.opacity = 0.5 * Math.max(0, v.p.t / SNACK_LIFE) * end; v.ring.scale.setScalar(0.9 + 0.1 * Math.sin(clock * 3));
    v.body.visible = end > 0.5 || v.p.t >= 3;
    for (const c of v.body.children) if (c.userData.steam !== undefined) { const k = (clock * 0.6 + c.userData.steam / 3) % 1; c.position.y = 0.18 + k * 0.2; c.material.opacity = 0.35 * (1 - k); }
  }
  // Handys blinken
  for (const [id, v] of phoneViews) {
    if (!game.phones.includes(v.p)) { removePhone(id); continue; }
    const k = 0.5 + 0.5 * Math.sin(clock * 9);
    v.screen.material.color.setHex(PHONES[v.p.kind].color).offsetHSL(0, 0, 0.15 * k);
    v.glow.material.opacity = 0.4 + 0.5 * k;
    v.ring.material.opacity = 0.2 + 0.2 * k;
    v.g.position.y = Math.abs(Math.sin(clock * 18)) * 0.03 * k;
  }
  // Licht: Lichtschalter hellt alles auf, Gewitter blitzt ab und zu
  let boost = game.light.t > 0 ? Math.min(1, game.light.t * 2) : 0;
  if (game.weather === 'gewitter' && game.state === 'wave' && !paused && !reduceMotion) {
    thunderT -= dt;
    if (thunderT <= 0) { thunderT = 7 + Math.random() * 9; flashT = 0.35; setTimeout(() => sfx('thunder'), 250); }
  }
  if (flashT > 0) { flashT -= dt; boost = Math.max(boost, flashT > 0.2 || (flashT > 0.05 && flashT < 0.12) ? 1.3 : 0); }
  hemi.intensity = MathUtils.lerp(hemi.intensity, HEMI + boost * 1.6, 0.25);
  amb.intensity = MathUtils.lerp(amb.intensity, AMB + boost * 1.0, 0.25);
  if (rain && !save.low) {
    const pa = rain.geometry.attributes.position;
    for (let i = 0; i < pa.count; i++) { let y = pa.getY(i) - dt * 9; if (y < 0) y += 9; pa.setY(i, y); }
    pa.needsUpdate = true;
  }
}

// Für Tests: Zugriff von außen
window.NL = { updatePrompt: (sha, notes) => updatePrompt(sha, notes), setLow, get game() { return game; }, enterWeek, weekRestart, useSlot, unlock, achScreen, boardScreen, get save() { return save; }, lb: LB, titleScreen: () => titleScreen(), startNight, startWave, setBuild, select, renderer, scene, camera, controls, frame: () => frame(performance.now()) };

// Beim Veröffentlichen ersetzt der Pages-Workflow __BUILD__ durch Commit und Zeit; lokal steht dort nichts.
const isLocal = $('build').textContent.includes('__BUILD');
// Nach jeder Welle: läuft noch die aktuelle Version von GitHub Pages? Sonst fragen, ob neu geladen werden soll.
// Geprüft wird in der Bauphase, da ist der Spielstand gerade gespeichert und Neuladen verliert nichts.
const curSha = $('ver').dataset.sha || '';
let updDeclined = null, updBusy = false;
async function checkUpdate() {
  if (isLocal || updBusy || !curSha || curSha.includes('__')) return;
  updBusy = true;
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) { const v = await r.json(); if (v.sha && v.sha !== curSha && v.sha !== updDeclined) updatePrompt(v.sha, v.notes); }
  } catch (e) { /* offline: einfach weiterspielen */ } finally { updBusy = false; }
}
// Versionen vergleichen: '0.26.10' > '0.26.9'
const verNum = (v) => String(v).split('.').reduce((a, x) => a * 1000 + (+x || 0), 0);
// Was ist neu? Die Einträge aus version.json, die neuer sind als die laufende Version
function updNotes(notes) {
  if (!Array.isArray(notes)) return '';
  const L = lang() === 'de' ? 'de' : 'en';
  const fresh = notes.filter((e) => e && verNum(e.v) > verNum(LATEST) && Array.isArray(e[L])).slice(0, 4);
  if (!fresh.length) return '';
  return `<div class="news upd">${fresh.map((e) => `<h3>v${esc(e.v)}</h3><ul>${e[L].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div>`;
}
function updatePrompt(sha, notes) {
  if (!game || game.state !== 'build' || $('overlay').classList.contains('on')) return;
  const was = paused; paused = true;
  overlay(`<h2>${tr('updTitle')}</h2>${updNotes(notes)}<p>${tr('updText')}</p>
    <div class="acts"><button id="updLater">${tr('updLater')}</button><button class="primary" id="updNow">${tr('updNow')}</button></div>`);
  $('updNow').onclick = () => { snapKey = ''; snapshot(); store(); location.reload(); };
  $('updLater').onclick = () => { updDeclined = sha; overlay(null); paused = was; };
}
function applyBuildLabel() { if (isLocal) $('build').textContent = tr('local'); }
applyBuildLabel();

titleScreen();
requestAnimationFrame(frame);
