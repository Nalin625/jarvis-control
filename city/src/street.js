// Street life: benches, litter bins and utility poles on the pavements, street name boards on the lamp posts, and fences
// round the parks. It works from the same grid as the roads (world.js), so nothing here sits in the road: pavement
// things stand 6.6 m from a road centre, between the kerb and the walking line at 8 m.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const PAVE = 6.6;          // pavement furniture, across the road from its centre line
const NAMES = ['MG Road', 'Station Road', 'Nehru Marg', 'Park Lane', 'Market Road', 'Gandhi Path',
  'Ring Road', 'Temple Street', 'Old Bazaar Road', 'Hill Road', 'Lake Road'];

// Seeded random numbers, so the street is the same every time.
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The stretches of a road between junctions, as [from, to].
function gapsOf({ STEP, ROAD_HALF, K_MIN, K_MAX }, half) {
  const out = [];
  let from = -half;
  for (let j = K_MIN; j <= K_MAX; j++) {
    const c = j * STEP;
    out.push([from, c - ROAD_HALF]);
    from = c + ROAD_HALF;
  }
  out.push([from, half]);
  return out.filter(([a, b]) => b - a > 0.5);
}

// Street name boards: a blue plate with white letters, fixed to the lamp post at a corner, facing the junction.
function nameTex(text) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#1f4f8a';
  g.fillRect(0, 0, 256, 64);
  g.strokeStyle = '#ffffff'; g.lineWidth = 4;
  g.strokeRect(6, 6, 244, 52);
  g.fillStyle = '#ffffff';
  g.font = 'bold 30px Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// The street name boards, the bins, the benches and the poles. One set per call. `trees` takes the collision circles.
