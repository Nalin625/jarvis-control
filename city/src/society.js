import * as THREE from 'three';
import { makeWaterMesh } from './water.js';
import { addGrassArea, addGrassBlock } from './grass.js';

// Prateek Grand City, Siddharth Vihar, Ghaziabad. The layout follows the master roof plan the user sent: the township strip
// (about 290 by 535 m, matched here by a 300 m by 660 m grid of 60 m blocks, 5 by 11), with the club at the top centre and
// the gates on the west and south. Names and facts come from the developer's pages and listings.
//
// The plan's parts: Carnesia (west; 15 towers, C-1 to C-15, on the blocks its rows and columns cover, 26 to 28 floors), Paeonia
// (south-east; P-1 to P-9 mapped onto the grid, with the RERA floor count of each block, 26 or 28), the club at the top
// centre (a colonnade of arches, a pool with a mosaic floor, a gym, and a hip-roofed hall), the commercial strip along the
// north, the gates (Carnesia on the west, Zinnia and Paeonia on the south), the living garden where the player starts, a
// play park, a sunken garden with an amphitheatre, a tennis court and a cricket pitch. The medical and police plots, the
// school reserve and the Grand Plaza are placed roughly from the plan.
//
// Begonia's 12 towers (B-1 to B-6, B-11, B-12, BI-7 to BI-10) were removed, because the roof plan has no room for them.
// The sources disagree on totals: housing.com gives 24 high-rise towers and about 3,500 units for the whole township.
//
// What is approximate: the towers' facades and balconies, and the exact positions of the towers. The gates' sandy walls,
// portico, sign and terracotta cap come from the gate photo.
//
// The society has a boundary wall with gaps where the streets cross it, and three gates. The clubhouse is walk-in.
// The player starts in the living garden.

export const SOCIETY_BLOCKS = [];          // [i, j] of the 55 blocks: i = 1..5 (west to east), j = 0..10 (north to south)
for (let i = 1; i <= 5; i++) for (let j = 0; j <= 10; j++) SOCIETY_BLOCKS.push([i, j]);
export const SOCIETY_START = { x: 210, z: 137 };   // the living garden's octagonal walk (the garden runs z 130..150)
// the wall lines sit on the block edges, about 1.5 m outside them, so that cars on the kerb do not hit them
const BOUNDARY = { x0: 69, x1: 351, z0: -111.5, z1: 531, t: 0.6, h: 1.6 };   // the township: 300 m by 660 m
const GATES = [                              // the gates: Carnesia on the west wall at the north-west (the photo's top-left),
  { side: 'W', at: -30, name: 'CARNESIA' },           // Zinnia and Paeonia on the south wall
  { side: 'S', at: 90, name: 'ZINNIA' }, { side: 'S', at: 270, name: 'PAEONIA' },
];
const ZO = -2;                              // the row j = 0 starts at z = -120 (the grid's rows run from -120)

// [a0, a1] pieces of [a, b] that are not inside any of the gaps
function segs(a, b, gaps) {
  const out = [];
  let s = a;
  for (const [g0, g1] of [...gaps].sort((p, q) => p[0] - q[0])) {
    if (g0 > s) out.push([s, g0]);
    s = Math.max(s, g1);
  }
  if (s < b) out.push([s, b]);
  return out;
}

// A rounded rectangle, centred on the origin (for extrusions): half sizes hw, hd and corner radius r.
function roundedRect(hw, hd, r) {
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hd); s.lineTo(hw - r, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r); s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r); s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

// A regular polygon with n sides and outer radius R, centred on the origin, from the angle rot. Used in place of circles.
function polyPath(path, R, n, rot = 0) {
  for (let k = 0; k < n; k++) {
    const a = rot + (k / n) * Math.PI * 2;
    if (k === 0) path.moveTo(Math.cos(a) * R, Math.sin(a) * R); else path.lineTo(Math.cos(a) * R, Math.sin(a) * R);
  }
  path.closePath();
  return path;
}

// An n-point star, centred on the origin: outer radius R, inner radius r, one point up. Used for the medallions.
function starPath(path, R, r, n) {
  for (let k = 0; k < n * 2; k++) {
    const a = Math.PI / 2 + (k / (n * 2)) * Math.PI * 2, rad = k % 2 === 0 ? R : r;
    if (k === 0) path.moveTo(Math.cos(a) * rad, Math.sin(a) * rad); else path.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  path.closePath();
  return path;
}

// The pool's outline, centred on the origin: two long straight sides (28 m) and a rounded end at each side, 4 m out.
// pad grows the outline evenly, for the coping around the water.
function poolPath(path, pad) {
  const E = 14 + pad, H = 4 + pad, L = 18 + pad;
  path.moveTo(-E, -H); path.lineTo(E, -H);
  path.bezierCurveTo(E + 2.5, -H, L, -H * 0.55, L, 0);
  path.bezierCurveTo(L, H * 0.55, E + 2.5, H, E, H);
  path.lineTo(-E, H);
  path.bezierCurveTo(-E - 2.5, H, -L, H * 0.55, -L, 0);
  path.bezierCurveTo(-L, -H * 0.55, -E - 2.5, -H, -E, -H);
  return path;
}

// The outline of a rounded rectangle, anticlockwise. If jamb > 0, two points on the top edge (x = +-jamb) make a door gap.
function loopPts(hw, hd, r, jamb) {
  const arc = (cx, cz, a0, a1) => {
    const p = [];
    for (let i = 0; i <= 6; i++) { const a = a0 + (a1 - a0) * i / 6; p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); }
    return p;
  };
  const br = arc(hw - r, -hd + r, -Math.PI / 2, 0);
  const tr = arc(hw - r, hd - r, 0, Math.PI / 2);
  const tl = arc(-hw + r, hd - r, Math.PI / 2, Math.PI);
  const bl = arc(-hw + r, -hd + r, Math.PI, 1.5 * Math.PI);
  const top = jamb > 0 ? [[jamb, hd], [-jamb, hd]] : [];
  return [...br, ...tr, ...top, ...tl, ...bl];
}

// A rounded wall t thick with a door gap in the top edge (z = +hd). face > 0 puts the door on +z, face < 0 on -z.
function ringShape(hw, hd, r, t, jamb, face) {
  const O = loopPts(hw, hd, r, jamb);
  const I = loopPts(hw - t, hd - t, Math.max(0.4, r - t), jamb);
  const L = O.length, M = I.length;
  const oA = O.findIndex((p) => p[0] === jamb && p[1] === hd);
  const oB = (oA + 1) % L;
  const iA = I.findIndex((p) => p[0] === jamb && p[1] === hd - t);
  const iB = (iA + 1) % M;
  const pts = [];
  for (let k = oB; ; k = (k + 1) % L) { pts.push(O[k]); if (k === oA) break; }
  for (let k = iA; ; k = (k - 1 + M) % M) { pts.push(I[k]); if (k === iB) break; }
  const flip = face > 0 ? -1 : 1;
  return new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, flip * z)));
}

