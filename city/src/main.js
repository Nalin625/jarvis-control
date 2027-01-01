// DOWNTOWN: an open city on foot and in cars. Walk, run, jump, shoot, steal cars, drive, and get chased by police.
import * as THREE from 'three';
import { buildWorld, pushOut, freeSpot, rng, SPAWN, STEP, EDGE, solids, trees, HOSPITAL, HORIZON, LIGHT } from './world.js';
import { createLighting, tuneMaterials } from './lighting.js';
import { buildContactShade } from './contact.js';
import { createPeople } from './people.js';
import { makeHuman } from './humans.js';
import { makeCar, sync, drive, bumpCars, driveTraffic, policeStep, spawnPolice, spawnTraffic, spawnParked, spawnSupercars, inSolid, drawCarParts } from './vehicles.js';
import { groundY } from './layout.js';
import { buildSkyline } from './skyline.js';
import { createSky } from './sky.js';
import { input, take, takeLook, bindButtons, bindStick, bindLook, bindDoubleTap } from './input.js';
import { makeMinimap } from './hud.js';
import { makeFullMap } from './map.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createPhone } from './phone.js';
import { createMotionBlur } from './motionblur.js';
import * as sfx from './sound.js';
import { initScreens, bootDone, enterPlay, onTitle } from './screens.js';
import { applyPbr } from './surfaces.js';
import { WATER_TIME, updateWater } from './water.js';
import { updateGrass } from './grass.js';
import { initDrive, steerTowards, carMotion, resetRide, driveHud } from './driving.js';
import { initCarFx, updateCarFx, shakeOffset, updateBrakeGlow } from './carfx.js';
import { initImpacts, impact as bulletImpact, ejectCasing, updateImpacts } from './impacts.js';
import { createWeather, LABEL } from './weather.js';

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
// the resolution: as sharp as the screen allows, up to 2x; it steps down while the frame rate is low (tuneResolution)
const RES_MAX = Math.min(window.devicePixelRatio || 1, 2);
let resScale = RES_MAX;
renderer.setPixelRatio(resScale);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// the shadows are drawn every other frame (see frame), not every draw: the mirrors and the sky's reflection draw the scene too,
// and each of those draws would otherwise draw every shadow caster again
renderer.shadowMap.autoUpdate = false;
let shadowFrame = 0;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(HORIZON, 190, 680);   // a closer haze, so the far blocks melt into the horizon
// reflections for the glass, metal and paint: a studio room map, used only for light
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
camera.layers.enable(1);                              // the sky is on layer 1 (see sky.js)
const motion = createMotionBlur(renderer, scene, camera);
initDrive();                                 // the car's controls, gauge and wheel (driving.js)
initCarFx(scene, renderer, camera);          // tyre smoke, squeal, the view at speed, and shake (carfx.js)
initImpacts(scene);                          // sparks and dust where a shot lands, and the brass from the gun (impacts.js)   // the motion blur for fast driving (motionblur.js)
function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  motion.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// ---- the city, its people and its cars ----------------------------------------------------------
const world = buildWorld(scene);
const skyDome = createSky(scene);
const sky = skyDome.mesh;                             // the dome follows the camera (see placeCamera)
buildSkyline(scene);                                    // the distant towers beyond the city's edge
const L = createLighting(scene, renderer, skyDome, LIGHT);   // the sun, the sky colours, the day and night cycle
applyPbr(scene);                                         // bumps, roughness and metal on every lit surface (surfaces.js)
tuneMaterials(scene);                                    // how much each material reflects (before people and cars)
// the weather: clouds, fog, sun, rain, wet ground and lightning, changing by itself (weather.js). Made after the
// materials are tuned, so the wet ground scales from their final roughness.
const weather = createWeather(scene, L, LIGHT, { onChange: (n) => say(LABEL[n], 2.2) });
buildContactShade(scene, solids);                        // the contact shade: the feet, walls and corners of the solids (contact.js)
const people = createPeople(scene, FACES, NAMES);
// your own body: your photo on the head, hidden while you drive
const PLAYER_SKIN = 0xe0ac69;
const PLAYER_SCALE = 1.70 / 1.81;   // 5 ft 7 in: the body is 1.81 m as built
const playerHuman = makeHuman({ body: 'civSlim', hairVariant: 'hairCiv_short', shirt: 0x2d6cdf, pants: 0x2c3e50, skin: PLAYER_SKIN,
  hair: 0x1b1b1b, sleeve: 'long' }, FACES[0] || null, scene, [PLAYER_SCALE, PLAYER_SCALE, PLAYER_SCALE]);
