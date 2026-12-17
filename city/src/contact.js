// Contact shade: the one system that darkens where the solids meet the ground. Along the foot of every tall solid a dark
// band lies on the pavement and fades out 2 m from the wall; a short dark strip climbs each wall from the ground; and a
// darker edge runs up each corner. Each vertex takes its height from the ground the terrain mesh draws there, so the
// shade sits on the pavement and follows the slope, rather than floating or sinking under it.
import * as THREE from 'three';
import { groundY } from './layout.js';

const BAND = 0.6;      // darkest alpha, at the foot of the wall
const LIFT = 0.06;     // just above the drawn ground
const OUT = 0.04;      // the wall strips sit this far off the wall
const REACH = 2.0;     // how far the ground band reaches out from the wall
const CLIMB = 1.6;     // how high the wall strip climbs
const SEG = 3;         // edges are cut into pieces this long, so the shade follows the ground

// the height the terrain mesh draws at (x, z): bilinear over its 8 m grid cells
function terrainAt(x, z) {
  const x0 = Math.floor(x / 8) * 8, z0 = Math.floor(z / 8) * 8, fx = (x - x0) / 8, fz = (z - z0) / 8;
  const a = groundY(x0, z0), b = groundY(x0 + 8, z0), c = groundY(x0, z0 + 8), d = groundY(x0 + 8, z0 + 8);
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}

// the four corners of a solid (in order) and its centre: a rotated box {cx, cz, hu, hv, a}, or an axis box {x0..z1}
function footprint(s) {
  if (s.a !== undefined) {
    const cs = Math.cos(s.a), sn = Math.sin(s.a);
    const at = (du, dv) => [s.cx + du * cs - dv * sn, s.cz + du * sn + dv * cs];
    return { c: [s.cx, s.cz], p: [at(-s.hu, -s.hv), at(s.hu, -s.hv), at(s.hu, s.hv), at(-s.hu, s.hv)] };
  }
  return { c: [(s.x0 + s.x1) / 2, (s.z0 + s.z1) / 2], p: [[s.x0, s.z0], [s.x1, s.z0], [s.x1, s.z1], [s.x0, s.z1]] };
}

export function buildContactShade(scene, solids) {
  const pos = [], col = [], idx = [];
  // a quad from four corners [x, z, alpha, rise]: each corner's height is the drawn ground under it, plus LIFT and its rise
  const quad = (pts) => {
    const n = pos.length / 3;
    for (const [x, z, a, rise] of pts) {
      pos.push(x, terrainAt(x, z) + LIFT + rise, z);
      col.push(0, 0, 0, a);
    }
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  for (const s of solids) {
    if (s.h < 1.2) continue;                                       // fences and kerbs cast hardly any shade
    const { c, p } = footprint(s);
    for (let k = 0; k < 4; k++) {
      const A = p[k], B = p[(k + 1) % 4];
      // the outward normal of this edge: away from the centre
      const mx = (A[0] + B[0]) / 2 - c[0], mz = (A[1] + B[1]) / 2 - c[1];
      const ml = Math.hypot(mx, mz) || 1, nx = mx / ml, nz = mz / ml;
      const ex = B[0] - A[0], ez = B[1] - A[1], L = Math.hypot(ex, ez) || 1e-6;
      const dx = ex / L, dz = ez / L;
      const m = Math.max(1, Math.ceil(L / SEG));
      for (let i = 0; i < m; i++) {
        const a = [A[0] + ex * (i / m), A[1] + ez * (i / m)];
        const b = [A[0] + ex * ((i + 1) / m), A[1] + ez * ((i + 1) / m)];
        // the ground band: dark at the wall, clear 2 m out
        quad([
          [a[0], a[1], BAND, 0], [b[0], b[1], BAND, 0],
          [b[0] + nx * REACH, b[1] + nz * REACH, 0, 0], [a[0] + nx * REACH, a[1] + nz * REACH, 0, 0],
        ]);
        // the wall strip: dark at the ground, clear 1.6 m up
        const ao = [a[0] + nx * OUT, a[1] + nz * OUT], bo = [b[0] + nx * OUT, b[1] + nz * OUT];
        quad([[ao[0], ao[1], 0.5, 0], [bo[0], bo[1], 0.5, 0], [bo[0], bo[1], 0, CLIMB], [ao[0], ao[1], 0, CLIMB]]);
      }
      // the corner where this edge starts: a darker edge 0.7 m wide up the wall
      const cw = Math.min(0.7, L);
      const co = [A[0] + nx * OUT, A[1] + nz * OUT], ce = [A[0] + dx * cw + nx * OUT, A[1] + dz * cw + nz * OUT];
      quad([[co[0], co[1], 0.35, 0], [ce[0], ce[1], 0.35, 0], [ce[0], ce[1], 0, 3.2], [co[0], co[1], 0, 3.2]]);
    }
  }
  if (!idx.length) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  }));
  mesh.name = 'contact-shade';
  mesh.renderOrder = 1;
  scene.add(mesh);
}
