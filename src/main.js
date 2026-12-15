// Nachtlicht – Darstellung (three.js) und Bedienung. Die Regeln stehen in core.js.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, HemisphereLight, DirectionalLight, AmbientLight,
  BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, LatheGeometry, PlaneGeometry, RingGeometry, ConeGeometry,
  MeshStandardMaterial, MeshBasicMaterial, Mesh, Group, InstancedMesh, Object3D, Vector2, Vector3, Raycaster, Plane,
  CanvasTexture, AdditiveBlending, DoubleSide, SRGBColorSpace, PCFShadowMap, BufferGeometry, Float32BufferAttribute,
  LineBasicMaterial, Line, MathUtils,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Game, TOWERS, GHOSTS, WHISPERS, makeWave, waveBonus, MAX_LEVEL, GROUND, PATH, towerStats, upgradeCost, sellValue, carryOver, rng,
} from './core.js';
import { sfx, setMuted, isMuted } from './sound.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'nachtlicht-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { /* ohne Speicher spielen */ }
const save = Object.assign({ best: 0, night: 1, bonus: 0, auto: false, info: true }, saved);
const store = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* egal */ } };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- three.js Grundgerüst
const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.outputColorSpace = SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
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

scene.add(new HemisphereLight(0x6a7cc9, 0x120c1c, 0.9));
scene.add(new AmbientLight(0x222244, 0.6));
const moon = new DirectionalLight(0xaab8ff, 1.6);
moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
moon.shadow.bias = -0.0008;
scene.add(moon, moon.target);

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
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
const ghostViews = new Map(), towerViews = new Map(), fx = [];
let wisps = null, hover = null, rangeRing = null, bedView = null, clock = 0;
const toWorld = (x, y, h = 0) => new Vector3(x - W2, h, y - H2);

// ---------------------------------------------------------------- Welt bauen
function buildWorld() {
  if (world) { scene.remove(world); world.traverse((o) => { if (o.geometry && o.geometry !== planeGeo) o.geometry.dispose(); }); }
  ghostViews.clear(); towerViews.clear(); fx.length = 0;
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
    (v === GROUND ? ground : path).push([x, y, v]);
  }
  const dummy = new Object3D();
  const gMesh = new InstancedMesh(new BoxGeometry(0.96, 0.32, 0.96), std(0xffffff), ground.length);
  ground.forEach(([x, y], i) => {
    dummy.position.copy(toWorld(x, y, -0.16)); dummy.updateMatrix();
    gMesh.setMatrixAt(i, dummy.matrix);
    const k = 0.85 + r() * 0.2;
    gMesh.setColorAt(i, new Color(0x2b3352).multiplyScalar(k));
  });
  gMesh.receiveShadow = true; world.add(gMesh);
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
  world.add(wisps);

  // Markierung unter dem Mauszeiger und Reichweitenring
  hover = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0.35, depthWrite: false }));
  hover.rotation.x = -Math.PI / 2; hover.scale.setScalar(0.96); hover.visible = false; world.add(hover);
  rangeRing = new Mesh(new RingGeometry(0.96, 1, 64), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: DoubleSide, depthWrite: false }));
  rangeRing.rotation.x = -Math.PI / 2; rangeRing.visible = false; world.add(rangeRing);

  // Kamera und Mondlicht an die Kartengröße anpassen
  const span = Math.max(L.W, L.H * 1.4);
  controls.target.set(0, 0, 0.5);
  camera.position.set(0, span * 0.95, span * 0.72);
  controls.update();
  moon.position.set(-L.W * 0.4, 14, -L.H * 0.6);
  const sc = moon.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 50;
  sc.updateProjectionMatrix();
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

