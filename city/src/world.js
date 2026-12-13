// The city: a 10 x 10 grid of blocks (600 m square). Road centre lines every 60 m, 12 m wide roads,
// sidewalks, buildings set back 10 m from each road centre, some parks, and a hospital in the middle block.
import * as THREE from 'three';
import { buildRoadSurface, buildRoadPaint, buildRoadFurniture } from './roads.js';
import { makeArchMaterials, buildType } from './architecture.js';
import { buildStreetLife, parkFence } from './street.js';
import { buildSociety, SOCIETY_BLOCKS, SOCIETY_START } from './society.js';

export const STEP = 60;          // distance between road centre lines
export const ROAD_HALF = 6;      // half the width of a road (12 m)
export const INSET = 10;         // buildings start this far from a road centre
export const EDGE = 296;         // invisible map edge (the player and cars are kept inside)
const K_MIN = -5, K_MAX = 5;     // road lines at x = k * STEP (and z = k * STEP)

export const HOSPITAL = { x: 30, z: 30, half: 10, h: 16 };
export const SPAWN = { x: 30, z: 46 };   // respawn point, just outside the hospital
export const HORIZON = 0xc9d8e3;         // the sky's horizon colour, also the fog colour (a cool, pale haze)
// the lamp heads and the shop windows, which lighting.js brightens at night
export const LIGHT = { lampMat: null, shopGlowMat: null };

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

// Everything solid. Buildings are boxes {x0,x1,z0,z1,h} (h = top height). Trees are circles {x,z,r}.
export const solids = [];
export const trees = [];

const WALL_COLOURS = [0xf2ead8, 0xc9b99a, 0x9aa6b2, 0xb55a4a, 0xd9d2c3, 0xe3c383, 0x8fb3a8, 0xa7857a, 0x6f7f91];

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

