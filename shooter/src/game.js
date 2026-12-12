// STRIKE ZONE: a small third-person arena shooter for the Jarvis phone app.
// Five characters (you + 4 bots). Each character's head shows one photo from window.FACE_PHOTOS.
// The zone shrinks; standing outside it hurts. First to KILL_GOAL kills, or the most kills at the time limit, wins.
import * as THREE from 'three';

// ----------------------------------------------------------------- tuning
const ARENA = 88;                       // playable half-size in metres
const PLAYER_SPEED = 6.4;
const BOT_SPEED = 5.0;
const GRAVITY = 22;
const JUMP_V = 8.2;
const MAG = 24;
const RELOAD_T = 1.5;
const FIRE_CD = 0.13;
const MATCH_TIME = 240;                 // seconds
const KILL_GOAL = 10;
const ZONE_RADII = [70, 46, 30, 18, 10, 5, 2.5];
const ZONE_HOLD = 20;                   // seconds the zone rests before it shrinks
const ZONE_SHRINK = 10;                 // seconds it takes to shrink
const ZONE_DPS = 4;                     // damage per second outside the zone
const RESPAWN_T = 3.5;
const INVULN_T = 2.0;
const CHEST_R = 0.55, HEAD_R = 0.3;
const NAMES = ['YOU', 'BLAZE', 'NOVA', 'VIPER', 'GHOST'];
const OUTFITS = [0x2dd4ff, 0xff5a4e, 0xffb020, 0xc77dff, 0x52e07a];
const TEST = { freezeBots: false };   // automated tests only

// ----------------------------------------------------------------- random numbers (seedable, for repeatable tests)
let rs = (typeof window.STRIKE_SEED === 'number' ? window.STRIKE_SEED : (Date.now() & 0x7fffffff)) >>> 0;
function rnd() {
  rs = (rs + 0x6d2b79f5) >>> 0;
  let t = rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

// ----------------------------------------------------------------- renderer, scene, camera
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x06121a);
scene.fog = new THREE.Fog(0x06121a, 70, 170);
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 400);

scene.add(new THREE.HemisphereLight(0xbfeaff, 0x1a2a33, 1.35));
const sun = new THREE.DirectionalLight(0xfff1dc, 1.7);
sun.position.set(30, 60, 20);
scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400),
  new THREE.MeshStandardMaterial({ color: 0x123039, roughness: 1 }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);
const grid = new THREE.GridHelper(180, 36, 0x0f6b7d, 0x0b3a46);
grid.position.y = 0.02;
scene.add(grid);

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ----------------------------------------------------------------- obstacles (cover)
const obstacles = []; // {minX,maxX,minZ,maxZ,top}
const obstacleObjs = []; // their meshes, so a new match can remove them
const obstacleMat = new THREE.MeshStandardMaterial({ color: 0x1a2630, roughness: 0.9, metalness: 0.2 });
const edgeMat = new THREE.LineBasicMaterial({ color: 0x21d7ff, transparent: true, opacity: 0.55 });

function addObstacle(cx, cz, w, d, top) {
  const b = { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, top };
  obstacles.push(b);
  const geo = new THREE.BoxGeometry(w, top, d);
  const mesh = new THREE.Mesh(geo, obstacleMat);
  mesh.position.set(cx, top / 2, cz);
  scene.add(mesh);
  const edgeGeo = new THREE.EdgesGeometry(geo);
  const edges = new THREE.LineSegments(edgeGeo, edgeMat);
  edges.position.copy(mesh.position);
  scene.add(edges);
  obstacleObjs.push({ mesh, edges });
}

function buildMap() {
  for (const o of obstacleObjs.splice(0)) {
    scene.remove(o.mesh, o.edges);
    o.mesh.geometry.dispose();
    o.edges.geometry.dispose();
  }
  while (obstacles.length) obstacles.pop();
  let tries = 0;
  while (obstacles.length < 58 && tries < 2000) {
    tries++;
    const wide = rnd() < 0.35;
    const w = wide ? 6 + rnd() * 6 : 2 + rnd() * 3;
    const d = wide ? 2 + rnd() * 1.5 : 2 + rnd() * 3;
    const cx = (rnd() * 2 - 1) * (ARENA - 4);
    const cz = (rnd() * 2 - 1) * (ARENA - 4);
    if (Math.hypot(cx, cz) < 9) continue;         // keep the centre open
    const top = 1.1 + rnd() * 1.4;
    if (obstacles.some(o => cx > o.minX - 3 && cx < o.maxX + 3 && cz > o.minZ - 3 && cz < o.maxZ + 3)) continue;
    addObstacle(cx, cz, w, d, top);
  }
}

