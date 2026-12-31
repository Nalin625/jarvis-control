// Building types for the city, each with its own proportions and materials: office towers, hotels, shopping centres,
// industrial sheds and older buildings. Also the parts a real building has: a parapet and stair-head on the roof, a
// recessed entrance with a canopy, pilasters, and fire escapes. world.js picks a type for each building in its block
// loop. Everything is built from boxes and cylinders, so it adds to the existing collisions and shadows the same way.
import * as THREE from 'three';
import { brickMaps } from './realmat.js';
import { facadeBox } from './facade.js';

// The walls of a building drawn by its group, with real windows (facade.js). The group's frame is the lot's.
// Without the walls it falls back to a plain painted box.
function wallsIn(M, G, x0, x1, z0, z1, h, kind, tint, fallbackStyle, roughness) {
  if (!M.walls) return facadeBox(G, x0, x1, z0, z1, 0, h, fallbackStyle, tint, roughness);
  M.walls.body(lotOf(G), (x1 - x0) / 2, (z1 - z0) / 2, 0, h, kind, tint);
}
// a group's frame as the lot it stands for (its base, its centre and its turn)
function lotOf(G) {
  return { wx: G.position.x, base: G.position.y, wz: G.position.z, a: -G.rotation.y };
}

const BOX = new THREE.BoxGeometry(1, 1, 1);

function canvasTex(c, rx = 1, ry = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

// the same picture with its own repeat (shares the image, so it is cheap)
function rep(t, rx, ry) {
  const c = t.clone();
  c.repeat.set(rx, ry);
  c.needsUpdate = true;
  return c;
}

// Seeded random numbers, so the buildings are the same every time.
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

// A box between absolute extents: x0..x1, y0..y1 (height), z0..z1.
// a unit cube whose UVs are in metres, so a tile of `tile` metres repeats at its true size on every face
function tiledBox(tile, dx, dy, dz) {
  const g = new THREE.BoxGeometry(1, 1, 1), uv = g.attributes.uv;
  // BoxGeometry's faces in order: +x, -x, +y, -y, +z, -z, four corners each
  const su = [dz, dz, dx, dx, dx, dx], sv = [dy, dy, dz, dz, dy, dy];
  for (let f = 0; f < 6; f++) for (let k = 4 * f; k < 4 * f + 4; k++) {
    uv.setXY(k, (uv.getX(k) * su[f]) / tile, (uv.getY(k) * sv[f]) / tile);
  }
  return g;
}
function box(scene, x0, x1, z0, z1, y0, y1, mat, shadow = true) {
  const m = new THREE.Mesh(mat.userData.tileM ? tiledBox(mat.userData.tileM, x1 - x0, y1 - y0, z1 - z0) : BOX, mat);
  m.scale.set(x1 - x0, y1 - y0, z1 - z0);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = shadow;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

function cyl(scene, x, z, y0, y1, r, mat) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 8), mat);
  m.position.set(x, (y0 + y1) / 2, z);
  m.castShadow = true;
  scene.add(m);
  return m;
}

// Textures, drawn once.
// Brick walls: real brick courses from realmat.js, on a 2.4 m tile. box() gives these walls UVs in metres (tiledBox).
const BRICK_TILE = 2.4;
function brickMaterial() {
  const b = brickMaps();
  const m = new THREE.MeshStandardMaterial({ map: b.albedo, normalMap: b.normal, roughnessMap: b.orm, roughness: 1 });
  m.userData.tileM = BRICK_TILE;
  return m;
}

// Glass curtain wall: one bay per tile, 1.5 m wide and 3.2 m high (a floor), with a spandrel panel at the bottom.
function glassTex() {
  const W = 128, H = 256, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#7aa0b8');
  grd.addColorStop(1, '#2b4256');
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.12)';
  g.beginPath(); g.moveTo(20, 0); g.lineTo(60, 0); g.lineTo(20, H - 40); g.lineTo(-20, H - 40); g.fill();
  g.fillStyle = '#c4cbd1';
  g.fillRect(0, 0, 6, H);
  g.fillRect(W - 6, 0, 6, H);
  g.fillRect(0, H - 34, W, 34);
  return canvasTex(c);
}