function makeGhost(gh) {
  const def = GHOSTS[gh.type];
  const g = new Group();
  const body = new Mesh(ghostGeo, std(def.color, {
    emissive: def.color, emissiveIntensity: gh.type === 'schatten' || def.boss ? 0.15 : 0.35,
    transparent: true, opacity: gh.type === 'schatten' ? 0.92 : 0.82, roughness: 0.5,
  }));
  body.castShadow = true; g.add(body);
  const eyeCol = def.boss ? 0xff3344 : gh.type === 'schatten' ? 0xc79bff : 0x111118;
  const eyeMat = eyeCol === 0x111118 ? new MeshBasicMaterial({ color: eyeCol }) : new MeshBasicMaterial({ color: eyeCol });
  for (const s of [-1, 1]) {
    const e = new Mesh(eyeGeo, eyeMat); e.position.set(0.42, 0.68, s * 0.15); e.scale.set(0.6, 1.3, 1); g.add(e);
  }
  const mouth = new Mesh(mouthGeo, eyeMat); mouth.position.set(0.44, 0.46, 0); mouth.scale.set(0.5, 1.4, 0.9); g.add(mouth);
  if (def.boss) { // Albtraum: Hörnchen
    for (const s of [-1, 1]) { const h = new Mesh(new ConeGeometry(0.08, 0.3, 8), std(0x220008)); h.position.set(0, 1.08, s * 0.22); h.rotation.x = s * 0.5; g.add(h); }
  }
  g.scale.setScalar(def.size * 2);
  const bar = new Group();
  const bg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.6, depthTest: false }));
  const fg = new Mesh(planeGeo, new MeshBasicMaterial({ color: 0xff8aa8, depthTest: false }));
  bg.scale.set(0.7, 0.08, 1); fg.scale.set(0.68, 0.06, 1); fg.position.z = 0.001;
  bg.renderOrder = 10; fg.renderOrder = 11;
  bar.add(bg, fg); bar.visible = false;
  const root = new Group(); root.add(g, bar);
  world.add(root);
  const v = { root, g, body, bar, fg, phase: Math.random() * 6, dying: 0, last: toWorld(gh.x, gh.y) };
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
  }
  head.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const pips = new Group(); g.add(pips);
  const glow = new Mesh(planeGeo, glowMat(def.color, 0.35)); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.01; g.add(glow);
  // Grüner Puls am Boden: dieser Turm lässt sich gerade verbessern
  const up = new Mesh(upGeo, new MeshBasicMaterial({ color: 0x7cf0a0, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }));
  up.rotation.x = -Math.PI / 2; up.position.y = 0.015; up.visible = false; g.add(up);
  g.position.copy(toWorld(t.x, t.y));
  world.add(g);
  const v = { g, head, pips, glow, up, pulse: 0, level: 0, pop: 1 };
  towerViews.set(t.id, v);
  refreshTower(t);
  return v;
}
function refreshTower(t) {
  const v = towerViews.get(t.id);
  if (!v || v.level === t.level) return;
  v.level = t.level;
  v.pips.clear();
  for (let i = 1; i < t.level; i++) {
    const p = new Mesh(new TorusGeometry(0.39, 0.025, 6, 28), new MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffb347, emissiveIntensity: 0.8 }));
    p.rotation.x = Math.PI / 2; p.position.y = 0.06 + i * 0.07; v.pips.add(p);
  }
  v.head.scale.setScalar(1 + (t.level - 1) * 0.12);
  v.glow.scale.setScalar(towerStats(t.type, t.level).range * 1.1);
  v.pop = 1.35;
}

// ---------------------------------------------------------------- Effekte
function addFx(o, life, update) { world.add(o); fx.push({ o, life, max: life, update }); }
const boltGeo = new SphereGeometry(0.09, 10, 8);
function beamBetween(a, b, color, width, life) {
  const len = a.distanceTo(b);
  const m = new Mesh(new CylinderGeometry(width, width, len, 8, 1, true), new MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false }));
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
  for (let i = 0; i < n; i++) {
    const m = new Mesh(boltGeo, new MeshBasicMaterial({ color, transparent: true, blending: AdditiveBlending, depthWrite: false }));
    m.position.copy(pos);
    const vel = new Vector3((Math.random() - 0.5) * 2, 0.8 + Math.random() * 1.5, (Math.random() - 0.5) * 2);
    addFx(m, 0.6, (f, k, dt) => { m.position.addScaledVector(vel, dt); m.material.opacity = k; m.scale.setScalar(0.5 + k); });
  }
}
const towerTop = (t) => toWorld(t.x, t.y, t.type === 'lampe' ? 0.62 : t.type === 'nachtlicht' ? 0.8 : 0.65);
const ghostPos = (p) => toWorld(p.x, p.y, 0.45);