// Builds the city and adds it to the scene. Returns where the hospital and the respawn point are.
export function buildWorld(scene) {
  const rand = rng(20260612);
  const r2 = rng(99);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const addBox = (x0, x1, z0, z1, h, mat, shadow = true) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(x1 - x0, h, z1 - z0);
    m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    m.castShadow = shadow; m.receiveShadow = true;
    scene.add(m);
    return m;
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
  const ground = new THREE.MeshStandardMaterial({ map: tiled(slabs, 150, 150), roughness: 0.95 });
  const road = new THREE.MeshStandardMaterial({ map: tiled(asphalt, 60, 60), roughness: 0.9 });
  const paint = new THREE.MeshBasicMaterial({ color: 0xf2d24a });
  const bark = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 });
  const leaves = [0x2f7d3a, 0x3d8a3f, 0x2a6e34].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd32f2f, roughness: 0.6 });
  const glassDark = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3 });

  // the ground, and the roads (roads.js makes the asphalt; the paint and the things by the road come after the lamps)
  const span = EDGE * 2 + 20;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(span, span), ground);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  buildRoadSurface(scene, { STEP, ROAD_HALF, K_MIN, K_MAX, span });

  // zebra crossings on the four arms of every junction (one instanced mesh)
  const zebraMat = new THREE.MeshStandardMaterial({ color: 0xececec, roughness: 0.9 });
  const mz = new THREE.Matrix4();
  const qFlat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
  const zebraList = [];
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) {
    const cx = i * STEP, cz = j * STEP;
    if (Math.abs(cx) > EDGE - 12 || Math.abs(cz) > EDGE - 12) continue;
    for (const sd of [-1, 1]) for (let q = 0; q < 10; q++) {
      const off = -5.4 + q * 1.2;
      zebraList.push([cx + off, cz + sd * 8, 0.6, 3]);   // a crossing over the road that runs along z
      zebraList.push([cx + sd * 8, cz + off, 3, 0.6]);   // a crossing over the road that runs along x
    }
  }
  const zebra = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), zebraMat, zebraList.length);
  zebraList.forEach(([x, z, w, d], n) => {
    mz.compose(new THREE.Vector3(x, 0.03, z), qFlat, new THREE.Vector3(w, d, 1)); zebra.setMatrixAt(n, mz);
  });
  zebra.receiveShadow = true; scene.add(zebra);

  // manhole covers (grey) and potholes (dark) on the roads
  const holeList = [];
  for (let n = 0; n < 70; n++) {
    const k = Math.floor(rand() * 11) - 5, along = (rand() * 2 - 1) * (EDGE - 20), across = (rand() * 2 - 1) * 4.5;
    const manhole = rand() < 0.5, r = manhole ? 0.5 : 0.6 + rand() * 0.6;
    if (rand() < 0.5) holeList.push([k * STEP + across, along, r, manhole]);
    else holeList.push([along, k * STEP + across, r, manhole]);
  }
  const holes = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), holeList.length);
  holeList.forEach(([x, z, r, manhole], n) => {
    mz.compose(new THREE.Vector3(x, 0.035, z), qFlat, new THREE.Vector3(r, r, 1)); holes.setMatrixAt(n, mz);
    holes.setColorAt(n, new THREE.Color(manhole ? 0x4a4f55 : 0x17181b));
  });
  holes.receiveShadow = true; scene.add(holes);

  // kerbs: a raised edge on both sides of every road, broken at the crossings (one draw call for all)
  const kerbMat = new THREE.MeshStandardMaterial({ color: 0xd3d7db, roughness: 0.8 });
  const kerbList = [];
  for (let k = K_MIN; k <= K_MAX; k++) for (const sd of [-ROAD_HALF, ROAD_HALF]) {
    for (let j = K_MIN; j < K_MAX; j++) {
      const a = j * STEP + ROAD_HALF, b = (j + 1) * STEP - ROAD_HALF;
      kerbList.push([k * STEP + sd, (a + b) / 2, 0.3, b - a]);   // along z, beside the road
      kerbList.push([(a + b) / 2, k * STEP + sd, b - a, 0.3]);   // along x, beside the road
    }
  }
  const kerbMesh = new THREE.InstancedMesh(box, kerbMat, kerbList.length);
  const m4 = new THREE.Matrix4();
  kerbList.forEach(([x, z, sx, sz], n) => {
    m4.compose(new THREE.Vector3(x, 0.08, z), new THREE.Quaternion(), new THREE.Vector3(sx, 0.16, sz));
    kerbMesh.setMatrixAt(n, m4);
  });
  kerbMesh.castShadow = true; kerbMesh.receiveShadow = true;
  scene.add(kerbMesh);

  // street lamps on the sidewalk corners of every intersection (they block walkers and cars like trees do)
  const lampPts = [];
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = i * STEP + sx * 9.5, z = j * STEP + sz * 9.5;
    if (Math.abs(x) > EDGE - 4 || Math.abs(z) > EDGE - 4) continue;
    lampPts.push([x, z]);
    trees.push({ x, z, r: 0.25 });
  }
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 7.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.5, metalness: 0.6 }), lampPts.length);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe9b0, emissiveIntensity: 0.4 });
  LIGHT.lampMat = lampMat;
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.18, 0.35), lampMat, lampPts.length);
  lampPts.forEach(([x, z], n) => {
    m4.makeTranslation(x, 3.75, z); poles.setMatrixAt(n, m4);
    m4.makeTranslation(x, 7.3, z); heads.setMatrixAt(n, m4);
  });
  poles.castShadow = true; heads.castShadow = true;
  scene.add(poles, heads);
  buildRoadPaint(scene, { STEP, K_MIN, K_MAX, EDGE });
  buildRoadFurniture(scene, { STEP, ROAD_HALF, K_MIN, K_MAX, EDGE, trees });
  buildStreetLife(scene, { STEP, ROAD_HALF, K_MIN, K_MAX, EDGE, trees });

  // The Prateek Grand City society (the Grand Begonia master plan) is built by society.js: its towers, gardens, gate,
  // boundary wall and walk-in clubhouse. Its blocks are skipped in the loop below.
  const TREE = { neem: [], cone: [], umbrella: [] };   // tree positions by kind; drawn after the blocks
  // the materials that the temples and the hospital use
  const cream = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.75 });
  const trim2 = new THREE.MeshStandardMaterial({ color: 0x8a7f73, roughness: 0.8 });
  const marble = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.35 });
  const colMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6 });
  // the city's own balconies and roof material (the blocks below use them)
  const balGeo = new THREE.BoxGeometry(2.2, 0.22, 1.1);
  const balMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.7 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xa0583a, roughness: 0.7 });
  const quat = new THREE.Quaternion(), upAxis = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  // balconies: a list of [x, y, z, turn] placed as one instanced mesh
  const addBalconies = (list) => {
    const inst = new THREE.InstancedMesh(balGeo, balMat, list.length);
    list.forEach(([bx, by, bz, turn], n) => {
      quat.setFromAxisAngle(upAxis, turn);
      m4.compose(new THREE.Vector3(bx, by, bz), quat, one);
      inst.setMatrixAt(n, m4);
    });
    inst.castShadow = true; scene.add(inst);
  };
  buildSociety(scene, { STEP, INSET, solids, trees, TREE, addBox, tiled, facade, grassMat, glassDark, lampMat: LIGHT.lampMat });

  // Temples: a plinth, eight pillars round a solid hall, a white dome and a saffron flag on a pole
  const TEMPLE_BLOCKS = [[-4, -3], [4, -2]];
  const saffron = new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.8, side: THREE.DoubleSide });
  const makeTemple = (cx, cz) => {
    addBox(cx - 7.5, cx + 7.5, cz - 7.5, cz + 7.5, 0.8, marble);                        // plinth
    addBox(cx - 3.5, cx + 3.5, cz + 6, cz + 8.5, 0.4, marble);                          // front steps
    addBox(cx - 5, cx + 5, cz - 5, cz + 5, 5, cream); solids.push({ x0: cx - 5, x1: cx + 5, z0: cz - 5, z1: cz + 5, h: 5 });
    for (let a = 0; a < 8; a++) {
      const ang = a * Math.PI / 4, px = cx + Math.cos(ang) * 6.4, pz = cz + Math.sin(ang) * 6.4;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 5.5, 10), colMat);
      pillar.position.set(px, 2.75, pz); pillar.castShadow = true; scene.add(pillar);
      trees.push({ x: px, z: pz, r: 0.5 });
    }
    const dome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), cream);
    dome.position.set(cx, 5, cz); dome.castShadow = true; scene.add(dome);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3, 6), trim2);
    pole.position.set(cx, 10.7, cz); scene.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), saffron);
    flag.position.set(cx + 0.75, 11.6, cz); scene.add(flag);
  };

  // Indian-city details: shop signs (painted boards in the usual bright colours), roof water tanks, window air
  // conditioners and chai stalls. The blocks fill these lists, and they are drawn as instanced meshes after the loop.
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
  const decor = { tanks: [], acs: [], signs: [], stalls: [] };
  const balList = [], shops = [];
  const AWNING = [0xc0392b, 0x2e8b57, 0xe67e22, 0x2c6fb0, 0xf2f2f2];

  const archMats = makeArchMaterials(facade);
  const archRnd = rng(5150);
  // blocks: i and j run from K_MIN to K_MAX - 1, so the block spans [i*STEP, (i+1)*STEP]
  for (let i = K_MIN; i < K_MAX; i++) {
    for (let j = K_MIN; j < K_MAX; j++) {
      const x0 = i * STEP + INSET, x1 = (i + 1) * STEP - INSET;
      const z0 = j * STEP + INSET, z1 = (j + 1) * STEP - INSET;
      if (SOCIETY_BLOCKS.some(([ci, cj]) => ci === i && cj === j)) continue;   // the Prateek Grand City society (society.js)
      if (TEMPLE_BLOCKS.some(([ci, cj]) => ci === i && cj === j)) { makeTemple((x0 + x1) / 2, (z0 + z1) / 2); continue; }
      if (i === 0 && j === 0) {
        // the hospital: white walls, a red cross, and a flat roof with a sign
        const hx0 = HOSPITAL.x - HOSPITAL.half, hz0 = HOSPITAL.z - HOSPITAL.half;
        const hs = HOSPITAL.half * 2;
        addBox(hx0, hx0 + hs, hz0, hz0 + hs, HOSPITAL.h, white);
        addBox(hx0 + 8, hx0 + 12, hz0 - 0.25, hz0 + 0.05, 3, redMat, false);   // red cross on the front
        addBox(hx0 + 9.2, hx0 + 10.8, hz0 - 0.3, hz0 + 0.1, 6, redMat, false);
        solids.push({ x0: hx0, x1: hx0 + hs, z0: hz0, z1: hz0 + hs, h: HOSPITAL.h });
        continue;
      }
      if (rand() < 0.17) {
        // park: grass and trees
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), grassMat);
        pg.rotation.x = -Math.PI / 2; pg.position.set((x0 + x1) / 2, 0.04, (z0 + z1) / 2);
        pg.receiveShadow = true; scene.add(pg);
        for (let t = 0; t < 7; t++) {
          const tx = x0 + 3 + rand() * (x1 - x0 - 6), tz = z0 + 3 + rand() * (z1 - z0 - 6);
          TREE.neem.push([tx, tz]);
          trees.push({ x: tx, z: tz, r: 0.5 });
        }
        parkFence(scene, x0, x1, z0, z1, solids);   // a fence round the park, with gaps for the gates
        continue;
      }
      // one or two buildings per block
      const parts = rand() < 0.5 ? [[x0, x1, z0, z1]] : (rand() < 0.5
        ? [[x0, x0 + (x1 - x0) / 2 - 2, z0, z1], [x0 + (x1 - x0) / 2 + 2, x1, z0, z1]]
        : [[x0, x1, z0, z0 + (z1 - z0) / 2 - 2], [x0, x1, z0 + (z1 - z0) / 2 + 2, z1]]);
      for (const [bx0, bx1, bz0, bz1] of parts) {
        // three kinds of building: a house with a sloped tiled roof (15%), a shophouse with a shopfront (45%) and an
        // apartment block with balconies (the rest). Houses are 6 to 9 m, the others 8 to 40 m.
        const kind = rand();
        // the type of building: houses (15%) and apartments as before. In the middle of town and in the outer parts
        // some are the larger types from architecture.js: offices, hotels, shopping centres, old buildings, sheds.
        const central = Math.hypot((x0 + x1) / 2, (z0 + z1) / 2) < 180;
        const pick = rand();
        const special = kind < 0.15 ? {} : central
          ? { office: 0.12, hotel: 0.06, shopping: 0.06, old: 0.06 }
          : { industrial: 0.15, old: 0.12, shopping: 0.05 };
        let type = kind < 0.15 ? 'house' : 'apartment', acc = 0;
        for (const [name, pr] of Object.entries(special)) { acc += pr; if (type === 'apartment' && pick < acc) type = name; }
        const big = type !== 'house' && type !== 'apartment';
        const h = type === 'house' ? 6 + Math.floor(rand() * 3) * 1.5
          : type === 'office' ? 36 + Math.floor(rand() * 5) * 6
          : type === 'hotel' ? 24 + Math.floor(rand() * 3) * 3
          : type === 'shopping' ? 10 + Math.floor(rand() * 2) * 2
          : type === 'industrial' ? 7 + Math.floor(rand() * 2) * 1.5
          : type === 'old' ? 13 + Math.floor(rand() * 2) * 3
          : 8 + Math.floor(rand() * 9) * 4;
        const colour = WALL_COLOURS[Math.floor(rand() * WALL_COLOURS.length)];
        // the window pattern repeats once per 3.5 m across and per 3.2 m of height
        const wallMat = new THREE.MeshStandardMaterial({
          map: tiled(facade, Math.max(1, (bx1 - bx0) / 3.5), Math.max(1, h / 3.2)),
          color: colour, roughness: 0.85,
        });
        // the road-facing side of this part (if it has one): the side at the block's edge, facing a road
        const front = bz0 - z0 < 0.01 ? [0, -1] : bz1 - z1 > -0.01 ? [0, 1] : bx0 - x0 < 0.01 ? [-1, 0] : bx1 - x1 > -0.01 ? [1, 0] : null;
        if (big) buildType(scene, archMats, type, { x0: bx0, x1: bx1, z0: bz0, z1: bz1, h, front }, archRnd);
        else {
          addBox(bx0, bx1, bz0, bz1, h, wallMat);
          // a darker band along the top: a cornice
          addBox(bx0 - 0.3, bx1 + 0.3, bz0 - 0.3, bz1 + 0.3, 1.0, glassDark).position.y = h - 0.5;
        }
        solids.push({ x0: bx0, x1: bx1, z0: bz0, z1: bz1, h });
        if (type === 'house') {
          // a sloped roof of red tiles, its ridge along the length of the house
          const span = bx1 - bx0;
          const sh = new THREE.Shape();
          sh.moveTo(-span / 2 - 0.6, 0); sh.lineTo(span / 2 + 0.6, 0); sh.lineTo(0, 3.2); sh.closePath();
          const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: bz1 - bz0, bevelEnabled: false }), roofMat);
          roof.position.set((bx0 + bx1) / 2, h, bz0); roof.castShadow = true; roof.receiveShadow = true; scene.add(roof);
        } else if (type === 'apartment') {
          // balconies: a few on each floor, on every face
          const bays = Math.max(1, Math.floor((bx1 - bx0) / 4)), zb = Math.max(1, Math.floor((bz1 - bz0) / 4));
          for (let f = 1; f * 3.2 < h - 1; f++) {
            const y = f * 3.2 + 0.2;
            for (let k = 0; k < bays; k++) if (rand() < 0.3) {
              const x = bx0 + (k + 0.5) * (bx1 - bx0) / bays;
              balList.push([x, y, bz0 - 0.55, 0], [x, y, bz1 + 0.55, 0]);
            }
            for (let k = 0; k < zb; k++) if (rand() < 0.3) {
              const z = bz0 + (k + 0.5) * (bz1 - bz0) / zb;
              balList.push([bx0 - 0.55, y, z, Math.PI / 2], [bx1 + 0.55, y, z, Math.PI / 2]);
            }
          }
          // a shophouse: a glass shopfront on the road side, with a coloured awning above it
          if (kind < 0.6 && Math.abs(bz0 - z0) < 0.01) shops.push([(bx0 + bx1) / 2, bz0, Math.min(12, bx1 - bx0 - 2), Math.floor(rand() * AWNING.length)]);
        }
        // a roof water tank (blue or black), window air conditioners, a shop sign on the road side, a chai stall
        if (rand() < 0.6) decor.tanks.push([bx0 + 2 + rand() * (bx1 - bx0 - 4), h, bz0 + 2 + rand() * (bz1 - bz0 - 4), rand() < 0.5 ? 0 : 1]);
        for (let f = 1; f * 3.2 < h - 2; f++) {
          if (rand() < 0.3) {
            const side = Math.floor(rand() * 4), y = f * 3.2 + 1.6;
            if (side === 0) decor.acs.push([bx0 + 1 + rand() * (bx1 - bx0 - 2), y, bz0 - 0.25, 0]);
            else if (side === 1) decor.acs.push([bx0 + 1 + rand() * (bx1 - bx0 - 2), y, bz1 + 0.25, 0]);
            else if (side === 2) decor.acs.push([bx0 - 0.25, y, bz0 + 1 + rand() * (bz1 - bz0 - 2), Math.PI / 2]);
            else decor.acs.push([bx1 + 0.25, y, bz0 + 1 + rand() * (bz1 - bz0 - 2), Math.PI / 2]);
          }
        }
        if (Math.abs(bz0 - z0) < 0.01 && rand() < 0.55) decor.signs.push([(bx0 + bx1) / 2, bz0 - 0.1, Math.min(12, bx1 - bx0 - 2), Math.floor(rand() * SIGNS.length)]);
        if (Math.abs(bx0 - x0) < 0.01 && rand() < 0.2) decor.stalls.push([bx0 - 2, bz0 + 2 + rand() * (bz1 - bz0 - 6)]);
      }
    }
  }
  // the shopfronts: a glass band on the ground floor and a coloured awning above it
  const shopGlow = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3, emissive: 0xffb866, emissiveIntensity: 0 });
  LIGHT.shopGlowMat = shopGlow;
  const shopGlassMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), shopGlow, Math.max(1, shops.length));
  const awnMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), Math.max(1, shops.length));
  shops.forEach(([x, z, w, c], n) => {
    mz.compose(new THREE.Vector3(x, 1.1, z - 0.12), new THREE.Quaternion(), new THREE.Vector3(w, 2.2, 0.1)); shopGlassMesh.setMatrixAt(n, mz);
    mz.compose(new THREE.Vector3(x, 2.4, z - 0.7), new THREE.Quaternion(), new THREE.Vector3(w + 0.4, 0.12, 1.2)); awnMesh.setMatrixAt(n, mz);
    awnMesh.setColorAt(n, new THREE.Color(AWNING[c]));
  });
  shopGlassMesh.castShadow = true; awnMesh.castShadow = true;
  scene.add(shopGlassMesh, awnMesh);
  addBalconies(balList);

  // street trees on both pavements of every road: one tree every 25 m on each side. Each tree has a trunk, and a crown
  // made of many separate leaves (a cut-out picture of a leaf, each turned at random). Sizes are real: 9 to 11 m tall.
  const treeAt = (x, z) => {
    const r = rand();
    const kind = r < 0.5 ? 'neem' : r < 0.8 ? 'cone' : 'umbrella';
    TREE[kind].push([x, z]); trees.push({ x, z, r: 0.5 });
  };
  for (let k = K_MIN; k <= K_MAX; k++) for (let j = K_MIN; j < K_MAX; j++) for (const sd of [-1, 1]) for (const along of [14, 40]) {
    const cx = k * STEP + sd * 8, cz = j * STEP + along;     // beside a road that runs along z
    if (Math.abs(cx) <= EDGE - 4 && Math.abs(cz) <= EDGE - 4) treeAt(cx, cz);
    const xx = j * STEP + along, zz = k * STEP + sd * 8;      // beside a road that runs along x
    if (Math.abs(xx) <= EDGE - 4 && Math.abs(zz) <= EDGE - 4) treeAt(xx, zz);
  }
  // trunk height, crown centre height, crown radii (across, up, across), leaf clusters per tree, cluster size, colours
  const TREE_KIND = {
    neem: { trunk: 3.6, crown: 7.4, r: [4.2, 3.3, 4.2], blobs: 26, w: 3.6, h: 3.6, palette: ['#2f7d3a', '#3d8a3f', '#2a6e34', '#4a9a3e', '#5aa84a'] },
    cone: { trunk: 1.8, crown: 5.8, r: [1.6, 4.0, 1.6], blobs: 18, w: 2.0, h: 3.4, palette: ['#245c2e', '#1f5227', '#2b6a36', '#1a4a24'] },
    umbrella: { trunk: 3.0, crown: 6.6, r: [5.0, 1.6, 5.0], blobs: 28, w: 3.4, h: 3.4, palette: ['#2f7d3a', '#3d8a3f', '#4a9a3e'], flowers: ['#d9542b', '#e8762d', '#c0392b', '#f0a040'] },
  };
  // a leaf cluster: about 120 pointed leaves drawn on a transparent picture, so the leaves show when you are close
  const cluster = (P, seed) => {
    const lr = rng(seed);
    return tex(256, (g, sz) => {
      for (let q = 0; q < 120; q++) {
        const x = lr() * sz, y = lr() * sz, a = lr() * Math.PI * 2, L = 18 + lr() * 16;
        g.save(); g.translate(x, y); g.rotate(a);
        g.fillStyle = P.palette[Math.floor(lr() * P.palette.length)];
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.5, -L * 0.42, L, 0); g.quadraticCurveTo(L * 0.5, L * 0.42, 0, 0); g.fill();
        g.restore();
      }
      if (P.flowers) for (let q = 0; q < 50; q++) {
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
      mz.compose(new THREE.Vector3(tx, P.trunk / 2, tz), new THREE.Quaternion(), new THREE.Vector3(1, P.trunk, 1));
      trunkM.setMatrixAt(t, mz);
      for (let q = 0; q < P.blobs; q++) {
        const th = Math.acos(2 * rand() - 1), ph = 2 * Math.PI * rand(), f = 0.45 + 0.5 * rand();
        eBlob.set(rand() * 0.4 - 0.2, rand() * Math.PI * 2, rand() * 0.4 - 0.2);
        mz.compose(
          new THREE.Vector3(tx + P.r[0] * f * Math.sin(th) * Math.cos(ph), P.crown + P.r[1] * f * Math.cos(th), tz + P.r[2] * f * Math.sin(th) * Math.sin(ph)),
          qBlob.setFromEuler(eBlob), oneBlob);
        blobM.setMatrixAt(n++, mz);
      }
    });
    trunkM.castShadow = true; scene.add(trunkM);
    blobM.receiveShadow = true; scene.add(blobM);
  }

  // scooters parked on the pavement outside the shopfronts (small, no collision)
  const SCOOT = [0xc62828, 0x1c1c1c, 0x1565c0, 0xf2f2f2, 0x2e7d32];
  const scoots = shops.filter(() => rand() < 0.6).map(([x, z]) => [x + 3 + rand() * 4, z - 2.4, SCOOT[Math.floor(rand() * SCOOT.length)]]);
  const scootMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, 1.0, 0.7), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), Math.max(1, scoots.length));
  scoots.forEach(([x, z, c], n) => {
    mz.makeTranslation(x, 0.5, z); scootMesh.setMatrixAt(n, mz); scootMesh.setColorAt(n, new THREE.Color(c));
  });
  scootMesh.castShadow = true; scene.add(scootMesh);

  // the roof tanks
  const tankMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.05 }), decor.tanks.length);
  decor.tanks.forEach(([x, h, z, c], n) => {
    m4.makeTranslation(x, h + 1.1, z); tankMesh.setMatrixAt(n, m4);
    tankMesh.setColorAt(n, new THREE.Color(c ? 0x2b2b2b : 0x2e6fb0));
  });
  tankMesh.castShadow = true; scene.add(tankMesh);

  // the window air conditioners
  const acMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.6, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xe4e7ea, roughness: 0.6 }), decor.acs.length);
  const qAc = new THREE.Quaternion(), upAc = new THREE.Vector3(0, 1, 0), oneAc = new THREE.Vector3(1, 1, 1);
  decor.acs.forEach(([x, y, z, ry], n) => {
    m4.compose(new THREE.Vector3(x, y, z), qAc.setFromAxisAngle(upAc, ry), oneAc); acMesh.setMatrixAt(n, m4);
  });
  acMesh.castShadow = true; scene.add(acMesh);

  // the shop signs: one instanced mesh per sign design, on the road-side wall of the ground floor
  SIGNS.forEach(([text, bg, fg], k) => {
    const list = decor.signs.filter((d) => d[3] === k);
    if (!list.length) return;
    const sm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshStandardMaterial({ map: signTexture(text, bg, fg), roughness: 0.7 }), list.length);
    list.forEach(([x, z, w], n) => {
      m4.compose(new THREE.Vector3(x, 3.5, z), qAc.setFromAxisAngle(upAc, Math.PI), new THREE.Vector3(w, 1.8, 1));
      sm.setMatrixAt(n, m4);
    });
    scene.add(sm);
  });

  // the chai stalls on the pavement: a grey cart with a coloured awning (they block walkers like trees do)
  const stallBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6, 1.3, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.5, metalness: 0.3 }), decor.stalls.length);
  const stallTop = new THREE.InstancedMesh(new THREE.BoxGeometry(2.0, 0.1, 2.6),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), decor.stalls.length);
  const STALL_TOP = [0xc0392b, 0x2e8b57, 0xf2f2f2];
  decor.stalls.forEach(([x, z], n) => {
    m4.makeTranslation(x, 0.65, z); stallBody.setMatrixAt(n, m4);
    m4.makeTranslation(x, 2.25, z); stallTop.setMatrixAt(n, m4);
    stallTop.setColorAt(n, new THREE.Color(STALL_TOP[n % STALL_TOP.length]));
    trees.push({ x, z, r: 0.9 });
  });
  stallBody.castShadow = true; stallTop.castShadow = true; scene.add(stallBody, stallTop);

  // overhead power wires between the street lamps, along both sides of every road
  const WIRE_Y = 6.9, wirePts = [];
  for (let i = K_MIN; i < K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) for (const sz of [-1, 1]) {
    const zz = j * STEP + sz * 9.5;
    if (Math.abs(zz) > EDGE - 4) continue;
    wirePts.push(i * STEP + 9.5, WIRE_Y, zz, (i + 1) * STEP - 9.5, WIRE_Y, zz);
  }
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j < K_MAX; j++) for (const sx of [-1, 1]) {
    const xx = i * STEP + sx * 9.5;
    if (Math.abs(xx) > EDGE - 4) continue;
    wirePts.push(xx, WIRE_Y, j * STEP + 9.5, xx, WIRE_Y, (j + 1) * STEP - 9.5);
  }
  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3));
  scene.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x1d1d1d })));

  return { hospital: HOSPITAL, spawn: SPAWN, start: SOCIETY_START, signs: decor.signs.map(([x, z]) => [x, z]) };
}