// Push a circle (x,z, radius r) out of any cover box it overlaps. Mutates p.
function resolveXZ(p, r, y) {
  for (const b of obstacles) {
    if (y > b.top - 0.15) continue;               // above this box
    if (p.x < b.minX - r || p.x > b.maxX + r || p.z < b.minZ - r || p.z > b.maxZ + r) continue;
    const cx = clamp(p.x, b.minX, b.maxX), cz = clamp(p.z, b.minZ, b.maxZ);
    const dx = p.x - cx, dz = p.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    if (d2 > 1e-9) {
      const d = Math.sqrt(d2), push = r - d;
      p.x += (dx / d) * push;
      p.z += (dz / d) * push;
    } else {
      const left = p.x - b.minX, right = b.maxX - p.x, down = p.z - b.minZ, up = b.maxZ - p.z;
      const m = Math.min(left, right, down, up);
      if (m === left) p.x = b.minX - r;
      else if (m === right) p.x = b.maxX + r;
      else if (m === down) p.z = b.minZ - r;
      else p.z = b.maxZ + r;
    }
  }
  p.x = clamp(p.x, -ARENA, ARENA);
  p.z = clamp(p.z, -ARENA, ARENA);
}

function pointFree(x, z, r) {
  for (const b of obstacles) {
    if (x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return false;
  }
  return true;
}

// ----------------------------------------------------------------- ray tests
// Distance along the ray to an axis-aligned box (0 if the origin is inside). Infinity if missed.
function rayBoxT(o, d, b) {
  let tmin = -Infinity, tmax = Infinity;
  const axes = [[o.x, d.x, b.minX, b.maxX], [o.y, d.y, 0, b.top], [o.z, d.z, b.minZ, b.maxZ]];
  for (const [oa, da, lo, hi] of axes) {
    if (Math.abs(da) < 1e-9) {
      if (oa < lo || oa > hi) return Infinity;
    } else {
      let t1 = (lo - oa) / da, t2 = (hi - oa) / da;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return Infinity;
    }
  }
  if (tmax < 0) return Infinity;
  return tmin > 0 ? tmin : 0;
}

// Distance along a normalised ray to a sphere (Infinity if missed).
function raySphereT(o, d, cx, cy, cz, r) {
  const lx = cx - o.x, ly = cy - o.y, lz = cz - o.z;
  const tca = lx * d.x + ly * d.y + lz * d.z;
  const d2 = lx * lx + ly * ly + lz * lz - tca * tca;
  const r2 = r * r;
  if (d2 > r2) return Infinity;
  const thc = Math.sqrt(r2 - d2);
  let t = tca - thc;
  if (t < 0) t = tca + thc;
  return t < 0 ? Infinity : t;
}

// Nearest thing a shot hits: cover or a character (never the shooter).
function castShot(o, d, shooter, maxT = 260) {
  let wallT = maxT;
  for (const b of obstacles) {
    const t = rayBoxT(o, d, b);
    if (t < wallT) wallT = t;
  }
  let hit = null, bestT = wallT;
  for (const f of fighters) {
    if (f === shooter || !f.alive) continue;
    const tc = raySphereT(o, d, f.pos.x, f.pos.y + 1.2, f.pos.z, CHEST_R);
    const th = raySphereT(o, d, f.pos.x, f.pos.y + 1.8, f.pos.z, HEAD_R);
    const t = Math.min(tc, th);
    if (t < bestT) { bestT = t; hit = { f, head: th <= tc }; }
  }
  return { f: hit ? hit.f : null, head: hit ? hit.head : false, t: hit ? bestT : wallT };
}

// Does the segment from o along d (length len) reach without hitting cover?
function clearLine(o, d, len) {
  for (const b of obstacles) {
    const t = rayBoxT(o, d, b);
    if (t < len) return false;
  }
  return true;
}

// ----------------------------------------------------------------- face textures and labels
const texLoader = new THREE.TextureLoader();

function placeholderFace(i) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const tones = ['#e0b08a', '#c98f66', '#f0c39a', '#b57a55', '#d8a582'];
  g.fillStyle = tones[i % tones.length];
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#1b2330';
  g.fillRect(0, 0, 256, 70);                         // helmet band
  g.fillStyle = '#0a0f14';
  g.beginPath(); g.ellipse(94, 128, 14, 10, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(162, 128, 14, 10, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a2a1f'; g.lineWidth = 8;
  g.beginPath(); g.moveTo(70, 100); g.lineTo(112, 106); g.moveTo(144, 106); g.lineTo(186, 100); g.stroke();
  g.strokeStyle = '#5a2e22'; g.lineWidth = 9; g.beginPath(); g.moveTo(96, 190); g.quadraticCurveTo(128, 205, 160, 190); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = 'bold 40px monospace'; g.textAlign = 'center';
  g.fillText(String(i + 1), 128, 56);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function faceTexture(i) {
  const src = window.FACE_PHOTOS && window.FACE_PHOTOS[i];
  if (!src) return placeholderFace(i);
  const t = texLoader.load(src, undefined, undefined, () => { /* bad photo: keep the blank texture */ });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function labelSprite(text, color) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(5,8,11,0.7)';
  g.fillRect(0, 8, 256, 48);
  g.fillStyle = color;
  g.font = 'bold 30px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 128, 33);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  s.scale.set(1.5, 0.375, 1);
  return s;
}

// ----------------------------------------------------------------- characters
const GEO = {
  legs: new THREE.BoxGeometry(0.24, 0.85, 0.26),
  torso: new THREE.BoxGeometry(0.62, 0.7, 0.36),
  arm: new THREE.BoxGeometry(0.18, 0.62, 0.2),
  head: new THREE.BoxGeometry(0.46, 0.46, 0.46),
  gun: new THREE.BoxGeometry(0.12, 0.14, 0.6),
};
const gunMat = new THREE.MeshStandardMaterial({ color: 0x0b0f14, roughness: 0.5, metalness: 0.6 });
const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1b2330, roughness: 0.8 });
const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9a77e, roughness: 0.7 });

