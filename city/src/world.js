// The city: a 10 x 10 grid of blocks (600 m square). Road centre lines every 60 m, 12 m wide roads,
// sidewalks, buildings set back 10 m from each road centre, some parks, and a hospital in the middle block.
import * as THREE from 'three';

export const STEP = 60;          // distance between road centre lines
export const ROAD_HALF = 6;      // half the width of a road (12 m)
export const INSET = 10;         // buildings start this far from a road centre
export const EDGE = 296;         // invisible map edge (the player and cars are kept inside)
const K_MIN = -5, K_MAX = 5;     // road lines at x = k * STEP (and z = k * STEP)

export const HOSPITAL = { x: 30, z: 30, half: 10, h: 16 };
export const SPAWN = { x: 30, z: 46 };   // respawn point, just outside the hospital

// Seeded random number generator, so the city is the same every time.
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Everything solid. Buildings are boxes {x0,x1,z0,z1,h} (h = top height). Trees are circles {x,z,r}.
export const solids = [];
export const trees = [];

const WALL_COLOURS = [0xc9b99a, 0x8e9aa6, 0xb55a4a, 0xd9d2c3, 0x5d6b7a, 0xe0c27a, 0x7aa39b, 0xa7857a];

export function buildWorld(scene) {
  const rand = rng(20260612);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const addBox = (x0, x1, z0, z1, h, mat) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(x1 - x0, h, z1 - z0);
    m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    scene.add(m);
    return m;
  };

  const ground = new THREE.MeshLambertMaterial({ color: 0xb4b9bd });   // sidewalks
  const asphalt = new THREE.MeshLambertMaterial({ color: 0x3b3f45 });
  const paint = new THREE.MeshBasicMaterial({ color: 0xf2d24a });
  const grass = new THREE.MeshLambertMaterial({ color: 0x4f9a52 });
  const bark = new THREE.MeshLambertMaterial({ color: 0x6b4a2b });
  const leaf = new THREE.MeshLambertMaterial({ color: 0x2f7d3a });
  const wallMats = WALL_COLOURS.map((c) => new THREE.MeshLambertMaterial({ color: c }));
  const glass = new THREE.MeshLambertMaterial({ color: 0x2c4a5e });
  const white = new THREE.MeshLambertMaterial({ color: 0xf4f4f4 });
  const redMat = new THREE.MeshLambertMaterial({ color: 0xd32f2f });

  // sidewalk floor and the roads
  const span = EDGE * 2 + 20;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(span, span), ground);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  for (let k = K_MIN; k <= K_MAX; k++) {
    const c = k * STEP;
    const across = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, span), asphalt);
    across.rotation.x = -Math.PI / 2; across.position.set(c, 0.02, 0); scene.add(across);
    const along = new THREE.Mesh(new THREE.PlaneGeometry(span, ROAD_HALF * 2), asphalt);
    along.rotation.x = -Math.PI / 2; along.position.set(0, 0.02, c); scene.add(along);
    // yellow centre lines
    const lineX = new THREE.Mesh(new THREE.PlaneGeometry(0.3, span), paint);
    lineX.rotation.x = -Math.PI / 2; lineX.position.set(c, 0.03, 0); scene.add(lineX);
    const lineZ = new THREE.Mesh(new THREE.PlaneGeometry(span, 0.3), paint);
    lineZ.rotation.x = -Math.PI / 2; lineZ.position.set(0, 0.03, c); scene.add(lineZ);
  }

  // blocks: i and j run from K_MIN to K_MAX - 1, so the block spans [i*STEP, (i+1)*STEP]
  for (let i = K_MIN; i < K_MAX; i++) {
    for (let j = K_MIN; j < K_MAX; j++) {
      const x0 = i * STEP + INSET, x1 = (i + 1) * STEP - INSET;
      const z0 = j * STEP + INSET, z1 = (j + 1) * STEP - INSET;
      const isHospital = i === 0 && j === 0;
      if (isHospital) {
        const hx0 = HOSPITAL.x - HOSPITAL.half, hz0 = HOSPITAL.z - HOSPITAL.half;
        addBox(hx0, hx0 + HOSPITAL.half * 2, hz0, hz0 + HOSPITAL.half * 2, HOSPITAL.h, white);
        addBox(hx0 + 8, hx0 + 12, hz0 - 0.2, hz0 + 0.1, 3, redMat);  // red cross on the front
        solids.push({ x0: hx0, x1: hx0 + HOSPITAL.half * 2, z0: hz0, z1: hz0 + HOSPITAL.half * 2, h: HOSPITAL.h });
        continue;
      }
      if (rand() < 0.17) {
        // park: grass and trees
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), grass);
        pg.rotation.x = -Math.PI / 2; pg.position.set((x0 + x1) / 2, 0.04, (z0 + z1) / 2); scene.add(pg);
        for (let t = 0; t < 7; t++) {
          const tx = x0 + 3 + rand() * (x1 - x0 - 6), tz = z0 + 3 + rand() * (z1 - z0 - 6);
          addBox(tx - 0.2, tx + 0.2, tz - 0.2, tz + 0.2, 2.6, bark);
          const crown = new THREE.Mesh(new THREE.SphereGeometry(2.1, 8, 6), leaf);
          crown.position.set(tx, 4.2, tz); scene.add(crown);
          trees.push({ x: tx, z: tz, r: 0.5 });
        }
        continue;
      }
      // one or two buildings per block
      const parts = rand() < 0.5 ? [[x0, x1, z0, z1]] : (rand() < 0.5
        ? [[x0, x0 + (x1 - x0) / 2 - 2, z0, z1], [x0 + (x1 - x0) / 2 + 2, x1, z0, z1]]
        : [[x0, x1, z0, z0 + (z1 - z0) / 2 - 2], [x0, x1, z0 + (z1 - z0) / 2 + 2, z1]]);
      for (const [bx0, bx1, bz0, bz1] of parts) {
        const h = 8 + Math.floor(rand() * 9) * 4;          // 8 .. 40 m
        const mat = wallMats[Math.floor(rand() * wallMats.length)];
        addBox(bx0, bx1, bz0, bz1, h, mat);
        // a dark band of windows near the top, so the walls read as buildings
        addBox(bx0 - 0.05, bx1 + 0.05, bz0 - 0.05, bz1 + 0.05, 1.2, glass).position.y = h - 0.6;
        solids.push({ x0: bx0, x1: bx1, z0: bz0, z1: bz1, h });
      }
    }
  }
  return { hospital: HOSPITAL, spawn: SPAWN };
}

