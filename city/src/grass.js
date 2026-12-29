// Grass that grows on the lawns: real blades in the world, not a picture on the ground. Each blade is a thin tapered strip
// rooted in the lawn, with its own yaw, height and lean. A shader sways every blade in the wind: broad gusts roll across
// the lawn in the wind's direction, finer ripples run through them, each blade flutters a little on its own, and the root
// stays put while the tip moves most. Blades grow in 12 m chunks as the player comes near, and are freed when far away.
// They are kept off paths, courts, pools, trunks and buildings by a mask made from the same shapes the city draws.
import * as THREE from 'three';
import { groundY } from './layout.js';

const CELL = 12;          // metres per chunk
const NEAR = 45;          // within this, every blade is drawn
const FAR = 95;           // from NEAR to this, a thinner set of blades, each a little wider, is drawn
const DROP = 130;         // chunks beyond this are freed
const DENSITY = 32;       // blades per square metre of lawn, before the patches
const FAR_EVERY = 4;      // the far set keeps one blade in four ...
const FAR_WIDTH = 1.7;    // ... and each of those is wider, so the far lawn still reads as green
const BLADE_W = 0.012;    // a blade is about 1.2 cm wide at its root
const BUDGET = 3;         // chunks grown per frame
const SC = 2;             // mask pixels per metre

const UP = new THREE.Vector3(0, 1, 0);
// the wind, shared by every blade: a direction in the world (x, z) with its strength in the length
export const WIND = {
  time: { value: 0 },
  wind: { value: new THREE.Vector2(0.9, 0.44).normalize().multiplyScalar(0.45) },
};

// the lawns and the ground that is not lawn. Filled while the city is built; the mask is made once at the end
const AREAS = [];         // lawn polygons: [[x, z], ...]
const BLOCKS = [];        // ground that is not lawn: paths, courts, pools, rubber surfaces
export function addGrassArea(pts) { AREAS.push(pts); }
export function addGrassBlock(pts) { BLOCKS.push(pts); }

let SCENE = null, MASK = null, MINX = 0, MINZ = 0, MW = 0, MH = 0, GEO = null, MAT = null;
const CHUNKS = new Map();

// a blade: five corners, the root wide and dark, the middle narrower and paler, the tip a point and the palest
function bladeGeometry() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    -0.5, 0, 0,  0.5, 0, 0,
    -0.34, 0.5, 0,  0.34, 0.5, 0,
    0, 1, 0,
  ], 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute([
    0.55, 0.55, 0.55,  0.55, 0.55, 0.55,
    0.82, 0.82, 0.82,  0.82, 0.82, 0.82,
    1, 1, 1,
  ], 3));
  // every normal points up, as the lawn's does, so a blade is lit like the ground under it (and not dark on its back)
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  // each blade is drawn twice, once facing each way, so both sides are front faces: no normal is flipped on the back
  g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4,  2, 1, 0, 2, 3, 1, 4, 3, 2]);
  return g;
}

// the sway, put in place of the standard vertex step: it runs on every blade, with the blade's root and height read from
// its instance matrix (the root is its translation, the height the length of its y axis)
const SWAY = /* glsl */`
  vec4 mvPosition = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  {
    vec3 root = ( modelMatrix * vec4( instanceMatrix[3].xyz, 1.0 ) ).xyz;
    float hgt = length( instanceMatrix[1].xyz );
    float t = clamp( transformed.y, 0.0, 1.0 );
    // this blade's own random numbers, from where its root is
    float r1 = fract( sin( dot( root.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    float r2 = fract( sin( dot( root.xz, vec2( 39.346, 11.135 ) ) ) * 24634.6345 );
    // its lean: a little off upright, in a direction of its own
    vec2 lean = vec2( cos( r1 * 6.2831853 ), sin( r1 * 6.2831853 ) ) * hgt * ( 0.08 + 0.2 * r2 );
    // the wind: broad gusts roll across the lawn, finer ripples run through them, and each blade flutters
    float gust = 0.55 + 0.25 * sin( dot( root.xz, vec2( 0.05, 0.035 ) ) - uTime * 1.1 )
                       + 0.2 * sin( dot( root.xz, vec2( 0.21, -0.17 ) ) - uTime * 2.3 );
    vec2 push = uWind * gust * hgt * 0.7 + vec2( sin( uTime * 4.1 + r1 * 17.0 ), cos( uTime * 3.3 + r2 * 13.0 ) ) * 0.04 * hgt;
    vec3 wp = ( modelMatrix * mvPosition ).xyz;
    wp.xz += ( lean + push ) * t * t;
    mvPosition = viewMatrix * vec4( wp, 1.0 );
  }
  gl_Position = projectionMatrix * mvPosition;
`;