// Corrugated metal: vertical ridges with rust streaks low down.
function corrugatedTex() {
  const W = 128, H = 128, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d'), r = rng(23);
  for (let x = 0; x < W; x += 16) {
    const grd = g.createLinearGradient(x, 0, x + 16, 0);
    grd.addColorStop(0, '#7d868e');
    grd.addColorStop(0.5, '#d2d9df');
    grd.addColorStop(1, '#7d868e');
    g.fillStyle = grd;
    g.fillRect(x, 0, 16, H);
  }
  for (let i = 0; i < 14; i++) {
    g.fillStyle = `rgba(150,80,40,${0.12 + r() * 0.14})`;
    g.fillRect(r() * W, H * 0.4 + r() * H * 0.6, 3 + r() * 5, H * 0.6);
  }
  return canvasTex(c);
}

// Old plaster: a dirty warm tone, damp stains at the foot, cracks, and patches where the plaster has come off.
function oldPlasterTex() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d'), r = rng(37);
  g.fillStyle = '#c2b59b';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 26; i++) {
    const x = r() * S, w = 6 + r() * 16;
    const grd = g.createLinearGradient(0, 0, 0, S);
    grd.addColorStop(0, 'rgba(70,60,45,0.2)');
    grd.addColorStop(1, 'rgba(70,60,45,0)');
    g.fillStyle = grd;
    g.fillRect(x, 0, w, S);
  }
  g.fillStyle = 'rgba(60,70,60,0.22)';
  g.fillRect(0, S - 40, S, 40);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = '#9d5a44';
    g.fillRect(r() * S, r() * S, 14 + r() * 26, 10 + r() * 22);
  }
  g.strokeStyle = 'rgba(50,40,30,0.5)';
  g.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    let x = r() * S, y = r() * S;
    g.moveTo(x, y);
    for (let s = 0; s < 5; s++) { x += (r() - 0.5) * 30; y += 8 + r() * 10; g.lineTo(x, y); }
    g.stroke();
  }
  return canvasTex(c);
}

// The shared materials for the types below, made once.
export function makeArchMaterials(facade) {
  return {
    brick: brickMaterial(),
    glass: new THREE.MeshStandardMaterial({ map: glassTex(), roughness: 0.25, metalness: 0.2 }),
    corrugated: new THREE.MeshStandardMaterial({ map: corrugatedTex(), roughness: 0.55, metalness: 0.35 }),
    oldPlaster: new THREE.MeshStandardMaterial({ map: oldPlasterTex(), roughness: 0.95 }),
    facade,
    steel: new THREE.MeshStandardMaterial({ color: 0x6b7279, roughness: 0.5, metalness: 0.5 }),
    roofSheet: new THREE.MeshStandardMaterial({ color: 0xb9c0c6, roughness: 0.7, metalness: 0 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1f2a33, roughness: 0.3, metalness: 0.2 }),
    door: new THREE.MeshStandardMaterial({ color: 0x3b2a20, roughness: 0.6 }),
    trim: new THREE.MeshStandardMaterial({ color: 0xf1ebe0, roughness: 0.7 }),
    parapet: new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: 0.8 }),
    stairHead: new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.8 }),
    roofTile: new THREE.MeshStandardMaterial({ color: 0x7c5a48, roughness: 0.8 }),
    sign: new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xffb84a, emissiveIntensity: 0.9 }),
  };
}

// The road-facing face of a building, if it has one (b.front is the outward direction, e.g. [0, -1] for a road on -z).
// slab(u0, u1, y0, y1, d0, d1, mat) puts a box on that face: u runs along the face, d out from it (negative = inside).
function faceOf(b) {
  if (!b.front) return null;
  const [dx, dz] = b.front, w = b.x1 - b.x0, d = b.z1 - b.z0;
  const cx = (b.x0 + b.x1) / 2 + dx * w / 2, cz = (b.z0 + b.z1) / 2 + dz * d / 2;
  const slab = (u0, u1, y0, y1, d0, d1, mat, scene) => {
    const dA = Math.min(d0, d1), dB = Math.max(d0, d1), uA = Math.min(u0, u1), uB = Math.max(u0, u1);
    const xr = dx !== 0 ? [cx + dx * dA, cx + dx * dB] : [cx + uA, cx + uB];
    const zr = dx !== 0 ? [cz + uA, cz + uB] : [cz + dz * dA, cz + dz * dB];
    return box(scene, Math.min(...xr), Math.max(...xr), Math.min(...zr), Math.max(...zr), y0, y1, mat);
  };
  // a point on the face, u along and d out
  const at = (u, d) => (dx !== 0 ? [cx + dx * d, cz + u] : [cx + u, cz + dz * d]);
  return { cx, cz, dx, dz, w, d, slab, at };
}

