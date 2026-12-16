// The city, built from the layout in layout.js: irregular districts, each with its own grid of streets, curved avenues
// between them, a ring road round the outside, a hilly terrain, and buildings on rotated lots. The centre (the hospital
// and the old streets) and the Prateek Grand City society keep their old positions. society.js builds the society.
import * as THREE from 'three';
import { buildLayout, groundY, HOSPITAL, SPAWN, SOCIETY_START, INSET } from './layout.js';
import { buildRoadNetwork } from './roadnet.js';
import { makeArchMaterials, buildType } from './architecture.js';
import { makeFacadeStyles, facadeBox, FLOOR } from './facade.js';
import { buildSociety } from './society.js';

export const STEP = 60;                  // the old grid spacing (the centre and the society still use it)
export const EDGE = 440;                 // a box that holds the whole city (the outline itself is in WORLD.L)
export { HOSPITAL, SPAWN };
export const HORIZON = 0xc9d8e3;         // the sky's horizon colour, also the fog colour (a cool, pale haze)
// the lamp heads and the shop windows, which lighting.js brightens at night
export const LIGHT = { lampMat: null, shopGlowMat: null };
// the layout, set by buildWorld. Other modules read the roads, lots and outline through it.
export const WORLD = { L: null };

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

// Everything solid. A box is {x0,x1,z0,z1,h} (h = absolute top height), or, for a rotated lot,
// {cx,cz,hu,hv,a,h} with the box's bounding rectangle in x0..z1 too. Trees are circles {x,z,r}.
export const solids = [];
export const trees = [];

const WALL_COLOURS = [0xf2ead8, 0xc9b99a, 0x9aa6b2, 0xb55a4a, 0xd9d2c3, 0xe3c383, 0x8fb3a8, 0xa7857a, 0x6f7f91];
const BRICK_TINTS = [0xffffff, 0xf3e8dc, 0xe6d3bd];
// what a district is mostly made of: [type, chance]
const MIX = {
  old: [['old', 0.35], ['shopping', 0.2], ['house', 0.2], ['apartment', 0.25]],
  core: [['office', 0.45], ['hotel', 0.15], ['shopping', 0.15], ['apartment', 0.25]],
  market: [['shopping', 0.3], ['old', 0.15], ['apartment', 0.35], ['house', 0.2]],
  residential: [['house', 0.4], ['apartment', 0.5], ['shopping', 0.1]],
  industrial: [['industrial', 0.6], ['old', 0.2], ['shopping', 0.2]],
};

// A tiling texture, drawn once on a canvas. rx, ry = how many times it repeats over a surface.
function tex(size, paint, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// the same texture with its own repeat (shares the picture, so it is cheap)
function tiled(t, rx, ry) {
  const c = t.clone();
  c.repeat.set(rx, ry);
  c.needsUpdate = true;
  return c;
}
function speckle(ctx, size, r, base, amp, count) {
  for (let i = 0; i < count; i++) {
    const v = Math.round(base + (r() - 0.5) * amp);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(r() * size, r() * size, 2, 2);
  }
}

// Ground: a grid of heights over the whole city and beyond. Pale paving inside the outline, green-grey outside.
function buildTerrain(scene, L, mat) {
  const half = 600, n = 150;
  const g = new THREE.PlaneGeometry(half * 2, half * 2, n, n);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, groundY(x, z));
    const inside = L.inside(x, z, -4);
    const c = inside ? [1, 1, 1] : [0.55, 0.7, 0.42];
    col.push(c[0], c[1], c[2]);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  scene.add(m);
}