const playerPrev = { x: null, z: null };   // last frame's place, for how fast the body walks
const cars = [];
const rand = rng(4242);
spawnParked(scene, 16, cars, rand);                                   // parked cars along the kerbs
spawnTraffic(scene, 8, cars, world.start.x, world.start.z, rand);     // traffic on the roads
spawnSupercars(scene, 8, 5, cars, world.start.x, world.start.z, rand);   // supercars: 8 parked to steal, 5 flying past

// ---- state -----------------------------------------------------------------------------------------
const P = { x: world.start.x, z: world.start.z, h: 0, y: 0, vy: 0, hp: 100, ammo: MAG, reload: 0, fireCd: 0,
  inCar: null, dead: 0, lastHurt: -99, kills: 0, camYaw: 0 };
const cam = { yaw: 0, pitch: 0.35 };
let camInside = false;              // the camera is so close (looking up) that the player's own body is hidden
let fpsFrames = 0, fpsTime = 0;     // the frame rate, counted over half a second
let running = false, T = 0, stars = 0, lastCrime = -99, lastWitness = -99, feedTimer = 0;
let bannerTimer = 0, lastDecay = 0;
let kick = 0, landDip = 0, stepDist = 0, walkAmt = 0, flashT = 0;
let carBraking = false;   // the brake pedal or handbrake is on in the car you drive (for the brake lights)   // the feel: the recoil, the landing, the steps, the walk, the muzzle flash
const minimap = makeMinimap($('minimap'));
// The whole city (map.js): opened by the MAP button or a double tap on the minimap. A tapped spot is teleported to.
const openFullMap = () => { if (running && !fullMap.isOpen()) fullMap.open(P); };
const fullMap = makeFullMap($('fullmap'), $('fm-canvas'), (x, z) => teleportTo(x, z));
bindDoubleTap($('minimap'), openFullMap);
$('btn-map').addEventListener('pointerdown', (e) => { e.preventDefault(); openFullMap(); });

