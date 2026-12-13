// DOWNTOWN: an open city on foot and in cars. Walk, run, jump, shoot, steal cars, drive, and get chased by police.
import * as THREE from 'three';
import { buildWorld, buildSky, pushOut, rng, SPAWN, STEP, EDGE, solids, trees, HOSPITAL, HORIZON, LIGHT } from './world.js';
import { createLighting, buildContactAO, tuneMaterials } from './lighting.js';
import { createPeople, makeHuman } from './people.js';
import { makeCar, sync, drive, bumpCars, driveTraffic, policeThink, spawnPolice } from './vehicles.js';
import { input, take, takeLook, bindButtons, bindStick, bindLook } from './input.js';
import { makeMinimap } from './hud.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createPhone } from './phone.js';

const $ = (id) => document.getElementById(id);
const WALK = 4.2, RUN = 7.6;
const CAR_R = 1.8;
const MAG = 15, RELOAD = 1.4, FIRE_CD = 0.13, SHOT_RANGE = 130;
const POLICE_FIRE = 0.8, POLICE_DMG = 9;
const NAMES = window.FACE_NAMES || ['YOU', 'B2', 'PARI', 'SITARA', 'RUDRANSH'];
const CONTACTS = [
  { idx: 1, name: 'B2', line: 'yo, where you at?' },
  { idx: 2, name: 'PARI', line: "come get me, I'm bored" },
  { idx: 3, name: 'SITARA', line: "I'm close, on my way" },
  { idx: 4, name: 'RUDRANSH', line: 'bro, wait up, coming' },
];
const FACES = window.FACE_PHOTOS || [];
const COLOURS = [0xc0392b, 0x2471a3, 0xf1c40f, 0x1e8449, 0x7d3c98, 0xdfe6e9, 0x2c3e50, 0xe67e22];

// ---- three.js setup -------------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(HORIZON, 240, 780);
// reflections for the glass, metal and paint: a studio room map, used only for light
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ---- the city, its people and its cars ----------------------------------------------------------
const world = buildWorld(scene);
const sky = buildSky(scene);
const L = createLighting(scene, renderer, sky, LIGHT);   // the sun, the sky colours, the day and night cycle
tuneMaterials(scene);                                    // how much each material reflects (before people and cars)
buildContactAO(scene, solids);                           // soft shade along the foot of the buildings
const people = createPeople(scene, FACES, NAMES);
// your own body: your photo on the head, hidden while you drive
const PLAYER_SKIN = 0xe0ac69;
const playerBody = makeHuman({ shirt: 0x2d6cdf, pants: 0x2c3e50, skin: PLAYER_SKIN, hair: 0x1b1b1b, curly: false, long: false, sleeve: 'long' }, FACES[0] || null);
playerBody.scale.setScalar(1.70 / 1.81);   // 5 ft 7 in: the body is 1.81 m as built
scene.add(playerBody);
const cars = [];
const rand = rng(4242);
const pick = (a) => a[Math.floor(rand() * a.length)];
const roadAt = () => (Math.floor(rand() * 11) - 5) * STEP;
const along = () => (rand() * 2 - 1) * (EDGE - 20);
for (let i = 0; i < 16; i++) {                       // parked cars along the kerbs
  const road = roadAt(), onZRoad = rand() < 0.5, side = rand() < 0.5 ? -5.2 : 5.2;
  const x = onZRoad ? road + side : along(), z = onZRoad ? along() : road + side;
  cars.push(makeCar(scene, 'parked', x, z, onZRoad ? 0 : Math.PI / 2, pick(COLOURS)));
}
for (let i = 0; i < 8; i++) {                        // traffic in both directions
  const axis = rand() < 0.5 ? 'z' : 'x', road = roadAt(), off = rand() < 0.5 ? -3 : 3;
  const dir = rand() < 0.5 ? -1 : 1, pos = along();
  const c = makeCar(scene, 'traffic', 0, 0, 0, pick(COLOURS));
  Object.assign(c, { axis, road, off, dir, cruise: 8 + rand() * 4, v: 8 });
  c.x = axis === 'z' ? road + off : pos; c.z = axis === 'z' ? pos : road + off;
  cars.push(c);
  sync(c);
}

