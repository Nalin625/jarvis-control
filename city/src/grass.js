// Grass that grows on the ground: real blades in the world, not a picture on the ground. Each blade is a thin tapered strip
// rooted in the ground, with its own yaw, height and lean. A shader sways every blade in the wind: broad gusts roll across
// the ground in the wind's direction, finer ripples run through them, each blade flutters a little on its own, and the root
// stays put while the tip moves most. A blade the player walks through bends away from them.
//
// Where blades grow is a density map over the whole terrain: full on the lawns, and on the outside ground in proportion to
// how much of it the terrain draws as grass or bare soil (the same weights the ground is painted with, from terrainmat.js).
// Paths, kerbs, roads, courts, pools, trunks and buildings are taken out of it.
//
// Blades grow in 12 m chunks as the player comes near, and are freed when far away. The number drawn follows the frame
// time (a governor), so a slow phone draws fewer blades rather than dropping frames. The nearest blades also cast shadows,
// from a thinner set of single-triangle casters that only the shadow pass draws (layer 1, see lighting.js).
import * as THREE from 'three';
import { groundY } from './layout.js';
import { groundWeights } from './terrainmat.js';
import { WIND } from './wind.js';
export { WIND } from './wind.js';

const CELL = 12;          // metres per chunk
const NEAR = 45;          // within this, every blade is drawn
const FAR = 95;           // from NEAR to this, a thinner set of blades, each a little wider, is drawn
const DROP = 130;         // chunks beyond this are freed
const DENSITY = 32;       // blades per square metre of ground, before the patches and the cover
const FAR_EVERY = 4;      // the far set keeps one blade in four ...
const FAR_WIDTH = 1.7;    // ... and each of those is wider, so the far ground still reads as green
const BLADE_W = 0.012;    // a blade is about 1.2 cm wide at its root
const BUDGET = 3;         // chunks grown per frame
const SC = 2;             // mask pixels per metre
const SHADOW_EVERY = 3;   // one blade in three casts a shadow ...
const SHADOW_REACH = 40;  // ... within this of the camera (the shadow map covers 45 m each way)
const BARE = 0.35;        // bare soil grows this share of the grass a grass ground does
const Q_MIN = 0.3;        // the governor never draws fewer than this share of the blades

const UP = new THREE.Vector3(0, 1, 0);

// the player: x, z, and how much they are walking (0 standing, 1 running). The blades near them bend away.
const PLAYER = { value: new THREE.Vector3(0, 0, 0) };

// the lawns (polygons kept for the hedges, flora.js) and what is not grass (taken out of the density map)
const AREAS = [];         // lawn polygons: [[x, z], ...]
const BLOCKS = [];        // ground that is not grass: paths, courts, pools, rubber surfaces, roads
export function addGrassArea(pts) { AREAS.push(pts); }
export function addGrassBlock(pts) { BLOCKS.push(pts); }
export function lawnAreas() { return AREAS; }

let SCENE = null, MASK = null, MINX = 0, MINZ = 0, MW = 0, MH = 0, GEO = null, MAT = null, TRI = null, CASTER = null;
const CHUNKS = new Map();
let QUALITY = 1, FRAME_MS = 16, LAST_P = null;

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
  // every normal points up, as the ground's does, so a blade is lit like the ground under it (and not dark on its back)
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  // each blade is drawn twice, once facing each way, so both sides are front faces: no normal is flipped on the back
  g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4,  2, 1, 0, 2, 3, 1, 4, 3, 2]);
  return g;
}

// the caster for the shadows: one triangle the width of a blade's root, the height of the blade
function casterGeometry() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0,  0.5, 0, 0,  0, 1, 0], 3));
  g.setIndex([0, 1, 2]);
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
    // the wind: broad gusts roll across the ground, finer ripples run through them, and each blade flutters
    float gust = 0.55 + 0.25 * sin( dot( root.xz, vec2( 0.05, 0.035 ) ) - uTime * 1.1 )
                       + 0.2 * sin( dot( root.xz, vec2( 0.21, -0.17 ) ) - uTime * 2.3 );
    vec2 push = uWind * gust * hgt * 0.7 + vec2( sin( uTime * 4.1 + r1 * 17.0 ), cos( uTime * 3.3 + r2 * 13.0 ) ) * 0.04 * hgt;
    // the player walking through: the blades near them bend away, most at their feet, none beyond 0.8 m
    vec2 away = root.xz - uPlayer.xy;
    float dp = length( away );
    float kp = clamp( 1.0 - dp / 0.8, 0.0, 1.0 ) * uPlayer.z;
    vec2 bend = ( dp > 0.0001 ? away / dp : vec2( 0.0 ) ) * kp * kp * hgt * 0.8;
    vec3 wp = ( modelMatrix * mvPosition ).xyz;
    wp.xz += ( lean + push + bend ) * t * t;
    mvPosition = viewMatrix * vec4( wp, 1.0 );
  }
  gl_Position = projectionMatrix * mvPosition;
