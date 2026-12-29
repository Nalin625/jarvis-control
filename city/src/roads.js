// Roads: the asphalt, the paint on it, and the things that stand by a road. The grid of roads stays where it is in
// world.js, because traffic, police and walkers all follow it. This file makes the grid look like real roads:
// four surface conditions chosen per block (more worn and cracked towards the edge of town), two road styles,
// stop bars, turn arrows, speed breakers and parking bays painted on the asphalt, signal heads and signs on the
// lamp posts, and bus stops.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const ROAD_Y = 0.02;      // the asphalt
const PAINT_Y = 0.045;    // paint sits just above the asphalt and the zebra crossings
const LANE = 3;           // traffic drives 3 m either side of a road centre line (India: on the left)
const TILE = 12;          // one road tile is 12 m square and repeats along the road

// Seeded random numbers, so the roads are the same every time.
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

// The stretches of a road between junctions, as [from, to] (the junction squares are left out).
function gapsOf({ STEP, ROAD_HALF, K_MIN, K_MAX }, half) {
  const out = [];
  let from = -half;
  for (let j = K_MIN; j <= K_MAX; j++) {
    const c = j * STEP;
    out.push([from, c - ROAD_HALF]);
    from = c + ROAD_HALF;
  }
  out.push([from, half]);
  return out.filter(([a, b]) => b - a > 0.5);
}

// Road style by road line: one road in three is narrow (no centre line, dashed edges, parked cars both sides).
const styleOf = (k) => (((k % 3) + 3) % 3 === 2 ? 1 : 0);   // 0 = lane, 1 = narrow

// Surface conditions: base tone, number of cracks, patches and oil stains, and whether the wheel tracks show.
const CONDITION = [
  { base: '#4a4e55', blotch: 0.05, cracks: 1, patches: 0, stains: 1, tracks: false },   // fresh
  { base: '#5a5e64', blotch: 0.04, cracks: 3, patches: 0, stains: 0, tracks: true },    // worn and faded
  { base: '#4a4e55', blotch: 0.09, cracks: 4, patches: 3, stains: 1, tracks: false },   // patched
  { base: '#43474e', blotch: 0.08, cracks: 14, patches: 1, stains: 4, tracks: false },  // cracked
];

function canvasTex(c) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