function handleEvents() {
  for (const e of game.events) {
    if (e.t === 'spawn' || e.t === 'split') {
      const v = makeGhost(e.g);
      if (e.t === 'split') v.g.scale.multiplyScalar(0.3);
      if (e.t === 'spawn' && (GHOSTS[e.g.type].boss || Math.random() < 0.12)) whisper(e.g);
      if (GHOSTS[e.g.type].boss) { banner('Ein Albtraum kommt.', 2600); sfx('boss'); }
    } else if (e.t === 'shot') {
      const a = towerTop(e.tower), b = ghostPos(e.to);
      const m = new Mesh(boltGeo, new MeshBasicMaterial({ color: TOWERS.nachtlicht.color }));
      addFx(m, 0.14, (f, k) => { m.position.copy(a).lerp(b, 1 - k); });
      sfx('shot');
    } else if (e.t === 'beam') {
      beamBetween(towerTop(e.tower), ghostPos(e.to), 0xfff6d0, 0.07, 0.22);
      sfx('beam');
    } else if (e.t === 'chain') {
      zigzag(e.from.x === e.tower.x && e.from.y === e.tower.y ? toWorld(e.tower.x, e.tower.y, 0.9) : ghostPos(e.from), ghostPos(e.to), 0xff9ad5);
      sfx('chain');
    } else if (e.t === 'pulse') {
      const ring = new Mesh(new RingGeometry(0.9, 1, 48), new MeshBasicMaterial({ color: 0x7fd8c8, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.tower.x, e.tower.y, 0.05));
      addFx(ring, 0.9, (f, k) => { ring.scale.setScalar(0.3 + (1 - k) * e.range); ring.material.opacity = k * 0.7; });
      const v = towerViews.get(e.tower.id); if (v) v.pulse = 1;
    } else if (e.t === 'die') {
      const v = ghostViews.get(e.g.id);
      if (v) { v.dying = 0.5; puff(v.root.position.clone().setY(0.5), GHOSTS[e.g.type].color, GHOSTS[e.g.type].boss ? 24 : 8); }
      sfx('pop');
    } else if (e.t === 'leak') {
      const v = ghostViews.get(e.g.id);
      if (v) { world.remove(v.root); ghostViews.delete(e.g.id); }
      bedView.shake = 0.5;
      flash();
      sfx('leak');
    } else if (e.t === 'waveEnd') {
      sfx('wave');
      if (game.state === 'build') banner(`Welle ${e.wave} geschafft · +${waveBonus(e.wave)} Mut`, 1800);
    }
  }
  game.events.length = 0;
}

// ---------------------------------------------------------------- Flüsterblasen und Hinweise
const bubbles = [];
function whisper(g) {
  const el = document.createElement('div');
  el.className = 'whisper';
  el.textContent = GHOSTS[g.type].boss ? 'Was, wenn es nie aufhört?' : WHISPERS[Math.floor(Math.random() * WHISPERS.length)];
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
    b.el.style.transform = `translate(${(p.x * 0.5 + 0.5) * innerWidth}px, ${(-p.y * 0.5 + 0.5) * innerHeight}px) translate(-20px, -100%)`;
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
renderer.domElement.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY, b: e.button }; });
renderer.domElement.addEventListener('pointermove', (e) => { if (game) hoverTile = tileFromEvent(e); });
renderer.domElement.addEventListener('pointerleave', () => { hoverTile = null; });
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
  const tower = game.towerAt(t.x, t.y);
  if (tower) { setBuild(null); select(tower); return; }
  if (buildType) {
    if (game.canBuild(t.x, t.y)) {
      const nt = game.build(buildType, t.x, t.y);
      if (nt) { makeTower(nt); sfx('build'); if (!e.shiftKey && game.mut < TOWERS[buildType].cost) setBuild(null); }
      else { sfx('no'); banner('Nicht genug Mut.', 1200); }
    } else sfx('no');
    return;
  }
  select(null);
});
renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

