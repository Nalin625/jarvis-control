// Ground detail that is not grass: rocks on the open ground beyond the city and by the lawns, bushes on the lawns and
// verges, and hedges along the lawns' edges where they meet a path. Each is a Blender shape (meshes/generated.js), placed
// on seeded random picks that keep off buildings, trees and roads. The density map from grass.js says where the ground is
// grass, so a rock never lands on a road or a pavement. The instances are grouped in 60 m cells, so the cells out of view
// are not drawn.
import * as THREE from 'three';
import { groundY, rng } from './layout.js';
import { meshGeometry } from './meshes/decode.js';
import { coverAt, lawnAreas } from './grass.js';

const ROCKS = 230, BUSHES = 190;
const CELL_M = 60;
const ROCK_COLS = ['#8b867e', '#777069', '#9a9287', '#6e7068'];
const BUSH_COLS = ['#2f7d3a', '#3d8a3f', '#2a6e34', '#4a9a3e', '#356f36'];
const HEDGE_COLS = ['#2e6b30', '#3a7a36', '#285e2c'];
const UP = new THREE.Vector3(0, 1, 0);
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
const _m = new THREE.Matrix4(), _c = new THREE.Color();

// one instanced mesh per 60 m cell for each kind, so the cells beyond the camera are culled
function scatter(scene, geo, mat, items, shadow) {
  const cells = new Map();
  for (const it of items) {
    const k = Math.floor(it.x / CELL_M) + ',' + Math.floor(it.z / CELL_M);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(it);
  }
  for (const list of cells.values()) {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((it, n) => {
      _q.setFromAxisAngle(UP, it.yaw);
      _p.set(it.x, it.y, it.z);
      _s.set(it.sx, it.sy, it.sz);
      m.setMatrixAt(n, _m.compose(_p, _q, _s));
      _c.set(it.hue).multiplyScalar(it.br);
      m.setColorAt(n, _c);
    });
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    m.castShadow = shadow;
    m.receiveShadow = true;
    scene.add(m);
  }
}

export function buildFlora(scene, { solids = [], trees = [], half = 600 } = {}) {
  const R = rng(4242);
  // is anything solid within m of (x, z)? a rotated box has a and (cx, cz, hu, hv); an axis box has x0..z1
  const solidNear = (x, z, m) => {
    for (const s of solids) {
      if (s.a !== undefined) {
        const dx = x - s.cx, dz = z - s.cz, c = Math.cos(s.a), sn = Math.sin(s.a);
        const u = dx * c + dz * sn, v = -dx * sn + dz * c;
        if (Math.abs(u) < s.hu + m && Math.abs(v) < s.hv + m) return true;
      } else if (x > s.x0 - m && x < s.x1 + m && z > s.z0 - m && z < s.z1 + m) return true;
    }
    return false;
  };
  const treeNear = (x, z, m) => trees.some((t) => Math.hypot(t.x - x, t.z - z) < t.r + m);
  const pick = (a) => a[Math.floor(R() * a.length)];

  // rocks: on the grass beyond the city, now and then on a lawn; never on a road, a path or a building
  const rocks = [];
  for (let tries = 0; rocks.length < ROCKS && tries < 9000; tries++) {
    const x = (R() * 2 - 1) * (half - 20), z = (R() * 2 - 1) * (half - 20);
    const c = coverAt(x, z);
    if (c < 0.5 || (c > 0.95 && R() < 0.75)) continue;
    if (solidNear(x, z, 1.5) || treeNear(x, z, 1.0)) continue;
    const s = 0.5 + 1.5 * R() * R();
    rocks.push({ x, y: groundY(x, z) - 0.2 * s, z, yaw: R() * Math.PI * 2, sx: s, sy: s * 0.8, sz: s, hue: pick(ROCK_COLS), br: 0.8 + 0.35 * R() });
  }

  // bushes: mostly on the lawns, fewer on the verges beside them
  const bushes = [];
  for (let tries = 0; bushes.length < BUSHES && tries < 9000; tries++) {
    const x = (R() * 2 - 1) * (half - 20), z = (R() * 2 - 1) * (half - 20);
    const c = coverAt(x, z);
    if (c < 0.4 || (c < 0.9 && R() < 0.6)) continue;
    if (solidNear(x, z, 1.8) || treeNear(x, z, 1.5)) continue;
    const s = 0.8 + 0.9 * R();
    bushes.push({ x, y: groundY(x, z) - 0.05, z, yaw: R() * Math.PI * 2, sx: s, sy: s * 0.9, sz: s, hue: pick(BUSH_COLS), br: 0.8 + 0.4 * R() });
  }

  // hedges: along each lawn's edge, where the outside is paved (a path or the road) and the inside is lawn, in segments of
  // about 2.4 m. The hedge sits on the lawn, 1 m deep, and its length runs along the edge.
  const hedges = [];
  for (const poly of lawnAreas()) {
    const n = poly.length;
    let cx = 0, cz = 0;
    for (const [x, z] of poly) { cx += x; cz += z; }
    cx /= n; cz /= n;
    for (let k = 0; k < n; k++) {
      const [ax, az] = poly[k], [bx, bz] = poly[(k + 1) % n];
      const ex = bx - ax, ez = bz - az, len = Math.hypot(ex, ez);
      if (len < 3) continue;
      let nx = -ez / len, nz = ex / len;                              // a normal to the edge ...
      if (((ax + bx) / 2 - cx) * nx + ((az + bz) / 2 - cz) * nz < 0) { nx = -nx; nz = -nz; }   // ... pointing out
      const segs = Math.max(1, Math.floor(len / 2.4)), seg = len / segs;
      for (let s = 0; s < segs; s++) {
        const t = (s + 0.5) / segs, px = ax + ex * t, pz = az + ez * t;
        if (coverAt(px + nx * 1.4, pz + nz * 1.4) > 0.15) continue;      // outside: paved, not grass
        if (coverAt(px - nx * 1.0, pz - nz * 1.0) < 0.9) continue;      // inside: lawn
        if (solidNear(px, pz, 1.2) || treeNear(px, pz, 1.0)) continue;
        const hx = px - nx * 0.5, hz = pz - nz * 0.5;
        hedges.push({ x: hx, y: groundY(hx, hz), z: hz, yaw: Math.atan2(-ez / len, ex / len), sx: seg / 2, sy: 1.1, sz: 0.9,
          hue: pick(HEDGE_COLS), br: 0.85 + 0.25 * R(), v: Math.floor(R() * 3) });
      }
    }
  }

  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 });
  scatter(scene, meshGeometry('rock'), rockMat, rocks, true);
  scatter(scene, meshGeometry('bush'), bushMat, bushes, true);
  // the hedges come in three shapes, so the segments along an edge do not repeat
  ['hedgeA', 'hedgeB', 'hedgeC'].forEach((name, v) => {
    scatter(scene, meshGeometry(name), hedgeMat, hedges.filter((h) => h.v === v), true);
  });
  return { rocks: rocks.length, bushes: bushes.length, hedges: hedges.length };
}