// Builds the city and adds it to the scene. Returns where the hospital and the respawn point are.
export function buildWorld(scene) {
  const L = buildLayout();
  WORLD.L = L;
  const rand = rng(20260612);
  const r2 = rng(99);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const m4 = new THREE.Matrix4(), mz = new THREE.Matrix4();
  const up = new THREE.Vector3(0, 1, 0);

  // local (u, v) on a lot -> world (x, z). A lot's u runs along its own street, v across it (towards the next street).
  const W = (lot, u, v) => {
    const cs = Math.cos(lot.a), sn = Math.sin(lot.a);
    return { x: lot.wx + u * cs - v * sn, z: lot.wz + u * sn + v * cs };
  };
  // a box in a lot's own frame, added to the lot's group
  const addL = (G, x0, x1, z0, z1, h, mat, shadow = true) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(x1 - x0, h, z1 - z0);
    m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    m.castShadow = shadow; m.receiveShadow = true;
    G.add(m);
    return m;
  };
  // a collision box for a rectangle in a lot's frame; top is absolute
  const solidL = (lot, u0, u1, v0, v1, top) => {
    const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2;
    const c = W(lot, cu, cv);
    const cs = [W(lot, u0, v0), W(lot, u1, v0), W(lot, u1, v1), W(lot, u0, v1)];
    const xs = cs.map((q) => q.x), zs = cs.map((q) => q.z);
    solids.push({ cx: c.x, cz: c.z, hu: (u1 - u0) / 2, hv: (v1 - v0) / 2, a: lot.a, h: top,
      x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) });
  };

  // textures: asphalt, sidewalk slabs, grass, and a building facade with windows
  const asphalt = tex(128, (g, s) => { g.fillStyle = '#4a4e55'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 80, 70, 1400); }, 1, 1);
  const slabs = tex(128, (g, s) => {
    g.fillStyle = '#bfc4c9'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 185, 40, 500);
    g.strokeStyle = '#9ba2a9'; g.lineWidth = 3;
    for (let k = 0; k <= s; k += s / 2) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, s); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(s, k); g.stroke(); }
  }, 1, 1);
  const grassT = tex(128, (g, s) => { g.fillStyle = '#4f8f4a'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 110, 90, 1600); }, 1, 1);
  const facade = tex(128, (g, s) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#c9c9c9'; g.fillRect(0, s - 6, s, 6);                    // floor slab
    const x = 26, y = 22, w = 76, h = 62;
    const glass = g.createLinearGradient(0, y, 0, y + h);
    glass.addColorStop(0, '#3e5a72'); glass.addColorStop(1, '#16222e');
    g.fillStyle = '#e8e8e8'; g.fillRect(x - 4, y - 4, w + 8, h + 8);       // frame
    g.fillStyle = glass; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + 6, y + 4, 18, h - 8);   // reflection
    g.fillStyle = '#d9d9d9'; g.fillRect(x - 6, y + h + 4, w + 12, 4);       // sill
  }, 1, 1);
  const grassMat = new THREE.MeshStandardMaterial({ map: tiled(grassT, 60, 60), roughness: 1 });
  const ground = new THREE.MeshStandardMaterial({ map: tiled(slabs, 70, 70), vertexColors: true, roughness: 0.95 });
  const road = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.9 });
  const paint = new THREE.MeshBasicMaterial({ color: 0xf2d24a });
  const bark = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 });
  const leaves = [0x2f7d3a, 0x3d8a3f, 0x2a6e34].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd32f2f, roughness: 0.6 });
  const glassDark = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3 });
  const zebraMat = new THREE.MeshStandardMaterial({ color: 0xececec, roughness: 0.9 });
  const kerbMat = new THREE.MeshStandardMaterial({ color: 0xd3d7db, roughness: 0.8 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.75 });
  const trim2 = new THREE.MeshStandardMaterial({ color: 0x8a7f73, roughness: 0.8 });
  const marble = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.35 });
  const colMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6 });
  const balGeo = new THREE.BoxGeometry(2.2, 0.22, 1.1);
  const balMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xa0583a, roughness: 0.7 });

  // the ground, the roads and what goes with them
  buildTerrain(scene, L, ground);
  const net = buildRoadNetwork(scene, L, { asphalt: road, kerb: kerbMat, paint, zebra: zebraMat });

  // street lamps at the junctions: a pole and a lamp head, one instanced mesh each
  const lampPts = net.lampSpots.filter(([x, z]) => L.inside(x, z, 0));
  lampPts.forEach(([x, z]) => trees.push({ x, z, r: 0.25 }));
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 7.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.5, metalness: 0.6 }), Math.max(1, lampPts.length));
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe9b0, emissiveIntensity: 0.4 });
  LIGHT.lampMat = lampMat;
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.18, 0.35), lampMat, Math.max(1, lampPts.length));
  lampPts.forEach(([x, z], n) => {
    const y = groundY(x, z);
    m4.makeTranslation(x, y + 3.75, z); poles.setMatrixAt(n, m4);
    m4.makeTranslation(x, y + 7.3, z); heads.setMatrixAt(n, m4);
  });
  poles.castShadow = true; heads.castShadow = true;
  scene.add(poles, heads);

  // The Prateek Grand City society (the Grand Begonia master plan) is built by society.js: its towers, gardens, gate,
  // boundary wall and walk-in clubhouse. Its own streets are in its footprint, and the lots of the city skip it.
  const TREE = { neem: [], cone: [], umbrella: [] };   // tree positions by kind; drawn after the blocks
  buildSociety(scene, { STEP, INSET, solids, trees, TREE, addBox: (x0, x1, z0, z1, h, mat, shadow = true) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(x1 - x0, h, z1 - z0);
    m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    m.castShadow = shadow; m.receiveShadow = true;
    scene.add(m);
    return m;
  }, tiled, facade, grassMat, glassDark, lampMat });

  // the street trees from the road network
  for (const [x, z] of net.treeSpots) {
    if (!L.inside(x, z, 4)) continue;
    const r = rand();
    TREE[r < 0.5 ? 'neem' : r < 0.8 ? 'cone' : 'umbrella'].push([x, z]);
    trees.push({ x, z, r: 0.5 });
  }

  // Temples: a plinth, eight pillars round a solid hall, a white dome and a saffron flag on a pole
  const saffron = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.8, side: THREE.DoubleSide });
  const decor = { tanks: [], acs: [], signs: [], stalls: [] };
  const balList = [], shops = [], bandList = [], cornList = [];
  // a strip round a lot's four walls at height y (its centre): it sticks out 'depth' from the wall and is 'size' high
  const stripRound = (lot, y, size, depth, list) => {
    for (const v of [-lot.hv, lot.hv]) {
      const w = W(lot, 0, v + Math.sign(v) * (depth / 2 - 0.02));
      list.push([w.x, y, w.z, -lot.a, 2 * lot.hu, size, depth]);
    }
    for (const u of [-lot.hu, lot.hu]) {
      const w = W(lot, u + Math.sign(u) * (depth / 2 - 0.02), 0);
      list.push([w.x, y, w.z, Math.PI / 2 - lot.a, 2 * lot.hv, size, depth]);
    }
  };
  // roof parts are instanced later: [x, y, z, turn, sizeX, sizeY, sizeZ, colour]; gables are [x, y, z, turn, span, rise, length]
  const roofList = [], gableList = [];
  const roofPart = (lot, u, v, y, turn, sx, sy, sz, colour) => {
    const w = W(lot, u, v);
    roofList.push([w.x, y, w.z, turn, sx, sy, sz, colour]);
  };
  // the roofs of apartments and old buildings: a plastered bay on the street face of some apartments; then either a tiled
  // gable roof, or a flat roof with a parapet, a stair tower and, on tall apartments, a crown. rnd is facadeRnd, so the
  // city's shared rand() draws are unchanged.
  const roofDetails = (G, lot, type, h, rnd) => {
    const { hu, hv } = lot, top = lot.base + h;
    if (type === 'apartment' && rnd() < 0.3) {
      const u = (rnd() * 2 - 1) * (hu - 3.2);
      facadeBox(G, u - 2, u + 2, -hv - 1.2, -hv, 0, h - 0.5, archMats.styles.plaster, 0xffffff, 0.85);
    }
    if (rnd() < (type === 'old' ? 0.4 : 0.35)) {
      gableList.push([lot.wx, top, lot.wz, -lot.a - Math.PI / 2, 2 * hv, Math.min(4, hv * 0.5), 2 * hu]);
      return;
    }
    const t = 0.35, pt = 0.9, col = 0xc9c2b4;
    if (type === 'apartment') {
      roofPart(lot, 0, hv - t / 2, top + pt / 2, -lot.a, 2 * hu, pt, t, col);
      roofPart(lot, 0, -hv + t / 2, top + pt / 2, -lot.a, 2 * hu, pt, t, col);
      roofPart(lot, hu - t / 2, 0, top + pt / 2, Math.PI / 2 - lot.a, 2 * hv, pt, t, col);
      roofPart(lot, -hu + t / 2, 0, top + pt / 2, Math.PI / 2 - lot.a, 2 * hv, pt, t, col);
    }
    if (rnd() < 0.5) {
      const u = (rnd() * 2 - 1) * (hu - 3), v = (rnd() * 2 - 1) * (hv - 3);
      roofPart(lot, u, v, top + 1.3, -lot.a, 2.6, 2.6, 2.6, 0xd9d2c3);
    }
    if (type === 'apartment' && h >= 24 && rnd() < 0.5) {
      roofPart(lot, 0, 0, top + 2.5, -lot.a, Math.max(2, 2 * hu - 7), 5, Math.max(2, 2 * hv - 7), 0xcfc7b6);
    }
  };
  const AWNING = [0xc0392b, 0x2e8b57, 0xe67e22, 0x2c6fb0, 0xf2f2f2];
  const SIGNS = [
    ['SHARMA MEDICAL', '#c62828', '#ffffff'], ['GUPTA SWEETS', '#ef6c00', '#4e1d00'], ['NEW STAR TAILORS', '#2e7d32', '#ffffff'],
    ['MOBILE & REPAIR', '#1565c0', '#ffffff'], ['KRISHNA DHABA', '#f9a825', '#3e2000'], ['SHIV CHAI', '#5d4037', '#ffd54f'],
    ['PHOTOSTAT', '#f5f5f5', '#111111'], ['HAIR CUT SALON', '#6a1b9a', '#ffffff'], ['COMPUTER CLASSES', '#00838f', '#ffffff'],
    ['DR. AGARWAL CLINIC', '#ffffff', '#1565c0'],
  ];
  const signTexture = (text, bg, fg) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 180;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 180);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 96;
    g.font = `bold ${size}px sans-serif`;
    while (g.measureText(text).width > 480 && size > 24) { size -= 4; g.font = `bold ${size}px sans-serif`; }
    g.fillText(text, 256, 92);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const makeTemple = (lot) => {
    const G = newGroup(lot);
    addL(G, -7.5, 7.5, -7.5, 7.5, 0.8, marble);                        // plinth
    addL(G, -3.5, 3.5, 6, 8.5, 0.4, marble);                           // front steps
    addL(G, -5, 5, -5, 5, 5, cream);
    solidL(lot, -5, 5, -5, 5, lot.base + 5);
    for (let a = 0; a < 8; a++) {
      const ang = a * Math.PI / 4, px = Math.cos(ang) * 6.4, pz = Math.sin(ang) * 6.4;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 5.5, 10), colMat);
      pillar.position.set(px, 2.75, pz); pillar.castShadow = true; G.add(pillar);
      const w = W(lot, px, pz); trees.push({ x: w.x, z: w.z, r: 0.5 });
    }
    const dome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), cream);
    dome.position.set(0, 5, 0); dome.castShadow = true; G.add(dome);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3, 6), trim2);
    pole.position.set(0, 10.7, 0); G.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), saffron);
    flag.position.set(0.75, 11.6, 0); G.add(flag);
  };
  // the lot's own group: its origin at the lot centre, turned to its street grid
  const newGroup = (lot) => {
    const G = new THREE.Group();
    G.position.set(lot.wx, lot.base, lot.wz);
    G.rotation.y = -lot.a;
    scene.add(G);
    return G;
  };

  const archMats = makeArchMaterials(facade);
  archMats.styles = makeFacadeStyles();
  const archRnd = rng(5150);
  const facadeRnd = rng(7331);
  // each lot's centre in the world, then its base: the lowest ground under its corners (the building sits on that)
  for (const lot of L.lots) {
    const cs = Math.cos(lot.a), sn = Math.sin(lot.a);
    lot.wx = lot.ox + lot.cu * cs - lot.cv * sn;
    lot.wz = lot.oz + lot.cu * sn + lot.cv * cs;
    const corners = [[-lot.hu, -lot.hv], [lot.hu, -lot.hv], [lot.hu, lot.hv], [-lot.hu, lot.hv]].map(([u, v]) => W(lot, u, v));
    lot.base = Math.min(groundY(lot.wx, lot.wz), ...corners.map((q) => groundY(q.x, q.z)));
  }

  for (const lot of L.lots) {

    if (lot.kind === 'hospital') {
      const G = newGroup(lot);
      const hs = HOSPITAL.half;
      addL(G, -hs, hs, -hs, hs, HOSPITAL.h, white);
      addL(G, -2, 2, -hs - 0.25, -hs + 0.05, 3, redMat, false);   // red cross on the front
      addL(G, -0.8, 0.8, -hs - 0.3, -hs + 0.1, 6, redMat, false);
      solidL(lot, -hs, hs, -hs, hs, lot.base + HOSPITAL.h);
      continue;
    }
    if (lot.kind === 'temple') { makeTemple(lot); continue; }
    if (lot.park) {
      // a park: grass, and seven trees
      const G = newGroup(lot);
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(lot.hu * 2, lot.hv * 2), grassMat);
      pg.rotation.x = -Math.PI / 2; pg.position.set(0, 0.04, 0);
      pg.receiveShadow = true; G.add(pg);
      for (let t = 0; t < 7; t++) {
        const u = (rand() * 2 - 1) * (lot.hu - 3), v = (rand() * 2 - 1) * (lot.hv - 3);
        const w = W(lot, u, v);
        TREE.neem.push([w.x, w.z]);
        trees.push({ x: w.x, z: w.z, r: 0.5 });
      }
      continue;
    }

    // a building on the whole lot: the kind depends on the district
    const mix = MIX[lot.district] || MIX.residential;
    const pick = rand();
    let type = mix[mix.length - 1][0], acc = 0;
    for (const [name, pr] of mix) { acc += pr; if (pick < acc) { type = name; break; } }
    const hu = lot.hu, hv = lot.hv;
    const h = type === 'house' ? 6 + Math.floor(rand() * 3) * 1.5
      : type === 'office' ? 36 + Math.floor(rand() * 5) * 6
      : type === 'hotel' ? 24 + Math.floor(rand() * 3) * 3
      : type === 'shopping' ? 10 + Math.floor(rand() * 2) * 2
      : type === 'industrial' ? 7 + Math.floor(rand() * 2) * 1.5
      : type === 'old' ? 13 + Math.floor(rand() * 2) * 3
      : 8 + Math.floor(rand() * 9) * 4;
    const G = newGroup(lot);
    const front = [0, -1];   // every lot faces its street on the v-minimum side
    const big = type !== 'house' && type !== 'apartment';
    if (big) {
      buildType(G, archMats, type, { x0: -hu, x1: hu, z0: -hv, z1: hv, h, front }, archRnd);
      if (type === 'hotel' || type === 'old') for (let f = 1; f * FLOOR < h - 1; f++) stripRound(lot, lot.base + f * FLOOR, 0.22, 0.3, bandList);
      if (type === 'hotel') stripRound(lot, lot.base + h - 0.45, 0.9, 0.36, cornList);
    } else {
      // a real wall, with its window recesses painted in (facade.js). The rand() draw is the same as before.
      const tint = WALL_COLOURS[Math.floor(rand() * WALL_COLOURS.length)];
      const brick = facadeRnd() < 0.4;
      facadeBox(G, -hu, hu, -hv, hv, 0, h, brick ? archMats.styles.brick : archMats.styles.plaster,
        brick ? BRICK_TINTS[Math.floor(facadeRnd() * BRICK_TINTS.length)] : tint, 0.85);
      if (type === 'apartment') {
        stripRound(lot, lot.base + h - 0.45, 0.9, 0.36, cornList);                                          // a cornice at the roof
        for (let f = 1; f * FLOOR < h - 1; f++) stripRound(lot, lot.base + f * FLOOR, 0.22, 0.3, bandList);   // a ledge at each floor
      }
      if (type === 'house') {
        // a sloped roof of red tiles, its ridge along the length of the house
        const span = 2 * hu;
        const sh = new THREE.Shape();
        sh.moveTo(-span / 2 - 0.6, 0); sh.lineTo(span / 2 + 0.6, 0); sh.lineTo(0, 3.2); sh.closePath();
        const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 2 * hv, bevelEnabled: false }), roofMat);
        roof.position.set(0, h, -hv); roof.castShadow = true; roof.receiveShadow = true; G.add(roof);
      }
    }
    solidL(lot, -hu, hu, -hv, hv, lot.base + h);

    if (type === 'apartment') {
      // balconies on every face, a few per floor
      const bays = Math.max(1, Math.floor(2 * hu / 4)), zb = Math.max(1, Math.floor(2 * hv / 4));
      for (let f = 1; f * 3.2 < h - 1; f++) {
        const y = lot.base + f * 3.2 + 0.2;
        for (let k = 0; k < bays; k++) if (rand() < 0.3) {
          const u = -hu + (k + 0.5) * 2 * hu / bays;
          for (const v of [-hv - 0.55, hv + 0.55]) { const w = W(lot, u, v); balList.push([w.x, y, w.z, -lot.a]); }
        }
        for (let k = 0; k < zb; k++) if (rand() < 0.3) {
          const v = -hv + (k + 0.5) * 2 * hv / zb;
          for (const u of [-hu - 0.55, hu + 0.55]) { const w = W(lot, u, v); balList.push([w.x, y, w.z, Math.PI / 2 - lot.a]); }
        }
      }
      // a shophouse: a glass shopfront on the street side, with a coloured awning above it
      if (rand() < 0.6) shops.push({ lot, u: 0, w: Math.min(12, 2 * hu - 2), c: Math.floor(rand() * AWNING.length), base: lot.base });
    }

    if (type === 'apartment' || type === 'old') roofDetails(G, lot, type, h, facadeRnd);
    // a roof water tank (blue or black), window air conditioners, a shop sign on the street side, a chai stall
    if (rand() < 0.6) {
      const w = W(lot, -hu + 2 + rand() * (2 * hu - 4), -hv + 2 + rand() * (2 * hv - 4));
      decor.tanks.push([w.x, lot.base + h, w.z, rand() < 0.5 ? 0 : 1]);
    }
    for (let f = 1; f * 3.2 < h - 2; f++) {
      if (rand() < 0.3) {
        const side = Math.floor(rand() * 4), y = lot.base + f * 3.2 + 1.6;
        let u, v, ry;
        if (side === 0) { u = -hu + 1 + rand() * (2 * hu - 2); v = -hv - 0.25; ry = 0; }
        else if (side === 1) { u = -hu + 1 + rand() * (2 * hu - 2); v = hv + 0.25; ry = 0; }
        else if (side === 2) { u = -hu - 0.25; v = -hv + 1 + rand() * (2 * hv - 2); ry = Math.PI / 2; }
        else { u = hu + 0.25; v = -hv + 1 + rand() * (2 * hv - 2); ry = Math.PI / 2; }
        const w = W(lot, u, v);
        decor.acs.push([w.x, y, w.z, ry - lot.a]);
      }
    }
    if (type === 'apartment' || type === 'shopping' || type === 'old' || type === 'house') {
      if (rand() < 0.55) {
        const w = W(lot, (rand() * 2 - 1) * (hu - 1.5), -hv - 0.1);
        decor.signs.push([w.x, w.z, Math.min(12, 2 * hu - 2), Math.floor(rand() * SIGNS.length), lot.base + 3.5, Math.PI - lot.a]);
      }
    }
    if (rand() < 0.2) {
      const w = W(lot, (rand() * 2 - 1) * (hu - 3), -hv - 2.2);
      decor.stalls.push([w.x, w.z, -lot.a]);
    }
  }

  // the shopfronts: a glass band on the ground floor and a coloured awning above it
  const shopGlow = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3, emissive: 0xffb866, emissiveIntensity: 0 });
  LIGHT.shopGlowMat = shopGlow;
  const shopGlassMesh = new THREE.InstancedMesh(box, shopGlow, Math.max(1, shops.length));
  const awnMesh = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), Math.max(1, shops.length));
  const q = new THREE.Quaternion();
  shops.forEach((s, n) => {
    const p = W(s.lot, s.u, -s.lot.hv - 0.12);
    const pa = W(s.lot, s.u, -s.lot.hv - 0.7);
    q.setFromAxisAngle(up, -s.lot.a);
    m4.compose(new THREE.Vector3(p.x, s.base + 1.1, p.z), q, new THREE.Vector3(s.w, 2.2, 0.1)); shopGlassMesh.setMatrixAt(n, m4);
    m4.compose(new THREE.Vector3(pa.x, s.base + 2.4, pa.z), q, new THREE.Vector3(s.w + 0.4, 0.12, 1.2)); awnMesh.setMatrixAt(n, m4);
    awnMesh.setColorAt(n, new THREE.Color(AWNING[s.c]));
  });
  shopGlassMesh.castShadow = true; awnMesh.castShadow = true;
  scene.add(shopGlassMesh, awnMesh);

  // balconies, as one instanced mesh
  const balInst = new THREE.InstancedMesh(balGeo, balMat, Math.max(1, balList.length));
  balList.forEach(([x, y, z, turn], n) => {
    q.setFromAxisAngle(up, turn);
    m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1, 1));
    balInst.setMatrixAt(n, m4);
  });
  balInst.castShadow = true; scene.add(balInst);

  // ledges and cornices, as instanced boxes that stick out from the walls (no collisions: they are part of the wall)
  const addStrips = (list, mat) => {
    if (!list.length) return;
    const inst = new THREE.InstancedMesh(box, mat, list.length);
    list.forEach(([x, y, z, turn, len, size, depth], n) => {
      q.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(len, size, depth));
      inst.setMatrixAt(n, m4);
    });
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  };
  addStrips(bandList, new THREE.MeshStandardMaterial({ color: 0xe6dfcd, roughness: 0.85 }));
  addStrips(cornList, new THREE.MeshStandardMaterial({ color: 0xd3cab6, roughness: 0.8 }));

  // the roof parts (parapets, stair towers, crowns) as one instanced mesh, and the tiled gables as another
  if (roofList.length) {
    const inst = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }), roofList.length);
    roofList.forEach(([x, y, z, turn, sx, sy, sz, colour], n) => {
      q.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
      inst.setMatrixAt(n, m4);
      inst.setColorAt(n, new THREE.Color(colour));
    });
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }
  if (gableList.length) {
    const sh = new THREE.Shape();
    sh.moveTo(-0.5, 0); sh.lineTo(0.5, 0); sh.lineTo(0, 1); sh.closePath();
    const gable = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false });
    gable.translate(0, 0, -0.5);                                            // centred on the ridge's length
    const inst = new THREE.InstancedMesh(gable, roofMat, gableList.length);
    gableList.forEach(([x, y, z, turn, sx, sy, sz], n) => {
      q.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
      inst.setMatrixAt(n, m4);
    });
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }

  // trees: a trunk, and a crown made of many separate leaves (a cut-out picture of a leaf, each turned at random)
  const TREE_KIND = {
    neem: { trunk: 3.6, crown: 7.4, r: [4.2, 3.3, 4.2], blobs: 26, w: 3.6, h: 3.6, palette: ['#2f7d3a', '#3d8a3f', '#2a6e34', '#4a9a3e', '#5aa84a'] },
    cone: { trunk: 1.8, crown: 5.8, r: [1.6, 4.0, 1.6], blobs: 18, w: 2.0, h: 3.4, palette: ['#245c2e', '#1f5227', '#2b6a36', '#1a4a24'] },
    umbrella: { trunk: 3.0, crown: 6.6, r: [5.0, 1.6, 5.0], blobs: 28, w: 3.4, h: 3.4, palette: ['#2f7d3a', '#3d8a3f', '#4a9a3e'], flowers: ['#d9542b', '#e8762d', '#c0392b', '#f0a040'] },
  };
  const cluster = (P, seed) => {
    const lr = rng(seed);
    return tex(256, (g, sz) => {
      for (let k = 0; k < 120; k++) {
        const x = lr() * sz, y = lr() * sz, a = lr() * Math.PI * 2, Lf = 18 + lr() * 16;
        g.save(); g.translate(x, y); g.rotate(a);
        g.fillStyle = P.palette[Math.floor(lr() * P.palette.length)];
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Lf * 0.5, -Lf * 0.42, Lf, 0); g.quadraticCurveTo(Lf * 0.5, Lf * 0.42, 0, 0); g.fill();
        g.restore();
      }
      if (P.flowers) for (let k = 0; k < 50; k++) {
        g.fillStyle = P.flowers[Math.floor(lr() * P.flowers.length)];
        g.beginPath(); g.arc(lr() * sz, lr() * sz, 3 + lr() * 3, 0, Math.PI * 2); g.fill();
      }
    });
  };
  const qBlob = new THREE.Quaternion(), eBlob = new THREE.Euler(), oneBlob = new THREE.Vector3(1, 1, 1);
  const SEED = { neem: 11, cone: 22, umbrella: 33 };
  for (const kind of ['neem', 'cone', 'umbrella']) {
    const P = TREE_KIND[kind], list = TREE[kind];
    if (!list.length) continue;
    const trunkM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.32, 1, 7), bark, list.length);
    const blobM = new THREE.InstancedMesh(new THREE.PlaneGeometry(P.w, P.h),
      new THREE.MeshStandardMaterial({ map: cluster(P, SEED[kind]), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 }),
      list.length * P.blobs);
    let n = 0;
    list.forEach(([tx, tz], t) => {
      const ty = groundY(tx, tz);
      mz.compose(new THREE.Vector3(tx, ty + P.trunk / 2, tz), new THREE.Quaternion(), new THREE.Vector3(1, P.trunk, 1));
      trunkM.setMatrixAt(t, mz);
      for (let k = 0; k < P.blobs; k++) {
        const th = Math.acos(2 * rand() - 1), ph = 2 * Math.PI * rand(), f = 0.45 + 0.5 * rand();
        eBlob.set(rand() * 0.4 - 0.2, rand() * Math.PI * 2, rand() * 0.4 - 0.2);
        mz.compose(
          new THREE.Vector3(tx + P.r[0] * f * Math.sin(th) * Math.cos(ph), ty + P.crown + P.r[1] * f * Math.cos(th), tz + P.r[2] * f * Math.sin(th) * Math.sin(ph)),
          qBlob.setFromEuler(eBlob), oneBlob);
        blobM.setMatrixAt(n++, mz);
      }
    });
    trunkM.castShadow = true; scene.add(trunkM);
    blobM.receiveShadow = true; scene.add(blobM);
  }

  // the roof tanks
  const tankMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.05 }), Math.max(1, decor.tanks.length));
  decor.tanks.forEach(([x, h, z, c], n) => {
    m4.makeTranslation(x, h + 1.1, z); tankMesh.setMatrixAt(n, m4);
    tankMesh.setColorAt(n, new THREE.Color(c ? 0x2b2b2b : 0x2e6fb0));
  });
  tankMesh.castShadow = true; scene.add(tankMesh);

  // the window air conditioners
  const acMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.6, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xe4e7ea, roughness: 0.6 }), Math.max(1, decor.acs.length));
  decor.acs.forEach(([x, y, z, ry], n) => {
    q.setFromAxisAngle(up, ry);
    m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1, 1)); acMesh.setMatrixAt(n, m4);
  });
  acMesh.castShadow = true; scene.add(acMesh);

  // the shop signs: one instanced mesh per sign design, on the street-side wall of the ground floor
  SIGNS.forEach(([text, bg, fg], k) => {
    const list = decor.signs.filter((d) => d[3] === k);
    if (!list.length) return;
    const sm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshStandardMaterial({ map: signTexture(text, bg, fg), roughness: 0.7 }), list.length);
    list.forEach(([x, z, w, , y, ang], n) => {
      q.setFromAxisAngle(up, ang);
      m4.compose(new THREE.Vector3(x, y + 0.0, z), q, new THREE.Vector3(w, 1.8, 1));
      sm.setMatrixAt(n, m4);
    });
    scene.add(sm);
  });

  // the chai stalls on the pavement: a grey cart with a coloured awning (they block walkers like trees do)
  const stallBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 1.3, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.5, metalness: 0.3 }), Math.max(1, decor.stalls.length));
  const stallTop = new THREE.InstancedMesh(new THREE.BoxGeometry(2.0, 0.1, 2.6),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), Math.max(1, decor.stalls.length));
  const STALL_TOP = [0xc0392b, 0x2e8b57, 0xf2f2f2];
  decor.stalls.forEach(([x, z, ang], n) => {
    const y = groundY(x, z);
    q.setFromAxisAngle(up, ang);
    m4.compose(new THREE.Vector3(x, y + 0.65, z), q, new THREE.Vector3(1, 1, 1)); stallBody.setMatrixAt(n, m4);
    m4.compose(new THREE.Vector3(x, y + 2.25, z), q, new THREE.Vector3(1, 1, 1)); stallTop.setMatrixAt(n, m4);
    stallTop.setColorAt(n, new THREE.Color(STALL_TOP[n % STALL_TOP.length]));
    trees.push({ x, z, r: 0.9 });
  });
  stallBody.castShadow = true; stallTop.castShadow = true; scene.add(stallBody, stallTop);

  return { hospital: HOSPITAL, spawn: SPAWN, start: SOCIETY_START, signs: decor.signs.map((d) => [d[0], d[1]]) };
}