const fighters = [];
let P = null;          // the player (fighters[0])
const bots = [];

class Fighter {
  constructor(i) {
    this.i = i;
    this.isPlayer = i === 0;
    this.name = (window.FACE_NAMES && window.FACE_NAMES[i]) || NAMES[i];
    this.pos = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.vy = 0;
    this.onGround = true;
    this.group = new THREE.Group();
    this.outfit = new THREE.MeshStandardMaterial({ color: OUTFITS[i], roughness: 0.6, metalness: 0.1 });
    this.outfit.emissive = new THREE.Color(0x000000);
    const face = new THREE.MeshStandardMaterial({ map: faceTexture(i), roughness: 0.7 });
    const add = (geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      this.group.add(m);
      return m;
    };
    add(GEO.legs, pantsMat, -0.15, 0.425, 0);
    add(GEO.legs, pantsMat, 0.15, 0.425, 0);
    this.torso = add(GEO.torso, this.outfit, 0, 1.2, 0);
    add(GEO.arm, this.outfit, -0.42, 1.2, 0);
    add(GEO.arm, this.outfit, 0.42, 1.2, 0);
    add(GEO.gun, gunMat, 0.34, 1.22, 0.36);
    // face goes on the +z side (the way the character looks)
    this.head = new THREE.Mesh(GEO.head, [skinMat, skinMat, skinMat, skinMat, face, skinMat]);
    this.head.position.set(0, 1.8, 0);
    this.group.add(this.head);
    const label = labelSprite(this.name, this.isPlayer ? '#ffffff' : '#2dd4ff');
    label.position.set(0, 2.45, 0);
    this.group.add(label);
    scene.add(this.group);

    this.hp = 100;
    this.alive = true;
    this.kills = 0;
    this.deaths = 0;
    this.fireCd = 0;
    this.inv = 0;
    this.flash = 0;
    this.fallT = 0;
    this.respawnT = 0;
    this.outside = false;
    // bot brain
    this.target = null;
    this.retargetT = 0;
    this.wp = new THREE.Vector3();
    this.wpT = 0;
    this.strafeT = rnd() * 10;
    this.ammo = MAG;
    this.reloadT = 0;
  }

  place(p, yaw) {
    this.pos.copy(p);
    this.yaw = yaw;
    this.vy = 0;
    this.onGround = true;
  }

  sync() {
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    this.group.rotation.x = -this.fallT * (Math.PI / 2);
    this.torso.material.emissive.setRGB(this.flash > 0 ? 0.9 : 0, this.flash > 0 ? 0.15 : 0, 0);
    this.group.visible = true;
  }
}

function pickSpawn(center, radius) {
  for (let k = 0; k < 120; k++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * radius;
    const x = center.x + Math.cos(a) * r, z = center.z + Math.sin(a) * r;
    if (Math.abs(x) < ARENA - 2 && Math.abs(z) < ARENA - 2 && pointFree(x, z, 1.2)) return new THREE.Vector3(x, 0, z);
  }
  return new THREE.Vector3(0, 0, 0);
}

for (let i = 0; i < 5; i++) {
  const f = new Fighter(i);
  fighters.push(f);
  if (i === 0) P = f; else bots.push(f);
}

