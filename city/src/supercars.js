// Supercars: five designs, each built once as one geometry that every car of that design shares.
// A body is lofted through cross-sections along its length: at each station a rounded ring whose width, ground
// clearance and roof height come from smooth knots along the car, and whose ends taper to a rounded nose and tail.
// A glass cabin sits on top. Wheels, lights, spoilers, intakes and exhausts are merged in by material index, so one
// car is one mesh (plus its shadow) with seven materials: paint, glass, tyre, rim, trim, lamp and tail light.
// The car runs along z (nose at +z), up along y and across along x, like the ordinary cars in vehicles.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// top and acc: top speed (m/s) and how hard it pulls away. cruise: how fast it drives as traffic (m/s).
export const SUPERCARS = [
  { name: 'Veloce Ardent', top: 40, acc: 26, cruise: 15, W: 0.95, haunch: 0.07, deck: 0.8, cowl: 0.98, nose: 0.5, roof: 1.1,
    cw: 0.66, rT: 0.33, rR: 0.36, wing: 'wing', spoilerH: 1.0, intakes: true, slimLights: true },
  { name: 'Solano Tempest', top: 42, acc: 24, cruise: 16, W: 1.0, haunch: 0.1, deck: 0.82, cowl: 1.0, nose: 0.54, roof: 1.12,
    cw: 0.7, rT: 0.34, rR: 0.38, wing: 'wing', spoilerH: 1.02, intakes: true, slimLights: false },
  { name: 'Kestrel Mk9', top: 44, acc: 28, cruise: 17, W: 0.9, haunch: 0.05, deck: 0.74, cowl: 0.9, nose: 0.46, roof: 1.04,
    cw: 0.6, rT: 0.32, rR: 0.35, wing: 'fin', spoilerH: 0.98, intakes: false, slimLights: true },
  { name: 'Orion Apex', top: 38, acc: 22, cruise: 14, W: 1.02, haunch: 0.04, deck: 0.86, cowl: 1.02, nose: 0.6, roof: 1.14,
    cw: 0.72, rT: 0.35, rR: 0.37, wing: 'wing', spoilerH: 1.06, intakes: true, slimLights: false },
  { name: 'Nerva S1', top: 46, acc: 30, cruise: 18, W: 0.92, haunch: 0.08, deck: 0.76, cowl: 0.94, nose: 0.48, roof: 1.08,
    cw: 0.64, rT: 0.33, rR: 0.36, wing: 'fin', spoilerH: 1.1, intakes: true, slimLights: true },
];

// eases smoothly between [z, value] knots, sorted by z
function ease(knots, z) {
  if (z <= knots[0][0]) return knots[0][1];
  for (let i = 0; i < knots.length - 1; i++) {
    const [z0, v0] = knots[i], [z1, v1] = knots[i + 1];
    if (z <= z1) return v0 + (v1 - v0) * (1 - Math.cos(Math.PI * (z - z0) / (z1 - z0))) / 2;
  }
  return knots[knots.length - 1][1];
}
// 1 in the middle of the car, falling to 0 at the ends: rounds the nose and tail (and the cabin's ends)
const ramp = (z, half, p) => Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(z) / half, p)));

const linspace = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

const BOTTOM = [[-2.25, 0.22], [-1.4, 0.16], [0.3, 0.13], [1.5, 0.14], [2.25, 0.2]];   // ground clearance along the car
const topKnots = (d) => [[-2.25, d.deck], [-1.6, d.deck + 0.06], [-1.0, d.cowl - 0.04], [0.2, d.cowl], [1.0, d.cowl - 0.06],
  [1.6, d.cowl - 0.2], [2.25, d.nose]];
const halfWKnots = (d) => [[-2.25, d.W * 0.9], [-1.2, d.W * (1 + d.haunch)], [0, d.W], [1.2, d.W * 0.97], [2.25, d.W * 0.8]];
const cabinTop = (d) => [[-1.06, d.deck + 0.24], [-0.6, d.roof + 0.04], [0.1, d.roof + 0.02], [0.6, d.roof - 0.08], [0.99, d.cowl - 0.04]];
const cabinHalfW = (d) => [[-1.06, d.cw * 0.95], [-0.2, d.cw * 1.06], [0.6, d.cw * 0.95], [0.99, d.cw * 0.55]];

// the body's top surface at z, after the rounding of the ends
function bodyTop(d, z) {
  const r = ramp(z, 2.25, 8), y0 = ease(BOTTOM, z), y1 = ease(topKnots(d), z);
  return (y0 + y1) / 2 + ((y1 - y0) / 2) * r;
}