// Builds the society into the scene. C holds what the city already has: STEP, INSET, solids, trees, TREE (tree lists by
// kind), addBox(x0, x1, z0, z1, h, mat), tiled(texture, rx, ry), facade (the window texture), grassMat, glassDark, and
// lampMat (the street lamp head material, so the lamps glow at night).
export function buildSociety(scene, C) {
  const { STEP, INSET, solids, trees, TREE, addBox, tiled, facade, grassMat, glassDark, lampMat } = C;

  // materials: the cream and sandy palette of the photos, the terracotta of the gate cap, and the garden and court colours
  const cream = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.75 });
  const sandy = new THREE.MeshStandardMaterial({ color: 0xe0cba4, roughness: 0.8, side: THREE.DoubleSide });
  const trim = new THREE.MeshStandardMaterial({ color: 0x8a7f73, roughness: 0.8 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xa0583a, roughness: 0.7 });
  const marble = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.35 });
  const colMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6 });
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6, side: THREE.DoubleSide });
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xd9d1bd, roughness: 0.9 });
  pathMat.userData.surface = 'tile';   // the garden walks and the plaza are paving slabs
  const courtMat = new THREE.MeshStandardMaterial({ color: 0x3f6fa0, roughness: 0.7 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.6 });
  const sandPit = new THREE.MeshStandardMaterial({ color: 0xe2cf9a, roughness: 1 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: 0.5, metalness: 0.6 });
  const playRed = new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.6 });
  const playYellow = new THREE.MeshStandardMaterial({ color: 0xf0c040, roughness: 0.6 });
  const commercial = new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.85 });
  const school = new THREE.MeshStandardMaterial({ color: 0xc9b99a, roughness: 0.85 });
  const balGeo = new THREE.BoxGeometry(2.2, 0.22, 1.1);
  const colGeo = new THREE.CylinderGeometry(0.42, 0.46, 5.5, 8);   // eight sides, not round
  const m4 = new THREE.Matrix4(), quat = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  // the colonial arch: a dark door-sized opening, 1.2 m wide and 2.2 m tall, with a round top (the base arcade of every tower)
  const archShape = new THREE.Shape();
  { const w = 0.6, hh = 1.6; archShape.moveTo(-w, 0); archShape.lineTo(w, 0); archShape.lineTo(w, hh); archShape.absarc(0, hh, w, 0, Math.PI, false); archShape.lineTo(-w, 0); }
  const archGeo = new THREE.ShapeGeometry(archShape);
  const archMat = new THREE.MeshStandardMaterial({ color: 0x4d4236, roughness: 0.95, side: THREE.DoubleSide });
  // the mosaic of the pool: 12.5 cm tiles in blue with pale grout, one repeat to the metre, so any outline can take it
  const mosaic = () => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    g.fillStyle = '#1f8fbf'; g.fillRect(0, 0, 64, 64);
    g.strokeStyle = '#9ad9ee'; g.lineWidth = 2;
    for (let i = 0; i <= 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.12, metalness: 0.05 });
  };

  // helpers
  const flatAt = (x0, x1, z0, z1, mat, y) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat);
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m);
    // the lawns grow grass (grass.js); any other flat surface on the ground keeps the grass off its place
    const box = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    if (mat === grassMat) addGrassArea(box); else addGrassBlock(box);
    return m;
  };
  const flatShape = (shape, x, y, z, mat, up2) => {
    const o = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
    o.rotation.x = up2 ? -Math.PI / 2 : Math.PI / 2;
    o.position.set(x, y, z); o.receiveShadow = true; scene.add(o);
    // a flat shape on the ground (a walk, say) is laid flat, so its shape's y runs along -z
    if (up2 && mat !== grassMat) addGrassBlock(shape.getPoints(12).map((p) => [x + p.x, z - p.y]));
    return o;
  };
  const boxAt = (x0, x1, y0, y1, z0, z1, mat) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
    o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    o.castShadow = true; o.receiveShadow = true; scene.add(o);
    return o;
  };
  const solidBox = (x0, x1, z0, z1, h) => { solids.push({ x0, x1, z0, z1, h }); };
  const lawn = (x0, x1, z0, z1) => flatAt(x0, x1, z0, z1, grassMat, 0.05);
  const paved = (x0, x1, z0, z1) => flatAt(x0, x1, z0, z1, pathMat, 0.06);
  const tree = (x, z) => { TREE.neem.push([x, z]); trees.push({ x, z, r: 0.5 }); };
  const wall = (x0, x1, z0, z1, h, mat) => { addBox(x0, x1, z0, z1, h, mat); solids.push({ x0, x1, z0, z1, h }); };
  const lampPts = [];
  const lamp = (x, z) => { lampPts.push([x, z]); };
  const block = (i, j) => ({ x0: STEP * i + INSET, x1: STEP * (i + 1) - INSET, z0: STEP * (j + ZO) + INSET, z1: STEP * (j + ZO + 1) - INSET });
  // a box from y0 to y1 with its four vertical corners cut at 45 degrees (c metres), so nothing here is a plain box. Its
  // side texture coordinates are in metres, so a texture for it repeats once per metre of its tile size.
  const chamfer = (x0, x1, z0, z1, y0, y1, c, mat) => {
    const cc = Math.max(0.1, Math.min(c, (x1 - x0) / 2 - 0.1, (z1 - z0) / 2 - 0.1));
    const s = new THREE.Shape();
    s.moveTo(x0 + cc, z0); s.lineTo(x1 - cc, z0); s.lineTo(x1, z0 + cc); s.lineTo(x1, z1 - cc);
    s.lineTo(x1 - cc, z1); s.lineTo(x0 + cc, z1); s.lineTo(x0, z1 - cc); s.lineTo(x0, z0 + cc);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }), mat);
    m.rotation.x = Math.PI / 2; m.position.y = y1;   // the shape's y becomes z, and the extrusion runs down from y1 to y0
    m.castShadow = true; m.receiveShadow = true; scene.add(m);
    return m;
  };
  // a flat-roofed block, with a band of dark glass along the top
  const plainBlock = (x0, x1, z0, z1, h, mat, glass) => {
    chamfer(x0, x1, z0, z1, 0, h, 1.2, mat);
    solids.push({ x0, x1, z0, z1, h });
    if (glass) chamfer(x0 - 0.3, x1 + 0.3, z0 - 0.3, z1 + 0.3, h - 1.0, h, 1.5, glassDark);
  };
  // a tower: textured paint (sand, cream, ochre or stone, one per tower), its corners cut, a colonial arcade of arches on
  // the first storey, a balcony on every face of every floor, a cornice under the parapet, and a penthouse
  const TONES = [0xd8c39d, 0xe6d8bc, 0xd2b58a, 0xcdbfa6];
  const CUT = 2.0;   // the corner cut of a tower, in metres
  // opt.floors sets the storeys (33 for the plan's towers), and opt.balconies: false leaves the balconies off (the filler)
  const tower = (x0, x1, z0, z1, h, opt = {}) => {
    const tone = opt.tone || TONES[Math.floor(Math.abs(x0 * 7.3 + z0 * 3.1)) % TONES.length];
    const wallMat = new THREE.MeshStandardMaterial({ map: tiled(facade, 1 / 3.5, 1 / 3.2), color: tone, roughness: 0.85 });
    chamfer(x0, x1, z0, z1, 0, h, CUT, wallMat);
    solids.push({ x0, x1, z0, z1, h });
    // the flat part of each face, between the corner cuts: the arches and balconies go on these
    const cc = Math.max(0.1, Math.min(CUT, (x1 - x0) / 2 - 0.1, (z1 - z0) / 2 - 0.1));
    const fx0 = x0 + cc, fx1 = x1 - cc, fz0 = z0 + cc, fz1 = z1 - cc;
    const arches = [], archX = Math.max(1, Math.floor((fx1 - fx0) / 3.4)), archZ = Math.max(1, Math.floor((fz1 - fz0) / 3.4));
    for (let k = 0; k < archX; k++) { const x = fx0 + (k + 0.5) * (fx1 - fx0) / archX; arches.push([x, z0 - 0.05, Math.PI], [x, z1 + 0.05, 0]); }
    for (let k = 0; k < archZ; k++) { const z = fz0 + (k + 0.5) * (fz1 - fz0) / archZ; arches.push([x0 - 0.05, z, -Math.PI / 2], [x1 + 0.05, z, Math.PI / 2]); }
    const archInst = new THREE.InstancedMesh(archGeo, archMat, arches.length);
    arches.forEach(([ax, az, turn], n) => {
      quat.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(ax, 0.4, az), quat, one);
      archInst.setMatrixAt(n, m4);
    });
    archInst.receiveShadow = true; scene.add(archInst);
    chamfer(x0 - 0.5, x1 + 0.5, z0 - 0.5, z1 + 0.5, h, h + 0.55, CUT + 0.5, cream);   // the cornice: a crown under the parapet
    chamfer(x0 - 0.3, x1 + 0.3, z0 - 0.3, z1 + 0.3, h - 1.0, h, CUT + 0.3, glassDark);
    const bal = [];
    const floors = opt.floors || 33;   // G+32: 33 storeys from the ground to the top, for the plan's towers
    const pitch = h / floors;
    const nx = Math.max(1, Math.floor((fx1 - fx0) / 3.5)), nz = Math.max(1, Math.floor((fz1 - fz0) / 3.5));
    for (let f = 1; f < floors; f++) {
      const y = f * pitch + 0.2;
      for (let k = 0; k < nx; k++) {
        const x = fx0 + (k + 0.5) * (fx1 - fx0) / nx;
        bal.push([x, y, z0 - 0.55, 0], [x, y, z1 + 0.55, 0]);
      }
      for (let k = 0; k < nz; k++) {
        const z = fz0 + (k + 0.5) * (fz1 - fz0) / nz;
        bal.push([x0 - 0.55, y, z, Math.PI / 2], [x1 + 0.55, y, z, Math.PI / 2]);
      }
    }
    if (opt.balconies !== false) {
      const inst = new THREE.InstancedMesh(balGeo, cream, bal.length);
      bal.forEach(([bx, by, bz, turn], n) => {
        quat.setFromAxisAngle(up, turn);
        m4.compose(new THREE.Vector3(bx, by, bz), quat, one);
        inst.setMatrixAt(n, m4);
      });
      inst.castShadow = true; scene.add(inst);
    }
    chamfer(x0 + 0.4, x1 - 0.4, z0 + 0.4, z1 - 0.4, h, h + 1.6, CUT - 0.4, trim);   // the trim band
    const qx = (x1 - x0) * 0.25, qz = (z1 - z0) * 0.25;
    chamfer(x0 + qx, x1 - qx, z0 + qz, z1 - qz, h + 1.6, h + 5.1, 1.2, terracotta);   // the penthouse
  };
  // a walk-in building: a rounded wall ring with a door, a flat roof, a lobby with a floor and ceiling, and a desk
  const walkBuilding = (x, z, hw, hd, r, t, jamb, h, face, lobbyH, wallMat) => {
    const walls = new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape(hw, hd, r, t, jamb, face),
      { depth: h, bevelEnabled: false, curveSegments: 1 }), wallMat);
    walls.rotation.x = -Math.PI / 2; walls.position.set(x, 0, z); walls.castShadow = true; walls.receiveShadow = true;
    scene.add(walls);
    flatShape(roundedRect(hw, hd, r), x, h, z, trim, true);
    const ir = Math.max(0.4, r - t);
    flatShape(roundedRect(hw - t, hd - t, ir), x, 0.08, z, marble, true);
    flatShape(roundedRect(hw - t, hd - t, ir), x, lobbyH, z, ceilingMat, false);
    const dz = z - face * (hd - t - 1.0);
    boxAt(x - 1.3, x + 1.3, 0, 0.9, dz - 0.35, dz + 0.35, cream);
    solidBox(x - 1.3, x + 1.3, dz - 0.35, dz + 0.35, 0.9);
    solidBox(x - hw, x - hw + t, z - hd + r, z + hd - r, h);
    solidBox(x + hw - t, x + hw, z - hd + r, z + hd - r, h);
    const [a0, a1, b0, b1] = face > 0 ? [z + hd - t, z + hd, z - hd, z - hd + t] : [z - hd, z - hd + t, z + hd - t, z + hd];
    solidBox(x - hw + r, x - jamb, a0, a1, h);
    solidBox(x + jamb, x + hw - r, a0, a1, h);
    solidBox(x - hw + r, x + hw - r, b0, b1, h);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) trees.push({ x: x + sx * (hw - r), z: z + sz * (hd - r), r });
  };
  // a small court: a blue surface with white lines and a net across the middle (the long way along z)
  const court = (x0, x1, z0, z1) => {
    flatAt(x0, x1, z0, z1, courtMat, 0.06);
    const line = (ax0, ax1, az0, az1) => flatAt(ax0, ax1, az0, az1, lineMat, 0.075);
    const w = 0.12;
    line(x0, x1, z0, z0 + w); line(x0, x1, z1 - w, z1);
    line(x0, x0 + w, z0, z1); line(x1 - w, x1, z0, z1);
    line((x0 + x1) / 2 - w / 2, (x0 + x1) / 2 + w / 2, z0, z1);
  };
  // a swing set and a slide, for the play park
  const playSet = (x, z) => {
    boxAt(x - 1.6, x + 1.6, 2.2, 2.4, z - 0.06, z + 0.06, steel);
    for (const sx of [-1.5, 1.5]) boxAt(sx - 0.06, sx + 0.06, 0, 2.4, z - 0.06, z + 0.06, steel);
    for (const sx of [-0.6, 0.6]) boxAt(x + sx - 0.05, x + sx + 0.05, 1.0, 2.2, z - 0.02, z + 0.02, playYellow);
    boxAt(x + 4.0, x + 4.6, 0, 1.5, z - 0.5, z + 0.5, playRed);   // the slide's ladder side
    // the slide runs from the top of the ladder side (1.5 m) down to the ground, 2.8 m out: 2.83 m long, tilted by its rise and run
    const slide = new THREE.Mesh(new THREE.BoxGeometry(2.83, 0.1, 0.9), playYellow);
    slide.position.set(x + 2.8, 0.75, z); slide.rotation.z = Math.atan2(1.5, 2.4); slide.castShadow = true; scene.add(slide);
  };

  // every block gets a base lawn, then its own layout
  for (const [i, j] of SOCIETY_BLOCKS) {
    const b = block(i, j);
    flatAt(b.x0, b.x1, b.z0, b.z1, grassMat, 0.03);
  }

  // ---- the boundary wall: the street crossings are gaps in it, and the north side has the gate passage
  const B = BOUNDARY;
  const roadZ = [-60, 0, 60, 120, 180, 240, 300, 360, 420, 480], roadX = [120, 180, 240, 300];
  const streetZ = roadZ.map((z) => [z - 6, z + 6]), streetX = roadX.map((x) => [x - 6, x + 6]);
  const westGap = GATES.filter((g) => g.side === 'W').map((g) => [g.at - 7, g.at + 7]);
  const southGap = GATES.filter((g) => g.side === 'S').map((g) => [g.at - 7, g.at + 7]);
  for (const [z0, z1] of segs(B.z0, B.z1, [...streetZ, ...westGap])) wall(B.x0, B.x0 + B.t, z0, z1, B.h, cream);
  for (const [z0, z1] of segs(B.z0, B.z1, streetZ)) wall(B.x1 - B.t, B.x1, z0, z1, B.h, cream);
  for (const [x0, x1] of segs(B.x0, B.x1, streetX)) wall(x0, x1, B.z0, B.z0 + B.t, B.h, cream);
  for (const [x0, x1] of segs(B.x0, B.x1, [...streetX, ...southGap])) wall(x0, x1, B.z1 - B.t, B.z1, B.h, cream);

  // the gates, each a sandy portico with a passage, four columns in front, a stepped top with the name on a cream sign,
  // and a terracotta cap. The west gate stands against the west wall; the south gates against the south wall. Each
  // portico is 4 m deep, on the inside of its wall.
  const buildGate = (g) => {
    const c = g.at;
    const sign = document.createElement('canvas');
    sign.width = 1024; sign.height = 256;
    const sg = sign.getContext('2d');
    sg.fillStyle = '#efe2c4'; sg.fillRect(0, 0, 1024, 256);
    sg.fillStyle = '#7a5630'; sg.textAlign = 'center'; sg.textBaseline = 'middle';
    sg.font = 'bold 70px serif'; sg.fillText('PRATEEK GRAND', 512, 72);
    sg.font = 'italic bold 120px serif'; sg.fillText(g.name, 512, 186);
    const signTex = new THREE.CanvasTexture(sign);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, side: THREE.DoubleSide });
    if (g.side === 'W') {
      const d0 = B.x0 + B.t, d1 = d0 + 4;   // the portico runs east from the wall
      boxAt(d0, d1, 0, 3.6, c - 7, c - 2, sandy); solidBox(d0, d1, c - 7, c - 2, 3.6);
      boxAt(d0, d1, 0, 3.6, c + 2, c + 7, sandy); solidBox(d0, d1, c + 2, c + 7, 3.6);
      boxAt(d0 - 0.5, d1, 5.5, 7.2, c - 6.1, c + 6.1, sandy);   // rests on the four column tops
      boxAt(d0 - 0.6, d1 + 0.3, 7.2, 7.5, c - 6.2, c + 6.2, terracotta);
      for (const colZ of [c - 5.6, c - 2.4, c + 2.4, c + 5.6]) {
        const col = new THREE.Mesh(colGeo, colMat);
        col.position.set(d0 - 0.5, 2.75, colZ); col.castShadow = true; scene.add(col);
        trees.push({ x: d0 - 0.5, z: colZ, r: 0.42 });
      }
      const sign3 = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), signMat);
      sign3.position.set(d0 - 0.55, 6.35, c); sign3.rotation.y = -Math.PI / 2;   // it faces the road, to the west
      scene.add(sign3);
      return;
    }
    const north = g.side === 'N';
    const d0 = north ? B.z0 + B.t : B.z1 - B.t - 4, d1 = d0 + 4;
    boxAt(c - 7, c - 2, 0, 3.6, d0, d1, sandy); solidBox(c - 7, c - 2, d0, d1, 3.6);
    boxAt(c + 2, c + 7, 0, 3.6, d0, d1, sandy); solidBox(c + 2, c + 7, d0, d1, 3.6);
    const zA = north ? d0 - 0.5 : d0, zB = north ? d1 : d1 + 0.5;   // the upper block rests on the four column tops
    boxAt(c - 6.1, c + 6.1, 5.5, 7.2, zA, zB, sandy);
    boxAt(c - 6.2, c + 6.2, 7.2, 7.5, zA - 0.1, zB + 0.1, terracotta);
    for (const colX of [c - 5.6, c - 2.4, c + 2.4, c + 5.6]) {
      const col = new THREE.Mesh(colGeo, colMat);
      const colZ = north ? d0 - 0.5 : d1 + 0.5;
      col.position.set(colX, 2.75, colZ); col.castShadow = true; scene.add(col);
      trees.push({ x: colX, z: colZ, r: 0.42 });
    }
    const sign2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), signMat);
    sign2.position.set(c, 6.35, north ? d0 - 0.55 : d1 + 0.55); sign2.rotation.y = north ? Math.PI : 0;
    scene.add(sign2);
  };
  for (const g of GATES) buildGate(g);

  // ---- the gates' finishing, to match the photo: a second tier and a cap on the portico, capitals and plinths on the
  // columns, iron spear railings on the wall tops beside each gate, a guard booth, yellow bollards and two palms
  const iron = new THREE.MeshStandardMaterial({ color: 0x202226, roughness: 0.45, metalness: 0.5 });
  const boothGlass = new THREE.MeshStandardMaterial({ color: 0x1c2a33, roughness: 0.15, metalness: 0.2 });
  const bollardMat = new THREE.MeshStandardMaterial({ color: 0xf0b800, roughness: 0.5 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3d7a33, roughness: 0.8, side: THREE.DoubleSide });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b6d4f, roughness: 0.9 });
  const palm = (x, z, h) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, h, 8), trunkMat);
    trunk.position.set(x, h / 2, z); trunk.castShadow = true; scene.add(trunk);
    for (let i = 0; i < 8; i++) {                       // eight fronds, each drooping from the crown
      const piv = new THREE.Group();
      piv.position.set(x, h, z); piv.rotation.y = (i / 8) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 2.6), leafMat);
      leaf.position.set(0, -0.35, 1.25); leaf.rotation.x = 0.45; leaf.castShadow = true;
      piv.add(leaf); scene.add(piv);
    }
    trees.push({ x, z, r: 0.35 });
  };
  const dressGate = (g) => {
    const c = g.at;
    // the gate's frame: u runs along the wall from the gate's centre; k runs from the portico's outer face into the
    // society (k < 0 is the road side). The sides differ only in which way the axes point.
    let F;
    if (g.side === 'W') {
      const f = B.x0 + B.t - 0.5;
      F = {
        P: (u, k) => [f + k, c + u],
        box: (u0, u1, k0, k1, y0, y1, m) => boxAt(f + k0, f + k1, y0, y1, c + u0, c + u1, m),
        solid: (u0, u1, k0, k1, h) => solidBox(f + k0, f + k1, c + u0, c + u1, h),
        run: (u0, u1, y0, y1, m) => boxAt(B.x0, B.x0 + B.t, y0, y1, c + u0, c + u1, m),
        bar: (u) => [B.x0 + B.t / 2, c + u],
      };
    } else if (g.side === 'N') {
      const f = B.z0 + B.t - 0.5;
      F = {
        P: (u, k) => [c + u, f + k],
        box: (u0, u1, k0, k1, y0, y1, m) => boxAt(c + u0, c + u1, y0, y1, f + k0, f + k1, m),
        solid: (u0, u1, k0, k1, h) => solidBox(c + u0, c + u1, f + k0, f + k1, h),
        run: (u0, u1, y0, y1, m) => boxAt(c + u0, c + u1, y0, y1, B.z0, B.z0 + B.t, m),
        bar: (u) => [c + u, B.z0 + B.t / 2],
      };
    } else {
      const f = B.z1 - B.t + 0.5;
      F = {
        P: (u, k) => [c + u, f - k],
        box: (u0, u1, k0, k1, y0, y1, m) => boxAt(c + u0, c + u1, y0, y1, f - k1, f - k0, m),
        solid: (u0, u1, k0, k1, h) => solidBox(c + u0, c + u1, f - k1, f - k0, h),
        run: (u0, u1, y0, y1, m) => boxAt(c + u0, c + u1, y0, y1, B.z1 - B.t, B.z1, m),
        bar: (u) => [c + u, B.z1 - B.t / 2],
      };
    }
    // the columns get a capital and a plinth each
    for (const u of [-5.6, -2.4, 2.4, 5.6]) {
      const [x, z] = F.P(u, 0);
      boxAt(x - 0.55, x + 0.55, 5.35, 5.6, z - 0.55, z + 0.55, cream);
      boxAt(x - 0.6, x + 0.6, 0, 0.35, z - 0.6, z + 0.6, sandy);
    }
    // a second tier on the centre, with its own cap, so the top steps up as it does in the photo
    F.box(-3.4, 3.4, 0.2, 3.8, 7.5, 8.3, sandy);
    F.box(-3.8, 3.8, 0.1, 4.1, 8.3, 8.55, terracotta);
    // a guard booth against the wall, inside the gate on the right, with a dark glass front to the road
    F.box(8.6, 11, 1, 3, 0, 2.7, cream);
    F.box(8.8, 10.8, 0.97, 1.03, 0.6, 2.1, boothGlass);
    F.box(8.3, 11.3, 0.8, 3.2, 2.7, 2.9, terracotta);
    F.solid(8.6, 11, 1, 3, 2.7);
    // iron spear railings on the wall tops either side of the gate: a rail, and bars every 32 cm
    const bars = [];
    for (const [u0, u1] of [[7, 22], [-22, -7]]) {
      F.run(u0, u1, 2.4, 2.46, iron);
      for (let u = u0 + 0.2; u < u1; u += 0.32) bars.push(F.bar(u));
    }
    const barMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.8, 0.035), iron, bars.length);
    const m4 = new THREE.Matrix4();
    bars.forEach(([x, z], i) => { m4.makeTranslation(x, 2.0, z); barMesh.setMatrixAt(i, m4); });
    scene.add(barMesh);
    // the black iron gate on the right, between the wing and a cream pillar: upright bars with spear tops, and a rail
    // at the top and the bottom
    const gateLeaf = [];
    for (let u = 2.6; u < 6.9; u += 0.22) gateLeaf.push(F.P(u, 0.04));
    const leafBars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 3.2, 0.035), iron, gateLeaf.length);
    const spears = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 0.24, 4), iron, gateLeaf.length);
    gateLeaf.forEach(([x, z], i) => {
      m4.makeTranslation(x, 1.6, z); leafBars.setMatrixAt(i, m4);
      m4.makeTranslation(x, 3.32, z); spears.setMatrixAt(i, m4);
    });
    scene.add(leafBars, spears);
    F.box(2.4, 6.9, 0.0, 0.08, 3.2, 3.28, iron);   // top rail
    F.box(2.4, 6.9, 0.0, 0.08, 0.0, 0.08, iron);   // bottom rail, on the ground
    F.box(6.9, 7.6, -0.3, 0.8, 0, 4.2, cream);      // cream pillars at the ends of the gate
    F.box(-7.6, -6.9, -0.3, 0.8, 0, 4.2, cream);
    // the red and white barrier across the drive in front of the gate, on two posts
    const stripes = document.createElement('canvas');
    stripes.width = 128; stripes.height = 16;
    const sc = stripes.getContext('2d');
    sc.fillStyle = '#d92b1f'; sc.fillRect(0, 0, 64, 16);
    sc.fillStyle = '#f4f4f0'; sc.fillRect(64, 0, 64, 16);
    const stripeTex = new THREE.CanvasTexture(stripes);
    stripeTex.colorSpace = THREE.SRGBColorSpace;
    stripeTex.wrapS = stripeTex.wrapT = THREE.RepeatWrapping;
    stripeTex.repeat.set(9, 1);
    F.box(-9, 9, -2.3, -2.1, 0.95, 1.07, new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.6 }));
    F.box(-9.3, -8.9, -2.4, -2.0, 0, 1.1, iron);
    F.box(8.9, 9.3, -2.4, -2.0, 0, 1.1, iron);
    // yellow bollards on the road side, two each side of the passage
    const bollGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.9, 10);
    for (const u of [-8.8, -7.6, 7.6, 8.8]) {
      const [x, z] = F.P(u, -1.4);
      const b = new THREE.Mesh(bollGeo, bollardMat);
      b.position.set(x, 0.45, z); b.castShadow = true; scene.add(b);
    }
    // palms: one on the road side on the left, and two inside on the right, as in the photo
    palm(...F.P(-13, -3.5), 7.2); palm(...F.P(11, 4.5), 8.2); palm(...F.P(16, 6.5), 7.6);
  };
  for (const g of GATES) dressGate(g);

  // ---- column i1 (west): the commercial strip along the north, and the rest is generic (below)
  {   // the commercial strip: an 18 m block with a band of dark glass
    const b = block(1, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z1 - 2, 18, commercial, true);
    lamp(b.x0 + 1, b.z1 - 1);
  }

  // ---- column i2 (middle)
  {   // the commercial strip, the middle block
    const b = block(2, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z1 - 2, 18, commercial, true);
    lamp(b.x0 + 1, b.z1 - 1);
  }
  {   // the sunken garden with an amphitheatre (steps down to the north), with trees
    const b = block(2, 10);
    for (let s = 0; s < 3; s++) boxAt(b.x0 + 6, b.x1 - 6, 0, 0.3 * (s + 1), b.z0 + 2 + s * 2, b.z0 + 4 + s * 2, cream);
    tree(b.x0 + 6, b.z0 + 14); tree(b.x1 - 6, b.z0 + 14);
    lamp(b.x0 + 2, b.z0 + 14);
  }
  {   // the play park, as in the club's aerials: a coloured rubber surface, a climbing tower in red, blue and yellow with a
      // slide, a swing set, trees and a lamp
    const b = block(2, 4);
    const rc = document.createElement('canvas'); rc.width = rc.height = 256;
    const rg = rc.getContext('2d');
    const rubber = ['#d94a3d', '#2f7fc1', '#f0c040', '#3f9c5a'];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { rg.fillStyle = rubber[(i + j) % 4]; rg.fillRect(i * 32, j * 32, 32, 32); }
    const rubTex = new THREE.CanvasTexture(rc); rubTex.colorSpace = THREE.SRGBColorSpace;
    flatAt(b.x0 + 4, b.x0 + 18, b.z0 + 6, b.z0 + 18, new THREE.MeshStandardMaterial({ map: rubTex, roughness: 0.9 }), 0.07);
    const playBlue = new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.6 });
    const tx = b.x0 + 11, tz = b.z0 + 12;   // the climbing tower: a red base, a blue platform, a yellow ladder and slide
    boxAt(tx - 2, tx + 2, 0, 1.5, tz - 2, tz + 2, playRed);
    boxAt(tx - 2.4, tx + 2.4, 1.5, 1.7, tz - 2.4, tz + 2.4, playBlue);
    boxAt(tx - 0.8, tx + 0.8, 0, 1.7, tz - 2.5, tz - 2.3, playYellow);
    // the slide runs from the platform's edge (1.6 m) down to the ground 3.2 m out
    const slide = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(3.2, 1.6), 0.08, 0.8), playYellow);
    slide.position.set(tx + 3.8, 0.8, tz); slide.rotation.z = -Math.atan2(1.6, 3.2); slide.castShadow = true; scene.add(slide);
    playSet(b.x1 - 9, b.z0 + 12);
    tree(b.x0 + 4, b.z1 - 4); tree(b.x1 - 4, b.z1 - 4);
    lamp(b.x1 - 2, b.z1 - 2);
  }

  // ---- column i3 (east)
  {   // the commercial plot CP-01: an 18 m block with a band of dark glass, and a paved frontage to the north
    const b = block(3, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z1 - 2, 18, commercial, true);
    lamp(b.x0 + 1, b.z1 - 1);
  }
  {   // the living garden: an octagonal walk (the start point is in its middle), trees and lamps. The player starts here.
    const b = block(3, 4);
    const walk = polyPath(new THREE.Shape(), 5.2, 8, Math.PI / 8);
    walk.holes.push(polyPath(new THREE.Path(), 4.2, 8, Math.PI / 8));
    flatShape(walk, SOCIETY_START.x, 0.07, SOCIETY_START.z, pathMat, true);
    tree(b.x0 + 6, b.z0 + 6); tree(b.x1 - 6, b.z0 + 6); tree(b.x0 + 6, b.z1 - 6); tree(b.x1 - 6, b.z1 - 6);
    lamp(SOCIETY_START.x - 7, SOCIETY_START.z); lamp(SOCIETY_START.x + 7, SOCIETY_START.z - 4);
  }
  {   // the club, as in the club photos: a white colonnade of round arches along the pool, a balustrade with medallions
      // on top and the club's name on the frieze; behind it a hall with a red-tiled hip roof and tall arched windows;
      // a blue mosaic pool with a steel rail, red loungers, and topiary in white planters. The hall, its door and the
      // footprint are unchanged, and the colonnade's piers are solid (the arches are open).
    const b = block(3, 2);
    const hx = b.x0 + 20;                                   // the hall's centre; its door faces the pool (south)
    walkBuilding(hx, b.z0 + 6.5, 19.5, 5.5, 1.2, 0.5, 1.0, 9, 1, 4.0, cream);
    {   // the hall's lights: a row of warm downlights in its 4 m ceiling, and one warm light under them, as the gym has
      const hallZ = b.z0 + 6.5, hallWarm = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
      for (const ox of [-12, -4, 4, 12]) for (const oz of [-2.2, 2.2]) {
        const downlight = new THREE.Mesh(new THREE.CircleGeometry(0.2, 10), hallWarm);
        downlight.rotation.x = Math.PI / 2; downlight.position.set(hx + ox, 3.97, hallZ + oz); scene.add(downlight);
      }
      const hallLight = new THREE.PointLight(0xffd9a6, 22, 18, 2);
      hallLight.position.set(hx, 3.2, hallZ); scene.add(hallLight);
    }
    const place = (geo, mat, pts) => {
      const inst = new THREE.InstancedMesh(geo, mat, pts.length);
      pts.forEach(([x, y, z, turn = 0], n) => {
        quat.setFromAxisAngle(up, turn);
        m4.compose(new THREE.Vector3(x, y, z), quat, one);
        inst.setMatrixAt(n, m4);
      });
      inst.castShadow = true; inst.receiveShadow = true; scene.add(inst);
    };
    // a hip roof: four slopes meeting at a ridge, with its eaves at ye and the ridge at yr
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xa34a2f, roughness: 0.75, side: THREE.DoubleSide });
    const hip = (x0, x1, z0, z1, ye, yr) => {
      const D = z1 - z0, xc = (x0 + x1) / 2, zc = (z0 + z1) / 2, rx = Math.max(0, (x1 - x0) / 2 - D / 2);
      const A = [x0, ye, z0], B = [x1, ye, z0], C = [x1, ye, z1], Dn = [x0, ye, z1], R1 = [xc - rx, yr, zc], R2 = [xc + rx, yr, zc];
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([A, B, R2, A, R2, R1, C, Dn, R1, C, R1, R2, Dn, A, R1, B, C, R2].flat(), 3));
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, roofMat); m.castShadow = true; m.receiveShadow = true; scene.add(m);
    };
    hip(214, 230, b.z0 + 0.5, b.z0 + 12.5, 9, 12.6);

    // tall arched windows in the hall's south wall (the arch shape, tall and narrow)
    const tall = new THREE.Shape();
    { const w = 1.0, hh = 4.0; tall.moveTo(-w, 0); tall.lineTo(w, 0); tall.lineTo(w, hh); tall.absarc(0, hh, w, 0, Math.PI, false); tall.lineTo(-w, 0); }
    place(new THREE.ShapeGeometry(tall), glassDark, [[hx + 7, 1.0, b.z0 + 12.04], [hx + 13, 1.0, b.z0 + 12.04]]);

    // the colonnade: a 1.2 m thick wall of round arches, 4.2 m high, 4 m between arch centres, one arch on the door
    const AZ0 = b.z0 + 14, AT = 1.2, AH = 4.2, AX0 = b.x0 + 0.6, AX1 = b.x1 - 0.6;
    const opens = [];
    for (let k = -4; k <= 4; k++) opens.push(hx + 4 * k);
    const colShape = new THREE.Shape();
    colShape.moveTo(AX0, 0); colShape.lineTo(AX1, 0); colShape.lineTo(AX1, AH); colShape.lineTo(AX0, AH); colShape.lineTo(AX0, 0);
    for (const cx of opens) {
      const hole = new THREE.Path(), w = 1.1, sp = 2.6;
      hole.moveTo(cx - w, 0.15); hole.lineTo(cx - w, sp); hole.absarc(cx, sp, w, Math.PI, 0, true); hole.lineTo(cx + w, 0.15); hole.closePath();
      colShape.holes.push(hole);
    }
    const colonnade = new THREE.Mesh(new THREE.ExtrudeGeometry(colShape, { depth: AT, bevelEnabled: false, curveSegments: 12 }), cream);
    colonnade.position.z = AZ0; colonnade.castShadow = true; colonnade.receiveShadow = true; scene.add(colonnade);
    const piers = [[AX0, opens[0] - 1.1]];                  // the solid parts between the arches
    for (let k = 0; k + 1 < opens.length; k++) piers.push([opens[k] + 1.1, opens[k + 1] - 1.1]);
    piers.push([opens[opens.length - 1] + 1.1, AX1]);
    for (const [p0, p1] of piers) solidBox(p0, p1, AZ0, AZ0 + AT, AH);
    // the cornice, the balustrade and its top rail, the star medallions on the piers, and the name on the frieze
    boxAt(AX0, AX1, AH, AH + 0.12, AZ0 - 0.05, AZ0 + AT + 0.1, cream);
    const balusters = [];
    for (let x = AX0 + 0.2; x <= AX1 - 0.2; x += 0.4) balusters.push([x, AH + 0.57, AZ0 + AT / 2]);
    place(new THREE.BoxGeometry(0.14, 0.9, 0.14), cream, balusters);
    boxAt(AX0, AX1, AH + 0.95, AH + 1.07, AZ0 - 0.02, AZ0 + AT + 0.02, cream);
    place(new THREE.ShapeGeometry(starPath(new THREE.Shape(), 0.55, 0.36, 4)), trim, opens.slice(0, -1).map((cx) => [cx + 2, 3.2, AZ0 + AT + 0.02]));
    const signC = document.createElement('canvas'); signC.width = 1024; signC.height = 56;
    const sg = signC.getContext('2d');
    sg.fillStyle = '#efe6d2'; sg.fillRect(0, 0, 1024, 56);
    sg.fillStyle = '#4b3b2c'; sg.font = 'bold 34px serif'; sg.textAlign = 'center'; sg.textBaseline = 'middle';
    sg.fillText('THE CLUB - Cabanas & Pergolas', 512, 29);
    const signTex = new THREE.CanvasTexture(signC); signTex.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.4), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }));
    sign.position.set(hx, 3.95, AZ0 + AT + 0.03); scene.add(sign);
    // the glass-tiled arch windows of the colonnade's back wall are the tall windows above

    // the pool deck, and the pool: a free-form outline with a rounded end at each side, a blue mosaic floor, and a cream
    // coping that follows the same outline. The straight part is px0..px1 by pz0..pz1; the rail runs along its south edge.
    paved(b.x0 + 4, b.x1 - 4, b.z0 + 12, b.z1 - 4);
    const px0 = b.x0 + 6, px1 = b.x0 + 34, pz0 = b.z0 + 17, pz1 = b.z0 + 25;
    const PC = { x: (px0 + px1) / 2, z: (pz0 + pz1) / 2 };
    const pool = new THREE.Mesh(new THREE.ShapeGeometry(poolPath(new THREE.Shape(), 0)), mosaic());
    pool.rotation.x = -Math.PI / 2; pool.position.set(PC.x, 0.09, PC.z); pool.receiveShadow = true; scene.add(pool);
    // the water itself, a little under the coping: it moves, bends the light from the mosaic, and foams at the edge (water.js)
    scene.add(makeWaterMesh(poolPath(new THREE.Shape(), 0), { x: PC.x, y: 0.11, z: PC.z }));
    const copeP = poolPath(new THREE.Shape(), 0.4);
    copeP.holes.push(poolPath(new THREE.Path(), 0));
    const cope = new THREE.Mesh(new THREE.ExtrudeGeometry(copeP, { depth: 0.12, bevelEnabled: false, curveSegments: 12 }), cream);
    cope.rotation.x = -Math.PI / 2; cope.position.set(PC.x, 0, PC.z); cope.castShadow = true; cope.receiveShadow = true; scene.add(cope);
    const rz = pz1 + 0.6;
    boxAt(px0, px1, 0.95, 1.0, rz - 0.02, rz + 0.02, steel);
    const rail = []; for (let x = px0; x <= px1; x += 2) rail.push([x, 0.475, rz]);
    place(new THREE.BoxGeometry(0.05, 0.95, 0.05), steel, rail);

    // red loungers along the pool's far side, and topiary in white planters
    const redChair = new THREE.MeshStandardMaterial({ color: 0xd7372b, roughness: 0.6 });
    const chairs = [196.5, 199.5, 202.5, 217.5, 220.5, 223.5].map((x) => [x, 0, pz1 + 2.2]);   // two groups, clear of the medallion
    place(new THREE.BoxGeometry(0.6, 0.38, 1.0), redChair, chairs.map(([x, , z]) => [x, 0.19, z]));          // the base
    place(new THREE.BoxGeometry(0.6, 0.08, 1.2), redChair, chairs.map(([x, , z]) => [x, 0.42, z]));          // the seat
    place(new THREE.BoxGeometry(0.6, 0.6, 0.08), redChair, chairs.map(([x, , z]) => [x, 0.76, z - 0.56]));   // the back
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x3f7d3a, roughness: 0.9 });
    const topX = [198, 204, 216, 222];   // along the south edge of the deck
    place(new THREE.CylinderGeometry(0.5, 0.45, 0.6, 8), cream, topX.map((x) => [x, 0.3, 45.5]));   // an octagonal planter
    place(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6), trim, topX.map((x) => [x, 1.25, 45.5]));
    place(new THREE.ConeGeometry(0.55, 2.0, 7), greenMat, topX.map((x) => [x, 2.0, 45.5]));          // a clipped cone, not a ball

    lawn(b.x0 + 6, b.x1 - 6, b.z1 - 4, b.z1 - 2);   // a strip of lawn; the deck fills the rest, with the medallion on it
    tree(b.x0 + 3, b.z1 - 3); tree(b.x1 - 3, b.z1 - 3);
    lamp(b.x0 + 4, b.z1 - 4); lamp(b.x1 - 4, b.z1 - 4);
  }
  {   // the gym, in the west half of the club hall (oak floor, a mirror wall, cardio machines, benches, a cable machine and
      // cove lights), and the pool area: the pool's rounded ends, lane lines, two star motifs, a glass rail, palms and hedges
    const b = block(3, 2);
    const put = (geo, mat, pts) => {
      const inst = new THREE.InstancedMesh(geo, mat, pts.length);
      pts.forEach(([x, y, z, ex = 0, ey = 0], n) => {
        quat.setFromEuler(new THREE.Euler(ex, ey, 0, 'YXZ'));
        m4.compose(new THREE.Vector3(x, y, z), quat, one);
        inst.setMatrixAt(n, m4);
      });
      inst.castShadow = true; inst.receiveShadow = true; scene.add(inst);
    };
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x2d3238, roughness: 0.5, metalness: 0.5 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.9 });

    // the gym: the oak floor, the mirror wall on the north side, and the machines
    const woodC = document.createElement('canvas'); woodC.width = 256; woodC.height = 256;
    const wg = woodC.getContext('2d');
    for (let i = 0; i < 8; i++) { wg.fillStyle = ['#b87f4c', '#a8703f', '#c08c57'][i % 3]; wg.fillRect(0, i * 32, 256, 32); }
    wg.fillStyle = 'rgba(60,35,15,0.35)';
    for (let i = 0; i < 8; i++) { wg.fillRect(0, i * 32, 256, 2); wg.fillRect((i * 97) % 256, i * 32, 2, 32); }
    const woodTex = new THREE.CanvasTexture(woodC); woodTex.colorSpace = THREE.SRGBColorSpace;
    const gymFloor = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 9), new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.6 }));
    gymFloor.rotation.x = -Math.PI / 2; gymFloor.position.set(198.25, 0.1, 16.5); gymFloor.receiveShadow = true; scene.add(gymFloor);
    const mirror = new THREE.Mesh(new THREE.PlaneGeometry(12.5, 2.4), new THREE.MeshStandardMaterial({ color: 0xf2f7f9, metalness: 0.5, roughness: 0.06, envMapIntensity: 2 }));
    mirror.position.set(198.25, 1.9, 11.56); scene.add(mirror);
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x5b6168, roughness: 0.5, metalness: 0.6 });
    put(new THREE.BoxGeometry(12.5, 0.08, 0.5), rackMat, [[198.25, 0.5, 12.2], [198.25, 1.0, 12.2]]);
    const dumbbells = [];
    for (let x = 192.4; x <= 204.2; x += 0.42) { dumbbells.push([x, 0.63, 12.2]); dumbbells.push([x, 1.13, 12.2]); }
    put(new THREE.BoxGeometry(0.36, 0.18, 0.18), blackMat, dumbbells);
    // four treadmills facing the mirror: a frame, a belt, two uprights and a console
    const T = 14.5, treadX = [193.2, 195.7, 198.2, 200.7];
    put(new THREE.BoxGeometry(0.9, 0.22, 2.0), frameMat, treadX.map((x) => [x, 0.2, T]));
    put(new THREE.BoxGeometry(0.78, 0.04, 1.7), blackMat, treadX.map((x) => [x, 0.33, T + 0.05]));
    put(new THREE.BoxGeometry(0.1, 1.2, 0.1), frameMat, treadX.flatMap((x) => [[x - 0.36, 0.8, T - 1.1], [x + 0.36, 0.8, T - 1.1]]));
    put(new THREE.BoxGeometry(0.7, 0.4, 0.1), blackMat, treadX.map((x) => [x, 1.35, T - 1.1]));
    treadX.forEach((x) => solidBox(x - 0.5, x + 0.5, T - 1.0, T + 1.0, 1.4));
    // three flat benches, and a cable machine with its weight stack
    const benchX = [193.5, 197.0, 200.5];
    put(new THREE.BoxGeometry(0.4, 0.35, 1.0), frameMat, benchX.map((x) => [x, 0.18, 18.6]));
    put(new THREE.BoxGeometry(0.5, 0.12, 1.2), blackMat, benchX.map((x) => [x, 0.5, 18.6]));
    benchX.forEach((x) => solidBox(x - 0.3, x + 0.3, 18.0, 19.2, 0.6));
    put(new THREE.BoxGeometry(0.1, 2.4, 0.1), frameMat, [[202.9, 1.2, 19.4], [204.1, 1.2, 19.4]]);
    put(new THREE.BoxGeometry(0.42, 1.2, 0.24), blackMat, [[203.5, 0.6, 19.4]]);
    solidBox(202.6, 204.4, 19.0, 19.8, 2.4);
    // cove lights along the ceiling, and downlights under it
    const warm = new THREE.MeshBasicMaterial({ color: 0xffe2b0 });
    put(new THREE.BoxGeometry(12.5, 0.1, 0.45), warm, [[198.25, 3.9, 13.0], [198.25, 3.9, 20.0]]);
    const downlights = [];
    for (const x of [193, 198, 203]) for (const z of [13.5, 16.5, 19.5]) downlights.push([x, 3.985, z, Math.PI / 2, 0]);
    put(new THREE.CircleGeometry(0.16, 8), warm, downlights);   // eight sides: a small recessed light
    const gymLight = new THREE.PointLight(0xffd9a6, 30, 16, 2);   // the room is under the ceiling, so it gets one warm light
    gymLight.position.set(198.25, 3.4, 16.5); scene.add(gymLight);
    // the gym's glass wall, behind the colonnade (seen through its arches), with cream mullions
    const gymGlass = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 3.4), new THREE.MeshStandardMaterial({ color: 0x33495a, roughness: 0.1, metalness: 0.3 }));
    gymGlass.position.set(198.5, 2.5, 22.04); scene.add(gymGlass);
    put(new THREE.BoxGeometry(0.1, 3.4, 0.06), cream, [191.8, 194.8, 197.8, 200.8, 203.8].map((x) => [x, 2.5, 22.07]));

    // the pool's floor motifs: two eight-point stars in light blue, in the lanes' middle
    const starMat = new THREE.MeshStandardMaterial({ color: 0x8fd6f0, roughness: 0.2 });
    put(new THREE.ShapeGeometry(starPath(new THREE.Shape(), 1.0, 0.5, 8)), starMat,
      [[203, 0.096, 31, -Math.PI / 2, 0], [217, 0.096, 31, -Math.PI / 2, 0]]);
    put(new THREE.BoxGeometry(27.6, 0.01, 0.1), new THREE.MeshStandardMaterial({ color: 0xe8f4f8, roughness: 0.4 }),
      [29, 31, 33].map((z) => [210, 0.095, z]));                                   // the lane lines
    const glassRail = new THREE.Mesh(new THREE.BoxGeometry(28.0, 0.85, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xcfe9f5, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2 }));
    glassRail.position.set(210, 0.52, 35.6); scene.add(glassRail);
    // the paving medallion on the deck south of the pool: an eight-point star with rings, in the paving's sand colours
    const medC = document.createElement('canvas'); medC.width = medC.height = 512;
    const mc = medC.getContext('2d');
    mc.fillStyle = '#d8c7a4'; mc.fillRect(0, 0, 512, 512);
    const starC = (R, r, fill) => {   // the same eight points as the shape below, in canvas pixels (71 px to the metre)
      mc.beginPath();
      for (let k = 0; k < 16; k++) {
        const a = Math.PI / 2 + (k / 16) * Math.PI * 2, rad = k % 2 === 0 ? R : r;
        const x = 256 + Math.cos(a) * rad, y = 256 + Math.sin(a) * rad;
        if (k === 0) mc.moveTo(x, y); else mc.lineTo(x, y);
      }
      mc.closePath();
      if (fill) mc.fill(); else mc.stroke();
    };
    mc.fillStyle = '#c9ad84'; starC(250, 150, true);
    mc.strokeStyle = '#7a5a3a'; mc.lineWidth = 8; starC(250, 150, false); starC(190, 114, false);
    mc.fillStyle = '#b08a5e'; starC(120, 72, true);
    const medTex = new THREE.CanvasTexture(medC); medTex.colorSpace = THREE.SRGBColorSpace;
    medTex.repeat.set(1 / 7.2, 1 / 7.2); medTex.offset.set(0.5, 0.5);   // the canvas covers a 7.2 m square, centred
    const medallion = new THREE.Mesh(new THREE.ShapeGeometry(starPath(new THREE.Shape(), 3.6, 2.16, 8)),
      new THREE.MeshStandardMaterial({ map: medTex, roughness: 0.7 }));
    medallion.rotation.x = -Math.PI / 2; medallion.position.set(210, 0.075, 41); medallion.receiveShadow = true; scene.add(medallion);
    // the palms: a trunk, and seven leaves tilted down
    const palms = [[192.3, 39.5], [228.3, 39.5], [195.5, 43.5], [224.5, 43.5]];
    put(new THREE.CylinderGeometry(0.18, 0.28, 6.0, 8), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.9 }),
      palms.map(([x, z]) => [x, 3.0, z]));
    const fronds = [];
    for (const [x, z] of palms) for (let k = 0; k < 7; k++) {
      const phi = (k / 7) * Math.PI * 2, a = 0.5;
      const dx = Math.cos(a) * Math.sin(phi), dy = -Math.sin(a), dz = Math.cos(a) * Math.cos(phi);
      fronds.push([x + dx * 1.6, 6.2 + dy * 1.6, z + dz * 1.6, a, phi]);
    }
    const leaf = new THREE.Shape();   // a leaf: pointed at both ends, lying along z
    leaf.moveTo(0, -1.6); leaf.bezierCurveTo(0.45, -0.7, 0.45, 0.7, 0, 1.6); leaf.bezierCurveTo(-0.45, 0.7, -0.45, -0.7, 0, -1.6);
    const leafGeo = new THREE.ShapeGeometry(leaf); leafGeo.rotateX(-Math.PI / 2);
    put(leafGeo, new THREE.MeshStandardMaterial({ color: 0x3f7d3a, roughness: 0.8, side: THREE.DoubleSide }), fronds);
    // hedges: beside the pool's west end, and along the lawn's south edge
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2f6b34, roughness: 0.9 });
    put(new THREE.BoxGeometry(0.8, 0.9, 8.5), hedgeMat, [[190.8, 0.45, 31]]);
    put(new THREE.BoxGeometry(32, 0.9, 0.8), hedgeMat, [[210, 0.45, 47.6]]);
  }

  // ---- the rest of the township, from the roof plan. Carnesia's 15 towers go on the blocks its rows and columns cover (the
  // sources give no coordinates, so these are placements). Paeonia's nine towers P-1 to P-9 go where the plan puts them,
  // mapped onto the grid: [i, j, floors], with the RERA floor count of each block (26 or 28).
  const PAEONIA = [[5, 6, 26], [5, 7, 28], [3, 9, 26], [4, 6, 28], [1, 9, 28], [1, 7, 26], [2, 8, 26], [3, 8, 28], [4, 8, 26]];
  const CARNESIA = [[3, 1], [2, 1], [1, 2], [1, 3], [1, 4], [4, 5], [5, 5], [4, 4], [4, 3], [4, 2], [3, 3], [2, 3]];   // 12 single towers; C-6, C-7 and C-8 are below
  const paeoniaAt = (i, j) => PAEONIA.find(([pi, pj]) => pi === i && pj === j);
  const carnesiaAt = (i, j) => CARNESIA.some(([ci, cj]) => ci === i && cj === j);
  {   // the north gate's entrance: a path from the gate, and an octagonal fountain on it
    const b = block(4, 0);
    paved(270 - 1.2, 270 + 1.2, B.z0 + B.t + 4, b.z1);
    lawn(b.x0, b.x1, b.z0, b.z1);
    scene.add(makeWaterMesh(polyPath(new THREE.Shape(), 3.5, 8, Math.PI / 8), { x: 270, y: 0.11, z: b.z0 + 24 }));   // the fountain's water (water.js)
    const copingF = polyPath(new THREE.Shape(), 3.9, 8, Math.PI / 8);   // a stone coping round the basin
    copingF.holes.push(polyPath(new THREE.Path(), 3.5, 8, Math.PI / 8));
    const coping = new THREE.Mesh(new THREE.ExtrudeGeometry(copingF, { depth: 0.3, bevelEnabled: false }), cream);
    coping.rotation.x = -Math.PI / 2; coping.position.set(270, 0, b.z0 + 24); coping.castShadow = true; coping.receiveShadow = true; scene.add(coping);
    tree(b.x0 + 5, b.z0 + 9); tree(b.x1 - 5, b.z0 + 9); tree(b.x0 + 5, b.z1 - 5); tree(b.x1 - 5, b.z1 - 5);
    lamp(270 - 5, b.z0 + 6); lamp(270 + 5, b.z0 + 6);
  }
  {   // the Zinnia gate's entrance: a path from the south gate, with trees and a lamp
    const b = block(1, 10);
    lawn(b.x0, b.x1, b.z0, b.z1);
    paved(90 - 1.2, 90 + 1.2, b.z0, B.z1 - B.t - 4);
    tree(b.x0 + 5, b.z0 + 5); tree(b.x1 - 5, b.z0 + 5); tree(b.x0 + 5, b.z1 - 5); tree(b.x1 - 5, b.z1 - 5);
    lamp(b.x1 - 2, b.z1 - 2);
  }
  {   // the Grand Plaza, paved, with two trees (as in the plan)
    const b = block(4, 7);
    paved(b.x0 + 4, b.x1 - 4, b.z0 + 4, b.z1 - 4);
    tree(b.x0 + 3, b.z1 - 3); tree(b.x1 - 3, b.z1 - 3);
    lamp(b.x0 + 2, b.z0 + 2);
  }
  {   // the tennis court (the plan's tennis courts)
    const b = block(2, 9);
    court(b.x0 + 12, b.x0 + 28, b.z0 + 10, b.z0 + 22);
    tree(b.x0 + 4, b.z0 + 4); tree(b.x1 - 4, b.z1 - 4); tree(b.x1 - 4, b.z0 + 4);
    lamp(b.x0 + 2, b.z1 - 2); lamp(b.x1 - 2, b.z0 + 2);
  }
  {   // the medical facility plot, a 12 m block with a band of dark glass
    const b = block(5, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z1 - 2, 12, cream, true);
    lamp(b.x0 + 1, b.z1 - 1);
  }
  {   // the primary school reserve: a 9 m block, with its field to the south
    const b = block(5, 9);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z0 + 26, 9, school, false);
    lawn(b.x0, b.x1, b.z0 + 27, b.z1);
    tree(b.x0 + 4, b.z1 - 4); tree(b.x1 - 4, b.z1 - 4);
    lamp(b.x0 + 2, b.z1 - 2);
  }
  {   // the police station: an 8 m block at the south-east
    const b = block(5, 8);
    plainBlock(b.x0 + 6, b.x1 - 6, b.z0 + 6, b.z1 - 6, 8, cream, false);
    lamp(b.x1 - 2, b.z1 - 2);
  }

  {   // C-6, C-7 and C-8: each covers two blocks, as the photo's paired cells show
    for (const [p, q] of [[[1, 5], [2, 5]], [[1, 6], [2, 6]], [[3, 5], [3, 6]]]) {
      const a = block(...p), b = block(...q);
      const x0 = Math.min(a.x0, b.x0) + 8, x1 = Math.max(a.x1, b.x1) - 8, z0 = Math.min(a.z0, b.z0) + 8, z1 = Math.max(a.z1, b.z1) - 8;
      const floors = [26, 27, 28][(p[0] + p[1]) % 3];
      tower(x0, x1, z0, z1, floors * 3.1, { floors });
      tree(a.x0 + 4, a.z0 + 4); lamp(a.x0 + 2, a.z1 - 2);
    }
  }
  // every other block: a Carnesia or Paeonia tower, or a lawn with trees and a lamp
  const laidOut = new Set(['1,0', '2,0', '3,0', '2,10', '2,4', '3,2', '3,4', '4,0', '1,10', '4,7', '2,9', '4,9', '5,0', '5,9', '5,8', '1,5', '2,5', '1,6', '2,6', '3,5', '3,6']);
  for (const [i, j] of SOCIETY_BLOCKS) {
    if (laidOut.has(`${i},${j}`)) continue;
    if (i === 1 && j === 1) {   // the two towers either side of the Carnesia gate, as in the photo: tall, close and cream
      tower(78, 96, -51, -39, 28 * 3.1, { floors: 28, tone: 0xf3e9d4 });   // north of the gate passage (z -37 to -23)
      tower(78, 96, -21, -9, 28 * 3.1, { floors: 28, tone: 0xf3e9d4 });    // south of it
      continue;
    }
    const b = block(i, j);
    const p = paeoniaAt(i, j);
    if (p || carnesiaAt(i, j)) {
      const floors = p ? p[2] : [26, 27, 28][(i + j) % 3];   // Paeonia's RERA floors, or Carnesia's 26 to 28, about 3.1 m a floor
      tower(b.x0 + 8, b.x1 - 8, b.z0 + 8, b.z1 - 8, floors * 3.1, { floors });
      tree(b.x0 + 4, b.z0 + 4); tree(b.x1 - 4, b.z1 - 4);
      lamp(b.x0 + 2, b.z1 - 2);
    } else {
      tree(b.x0 + 5, b.z0 + 5); tree(b.x1 - 5, b.z1 - 5);
      lamp(b.x0 + 2, b.z1 - 2);
    }
  }
  {   // the cricket ground: a 20 m pitch of clay-coloured soil along z, with white creases at each end, on the lawn
    const b = block(4, 9);
    const cx = (b.x0 + b.x1) / 2, pz0 = b.z0 + 9.94, pz1 = pz0 + 20.12;
    flatAt(cx - 1.52, cx + 1.52, pz0, pz1, new THREE.MeshStandardMaterial({ color: 0xd6c08c, roughness: 1 }), 0.07);
    for (const cz of [pz0 + 1.22, pz1 - 1.22]) flatAt(cx - 1.6, cx + 1.6, cz - 0.04, cz + 0.04, lineMat, 0.08);
    tree(b.x0 + 5, b.z0 + 5); tree(b.x1 - 5, b.z1 - 5);
    lamp(b.x0 + 2, b.z1 - 2);
  }

  {   // each tower's lobby on its south side, and its name plate hung beside it: the number from the roof plan
    const TAGS = {
      'C-1': [[3, 1]], 'C-2': [[2, 1]], 'C-3': [[1, 2]], 'C-4': [[1, 3]], 'C-5': [[1, 4]],
      'C-6': [[1, 5], [2, 5]], 'C-7': [[1, 6], [2, 6]], 'C-8': [[3, 5], [3, 6]],
      'C-9': [[4, 5]], 'C-10': [[5, 5]], 'C-11': [[4, 4]], 'C-12': [[4, 3]], 'C-13': [[4, 2]], 'C-14': [[3, 3]], 'C-15': [[2, 3]],
      'P-1': [[4, 8]], 'P-2': [[3, 8]], 'P-3': [[2, 8]], 'P-4': [[1, 7]], 'P-5': [[1, 9]], 'P-6': [[3, 9]], 'P-7': [[4, 6]], 'P-8': [[5, 6]], 'P-9': [[5, 7]],
    };
    const lobbyGlass = new THREE.MeshStandardMaterial({ color: 0x3e5a6e, roughness: 0.15, metalness: 0.3 });   // the lobby's glass front
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb08d3a, roughness: 0.4, metalness: 0.6 });       // the plate's edges
    for (const [name, cells] of Object.entries(TAGS)) {
      const bs = cells.map(([i, j]) => block(i, j));
      const x0 = Math.min(...bs.map((b) => b.x0)) + 8, x1 = Math.max(...bs.map((b) => b.x1)) - 8;
      const z1 = Math.max(...bs.map((b) => b.z1)) - 8;
      // the lobby: a double-height glass front on the tower's south side, 14 m wide and 5 m deep, under a canopy on two columns
      const cx = (x0 + x1) / 2, lz = z1 + 2.5;
      const lobby = new THREE.Mesh(new THREE.BoxGeometry(14, 6.4, 5), lobbyGlass);
      lobby.position.set(cx, 3.2, lz); lobby.castShadow = true; lobby.receiveShadow = true; scene.add(lobby);
      solidBox(cx - 7, cx + 7, z1, z1 + 5, 6.4);
      for (const ox of [-6.4, 6.4]) {
        const column = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 6.8, 10), cream);
        column.position.set(cx + ox, 3.4, lz + 2.2); column.castShadow = true; scene.add(column);
      }
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(15, 0.5, 6), cream);
      canopy.position.set(cx, 7.05, lz + 0.5); canopy.castShadow = true; canopy.receiveShadow = true; scene.add(canopy);
      // the name plate: a small brass-edged plate hung from a bracket on a post, beside the lobby, readable from both sides
      const sx = cx + 9.2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.5, 6), steel);
      post.position.set(sx, 1.75, lz); post.castShadow = true; scene.add(post);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 0.06), steel);
      arm.position.set(sx + 1.3, 3.47, lz); scene.add(arm);
      const tc = document.createElement('canvas'); tc.width = 512; tc.height = 192;
      const tg = tc.getContext('2d');
      tg.fillStyle = '#1b1f25'; tg.fillRect(0, 0, 512, 192);
      tg.strokeStyle = '#e9c46a'; tg.lineWidth = 10; tg.strokeRect(5, 5, 502, 182);
      tg.fillStyle = '#d9d2bf'; tg.textAlign = 'center'; tg.textBaseline = 'middle';
      tg.font = 'bold 34px sans-serif'; tg.fillText(name[0] === 'C' ? 'CARNESIA' : 'PAEONIA', 256, 56);
      tg.fillStyle = '#ffffff'; tg.font = 'bold 84px sans-serif'; tg.fillText(name, 256, 130);
      const tex = new THREE.CanvasTexture(tc); tex.colorSpace = THREE.SRGBColorSpace;
      const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 });
      const plate = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 0.08), [brassMat, brassMat, brassMat, brassMat, faceMat, faceMat]);
      plate.position.set(sx + 1.2, 2.95, lz); plate.castShadow = true; scene.add(plate);
    }
  }

  // street lamps in the gardens: a pole and a head, as one instanced mesh each
  if (lampPts.length) {
    const n = lampPts.length;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 6), steel, n);
    const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.18, 0.35), lampMat, n);
    lampPts.forEach(([x, z], k) => {
      m4.makeTranslation(x, 2.1, z); poles.setMatrixAt(k, m4);
      m4.makeTranslation(x, 4.3, z); heads.setMatrixAt(k, m4);
    });
    poles.castShadow = true; heads.castShadow = true;
    scene.add(poles, heads);
  }
}