// ----------------------------------------------------------------- zone
const zone = { cx: 0, cz: 0, r: ZONE_RADII[0], t: 0, phase: 0 };
const zoneGroup = new THREE.Group();
const ringMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
const ring = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 128), ringMat);
ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.1;
const wall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 14, 64, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false }));
wall.position.y = 7;
zoneGroup.add(ring, wall);
scene.add(zoneGroup);

function zoneRadiusNow() {
  const span = ZONE_HOLD + ZONE_SHRINK;
  const k = Math.min(Math.floor(zone.t / span), ZONE_RADII.length - 2);
  const e = zone.t - k * span;
  if (e <= ZONE_HOLD) return ZONE_RADII[k];
  return ZONE_RADII[k] + (ZONE_RADII[k + 1] - ZONE_RADII[k]) * ((e - ZONE_HOLD) / ZONE_SHRINK);
}

function zoneUpdate(dt) {
  zone.t += dt;
  zone.r = zoneRadiusNow();
  zone.phase = Math.min(Math.floor(zone.t / (ZONE_HOLD + ZONE_SHRINK)), ZONE_RADII.length - 2);
  zoneGroup.position.set(zone.cx, 0, zone.cz);
  ring.scale.set(zone.r, zone.r, 1);
  wall.scale.set(zone.r, 1, zone.r);
}

// ----------------------------------------------------------------- shots, damage, kills
const tracers = [];
let shotsFired = 0, botHits = 0, playerHits = 0;
const feedEl = document.getElementById('feed');
const bannerEl = document.getElementById('banner');
let bannerT = 0;

function tracer(from, to, color) {
  const g = new THREE.BufferGeometry().setFromPoints([from, to]);
  const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 }));
  scene.add(line);
  tracers.push({ line, t: 0.08 });
}

function feed(text, color) {
  const el = document.createElement('div');
  el.className = 'fe';
  el.textContent = text;
  if (color) el.style.color = color;
  feedEl.prepend(el);
  while (feedEl.children.length > 4) feedEl.lastChild.remove();
  setTimeout(() => el.remove(), 4000);
}

function banner(text, seconds) {
  bannerEl.textContent = text;
  bannerEl.style.opacity = '1';
  bannerT = seconds;
}

function applyDamage(target, amount, attacker) {
  if (!target.alive || target.inv > 0) return;
  target.hp -= amount;
  target.flash = 0.12;
  if (target.hp <= 0) killFighter(target, attacker);
}

function killFighter(f, killer) {
  if (!f.alive) return;
  f.alive = false;
  f.hp = 0;
  f.fallT = 0;
  f.deaths++;
  f.respawnT = RESPAWN_T;
  if (killer && killer !== f) killer.kills++;
  const who = killer && killer !== f ? killer.name : 'THE ZONE';
  feed(`${who} eliminated ${f.name}`, f.isPlayer ? '#ff5a4e' : (killer && killer.isPlayer ? '#52e07a' : '#8fa6b3'));
  if (f.isPlayer) banner(`ELIMINATED BY ${who}`, RESPAWN_T);
}

function respawn(f) {
  const p = pickSpawn(new THREE.Vector3(zone.cx, 0, zone.cz), Math.max(zone.r * 0.8, 3));
  f.place(p, rnd() * Math.PI * 2);
  f.hp = 100;
  f.alive = true;
  f.inv = INVULN_T;
  f.fallT = 0;
  f.ammo = MAG;
  f.reloadT = 0;
  f.target = null;
}

// ----------------------------------------------------------------- player input
const keys = {};
const keyDown = code => !!keys[code];
let jumpReq = false, reloadReq = false, fireTouch = false;
let lookYaw = 0, lookPitch = 0;

window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.code === 'Space' && !e.repeat) jumpReq = true;
  if (e.code === 'KeyR' && !e.repeat) reloadReq = true;
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

const stick = document.getElementById('stick');
const knob = document.getElementById('knob');
const stickVec = { x: 0, y: 0 };
const STICK_R = 55;
let stickId = null, stickCx = 0, stickCy = 0;

function moveStick(e) {
  let dx = e.clientX - stickCx, dy = e.clientY - stickCy;
  const d = Math.hypot(dx, dy);
  if (d > STICK_R) { dx *= STICK_R / d; dy *= STICK_R / d; }
  stickVec.x = dx / STICK_R;
  stickVec.y = dy / STICK_R;
  knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
}
function endStick() {
  stickId = null;
  stickVec.x = 0;
  stickVec.y = 0;
  knob.style.transform = 'translate(-50%, -50%)';
}
stick.addEventListener('pointerdown', e => {
  stickId = e.pointerId;
  try { stick.setPointerCapture(e.pointerId); } catch (_) { /* not an active pointer */ }
  const r = stick.getBoundingClientRect();
  stickCx = r.left + r.width / 2;
  stickCy = r.top + r.height / 2;
  moveStick(e);
});
stick.addEventListener('pointermove', e => { if (e.pointerId === stickId) moveStick(e); });
stick.addEventListener('pointerup', e => { if (e.pointerId === stickId) endStick(); });
stick.addEventListener('pointercancel', e => { if (e.pointerId === stickId) endStick(); });