// The sky: a dome that goes from the horizon colour up to blue, with soft clouds. Keep it centred on the camera.
export function buildSky(scene) {
  const group = new THREE.Group();
  const geo = new THREE.SphereGeometry(900, 24, 16);
  const top = new THREE.Color(0x3d7fcc), horizon = new THREE.Color(HORIZON);
  const pos = geo.attributes.position, cols = [];
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, pos.getY(i) / 900 * 2.2));
    const c = horizon.clone().lerp(top, t);
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const dome = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.renderOrder = -1;
  group.add(dome);

  // a cloud texture: soft white blobs on a transparent background
  const cc = document.createElement('canvas');
  cc.width = cc.height = 256;
  const g = cc.getContext('2d');
  const r = rng(5);
  for (let i = 0; i < 9; i++) {
    const x = 60 + r() * 136, y = 110 + (r() - 0.5) * 40, rad = 40 + r() * 40;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  }
  const cloudTex = new THREE.CanvasTexture(cc);
  cloudTex.colorSpace = THREE.SRGBColorSpace;
  const cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false });
  for (let i = 0; i < 14; i++) {
    const ang = r() * Math.PI * 2;
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(160 + r() * 120, 60 + r() * 40), cloudMat);
    cl.position.set(Math.cos(ang) * 620, 190 + r() * 110, Math.sin(ang) * 620);
    cl.lookAt(0, cl.position.y, 0);
    group.add(cl);
  }
  scene.add(group);
  return group;
}

