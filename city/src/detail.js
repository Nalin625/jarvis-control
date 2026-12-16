// Visual detail along the streets and on the roofs, all without collisions: bins and hoardings on the pavements,
// rolled-down shutters on some shopfronts, satellite dishes, antennas, solar water heaters, drum tanks and terrace
// railings on the flat roofs, and wear on the ground: grime at the kerbs, repair patches on the road, and paving slabs
// of different tints on the pavements. Each part draws from its own seeded random source, so nothing else changes.
import * as THREE from 'three';
import { groundY, rng } from './layout.js';

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
const EULER = new THREE.Euler(), QUAT = new THREE.Quaternion(), MAT = new THREE.Matrix4();
const POS = new THREE.Vector3(), SCALE = new THREE.Vector3(), COL = new THREE.Color();
const LIFT = 0.045;   // flat marks sit this far above the ground, clear of the road (0.03) and the terrain's own rounding

// a lot's frame, as in world.js: lot-local (u, v) to world (x, z)
function W(lot, u, v) {
  return { x: lot.wx + u * Math.cos(lot.a) - v * Math.sin(lot.a), z: lot.wz + u * Math.sin(lot.a) + v * Math.cos(lot.a) };
}

// one instanced mesh of unit geometry. Each item: p = [x, y, z] its centre, s = [sx, sy, sz], turn and tilt in radians, c = colour
function instanced(scene, geo, items, name) {
  if (!items.length) return;
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 });
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  items.forEach((it, n) => {
    EULER.set(it.tilt || 0, it.turn || 0, 0, 'YXZ');
    QUAT.setFromEuler(EULER);
    MAT.compose(POS.set(it.p[0], it.p[1], it.p[2]), QUAT, SCALE.set(it.s[0], it.s[1], it.s[2]));
    mesh.setMatrixAt(n, MAT);
    mesh.setColorAt(n, COL.set(it.c));
  });
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
}

// ---- roofs ------------------------------------------------------------------------------------------------------
// roofs: [{ lot, y }] for each flat roof, y its height. Each roof gets some of these, by chance.
export function buildRooftopClutter(scene, roofs) {
  const R = rng(7717);
  const boxes = [], drums = [], dishes = [];
  const pick = (a) => a[Math.floor(R() * a.length)];
  for (const { lot, y } of roofs) {
    const { hu, hv } = lot;
    const turn = -lot.a;                                          // aligned with the lot's own axes
    const spot = (m) => W(lot, (R() * 2 - 1) * (hu - m), (R() * 2 - 1) * (hv - m));
    if (hu > 4 && hv > 4 && R() < 0.4) {                           // an antenna: a tall mast with two crossbars
      const w = spot(2.5);
      boxes.push({ p: [w.x, y + 3.5, w.z], s: [0.16, 7, 0.16], c: 0xbfc5cb });
      boxes.push({ p: [w.x, y + 6.0, w.z], turn: turn + 0.4, s: [2.4, 0.08, 0.08], c: 0x8a9298 });
      boxes.push({ p: [w.x, y + 4.8, w.z], turn: turn + 0.4, s: [1.7, 0.08, 0.08], c: 0x8a9298 });
    }
    if (R() < 0.4) {                                               // a satellite dish on a mast
      const w = spot(2.5);
      boxes.push({ p: [w.x, y + 0.8, w.z], s: [0.12, 1.6, 0.12], c: 0x9aa0a6 });
      dishes.push({ p: [w.x, y + 1.9, w.z], turn: R() * Math.PI * 2, tilt: -0.9, s: [0.8, 0.07, 0.8], c: 0xe9ecef });
    }
    if (R() < 0.3) {                                               // a solar water heater: a black panel on a steel stand
      const w = spot(3);
      boxes.push({ p: [w.x, y + 0.4, w.z], turn, s: [2.4, 0.8, 1.4], c: 0x6f747a });
      boxes.push({ p: [w.x, y + 1.4, w.z], turn, tilt: 0.5, s: [2.6, 0.1, 1.4], c: 0x1c2a36 });
    }
    if (R() < 0.35) {                                              // a drum water heater on a stand: white, blue or black
      const w = spot(2.5);
      boxes.push({ p: [w.x, y + 0.35, w.z], turn, s: [1.3, 0.7, 1.3], c: 0x5b6168 });
      drums.push({ p: [w.x, y + 1.35, w.z], s: [0.7, 1.3, 0.7], c: pick([0xf3f3f1, 0x3f78b8, 0x2b2f34]) });
    }
    if (R() < 0.3) {                                               // a railing along one side, 1.2 m in from the edge
      const along = R() < 0.5;
      const len = Math.min(8, 2 * (along ? hv : hu) - 3);
      if (len > 2) {
        const side = R() < 0.5 ? -1 : 1, off = R() * 2 - 1;
        const u = along ? side * (hu - 1.2) : off * (hu - len / 2 - 0.5);
        const v = along ? off * (hv - len / 2 - 0.5) : side * (hv - 1.2);
        const w = W(lot, u, v);
        boxes.push({ p: [w.x, y + 0.475, w.z], turn, s: along ? [0.05, 0.95, len] : [len, 0.95, 0.05], c: 0xdfe3e6 });
      }
    }
  }
  instanced(scene, BOX, boxes, 'roof-clutter');
  instanced(scene, CYL, drums, 'roof-drums');
  instanced(scene, CYL, dishes, 'roof-dishes');
}

