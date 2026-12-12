// Cars: the player's car (physics), parked cars to steal, traffic on the roads, and police cars that chase.
// Heading h: the car's forward direction is (sin h, cos h). Turning right means h goes DOWN.
import * as THREE from 'three';
import { pushOut, solids, rng, STEP, EDGE } from './world.js';

const MAX_SPEED = 26, MAX_REVERSE = 8;
const BODY = 1.8;            // collision radius of a car, in metres
const COLOURS = [0xc0392b, 0x2471a3, 0xf1c40f, 0x1e8449, 0x7d3c98, 0xdfe6e9, 0x2c3e50, 0xe67e22];

const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.25 });
const glass = new THREE.MeshStandardMaterial({ color: 0x1d2f3a, roughness: 0.08, metalness: 0.6 });
const tyre = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
const rim = new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.3, metalness: 0.8 });
const lamp = new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xfff0a0, emissiveIntensity: 1.6 });
const tail = new THREE.MeshStandardMaterial({ color: 0x7a0c0c, emissive: 0xff2020, emissiveIntensity: 1.1 });

export function makeCarMesh(colour, police) {
  const g = new THREE.Group();
  const add = (geo, m, x, y, z) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true; o.receiveShadow = true;
    g.add(o);
    return o;
  };
  add(new THREE.BoxGeometry(1.9, 0.6, 4.2), mat(colour), 0, 0.55, 0);       // body
  add(new THREE.BoxGeometry(1.75, 0.2, 1.5), mat(colour), 0, 0.92, 1.2);    // bonnet
  add(new THREE.BoxGeometry(1.6, 0.6, 2.0), glass, 0, 1.2, -0.2);           // cabin glass
  add(new THREE.BoxGeometry(1.7, 0.08, 1.9), mat(colour), 0, 1.53, -0.2);   // roof
  for (const x of [-0.95, 0.95]) for (const z of [-1.3, 1.3]) {
    const w = add(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14), tyre, x, 0.4, z);
    w.rotation.z = Math.PI / 2;
    const r = add(new THREE.CylinderGeometry(0.22, 0.22, 0.32, 10), rim, x, 0.4, z);
    r.rotation.z = Math.PI / 2;
  }
  const bumper = mat(0x202020);
  add(new THREE.BoxGeometry(1.8, 0.18, 0.2), bumper, 0, 0.35, 2.15);       // bumpers
  add(new THREE.BoxGeometry(1.8, 0.18, 0.2), bumper, 0, 0.35, -2.15);
  add(new THREE.BoxGeometry(0.12, 0.14, 0.3), bumper, -1.0, 1.0, 0.6);     // side mirrors
  add(new THREE.BoxGeometry(0.12, 0.14, 0.3), bumper, 1.0, 1.0, 0.6);
  add(new THREE.BoxGeometry(0.4, 0.16, 0.08), lamp, -0.6, 0.72, 2.12);      // headlights
  add(new THREE.BoxGeometry(0.4, 0.16, 0.08), lamp, 0.6, 0.72, 2.12);
  add(new THREE.BoxGeometry(0.4, 0.14, 0.08), tail, -0.6, 0.74, -2.12);     // tail lights
  add(new THREE.BoxGeometry(0.4, 0.14, 0.08), tail, 0.6, 0.74, -2.12);
  if (police) {
    add(new THREE.BoxGeometry(1.2, 0.2, 0.5), mat(0xffffff), 0, 1.66, -0.2);
    const red = add(new THREE.BoxGeometry(0.5, 0.2, 0.3), new THREE.MeshBasicMaterial({ color: 0xff2b2b }), -0.4, 1.8, -0.2);
    const blue = add(new THREE.BoxGeometry(0.5, 0.2, 0.3), new THREE.MeshBasicMaterial({ color: 0x2b6bff }), 0.4, 1.8, -0.2);
    g.userData.lights = [red, blue];
  }
  return g;
}

// kind: 'player' | 'parked' | 'traffic' | 'police'
export function makeCar(scene, kind, x, z, h, colour) {
  const police = kind === 'police';
  const g = makeCarMesh(police ? 0x1c2833 : colour, police);
  scene.add(g);
  const car = { g, kind, x, z, h, v: 0, hp: 100, colour, fireCd: 0, stuck: 0, unstick: 0, lane: 0, axis: 'z', dir: 1, flicker: 0 };
  sync(car);
  return car;
}

export function sync(c) {
  c.g.position.set(c.x, 0, c.z);
  c.g.rotation.y = c.h;
}

// Player driving: throttle -1..1, steer -1 (left) .. 1 (right), handbrake.
export function drive(c, dt, throttle, steer, handbrake) {
  if (throttle > 0) c.v += throttle * 12 * (1 - Math.max(c.v, 0) / MAX_SPEED) * dt;
  else if (throttle < 0) {
    if (c.v > 0.5) c.v -= 16 * -throttle * dt;
    else c.v = Math.max(-MAX_REVERSE, c.v - 6 * -throttle * dt);
  } else {
    c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 3 * dt);   // coasting slows down a little
  }
  if (handbrake) c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 14 * dt);
  c.v = Math.max(-MAX_REVERSE, Math.min(MAX_SPEED, c.v));
  // steering: grip builds up with speed, and gets lighter at top speed; reverse steers the other way
  const grip = Math.min(1, Math.abs(c.v) / 7) * (1 - 0.4 * Math.min(1, Math.abs(c.v) / MAX_SPEED));
  const dir = c.v < 0 ? -1 : 1;
  c.h -= steer * 2.4 * grip * dir * (handbrake ? 1.5 : 1) * dt;
  c.x += Math.sin(c.h) * c.v * dt;
  c.z += Math.cos(c.h) * c.v * dt;
  // walls and buildings: a bump slows the car
  const p = { x: c.x, z: c.z };
  if (pushOut(p, BODY, 0)) { c.x = p.x; c.z = p.z; c.v *= 0.25; }
}

