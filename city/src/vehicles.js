// Cars: the player's car (physics), parked cars to steal, traffic on the roads, and police cars that chase.
// Heading h: the car's forward direction is (sin h, cos h). Turning right means h goes DOWN.
// Traffic and police run on the road graph (layout.js): a road car is at arc length s along a road piece, moving
// in direction dir (+1 = from the piece's start to its end, -1 back). Traffic keeps to the left of its direction.
import * as THREE from 'three';
import { pushOut, solids, rng, WORLD } from './world.js';
import { groundY } from './layout.js';

const MAX_SPEED = 26, MAX_REVERSE = 8;
const BODY = 1.8;            // collision radius of a car, in metres
const LANE = 2.8;            // a car's offset from the road centre line
const COLOURS = [0xc0392b, 0x2471a3, 0xf1c40f, 0x1e8449, 0x7d3c98, 0xdfe6e9, 0x2c3e50, 0xe67e22];

const paint = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.34, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.1 });
const glass = new THREE.MeshStandardMaterial({ color: 0x1d2f3a, roughness: 0.08, metalness: 0.6 });
const tyre = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
const rim = new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.3, metalness: 0.8 });
const lamp = new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xfff0a0, emissiveIntensity: 1.6 });
const tail = new THREE.MeshStandardMaterial({ color: 0x7a0c0c, emissive: 0xff2020, emissiveIntensity: 1.1 });
const trim = new THREE.MeshStandardMaterial({ color: 0x202020, roughness: 0.7 });

// The car's shapes are built once and shared by every car. Each part is a rounded side profile pushed out to a
// width, so the car has no square corners. The car runs along z (nose at +z), up along y, and across along x.
let carShapes = null;
function extrudeAcross(shape, width, bevel) {
  // ExtrudeGeometry grows the outline by the bevel, so the depth is the width minus both bevels
  const depth = width - 2 * bevel;
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 4, curveSegments: 12 });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(-Math.PI / 2);
  return geo;
}
function carGeometry() {
  if (carShapes) return carShapes;
  // the body: a low, long side profile with a rounded nose and tail
  const side = new THREE.Shape();
  side.moveTo(-2.1, 0.36);
  side.lineTo(-2.1, 0.72);
  side.quadraticCurveTo(-2.1, 0.98, -1.8, 1.0);
  side.lineTo(1.55, 1.0);
  side.quadraticCurveTo(2.1, 0.94, 2.1, 0.62);
  side.lineTo(2.1, 0.36);
  side.quadraticCurveTo(2.1, 0.22, 1.96, 0.22);
  side.lineTo(-1.96, 0.22);
  side.quadraticCurveTo(-2.1, 0.22, -2.1, 0.36);
  // the cabin: a tapered greenhouse, glass on the sides and coloured pillars and roof
  const cab = new THREE.Shape();
  cab.moveTo(-1.25, 0.94);
  cab.quadraticCurveTo(-0.95, 1.5, -0.5, 1.52);
  cab.lineTo(0.45, 1.52);
  cab.quadraticCurveTo(0.95, 1.48, 1.22, 0.94);
  cab.lineTo(-1.25, 0.94);
  carShapes = {
    body: extrudeAcross(side, 1.9, 0.08),
    cabin: extrudeAcross(cab, 1.6, 0.08),
    tyre: (() => { const t = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24); t.rotateZ(Math.PI / 2); return t; })(),
    rim: (() => { const r = new THREE.CylinderGeometry(0.22, 0.22, 0.32, 18); r.rotateZ(Math.PI / 2); return r; })(),
    bumper: (() => { const b = new THREE.CapsuleGeometry(0.11, 1.5, 4, 10); b.rotateZ(Math.PI / 2); return b; })(),
    bar: (() => { const b = new THREE.CapsuleGeometry(0.1, 0.9, 4, 10); b.rotateZ(Math.PI / 2); return b; })(),
    dome: new THREE.SphereGeometry(0.15, 14, 10),
  };
  return carShapes;
}

