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
  Game, FINAL_NIGHT, TOWERS, TOWER_ORDER, DTYPES, GHOSTS, WHISPERS, makeWave, waveBonus, MAX_LEVEL, GROUND, PATH, CLUTTER, towerStats, upgradeCost, sellValue, carryOver, rng,
} from './core.js';
import { sfx, setMuted, isMuted } from './sound.js';
import { enabled as lbEnabled, topScores, submitScore, CONFIG as LB } from './leaderboard.js';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'nachtlicht-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (e) { /* ohne Speicher spielen */ }
const save = Object.assign({ best: 0, night: 1, bonus: 0, auto: false, info: true, seenTypes: [], finished: false, total: { killed: 0, leaked: 0 } }, saved);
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

const isTouch = matchMedia('(pointer: coarse)').matches;
const isSmall = () => innerWidth <= 760 || innerHeight <= 500;
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (typeof game !== 'undefined' && game) fitCamera();
}
// Kamera so stellen, dass das ganze Zimmer zu sehen ist. Im Hochformat von der Seite, damit die lange Seite
// der Karte von oben nach unten läuft und das Handy ausgenutzt wird.
function fitCamera() {
  const L = game.level, aspect = camera.aspect;
  const portrait = aspect < 0.85;
  const across = (portrait ? L.H : L.W) + 2, deep = (portrait ? L.W : L.H) + 2;
  const v = MathUtils.degToRad(camera.fov / 2), hz = Math.atan(Math.tan(v) * aspect);
  let dist = Math.max((across / 2) / Math.tan(hz), (deep / 2) * 0.9 / Math.tan(v)) + deep * (portrait ? 0.1 : 0.25);
  if (isSmall()) dist *= portrait ? 1.0 : innerHeight <= 500 ? 1.25 : 1.12; // Platz für die Leisten oben und unten
  const dir = portrait ? new Vector3(0.62, 0.78, 0) : new Vector3(0, 0.8, 0.6);
  controls.target.set(portrait ? 0.4 : 0, 0, portrait ? 0 : 0.5);
  camera.position.copy(controls.target).addScaledVector(dir.normalize(), dist);
  controls.maxDistance = Math.max(40, dist * 1.6);
  scene.fog.near = dist * 0.7; scene.fog.far = dist * 1.9;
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
    (v === GROUND || v === CLUTTER ? ground : path).push([x, y, v]);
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

  // Kram auf unbebaubaren Feldern
  for (const c of L.clutter) {
    const m = makeClutter(c);
    m.position.copy(toWorld(c.x, c.y, 0));
    m.rotation.y = c.rot;
    m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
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
  fitCamera();
  moon.position.set(-L.W * 0.4, 14, -L.H * 0.6);
  const sc = moon.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 50;
  sc.updateProjectionMatrix();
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
  const glow = type === 'schatten' || def.boss ? 0.15 : 0.35;
  const opacity = { schatten: 0.95, verdraengt: 0.55, wolke: 0.88, abwehr: 0.95, albtraum: 0.95 }[type] ?? 0.82;
  const mat = std(def.color, { emissive: def.color, emissiveIntensity: glow, transparent: true, opacity, roughness: 0.5 });
  const part = (geo, x = 0, y = 0, z = 0, parent = g) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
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
  world.add(root);
  const v = { root, g, body, bar, bg, fg, sbg, sfg, shield, mark, extra, anim: look.anim, baseOpacity: look.opacity, hover: look.hover ?? 0.12, phase: Math.random() * 6, dying: 0, last: toWorld(gh.x, gh.y) };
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
  } else if (t.type === 'tagebuch') {
    head.position.y = 0.55;
    const cover = new Mesh(new BoxGeometry(0.46, 0.08, 0.36), std(0x5a3f7a)); head.add(cover);
    const pages = new Mesh(new BoxGeometry(0.42, 0.09, 0.32), std(0xf2ecdf)); pages.position.y = 0.02; head.add(pages);
    const lock = new Mesh(new BoxGeometry(0.06, 0.06, 0.06), lightMat); lock.position.set(0.24, 0.02, 0); head.add(lock);
    const eye = new Mesh(new TorusGeometry(0.14, 0.02, 8, 24), lightMat); eye.position.y = 0.3; head.add(eye);
    head.rotation.z = 0.2;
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
  v.glow.scale.setScalar(towerStats(t.type, t.level, t.path).range * 1.1);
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
      if (e.g.type === 'grossalb') { banner('Der große Albtraum ist da. Halt durch bis zum Morgen.', 4000); sfx('boss'); }
      else if (GHOSTS[e.g.type].boss) { banner('Ein Albtraum kommt.', 2600); sfx('boss'); }
      else if (e.isNew && !save.seenTypes.includes(e.g.type)) {
        save.seenTypes.push(e.g.type); store();
        banner(`Neu: ${GHOSTS[e.g.type].name}. ${GHOSTS[e.g.type].info}`, 4200);
      }
    } else if (e.t === 'shot') {
      const a = towerTop(e.tower), b = ghostPos(e.to);
      const m = new Mesh(boltGeo, new MeshBasicMaterial({ color: TOWERS.nachtlicht.color }));
      addFx(m, 0.14, (f, k) => { m.position.copy(a).lerp(b, 1 - k); });
      sfx('shot');
    } else if (e.t === 'beam') {
      beamBetween(towerTop(e.tower), ghostPos(e.to), e.wide ? 0xbff6ff : 0xfff6d0, e.wide ? 0.12 : 0.07, 0.22);
      sfx('beam');
    } else if (e.t === 'chain') {
      zigzag(e.first ? toWorld(e.tower.x, e.tower.y, 0.9) : ghostPos(e.from), ghostPos(e.to), 0xff9ad5);
      sfx('chain');
    } else if (e.t === 'pulse') {
      const ring = new Mesh(new RingGeometry(0.9, 1, 48), new MeshBasicMaterial({ color: 0x7fd8c8, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.tower.x, e.tower.y, 0.05));
      addFx(ring, 0.9, (f, k) => { ring.scale.setScalar(0.3 + (1 - k) * e.range); ring.material.opacity = k * 0.7; });
      const v = towerViews.get(e.tower.id); if (v) v.pulse = 1;
    } else if (e.t === 'splash') {
      const ring = new Mesh(new RingGeometry(0.85, 1, 40), new MeshBasicMaterial({ color: 0xff8a4c, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.tower.x, e.tower.y, 0.08));
      addFx(ring, 0.4, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * e.range); ring.material.opacity = k * 0.8; });
      const v = towerViews.get(e.tower.id); if (v) v.pop = 1.12;
      sfx('chain');
    } else if (e.t === 'heal') {
      const ring = new Mesh(new RingGeometry(0.9, 1, 32), new MeshBasicMaterial({ color: 0x7fe0b0, transparent: true, side: DoubleSide, depthWrite: false, blending: AdditiveBlending }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(toWorld(e.g.x, e.g.y, 0.06));
      addFx(ring, 0.7, (f, k) => { ring.scale.setScalar(0.2 + (1 - k) * 1.5); ring.material.opacity = k * 0.6; });
    } else if (e.t === 'shieldBreak') {
      puff(ghostPos(e.g), 0x9fd8ff, 10);
    } else if (e.t === 'pause') {
      puff(ghostPos(e.g), 0xffffff, 5);
    } else if (e.t === 'summon') {
      banner('Der Albtraum ruft Verstärkung.', 2000); sfx('boss');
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
  el.textContent = g.type === 'grossalb' ? 'Du warst nie gut genug. Du wirst es nie sein.' : GHOSTS[g.type].boss ? 'Was, wenn es nie aufhört?' : WHISPERS[Math.floor(Math.random() * WHISPERS.length)];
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
let pending = null;
renderer.domElement.addEventListener('pointermove', (e) => { if (game && e.pointerType !== 'touch') hoverTile = tileFromEvent(e); });
renderer.domElement.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') hoverTile = null; });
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
  if (buildType && e.pointerType === 'touch' && !(pending && pending.x === t.x && pending.y === t.y)) {
    // Auf dem Handy: erst antippen zeigt Platz und Reichweite, zweites Antippen baut
    pending = t; hoverTile = t; showTip(game.canBuild(t.x, t.y) ? 'Nochmal tippen zum Bauen.' : 'Hier kann man nicht bauen.');
    return;
  }
  if (buildType) {
    pending = null;
    if (game.canBuild(t.x, t.y)) {
      const nt = game.build(buildType, t.x, t.y);
      if (nt) { makeTower(nt); sfx('build'); if (!e.shiftKey && game.mut < TOWERS[buildType].cost) setBuild(null); else if (isTouch) showTip(`${TOWERS[buildType].name}: Tippe auf das nächste Feld.`); }
      else { sfx('no'); banner('Nicht genug Mut.', 1200); }
    } else sfx('no');
    return;
  }
  select(null);
});
renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

function setBuild(type) {
  buildType = type && buildType !== type ? type : type ? null : null;
  pending = null;
  if (isTouch) hoverTile = null;
  if (type) select(null);
  showTip(buildType ? `${TOWERS[buildType].name}: ${save.info ? TOWERS[buildType].desc + ' ' : ''}${isTouch ? 'Tippe auf ein freies Feld.' : ''}` : '');
  document.querySelectorAll('.tbtn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === buildType)));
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
}

addEventListener('keydown', (e) => {
  if (!game || e.target.closest('input,textarea')) return;
  const keys = TOWER_ORDER;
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
  TOWER_ORDER.map((k) => [k, TOWERS[k]]).forEach(([k, d], i) => {
    const b = document.createElement('button');
    b.className = 'tbtn'; b.dataset.type = k; b.setAttribute('aria-pressed', 'false');
    b.style.setProperty('--c', '#' + d.color.toString(16).padStart(6, '0'));
    b.innerHTML = `<span class="dot"></span><b>${d.name}</b><span class="cost">${d.cost} Mut${d.dtype ? ` · <i style="color:${DTYPES[d.dtype].color}">${DTYPES[d.dtype].name}</i>` : ''}</span><kbd>${i + 1}</kbd><small class="tdesc">${d.desc}</small>`;
    b.title = d.desc;
    b.onclick = () => setBuild(k);
    bar.appendChild(b);
  });
}
const targetNames = { first: 'Vorderster', last: 'Hinterster', strong: 'Stärkster' };
const ROMAN = ['I', 'II', 'III', 'IV'];
// Text zu den Resistenzen eines Geists, z. B. "Licht ½, Wärme ×1,5"
function resText(type) {
  const r = GHOSTS[type].res;
  return Object.entries(r).map(([k, v]) => `${DTYPES[k].name} ${v < 1 ? '−' : '+'}${Math.round(Math.abs(1 - v) * 100)} %`).join(', ');
}
function renderPanel() {
  const p = $('panel');
  if (!selected || !game.towers.includes(selected)) { p.hidden = true; selected = null; return; }
  const t = selected, d = TOWERS[t.type], s = towerStats(t.type, t.level, t.path);
  const choose = game.needsPath(t);
  const uc = t.level < MAX_LEVEL ? upgradeCost(t.type, t.level) : 0;
  const next = t.level < MAX_LEVEL && !choose ? towerStats(t.type, t.level + 1, t.path) : null;
  const line = (label, a, b, f = (x) => x.toFixed(1)) => `<div><span>${label}</span> ${f(a)}${b !== undefined && f(b) !== f(a) ? ` <i>→ ${f(b)}</i>` : ''}</div>`;
  const pct = (x) => Math.round(x * 100) + ' %';
  const mode = t.type === 'lampe' && !t.userSet ? 'strong' : t.target;
  const aims = d.kind === 'bolt' || d.kind === 'beam' || d.kind === 'chain';
  const pathInfo = t.path ? `<p class="pathnow"><b>Pfad ${t.path.toUpperCase()}: ${d.paths[t.path].name}.</b> ${d.paths[t.path].desc}</p>` : '';
  const pathBtns = choose ? `
    <p class="note">Ab Stufe III wählst du einen Pfad. Das gilt bis zum Verkaufen.</p>
    <div class="paths">${['a', 'b'].map((k) => `
      <button class="pathbtn" data-p="${k}" ${game.mut < uc ? 'disabled' : ''}>
        <b>${k.toUpperCase()}: ${d.paths[k].name}</b><small>${d.paths[k].desc}</small><em>${uc} Mut</em>
      </button>`).join('')}</div>` : '';
  p.hidden = false;
  p.innerHTML = `
    <button class="small close" id="panelClose" aria-label="Schließen">✕</button>
    <h3>${d.name} <small>Stufe ${ROMAN[t.level - 1]}</small></h3>
    <p class="desc">${d.desc}</p>
    ${pathInfo}
    <div class="facts">
      ${d.dtype ? `<div><span>Schadensart</span> <i style="color:${DTYPES[d.dtype].color}">${DTYPES[d.dtype].name}</i></div>` : ''}
      ${s.dmg ? line('Schaden', s.dmg, next?.dmg) : ''}
      ${s.rate && s.dmg ? line('pro Sekunde', s.rate, next?.rate, (x) => x.toFixed(2)) : ''}
      ${line('Reichweite', s.range, next?.range)}
      ${s.slow ? line('Bremst', s.slow, next?.slow, pct) : ''}
      ${s.chain ? line('Sprünge', s.chain, next?.chain, (x) => String(x)) : ''}
      ${s.targets > 1 ? line('Ziele', s.targets, next?.targets, (x) => String(x)) : ''}
      ${s.burn ? line('Brennen/s', s.burn, next?.burn) : ''}
      ${s.mark ? line('Mehr Schaden', s.mark, next?.mark, pct) : ''}
      ${s.pause ? line('Anhalten', s.pause, next?.pause, (x) => x.toFixed(1) + ' s') : ''}
    </div>
    ${aims ? `<div class="target"><span>Ziel:</span>${Object.entries(targetNames).map(([k, n]) => `<button class="small" data-t="${k}" aria-pressed="${mode === k}">${n}</button>`).join('')}</div>` : ''}
    ${pathBtns}
    <div class="acts">
      ${choose ? '' : `<button id="upBtn" ${t.level >= MAX_LEVEL || game.mut < uc ? 'disabled' : ''}>${t.level < MAX_LEVEL ? `Verbessern <b>${uc} Mut</b>` : 'Höchste Stufe'}</button>`}
      <button id="sellBtn">Verkaufen <b>+${sellValue(t.spent)}</b></button>
    </div>`;
  p.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { t.target = b.dataset.t; t.userSet = true; renderPanel(); }));
  p.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => doUpgrade(b.dataset.p)));
  if ($('upBtn')) $('upBtn').onclick = () => doUpgrade();
  $('sellBtn').onclick = doSell;
  $('panelClose').onclick = () => select(null);
  p.dataset.mut = game.mut;
}
function doUpgrade(path) {
  if (selected && game.upgrade(selected, path)) { refreshTower(selected); sfx('build'); renderPanel(); }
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
  return Object.entries(c).map(([k, n]) => {
    const r = resText(k), tip = GHOSTS[k].info + (r ? ` Schaden: ${r}.` : '');
    return `<span class="gh" style="--c:#${GHOSTS[k].color.toString(16).padStart(6, '0')}" title="${tip}">${n}× ${GHOSTS[k].name}${GHOSTS[k].invisible ? ' <i>(unsichtbar)</i>' : ''}</span>`;
  }).join(' ');
}
let hudCache = '';
function renderHud() {
  const g = game;
  const key = [g.night, g.wave, g.ruhe, Math.floor(g.mut), g.state, speed, paused].join('|');
  if (key === hudCache) return;
  hudCache = key;
  $('hNight').textContent = g.night > FINAL_NIGHT ? `${g.night} ∞` : `${g.night}/${FINAL_NIGHT}`;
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
// Antippen eines Geists in der Vorschau zeigt Effekt und Resistenzen (Handy hat kein Hover)
$('next').addEventListener('click', (e) => { const g = e.target.closest('.gh'); if (g) showTip(g.title); });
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
  if (night === FINAL_NIGHT) banner(`Die letzte Nacht. ${wegeText} Am Ende wartet der große Albtraum.`, 5200);
  else banner(`Nacht ${night}${night > FINAL_NIGHT ? ' (endlos)' : ''} · ${wegeText}`, 4200);
}
function titleScreen() {
  const cont = save.night > 1 || !!save.run;
  overlay(`
    <h1>Nachtlicht</h1>
    <p>Es ist spät, und du kannst nicht schlafen. Aus dem Schrank kriechen Grübelgeister, Zweifel und Schatten und wollen zu deinem Bett.
    Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.</p>
    <p class="note">Fünfzehn Nächte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zufälliges Zimmer. Später gibt es öfter mehrere Wege zum Bett: Dann reicht dein Mut nicht für alles, und du musst wählen.</p>
    <ul class="help">
      ${isTouch ? '' : `<li><b>Bauen:</b> Turm unten wählen (oder 1–6), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.</li>`}
      <li><b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel wählen. Ab Stufe III wählst du einen von zwei Pfaden.</li>
      <li><b>Schadensarten:</b> Licht, Funken, Wärme. Manche Geister halten eine Art besser aus. ${isTouch ? 'Tippe auf die Geister in der Vorschau oben.' : 'Fahr über die Geister in der Vorschau oben links.'}</li>
      ${isTouch ? '<li><b>Handy:</b> Turm unten wählen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.</li>' : '<li><b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.</li>'}
      ${isTouch ? '' : '<li><b>Leertaste</b> startet die nächste Welle, <b>F</b> ändert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.</li>'}
    </ul>
    <div class="acts">
      ${cont ? `<button class="primary" id="contBtn">Weiter bei Nacht ${save.night}${save.run && save.run.wave ? `, Welle ${save.run.wave + 1}` : ''}</button>` : ''}
      <button class="${cont ? '' : 'primary'}" id="newBtn">Nacht 1 beginnen</button>
      ${lbEnabled() ? '<button id="boardBtn">Bestenliste</button>' : ''}
    </div>
    ${save.best ? `<p class="note">Längste überstandene Nacht: ${save.best}${save.finished ? ' · Du hast den Morgen schon einmal erreicht.' : ''}</p>` : ''}`);
  $('newBtn').onclick = () => { sfx('start'); newRun(); };
  if ($('boardBtn')) $('boardBtn').onclick = () => { overlay('<h2>Bestenliste</h2><p class="note">Sortiert nach überstandenen Nächten, dann Welle, dann wenig verlorener Ruhe. ☀ = den Morgen erreicht.</p>'); showBoard(true); };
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
    towers: game.towers.map(({ type, x, y, level, path, spent, target, userSet }) => ({ type, x, y, level, path, spent, target, userSet })),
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

// ---------------------------------------------------------------- Bestenliste
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function lbFormHtml() {
  if (!lbEnabled()) return '';
  return `<div class="lbform"><label for="lbName">In die Bestenliste eintragen:</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="Dein Name" value="${esc(save.name || '')}">
    <button id="lbSend">Eintragen</button></div><span id="lbStatus" class="note" role="status"></span></div>`;
}
function wireLbForm(entry) {
  if (!lbEnabled() || !$('lbSend')) return;
  $('lbSend').onclick = async () => {
    const name = $('lbName').value.trim();
    if (!name) { $('lbStatus').textContent = 'Gib einen Namen ein.'; return; }
    save.name = name; store();
    $('lbSend').disabled = true; $('lbStatus').textContent = 'Wird eingetragen …';
    try { await submitScore({ name, ...entry }); $('lbStatus').textContent = 'Eingetragen.'; showBoard(); }
    catch (e) { $('lbStatus').textContent = e.message; $('lbSend').disabled = false; }
  };
}
async function showBoard(back) {
  const host = $('lbBoard') || (() => { const d = document.createElement('div'); d.id = 'lbBoard'; $('ovBox').appendChild(d); return d; })();
  host.innerHTML = '<p class="note">Bestenliste wird geladen …</p>';
  try {
    const rows = await topScores(20);
    host.innerHTML = rows.length ? `<table class="lb"><thead><tr><th>#</th><th>Name</th><th>Nächte</th><th>Welle</th><th>Ruhe verloren</th></tr></thead><tbody>${
      rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}${r.finished ? ' <span title="Den Morgen erreicht">☀</span>' : ''}</td><td>${r.nights | 0}</td><td>${r.wave | 0}</td><td>${r.leaked | 0}</td></tr>`).join('')
    }</tbody></table>` : '<p class="note">Noch niemand eingetragen.</p>';
  } catch (e) { host.innerHTML = `<p class="note">${esc(e.message)}</p>`; }
  if (back) { const b = document.createElement('div'); b.className = 'acts'; b.innerHTML = '<button id="lbBack">Zurück</button>'; host.appendChild(b); $('lbBack').onclick = titleScreen; }
}
const runEntry = (nights, wave) => ({ nights, wave, killed: save.total.killed + (game?.stats.killed || 0), leaked: save.total.leaked + (game?.stats.leaked || 0) });

function newRun() {
  save.total = { killed: 0, leaked: 0 }; save.run = null; save.seed = null; store();
  startNight(1, 0);
}
function checkEnd() {
  if (game.state === 'won' && !game.ended) {
    game.ended = true;
    const bonus = carryOver(game);
    save.best = Math.max(save.best, game.night);
    save.night = game.night + 1; save.bonus = bonus; save.seed = null; save.run = null;
    save.total.killed += game.stats.killed; save.total.leaked += game.stats.leaked;
    store();
    sfx('win');
    if (game.night === FINAL_NIGHT) {
      save.finished = true; store();
      overlay(`
      <h1>Morgen.</h1>
      <p>Die Sonne kommt durchs Fenster. Die Geister sind nicht für immer weg, das sind sie nie. Aber du weißt jetzt, wie man das Licht anlässt.</p>
      <p>Fünfzehn Nächte. ${save.total.killed} Geister aufgelöst, ${save.total.leaked} kamen bis zum Bett, und du bist trotzdem aufgestanden.</p>
      <p class="note">Du kannst hier aufhören. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.</p>
      ${lbFormHtml()}
      <div class="acts"><button class="primary" id="nextBtn">Endlos weiterspielen</button><button id="restartBtn">Von vorn</button><button id="menuBtn">Menü</button></div>`);
      wireLbForm({ nights: FINAL_NIGHT, wave: 0, killed: save.total.killed, leaked: save.total.leaked });
      $('nextBtn').onclick = () => startNight(game.night + 1, bonus);
      $('restartBtn').onclick = newRun;
      $('menuBtn').onclick = titleScreen;
      return;
    }
    overlay(`
      <h2>Die Nacht ist vorbei.</h2>
      <p>Draußen wird es hell. ${game.stats.killed} Geister hast du aufgelöst${game.stats.leaked ? `, ${game.stats.leaked} sind bis zum Bett gekommen` : ', keiner kam bis zum Bett'}.</p>
      <p>Du nimmst <b>${bonus} Mut</b> in die nächste Nacht mit. Sie wird dunkler.</p>
      ${game.night + 1 === FINAL_NIGHT ? '<p><b>Die nächste Nacht ist die letzte.</b></p>' : ''}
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
      ${lbFormHtml()}
      <div class="acts"><button class="primary" id="retryBtn">Nacht ${game.night} nochmal</button><button id="restartBtn">Von vorn</button></div>`);
    wireLbForm(runEntry(game.night - 1, game.wave));
    $('retryBtn').onclick = () => startNight(game.night, save.bonus, game.seed);
    $('restartBtn').onclick = newRun;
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
    v.g.position.set(0, v.hover + Math.sin(v.phase) * 0.07, 0);
    if (v.anim) v.anim(v, fdt, g);
    const sc = GHOSTS[g.type].size * 2;
    if (v.g.scale.x < sc) v.g.scale.setScalar(Math.min(sc, v.g.scale.x + dt * 3));
    const base = GHOSTS[g.type].color;
    const tint = g.stun > 0 ? 0xffffff : g.burn > 0 ? 0xffa060 : g.slow > 0 ? 0x9ff0e0 : base;
    v.body.material.emissiveIntensity = tint !== base ? 0.9 : v.body.userData.glow;
    v.body.material.color.setHex(tint);
    v.body.material.opacity = g.visible ? v.baseOpacity : 0.1 + 0.05 * Math.sin(clock * 5 + g.id);
    v.mark.visible = g.mark > 0 && g.visible;
    if (v.shield) { v.shield.visible = g.shield > 0; v.shield.scale.setScalar(0.7 + 0.3 * g.shield / g.shieldMax); v.shield.material.opacity = 0.15 + 0.1 * Math.sin(clock * 4); }
    if (v.extra) v.extra.rotation.z += fdt * 2;
    // Lebensbalken immer da: grau beim Laufen, kräftig, solange ein Turm auf den Geist zielt oder ihn trifft
    v.bar.visible = g.visible;
    if (g.visible) {
      const focus = game.towers.some((t) => t.aim === g) || (g.lastHit !== undefined && game.waveTime - g.lastHit < 0.6);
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
    else if (t.type === 'tagebuch') { v.head.rotation.y += dt * 0.6; v.head.position.y = 0.55 + Math.sin(clock * 1.6 + t.id) * 0.05; }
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
  if (selected) showRange = { x: selected.x, y: selected.y, r: towerStats(selected.type, selected.level, selected.path).range };
  rangeRing.visible = !!showRange;
  if (showRange) { rangeRing.position.copy(toWorld(showRange.x, showRange.y, 0.03)); rangeRing.scale.setScalar(showRange.r); }
  renderer.domElement.style.cursor = buildType ? 'crosshair' : hoverTile && game.towerAt(hoverTile.x, hoverTile.y) ? 'pointer' : 'grab';
}

// Für Tests: Zugriff von außen
window.NL = { get game() { return game; }, lb: LB, titleScreen: () => titleScreen(), startNight, startWave, setBuild, select, renderer, scene, camera, controls, frame: () => frame(performance.now()) };

// Beim Veröffentlichen ersetzt der Pages-Workflow __BUILD__ durch Commit und Zeit; lokal steht dort nichts.
if ($('build').textContent.includes('__BUILD')) $('build').textContent = '(lokal)';

titleScreen();
requestAnimationFrame(frame);
