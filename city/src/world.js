// The city, built from the layout in layout.js: irregular districts, each with its own grid of streets, curved avenues
// between them, a ring road round the outside, a hilly terrain, and buildings on rotated lots. The centre (the hospital
// and the old streets) and the Prateek Grand City society keep their old positions. society.js builds the society.
import * as THREE from 'three';
import { buildLayout, groundY, HOSPITAL, SPAWN, SOCIETY_START, INSET } from './layout.js';
import { buildRoadNetwork, roadFootprints } from './roadnet.js';
import { buildFlora } from './flora.js';
import { buildBlobShadows } from './contact.js';
import { buildGroundWear, buildStreetClutter, buildStreetFurniture, buildRooftopClutter, buildContactShadows } from './detail.js';
import { makeArchMaterials, buildType } from './architecture.js';
import { makeFacadeStyles, facadeBox, FLOOR, makeWalls } from './facade.js';
import { buildSociety } from './society.js';
import { buildLampBeams } from './beams.js';
import { buildPuddles } from './puddles.js';
import { growWood } from './trees3d.js';
import { LEAF_SHAPES, leafTexture, leafCardGeometry, leafDepthMaterial } from './foliage.js';
import { swayMaterial, swayDepthMaterial } from './wind.js';
import { groundMaps } from './terrain.js';
import { makeTerrainMaterials } from './terrainmat.js';
import { addGrassArea, buildGrass } from './grass.js';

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
  t.anisotropy = 16;
  return t;
}
// the same texture with its own repeat (shares the picture, so it is cheap)
function tiled(t, rx, ry) {
  const c = t.clone();
  c.repeat.set(rx, ry);
  c.needsUpdate = true;
  return c;
}

