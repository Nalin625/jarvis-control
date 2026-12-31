// Real materials, made as pictures once and shared: cement and concrete (pores, pale aggregate stones and soft stains),
// paving slabs (concrete with a joint round each slab's edge) and brushed steel (fine grooves that run one way, with rust
// in patches). Each set is three pictures: albedo (colour variation, which multiplies the material's own colour), normal
// (the relief, so the light catches the pores, grooves and joints) and orm (green holds the roughness and blue the
// metalness, as the other PBR kinds in surfaces.js do). Nothing is painted on: the variation comes from the surface.
import * as THREE from 'three';

const N = 256;      // each picture is N by N pixels
const SETS = {};    // each set is made the first time it is asked for, then shared

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// a tileable value-noise field of cx by cy cells, added into H with weight w (so the picture joins up with itself)
function noiseInto(H, cx, cy, w, rnd) {
  const L = new Float32Array(cx * cy);
  for (let i = 0; i < L.length; i++) L[i] = rnd();
  for (let y = 0; y < N; y++) {
    const fy = (y / N) * cy, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
    const ra = (y0 % cy) * cx, rb = ((y0 + 1) % cy) * cx;
    for (let x = 0; x < N; x++) {
      const fx = (x / N) * cx, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
      const xa = x0 % cx, xb = (x0 + 1) % cx;
      const a = L[ra + xa], b = L[ra + xb], c = L[rb + xa], d = L[rb + xb];
      H[y * N + x] += w * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
    }
  }
}

// several octaves of noise, each twice as fine and half as strong
function fbm(H, cx, cy, octaves, rnd) {
  for (let o = 0; o < octaves; o++) noiseInto(H, cx << o, cy << o, 0.5 ** o, rnd);
}

// a round mark: pressed in (w < 0, a pore or a dimple) or standing out (w > 0, a stone), wrapped at the edges
function spot(H, rnd, r, w) {
  const x0 = Math.floor(rnd() * N), y0 = Math.floor(rnd() * N), R = Math.ceil(r);
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    const d2 = (dx * dx + dy * dy) / (r * r);
    if (d2 >= 1) continue;
    const x = (x0 + dx + N) % N, y = (y0 + dy + N) % N;
    H[y * N + x] += w > 0 ? w * Math.sqrt(1 - d2) : w * (1 - d2);
  }
}

// scale a field to 0..1
function unit(H) {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < H.length; i++) { if (H[i] < lo) lo = H[i]; if (H[i] > hi) hi = H[i]; }
  const k = 1 / (hi - lo || 1);
  for (let i = 0; i < H.length; i++) H[i] = (H[i] - lo) * k;
  return H;
}

// a picture from a function that fills the three channels of pixel i into o (0 to 255 each)
function picture(fill) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d'), img = g.createImageData(N, N), o = [0, 0, 0];
  for (let i = 0; i < N * N; i++) {
    fill(i, o);
    img.data[i * 4] = o[0]; img.data[i * 4 + 1] = o[1]; img.data[i * 4 + 2] = o[2]; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

// the normal map of a height field: the slope at each pixel is the way that pixel faces
function normalOf(H, strength) {
  const at = (x, y) => H[((y + N) % N) * N + ((x + N) % N)];
  return picture((i, o) => {
    const x = i % N, y = (i / N) | 0;
    const nx = -(at(x + 1, y) - at(x - 1, y)) * strength;
    const ny = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(nx, ny, 1);
    o[0] = ((nx / l) * 0.5 + 0.5) * 255;
    o[1] = ((ny / l) * 0.5 + 0.5) * 255;
    o[2] = ((1 / l) * 0.5 + 0.5) * 255;
  });
}

function texture(canvas, rep, srgb) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, rep);
  t.anisotropy = 16;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// cement and concrete: a fine uneven face with pores, pale aggregate stones and soft stains. With joints, each picture
// is one paving slab, with a groove cut round its edge.
function concreteSet(rep, joints) {
  const key = `concrete-${rep}-${joints}`;
  if (SETS[key]) return SETS[key];
  const rnd = rng(joints ? 5151 : 4242);
  const H = new Float32Array(N * N), stain = new Float32Array(N * N);
  fbm(H, 4, 4, 4, rnd);
  for (let i = 0; i < 1600; i++) spot(H, rnd, 0.7 + rnd() * 1.1, -0.22);   // pores
  for (let i = 0; i < 160; i++) spot(H, rnd, 1.8 + rnd() * 2.4, 0.32);      // pale aggregate stones
  fbm(stain, 2, 2, 3, rnd);
  unit(H); unit(stain);
  const edge = (i) => Math.min(i % N, (i / N) | 0, N - 1 - (i % N), N - 1 - ((i / N) | 0));
  if (joints) for (let i = 0; i < N * N; i++) { const e = edge(i); if (e < 3) H[i] = 0.05 + e * 0.05; }
  const albedo = picture((i, o) => {
    let v = 0.9 + 0.08 * stain[i] + 0.06 * H[i];
    if (joints && edge(i) < 3) v *= 0.5;
    v = Math.min(1, v) * 255;
    o[0] = o[1] = o[2] = v;
  });
  const orm = picture((i, o) => {
    o[0] = 255;
    o[1] = Math.min(1, 0.8 + 0.12 * (1 - stain[i]) + 0.05 * (1 - H[i])) * 255;   // roughness: chalky and matt
    o[2] = 0;
  });
  SETS[key] = {
    albedo: texture(albedo, rep, true),
    normal: texture(normalOf(H, joints ? 3.0 : 2.0), rep, false),
    orm: texture(orm, rep, false),
  };
  return SETS[key];
}