// Teleport from the map: the player goes to the nearest free spot to the tapped place, on foot or in the car they are
// driving (then the car goes too). The spot is clear of buildings, trees and the edge of the city.
function teleportTo(x, z) {
  const car = P.inCar;
  const spot = freeSpot(x, z, car ? 1.6 : 0.6);
  if (!spot) { say('NO ROOM THERE', 2); return; }
  P.x = spot.x; P.z = spot.z; P.y = 0; P.vy = 0;
  if (car) { car.x = spot.x; car.z = spot.z; car.v = 0; }
  say('TELEPORTED', 2);
}
const tracerGeo = new THREE.BufferGeometry();
const tracer = new THREE.Line(tracerGeo, new THREE.LineBasicMaterial({ color: 0xfff1a0 }));
tracer.visible = false;
scene.add(tracer);
// the muzzle flash: a soft yellow burst at the gun's end for a moment after each shot (fire() places it)
function flashTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.6)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTexture(), color: 0xffe7a0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
flash.scale.set(0.9, 0.9, 1);
flash.visible = false;
scene.add(flash);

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
    for (const b of solids) if (b.h > 1 && inSolid(x, z, b)) return t;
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
  sfx.shot();
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const [fx, fz] = fwdOf(cam.yaw);
  const dx = fx * cp, dy = -sp, dz = fz * cp;
  const oy = groundY(P.x, P.z) + (P.inCar ? 1.2 : 1.45);
  const ox = P.x, oz = P.z;
  flash.position.set(ox + dx * 0.9, oy + dy * 0.9, oz + dz * 0.9);   // the muzzle flash, for a moment
  flash.visible = true; flashT = 0.06;
  kick = 1;                                                           // the recoil
  const wall = wallDistance(ox, oz, dx, dz, SHOT_RANGE);
  const hit = people.shoot(ox, oy, oz, dx, dy, dz, Math.min(SHOT_RANGE, wall));
  showTracer(ox, oy, oz, dx, dy, dz, hit ? hit.dist : Math.min(SHOT_RANGE, wall));
  // where the shot ends: a spray off a person, or sparks and dust off a wall (wall is a distance across the ground,
  // so along the aimed ray it is wall / cp); and the brass thrown out to the right of the gun
  if (hit) bulletImpact(ox + dx * hit.dist, oy + dy * hit.dist, oz + dz * hit.dist, 'flesh');
  else if (wall < SHOT_RANGE) { const d = wall / Math.max(cp, 0.2); bulletImpact(ox + dx * d, oy + dy * d, oz + dz * d, 'wall'); }
  const [rx, rz] = rightOf(cam.yaw);
  ejectCasing(ox + rx * 0.3, oy - 0.2, oz + rz * 0.3, rx, rz);
  // someone sees it: they run, and the police hear about it
  if (people.witnesses(P.x, P.z, 25) > 0 && T - lastWitness > 2) {
    lastWitness = T;
    addWanted(1);
    say('WITNESSED!', 1.5);
  }
  if (hit) {
    const killed = people.hurt(hit.person, 60, hit.head);
    if (killed) { P.kills++; sfx.kill(); say(hit.person.friend ? hit.person.name + ' DOWN' : 'DOWN', 1.2); }
  }
}

function die() {
  P.hp = 0;
  P.dead = 3.5;
  sfx.siren(false);
  sfx.engine(0, false);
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
  sfx.hurt();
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
  resetRide(c);
  P.y = 0; P.vy = 0;
  sfx.click(true);
  say(c.name ? 'IN ' + c.name.toUpperCase() : 'IN CAR', 1.2);
}
function getOut() {
  const c = P.inCar, [rx, rz] = rightOf(c.h);
  c.kind = 'parked'; c.v = 0;
  P.inCar = null;
  resetRide(c);
  sfx.click(false);
  P.x = c.x + rx * 2.4; P.z = c.z + rz * 2.4;
  pushOut(P, 0.4, groundY(P.x, P.z));
}