// Ground: a grid of heights over the whole city and beyond. The material (terrainmat.js) blends the surfaces.
function buildTerrain(scene, mat) {
  const half = 600, n = 240;   // 5 m cells, fine enough for the displaced relief (layout.js groundY)
  const g = new THREE.PlaneGeometry(half * 2, half * 2, n, n);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, groundY(pos.getX(i), pos.getZ(i)));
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

  // textures: asphalt (1024 px, with normal and roughness maps, see terrain.js), and a building facade with windows
  const asphalt = groundMaps('asphalt', 1, 1);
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
  // the ground (grass, soil, gravel and concrete, blended) and the lawns (grass), both from terrainmat.js
  const { ground, grass: grassMat } = makeTerrainMaterials(L);
  const road = new THREE.MeshStandardMaterial({ map: asphalt.map, normalMap: asphalt.normalMap, roughnessMap: asphalt.roughnessMap, roughness: 1 });
  const paint = new THREE.MeshBasicMaterial({ color: 0xf2d24a });
  const bark = swayMaterial(new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 }));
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
  // the railing panels: white balusters and rails on a transparent picture, tinted per panel
  const railCanvas = document.createElement('canvas'); railCanvas.width = 256; railCanvas.height = 128;
  const rg = railCanvas.getContext('2d');
  rg.fillStyle = '#ffffff';
  rg.fillRect(0, 6, 256, 14); rg.fillRect(0, 106, 256, 14);          // top and bottom rails
  for (let x = 4; x < 256; x += 16) rg.fillRect(x, 20, 5, 86);        // the balusters
  const railTexture = new THREE.CanvasTexture(railCanvas); railTexture.colorSpace = THREE.SRGBColorSpace;
  const railMat = new THREE.MeshStandardMaterial({ map: railTexture, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xa0583a, roughness: 0.7 });

  // the ground, the roads and what goes with them
  buildTerrain(scene, ground);
  const net = buildRoadNetwork(scene, L, { asphalt: road, kerb: kerbMat, paint, zebra: zebraMat });
  buildGroundWear(scene, L);
  buildContactShadows(scene, L);                   // dark ground where the walls meet it (detail.js)                       // grime at the kerbs, repair patches, paving slabs (detail.js)

  // street lamps at the junctions: a pole and a lamp head, one instanced mesh each
  const lampPts = net.lampSpots.filter(([x, z]) => L.inside(x, z, 0));
  lampPts.forEach(([x, z]) => trees.push({ x, z, r: 0.25 }));
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 7.5, 16),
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
  LIGHT.lampBeams = buildLampBeams(scene, lampPts.map(([x, z]) => [x, groundY(x, z), z]));   // the lamps' beams and halos (beams.js)
  // wet puddles with planar reflections under the lamps on flat ground (puddles.js; the mirror is at height 0)
  LIGHT.puddles = buildPuddles(scene, lampPts.filter(([x, z]) => groundY(x, z) === 0));

  // a warm pool of light on the pavement under each lamp, fading in at dusk (its opacity is set in lighting.js)
  const poolCanvas = document.createElement('canvas');
  poolCanvas.width = poolCanvas.height = 128;
  const pg = poolCanvas.getContext('2d');
  const grad = pg.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,214,150,1)');
  grad.addColorStop(0.5, 'rgba(255,200,120,0.35)');
  grad.addColorStop(1, 'rgba(255,200,120,0)');
  pg.fillStyle = grad;
  pg.fillRect(0, 0, 128, 128);
  const poolTex = new THREE.CanvasTexture(poolCanvas);
  poolTex.colorSpace = THREE.SRGBColorSpace;
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  LIGHT.poolMat = poolMat;
  const poolGeo = new THREE.PlaneGeometry(1, 1);
  poolGeo.rotateX(-Math.PI / 2);
  const pools = new THREE.InstancedMesh(poolGeo, poolMat, Math.max(1, lampPts.length));
  lampPts.forEach(([x, z], n) => {
    m4.compose(new THREE.Vector3(x, groundY(x, z) + 0.07, z), new THREE.Quaternion(), new THREE.Vector3(14, 1, 14));
    pools.setMatrixAt(n, m4);
  });
  scene.add(pools);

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
  const roofs = [];   // the flat roofs, for the rooftop clutter (detail.js)
  const shops = [], bandList = [], cornList = [];
  const detailBoxes = [], railList = [];   // balcony, pilaster and drainpipe boxes; railing panels (see faceBox and balcony)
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
  // Apartment detail, all of it visual: balconies (a slab, two side screens, two corbels and a railing panel), pilasters at the
  // corners of each body, and drainpipes. Boxes go to detailBoxes as [x, y, z, turn, sx, sy, sz, colour]; railing panels to
  // railList as [x, y, z, turn, len, hgt, colour]. They draw from detailRnd, never rand(), so the city's own draws stay the same.
  const FACE = {
    front: (lot, s, t) => W(lot, s, -lot.hv - t),
    back: (lot, s, t) => W(lot, s, lot.hv + t),
    left: (lot, s, t) => W(lot, -lot.hu - t, s),
    right: (lot, s, t) => W(lot, lot.hu + t, s),
  };
  // a box on one face of a lot: 'len' along the face, 'thk' out from the wall, 'hgt' high, centred at height y
  const faceBox = (lot, face, s, t, y, len, hgt, thk, colour) => {
    const w = FACE[face](lot, s, t);
    const alongU = face === 'front' || face === 'back';
    detailBoxes.push([w.x, y, w.z, alongU ? -lot.a : Math.PI / 2 - lot.a, len, hgt, thk, colour]);
  };
  const BALCONY_SLAB = [0xb4ad9e, 0xa59f91, 0xc4bdad], BALCONY_RAIL = [0x3b4248, 0x2f353b, 0x3b4248];
  // one balcony, its floor line at height y: a slab that sticks out d from the wall, with a railing on its outer edge
  const balcony = (lot, face, s, y, bw, d, rnd) => {
    const slab = BALCONY_SLAB[Math.floor(rnd() * BALCONY_SLAB.length)];
    const rail = BALCONY_RAIL[Math.floor(rnd() * BALCONY_RAIL.length)];
    faceBox(lot, face, s, d / 2, y, bw, 0.2, d, slab);                                   // the slab
    faceBox(lot, face, s - bw / 2 + 0.05, d / 2, y + 0.55, 0.1, 0.9, d, slab);          // the side screens
    faceBox(lot, face, s + bw / 2 - 0.05, d / 2, y + 0.55, 0.1, 0.9, d, slab);
    faceBox(lot, face, s - bw * 0.3, d * 0.35, y - 0.21, 0.22, 0.22, d * 0.7, slab);   // two corbels under it
    faceBox(lot, face, s + bw * 0.3, d * 0.35, y - 0.21, 0.22, 0.22, d * 0.7, slab);
    // the shadow of the balcony on the wall above it
    walls.shadeFace(lot, face, s - bw / 2, s + bw / 2, y - lot.base + 0.1, y - lot.base + 0.9, 0.4, 0);
    const w = FACE[face](lot, s, d - 0.04);
    const alongU = face === 'front' || face === 'back';
    railList.push([w.x, y + 0.55, w.z, alongU ? -lot.a : Math.PI / 2 - lot.a, bw, 0.9, rail]);
  };
  // a pilaster at each corner of a body, from height y0 to y1: it stands half out from the corner
  const pilasters = (body, y0, y1, colour) => {
    for (const su of [-1, 1]) for (const sv of [-1, 1]) {
      const w = W(body, su * body.hu, sv * body.hv);
      detailBoxes.push([w.x, (y0 + y1) / 2, w.z, -body.a, 0.8, y1 - y0, 0.8, colour]);
    }
  };
  // the roofs of apartments and old buildings: a plastered bay on the street face of some apartments; then either a tiled
  // gable roof, or a flat roof with a parapet, a stair tower and, on tall apartments, a crown. rnd is facadeRnd, so the
  // city's shared rand() draws are unchanged.
  const roofDetails = (G, lot, type, h, rnd, noBay = false) => {
    const { hu, hv } = lot, top = lot.base + h;
    if (type === 'apartment' && rnd() < 0.3) {
      const u = (rnd() * 2 - 1) * (hu - 3.2);
      if (!noBay) facadeBox(G, u - 2, u + 2, -hv - 1.2, -hv, 0, h - 0.5, archMats.styles.barePlaster, 0xffffff, 0.85);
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
  const walls = makeWalls(archMats.styles);
  archMats.walls = walls;
  const archRnd = rng(5150);
  const facadeRnd = rng(7331);
  const detailRnd = rng(4417);     // balconies, pilasters and setbacks draw from this, never from rand()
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
      // the lawn is laid on the ground, 4 cm above it, with a vertex about every 2 m: the lot's base is its lowest point,
      // so a flat plane would be buried wherever the outer city's hills rise
      const pgeo = new THREE.PlaneGeometry(lot.hu * 2, lot.hv * 2, Math.ceil(lot.hu), Math.ceil(lot.hv));
      pgeo.rotateX(-Math.PI / 2);
      const pos = pgeo.attributes.position;
      for (let k = 0; k < pos.count; k++) {
        const p = W(lot, pos.getX(k), pos.getZ(k));
        pos.setY(k, groundY(p.x, p.z) - lot.base + 0.04);
      }
      pgeo.computeVertexNormals();
      const pg = new THREE.Mesh(pgeo, grassMat);
      pg.receiveShadow = true; G.add(pg);
      // the park's lawn corners, in the world, so grass.js can grow blades on it
      addGrassArea([[-lot.hu, -lot.hv], [lot.hu, -lot.hv], [lot.hu, lot.hv], [-lot.hu, lot.hv]].map(([u, v]) => {
        const p = W(lot, u, v); return [p.x, p.z];
      }));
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
    // a tall apartment may have its top floors set back: the body below is full size, the top is inset 2.2 m on every side
    const setback = type === 'apartment' && h >= 24 && hu > 5 && hv > 5 && detailRnd() < 0.5;
    const hLow = setback ? FLOOR * Math.floor((h - 2 * FLOOR) / FLOOR) : h;   // the setback is on a floor line
    const upper = setback ? { ...lot, hu: hu - 2.2, hv: hv - 2.2 } : lot;
    const big = type !== 'house' && type !== 'apartment';
    if (big) {
      buildType(G, archMats, type, { x0: -hu, x1: hu, z0: -hv, z1: hv, h, front }, archRnd);
      if (type === 'hotel' || type === 'old') for (let f = 1; f * FLOOR < h - 1; f++) stripRound(lot, lot.base + f * FLOOR, 0.22, 0.3, bandList);
      if (type === 'hotel') stripRound(lot, lot.base + h - 0.45, 0.9, 0.36, cornList);
    } else {
      // a real wall, with its window recesses painted in (facade.js). The rand() draw is the same as before.
      const tint = WALL_COLOURS[Math.floor(rand() * WALL_COLOURS.length)];
      const brick = facadeRnd() < 0.4;
      const wallColour = brick ? BRICK_TINTS[Math.floor(facadeRnd() * BRICK_TINTS.length)] : tint;
      // the walls, with real window recesses cut into them (facade.js); the windows draw from detailRnd
      // the windows sit on the same bay grid as the balconies (the same counts and spacing)
      const wOpt = { nU: Math.max(1, Math.floor(2 * hu / 4)), nV: Math.max(1, Math.floor(2 * hv / 4)) };
      walls.body(lot, hu, hv, 0, hLow, brick ? 'brick' : 'plaster', wallColour, detailRnd, wOpt);
      if (setback) walls.body(lot, upper.hu, upper.hv, hLow, h, brick ? 'brick' : 'plaster', wallColour, detailRnd, wOpt);
      if (type === 'apartment') {
        stripRound(upper, lot.base + h - 0.45, 0.9, 0.36, cornList);                                          // a cornice at the roof
        for (let f = 1; f * FLOOR < h - 1; f++) stripRound(f * FLOOR > hLow ? upper : lot, lot.base + f * FLOOR, 0.22, 0.3, bandList);   // a ledge at each floor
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
      // pilasters at the corners, and on some a drainpipe down the street face
      const trim = [0xe4dccb, 0xd9d4c8, 0xf0ead8][Math.floor(detailRnd() * 3)];
      pilasters(lot, lot.base, lot.base + (setback ? hLow : h), trim);
      if (setback) pilasters(upper, lot.base + hLow, lot.base + h, trim);
      if (detailRnd() < 0.4) {
        const pipeTop = setback ? hLow : h, sgn = detailRnd() < 0.5 ? -1 : 1;
        faceBox(lot, 'front', sgn * (hu - 1), 0.12, lot.base + pipeTop / 2, 0.14, pipeTop, 0.14, 0x9aa0a4);
      }
      // balconies: a few per floor, on the street and back faces or on the side faces (rand() decides, as before);
      // above a setback they sit on the inset top
      const bays = Math.max(1, Math.floor(2 * hu / 4)), zb = Math.max(1, Math.floor(2 * hv / 4));
      for (let f = 1; f * FLOOR < h - 1; f++) {
        const y = lot.base + f * FLOOR, body = setback && f * FLOOR > hLow ? upper : lot;
        for (let k = 0; k < bays; k++) if (rand() < 0.3) {
          const s = -body.hu + (k + 0.5) * 2 * body.hu / bays, bw = Math.min(3.2, 2 * body.hu / bays - 0.8);
          if (bw >= 1.6) { balcony(body, 'front', s, y, bw, 1.3, detailRnd); balcony(body, 'back', s, y, bw, 1.3, detailRnd); }
        }
        for (let k = 0; k < zb; k++) if (rand() < 0.3) {
          const s = -body.hv + (k + 0.5) * 2 * body.hv / zb, bw = Math.min(3.2, 2 * body.hv / zb - 0.8);
          if (bw >= 1.6) { balcony(body, 'left', s, y, bw, 1.3, detailRnd); balcony(body, 'right', s, y, bw, 1.3, detailRnd); }
        }
      }
      // a shophouse: a glass shopfront on the street side, with a coloured awning above it
      if (rand() < 0.6) shops.push({ lot, u: 0, w: Math.min(12, 2 * hu - 2), c: Math.floor(rand() * AWNING.length), base: lot.base });
    }

    if (type === 'apartment' || type === 'old') roofDetails(G, upper, type, h, facadeRnd, setback);
    if (type !== 'house') roofs.push({ lot: setback ? upper : lot, y: lot.base + h });   // a sloped house roof stays bare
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
  // the shop windows glow in the middle; the frame along the edges stays dark
  const shopGlow = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3, emissive: 0xffb866, emissiveIntensity: 0,
    emissiveMap: tex(64, (g, S) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, S, S);
      g.fillStyle = '#202020';
      g.fillRect(0, 0, S, S * 0.06); g.fillRect(0, S * 0.94, S, S * 0.06);
      g.fillRect(0, 0, S * 0.05, S); g.fillRect(S * 0.95, 0, S * 0.05, S);
    }) });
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

  walls.build(scene);
  LIGHT.windowMat = walls.litMat;                  // the lit windows glow at night (lighting.js)
  buildStreetClutter(scene, L, shops);             // bins, hoardings, rolled-down shutters (detail.js)
  buildStreetFurniture(scene, L);                  // hydrants, post boxes, planters, utility boxes, drain grates (detail.js)
  buildRooftopClutter(scene, roofs);               // dishes, antennas, heaters, tanks, railings (detail.js)

  // the balcony parts, pilasters and drainpipes as one instanced mesh, and the railing panels as another
  if (detailBoxes.length) {
    const inst = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), detailBoxes.length);
    detailBoxes.forEach(([x, y, z, turn, sx, sy, sz, colour], n) => {
      q.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
      inst.setMatrixAt(n, m4);
      inst.setColorAt(n, new THREE.Color(colour));
    });
    inst.castShadow = true; inst.receiveShadow = true;
    scene.add(inst);
  }
  if (railList.length) {
    const inst = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), railMat, railList.length);
    railList.forEach(([x, y, z, turn, len, hgt, colour], n) => {
      q.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(len, hgt, 1));
      inst.setMatrixAt(n, m4);
      inst.setColorAt(n, new THREE.Color(colour));
    });
    inst.receiveShadow = true;
    scene.add(inst);
  }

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

  // trees: a trunk, and a crown of leaf cards clustered around a few clumps (foliage.js). Each kind has
  // fewer, larger lumps than the old icosahedrons: blobs x lump^3 keeps the crown's volume about the same as before.
  const TREE_KIND = {
    neem: { trunk: 3.6, crown: 7.4, r: [4.2, 3.3, 4.2], blobs: 5, leaves: 60, lump: 1.73, girth: 1.5, w: 3.6, h: 3.6, palette: ['#2f7d3a', '#3d8a3f', '#2a6e34', '#4a9a3e', '#5aa84a'] },
    cone: { trunk: 1.8, crown: 5.8, r: [1.6, 4.0, 1.6], blobs: 4, leaves: 60, lump: 1.65, girth: 1.2, w: 2.0, h: 3.4, palette: ['#245c2e', '#1f5227', '#2b6a36', '#1a4a24'] },
    umbrella: { trunk: 3.0, crown: 6.6, r: [5.0, 1.6, 5.0], blobs: 5, leaves: 60, lump: 1.78, girth: 1.4, w: 3.4, h: 3.4, palette: ['#2f7d3a', '#3d8a3f', '#4a9a3e'], flowers: ['#d9542b', '#e8762d', '#c0392b', '#f0a040'] },
  };
  // tree variety: each tree gets its own size, leaf tint and wood frame, from random sources of its own. The wood is
  // grown from one of three seeds (trees3d.js); the leaves are cards clustered around each clump of the crown (foliage.js).
  const tv = rng(5577);
  const TINTS = [[1, 1, 1], [0.9, 1.08, 0.82], [0.78, 0.95, 0.8], [1.06, 1.0, 0.8], [0.95, 0.86, 0.72], [0.84, 1.0, 0.9]];
  const SEED = { neem: 11, cone: 22, umbrella: 33 };
  const FRAMES = 3;                          // how many different wood frames each kind of tree has
  const lv = rng(9911);                      // the leaf colours' own random source
  // the leaf cards: the leaf picture is cut out (alpha test), the tree's tint sets the green, and the wind sways them
  const leafMats = [];
  const leafDepths = [];
  for (let v = 0; v < LEAF_SHAPES; v++) {
    // the faint green glow keeps the leaves in a crown's shade from going black (leaves let light through)
    leafMats.push(swayMaterial(new THREE.MeshStandardMaterial({ map: leafTexture(v), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, emissive: 0x12300b }), { leaf: true }));
    leafDepths.push(swayDepthMaterial(leafDepthMaterial(v)));
  }
  const qCard = new THREE.Quaternion(), eCard = new THREE.Euler();
  const TREE_CELL = 120;     // metres: the trees are grouped in cells this size, so the cells out of view are not drawn
  for (const kind of ['neem', 'cone', 'umbrella']) {
    const P = TREE_KIND[kind], list = TREE[kind];
    if (!list.length) continue;
    const pal = P.palette.map((h) => new THREE.Color(h));
    // each tree's size, tint and frame, drawn first from tv (its own source)
    const info = list.map(() => ({ sc: 0.78 + tv() * 0.5, tint: TINTS[Math.floor(tv() * TINTS.length)], f: Math.floor(tv() * FRAMES) }));
    // the cells: each holds its own wood and leaf meshes, sized from its trees (flora.js groups its bushes the same way),
    // so a cell out of view is culled as a whole, and the shadow pass draws only the cells near the player
    const cells = new Map();
    const cellOf = (tx, tz) => Math.floor(tx / TREE_CELL) + ',' + Math.floor(tz / TREE_CELL);
    list.forEach(([tx, tz], t) => {
      const key = cellOf(tx, tz);
      if (!cells.has(key)) cells.set(key, { trees: 0, frames: new Array(FRAMES).fill(0) });
      const cell = cells.get(key);
      cell.trees++; cell.frames[info[t].f]++;
    });
    const woodGeo = [];
    for (let f = 0; f < FRAMES; f++) woodGeo.push(growWood(SEED[kind] * 10 + f, P.crown * 0.7, 3, P.girth));
    for (const cell of cells.values()) {
      cell.wood = woodGeo.map((geo, f) => {
        const m = new THREE.InstancedMesh(geo, bark, Math.max(1, cell.frames[f]));
        m.count = 0;
        m.castShadow = true;
        scene.add(m);
        return { m, n: 0 };
      });
    }
    // the crown: a cloud of leaf cards around each clump of the kind. Each card stores its tree's base, so the wind
    // (wind.js) moves the crown from the ground up.
    // one mesh per leaf shape, so each card can take its shape's picture
    for (const cell of cells.values()) {
      const nLeaf = cell.trees * P.blobs * P.leaves;
      cell.crowns = leafMats.map((mat, v) => {
        const geo = leafCardGeometry();
        const base = new Float32Array(nLeaf * 3), axis = new Float32Array(nLeaf * 3);
        geo.setAttribute('aBase', new THREE.InstancedBufferAttribute(base, 3));
        geo.setAttribute('aAxis', new THREE.InstancedBufferAttribute(axis, 3));
        const m = new THREE.InstancedMesh(geo, mat, nLeaf);
        m.customDepthMaterial = leafDepths[v];
        m.count = 0;
        m.castShadow = true; m.receiveShadow = true;
        scene.add(m);
        return { m, base, axis, n: 0 };
      });
    }
    list.forEach(([tx, tz], t) => {
      const ty = groundY(tx, tz), { sc, tint, f } = info[t];
      const cell = cells.get(cellOf(tx, tz));
      mz.compose(new THREE.Vector3(tx, ty, tz), new THREE.Quaternion(), new THREE.Vector3(sc, sc, sc));
      cell.wood[f].m.setMatrixAt(cell.wood[f].n++, mz);
      const bs = P.w * 0.5 * P.lump * sc;      // the clump's radius
      const leafSize = P.w * 0.34 * sc;         // a leaf card's size, before its own random scale
      const RIM = P.r[0] * sc * 0.9;            // the crown's rim: no leaf goes out past it sideways
      for (let k = 0; k < P.blobs; k++) {
        const th = Math.acos(2 * rand() - 1), ph = 2 * Math.PI * rand(), fr = 0.45 + 0.5 * rand();
        const cx = tx + P.r[0] * fr * sc * Math.sin(th) * Math.cos(ph);
        const cy = ty + P.crown * sc + P.r[1] * fr * sc * Math.cos(th);
        const cz = tz + P.r[2] * fr * sc * Math.sin(th) * Math.sin(ph);
        for (let j = 0; j < P.leaves; j++) {
          // a leaf somewhere in the clump, turned at random, its size a little varied
          // the spread stays inside the clump's radius, and the crown inside its rim, so no leaf strays out past it
          const dth = Math.acos(2 * rand() - 1), dph = 2 * Math.PI * rand(), rr = bs * (0.25 + 0.75 * rand());
          eCard.set(rand() * Math.PI, rand() * Math.PI * 2, rand() * Math.PI);
          const s = leafSize * (0.7 + 0.6 * rand());
          let px = cx + rr * Math.sin(dth) * Math.cos(dph), py = cy + rr * 0.8 * Math.cos(dth), pz = cz + rr * Math.sin(dth) * Math.sin(dph);
          const reach = Math.hypot(px - tx, pz - tz);
          if (reach > RIM) { px = tx + (px - tx) * RIM / reach; pz = tz + (pz - tz) * RIM / reach; }
          mz.compose(new THREE.Vector3(px, py, pz), qCard.setFromEuler(eCard), new THREE.Vector3(s, s, s));
          const c = cell.crowns[Math.floor(rand() * LEAF_SHAPES)];
          c.m.setMatrixAt(c.n, mz);
          // each leaf takes a palette green and its own brightness, so no two leaves in a clump match
          const shade = 0.82 + 0.36 * lv();
          c.m.setColorAt(c.n, new THREE.Color(tint[0], tint[1], tint[2]).multiply(pal[Math.floor(lv() * pal.length)]).multiplyScalar(shade));
          c.base[c.n * 3] = tx; c.base[c.n * 3 + 1] = ty; c.base[c.n * 3 + 2] = tz;
          c.axis[c.n * 3] = cx; c.axis[c.n * 3 + 1] = cy; c.axis[c.n * 3 + 2] = cz;
          c.n++;
        }
      }
    });
    for (const cell of cells.values()) {
      for (const w of cell.wood) { w.m.count = w.n; w.m.instanceMatrix.needsUpdate = true; }
      for (const c of cell.crowns) {
        c.m.count = c.n;
        c.m.instanceMatrix.needsUpdate = true;
        if (c.m.instanceColor) c.m.instanceColor.needsUpdate = true;
        c.m.geometry.attributes.aBase.needsUpdate = true;
        c.m.geometry.attributes.aAxis.needsUpdate = true;
      }
    }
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

  // the grass on the lawns and parks, kept off the paths, trunks and buildings (grass.js); it grows in as the player moves
  buildGrass(scene, { solids, trees, roads: roadFootprints(L) });   // the roads and kerbs are kept clear of grass
  buildFlora(scene, { solids, trees });                              // rocks, bushes and hedges (flora.js)
  buildBlobShadows(scene, [   // the shade under trees, lamps and chai stalls (contact.js)
    ...trees.map((t) => [t.x, t.z, 1 + 3 * t.r, 1 + 3 * t.r]),
    ...decor.stalls.map(([x, z]) => [x, z, 3.4, 3.8]),
  ]);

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

// A circle of radius r fits at (x, z) on the ground: pushOut would not move it (clear of every solid, tree and
// the outline edge).
function spotFree(x, z, r) {
  const q = { x, z };
  pushOut(q, r, groundY(x, z));
  return Math.hypot(q.x - x, q.z - z) < 0.02;
}

// The nearest spot to (x, z) where a circle of radius r fits, searching outward in rings. Used by the map's
// teleport. Returns {x, z}, or null if nothing fits within 200 m.
export function freeSpot(x, z, r = 0.6) {
  if (spotFree(x, z, r)) return { x, z };
  for (let d = 1.5; d <= 200; d += 1.5) {
    const n = Math.max(8, Math.round((2 * Math.PI * d) / 1.5));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
      if (spotFree(px, pz, r)) return { x: px, z: pz };
    }
  }
  return null;
}