// Pushes a car out of the other cars in `others` (parked and traffic cars are solid too).
export function bumpCars(c, others) {
  for (const o of others) {
    if (o === c) continue;
    const dx = c.x - o.x, dz = c.z - o.z, d = Math.hypot(dx, dz), min = BODY * 2 - 0.4;
    if (d < min && d > 1e-6) {
      const k = (min - d) / d;
      c.x += dx * k * 0.5; c.z += dz * k * 0.5;
      o.x -= dx * k * 0.5; o.z -= dz * k * 0.5;
      c.v *= 0.6;
    }
  }
}

// Traffic: drives along its lane on a road, stops for a car just ahead, and wraps round at the map edge.
// A traffic car has: axis ('x' or 'z'), road (the road's centre coordinate), off (+3 or -3 across the road),
// dir (+1 or -1), cruise (m/s) and v.
export function driveTraffic(c, dt, others) {
  const along = (o) => (c.axis === 'z' ? (o.z - c.z) : (o.x - c.x)) * c.dir;
  const ahead = others.some((o) => o !== c && o.kind === 'traffic' && o.axis === c.axis
    && o.road === c.road && o.off === c.off && o.dir === c.dir && along(o) > 0 && along(o) < 9);
  const target = ahead ? 0 : c.cruise;
  c.v += Math.max(-10 * dt, Math.min(10 * dt, target - c.v));
  const lane = c.road + c.off;
  if (c.axis === 'z') { c.z += c.dir * c.v * dt; c.x = lane; c.h = c.dir > 0 ? 0 : Math.PI; }
  else { c.x += c.dir * c.v * dt; c.z = lane; c.h = c.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
  if (Math.abs(c.z) > EDGE - 6 || Math.abs(c.x) > EDGE - 6) {
    c.dir = -c.dir;
    c.off = -c.off;         // the other side of the road
  }
}

// Is the straight line from (ax,az) to (bx,bz) blocked by a building? Samples along the line.
export function blocked(ax, az, bx, bz) {
  const n = 24;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    for (const b of solids) {
      if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return true;
    }
  }
  return false;
}

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Police: drive straight at the player when they can see them (or are close). Otherwise follow the streets:
// to the crossing nearest the player, then along that street. Returns { throttle, steer, shoot, d }.
export function policeThink(c, dt, px, pz) {
  const dx = px - c.x, dz = pz - c.z, d = Math.hypot(dx, dz);
  const sees = d < 34 && !blocked(c.x, c.z, px, pz);
  let tx = px, tz = pz;
  if (!sees && d >= 20) {
    const ix = Math.round(px / STEP) * STEP, iz = Math.round(pz / STEP) * STEP;
    const cx = Math.round(c.x / STEP) * STEP, cz = Math.round(c.z / STEP) * STEP;
    const onX = Math.abs(c.z - cz) < 7, onZ = Math.abs(c.x - cx) < 7;
    if (onX && Math.abs(c.x - ix) > 7) { tx = ix; tz = cz; }        // along the street through here
    else if (onZ && Math.abs(c.x - ix) <= 7) { tx = ix; tz = iz; }   // up the street to the player
    else if (onZ) { tx = cx; tz = iz; }                              // to the crossing on this street
    else { tx = cx; tz = cz; }                                       // back onto a street first
  }
  const diff = wrap(Math.atan2(tx - c.x, tz - c.z) - c.h);
  const steer = Math.max(-1, Math.min(1, -diff * 2.2));
  let throttle = Math.hypot(tx - c.x, tz - c.z) > 4 && d > 12 ? 1 : 0;
  if (c.stuck > 1.5) { c.unstick = 1.2; c.stuck = 0; c.reverseSteer = Math.random() < 0.5 ? -1 : 1; }
  if (c.unstick > 0) { c.unstick -= dt; return { throttle: -1, steer: c.reverseSteer, shoot: false, d }; }
  if (Math.abs(c.v) < 1 && throttle > 0) c.stuck += dt; else c.stuck = 0;
  return { throttle, steer, shoot: sees, d };
}

// Spawns `n` police cars on the roads near the player, 60 to 80 m away.
export function spawnPolice(scene, px, pz, n, list) {
  const r = rng(Math.floor(Math.random() * 1e6));
  for (let i = list.filter((c) => c.kind === 'police').length; i < n; i++) {
    const kx = Math.round(px / STEP) * STEP, kz = Math.round(pz / STEP) * STEP;
    const along = 60 + r() * 20;
    const side = r() < 0.5 ? -1 : 1;
    const c = (r() < 0.5)
      ? makeCar(scene, 'police', kx + 3 * side, pz + side * along, side > 0 ? 0 : Math.PI, 0)
      : makeCar(scene, 'police', px + side * along, kz - 3 * side, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
    c.x = Math.max(-EDGE + 8, Math.min(EDGE - 8, c.x));
    c.z = Math.max(-EDGE + 8, Math.min(EDGE - 8, c.z));
    list.push(c);
    sync(c);
  }
}