const lookEl = document.getElementById('look');
let lookId = null, lastLX = 0, lastLY = 0;
const lookDelta = { x: 0, y: 0 };
lookEl.addEventListener('pointerdown', e => {
  if (lookId !== null) return;
  lookId = e.pointerId;
  lastLX = e.clientX;
  lastLY = e.clientY;
  try { lookEl.setPointerCapture(e.pointerId); } catch (_) { /* not an active pointer */ }
});
lookEl.addEventListener('pointermove', e => {
  if (e.pointerId !== lookId) return;
  lookDelta.x += e.clientX - lastLX;
  lookDelta.y += e.clientY - lastLY;
  lastLX = e.clientX;
  lastLY = e.clientY;
});
const endLook = e => { if (e.pointerId === lookId) lookId = null; };
lookEl.addEventListener('pointerup', endLook);
lookEl.addEventListener('pointercancel', endLook);

function holdButton(id, onDown, onUp) {
  const el = document.getElementById(id);
  el.addEventListener('pointerdown', e => { e.preventDefault(); onDown(); });
  const up = () => onUp && onUp();
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('pointerleave', up);
}
holdButton('btn-fire', () => { fireTouch = true; }, () => { fireTouch = false; });
holdButton('btn-jump', () => { jumpReq = true; });
holdButton('btn-reload', () => { reloadReq = true; });

// ----------------------------------------------------------------- aiming and camera
const eye = new THREE.Vector3();
const aimDir = new THREE.Vector3();
const shotDir = new THREE.Vector3();   // from the eye through the crosshair point
const camPivot = new THREE.Vector3();

function computeAim() {
  const cp = Math.cos(P.pitch || 0), sp = Math.sin(P.pitch || 0);
  aimDir.set(Math.sin(P.yaw) * cp, sp, Math.cos(P.yaw) * cp);
  camPivot.set(P.pos.x, P.pos.y + 1.6, P.pos.z);
  // camera sits behind the player, over the right shoulder; shorten the arm if cover is in the way
  const rx = -Math.cos(P.yaw), rz = Math.sin(P.yaw);   // the character's right-hand side
  const SHOULDER = 0.6;
  let dist = 4.2;
  for (let d = 4.2; d >= 1.0; d -= 0.4) {
    const x = camPivot.x - aimDir.x * d + rx * SHOULDER, y = camPivot.y - aimDir.y * d, z = camPivot.z - aimDir.z * d + rz * SHOULDER;
    let blocked = false;
    for (const b of obstacles) {
      if (x > b.minX - 0.25 && x < b.maxX + 0.25 && z > b.minZ - 0.25 && z < b.maxZ + 0.25 && y < b.top + 0.25) { blocked = true; break; }
    }
    if (!blocked) { dist = d; break; }
    dist = 1.0;
  }
  eye.set(camPivot.x - aimDir.x * dist + rx * SHOULDER, camPivot.y - aimDir.y * dist, camPivot.z - aimDir.z * dist + rz * SHOULDER);
  // shots go from the eye to the point under the crosshair, 40 m out
  shotDir.set(camPivot.x + aimDir.x * 40 - eye.x, camPivot.y + aimDir.y * 40 - eye.y, camPivot.z + aimDir.z * 40 - eye.z).normalize();
}

function updateCamera() {
  computeAim();
  camera.position.copy(eye);
  camera.lookAt(camPivot.x + aimDir.x * 40, camPivot.y + aimDir.y * 40, camPivot.z + aimDir.z * 40);
}

// ----------------------------------------------------------------- physics for characters
function moveBy(f, dx, dz) {
  f.pos.x += dx;
  f.pos.z += dz;
  resolveXZ(f.pos, 0.45, f.pos.y);
}

function applyGravity(f, dt) {
  if (!f.onGround || f.vy !== 0) {
    f.vy -= GRAVITY * dt;
    f.pos.y += f.vy * dt;
    if (f.pos.y <= 0) { f.pos.y = 0; f.vy = 0; f.onGround = true; }
  }
}

// ----------------------------------------------------------------- bots
function eyeOf(f) { return new THREE.Vector3(f.pos.x, f.pos.y + 1.6, f.pos.z); }
function chestOf(f) { return new THREE.Vector3(f.pos.x, f.pos.y + 1.2, f.pos.z); }