function materials() {
  if (MAT) return;
  GEO = bladeGeometry();
  MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, side: THREE.FrontSide });
  MAT.userData.keepChannels = true;      // applyPbr (surfaces.js) leaves the blades alone
  MAT.emissive.setRGB(0.01, 0.018, 0.004);   // a little light of their own, so the shaded blades keep their green
  MAT.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = WIND.time;
    sh.uniforms.uWind = WIND.wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform vec2 uWind;')
      .replace('#include <project_vertex>', SWAY);
  };
  MAT.customProgramCacheKey = () => 'grass-sway-1';
}

// is (x, z) on lawn, by the mask
function onLawn(x, z) {
  const px = Math.floor((x - MINX) * SC), py = Math.floor((z - MINZ) * SC);
  if (px < 0 || py < 0 || px >= MW || py >= MH) return false;
  return MASK[py * MW + px] > 127;
}

// how much of the lawn is grown at (x, z): patches of thick and thin grass, from a quarter up to all of it
function patchiness(x, z) {
  return 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(x * 0.19 + 1.7 * Math.sin(z * 0.13)) * Math.cos(z * 0.23 - x * 0.09));
}

// a small seeded random generator, so a chunk grows the same blades every time it is made
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
const _m = new THREE.Matrix4(), _c = new THREE.Color();