// ---- state -----------------------------------------------------------------------------------------
const P = { x: world.start.x, z: world.start.z, h: 0, y: 0, vy: 0, hp: 100, ammo: MAG, reload: 0, fireCd: 0,
  inCar: null, dead: 0, lastHurt: -99, kills: 0, camYaw: 0 };
const cam = { yaw: 0, pitch: 0.35 };
let running = false, T = 0, stars = 0, lastCrime = -99, lastWitness = -99, feedTimer = 0;
let bannerTimer = 0, lastDecay = 0;
const minimap = makeMinimap($('minimap'));
const tracerGeo = new THREE.BufferGeometry();
const tracer = new THREE.Line(tracerGeo, new THREE.LineBasicMaterial({ color: 0xfff1a0 }));
tracer.visible = false;
scene.add(tracer);

const fwdOf = (yaw) => [Math.sin(yaw), Math.cos(yaw)];
const rightOf = (yaw) => [-Math.cos(yaw), Math.sin(yaw)];
const turnTo = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * Math.min(1, t);

function say(text, secs = 2.5) {
  const b = $('banner');
  b.textContent = text; b.style.opacity = '1';
  bannerTimer = secs;
  const f = $('feed'), line = document.createElement('div');
  line.className = 'fe'; line.textContent = text;
  f.appendChild(line);
  while (f.children.length > 4) f.removeChild(f.firstChild);
  feedTimer = 4;
}

// ---- wanted level ------------------------------------------------------------------------------
function addWanted(n) {
  stars = Math.min(5, stars + n);
  lastCrime = T;
}
function clearPolice() {
  for (const c of cars) if (c.kind === 'police') c.expire = 6;
}