`;

function materials() {
  if (MAT) return;
  GEO = bladeGeometry();
  TRI = casterGeometry();
  MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, side: THREE.FrontSide });
  MAT.userData.keepChannels = true;      // applyPbr (surfaces.js) leaves the blades alone
  MAT.emissive.setRGB(0.01, 0.018, 0.004);   // a little light of their own, so the shaded blades keep their green
  MAT.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = WIND.time;
    sh.uniforms.uWind = WIND.wind;
    sh.uniforms.uPlayer = PLAYER;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform vec2 uWind;\nuniform vec3 uPlayer;')
      .replace('#include <project_vertex>', SWAY);
  };
  MAT.customProgramCacheKey = () => 'grass-sway-2';
  CASTER = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false });   // shadows only: never drawn in the view
}

// how much grass grows at (x, z), from 0 (none) to 1 (lawn): the density map
export function coverAt(x, z) {
  if (!MASK) return 0;
  const px = Math.floor((x - MINX) * SC), py = Math.floor((z - MINZ) * SC);
  if (px < 0 || py < 0 || px >= MW || py >= MH) return 0;
  return MASK[py * MW + px] / 255;
}

// how much of the ground is grown at (x, z): patches of thick and thin grass, from a quarter up to all of it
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
    const cover = coverAt(x, z);
    if (cover < 0.02 || rnd() > patchiness(x, z) * cover) continue;
    const fx = x - x0, fz = z - z0;
    const i = Math.min(CELL - 1, Math.floor(fx)), j = Math.min(CELL - 1, Math.floor(fz));
    const tx = fx - i, tz = fz - j, a = j * G + i;
    const ya = hg[a] + (hg[a + 1] - hg[a]) * tx, yb = hg[a + G] + (hg[a + G + 1] - hg[a + G]) * tx;
    const y = ya + (yb - ya) * tz + 0.03;                 // a little below the surface, so the root is hidden
    const blade = [x, y, z, 0.14 + 0.2 * rnd() * rnd(), rnd() * Math.PI * 2, rnd()];
    near.push(blade);
    if (near.length % FAR_EVERY === 0) far.push(blade);
  }
  const build = (list, width, material, shadow) => {
    if (!list.length) return null;
    const mesh = new THREE.InstancedMesh(shadow ? TRI : GEO, material, list.length);
    list.forEach(([x, y, z, h, yaw, c], n) => {
      _q.setFromAxisAngle(UP, yaw);
      _p.set(x, y, z);
      _s.set(BLADE_W * width, h, BLADE_W * width);
      mesh.setMatrixAt(n, _m.compose(_p, _q, _s));
      if (!shadow) {
        _c.setRGB(0.09 + 0.12 * c, 0.22 + 0.2 * c, 0.035 + 0.035 * c);   // from deep green to sunlit yellow-green
        mesh.setColorAt(n, _c);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (!shadow) {
      mesh.instanceColor.needsUpdate = true;
      mesh.receiveShadow = true;            // the blades take the shadows of the buildings and trees
    }
    SCENE.add(mesh);
    return mesh;
  };
  const c = { x: x0, z: z0, near: build(near, 1, MAT, false), far: build(far, FAR_WIDTH, MAT, false), caster: null, nN: near.length, nF: far.length };
  // the casters: a thinner set of the near blades, as single triangles. They are on layer 1, so only the shadow pass draws them.
  const shadows = near.filter((_, n) => n % SHADOW_EVERY === 0);
  if (shadows.length) {
    c.caster = build(shadows, 1, CASTER, true);
    c.caster.layers.set(1);
    c.caster.castShadow = true;
    c.nS = shadows.length;
  }
  return c;
}

function freeChunk(c) {
  for (const m of [c.near, c.far, c.caster]) {
    if (!m) continue;
    SCENE.remove(m);
    if (m.dispose) m.dispose();
  }
}

// the density map: the terrain's grass and bare soil (from the ground's weights, with soil at a share of grass), then the
// lawns at full density, then everything that is not grass taken out: roads, paths, courts, pools, trunks and buildings
function buildMask(polys, solids, trees) {
  const W = groundWeights();
  const size = W ? W.size : 1200;
  MINX = -size / 2; MINZ = -size / 2;
  MW = Math.round(size * SC); MH = MW;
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
  if (W) {
    // the ground's weights as red: grass in full, bare soil at BARE of it; drawn at the terrain's size, smoothed
    const small = document.createElement('canvas');
    small.width = small.height = W.n;
    const sg = small.getContext('2d');
    const img = sg.createImageData(W.n, W.n), d = W.data;
    for (let k = 0; k < W.n * W.n; k++) {
      img.data[k * 4] = Math.min(255, d[k * 4] + BARE * d[k * 4 + 1]);
      img.data[k * 4 + 1] = 0; img.data[k * 4 + 2] = 0; img.data[k * 4 + 3] = 255;
    }
    sg.putImageData(img, 0, 0);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(small, 0, 0, MW, MH);
  }
  g.fillStyle = '#fff'; for (const a of AREAS) poly(a);
  g.fillStyle = '#000'; for (const b of BLOCKS) poly(b);
  for (const r of polys) poly(r);
  for (const t of trees) {
    const [px, py] = P(t.x, t.z);
    g.beginPath(); g.arc(px, py, (t.r + 0.3) * SC, 0, Math.PI * 2); g.fill();
  }
  for (const s of solids) {
    if (s.a !== undefined) {
      const cs = Math.cos(s.a), sn = Math.sin(s.a);
      poly([[-s.hu, -s.hv], [s.hu, -s.hv], [s.hu, s.hv], [-s.hu, s.hv]].map(([u, v]) => [s.cx + u * cs - v * sn, s.cz + u * sn + v * cs]));
      continue;
    }
    const [ax, ay] = P(Math.min(s.x0, s.x1), Math.min(s.z0, s.z1)), [bx, by] = P(Math.max(s.x0, s.x1), Math.max(s.z0, s.z1));
    g.fillRect(ax, ay, bx - ax, by - ay);
  }
  // keep only the red channel (the density): a byte a pixel, not four
  const rgba = g.getImageData(0, 0, MW, MH).data;
  MASK = new Uint8Array(MW * MH);
  for (let k = 0; k < MW * MH; k++) MASK[k] = rgba[k * 4];
}

// makes the density map, once, after the city is built. solids and trees are the world's (rectangles, and circles with a
// radius r); roads is a list of polygons [[x, z], ...] the grass must keep off (roadnet.js roadFootprints)
export function buildGrass(scene, { solids = [], trees = [], roads = [] } = {}) {
  SCENE = scene;
  materials();
  buildMask(roads, solids, trees);
  window.grassCover = coverAt;   // the density at a point, for the test harness to find grass
  window.grassStats = () => {
    let near = 0, far = 0, shown = 0, casters = 0;
    for (const c of CHUNKS.values()) {
      if (c.near) { near += c.near.count; if (c.near.visible) shown++; }
      if (c.far) far += c.far.count;
      if (c.caster) casters += c.caster.count;
    }
    return { areas: AREAS.length, blocks: BLOCKS.length, chunks: CHUNKS.size, shown, nearBlades: near, farBlades: far, casters, quality: QUALITY, frameMs: FRAME_MS };
  };
}

// the governor: the frame time, smoothed. A slow frame lowers the share of blades drawn (down to Q_MIN); a fast one raises
// it again. It does nothing while the game is paused (a long gap), and can be switched off by setting window.GRASS_AUTO = false.
function govern(dt) {
  if (window.GRASS_AUTO === false || !(dt > 0) || dt > 0.25) return;
  FRAME_MS += (dt * 1000 - FRAME_MS) * 0.05;
  if (FRAME_MS > 28 && QUALITY > Q_MIN) QUALITY = Math.max(Q_MIN, QUALITY - 0.02);
  else if (FRAME_MS < 20 && QUALITY < 1) QUALITY = Math.min(1, QUALITY + 0.01);
}

// called once a frame: sets the wind's clock and the player's bending, grows the nearest missing chunks (a few a frame),
// shows the near or far set by distance, applies the governor's share, and frees the chunks that are far off
export function updateGrass(cam, time, player = null) {
  WIND.time.value = time;
  const pl = player || { x: cam.x, z: cam.z, dt: 0 };
  let speed = 0;
  if (LAST_P && pl.dt > 0) speed = Math.hypot(pl.x - LAST_P.x, pl.z - LAST_P.z) / pl.dt;
  LAST_P = { x: pl.x, z: pl.z };
  PLAYER.value.set(pl.x, pl.z, Math.min(1, speed / 3));
  govern(pl.dt);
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
    if (c.near) { c.near.visible = d < NEAR; c.near.count = Math.floor(c.nN * QUALITY); }
    if (c.far) { c.far.visible = d >= NEAR && d < FAR; c.far.count = Math.floor(c.nF * QUALITY); }
    if (c.caster) { c.caster.visible = d < SHADOW_REACH; c.caster.count = Math.floor(c.nS * QUALITY); }
  }
}