// One 512 px tile of road, 12 m square. style 0 = lane (yellow dashed centre, white edges), 1 = narrow (dashed
// white edges, no centre line), 2 = junction (plain asphalt). The dashes are 3 m long with 9 m between them,
// and the tile joins up with itself, so the road has no seams.
function roadTile(cond, style, seed) {
  const S = 512, r = rng(seed), P = S / TILE, m = (metres) => metres * P;
  const C = CONDITION[cond];
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = C.base;
  g.fillRect(0, 0, S, S);
  // soft changes of tone across the surface
  for (let i = 0; i < 24; i++) {
    const x = r() * S, y = r() * S, rad = m(0.6 + r() * 2.2);
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    const tone = r() < 0.5 ? '18,20,24' : '165,165,158';
    grd.addColorStop(0, `rgba(${tone},${C.blotch})`);
    grd.addColorStop(1, `rgba(${tone},0)`);
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // grain: stone and sand specks
  for (let i = 0; i < 11000; i++) {
    const v = Math.round(55 + r() * 120), s = r() < 0.08 ? 2 : 1;
    g.fillStyle = `rgba(${v},${v},${v},${0.22 + r() * 0.4})`;
    g.fillRect(r() * S, r() * S, s, s);
  }
  // oil stains
  for (let i = 0; i < C.stains; i++) {
    g.fillStyle = 'rgba(8,8,10,0.22)';
    g.beginPath();
    g.ellipse(r() * S, r() * S, m(0.25 + r() * 0.6), m(0.15 + r() * 0.45), r() * 3, 0, Math.PI * 2);
    g.fill();
  }
  // patches of re-laid tar, with a dark edge
  for (let p = 0; p < C.patches; p++) {
    const w = m(1.4 + r() * 2.6), h = m(1.8 + r() * 4.5), x = r() * (S - w), y = r() * (S - h);
    const j = () => (r() - 0.5) * m(0.25);
    g.fillStyle = r() < 0.5 ? '#3a3e44' : '#5e6268';
    g.beginPath();
    g.moveTo(x + j(), y + j());
    g.lineTo(x + w + j(), y + j());
    g.lineTo(x + w + j(), y + h + j());
    g.lineTo(x + j(), y + h + j());
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(18,18,22,0.5)';
    g.lineWidth = 2;
    g.stroke();
  }
  // cracks: short wandering lines
  for (let q = 0; q < C.cracks; q++) {
    let x = r() * S, y = r() * S, a = r() * Math.PI * 2;
    g.strokeStyle = 'rgba(12,12,16,0.7)';
    g.lineWidth = 1 + r() * 1.4;
    g.beginPath();
    g.moveTo(x, y);
    for (let s = 0; s < 7; s++) {
      a += (r() - 0.5) * 1.5;
      const L = m(0.25 + r() * 0.7);
      x += Math.cos(a) * L;
      y += Math.sin(a) * L;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  // wheel tracks, for the worn roads
  if (C.tracks) for (const u of [0.3, 0.7]) {
    const grd = g.createLinearGradient(u * S - m(0.9), 0, u * S + m(0.9), 0);
    grd.addColorStop(0, 'rgba(30,30,36,0)');
    grd.addColorStop(0.5, 'rgba(30,30,36,0.16)');
    grd.addColorStop(1, 'rgba(30,30,36,0)');
    g.fillStyle = grd;
    g.fillRect(u * S - m(0.9), 0, m(1.8), S);
  }
  if (style !== 2) {
    // gutters along both edges, with a grate bar every half metre
    g.fillStyle = '#2a2d32';
    g.fillRect(0, 0, m(0.5), S);
    g.fillRect(S - m(0.5), 0, m(0.5), S);
    g.fillStyle = '#16181b';
    for (let v = 0; v < S; v += m(0.5)) {
      g.fillRect(0, v, m(0.5), m(0.07));
      g.fillRect(S - m(0.5), v, m(0.5), m(0.07));
    }
  }
  // paint: worn paint is greyer
  const white = C.tracks ? '#d4d4d0' : '#f1f1ee';
  const yellow = C.tracks ? '#c9ad45' : '#ecc52f';
  if (style === 0) {
    g.fillStyle = yellow;
    g.fillRect(S / 2 - m(0.1), m(4.5), m(0.2), m(3));                       // one 3 m dash per 12 m
    g.fillStyle = white;
    g.fillRect(m(0.7), 0, m(0.15), S);                                      // continuous edge lines
    g.fillRect(S - m(0.85), 0, m(0.15), S);
  } else if (style === 1) {
    g.fillStyle = white;
    for (const v0 of [0, 6]) {                                              // dashed edges, 3 m on and 3 m off
      g.fillRect(m(0.7), m(v0), m(0.15), m(3));
      g.fillRect(S - m(0.85), m(v0), m(0.15), m(3));
    }
  }
  return c;
}

// Picks a surface condition. Near the middle of town most roads are fresh; towards the edge more are worn or cracked.
function pickCondition(r, d) {
  const w = [0.45 - 0.3 * d, 0.25, 0.18 + 0.05 * d, 0.12 + 0.25 * d];
  let t = r() * (w[0] + w[1] + w[2] + w[3]);
  for (let c = 0; c < 4; c++) {
    t -= w[c];
    if (t < 0) return c;
  }
  return 3;
}

// The asphalt. Quads are merged into one mesh per material (4 conditions x 3 styles), so the whole road network is
// a dozen draw calls. Each stretch between junctions gets its own condition and a slight tint.
export function buildRoadSurface(scene, G) {
  const { STEP, ROAD_HALF, K_MIN, K_MAX, span } = G;
  const r = rng(7331);
  const half = span / 2;
  const mats = [];
  for (let cond = 0; cond < 4; cond++) for (let st = 0; st < 3; st++) {
    mats.push(new THREE.MeshStandardMaterial({
      map: canvasTex(roadTile(cond, st, 300 + cond * 10 + st)), vertexColors: true, roughness: 0.88,
    }));
  }
  const B = mats.map(() => ({ pos: [], nrm: [], uv: [], col: [], idx: [] }));
  // one quad, corners in order round it (seen from above), with its uv and tint
  const quad = (bk, p, uv, t) => {
    const n = bk.pos.length / 3;
    for (const [x, z] of p) { bk.pos.push(x, ROAD_Y, z); bk.nrm.push(0, 1, 0); bk.col.push(t, t, t); }
    for (const [u, v] of uv) bk.uv.push(u, v);
    bk.idx.push(n, n + 3, n + 2, n, n + 2, n + 1);
  };
  const dist = (x, z) => Math.min(1, (Math.abs(x) + Math.abs(z)) / 420);
  const gaps = gapsOf(G, half);
  for (let k = K_MIN; k <= K_MAX; k++) {
    const c = k * STEP, st = styleOf(k);
    for (const [z0, z1] of gaps) {                 // a road that runs along z
      const cond = pickCondition(r, dist(c, (z0 + z1) / 2));
      quad(B[cond * 3 + st],
        [[c - ROAD_HALF, z0], [c + ROAD_HALF, z0], [c + ROAD_HALF, z1], [c - ROAD_HALF, z1]],
        [[0, z0 / TILE], [1, z0 / TILE], [1, z1 / TILE], [0, z1 / TILE]], 0.9 + r() * 0.14);
    }
    for (const [x0, x1] of gaps) {                 // a road that runs along x
      const cond = pickCondition(r, dist((x0 + x1) / 2, c));
      quad(B[cond * 3 + st],
        [[x0, c - ROAD_HALF], [x1, c - ROAD_HALF], [x1, c + ROAD_HALF], [x0, c + ROAD_HALF]],
        [[0, x0 / TILE], [0, x1 / TILE], [1, x1 / TILE], [1, x0 / TILE]], 0.9 + r() * 0.14);
    }
  }
  // junction squares: plain asphalt in the same four conditions
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) {
    const cx = i * STEP, cz = j * STEP, h = ROAD_HALF;
    const cond = pickCondition(r, dist(cx, cz));
    quad(B[cond * 3 + 2],
      [[cx - h, cz - h], [cx + h, cz - h], [cx + h, cz + h], [cx - h, cz + h]],
      [[0, 0], [1, 0], [1, 1], [0, 1]], 0.95 + r() * 0.08);
  }
  B.forEach((bk, n) => {
    if (!bk.idx.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(bk.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(bk.nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(bk.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(bk.col, 3));
    g.setIndex(bk.idx);
    const mesh = new THREE.Mesh(g, mats[n]);
    mesh.receiveShadow = true;
    scene.add(mesh);
  });
}

// A flat rectangle on the road: w across and l along the direction (fx, fz), a unit step, centred on (x, z).
function flat(x, z, fx, fz, w, l, y = PAINT_Y) {
  const mx = new THREE.Matrix4();
  mx.makeBasis(new THREE.Vector3(-fz * w, 0, fx * w), new THREE.Vector3(fx * l, 0, fz * l), UP);
  mx.setPosition(x, y, z);
  return mx;
}

// A plane standing at (x, y, z) and facing the direction (dx, dz).
function faceMx(x, y, z, dx, dz) {
  const mx = new THREE.Matrix4();
  mx.lookAt(new THREE.Vector3(x + dx, y, z + dz), new THREE.Vector3(x, y, z), UP);
  mx.setPosition(x, y, z);
  return mx;
}

// An instanced mesh of one plane (or box) geometry, one matrix per instance.
function inst(scene, list, geo, mat) {
  if (!list.length) return null;
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  list.forEach((mx, n) => mesh.setMatrixAt(n, mx));
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// Paint material: white or yellow, pushed slightly towards the viewer so it never flickers on the asphalt.
function paintMat(color, map = null) {
  return new THREE.MeshBasicMaterial({
    color, map, transparent: !!map, depthWrite: !map,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

// Arrow picture, pointing up the canvas: 0 = straight on, 1 = turn left, 2 = turn right.
function arrowTex(kind) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#f2f2ef';
  g.beginPath();
  if (kind === 0) {
    g.moveTo(64, 0); g.lineTo(122, 96); g.lineTo(88, 96); g.lineTo(88, 256);
    g.lineTo(40, 256); g.lineTo(40, 96); g.lineTo(6, 96);
  } else {
    const X = (x) => (kind === 1 ? x : 128 - x);   // a left turn, mirrored for a right turn
    [[52, 256], [52, 109], [40, 109], [40, 130], [6, 97], [40, 64], [40, 85], [76, 85], [76, 256]]
      .forEach(([x, y], n) => (n ? g.lineTo(X(x), y) : g.moveTo(X(x), y)));
  }
  g.closePath();
  g.fill();
  return c;
}

// Speed breaker paint: diagonal white and yellow bands, to cross the road.
function breakerTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#eceae4';
  g.fillRect(0, 0, 256, 64);
  g.fillStyle = '#e2b92c';
  for (let x = -64; x < 256; x += 48) {
    g.beginPath();
    g.moveTo(x, 0); g.lineTo(x + 24, 0); g.lineTo(x + 88, 64); g.lineTo(x + 64, 64);
    g.closePath(); g.fill();
  }
  return c;
}

// A traffic sign face: 0 = speed limit (white disc, red ring, a number), 1 = stop (red octagon).
function signTex(kind, label) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  if (kind === 0) {
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(64, 64, 60, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#d32f2f'; g.lineWidth = 12;
    g.beginPath(); g.arc(64, 64, 55, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#111111'; g.font = 'bold 54px Arial, sans-serif';
    g.fillText(label, 64, 68);
  } else {
    g.fillStyle = '#d32f2f';
    g.beginPath();
    for (let q = 0; q < 8; q++) {
      const a = Math.PI / 8 + q * Math.PI / 4;
      const px = 64 + 60 * Math.cos(a), py = 64 + 60 * Math.sin(a);
      if (q) g.lineTo(px, py); else g.moveTo(px, py);
    }
    g.closePath(); g.fill();
    g.fillStyle = '#ffffff'; g.font = 'bold 30px Arial, sans-serif';
    g.fillText('STOP', 64, 66);
  }
  return c;
}

// Paint on the asphalt, at every junction and along the roads: stop bars on the approach lane, straight and turn
// arrows on the lane roads, speed breakers across the road, and parking bays along the kerbs on some stretches.
// The approach lane is the one traffic uses coming into the junction from that side (on the left).
export function buildRoadPaint(scene, G) {
  const { STEP, K_MIN, K_MAX, EDGE } = G;
  const r = rng(9911);
  const gaps = gapsOf(G, EDGE + 10);
  const white = [], arrows = [[], [], []], breakers = [];
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) {
    const cx = i * STEP, cz = j * STEP;
    if (Math.abs(cx) > EDGE - 12 || Math.abs(cz) > EDGE - 12) continue;
    for (const sd of [-1, 1]) {
      // the road along z, coming in from the side sd: stop bar 10.3 m out, arrow 22 m out, breaker 15.5 m out
      white.push(flat(cx - LANE * sd, cz + 10.3 * sd, 0, 1, 5.8, 0.45));
      if (styleOf(i) === 0 && r() < 0.7) {
        const t = r() < 0.55 ? 0 : r() < 0.5 ? 1 : 2;
        arrows[t].push(flat(cx - LANE * sd, cz + 22 * sd, 0, -sd, 1.7, 3.2));
      }
      if (r() < 0.2) breakers.push(flat(cx, cz + 15.5 * sd, 0, 1, 12, 1.6));
      // the road along x, coming in from the side sd
      white.push(flat(cx + 10.3 * sd, cz + LANE * sd, 1, 0, 5.8, 0.45));
      if (styleOf(j) === 0 && r() < 0.7) {
        const t = r() < 0.55 ? 0 : r() < 0.5 ? 1 : 2;
        arrows[t].push(flat(cx + 22 * sd, cz + LANE * sd, -sd, 0, 1.7, 3.2));
      }
      if (r() < 0.2) breakers.push(flat(cx + 15.5 * sd, cz, 1, 0, 12, 1.6));
    }
  }
  // parking bays: short bars across the kerb, every 5.5 m, on some stretches (more on narrow roads)
  for (let k = K_MIN; k <= K_MAX; k++) {
    const c = k * STEP, pBay = styleOf(k) === 1 ? 0.55 : 0.25;
    for (const [a, b] of gaps) for (const sd of [-1, 1]) {
      if (r() < pBay) for (let z = a + 3; z < b - 2; z += 5.5) white.push(flat(c + 4.9 * sd, z, 1, 0, 0.15, 2.2));
      if (r() < pBay) for (let x = a + 3; x < b - 2; x += 5.5) white.push(flat(x, c + 4.9 * sd, 0, 1, 0.15, 2.2));
    }
  }
  const plane = new THREE.PlaneGeometry(1, 1);
  inst(scene, white, plane, paintMat(0xf2f2ee));
  arrows.forEach((list, t) => inst(scene, list, plane, paintMat(0xffffff, canvasTex(arrowTex(t)))));
  inst(scene, breakers, plane, paintMat(0xffffff, canvasTex(breakerTex())));
}

// A bus stop on the pavement beside the road: a blue roof, a glass back, a bench, and four posts. The posts block
// walkers and cars like trees do. (x, z) is the point on the road centre line where the stop is; sd picks the side.
function busStop(scene, trees, M, x, z, sd, alongX) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  if (alongX) g.rotation.y = Math.PI / 2;          // the road runs along local z, so local x is across it
  const across = alongX ? -sd : sd;
  const add = (lx, ly, lz, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(lx, ly, lz);
    mesh.castShadow = true;
    g.add(mesh);
  };
  add(across * 7.0, 2.5, 0, 1.5, 0.12, 2.8, M.roof);
  add(across * 7.6, 1.2, 0, 0.05, 2.0, 2.6, M.glass);
  add(across * 7.2, 0.45, 0, 0.5, 0.1, 2.0, M.bench);
  g.updateMatrix();
  const post = new THREE.CylinderGeometry(0.05, 0.05, 2.5, 6);
  for (const lx of [6.35, 7.65]) for (const lz of [-1.3, 1.3]) {
    const p = new THREE.Mesh(post, M.frame);
    p.position.set(across * lx, 1.25, lz);
    g.add(p);
    const w = new THREE.Vector3(across * lx, 0, lz).applyMatrix4(g.matrix);
    trees.push({ x: w.x, z: w.z, r: 0.12 });
  }
  scene.add(g);
}

// Things by the road: a signal head on one lamp post at most junctions, speed and stop signs on other lamp posts,
// and bus stops on the pavement of every other road. They sit on the existing lamp posts, so they add no new
// obstacles, except the bus stops.
export function buildRoadFurniture(scene, G) {
  const { STEP, ROAD_HALF, K_MIN, K_MAX, EDGE, trees } = G;
  const r = rng(4417);
  const gaps = gapsOf(G, EDGE + 10);
  const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const heads = [], lights = [], lightCol = [];
  const signs = [[], []];
  const faceMxs = [];
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) {
    const cx = i * STEP, cz = j * STEP;
    const sigIdx = r() < 0.5 ? Math.floor(r() * 4) : -1;
    let signIdx = Math.floor(r() * 4);
    if (signIdx === sigIdx) signIdx = (signIdx + 1) % 4;
    corners.forEach(([sx, sz], q) => {
      const x = cx + sx * 9.5, z = cz + sz * 9.5;
      if (Math.abs(x) > EDGE - 4 || Math.abs(z) > EDGE - 4) return;
      if (q === sigIdx) {
        const hx = x - sx * 0.3, hz = z - sz * 0.3;
        const mx = new THREE.Matrix4().makeTranslation(hx, 4.0, hz);
        heads.push(mx);
        [[4.3, 0xff3b30], [4.0, 0xffcc00], [3.7, 0x34c759]].forEach(([y, col]) => {
          lights.push(new THREE.Matrix4().makeTranslation(hx - sx * 0.17, y, hz - sz * 0.17));
          lightCol.push(col);
        });
      }
      if (q === signIdx && r() < 0.6) {
        const kind = r() < 0.6 ? 0 : 1, label = Math.floor(r() * 3);
        faceMxs.push([kind, label, faceMx(x - sx * 0.3, 2.6, z - sz * 0.3, -sx, -sz)]);
      }
    });
  }
  const labels = ['40', '30', '50'];
  const speedLists = labels.map(() => []);
  const stopList = [];
  faceMxs.forEach(([kind, label, mx]) => (kind === 0 ? speedLists[label].push(mx) : stopList.push(mx)));
  const frame = new THREE.MeshStandardMaterial({ color: 0x2a2e33, roughness: 0.5, metalness: 0.4 });
  inst(scene, heads, new THREE.BoxGeometry(0.34, 0.95, 0.3), frame);
  const lightMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), lights.length);
  lights.forEach((mx, n) => { lightMesh.setMatrixAt(n, mx); lightMesh.setColorAt(n, new THREE.Color(lightCol[n])); });
  scene.add(lightMesh);
  const signGeo = new THREE.PlaneGeometry(0.6, 0.6);
  const signMat = (kind, label = '') => new THREE.MeshBasicMaterial({ map: canvasTex(signTex(kind, label)), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
  speedLists.forEach((list, n) => inst(scene, list, signGeo, signMat(0, labels[n])));
  inst(scene, stopList, signGeo, signMat(1));
  // bus stops on every other road, on one side, at the middle of some stretches
  const M = {
    frame: new THREE.MeshStandardMaterial({ color: 0x2d3440, roughness: 0.5, metalness: 0.4 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x2f7fc9, roughness: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xa9d3e8, roughness: 0.15, transparent: true, opacity: 0.4 }),
    bench: new THREE.MeshStandardMaterial({ color: 0xb8864b, roughness: 0.8 }),
  };
  for (let k = K_MIN; k <= K_MAX; k++) {
    if (k % 2 !== 0) continue;
    const c = k * STEP;
    for (const [a, b] of gaps) {
      if (b - a < 40 || r() > 0.4) continue;
      const mid = (a + b) / 2, sd = r() < 0.5 ? -1 : 1;
      busStop(scene, trees, M, c, mid, sd, false);
      busStop(scene, trees, M, mid, c, sd, true);
    }
  }
}