// Lofts a tube through the stations `zs`. section(z) gives the half width, the centre height and the half height there.
// Each ring is a superellipse of M points (n sets how square it is); the ends are capped with a centre point.
function loft(zs, section, M, n) {
  const pos = [], uv = [], idx = [];
  for (const z of zs) {
    const { hw, cy, hh } = section(z);
    for (let j = 0; j < M; j++) {
      const t = (2 * Math.PI * j) / M, c = Math.cos(t), s = Math.sin(t);
      const x = hw * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      const y = cy + hh * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      pos.push(x, y, z);
      uv.push((z + 2.25) / 4.5, y);
    }
  }
  const rings = zs.length;
  for (let i = 0; i < rings - 1; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * M + j, b = i * M + ((j + 1) % M), c = (i + 1) * M + j, d = (i + 1) * M + ((j + 1) % M);
      idx.push(a, b, c, b, d, c);
    }
  }
  // the tail cap (first ring) faces back, the nose cap (last ring) faces forward
  const c0 = pos.length / 3;
  pos.push(0, section(zs[0]).cy, zs[0]); uv.push(0, 0);
  for (let j = 0; j < M; j++) idx.push(c0, (j + 1) % M, j);
  const last = (rings - 1) * M, cN = pos.length / 3;
  pos.push(0, section(zs[rings - 1]).cy, zs[rings - 1]); uv.push(1, 0);
  for (let j = 0; j < M; j++) idx.push(cN, last + j, last + ((j + 1) % M));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function loftBody(d) {
  return loft(linspace(-2.2, 2.2, 44), (z) => {
    const r = ramp(z, 2.25, 8), y0 = ease(BOTTOM, z), y1 = ease(topKnots(d), z);
    return { hw: ease(halfWKnots(d), z) * r, cy: (y0 + y1) / 2, hh: ((y1 - y0) / 2) * r };
  }, 40, 3.2);
}

function loftCabin(d) {
  const bottom = d.cowl - 0.3;   // the glass sits in the body and rises out of it
  return loft(linspace(-1.06, 0.99, 20), (z) => {
    const r = ramp(z - 0.035, 1.03, 2.6), y1 = ease(cabinTop(d), z);
    return { hw: ease(cabinHalfW(d), z) * r, cy: (bottom + y1) / 2, hh: ((y1 - bottom) / 2) * r };
  }, 28, 2.8);
}

const cylX = (r, w, seg) => new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2);

// One merged geometry for a design: groups 0..6 are paint, glass, tyre, rim, trim, lamp and tail light.
function build(d) {
  const bins = Array.from({ length: 7 }, () => []);
  const put = (mat, geo, x = 0, y = 0, z = 0) => bins[mat].push(geo.translate(x, y, z));
  const wheel = (x, z, r, w) => {
    put(2, cylX(r, w, 36), x, r, z);
    put(3, cylX(r * 0.62, w + 0.02, 28), x, r, z);
  };

  put(0, loftBody(d));
  put(1, loftCabin(d));

  // wheels: the front ones sit a little inside the track, the rear ones wider and bigger
  for (const s of [-1, 1]) {
    wheel(s * d.W * 0.9, 1.38, d.rT, 0.3);
    wheel(s * d.W * 0.98, -1.32, d.rR, 0.34);
  }

  // lights, placed on the body's surface
  const zl = 2.0, zt = -2.0;
  const lampTop = bodyTop(d, zl) - 0.1, tailTop = bodyTop(d, zt) - 0.1;
  for (const s of [-1, 1]) {
    if (d.slimLights) put(5, new THREE.BoxGeometry(0.46, 0.05, 0.1), s * 0.42, lampTop, 2.12);
    else put(5, new THREE.CylinderGeometry(0.11, 0.11, 0.07, 20).rotateX(Math.PI / 2), s * 0.42, lampTop, 2.12);
  }
  put(6, new THREE.BoxGeometry(1.4, 0.05, 0.08), 0, tailTop, -2.1);

  // trim: intakes at the sides, a diffuser, exhaust tips and the rear wing or fin on its uprights
  if (d.intakes) for (const s of [-1, 1]) put(4, new THREE.BoxGeometry(0.12, 0.16, 0.7), s * ease(halfWKnots(d), 0.3) * 0.99, 0.44, 0.25);
  put(4, new THREE.BoxGeometry(1.2, 0.1, 0.18), 0, 0.2, -2.12);
  for (const s of [-1, 1]) put(4, new THREE.CylinderGeometry(0.05, 0.05, 0.14, 14).rotateX(Math.PI / 2), s * 0.3, 0.28, -2.22);
  const top = bodyTop(d, -1.85);
  if (d.wing === 'wing') {
    put(4, new THREE.BoxGeometry(1.5, 0.04, 0.22), 0, d.spoilerH, -1.95);
    for (const s of [-1, 1]) put(4, new THREE.BoxGeometry(0.05, d.spoilerH - top, 0.1), s * 0.45, (d.spoilerH + top) / 2, -1.95);
  } else {
    put(4, new THREE.BoxGeometry(0.03, 0.3, 0.7), 0, d.spoilerH, -1.85);
    put(4, new THREE.BoxGeometry(0.05, d.spoilerH - top, 0.1), 0, (d.spoilerH + top) / 2, -1.85);
  }

  const per = bins.map((list) => mergeGeometries(list, false));
  return mergeGeometries(per, true);
}

const cache = new Map();
// The shared geometry of a design (built on first use).
export function supercarGeometry(d) {
  if (!cache.has(d.name)) cache.set(d.name, build(d));
  return cache.get(d.name);
}