function botShoot(b, target) {
  const from = eyeOf(b);
  const to = chestOf(target);
  const dir = to.sub(from);
  const len = dir.length();
  dir.divideScalar(len);
  // aim error grows with distance
  const sigma = 0.025 + len * 0.0012;
  const u = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
  const v = new THREE.Vector3().crossVectors(dir, u).normalize();
  dir.addScaledVector(u, (rnd() * 2 - 1) * sigma).addScaledVector(v, (rnd() * 2 - 1) * sigma).normalize();
  const hit = castShot(from, dir, b);
  const muzzle = new THREE.Vector3(b.pos.x, b.pos.y + 1.4, b.pos.z).addScaledVector(dir, 0.6);
  tracer(muzzle, from.clone().addScaledVector(dir, hit.t), 0xff8a80);
  if (hit.f) {
    if (hit.f.isPlayer) playerHits++;
    applyDamage(hit.f, hit.head ? 30 : 9, b);
  }
}

function updateBot(b, dt) {
  b.fireCd -= dt;
  b.wpT -= dt;
  b.retargetT -= dt;
  b.strafeT += dt;

  if (b.retargetT <= 0 || !(b.target && b.target.alive)) {
    b.retargetT = 0.5;
    b.target = null;
    let best = 42;
    for (const f of fighters) {
      if (f === b || !f.alive) continue;
      const d = dist2(b.pos.x, b.pos.z, f.pos.x, f.pos.z);
      if (d < best) {
        const from = eyeOf(b);
        const to = chestOf(f);
        const dir = to.sub(from);
        const len = dir.length();
        if (clearLine(from, dir.divideScalar(len), len)) { best = d; b.target = f; }
      }
    }
  }

  const t = b.target;
  if (t && t.alive) {
    const d = dist2(b.pos.x, b.pos.z, t.pos.x, t.pos.z);
    b.yaw = Math.atan2(t.pos.x - b.pos.x, t.pos.z - b.pos.z);
    let dx = 0, dz = 0, sp = BOT_SPEED;
    if (d > 16) { dx = (t.pos.x - b.pos.x) / d; dz = (t.pos.z - b.pos.z) / d; }
    else if (d < 8) { dx = -(t.pos.x - b.pos.x) / d; dz = -(t.pos.z - b.pos.z) / d; sp *= 0.7; }
    else {
      const side = Math.sin(b.strafeT * 1.3) >= 0 ? 1 : -1;
      dx = -Math.cos(b.yaw) * side; dz = Math.sin(b.yaw) * side; sp *= 0.6;
    }
    moveBy(b, dx * sp * dt, dz * sp * dt);
    if (b.fireCd <= 0 && d < 40) {
      const from = eyeOf(b);
      const to = chestOf(t);
      const dir = to.sub(from);
      const len = dir.length();
      if (clearLine(from, dir.divideScalar(len), len)) {
        b.fireCd = 0.55 + rnd() * 0.45;
        botShoot(b, t);
      }
    }
    return;
  }

  // nobody in sight: head back into the zone if outside, otherwise wander
  const zd = dist2(b.pos.x, b.pos.z, zone.cx, zone.cz);
  if (zd > zone.r * 0.9) {
    b.wp.set(zone.cx, 0, zone.cz);
    b.wpT = 1;
  } else if (b.wpT <= 0 || dist2(b.pos.x, b.pos.z, b.wp.x, b.wp.z) < 1.5) {
    const p = pickSpawn(new THREE.Vector3(zone.cx, 0, zone.cz), Math.max(zone.r * 0.8, 4));
    b.wp.copy(p);
    b.wpT = 6;
  }
  const d = dist2(b.pos.x, b.pos.z, b.wp.x, b.wp.z);
  if (d > 0.1) {
    const ux = (b.wp.x - b.pos.x) / d, uz = (b.wp.z - b.pos.z) / d;
    b.yaw = Math.atan2(ux, uz);
    moveBy(b, ux * BOT_SPEED * 0.6 * dt, uz * BOT_SPEED * 0.6 * dt);
  }
}

// ----------------------------------------------------------------- HUD
const hpFill = document.getElementById('hpfill');
const ammoEl = document.getElementById('ammo');
const clockEl = document.getElementById('clock');
const killsEl = document.getElementById('kills');
const zoneEl = document.getElementById('zone');
const warnEl = document.getElementById('warn');