function setBuild(type) {
  buildType = type && buildType !== type ? type : type ? null : null;
  if (type) select(null);
  document.querySelectorAll('.tbtn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === buildType)));
}
function select(t) {
  selected = t;
  renderPanel();
}

addEventListener('keydown', (e) => {
  if (!game || e.target.closest('input,textarea')) return;
  const keys = Object.keys(TOWERS);
  if (e.key >= '1' && e.key <= String(keys.length)) setBuild(keys[+e.key - 1]);
  else if (e.key === ' ') { e.preventDefault(); startWave(); }
  else if (e.key === 'Escape') { setBuild(null); select(null); }
  else if (e.key === 'u' && selected) doUpgrade();
  else if (e.key === 'v' && selected) doSell();
  else if (e.key === 'p') togglePause();
  else if (e.key === 'f') cycleSpeed();
  else if (e.key === 'i') $('infoBtn').click();
});

// ---------------------------------------------------------------- Oberfläche
const fmt = (n) => Math.floor(n).toLocaleString('de-DE');
function buildBar() {
  const bar = $('towers');
  bar.innerHTML = '';
  Object.entries(TOWERS).forEach(([k, d], i) => {
    const b = document.createElement('button');
    b.className = 'tbtn'; b.dataset.type = k; b.setAttribute('aria-pressed', 'false');
    b.style.setProperty('--c', '#' + d.color.toString(16).padStart(6, '0'));
    b.innerHTML = `<span class="dot"></span><b>${d.name}</b><span class="cost">${d.cost} Mut</span><kbd>${i + 1}</kbd><small class="tdesc">${d.desc}</small>`;
    b.title = d.desc;
    b.onclick = () => setBuild(k);
    bar.appendChild(b);
  });
}
const targetNames = { first: 'Vorderster', last: 'Hinterster', strong: 'Stärkster' };
function renderPanel() {
  const p = $('panel');
  if (!selected || !game.towers.includes(selected)) { p.hidden = true; selected = null; return; }
  const t = selected, d = TOWERS[t.type], s = towerStats(t.type, t.level);
  const next = t.level < MAX_LEVEL ? towerStats(t.type, t.level + 1) : null;
  const uc = t.level < MAX_LEVEL ? upgradeCost(t.type, t.level) : 0;
  const line = (label, a, b, f = (x) => x.toFixed(1)) => `<div><span>${label}</span> ${f(a)}${b !== undefined ? ` <i>→ ${f(b)}</i>` : ''}</div>`;
  const mode = t.type === 'lampe' && !t.userSet ? 'strong' : t.target;
  p.hidden = false;
  p.innerHTML = `
    <h3>${d.name} <small>Stufe ${'I II III IV'.split(' ')[t.level - 1]}</small></h3>
    <p class="desc">${d.desc}</p>
    <div class="facts">
      ${line('Schaden', s.dmg, next?.dmg)}
      ${line('pro Sekunde', s.rate, next?.rate, (x) => x.toFixed(2))}
      ${line('Reichweite', s.range, next?.range)}
      ${s.slow ? line('Bremst', s.slow * 100, next ? next.slow * 100 : undefined, (x) => Math.round(x) + ' %') : ''}
      ${s.chain ? line('Sprünge', s.chain, next?.chain, (x) => x) : ''}
    </div>
    ${d.kind === 'aura' ? '' : `<div class="target"><span>Ziel:</span>${Object.entries(targetNames).map(([k, n]) => `<button class="small" data-t="${k}" aria-pressed="${mode === k}">${n}</button>`).join('')}</div>`}
    <div class="acts">
      <button id="upBtn" ${!next || game.mut < uc ? 'disabled' : ''}>${next ? `Verbessern <b>${uc} Mut</b>` : 'Höchste Stufe'}</button>
      <button id="sellBtn">Verkaufen <b>+${sellValue(t.spent)}</b></button>
    </div>`;
  p.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { t.target = b.dataset.t; t.userSet = true; renderPanel(); }));
  $('upBtn').onclick = doUpgrade;
  $('sellBtn').onclick = doSell;
  p.dataset.mut = game.mut;
}
function doUpgrade() {
  if (selected && game.upgrade(selected)) { refreshTower(selected); sfx('build'); renderPanel(); }
}
function doSell() {
  if (!selected) return;
  const v = towerViews.get(selected.id);
  if (v) { puff(v.g.position.clone().setY(0.4), 0xffd27a, 10); world.remove(v.g); towerViews.delete(selected.id); }
  game.sell(selected); sfx('sell'); select(null);
}