// ---- shooting ----------------------------------------------------------------------------------
// distance along a horizontal ray to the first building, or max
function wallDistance(ox, oz, dx, dz, max) {
  const len = Math.hypot(dx, dz) || 1, ux = dx / len, uz = dz / len;
  for (let t = 0.5; t < max; t += 0.5) {
    const x = ox + ux * t, z = oz + uz * t;
    for (const b of solids) if (b.h > 1 && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return t;
  }
  return max;
}
function showTracer(ox, oy, oz, dx, dy, dz, len) {
  tracerGeo.setFromPoints([new THREE.Vector3(ox, oy, oz), new THREE.Vector3(ox + dx * len, oy + dy * len, oz + dz * len)]);
  tracer.visible = true;
  tracerTimer = 0.06;
}
let tracerTimer = 0;

function fire() {
  P.ammo--;
  P.fireCd = FIRE_CD;
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const [fx, fz] = fwdOf(cam.yaw);
  const dx = fx * cp, dy = -sp, dz = fz * cp;
  const oy = P.inCar ? 1.2 : 1.45;
  const ox = P.x, oz = P.z;
  const wall = wallDistance(ox, oz, dx, dz, SHOT_RANGE);
  const hit = people.shoot(ox, oy, oz, dx, dy, dz, Math.min(SHOT_RANGE, wall));
  showTracer(ox, oy, oz, dx, dy, dz, hit ? hit.dist : Math.min(SHOT_RANGE, wall));
  // someone sees it: they run, and the police hear about it
  if (people.witnesses(P.x, P.z, 25) > 0 && T - lastWitness > 2) {
    lastWitness = T;
    addWanted(1);
    say('WITNESSED!', 1.5);
  }
  if (hit) {
    const killed = people.hurt(hit.person, 60, hit.head);
    if (killed) { P.kills++; say(hit.person.friend ? hit.person.name + ' DOWN' : 'DOWN', 1.2); }
  }
}

function die() {
  P.hp = 0;
  P.dead = 3.5;
  if (P.inCar) { P.inCar.kind = 'parked'; P.inCar.v = 0; P.inCar = null; }
  stars = 0;
  clearPolice();
  people.dismissAll();
  phone.hangUp();
  $('banner').style.opacity = '1';
  $('banner').textContent = 'WASTED';
  bannerTimer = 3.5;
}

function hurtPlayer(d) {
  if (P.dead > 0) return;
  P.hp -= d;
  P.lastHurt = T;
  if (P.hp <= 0) die();
}

// ---- cars: entering, leaving, and the nearest car ---------------------------------------------
function nearestCar(max) {
  let best = null, bd = max;
  for (const c of cars) {
    if (c.kind === 'police' || c.kind === 'player') continue;
    const d = Math.hypot(c.x - P.x, c.z - P.z);
    if (d < bd) { best = c; bd = d; }
  }
  return best;
}
function getIn(c) {
  c.kind = 'player';
  P.inCar = c;
  P.y = 0; P.vy = 0;
  say('IN CAR', 1.2);
}
function getOut() {
  const c = P.inCar, [rx, rz] = rightOf(c.h);
  c.kind = 'parked'; c.v = 0;
  P.inCar = null;
  P.x = c.x + rx * 2.4; P.z = c.z + rz * 2.4;
  pushOut(P, 0.4, 0);
}

// ---- one step of the game ---------------------------------------------------------------------
function step(dt) {
  L.tick(dt);                 // the clock moves on: sun, sky and lamps follow it
  T += dt;
  if (take('phone')) phone.toggle();
  const i = input();
  const look = takeLook();
  // look: arrows and drag turn the camera (only when not steering a car on keys we also use)
  cam.yaw -= i.turn * 2.4 * dt + look.dx * 0.006;
  cam.pitch = Math.max(0.05, Math.min(1.1, cam.pitch + i.tilt * 1.2 * dt + look.dy * 0.004));

  if (P.dead > 0) {
    P.dead -= dt;
    if (P.dead <= 0) {
      P.x = SPAWN.x; P.z = SPAWN.z; P.y = 0; P.hp = 100; P.ammo = MAG; P.dead = 0;
      $('banner').style.opacity = '0';
      say('Taken to the hospital', 2);
    }
  } else if (P.inCar) {
    const c = P.inCar;
    if (Math.abs(i.turn) < 0.01 && Math.abs(look.dx) < 0.01) cam.yaw = turnTo(cam.yaw, c.h, 1.5 * dt);
    drive(c, dt, i.sy, i.sx, i.brake);
    bumpCars(c, cars);
    sync(c);
    P.x = c.x; P.z = c.z; P.h = c.h;
    if (take('act')) getOut();
  } else {
    // on foot: move relative to the camera, face the way you move
    const [fx, fz] = fwdOf(cam.yaw), [rx, rz] = rightOf(cam.yaw);
    let wx = rx * i.sx + fx * i.sy, wz = rz * i.sx + fz * i.sy;
    const mag = Math.min(1, Math.hypot(i.sx, i.sy)), len = Math.hypot(wx, wz);
    if (mag > 0.05 && len > 0) {
      const sp = (i.run ? RUN : WALK) * mag * dt;
      P.x += (wx / len) * sp; P.z += (wz / len) * sp;
      P.h = turnTo(P.h, Math.atan2(wx, wz), 12 * dt);
    }
    if (mag > 0.05) P.phase = (P.phase || 0) + dt * (i.run ? 14 : 9);
    if (take('jump') && P.y <= 0) P.vy = 7;
    P.vy -= 20 * dt;
    P.y = Math.max(0, P.y + P.vy * dt);
    if (P.y === 0) P.vy = 0;
    pushOut(P, 0.4, P.y);
    if (take('act')) {
      const c = nearestCar(4.5);
      if (c) getIn(c);
    }
  }
  // the car is always sitting on the player's position while driving
  if (P.inCar) { P.x = P.inCar.x; P.z = P.inCar.z; }

  // reloading and shooting
  if (P.reload > 0) { P.reload -= dt; if (P.reload <= 0) P.ammo = MAG; }
  if (take('reload') && P.ammo < MAG && P.reload <= 0 && P.dead <= 0) P.reload = RELOAD;
  P.fireCd -= dt;
  if (i.fire && P.dead <= 0 && P.reload <= 0 && P.fireCd <= 0) {
    if (P.ammo > 0) fire();
    else P.reload = RELOAD;
  }
  if (P.ammo === 0 && P.reload <= 0 && P.dead <= 0) P.reload = RELOAD;

  // cars: traffic, parked, the player's car knocking people over, and police
  for (const c of cars) {
    if (c.kind === 'traffic') { driveTraffic(c, dt, cars); sync(c); }
    if (c.kind === 'player' && Math.abs(c.v) > 4) {
      const k = people.runOver(c.x, c.z, CAR_R, false);
      if (k) { P.kills += k; addWanted(1); say('HIT AND RUN', 1.5); }
    } else if (c.kind !== 'player' && Math.abs(c.v) > 4) {
      people.runOver(c.x, c.z, CAR_R, true);
    }
  }
  for (let n = cars.length - 1; n >= 0; n--) {
    const c = cars[n];
    if (c.kind !== 'police') continue;
    const th = policeThink(c, dt, P.x, P.z);
    drive(c, dt, th.throttle, th.steer, false);
    bumpCars(c, cars);
    sync(c);
    c.fireCd -= dt;
    if (th.shoot && c.fireCd <= 0 && P.dead <= 0) {
      c.fireCd = POLICE_FIRE;
      if (Math.random() < 0.3 + 0.06 * stars) hurtPlayer(POLICE_DMG);
    }
    if (c.expire !== undefined) { c.expire -= dt; if (c.expire <= 0) removeCar(n); }
    else if (th.d > 170) removeCar(n);
  }
  if (stars === 0) clearPolice();
  if (stars > 0 && T - lastDecay > 1 && P.dead <= 0) {
    // the spawn pass: up to four police cars for a wanted level
    const want = Math.min(4, stars);
    if (cars.filter((c) => c.kind === 'police').length < want) spawnPolice(scene, P.x, P.z, want, cars);
    lastDecay = T;
  }
  // the wanted level falls away after 20 seconds without a crime
  if (stars > 0 && T - lastCrime > 20) { stars--; lastCrime = T - 10; if (stars === 0) clearPolice(); }

  // health: heals when unhurt for a while, and quickly at the hospital
  if (P.dead <= 0 && P.hp < 100) {
    const near = Math.hypot(P.x - HOSPITAL.x, P.z - HOSPITAL.z) < 16;
    if (near || T - P.lastHurt > 8) P.hp = Math.min(100, P.hp + (near ? 20 : 6) * dt);
  }

  people.update(dt, P.x, P.z);
  phone.update(dt);
  updateHud(dt);
}

function removeCar(n) {
  const c = cars[n];
  scene.remove(c.g);
  cars.splice(n, 1);
}

// ---- camera, HUD and drawing ---------------------------------------------------------------------
function placeCamera() {
  const c = P.inCar;
  const tx = P.x, tz = P.z, ty = c ? 1.2 : P.y + 1.6;
  const dist = c ? 9 : 5.2;
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const [fx, fz] = fwdOf(cam.yaw);
  camera.position.set(tx - fx * dist * cp, ty + dist * sp + 0.8, tz - fz * dist * cp);
  camera.lookAt(tx, ty + 0.4, tz);
  // the sun and the sky follow you, so shadows stay around you
  L.follow(P.x, P.z);
  sky.position.copy(camera.position);
  P.camYaw = cam.yaw;
}

let shownStars = -1, shownHp = -1;
function setText(id, s, key) {
  const el = $(id);
  if (el[key] !== s) { el[key] = s; el.textContent = s; }
}
function updateHud(dt) {
  if (bannerTimer > 0) { bannerTimer -= dt; if (bannerTimer <= 0) $('banner').style.opacity = '0'; }
  if (feedTimer > 0) { feedTimer -= dt; if (feedTimer <= 0) $('feed').innerHTML = ''; }
  if (tracerTimer > 0) { tracerTimer -= dt; if (tracerTimer <= 0) tracer.visible = false; }
  if (stars !== shownStars) { shownStars = stars; setText('stars', '★'.repeat(stars) + '☆'.repeat(5 - stars), '_t'); }
  const hp = Math.round(P.hp);
  if (hp !== shownHp) { shownHp = hp; $('hpfill').style.width = hp + '%'; }
  const ammo = P.reload > 0 ? 'RELOADING' : P.ammo + ' / ' + MAG;
  setText('ammo', ammo, '_t');
  const kmh = P.inCar ? Math.round(Math.abs(P.inCar.v) * 3.6) + ' km/h' : '';
  setText('speed', kmh, '_t');
  let prompt = '';
  if (P.dead > 0) prompt = '';
  else if (P.inCar) prompt = 'E  GET OUT';
  else if (nearestCar(4.5)) prompt = 'E  GET IN';
  setText('prompt', prompt, '_t');
  setText('kills', 'KO ' + P.kills, '_t');
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  if (running) step(dt);
  else takeLook();                       // drop look drags made on the menu
  placeCamera();
  renderer.render(scene, camera);
  if (running) minimap(P, cars, people.list);
  playerBody.visible = !P.inCar && P.dead <= 0;
  playerBody.position.set(P.x, P.y, P.z);
  playerBody.rotation.y = P.h;
  const u = playerBody.userData, sw = P.phase && P.y === 0 ? Math.sin(P.phase) * 0.6 : 0;
  u.legL.rotation.x = sw; u.legR.rotation.x = -sw;
  u.armL.rotation.x = -sw * 0.7; u.armR.rotation.x = sw * 0.7;
}
let lastNow = performance.now();
requestAnimationFrame(frame);

// ---- menu, controls and the test hook ------------------------------------------------------------
function start() {
  running = true;
  $('menu').classList.add('hidden');
  $('hud').classList.remove('hidden');
  say('Welcome to DOWNTOWN', 2);
}
$('btn-play').addEventListener('click', start);
bindButtons();
bindStick($('stick'), $('knob'));
bindLook($('look'));
const phone = createPhone({
  contacts: CONTACTS, faces: FACES,
  onCall: (idx) => people.callFriend(idx, P.x, P.z),
  onDone: (name, ok) => say(ok ? name + ' is on the way' : name + ' is not around', 2.5),
});
phone.bind();
$('btn-phone').addEventListener('pointerdown', (e) => { e.preventDefault(); phone.open(); });

// Used by the headless tests (and to freeze the world while the menu is up).
window.city = {
  start,
  advance(seconds) {
    const n = Math.round(seconds * 60);
    for (let k = 0; k < n; k++) step(1 / 60);
  },
  state() {
    const police = cars.filter((c) => c.kind === 'police').length;
    return {
      running, inCar: !!P.inCar, carKind: P.inCar ? P.inCar.kind : null,
      hp: Math.round(P.hp), dead: P.dead > 0, stars, ammo: P.ammo, reloading: P.reload > 0,
      kills: P.kills, x: P.x, z: P.z, h: P.h, yaw: cam.yaw, pitch: cam.pitch,
      carV: P.inCar ? P.inCar.v : 0, police,
      alive: people.list.filter((p) => p.alive).length, people: people.list.length,
      cars: cars.length,
    };
  },
  debug: {
    P, cam, cars, people, trees, renderer, lighting: L,
    setHour(h) { L.setHour(h); },
    signs: world.signs,
    setStars(n) { stars = n; lastCrime = T; },
    clearPolice() { for (const c of cars) if (c.kind === 'police') c.expire = 0.01; },
    teleport(x, z, h) { if (P.inCar) { P.inCar.x = x; P.inCar.z = z; if (h !== undefined) P.inCar.h = h; } else { P.x = x; P.z = z; if (h !== undefined) P.h = h; } },
    nearestCar: (r) => nearestCar(r),
    getIn(c) { getIn(c); },
    hurtPlayer,
    killHp() { P.hp = 0; die(); },
    fire,
  },
};