// The roof edge: a parapet on all four sides, a stair-head with a door, and two air conditioning units.
export function roofEdge(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, t = 0.45, ph = 0.9;
  box(scene, x0, x1, z0, z0 + t, h, h + ph, M.parapet);
  box(scene, x0, x1, z1 - t, z1, h, h + ph, M.parapet);
  box(scene, x0, x0 + t, z0, z1, h, h + ph, M.parapet);
  box(scene, x1 - t, x1, z0, z1, h, h + ph, M.parapet);
  if (x1 - x0 > 8 && z1 - z0 > 8) {
    const sx = x0 + (x1 - x0) * (0.5 + rnd() * 0.25), sz = z0 + 1.6;
    box(scene, sx, sx + 2.4, sz, sz + 2.8, h, h + 2.6, M.stairHead);
    box(scene, sx + 0.8, sx + 1.6, sz + 2.8, sz + 2.86, h, h + 2.1, M.door, false);
    box(scene, x0 + 2, x0 + 3.6, z1 - 3.2, z1 - 1.8, h, h + 1.1, M.steel);
    box(scene, x1 - 4.5, x1 - 2.9, z1 - 3.2, z1 - 1.8, h, h + 1.1, M.steel);
  }
}

// A recessed entrance on the road-facing face: a dark doorway in a pale frame, under a canopy on two posts.
export function entrance(scene, M, F) {
  if (!F) return;
  F.slab(-0.9, 0.9, 0, 0.25, 0, 0.12, M.trim, scene);                 // threshold
  F.slab(-1.0, -0.8, 0, 2.7, 0, 0.14, M.trim, scene);                  // jambs
  F.slab(0.8, 1.0, 0, 2.7, 0, 0.14, M.trim, scene);
  F.slab(-1.0, 1.0, 2.7, 2.95, 0, 0.14, M.trim, scene);                 // head
  F.slab(-0.8, 0.8, 0.25, 2.7, -0.25, 0.02, M.door, scene);            // the door, set back in the opening
  F.slab(-1.5, 1.5, 3.05, 3.25, 0, 1.3, M.dark, scene);                // canopy
  for (const u of [-1.35, 1.35]) {
    const [px, pz] = F.at(u, 1.25);
    cyl(scene, px, pz, 0, 3.05, 0.07, M.steel);
  }
}

// An office tower: a glass curtain wall, a setback crown, a plant room on the roof, a recessed entrance.
// The glass of the towers: each one takes a tint from its position, so neighbouring towers differ.
const OFFICE_TINTS = [0xffffff, 0xa8d4cc, 0xe6d2a6, 0xb3c8e6, 0xd0d6dc];

export function buildOffice(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, w = x1 - x0, d = z1 - z0;
  const tint = OFFICE_TINTS[Math.abs(Math.round(x0 * 7 + z0 * 13)) % OFFICE_TINTS.length];
  facadeBox(scene, x0, x1, z0, z1, 0, h, M.styles.curtain, tint, 0.2, 0.35);
  // the real mullions and floor fins of the curtain wall, out from the glass
  if (M.walls) M.walls.frame(lotOf(scene), (x1 - x0) / 2, (z1 - z0) / 2, 0, h);
  let top = h;
  if (h >= 30) {
    box(scene, x0 + 3, x1 - 3, z0 + 3, z1 - 3, h, h + 5, M.steel);           // the setback crown
    top = h + 5;
    roofEdge(scene, M, { x0: x0 + 3, x1: x1 - 3, z0: z0 + 3, z1: z1 - 3, h: top }, rnd);
  } else {
    roofEdge(scene, M, { x0, x1, z0, z1, h }, rnd);
  }
  box(scene, x0 + w * 0.3, x0 + w * 0.3 + 4, z0 + d * 0.4, z0 + d * 0.4 + 3, top, top + 2.4, M.steel);   // plant room
  entrance(scene, M, faceOf(b));
}

// A hotel: a cream plaster front with the window pattern, a porch with columns, and a lit sign on the roof.
export function buildHotel(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, w = x1 - x0, d = z1 - z0;
  wallsIn(M, scene, x0, x1, z0, z1, h, 'plaster', 0xf1ebe0, M.styles.plaster, 0.85);
  roofEdge(scene, M, { x0, x1, z0, z1, h }, rnd);
  const F = faceOf(b);
  if (F) {
    F.slab(-w / 2 + 2, w / 2 - 2, h - 2.6, h + 1.8, 0, 0.35, M.sign, scene);      // the lit sign on the roof edge
    F.slab(-w / 2 + 1, w / 2 - 1, 4.5, 4.8, 0, 2.4, M.trim, scene);             // porch roof
    for (const u of [-5, -2, 2, 5]) {
      const [px, pz] = F.at(u, 2.2);
      cyl(scene, px, pz, 0, 4.5, 0.22, M.trim);
    }
    entrance(scene, M, F);
  }
}