function waveSummary(list) {
  if (!list) return 'Letzte Welle geschafft, gleich ist Morgen.';
  const c = {};
  for (const [, type] of list) c[type] = (c[type] || 0) + 1;
  return Object.entries(c).map(([k, n]) => `<span class="gh" style="--c:#${GHOSTS[k].color.toString(16).padStart(6, '0')}">${n}× ${GHOSTS[k].name}</span>`).join(' ');
}
let hudCache = '';
function renderHud() {
  const g = game;
  const key = [g.night, g.wave, g.ruhe, Math.floor(g.mut), g.state, speed, paused].join('|');
  if (key === hudCache) return;
  hudCache = key;
  $('hNight').textContent = g.night;
  $('hWave').textContent = `${g.wave}/${g.waves}`;
  $('hRuhe').textContent = g.ruhe;
  $('hMut').textContent = fmt(g.mut);
  $('ruheBar').style.width = (g.ruhe / 20) * 100 + '%';
  $('hRuheBox').classList.toggle('hot', g.ruhe <= 6);
  const wb = $('waveBtn');
  wb.disabled = g.state !== 'build';
  wb.textContent = g.state === 'wave' ? 'Welle läuft …' : `Welle ${g.wave + 1} starten`;
  $('next').innerHTML = g.state === 'build' ? `<b>Nächste Welle:</b> ${waveSummary(g.preview)}` : '';
  $('speedBtn').textContent = `Tempo ×${speed}`;
  $('pauseBtn').textContent = paused ? 'Weiter' : 'Pause';
  document.querySelectorAll('.tbtn').forEach((b) => b.classList.toggle('poor', g.mut < TOWERS[b.dataset.type].cost));
  if (selected && $('panel').dataset.mut != g.mut) renderPanel();
}

function startWave() {
  if (!game || !game.startWave()) return;
  sfx('start');
}
function cycleSpeed() { speed = speed === 1 ? 2 : speed === 2 ? 3 : 1; }
function togglePause() { paused = !paused; }
$('waveBtn').onclick = startWave;
$('speedBtn').onclick = cycleSpeed;
$('pauseBtn').onclick = togglePause;
const applyInfo = () => { document.body.classList.toggle('noinfo', !save.info); $('infoBtn').setAttribute('aria-pressed', String(save.info)); };
$('infoBtn').onclick = () => { save.info = !save.info; store(); applyInfo(); };
applyInfo();
$('autoChk').checked = save.auto;
$('autoChk').onchange = (e) => { save.auto = e.target.checked; store(); };
$('soundBtn').onclick = () => { setMuted(!isMuted()); $('soundBtn').textContent = isMuted() ? 'Ton aus' : 'Ton an'; };
$('soundBtn').textContent = isMuted() ? 'Ton aus' : 'Ton an';