// ---- one step of the game ---------------------------------------------------------------------
function step(dt) {
  L.tick(dt);                 // the clock moves on: sun, sky and lamps follow it
  T += dt;
  kick *= Math.max(0, 1 - dt * 12);          // the recoil settles
  landDip *= Math.max(0, 1 - dt * 9);        // the landing dip settles
  if (flashT > 0) { flashT -= dt; if (flashT <= 0) flash.visible = false; }
  if (take('phone')) phone.toggle();
  const i = input();
  const look = takeLook();
  // look: arrows and drag turn the camera (only when not steering a car on keys we also use)
  cam.yaw -= i.turn * 2.4 * dt + look.dx * 0.006;
  // up to about 83 degrees above the horizon and about 86 degrees down (the arrows and a drag on the right side)
  cam.pitch = Math.max(-1.45, Math.min(1.5, cam.pitch + i.tilt * 1.2 * dt + look.dy * 0.004));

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
    const steer = steerTowards(c, i.steer, dt);   // the wheel turns at a finite rate and springs back (driving.js)
    drive(c, dt, i.sy, steer, i.brake);
    bumpCars(c, cars);
    sync(c);
    carMotion(c, dt, i.brake);                    // the body leans, dips and bobs; the wheels turn and spin
    carBraking = !!(i.brake || (i.sy < -0.2 && c.v > 0.5));   // the brake lights: the pedal, or the handbrake, while moving forward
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
      if (P.y === 0) {
        stepDist += sp;
        const stride = i.run ? 2.6 : 1.9;      // metres per footstep
        if (stepDist >= stride) { stepDist -= stride; sfx.step(!!i.run); }
      }
    }
    if (mag > 0.05) P.phase = (P.phase || 0) + dt * (i.run ? 14 : 9);
    walkAmt += ((mag > 0.05 && P.y === 0 ? 1 : 0) - walkAmt) * Math.min(1, dt * 8);
    if (take('jump') && P.y <= 0) { P.vy = 7; sfx.jump(); }
    const wasAir = P.y > 0;
    P.vy -= 20 * dt;
    const fallSpeed = -P.vy;
    P.y = Math.max(0, P.y + P.vy * dt);
    if (P.y === 0) {
      P.vy = 0;
      if (wasAir) { const hit = Math.min(1, fallSpeed / 10); landDip = 0.03 + 0.09 * hit; sfx.land(hit); }
    }
    pushOut(P, 0.4, groundY(P.x, P.z) + P.y);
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

  // a supercar farther than 50 m casts no shadow: it is too small to see, and its shadow costs a draw per material
  for (const c of cars) if (c.own) c.g.castShadow = Math.hypot(c.x - P.x, c.z - P.z) < 50;

  // cars: traffic, parked, the player's car knocking people over, and police
  for (const c of cars) {
    if (c.kind === 'traffic') { driveTraffic(c, dt, cars, rand); sync(c); }
    if (c.kind === 'player' && Math.abs(c.v) > 4) {
      const k = people.runOver(c.x, c.z, CAR_R, false);
      if (k) { P.kills += k; addWanted(1); sfx.crash(); say('HIT AND RUN', 1.5); }
    } else if (c.kind !== 'player' && Math.abs(c.v) > 4) {
      people.runOver(c.x, c.z, CAR_R, true);
    }
  }
  for (let n = cars.length - 1; n >= 0; n--) {
    const c = cars[n];
    if (c.kind !== 'police') continue;
    const th = policeStep(c, dt, P.x, P.z, rand);
    sync(c);
    c.fireCd -= dt;
    if (th.shoot && c.fireCd <= 0 && P.dead <= 0) {
      c.fireCd = POLICE_FIRE;
      sfx.shot(0.4);
      if (Math.random() < 0.3 + 0.06 * stars) hurtPlayer(POLICE_DMG);
    }
    if (c.expire !== undefined) { c.expire -= dt; if (c.expire <= 0) removeCar(n); }
    else if (th.d > 170) removeCar(n);
  }
  if (stars === 0) clearPolice();
  sfx.siren(stars > 0 && P.dead <= 0);
  if (stars > 0 && T - lastDecay > 1 && P.dead <= 0) {
    // the spawn pass: up to four police cars for a wanted level
    const want = Math.min(4, stars);
    if (cars.filter((c) => c.kind === 'police').length < want) spawnPolice(scene, P.x, P.z, want, cars, rand);
    lastDecay = T;
  }
  // the wanted level falls away after 20 seconds without a crime
  if (stars > 0 && T - lastCrime > 20) { stars--; lastCrime = T - 10; if (stars === 0) clearPolice(); }

  // health: heals when unhurt for a while, and quickly at the hospital
  if (P.dead <= 0 && P.hp < 100) {
    const near = Math.hypot(P.x - HOSPITAL.x, P.z - HOSPITAL.z) < 16;
    if (near || T - P.lastHurt > 8) P.hp = Math.min(100, P.hp + (near ? 20 : 6) * dt);
  }

  sfx.engine(P.inCar ? Math.abs(P.inCar.v) : 0, !!P.inCar && P.dead <= 0, P.inCar && P.inCar.ride ? P.inCar.ride.rpm : 0);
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
  if (onTitle()) {   // the logo and the title: a slow turn high over the city (screens.js)
    const a = performance.now() / 1000 * 0.035;
    camera.position.set(Math.cos(a) * 300, 190, Math.sin(a) * 300);
    camera.lookAt(0, 0, 0);
    L.follow(0, 0);
    sky.position.copy(camera.position);
    return;
  }
  const c = P.inCar;
  const tx = P.x, tz = P.z, ty = groundY(tx, tz) + (c ? 1.2 : P.y + 1.6);
  const dist = c ? 9 : 5.2;
  // the recoil lifts the view for a moment (visual only: the aim itself does not change)
  const cp = Math.cos(cam.pitch - kick * 0.03), sp = Math.sin(cam.pitch - kick * 0.03);
  const [fx, fz] = fwdOf(cam.yaw);
  // The camera hangs back from the eye along the view direction (the one a shot takes). Looking up, it slides in
  // until it sits at the eye (by a pitch of about -0.9), so the sky is seen from the player's own point of view. In a
  // car it stops 4 m back and stays above the ground.
  const up = Math.max(0, Math.min(1, -cam.pitch / 0.9));
  const d = dist - (dist - (c ? 4 : 0)) * up;
  const ex = tx, ey = ty + 0.4, ez = tz;
  const cx = ex - fx * cp * d, cz = ez - fz * cp * d;
  const floor = groundY(tx, tz) + 0.35 + (c ? 1.65 * up : 0);
  const cy = Math.max(floor, ey + sp * d) - landDip;
  camera.position.set(cx, cy, cz);
  const so = shakeOffset(performance.now() / 1000);   // a jolt after a hit, and a rumble at speed (carfx.js)
  camera.position.x += so[0]; camera.position.y += so[1]; camera.position.z += so[2];
  // on foot: a small bob with each step, and a sway to each side (none in a car, or standing still)
  const onFoot = P.inCar || P.dead > 0 ? 0 : walkAmt, ph = P.phase || 0;
  const [brx, brz] = rightOf(cam.yaw);
  const sway = Math.cos(ph) * 0.02 * onFoot;
  camera.position.x += brx * sway; camera.position.z += brz * sway;
  camera.position.y += Math.sin(ph * 2) * 0.035 * onFoot;
  camera.lookAt(cx + fx * cp, cy - sp, cz + fz * cp);
  camInside = !c && d < 1.2;
  // the sun and the sky follow you, so shadows stay around you
  L.follow(P.x, P.z);
  sky.position.copy(camera.position);
  P.camYaw = cam.yaw;
}