export function buildStreetLife(scene, G) {
  const { STEP, ROAD_HALF, K_MIN, K_MAX, EDGE, trees } = G;
  const r = rng(6161);
  const gaps = gapsOf(G, EDGE + 10);
  const lamp = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

  // name boards at lamp corners, five junctions in six
  const boards = NAMES.map(() => []);
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) {
    const cx = i * STEP, cz = j * STEP;
    if (Math.abs(cx) > EDGE - 12 || Math.abs(cz) > EDGE - 12) continue;
    if (r() < 0.17) continue;
    const q = Math.floor(r() * 4);
    const [sx, sz] = lamp[q];
    const x = cx + sx * 9.5, z = cz + sz * 9.5;
    const name = (((i + j) % NAMES.length) + NAMES.length) % NAMES.length;
    boards[name].push([x - sx * 0.22, 5.1, z - sz * 0.22, -sx, -sz]);
  }
  boards.forEach((list, n) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 0.23),
      new THREE.MeshBasicMaterial({ map: nameTex(NAMES[n]), side: THREE.DoubleSide }), list.length);
    list.forEach(([x, y, z, dx, dz], m) => {
      const mx = new THREE.Matrix4();
      mx.lookAt(new THREE.Vector3(x + dx, y, z + dz), new THREE.Vector3(x, y, z), UP);
      mx.setPosition(x, y, z);
      mesh.setMatrixAt(m, mx);
    });
    scene.add(mesh);
  });
  // benches, bins and utility poles on the pavements. Nothing is put in front of a bus stop (the middle of a stretch
  // on every other road, where the stops are).
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.85 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x2e3338, roughness: 0.5, metalness: 0.5 });
  const pole = new THREE.MeshStandardMaterial({ color: 0x5a3f2a, roughness: 0.9 });
  const binMats = [new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ color: 0x6d747b, roughness: 0.6 })];
  const binGeo = new THREE.CylinderGeometry(0.27, 0.24, 0.9, 24);
  // the small boxes (bench parts, pole crossarms) are collected per material and drawn as one instanced mesh each
  const partsBy = new Map();
  const part = (x0, x1, y0, y1, z0, z1, mat) => {
    if (!partsBy.has(mat)) partsBy.set(mat, []);
    partsBy.get(mat).push(new THREE.Matrix4().compose(
      new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), new THREE.Quaternion(),
      new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0)));
  };
  const bench = (x, z, alongZ, sd) => {
    if (alongZ) {
      part(x - 0.28, x + 0.28, 0.42, 0.48, z - 0.8, z + 0.8, wood);
      for (const dx of [-0.22, 0.22]) for (const dz of [-0.7, 0.7]) part(x + dx - 0.03, x + dx + 0.03, 0, 0.42, z + dz - 0.03, z + dz + 0.03, iron);
      const bx = sd > 0 ? [x + 0.2, x + 0.26] : [x - 0.26, x - 0.2];
      part(bx[0], bx[1], 0.48, 0.95, z - 0.8, z + 0.8, wood);
      for (const dz of [-0.7, 0.7]) trees.push({ x, z: z + dz, r: 0.3 });
    } else {
      part(x - 0.8, x + 0.8, 0.42, 0.48, z - 0.28, z + 0.28, wood);
      for (const dz of [-0.22, 0.22]) for (const dx of [-0.7, 0.7]) part(x + dx - 0.03, x + dx + 0.03, 0, 0.42, z + dz - 0.03, z + dz + 0.03, iron);
      const bz = sd > 0 ? [z + 0.2, z + 0.26] : [z - 0.26, z - 0.2];
      part(x - 0.8, x + 0.8, 0.48, 0.95, bz[0], bz[1], wood);
      for (const dx of [-0.7, 0.7]) trees.push({ x: x + dx, z, r: 0.3 });
    }
  };
  const poleAt = (x, z, alongZ) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 9, 16), pole);
    p.position.set(x, 4.5, z); p.castShadow = true; scene.add(p);
    if (alongZ) part(x - 1.0, x + 1.0, 8.4, 8.55, z - 0.06, z + 0.06, pole);
    else part(x - 0.06, x + 0.06, 8.4, 8.55, z - 1.0, z + 1.0, pole);
    trees.push({ x, z, r: 0.2 });
  };
  const binsAt = [[], []];
  for (let k = K_MIN; k <= K_MAX; k++) {
    const c = k * STEP, busy = k % 2 === 0;
    for (const [a, b] of gaps) for (const sd of [-1, 1]) {
      for (const alongZ of [true, false]) {
        const x0 = alongZ ? c + sd * PAVE : a, z0 = alongZ ? a : c + sd * PAVE;
        if (r() < 0.5) {                                           // a bench, away from a bus stop
          const along = a + 4 + r() * (b - a - 8), mid = (a + b) / 2;
          if (!(busy && Math.abs(along - mid) < 5)) {
            if (alongZ) bench(x0, along, true, sd); else bench(along, z0, false, sd);
          }
        }
        if (r() < 0.35) {                                          // a bin
          const along = a + 3 + r() * (b - a - 6);
          if (!(busy && Math.abs(along - (a + b) / 2) < 5)) {
            const bx = alongZ ? x0 : along, bz = alongZ ? along : z0;
            binsAt[Math.floor(r() * 2)].push([bx, bz]);
            trees.push({ x: bx, z: bz, r: 0.3 });
          }
        }
      }
      if (r() < 0.12) {                                            // a utility pole on the pavement
        const along = a + 6 + r() * (b - a - 12);
        poleAt(c + sd * 6.5, along, true);
      }
    }
  }
  binsAt.forEach((list, n) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(binGeo, binMats[n], list.length);
    list.forEach(([x, z], m) => {
      const mx = new THREE.Matrix4().makeTranslation(x, 0.45, z);
      mesh.setMatrixAt(m, mx);
    });
    mesh.castShadow = true;
    scene.add(mesh);
  });
  partsBy.forEach((list, mat) => {
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length);
    list.forEach((mx, m) => mesh.setMatrixAt(m, mx));
    mesh.castShadow = true;
    scene.add(mesh);
  });
}

// A fence round a park: low iron railings on all four sides, with a 6 m gap in the middle of each side for the gate.
// The fence is solid (walkers and cars cannot go through it), and the gaps are where people go in.
export function parkFence(scene, x0, x1, z0, z1, solids) {
  const iron = new THREE.MeshStandardMaterial({ color: 0x2e3338, roughness: 0.5, metalness: 0.5 });
  const H = 1.0, T = 0.12;
  const run = (ax0, ax1, az0, az1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(ax1 - ax0, H, az1 - az0), iron);
    m.position.set((ax0 + ax1) / 2, H / 2, (az0 + az1) / 2);
    m.castShadow = true;
    scene.add(m);
    solids.push({ x0: ax0, x1: ax1, z0: az0, z1: az1, h: H });
  };
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, g = 3;
  run(x0, mx - g, z0 - T / 2, z0 + T / 2); run(mx + g, x1, z0 - T / 2, z0 + T / 2);   // the two sides across x
  run(x0, mx - g, z1 - T / 2, z1 + T / 2); run(mx + g, x1, z1 - T / 2, z1 + T / 2);
  run(x0 - T / 2, x0 + T / 2, z0, mz - g); run(x0 - T / 2, x0 + T / 2, mz + g, z1);   // the two sides across z
  run(x1 - T / 2, x1 + T / 2, z0, mz - g); run(x1 - T / 2, x1 + T / 2, mz + g, z1);
}