// Pushes a circle (p.x, p.z, radius r) out of every solid it overlaps, when the solid is taller than feetY.
// Returns true if anything was pushed. Keeps the point inside the map.
export function pushOut(p, r, feetY) {
  let hit = false;
  for (const b of solids) {
    if (feetY >= b.h) continue;
    const cx = Math.max(b.x0, Math.min(p.x, b.x1));
    const cz = Math.max(b.z0, Math.min(p.z, b.z1));
    const dx = p.x - cx, dz = p.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    hit = true;
    if (d2 > 1e-9) {
      const d = Math.sqrt(d2), k = (r - d) / d;
      p.x += dx * k; p.z += dz * k;
    } else {
      // the centre is inside the box: leave by the nearest side
      const left = p.x - b.x0, right = b.x1 - p.x, back = p.z - b.z0, front = b.z1 - p.z;
      const m = Math.min(left, right, back, front);
      if (m === left) p.x = b.x0 - r;
      else if (m === right) p.x = b.x1 + r;
      else if (m === back) p.z = b.z0 - r;
      else p.z = b.z1 + r;
    }
  }
  for (const t of trees) {
    const dx = p.x - t.x, dz = p.z - t.z, min = t.r + r;
    const d2 = dx * dx + dz * dz;
    if (d2 >= min * min || d2 < 1e-9) continue;
    const d = Math.sqrt(d2), k = (min - d) / d;
    p.x += dx * k; p.z += dz * k;
    hit = true;
  }
  p.x = Math.max(-EDGE, Math.min(EDGE, p.x));
  p.z = Math.max(-EDGE, Math.min(EDGE, p.z));
  return hit;
}

// True when a point is on a road (inside a 12 m road strip). Used for AI and for traffic lanes.
export function onRoad(x, z) {
  const nx = Math.abs(((x % STEP) + STEP + STEP / 2) % STEP - STEP / 2);   // distance to nearest x-road
  const nz = Math.abs(((z % STEP) + STEP + STEP / 2) % STEP - STEP / 2);
  return nx < ROAD_HALF || nz < ROAD_HALF;
}