let shownStars = -1, shownHp = -1, shownInCar = false;
function setText(id, s, key) {
  const el = $(id);
  if (el[key] !== s) { el[key] = s; el.textContent = s; }
}
function updateHud(dt) {
  // the cockpit (the car's controls and gauge) shows while you drive, and the walking controls hide
  const inCar = !!P.inCar && P.dead <= 0;
  if (inCar !== shownInCar) { shownInCar = inCar; $('hud').classList.toggle('in-car', inCar); }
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

// The resolution follows the frame rate, read every half second: a quarter step down after two seconds of slow frames (under 30),
// and back up after four seconds of fast ones. It never goes above the screen's own density (2x) or below 1x.
let slowReadings = 0, fastReadings = 0;
function tuneResolution(fps) {
  slowReadings = fps < 30 ? slowReadings + 1 : 0;
  fastReadings = fps > 50 ? fastReadings + 1 : 0;
  let next = resScale;
  if (slowReadings >= 4 && resScale > 1) { next = Math.max(1, resScale - 0.25); slowReadings = 0; }
  else if (fastReadings >= 8 && resScale < RES_MAX) { next = Math.min(RES_MAX, resScale + 0.25); fastReadings = 0; }
  if (next !== resScale) { resScale = next; renderer.setPixelRatio(resScale); resize(); }
}

function frame(now) {
  requestAnimationFrame(frame);
  renderer.shadowMap.needsUpdate = (shadowFrame++ & 1) === 0;   // the shadow map is redrawn on every other frame
  WATER_TIME.value = now / 1000;   // the waves on the pool, the fountain and the puddles (water.js)
  const raw = (now - lastNow) / 1000;
  const dt = Math.min(0.05, raw);
  lastNow = now;
  fpsFrames++; fpsTime += raw;
  if (fpsTime >= 0.5) {
    const fps = fpsFrames / fpsTime;
    setText('fps', Math.round(fps) + ' FPS', '_fps'); fpsFrames = 0; fpsTime = 0;
    tuneResolution(fps);
  }
  if (running && !fullMap.isOpen()) step(dt);   // the world waits while the full map is open
  else takeLook();                       // drop look drags made on the menu or the map
  placeCamera();
  const simDt = running && !fullMap.isOpen() ? dt : 0;
  weather.update(simDt, camera.position);   // the weather eases on, the lightning strikes, and the rain falls round the camera
  const drivingNow = P.inCar && P.dead <= 0 ? P.inCar : null;
  updateCarFx(simDt, drivingNow);          // the tyre smoke, the squeal and the view at speed (carfx.js)
  updateBrakeGlow(drivingNow, !!drivingNow && carBraking);   // the red glow at the tail lights while braking (carfx.js)
  updateImpacts(simDt);                    // the sparks, dust and casings fly and fall (impacts.js)
  if (drivingNow) driveHud(drivingNow);    // the gauge, gear, revs and wheel (driving.js)
  updateGrass(camera.position, now / 1000, { x: P.x, z: P.z, dt: raw });   // the wind's clock, the blades the player bends, the grass grown around the camera (grass.js)
  updateWater(camera);                   // the water near the camera refracts; the rest uses the simpler material (water.js)
  drawCarParts(cars);                    // the shared car parts follow every car this frame
  if (LIGHT.lampBeams) LIGHT.lampBeams.draw(camera);   // the lamps' halos turn to face the camera (beams.js)
  if (fullMap.isOpen()) {
    fullMap.draw(P, cars, people.list);
  } else {
    skyDome.updateEnv(renderer, camera.position, dt);   // the glass's reflection of the sky, refreshed as the player moves
    // the blur grows from 12 m/s (about 43 km/h) to full strength at 26 m/s, and is off on foot and when wrecked
    motion.setAmount(P.inCar && P.dead <= 0 ? Math.min(1, Math.max(0, (Math.abs(P.inCar.v) - 12) / 14)) * 0.78 : 0);
    motion.render();
    if (running) minimap(P, cars, people.list);
  }
  // your body: it walks or runs at the pace you move on foot, stands still in the air, and is hidden while you drive
  const moved = playerPrev.x === null ? 0 : Math.hypot(P.x - playerPrev.x, P.z - playerPrev.z) / Math.max(dt, 1e-3);
  playerPrev.x = P.x; playerPrev.z = P.z;
  playerHuman.setVisible(!P.inCar && P.dead <= 0 && !camInside);
  playerHuman.group.position.set(P.x, groundY(P.x, P.z) + P.y, P.z);
  playerHuman.group.rotation.y = P.h;
  playerHuman.play(moved, P.y > 0);
  playerHuman.update(dt);
}
let lastNow = performance.now();
requestAnimationFrame(frame);

// ---- menu, controls and the test hook ------------------------------------------------------------
function start() {
  sfx.unlock();                  // the browser allows sound only after this tap
  running = true;
  enterPlay();                   // the title, pause and how-to screens go (screens.js)
  $('hud').classList.remove('hidden');
  say('Welcome to Prateek Finest', 2);
}
initScreens({
  play: start,
  pause: () => { running = false; },
  resume: () => { running = true; },
});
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
bootDone();                      // the logo gives way to the title once the city is built (screens.js)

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
    P, cam, cars, people, trees, renderer, lighting: L, groundY, weather,
    setHour(h) { L.setHour(h); },
    signs: world.signs,
    setStars(n) { stars = n; lastCrime = T; },
    openMap() { if (running) fullMap.open(P); },
    closeMap() { fullMap.close(); },
    mapOpen: () => fullMap.isOpen(),
    mapState: () => fullMap.state(),
    clearPolice() { for (const c of cars) if (c.kind === 'police') c.expire = 0.01; },
    teleport(x, z, h) { if (P.inCar) { P.inCar.x = x; P.inCar.z = z; if (h !== undefined) P.inCar.h = h; } else { P.x = x; P.z = z; if (h !== undefined) P.h = h; } },
    nearestCar: (r) => nearestCar(r),
    getIn(c) { getIn(c); },
    hurtPlayer,
    killHp() { P.hp = 0; die(); },
    fire,
  },
};