function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function updateHud() {
  hpFill.style.width = `${clamp(P.hp, 0, 100)}%`;
  hpFill.style.background = P.hp > 35 ? '#52e07a' : '#ff5a4e';
  ammoEl.textContent = P.reloadT > 0 ? 'RELOADING' : `${P.ammo} / ${MAG}`;
  clockEl.textContent = fmtTime(MATCH_TIME - matchTime);
  killsEl.textContent = `KILLS ${P.kills}/${KILL_GOAL}`;
  zoneEl.textContent = `ZONE ${zone.phase + 1}`;
  warnEl.style.opacity = P.outside && P.alive ? '1' : '0';
}

// ----------------------------------------------------------------- match flow
let state = 'menu';            // menu | playing | ended
let matchTime = 0;
const menuEl = document.getElementById('menu');
const endEl = document.getElementById('end');
const hudEl = document.getElementById('hud');

function resetMatch() {
  matchTime = 0;
  zone.t = 0;
  zone.cx = (rnd() * 2 - 1) * 12;
  zone.cz = (rnd() * 2 - 1) * 12;
  zone.r = ZONE_RADII[0];
  shotsFired = 0;
  botHits = 0;
  playerHits = 0;
  buildMap();
  for (const f of fighters) {
    f.kills = 0;
    f.deaths = 0;
    f.alive = true;
    f.hp = 100;
    f.inv = 0;
    f.ammo = MAG;
    f.reloadT = 0;
    f.fallT = 0;
    f.target = null;
    f.retargetT = 0;
    respawn(f);
    f.inv = INVULN_T;
  }
  while (feedEl.firstChild) feedEl.firstChild.remove();
  bannerEl.style.opacity = '0';
  bannerT = 0;
  for (const tr of tracers.splice(0)) { scene.remove(tr.line); tr.line.geometry.dispose(); }
}

function startMatch() {
  resetMatch();
  state = 'playing';
  menuEl.classList.add('hidden');
  endEl.classList.add('hidden');
  hudEl.classList.remove('hidden');
  banner('DROP IN', 2);
}

function endMatch() {
  state = 'ended';
  const ranked = fighters.slice().sort((a, b) => (b.kills - a.kills) || (a.deaths - b.deaths));
  const place = ranked.indexOf(P) + 1;
  const won = P.kills >= KILL_GOAL || (matchTime >= MATCH_TIME && place === 1);
  document.getElementById('end-title').textContent = won ? 'VICTORY' : 'MATCH OVER';
  document.getElementById('end-stats').textContent =
    `Kills ${P.kills}   Deaths ${P.deaths}   Place ${place} of ${fighters.length}`;
  hudEl.classList.add('hidden');
  endEl.classList.remove('hidden');
}

document.getElementById('btn-play').addEventListener('click', startMatch);
document.getElementById('btn-again').addEventListener('click', startMatch);