// grows the blades of one chunk: each blade is [x, y, z, height, yaw, colour], and the far set is every FAR_EVERY-th one
function makeChunk(cx, cz) {
  const x0 = cx * CELL, z0 = cz * CELL;
  // the ground under the chunk, sampled on a 1 m grid, so every root can follow the slope without a call of its own
  const G = CELL + 1, hg = new Float32Array(G * G);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) hg[j * G + i] = groundY(x0 + i, z0 + j);
  const rnd = rng(Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663) ^ 1234567);
  const near = [], far = [];
  const tries = Math.round(DENSITY * CELL * CELL);
  for (let k = 0; k < tries; k++) {
    const x = x0 + rnd() * CELL, z = z0 + rnd() * CELL;
    if (!onLawn(x, z) || rnd() > patchiness(x, z)) continue;
    const fx = x - x0, fz = z - z0;
    const i = Math.min(CELL - 1, Math.floor(fx)), j = Math.min(CELL - 1, Math.floor(fz));
    const tx = fx - i, tz = fz - j, a = j * G + i;
    const ya = hg[a] + (hg[a + 1] - hg[a]) * tx, yb = hg[a + G] + (hg[a + G + 1] - hg[a + G]) * tx;
    const y = ya + (yb - ya) * tz + 0.03;                 // a little below the lawn's surface, so the root is hidden
    const blade = [x, y, z, 0.14 + 0.2 * rnd() * rnd(), rnd() * Math.PI * 2, rnd()];
    near.push(blade);
    if (near.length % FAR_EVERY === 0) far.push(blade);
  }
  const build = (list, width) => {
    if (!list.length) return null;
    const mesh = new THREE.InstancedMesh(GEO, MAT, list.length);
    list.forEach(([x, y, z, h, yaw, c], n) => {
      _q.setFromAxisAngle(UP, yaw);
      _p.set(x, y, z);
      _s.set(BLADE_W * width, h, BLADE_W * width);
      mesh.setMatrixAt(n, _m.compose(_p, _q, _s));
      _c.setRGB(0.09 + 0.12 * c, 0.22 + 0.2 * c, 0.035 + 0.035 * c);   // from deep green to sunlit yellow-green
      mesh.setColorAt(n, _c);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.receiveShadow = true;              // the blades take the shadows of the buildings and trees
    SCENE.add(mesh);
    return mesh;
  };
  return { x: x0, z: z0, near: build(near, 1), far: build(far, FAR_WIDTH) };
}

function freeChunk(c) {
  for (const m of [c.near, c.far]) {
    if (!m) continue;
    SCENE.remove(m);
    if (m.dispose) m.dispose();
  }
}

// makes the lawn mask from the lawns, then takes away the paths and the rest, the trunks and the buildings. Call once,
// after the city is built. C holds the world's solids (rectangles) and trees (circles with a radius r)
export function buildGrass(scene, { solids = [], trees = [] } = {}) {
  SCENE = scene;
  materials();
  if (!AREAS.length) return;
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const pts of AREAS) for (const [x, z] of pts) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    z0 = Math.min(z0, z); z1 = Math.max(z1, z);
  }
  MINX = x0 - 1; MINZ = z0 - 1;
  MW = Math.ceil((x1 - x0 + 2) * SC); MH = Math.ceil((z1 - z0 + 2) * SC);
  const cv = document.createElement('canvas');
  cv.width = MW; cv.height = MH;
  const g = cv.getContext('2d', { willReadFrequently: true });
  const P = (x, z) => [(x - MINX) * SC, (z - MINZ) * SC];
  const poly = (pts) => {
    g.beginPath();
    pts.forEach(([x, z], i) => { const [px, py] = P(x, z); if (i) g.lineTo(px, py); else g.moveTo(px, py); });
    g.closePath(); g.fill();
  };
  g.fillStyle = '#000'; g.fillRect(0, 0, MW, MH);
  g.fillStyle = '#fff'; for (const a of AREAS) poly(a);
  g.fillStyle = '#000'; for (const b of BLOCKS) poly(b);
  for (const t of trees) {
    const [px, py] = P(t.x, t.z);
    g.beginPath(); g.arc(px, py, (t.r + 0.3) * SC, 0, Math.PI * 2); g.fill();
  }
  for (const s of solids) {
    const [ax, ay] = P(Math.min(s.x0, s.x1), Math.min(s.z0, s.z1)), [bx, by] = P(Math.max(s.x0, s.x1), Math.max(s.z0, s.z1));
    g.fillRect(ax, ay, bx - ax, by - ay);
  }
  // keep only the red channel (255 on lawn, 0 elsewhere): a byte a pixel, not four
  const rgba = g.getImageData(0, 0, MW, MH).data;
  MASK = new Uint8Array(MW * MH);
  for (let k = 0; k < MW * MH; k++) MASK[k] = rgba[k * 4];
  window.grassStats = () => {
    let near = 0, far = 0, shown = 0;
    for (const c of CHUNKS.values()) {
      if (c.near) { near += c.near.count; if (c.near.visible) shown++; }
      if (c.far) far += c.far.count;
    }
    const centres = AREAS.map((pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]);
    return { areas: AREAS.length, blocks: BLOCKS.length, chunks: CHUNKS.size, shown, nearBlades: near, farBlades: far, centres };
  };
}

// called once a frame: sets the wind's clock, grows the nearest missing chunks (a few a frame), shows the near or far
// set by distance, and frees the chunks that are far off
export function updateGrass(cam, time) {
  WIND.time.value = time;
  if (!MASK) return;
  const cx0 = Math.floor(cam.x / CELL), cz0 = Math.floor(cam.z / CELL);
  const reach = Math.ceil((FAR + CELL) / CELL);
  let budget = BUDGET;
  for (let r = 0; r <= reach && budget > 0; r++) {
    for (let j = -r; j <= r && budget > 0; j++) {
      for (let i = -r; i <= r && budget > 0; i++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue;
        const cx = cx0 + i, cz = cz0 + j, key = cx + ',' + cz;
        if (CHUNKS.has(key)) continue;
        if (Math.hypot(cx * CELL + CELL / 2 - cam.x, cz * CELL + CELL / 2 - cam.z) > FAR + CELL) continue;
        CHUNKS.set(key, makeChunk(cx, cz));
        budget--;
      }
    }
  }
  for (const [key, c] of CHUNKS) {
    const d = Math.hypot(c.x + CELL / 2 - cam.x, c.z + CELL / 2 - cam.z);
    if (d > DROP) { freeChunk(c); CHUNKS.delete(key); continue; }
    if (c.near) c.near.visible = d < NEAR;
    if (c.far) c.far.visible = d >= NEAR && d < FAR;
  }
}