// ---------------------------------------------------------------- Nächte
function overlay(html) {
  const o = $('overlay');
  if (!html) { o.classList.remove('on'); return; }
  $('ovBox').innerHTML = html;
  o.classList.add('on');
}
// Das Zimmer (Seed) bleibt gleich, bis die Nacht geschafft ist: nach Neuladen und beim Wiederholen.
function startNight(night, bonus, seed = null, run = null) {
  overlay(null);
  if (seed == null) seed = (Math.random() * 2 ** 31) | 0;
  game = new Game(night, seed, bonus);
  if (run && run.night === night && run.seed === seed) restoreRun(run);
  save.night = night; save.bonus = bonus; save.seed = seed;
  if (!run) save.run = null;
  store();
  snapKey = '';
  buildWorld();
  buildBar();
  select(null); setBuild(null);
  hudCache = '';
  const n = game.level.branches, sp = game.level.spawns.length;
  const wegeText = n === 1 ? 'Ein Weg führt zu deinem Bett.' : `${n} Wege führen zu deinem Bett${sp > 1 ? `, aus ${sp} Schränken` : ''}. Du musst entscheiden, was du schützt.`;
  $('hWege').textContent = n;
  $('hSeed').textContent = seedName(seed);
  banner(`Nacht ${night} · ${wegeText}`, 4200);
}
function titleScreen() {
  const cont = save.night > 1 || !!save.run;
  overlay(`
    <h1>Nachtlicht</h1>
    <p>Es ist spät, und du kannst nicht schlafen. Aus dem Schrank kriechen Grübelgeister, Zweifel und Schatten und wollen zu deinem Bett.
    Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.</p>
    <p class="note">Jede Nacht ist ein neues, zufälliges Zimmer. Später gibt es öfter mehrere Wege zum Bett: Dann reicht dein Mut nicht für alles, und du musst wählen.</p>
    <ul class="help">
      <li><b>Bauen:</b> Licht unten wählen (oder 1–4), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.</li>
      <li><b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel wählen.</li>
      <li><b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.</li>
      <li><b>Leertaste</b> startet die nächste Welle, <b>F</b> ändert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.</li>
    </ul>
    <div class="acts">
      ${cont ? `<button class="primary" id="contBtn">Weiter bei Nacht ${save.night}${save.run && save.run.wave ? `, Welle ${save.run.wave + 1}` : ''}</button>` : ''}
      <button class="${cont ? '' : 'primary'}" id="newBtn">Nacht 1 beginnen</button>
    </div>
    ${save.best ? `<p class="note">Längste überstandene Nacht: ${save.best}</p>` : ''}`);
  $('newBtn').onclick = () => { sfx('start'); startNight(1, 0); };
  if (cont) $('contBtn').onclick = () => { sfx('start'); startNight(save.night, save.bonus, save.seed, save.run); };
}
// Spielstand der laufenden Nacht: wird in jeder Bauphase gemerkt. Lädt man mitten in einer Welle neu,
// geht es am Anfang dieser Welle weiter.
let snapKey = '';
function snapshot() {
  if (!game || game.state !== 'build') return;
  const key = [game.wave, Math.floor(game.mut), game.ruhe, game.towers.map((t) => t.id + ':' + t.level + t.target).join(',')].join('|');
  if (key === snapKey) return;
  snapKey = key;
  save.run = {
    night: game.night, seed: game.seed, wave: game.wave, mut: game.mut, ruhe: game.ruhe, stats: game.stats,
    towers: game.towers.map(({ type, x, y, level, spent, target, userSet }) => ({ type, x, y, level, spent, target, userSet })),
  };
  store();
}
function restoreRun(run) {
  game.wave = run.wave; game.mut = run.mut; game.ruhe = run.ruhe;
  Object.assign(game.stats, run.stats);
  for (const t of run.towers) {
    if (!game.canBuild(t.x, t.y) || !TOWERS[t.type]) continue;
    game.towers.push({ id: game.nextId++, cd: 0, aim: null, ...t });
    game.occupied.add(t.x + ',' + t.y);
  }
  game.preview = game.wave < game.waves ? makeWave(game.night, game.wave + 1, game.r) : null;
}
const seedName = (seed) => (seed >>> 0).toString(36).toUpperCase();