// ---- streets ----------------------------------------------------------------------------------------------------
// shops: [{ lot, u, w, base }] the shopfronts of apartment blocks. L is the road layout (pieces, pointOn).
export function buildStreetClutter(scene, L, shops) {
  const R = rng(8128);
  const bins = [], boards = [], shutters = [];
  const BIN = [0x2e7d32, 0x6d747b, 0x1e5aa8], BOARD = [0xf2c230, 0x2a6fb0, 0xe8e4da], SHUTTER = [0xb9bec3, 0xa9b0b6, 0xc9c2b0];
  for (const pc of L.pieces) {
    if (pc.len < 30) continue;
    const hw = pc.w / 2;
    for (let k = 0; k < Math.floor(pc.len / 40); k++) {
      const s = 12 + R() * (pc.len - 24), side = R() < 0.5 ? -1 : 1;
      const p = L.pointOn(pc, s);
      const nx = -p.tz * side, nz = p.tx * side;                  // out from the road, onto the pavement
      const r = R();
      if (r < 0.5) {                                               // a litter bin, close to the kerb
        const x = p.x + nx * (hw + 1.1), z = p.z + nz * (hw + 1.1);
        bins.push({ p: [x, groundY(x, z) + 0.55, z], s: [0.34, 1.1, 0.34], c: BIN[Math.floor(R() * BIN.length)] });
      } else if (r < 0.72) {                                       // a hoarding on the pavement, running along the road
        const x = p.x + nx * (hw + 3.4), z = p.z + nz * (hw + 3.4);
        boards.push({ p: [x, groundY(x, z) + 1.4, z], turn: Math.atan2(-p.tz, p.tx), s: [4.5, 2.8, 0.12], c: BOARD[Math.floor(R() * BOARD.length)] });
      }
    }
  }
  for (const s of shops) {                                         // some shopfronts have their shutter rolled down
    if (R() > 0.4) continue;
    const w = W(s.lot, s.u, -s.lot.hv - 0.16);
    shutters.push({ p: [w.x, s.base + 1.1, w.z], turn: -s.lot.a, s: [s.w, 2.2, 0.12], c: SHUTTER[Math.floor(R() * SHUTTER.length)] });
  }
  instanced(scene, CYL, bins, 'street-bins');
  instanced(scene, BOX, boards, 'street-hoardings');
  instanced(scene, BOX, shutters, 'shop-shutters');
}

