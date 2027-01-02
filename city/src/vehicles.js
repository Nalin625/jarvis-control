// Cars: the player's car (physics), parked cars to steal, traffic on the roads, and police cars that chase.
// Heading h: the car's forward direction is (sin h, cos h). Turning right means h goes DOWN.
// Traffic and police run on the road graph (layout.js): a road car is at arc length s along a road piece, moving
// in direction dir (+1 = from the piece's start to its end, -1 back). Traffic keeps to the left of its direction.
import * as THREE from 'three';
import { pushOut, solids, rng, WORLD, LIGHT } from './world.js';
import { groundY } from './layout.js';
import { contactBlob } from './contact.js';
import { paintGrain, paintNormal, paintRough, glassSheen, rimSpokes, rimMetal, treadNormal, lensGlow, applyPbr } from './surfaces.js';
import { SUPERCARS, supercarGeometry } from './supercars.js';
import { superGlass, superTyre, superRim, superTrim } from './supermats.js';

const MAX_SPEED = 26, MAX_REVERSE = 8;
const BODY = 1.8;            // collision radius of a car, in metres
const LANE = 2.8;            // a car's offset from the road centre line
const COLOURS = [0xc0392b, 0x2471a3, 0xf1c40f, 0x1e8449, 0x7d3c98, 0xdfe6e9, 0x2c3e50, 0xe67e22];

const paint = (c) => new THREE.MeshPhysicalMaterial({ color: c, map: paintGrain(), normalMap: paintNormal(), normalScale: new THREE.Vector2(0.3, 0.3),
  roughnessMap: paintRough(), roughness: 0.34, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.1 });
const glass = new THREE.MeshStandardMaterial({ color: 0x3a5566, map: glassSheen(), roughness: 0.08, metalness: 0.6 });
const tyre = new THREE.MeshStandardMaterial({ color: 0x151515, normalMap: treadNormal(), normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.9 });
const rim = new THREE.MeshStandardMaterial({ color: 0xb8bec6, map: rimSpokes(), metalnessMap: rimMetal(), roughness: 0.3, metalness: 0.8 });
const lamp = new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xfff0a0, emissiveMap: lensGlow(), emissiveIntensity: 1.6 });
const tail = new THREE.MeshStandardMaterial({ color: 0x7a0c0c, emissive: 0xff2020, emissiveMap: lensGlow(), emissiveIntensity: 1.1 });
const trim = new THREE.MeshStandardMaterial({ color: 0x202020, roughness: 0.7 });

// The car's shapes are built once and shared by every car. Each part is a rounded side profile pushed out to a
// width, so the car has no square corners. The car runs along z (nose at +z), up along y, and across along x.
let carShapes = null;
function extrudeAcross(shape, width, bevel) {
  // ExtrudeGeometry grows the outline by the bevel, so the depth is the width minus both bevels
  const depth = width - 2 * bevel;
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 8, curveSegments: 24 });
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
    tyre: (() => { const t = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 48); t.rotateZ(Math.PI / 2); return t; })(),
    rim: (() => { const r = new THREE.CylinderGeometry(0.22, 0.22, 0.32, 36); r.rotateZ(Math.PI / 2); return r; })(),
    bumper: (() => { const b = new THREE.CapsuleGeometry(0.11, 1.5, 6, 14); b.rotateZ(Math.PI / 2); return b; })(),
    bar: (() => { const b = new THREE.CapsuleGeometry(0.1, 0.9, 6, 14); b.rotateZ(Math.PI / 2); return b; })(),
    dome: new THREE.SphereGeometry(0.15, 18, 13),
  };
  return carShapes;
}

// ---- instanced car parts --------------------------------------------------------------------------
// Every car has the same wheels, rims, bumpers, mirrors and lights. They are drawn as six instanced meshes, one per
// part, so all the cars together take six draw calls for those parts instead of about 16 per car. Each car group keeps
// only its own paint, glass and (for police) lights. drawCarParts places the shared parts every frame, from each car's
// own transform.
const CAR_CAP = 64;                       // most cars drawn at once (the game has about 30); later cars get no shared parts
const WHEELS = [[-0.95, 0.4, -1.3], [0.95, 0.4, -1.3], [-0.95, 0.4, 1.3], [0.95, 0.4, 1.3]];
const SHARED = [
  { geo: 'tyre', mat: tyre, at: WHEELS, scale: [1, 1, 1], wheel: true },
  { geo: 'rim', mat: rim, at: WHEELS, scale: [1, 1, 1], wheel: true },
  { geo: 'bumper', mat: trim, at: [[0, 0.36, 2.12], [0, 0.36, -2.12]], scale: [1, 1, 1] },              // rounded rubber bumpers
  { geo: 'dome', mat: trim, at: [[-0.98, 1.02, 0.5], [0.98, 1.02, 0.5]], scale: [0.6, 0.8, 1.3] },       // side mirrors
  { geo: 'dome', mat: lamp, at: [[-0.62, 0.7, 2.1], [0.62, 0.7, 2.1]], scale: [2.0, 0.6, 0.45] },        // headlights
  { geo: 'dome', mat: tail, at: [[-0.62, 0.74, -2.1], [0.62, 0.74, -2.1]], scale: [2.0, 0.6, 0.45] },    // tail lights
];
let shared = null;                        // the six instanced meshes, made when the first car is