function checkEnd() {
  if (game.state === 'won' && !game.ended) {
    game.ended = true;
    const bonus = carryOver(game);
    save.best = Math.max(save.best, game.night);
    save.night = game.night + 1; save.bonus = bonus; save.seed = null; save.run = null; store();
    sfx('win');
    overlay(`
      <h2>Die Nacht ist vorbei.</h2>
      <p>Draußen wird es hell. ${game.stats.killed} Geister hast du aufgelöst${game.stats.leaked ? `, ${game.stats.leaked} sind bis zum Bett gekommen` : ', keiner kam bis zum Bett'}.</p>
      <p>Du nimmst <b>${bonus} Mut</b> in die nächste Nacht mit. Sie wird dunkler.</p>
      <div class="acts"><button class="primary" id="nextBtn">Nacht ${game.night + 1}</button><button id="menuBtn">Menü</button></div>`);
    $('nextBtn').onclick = () => startNight(game.night + 1, bonus);
    $('menuBtn').onclick = titleScreen;
  } else if (game.state === 'lost' && !game.ended) {
    game.ended = true;
    sfx('lose');
    save.run = null; store();
    overlay(`
      <h2 class="bad">Panikattacke.</h2>
      <p>Zu viele Gedanken auf einmal. Du hast Nacht ${game.night} bis Welle ${game.wave} durchgehalten und ${game.stats.killed} Geister aufgelöst.</p>
      <p class="note">Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.</p>
      <div class="acts"><button class="primary" id="retryBtn">Nacht ${game.night} nochmal</button><button id="restartBtn">Von vorn</button></div>`);
    $('retryBtn').onclick = () => startNight(game.night, save.bonus, game.seed);
    $('restartBtn').onclick = () => startNight(1, 0);
  }
}

