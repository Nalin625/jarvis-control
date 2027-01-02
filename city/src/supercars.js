// Supercars: five designs, each modelled in Blender (city/tools/make_supercars.py) and baked into
// city/src/meshes/supercars.js. A design has two levels of detail: hi (near the player) and lo (far away). Each level is
// one geometry with seven material groups (paint, glass, tyre, rim, trim, lamp, tail light). Every car of a design shares
// the same two geometries; vehicles.js picks which one to draw.
import * as THREE from 'three';
import { SUPERCAR_MESHES } from './meshes/supercars.js';

// top and acc: top speed (m/s) and how hard it pulls away. cruise: how fast it drives as traffic (m/s).
export const SUPERCARS = [
  { name: 'Veloce Ardent', top: 40, acc: 26, cruise: 15 },
  { name: 'Solano Tempest', top: 42, acc: 24, cruise: 16 },
  { name: 'Kestrel Mk9', top: 44, acc: 28, cruise: 17 },
  { name: 'Orion Apex', top: 38, acc: 22, cruise: 14 },
  { name: 'Nerva S1', top: 46, acc: 30, cruise: 18 },
  { name: 'Vortice Sagitta', top: 48, acc: 30, cruise: 18, paint: 0x9ca5b0 },   // silver, as in the photos (black bonnet, nose and roof)
];

const POS_SCALE = 8192;   // positions are int16 in 1/8192 m (see make_supercars.py)
const NRM_SCALE = 127;    // normals are int8 in 1/127

function bytes(s) {
  const bin = atob(s);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

// { hi, lo } geometries per design, built on first use; the groups are in the order of the material array in vehicles.js
const cache = new Map();
export function supercarGeometry(d) {
  if (!cache.has(d.name)) {
    const m = SUPERCAR_MESHES[d.name];
    cache.set(d.name, { hi: build(m.hi), lo: build(m.lo) });
  }
  return cache.get(d.name);
}

function build(parts) {
  let total = 0;
  for (const p of parts) total += p.n;
  const pos = new Float32Array(total * 3), nrm = new Float32Array(total * 3), uv = new Float32Array(total * 2);
  const idx = [], groups = [];
  let base = 0;
  for (const p of parts) {
    const P = new Int16Array(bytes(p.p).buffer), N = new Int8Array(bytes(p.m).buffer), I = new Uint16Array(bytes(p.i).buffer);
    for (let k = 0; k < p.n; k++) {
      const o = base + k;
      const x = P[k * 3] / POS_SCALE, y = P[k * 3 + 1] / POS_SCALE, z = P[k * 3 + 2] / POS_SCALE;
      pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z;
      let nx = N[k * 3] / NRM_SCALE, ny = N[k * 3 + 1] / NRM_SCALE, nz = N[k * 3 + 2] / NRM_SCALE;
      const len = Math.hypot(nx, ny, nz) || 1;
      nrm[o * 3] = nx / len; nrm[o * 3 + 1] = ny / len; nrm[o * 3 + 2] = nz / len;
      uv[o * 2] = (x + z) * 0.8;   // a planar mapping for the paint and trim textures
      uv[o * 2 + 1] = y * 0.8;
    }
    const start = idx.length;
    for (let k = 0; k < I.length; k++) idx.push(I[k] + base);
    groups.push({ start, count: I.length, material: p.g });
    base += p.n;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  for (const gr of groups) g.addGroup(gr.start, gr.count, gr.material);
  g.computeBoundingSphere();
  return g;
}