// ----------------------------------------------------------------- main step
function step(dt) {
  matchTime += dt;
  zoneUpdate(dt);
  if (bannerT > 0) {
    bannerT -= dt;
    if (bannerT <= 0) bannerEl.style.opacity = '0';
  }

  // look
  const LOOK_K = 0.0048;
  if (lookDelta.x || lookDelta.y) {
    P.yaw -= lookDelta.x * LOOK_K;
    P.pitch = clamp((P.pitch || 0) - lookDelta.y * LOOK_K, -0.5, 0.6);
    lookDelta.x = 0;
    lookDelta.y = 0;
  }
  const KEY_LOOK = 2.2 * dt;
  if (keyDown('ArrowLeft')) P.yaw += KEY_LOOK;
  if (keyDown('ArrowRight')) P.yaw -= KEY_LOOK;
  if (keyDown('ArrowUp')) P.pitch = clamp((P.pitch || 0) + KEY_LOOK, -0.5, 0.6);
  if (keyDown('ArrowDown')) P.pitch = clamp((P.pitch || 0) - KEY_LOOK, -0.5, 0.6);

  if (P.alive) {
    // move relative to where the camera looks
    let f = (keyDown('KeyW') ? 1 : 0) - (keyDown('KeyS') ? 1 : 0) - stickVec.y;
    let s = (keyDown('KeyD') ? 1 : 0) - (keyDown('KeyA') ? 1 : 0) + stickVec.x;
    f = clamp(f, -1, 1);
    s = clamp(s, -1, 1);
    const len = Math.hypot(f, s);
    if (len > 1) { f /= len; s /= len; }
    const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
    const rx = -Math.cos(P.yaw), rz = Math.sin(P.yaw);
    const vx = (fx * f + rx * s) * PLAYER_SPEED;
    const vz = (fz * f + rz * s) * PLAYER_SPEED;
    moveBy(P, vx * dt, vz * dt);

    if (jumpReq && P.onGround) { P.vy = JUMP_V; P.onGround = false; }
    if (reloadReq && P.reloadT <= 0 && P.ammo < MAG) P.reloadT = RELOAD_T;
  }
  jumpReq = false;
  reloadReq = false;
  applyGravity(P, dt);

  // player shooting
  P.fireCd -= dt;
  if (P.reloadT > 0) {
    P.reloadT -= dt;
    if (P.reloadT <= 0) { P.reloadT = 0; P.ammo = MAG; }
  }
  const wantFire = keyDown('KeyF') || keyDown('Enter') || fireTouch;
  if (P.alive && wantFire && P.fireCd <= 0 && P.reloadT <= 0) {
    if (P.ammo > 0) {
      P.ammo--;
      P.fireCd = FIRE_CD;
      shotsFired++;
      computeAim();
      const hit = castShot(eye, shotDir, P);
      const end = eye.clone().addScaledVector(shotDir, hit.t);
      tracer(new THREE.Vector3(P.pos.x, P.pos.y + 1.4, P.pos.z).addScaledVector(aimDir, 0.6), end, 0x2dd4ff);
      if (hit.f) {
        botHits++;
        applyDamage(hit.f, hit.head ? 55 : 20, P);
      }
    } else {
      P.reloadT = RELOAD_T;
    }
  }

  // bots
  for (const b of bots) {
    if (b.alive && !TEST.freezeBots) {
      updateBot(b, dt);
      applyGravity(b, dt);
    }
  }

  // zone damage and respawns
  for (const f of fighters) {
    f.outside = f.alive && dist2(f.pos.x, f.pos.z, zone.cx, zone.cz) > zone.r;
    if (f.inv > 0) f.inv -= dt;
    if (f.flash > 0) f.flash -= dt;
    if (f.alive && f.outside && f.inv <= 0) {
      f.hp -= ZONE_DPS * dt;
      if (f.hp <= 0) killFighter(f, null);
    }
    if (!f.alive) {
      f.fallT = Math.min(1, f.fallT + dt / 0.4);
      f.respawnT -= dt;
      if (f.isPlayer) bannerEl.textContent = `RESPAWN IN ${Math.ceil(Math.max(0, f.respawnT))}`;
      if (f.respawnT <= 0) respawn(f);
    }
  }

  // tracers fade
  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].t -= dt;
    if (tracers[i].t <= 0) {
      scene.remove(tracers[i].line);
      tracers[i].line.geometry.dispose();
      tracers.splice(i, 1);
    }
  }

  if (P.kills >= KILL_GOAL || matchTime >= MATCH_TIME) endMatch();
  for (const f of fighters) f.sync();
  updateHud();
}

// menu: slow turn around the player
function idle(dt) {
  P.yaw += 0.12 * dt;
  for (const f of fighters) f.sync();
}

// ----------------------------------------------------------------- loop
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (state === 'playing') step(dt);
  else {
    if (state === 'menu') { for (const f of fighters) f.sync(); idle(dt); }
    for (const f of fighters) f.sync();
  }
  updateCamera();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// first draw: a quiet arena behind the menu
resetMatch();
for (const f of fighters) { f.alive = true; }
P.place(new THREE.Vector3(0, 0, 0), 0);
for (let i = 1; i < fighters.length; i++) {
  const b = fighters[i];
  b.place(pickSpawn(new THREE.Vector3(0, 0, 0), 20), rnd() * Math.PI * 2);
}
requestAnimationFrame(frame);

// small hook for tests and debugging (read-only snapshot)
window.strike = {
  start: startMatch,
  state() {
    return {
      state,
      t: +matchTime.toFixed(2),
      zoneR: +zone.r.toFixed(2),
      zoneC: [+zone.cx.toFixed(2), +zone.cz.toFixed(2)],
      player: { x: +P.pos.x.toFixed(2), y: +P.pos.y.toFixed(2), z: +P.pos.z.toFixed(2), yaw: +P.yaw.toFixed(3), pitch: +(P.pitch || 0).toFixed(3), hp: +P.hp.toFixed(1), alive: P.alive, kills: P.kills, deaths: P.deaths, ammo: P.ammo, reloading: P.reloadT > 0, outside: P.outside },
      bots: bots.map(b => ({ name: b.name, hp: +b.hp.toFixed(1), alive: b.alive, kills: b.kills, x: +b.pos.x.toFixed(2), z: +b.pos.z.toFixed(2) })),
      shotsFired, botHits, playerHits,
      obstacles: obstacles.length,
      faces: fighters.map(f => f.head.material[4].map ? 'texture' : 'none'),
    };
  },
  // live objects, for the automated tests only (the app never calls this)
  debug: { P, fighters, bots, zone, obstacles, castShot, clearLine, killFighter, applyDamage, TEST },
};