// The sky: a dome that goes from the horizon colour up to blue, with soft clouds. Keep it centred on the camera.
// Pushes a circle (p.x, p.z, radius r) out of every solid it overlaps, when the solid is taller than feetY.
// Boxes can be rotated (they have a), and trees are circles. Returns true if anything was pushed. Keeps the point
// inside the outline of the city.
export function pushOut(p, r, feetY) {
  let hit = false;
  for (const b of solids) {
    if (feetY >= b.h) continue;
    if (b.a === undefined) {
      // an axis-aligned box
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
    } else {
      // a rotated box: work in its own frame, where it is axis-aligned
      const c = Math.cos(b.a), s = Math.sin(b.a);
      const dx = p.x - b.cx, dz = p.z - b.cz;
      const lu = dx * c + dz * s, lv = -dx * s + dz * c;
      const cu = Math.max(-b.hu, Math.min(lu, b.hu)), cv = Math.max(-b.hv, Math.min(lv, b.hv));
      const du = lu - cu, dv = lv - cv;
      const d2 = du * du + dv * dv;
      if (d2 >= r * r) continue;
      hit = true;
      let nu, nv;
      if (d2 > 1e-9) {
        const d = Math.sqrt(d2), k = (r - d) / d;
        nu = lu + du * k; nv = lv + dv * k;
      } else {
        const left = lu + b.hu, right = b.hu - lu, back = lv + b.hv, front = b.hv - lv;
        const m = Math.min(left, right, back, front);
        nu = lu; nv = lv;
        if (m === left) nu = -b.hu - r;
        else if (m === right) nu = b.hu + r;
        else if (m === back) nv = -b.hv - r;
        else nv = b.hv + r;
      }
      p.x = b.cx + nu * c - nv * s;
      p.z = b.cz + nu * s + nv * c;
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
  if (WORLD.L) WORLD.L.clamp(p, 3);
  else {
    p.x = Math.max(-EDGE, Math.min(EDGE, p.x));
    p.z = Math.max(-EDGE, Math.min(EDGE, p.z));
  }
  return hit;
}