// brushed steel: grooves that run one way across the picture, with rust in patches
function steelSet(rep) {
  const key = `steel-${rep}`;
  if (SETS[key]) return SETS[key];
  const rnd = rng(777);
  const H = new Float32Array(N * N), rust = new Float32Array(N * N);
  noiseInto(H, 2, N, 1.0, rnd);        // one random value per row: the grooves run along x
  noiseInto(H, 6, 96, 0.25, rnd);      // a little variation along them
  unit(H);
  fbm(rust, 3, 3, 3, rnd); unit(rust);
  const m = (i) => Math.min(1, Math.max(0, (rust[i] - 0.6) * 4));   // 0 bare steel, 1 rusted
  const albedo = picture((i, o) => {
    const v = 0.92 + 0.08 * H[i], k = m(i);
    o[0] = v * (1 - k + k * 0.72) * 255;
    o[1] = v * (1 - k + k * 0.42) * 255;
    o[2] = v * (1 - k + k * 0.24) * 255;
  });
  const orm = picture((i, o) => {
    const k = m(i);
    o[0] = 255;
    o[1] = (0.28 + 0.2 * H[i] + k * (0.85 - 0.28 - 0.2 * H[i])) * 255;   // rust is rough, bare steel is satin
    o[2] = (1 - 0.9 * k) * 255;                                           // rust is not metal
  });
  SETS[key] = {
    albedo: texture(albedo, rep, true),
    normal: texture(normalOf(H, 0.8), rep, false),
    orm: texture(orm, rep, false),
  };
  return SETS[key];
}

// a paving-slab material: concrete with joints, one slab per texture, tinted by the vertex colour of each slab
export function pavingMaterial() {
  const s = concreteSet(1, true);
  return new THREE.MeshStandardMaterial({
    map: s.albedo, normalMap: s.normal, roughnessMap: s.orm, metalnessMap: s.orm,
    vertexColors: true, roughness: 1, metalness: 0, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,   // sits just above the ground, without flicker
  });
}

// brick: a 2.4 m tile of 11 bricks a course and 32 courses, in running bond (odd courses shifted half a brick). The tile
// joins up with itself, each brick has its own tint, and the mortar is pale and sits a little back from the faces.
function brickSet() {
  if (SETS.brick) return SETS.brick;
  const rnd = rng(1313), P = N / 11, CH = N / 32;            // brick pitch 23.3 px, course 8 px
  const hash = (a, b) => {
    let h = (Math.imul(a, 374761393) ^ Math.imul(b, 668265263)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const inside = new Float32Array(N * N), who = new Float32Array(N * N), stain = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const row = Math.floor(y / CH), fy = y - row * CH;
    const xx = x + (row % 2 ? P / 2 : 0), col = Math.floor(xx / P), fu = xx - col * P;
    const d = Math.min(fu - 1.2, P - 1.2 - fu, fy - 1, CH - 1 - fy);
    const i = y * N + x;
    inside[i] = d < 0 ? 0 : Math.min(1, 0.25 + d / 1.5);     // 0 in the mortar, 1 well inside a brick, with a soft edge
    who[i] = hash(row, ((col % 11) + 11) % 11);
  }
  noiseInto(stain, 3, 3, 1, rnd); unit(stain);
  const albedo = picture((i, o) => {
    const k = inside[i], v = who[i], g = 1 + 0.06 * (hash(i % N, (i / N) | 0) - 0.5), s = 0.92 + 0.12 * stain[i];
    const mortar = [186, 179, 166], brick = [150 + 40 * v, 68 + 22 * v, 50 + 16 * v];
    for (let c = 0; c < 3; c++) o[c] = Math.min(255, (mortar[c] + (brick[c] - mortar[c]) * k) * g * s);
  });
  const H = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) H[i] = inside[i] * (0.85 + 0.15 * who[i]) + 0.04 * (stain[i] - 0.5);
  const orm = picture((i, o) => {
    o[0] = 255;
    o[1] = (0.93 - 0.12 * inside[i] + 0.04 * (stain[i] - 0.5)) * 255;   // brick is a little smoother than the mortar
    o[2] = 0;
  });
  SETS.brick = {
    albedo: texture(albedo, 1, true),
    normal: texture(normalOf(H, 2.5), 1, false),
    orm: texture(orm, 1, false),
  };
  return SETS.brick;
}
export function brickMaps() { return brickSet(); }

// the maps of a PBR kind: 'stone' (concrete and cement walls, kerbs), 'tile' (paving, tagged by userData.surface),
// 'metal' (steel and iron). rep is the repeat per UV unit, as the kinds in surfaces.js use.
export function realMaps(kind, rep) {
  if (kind === 'metal') return steelSet(rep);
  return concreteSet(rep, kind === 'tile');
}