// ---- ground -----------------------------------------------------------------------------------------------------
// Flat coloured shapes with an alpha per corner, drawn as one mesh.
class Wash {
  constructor() { this.p = []; this.c = []; this.i = []; }
  // a convex shape: points [x, y, z], one colour, one alpha per point
  shape(pts, rgb, alphas) {
    const b = this.p.length / 3;
    pts.forEach((q, k) => { this.p.push(q[0], q[1], q[2]); this.c.push(rgb[0], rgb[1], rgb[2], alphas[k]); });
    for (let k = 1; k + 1 < pts.length; k++) this.i.push(b, b + k, b + k + 1);
  }
  mesh(scene) {
    if (!this.i.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 4));
    g.setIndex(this.i);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    }));
    m.renderOrder = 2;
    scene.add(m);
  }
}

// the ground point at distance s along piece pc, o metres out from its centre line on the given side (+1 or -1)
function sideAt(L, pc, s, side, o) {
  const q = L.pointOn(pc, s);
  const x = q.x - q.tz * side * o, z = q.z + q.tx * side * o;
  return [x, groundY(x, z) + LIFT, z];
}

// grime along each kerb, dark repair patches on the road, and paving slabs of different tints on the pavements
export function buildGroundWear(scene, L) {
  const R = rng(9009);
  const wash = new Wash();
  const SLAB = [0x7d7262, 0xc9c3b4, 0x5e6670];
  for (const pc of L.pieces) {
    const hw = pc.w / 2;
    for (const side of [1, -1]) {
      // grime: a band on the road beside the kerb, darkest at the kerb
      const n = Math.max(2, Math.ceil(pc.len / 3));
      for (let i = 0; i < n; i++) {
        const a = pc.len * i / n, b = pc.len * (i + 1) / n;
        wash.shape([sideAt(L, pc, a, side, hw - 0.45), sideAt(L, pc, a, side, hw - 0.02),
          sideAt(L, pc, b, side, hw - 0.02), sideAt(L, pc, b, side, hw - 0.45)], [0.1, 0.1, 0.12], [0, 0.35, 0.35, 0]);
      }
      // paving slabs: 2.4 m long, 1.2 m across, each a tint of its own, some left out
      for (let s = 2; s < pc.len - 4.8; s += 2.4) {
        if (R() < 0.35) continue;
        const tint = SLAB[Math.floor(R() * SLAB.length)], alpha = 0.16 + R() * 0.08;
        wash.shape([sideAt(L, pc, s, side, hw + 0.5), sideAt(L, pc, s, side, hw + 1.7),
          sideAt(L, pc, s + 2.4, side, hw + 1.7), sideAt(L, pc, s + 2.4, side, hw + 0.5)],
          [((tint >> 16) & 255) / 255, ((tint >> 8) & 255) / 255, (tint & 255) / 255], [alpha, alpha, alpha, alpha]);
      }
    }
    // repair patches on the tarmac: a dark ellipse, a few per 35 m
    for (let k = 0; k < Math.floor(pc.len / 35); k++) {
      const s = R() * pc.len, o = (R() * 2 - 1) * (hw - 2.2);
      const rl = 1.2 + R() * 1.6, rw = 0.9 + R() * 1.1;
      const q = L.pointOn(pc, s);
      const pts = [];
      for (let j = 0; j < 10; j++) {
        const th = (j / 10) * Math.PI * 2;
        const along = Math.cos(th) * rl, across = Math.sin(th) * rw + o;
        const x = q.x + q.tx * along - q.tz * across, z = q.z + q.tz * along + q.tx * across;
        pts.push([x, groundY(x, z) + LIFT, z]);
      }
      wash.shape(pts, [0.12, 0.12, 0.13], pts.map(() => 0.22));
    }
  }
  wash.mesh(scene);
}