function ensureCarParts(scene) {
  LIGHT.carLampMat = lamp;              // the headlights come on after dark (lighting.js)
  if (shared) return;
  const S = carGeometry();
  shared = SHARED.map((p) => {
    const mesh = new THREE.InstancedMesh(S[p.geo], p.mat, CAR_CAP * p.at.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);   // rewritten every frame
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.frustumCulled = false;           // the cars move, so the bounds of these instances are not kept up to date
    mesh.count = 0;
    scene.add(mesh);
    const local = p.at.map(([x, y, z]) => new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(...p.scale)));
    return { mesh, local, wheel: !!p.wheel };
  });
}

const _carM = new THREE.Matrix4(), _partM = new THREE.Matrix4();
// a wheel's matrix at its place on the car: turned by `steer` (about its vertical axis) and rolled by `spin` (about its axle)
const _wEul = new THREE.Euler(), _wQ = new THREE.Quaternion(), _wP = new THREE.Vector3(), _wS = new THREE.Vector3(1, 1, 1);
const _wL = new THREE.Matrix4();
function wheelLocal(at, steer, spin) {
  _wEul.set(spin, steer, 0, 'YXZ'); _wQ.setFromEuler(_wEul); _wP.set(at[0], at[1], at[2]);
  return _wL.compose(_wP, _wQ, _wS);
}

// called every frame with the car list: places each car's shared parts from that car's own transform
export function drawCarParts(list) {
  if (!shared) return;
  let n = 0;
  for (const c of list) {
    if (c.own) continue;                // supercars carry their own parts, in their own mesh
    if (n >= CAR_CAP) break;
    c.g.updateMatrix();
    _carM.copy(c.g.matrix);
    for (const p of shared) {
      const k = p.local.length;
      for (let j = 0; j < k; j++) {
        if (p.wheel && c.kind === 'player' && c.ride) {
          // the player's wheels: the front pair turns with the steering, and all four spin with the road
          _partM.multiplyMatrices(_carM, wheelLocal(WHEELS[j], j >= 2 ? -c.ride.steer * 0.45 : 0, c.ride.spin));
        } else {
          _partM.multiplyMatrices(_carM, p.local[j]);
        }
        p.mesh.setMatrixAt(n * k + j, _partM);
      }
    }
    n++;
  }
  for (const p of shared) {
    p.mesh.count = n * p.local.length;
    p.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---- supercars: long, low, glossy and quick ----------------------------------------------------------
// Their paint is a deeper candy coat than the ordinary cars'. The glass, tyres, rims, trim and lights are the same
// materials the ordinary cars use, so the shared lighting and reflections apply to them too.
// Metallic paint: a metal base (metalness 0.55) under a clear coat, so the scene's reflections show in it. The paint maps come
// from surfaces.js, which caches them, so every car shares the same textures.
const superPaint = (c) => new THREE.MeshPhysicalMaterial({ color: c, map: paintGrain(), normalMap: paintNormal(),
  normalScale: new THREE.Vector2(0.2, 0.2), roughnessMap: paintRough(), roughness: 0.28, metalness: 0.55,
  clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2 });
export const SUPER_COLOURS = [0xd7261e, 0xff7a00, 0xf2c200, 0x0f4c9c, 0x0d0d10, 0xf4f4f1, 0x0e8a5a, 0x6a1b9a, 0x00a8c6, 0x9aa3ad];

// Each supercar has a near level (hi) and a far level (lo), and only one is shown at a time (updateSuperLod).
function makeSupercarMesh(design, colour) {
  const g = new THREE.Group();
  // the material order matches the groups baked by make_supercars.py: paint, glass, tyre, rim, trim, lamp, tail light
  const mats = [superPaint(colour), superGlass, superTyre, superRim, superTrim, lamp, tail];
  const geo = supercarGeometry(design);
  const hi = new THREE.Mesh(geo.hi, mats), lo = new THREE.Mesh(geo.lo, mats);
  hi.receiveShadow = lo.receiveShadow = true;
  lo.visible = false;
  g.add(hi, lo);
  g.userData.hi = hi; g.userData.lo = lo;
  g.add(contactBlob(4.8, 2.6));
  return g;
}

// The supercars' level of detail, set each step from the player's position (distances in metres). A car within LOD_NEAR
// is drawn at hi, and one beyond it at lo; the change has a margin so a car at the edge does not flicker. Only a hi car within
// SHADOW_NEAR casts a shadow. The flag is set on each mesh: a group's castShadow does nothing.
const LOD_NEAR = 60, LOD_MARGIN = 6, SHADOW_NEAR = 50;
export function updateSuperLod(cars, px, pz) {
  for (const c of cars) {
    if (!c.own) continue;
    const hi = c.g.userData.hi, lo = c.g.userData.lo;
    if (!hi) continue;
    const d = Math.hypot(c.x - px, c.z - pz);
    const near = hi.visible ? d < LOD_NEAR + LOD_MARGIN : d < LOD_NEAR;
    if (hi.visible !== near) { hi.visible = near; lo.visible = !near; }
    hi.castShadow = near && d < SHADOW_NEAR;
  }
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
  // wheels, rims, bumpers, mirrors and lights: drawn for all cars by drawCarParts (instanced)
  if (police) {
    add(S.bar, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }), 0, 1.6, -0.1);
    const red = add(S.dome, new THREE.MeshBasicMaterial({ color: 0xff2b2b }), -0.35, 1.68, -0.1, 1.2, 0.8, 1.2);
    const blue = add(S.dome, new THREE.MeshBasicMaterial({ color: 0x2b6bff }), 0.35, 1.68, -0.1, 1.2, 0.8, 1.2);
    g.userData.lights = [red, blue];
  }
  applyPbr(g);   // the trim, bumpers and any other part without channels of its own (surfaces.js)
  g.add(contactBlob(4.6, 2.5));   // the soft shade under the car, a little longer and wider than its body (contact.js)
  return g;
}