// An industrial shed: corrugated metal walls, a shallow pitched roof, two loading docks on the road side, and a vent pipe.
export function buildIndustrial(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, w = x1 - x0, d = z1 - z0;
  const wall = new THREE.MeshStandardMaterial({
    map: rep(M.corrugated.map, Math.max(1, w / 1.6), 1), color: [0xffffff, 0xb8c4cc, 0xd9c9a3][Math.floor(rnd() * 3)],
    roughness: 0.55, metalness: 0.35,
  });
  box(scene, x0, x1, z0, z1, 0, h, wall);
  const sh = new THREE.Shape();
  sh.moveTo(-w / 2 - 0.6, 0); sh.lineTo(w / 2 + 0.6, 0); sh.lineTo(0, 2.4); sh.closePath();
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), M.roofSheet);
  roof.position.set((x0 + x1) / 2, h, z0); roof.castShadow = true; roof.receiveShadow = true;
  scene.add(roof);
  const F = faceOf(b);
  if (F) for (const u of [-w / 4, w / 4]) F.slab(u - 1.8, u + 1.8, 0, 3.8, -0.1, 0.05, M.dark, scene);
  cyl(scene, x0 + w * 0.3, z0 + d * 0.4, h, h + 3.5, 0.25, M.steel);
}

// A shopping centre: a low concrete block with a long glass frontage, a deep canopy, pilasters and a coloured sign band.
export function buildShopping(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, w = x1 - x0;
  wallsIn(M, scene, x0, x1, z0, z1, h, 'commercial', 0xffffff, M.styles.commercial, 0.7);
  roofEdge(scene, M, { x0, x1, z0, z1, h }, rnd);
  const F = faceOf(b);
  if (!F) return;
  const sign = new THREE.MeshStandardMaterial({ color: [0xd32f2f, 0x1e88e5, 0x43a047, 0xfb8c00][Math.floor(rnd() * 4)], roughness: 0.6 });
  F.slab(-w / 2 + 1, w / 2 - 1, 0.4, 6, 0, 0.15, M.dark, scene);                     // glass frontage
  F.slab(-w / 2 + 0.5, w / 2 - 0.5, 6.4, 7.6, 0, 1.4, M.trim, scene);                // deep canopy
  F.slab(-w / 2 + 1, w / 2 - 1, 8, 9.6, 0, 0.25, sign, scene);                       // sign band
  for (let u = -w / 2 + 1; u < w / 2 - 1; u += 6) F.slab(u, u + 0.6, 0, 9, 0, 0.5, M.trim, scene);   // pilasters
}

// An older building: old plaster with damp stains and missing patches, a broken parapet, and iron fire escapes on
// the side. Its windows and walls are the weathered ones.
export function buildOld(scene, M, b, rnd) {
  const { x0, x1, z0, z1, h } = b, w = x1 - x0, d = z1 - z0;
  wallsIn(M, scene, x0, x1, z0, z1, h, 'colonial', 0xffffff, M.styles.colonial, 0.95);
  box(scene, x0, x1, z0, z0 + 0.4, h, h + 0.8, M.parapet);             // a parapet on the front only, partly broken
  if (rnd() < 0.6) box(scene, x0 + w * 0.5, x1, z1 - 0.4, z1, h, h + 0.8, M.parapet);
  for (let y = 3.2; y < h - 0.5; y += 3.2) {                           // fire escape platforms on the side
    box(scene, x1, x1 + 1.1, z0 + 2, z0 + 6, y, y + 0.12, M.steel);
    box(scene, x1 + 1.05, x1 + 1.1, z0 + 2, z0 + 6, y, y + 1.0, M.steel, false);
  }
  entrance(scene, M, faceOf(b));
}

// Draws one of the types by name. Anything else is left to world.js.
export function buildType(scene, M, type, b, rnd) {
  if (type === 'office') buildOffice(scene, M, b, rnd);
  else if (type === 'hotel') buildHotel(scene, M, b, rnd);
  else if (type === 'shopping') buildShopping(scene, M, b, rnd);
  else if (type === 'industrial') buildIndustrial(scene, M, b, rnd);
  else if (type === 'old') buildOld(scene, M, b, rnd);
}