// ---------------------------------------------------------------- Schleife
const dummy = new Object3D();
let last = performance.now(), autoT = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  clock += dt;
  if (game) {
    if (!paused && game.state === 'wave') {
      const steps = speed * 2;
      for (let i = 0; i < steps; i++) { game.step(dt / 2); handleEvents(); }
    } else handleEvents();
    if (game.state === 'build' && save.auto && !paused) { autoT += dt; if (autoT > 4) { autoT = 0; startWave(); } } else autoT = 0;
    animate(dt);
    renderHud();
    checkEnd();
    snapshot();
  }
  updateBubbles(dt);
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function animate(dt) {
  const fdt = paused ? 0 : dt * (game.state === 'wave' ? speed : 1);
  // Geister
  for (const g of game.ghosts) {
    const v = ghostViews.get(g.id);
    if (!v) continue;
    const target = toWorld(g.x, g.y);
    const dx = target.x - v.root.position.x, dz = target.z - v.root.position.z;
    if (dx * dx + dz * dz > 1e-6) v.g.rotation.y = MathUtils.lerp(v.g.rotation.y, Math.atan2(-dz, dx), 0.2);
    v.root.position.copy(target);
    v.phase += fdt * 3;
    v.g.position.y = 0.12 + Math.sin(v.phase) * 0.07;
    const sc = GHOSTS[g.type].size * 2;
    if (v.g.scale.x < sc) v.g.scale.setScalar(Math.min(sc, v.g.scale.x + dt * 3));
    v.body.material.emissiveIntensity = g.slow > 0 ? 0.9 : (GHOSTS[g.type].boss || g.type === 'schatten' ? 0.15 : 0.35);
    v.body.material.color.setHex(g.slow > 0 ? 0x9ff0e0 : GHOSTS[g.type].color);
    if (g.hp < g.max) {
      v.bar.visible = true;
      v.bar.position.y = sc * 1.15 + 0.25;
      v.bar.quaternion.copy(camera.quaternion);
      const k = Math.max(0, g.hp / g.max);
      v.fg.scale.x = 0.68 * k; v.fg.position.x = -0.34 * (1 - k);
    }
  }
  // gestorbene Geister ausblenden
  for (const [id, v] of ghostViews) {
    if (v.dying > 0) {
      v.dying -= dt;
      v.g.position.y += dt * 2;
      v.body.material.opacity = Math.max(0, v.dying * 1.6);
      v.bar.visible = false;
      if (v.dying <= 0) { world.remove(v.root); ghostViews.delete(id); }
    }
  }
  // Türme
  for (const t of game.towers) {
    const v = towerViews.get(t.id) || makeTower(t);
    if (v.pop > 1) { v.pop = Math.max(1, v.pop - dt * 2); v.g.scale.setScalar(v.pop); }
    const canUp = t.level < MAX_LEVEL && game.mut >= upgradeCost(t.type, t.level);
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
    else if (t.type === 'atem') {
      v.pulse = Math.max(0, v.pulse - dt * 1.5);
      const b = 1 + Math.sin(clock * 1.4) * 0.08 + v.pulse * 0.25;
      v.head.userData.orb.scale.setScalar(b);
      v.head.position.y = Math.sin(clock * 1.4) * 0.04;
    } else if (t.type === 'nachtlicht') v.glow.material.opacity = 0.3 + Math.sin(clock * 2 + t.id) * 0.05;
  }
  // Effekte
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.life -= dt;
    if (f.life <= 0) { world.remove(f.o); if (f.o.geometry !== boltGeo) f.o.geometry.dispose(); f.o.material.dispose(); fx.splice(i, 1); continue; }
    f.update(f, f.life / f.max, dt);
  }
  // Irrlichter auf den Wegen (nur in der Bauphase deutlich)
  const items = wisps.userData.items;
  const showW = game.state === 'build' ? 1 : 0.25;
  wisps.material.opacity = MathUtils.lerp(wisps.material.opacity, 0.8 * showW, 0.05);
  items.forEach((w, i) => {
    w.d = (w.d + dt * 1.6) % (w.ro.len - 1);
    const tl = w.ro.tiles, j = Math.floor(w.d), f = w.d - j, a = tl[j], b = tl[j + 1];
    dummy.position.copy(toWorld(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0.05 + Math.sin(clock * 4 + i) * 0.04));
    dummy.updateMatrix();
    wisps.setMatrixAt(i, dummy.matrix);
  });
  wisps.instanceMatrix.needsUpdate = true;
  // Bett
  if (bedView.shake > 0) {
    bedView.shake -= dt;
    bedView.g.rotation.z = Math.sin(clock * 60) * 0.04 * bedView.shake;
    bedView.glow.material.color.setHex(0xff5566);
  } else { bedView.g.rotation.z = 0; bedView.glow.material.color.setHex(0xffd28a); }
  bedView.glow.material.opacity = 0.35 + (game.ruhe / 20) * 0.35;
  // Bau-Vorschau
  let showRange = null;
  if (hoverTile && buildType) {
    const ok = game.canBuild(hoverTile.x, hoverTile.y) && game.mut >= TOWERS[buildType].cost;
    hover.visible = true;
    hover.position.copy(toWorld(hoverTile.x, hoverTile.y, 0.02));
    hover.material.color.setHex(ok ? 0x7cf0a0 : 0xff6677);
    if (game.canBuild(hoverTile.x, hoverTile.y)) showRange = { x: hoverTile.x, y: hoverTile.y, r: towerStats(buildType, 1).range };
  } else hover.visible = false;
  if (selected) showRange = { x: selected.x, y: selected.y, r: towerStats(selected.type, selected.level).range };
  rangeRing.visible = !!showRange;
  if (showRange) { rangeRing.position.copy(toWorld(showRange.x, showRange.y, 0.03)); rangeRing.scale.setScalar(showRange.r); }
  renderer.domElement.style.cursor = buildType ? 'crosshair' : hoverTile && game.towerAt(hoverTile.x, hoverTile.y) ? 'pointer' : 'grab';
}

// Für Tests: Zugriff von außen
window.NL = { get game() { return game; }, startNight, startWave, setBuild, select, renderer, scene, camera, controls, frame: () => frame(performance.now()) };

titleScreen();
requestAnimationFrame(frame);