// kind: 'player' | 'parked' | 'traffic' | 'police'. A design (from supercars.js) makes a supercar instead of an ordinary car.
export function makeCar(scene, kind, x, z, h, colour, design = null) {
  const police = kind === 'police';
  ensureCarParts(scene);
  const g = design ? makeSupercarMesh(design, colour) : makeCarMesh(police ? 0x1c2833 : colour, police);
  scene.add(g);
  const car = { g, kind, x, z, h, v: 0, hp: 100, colour, fireCd: 0, stuck: 0, unstick: 0, lane: 0, flicker: 0,
    p: null, s: 0, dir: 1, cruise: design ? design.cruise : 9, off: false,
    own: !!design, name: design ? design.name : null, top: design ? design.top : undefined, acc: design ? design.acc : undefined };
  sync(car);
  return car;
}

export function sync(c) {
  c.g.position.set(c.x, groundY(c.x, c.z), c.z);
  c.g.rotation.y = c.h;
}

// Player driving: throttle -1..1, steer -1 (left) .. 1 (right), handbrake.
export function drive(c, dt, throttle, steer, handbrake) {
  const top = c.top ?? MAX_SPEED, acc = c.acc ?? 12;   // a supercar has a higher top speed and pulls harder
  if (throttle > 0) c.v += throttle * acc * (1 - Math.max(c.v, 0) / top) * dt;
  else if (throttle < 0) {
    if (c.v > 0.5) c.v -= 16 * -throttle * dt;
    else c.v = Math.max(-MAX_REVERSE, c.v - 6 * -throttle * dt);
  } else {
    c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 3 * dt);   // coasting slows down a little
  }
  if (handbrake) c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 14 * dt);
  c.v = Math.max(-MAX_REVERSE, Math.min(top, c.v));
  // steering: grip builds up with speed, and gets lighter at top speed; reverse steers the other way
  const grip = Math.min(1, Math.abs(c.v) / 7) * (1 - 0.4 * Math.min(1, Math.abs(c.v) / top));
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

// Supercars: some are parked on the kerbs (steal one and it is much quicker than an ordinary car), and some drive the
// roads as fast traffic. Each is one of the designs in supercars.js, in a random candy colour unless the design has its own paint.
export function spawnSupercars(scene, nParked, nTraffic, list, px, pz, rand) {
  const L = WORLD.L;
  const pick = (a) => a[Math.floor(rand() * a.length)];
  let parked = 0, moving = 0;
  for (let tries = 0; (parked < nParked || moving < nTraffic) && tries < 3000; tries++) {
    const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
    if (pc.len < 30) continue;
    const s = 12 + rand() * (pc.len - 24);
    const q = L.pointOn(pc, s);
    const design = pick(SUPERCARS), colour = design.paint ?? pick(SUPER_COLOURS);
    if (parked < nParked) {
      const side = rand() < 0.5 ? 1 : -1;
      const off = side * (pc.w / 2 - 1.8);
      const x = q.x - q.tz * off, z = q.z + q.tx * off;
      list.push(makeCar(scene, 'parked', x, z, Math.atan2(q.tx, q.tz) + (rand() < 0.5 ? 0 : Math.PI), colour, design));
      parked++;
    } else {
      if (Math.hypot(q.x - px, q.z - pz) < 60) continue;
      const c = makeCar(scene, 'traffic', q.x, q.z, 0, colour, design);
      c.p = pc; c.s = s; c.dir = rand() < 0.5 ? 1 : -1;
      placeOnRoad(c); sync(c);
      list.push(c);
      moving++;
    }
  }
}