// Pushes a circle (p.x, p.z, radius r) out of every solid it overlaps, when the solid is taller than feetY.
// Returns true if anything was pushed. Keeps the point inside the map.
export function pushOut(p, r, feetY) {
  let hit = false;
  for (const b of solids) {
    if (feetY >= b.h) continue;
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
  }
  for (const t of trees) {
    const dx = p.x - t.x, dz = p.z - t.z, min = t.r + r;
    const d2 = dx * dx + dz * dz;
    if (d2 >= min * min || d2 < 1e-9) continue;
    const d = Math.sqrt(d2), k = (min - d) / d;
    p.x += dx * k; p.z += dz * k;
    hit = true;
  }
  p.x = Math.max(-EDGE, Math.min(EDGE, p.x));
  p.z = Math.max(-EDGE, Math.min(EDGE, p.z));
  return hit;
}

// True when a point is on a road (inside a 12 m road strip). Used for AI and for traffic lanes.
export function onRoad(x, z) {
  const nx = Math.abs(((x % STEP) + STEP + STEP / 2) % STEP - STEP / 2);   // distance to nearest x-road
  const nz = Math.abs(((z % STEP) + STEP + STEP / 2) % STEP - STEP / 2);
  return nx < ROAD_HALF || nz < ROAD_HALF;
}