export function makeCarMesh(colour, police) {
  const S = carGeometry();
  const g = new THREE.Group();
  const add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = true; o.receiveShadow = true;
    g.add(o);
    return o;
  };
  const paintMat = paint(colour);
  add(S.body, paintMat, 0, 0, 0);                              // body (painted)
  add(S.cabin, [glass, paintMat], 0, 0, 0);                    // cabin: glass sides, painted pillars and roof
  for (const x of [-0.95, 0.95]) for (const z of [-1.3, 1.3]) {
    add(S.tyre, tyre, x, 0.4, z);
    add(S.rim, rim, x, 0.4, z);
  }
  add(S.bumper, trim, 0, 0.36, 2.12);                          // bumpers: rounded rubber
  add(S.bumper, trim, 0, 0.36, -2.12);
  add(S.dome, trim, -0.98, 1.02, 0.5, 0.6, 0.8, 1.3);          // side mirrors
  add(S.dome, trim, 0.98, 1.02, 0.5, 0.6, 0.8, 1.3);
  add(S.dome, lamp, -0.62, 0.7, 2.1, 2.0, 0.6, 0.45);          // headlights
  add(S.dome, lamp, 0.62, 0.7, 2.1, 2.0, 0.6, 0.45);
  add(S.dome, tail, -0.62, 0.74, -2.1, 2.0, 0.6, 0.45);        // tail lights
  add(S.dome, tail, 0.62, 0.74, -2.1, 2.0, 0.6, 0.45);
  if (police) {
    add(S.bar, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }), 0, 1.6, -0.1);
    const red = add(S.dome, new THREE.MeshBasicMaterial({ color: 0xff2b2b }), -0.35, 1.68, -0.1, 1.2, 0.8, 1.2);
    const blue = add(S.dome, new THREE.MeshBasicMaterial({ color: 0x2b6bff }), 0.35, 1.68, -0.1, 1.2, 0.8, 1.2);
    g.userData.lights = [red, blue];
  }
  return g;
}

// kind: 'player' | 'parked' | 'traffic' | 'police'
export function makeCar(scene, kind, x, z, h, colour) {
  const police = kind === 'police';
  const g = makeCarMesh(police ? 0x1c2833 : colour, police);
  scene.add(g);
  const car = { g, kind, x, z, h, v: 0, hp: 100, colour, fireCd: 0, stuck: 0, unstick: 0, lane: 0, flicker: 0,
    p: null, s: 0, dir: 1, cruise: 9, off: false };
  sync(car);
  return car;
}

export function sync(c) {
  c.g.position.set(c.x, groundY(c.x, c.z), c.z);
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

// Is a point inside a solid? Boxes are axis-aligned, or rotated (they have a, and hu, hv).
export function inSolid(x, z, b) {
  if (b.a === undefined) return x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1;
  const c = Math.cos(b.a), s = Math.sin(b.a), dx = x - b.cx, dz = z - b.cz;
  return Math.abs(dx * c + dz * s) < b.hu && Math.abs(-dx * s + dz * c) < b.hv;
}
// Is the straight line from (ax,az) to (bx,bz) blocked by a building? Samples along the line.
export function blocked(ax, az, bx, bz) {
  const n = 24;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    for (const b of solids) if (b.h > 1.5 && inSolid(x, z, b)) return true;
  }
  return false;
}

// Puts a road car at its place on its piece: in its lane, facing the way it goes.
function placeOnRoad(c) {
  const q = WORLD.L.pointOn(c.p, c.s);
  const off = LANE * c.dir;
  const nx = -q.tz * off, nz = q.tx * off;
  c.x = q.x + nx; c.z = q.z + nz;
  c.h = Math.atan2(q.tx * c.dir, q.tz * c.dir);
}

// Moves a road car along its piece by `dist` metres, and across junctions when it reaches one.
// At a junction it takes a random exit, or, when `goal` is given, the exit that brings it closest to the goal.
function advance(c, dist, rand, goal) {
  const L = WORLD.L;
  c.s += c.dir * dist;
  for (let guard = 0; guard < 4 && (c.s > c.p.len || c.s < 0); guard++) {
    const end = c.s > c.p.len ? 1 : -1;
    const over = end > 0 ? c.s - c.p.len : -c.s;
    const node = end > 0 ? c.p.b : c.p.a;
    const opts = L.nodes[node].out.filter((id) => id !== c.p.id);
    if (!opts.length) {
      // a dead end: turn back the way it came
      c.dir = -c.dir;
      c.s = end > 0 ? c.p.len - over : over;
      continue;
    }
    let pick = opts[Math.floor(rand() * opts.length)];
    if (goal) {
      let best = Infinity;
      for (const id of opts) {
        const pc = L.pieces[id];
        const far = pc.a === node ? L.nodes[pc.b] : L.nodes[pc.a];
        const d = Math.hypot(far.x - goal.x, far.z - goal.z);
        if (d < best) { best = d; pick = id; }
      }
    }
    const np = L.pieces[pick];
    const nd = np.a === node ? 1 : -1;
    c.p = np; c.dir = nd;
    c.s = nd > 0 ? over : np.len - over;
  }
  c.s = Math.max(0, Math.min(c.p.len, c.s));
  placeOnRoad(c);
}

// Traffic: drives along its lane, slows for a car just ahead on the same road, and turns at junctions at random.
export function driveTraffic(c, dt, others, rand) {
  let ahead = false;
  for (const o of others) {
    if (o === c || o.p !== c.p || o.dir !== c.dir) continue;
    const gap = (o.s - c.s) * c.dir;
    if (gap > 0 && gap < 9) { ahead = true; break; }
  }
  const target = ahead ? 0 : c.cruise;
  c.v += Math.max(-10 * dt, Math.min(10 * dt, target - c.v));
  advance(c, c.v * dt, rand, null);
}

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// Police: drive straight at the player when they can see them (within 34 m, with no building between).
// Otherwise follow the roads, taking the exit that brings them closest to the player.
// Returns { shoot, d }: shoot is true when they have the player in sight.
export function policeStep(c, dt, px, pz, rand) {
  const dx = px - c.x, dz = pz - c.z, d = Math.hypot(dx, dz);
  const sees = d < 34 && !blocked(c.x, c.z, px, pz);
  if (sees) {
    // straight at the player, off the road if need be; buildings still stop them
    c.off = true;
    const want = Math.atan2(dx, dz);
    const diff = wrap(want - c.h);
    c.h += Math.max(-2.5 * dt, Math.min(2.5 * dt, diff));
    const v = d > 10 ? 14 : 0;
    c.v = v;
    c.x += Math.sin(c.h) * v * dt;
    c.z += Math.cos(c.h) * v * dt;
    const p = { x: c.x, z: c.z };
    if (pushOut(p, BODY, 0)) { c.x = p.x; c.z = p.z; }
    return { shoot: d < 34, d };
  }
  if (c.off || !c.p) {
    // back onto the nearest road, going the way it is facing
    const nr = WORLD.L.nearestRoad(c.x, c.z);
    c.p = nr.piece; c.s = nr.s; c.off = false;
    const q = WORLD.L.pointOn(c.p, c.s);
    c.dir = (q.tx * Math.sin(c.h) + q.tz * Math.cos(c.h)) >= 0 ? 1 : -1;
  }
  c.cruise = 15;
  c.v += Math.max(-12 * dt, Math.min(12 * dt, c.cruise - c.v));
  advance(c, c.v * dt, rand, { x: px, z: pz });
  return { shoot: false, d };
}

// Spawns road cars: traffic on random roads, away from the player.
export function spawnTraffic(scene, n, list, px, pz, rand) {
  const L = WORLD.L;
  for (let i = 0; i < n; i++) {
    const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
    const s = rand() * pc.len;
    const q = L.pointOn(pc, s);
    if (Math.hypot(q.x - px, q.z - pz) < 60) continue;
    const c = makeCar(scene, 'traffic', q.x, q.z, 0, COLOURS[Math.floor(rand() * COLOURS.length)]);
    c.p = pc; c.s = s; c.dir = rand() < 0.5 ? 1 : -1; c.cruise = 7 + rand() * 5;
    placeOnRoad(c); sync(c);
    list.push(c);
  }
}

// Spawns police cars on the roads 60 to 80 m from the player, heading for them.
export function spawnPolice(scene, px, pz, n, list, rand) {
  const L = WORLD.L;
  let tries = 0;
  for (let i = list.filter((c) => c.kind === 'police').length; i < n && tries < 400; tries++) {
    const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
    const s = rand() * pc.len;
    const q = L.pointOn(pc, s);
    const d = Math.hypot(q.x - px, q.z - pz);
    if (d < 60 || d > 80) continue;
    const c = makeCar(scene, 'police', q.x, q.z, 0, 0);
    c.p = pc; c.s = s;
    // face the player along the road
    const toward = (px - q.x) * q.tx + (pz - q.z) * q.tz;
    c.dir = toward >= 0 ? 1 : -1;
    c.cruise = 15;
    placeOnRoad(c); sync(c);
    list.push(c);
    i++;
  }
}

// Parked cars: on the kerb side of a road, facing along it, not on a junction.
export function spawnParked(scene, n, list, rand) {
  const L = WORLD.L;
  for (let i = 0, tries = 0; i < n && tries < 2000; tries++) {
    const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
    if (pc.len < 30) continue;
    const s = 12 + rand() * (pc.len - 24);
    const q = L.pointOn(pc, s);
    const side = rand() < 0.5 ? 1 : -1;
    const off = side * (pc.w / 2 - 1.8);
    const x = q.x - q.tz * off, z = q.z + q.tx * off;
    const c = makeCar(scene, 'parked', x, z, Math.atan2(q.tx, q.tz) + (rand() < 0.5 ? 0 : Math.PI), COLOURS[Math.floor(rand() * COLOURS.length)]);
    list.push(c);
    i++;
  }
}
