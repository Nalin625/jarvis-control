// The ground: one material for the whole terrain plane. It blends four layers (grass, soil, gravel and concrete) by a weight
// map that follows the city outline and the slopes. Each layer is painted once, procedurally, at 512 px: colour, roughness
// and bumps (no image files). Each layer is sampled stochastically: four neighbouring tiles, each shown from a random
// offset, blended across the tile grid, so no pattern repeats in view. Broad and fine colour variation is added in the shader.
import * as THREE from 'three';
import { groundY } from './layout.js';

const SIZE = 1200;            // the terrain plane is SIZE metres square, centred on the origin (world.js buildTerrain)
const ATLAS = 1024;           // the four layers are packed 2 by 2 in each atlas
const CELL = 512;             // one layer: 448 px of tile plus a 32 px border that wraps, so the mipmaps never read a neighbour
const GUT = 32;
const INNER = CELL - 2 * GUT; // 448 px of tile: 56 px to the metre on every layer
const SPLAT = 256;            // the weight map: SPLAT by SPLAT texels over the plane (about 4.7 m each)

// tile: the metres one tile covers; amp: the height of the bumps in metres (for the normals)
const LAYERS = [
  { tile: 8, amp: 0.012, paint: grass },     // 0: grass, on the open ground (small bumps: the blades stay subtle)
  { tile: 8, amp: 0.05, paint: soil },       // 1: soil, on slopes and bare patches
  { tile: 8, amp: 0.04, paint: gravel },     // 2: gravel, along the outline and in dry patches
  { tile: 8, amp: 0.01, paint: concrete },   // 3: concrete slabs, 4 m each, inside the outline (8 m tile, as the rest)
];

// ---- noise, all periodic so a tile joins up with itself ----
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function smooth(a, b, x) { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
const mixv = (a, b, t) => a + (b - a) * t;
function hash(ix, iy, seed) {
  let h = (Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
// value noise on a lattice that wraps every px by py cells
function vnoise(x, y, px, py, seed) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px, y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash(x0, y0, seed), b = hash(x1, y0, seed), c = hash(x0, y1, seed), d = hash(x1, y1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
// layered value noise over one tile (u, v in 0..1), base frequency P cells per tile
function fbm(u, v, P, oct, seed) {
  let s = 0, amp = 0.5, norm = 0;
  for (let o = 0; o < oct; o++) {
    const f = 2 ** o;
    s += amp * vnoise(u * P * f, v * P * f, P * f, P * f, seed + o);
    norm += amp;
    amp *= 0.5;
  }
  return s / norm;
}
// cellular noise: distance to the nearest feature point (WD) and that point's random id (WID), wrapping every P cells
let WD = 0, WID = 0;
function worley(x, y, P, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  let best = 9, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = xi + i, cy = yi + j;
    const wx = ((cx % P) + P) % P, wy = ((cy % P) + P) % P;
    const px = cx + hash(wx, wy, seed), py = cy + hash(wx, wy, seed + 1);
    const d = Math.hypot(px - x, py - y);
    if (d < best) { best = d; id = hash(wx, wy, seed + 2); }
  }
  WD = best;
  WID = id;
}

// ---- the four layers: each fills o with a height (h, in units of amp), a colour (r, g, b in 0..255) and a roughness (q) ----
// blades: one blade per cell of a P-cell tile, each at its own random angle, so no direction runs across the ground.
// wid is the blade's width and len0 + len1 * rand its half-length, all in cells. Returns 1 on a blade, fading to 0
// between blades. At 96 cells a blade is about 1 cm wide and 6 to 12 cm long; at 28 cells it is a tuft, 15 to 25 cm long.
function blades(u, v, P, wid, len0, len1) {
  const x = u * P, y = v * P;
  const xi = Math.floor(x), yi = Math.floor(y);
  let best = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = xi + i, cy = yi + j;
    const wx = ((cx % P) + P) % P, wy = ((cy % P) + P) % P;
    const bx = cx + hash(wx, wy, 61), by = cy + hash(wx, wy, 62);   // the blade's root
    const a = hash(wx, wy, 63) * Math.PI;                             // its direction
    const half = len0 + len1 * hash(wx, wy, 64);                        // half its length, in cells
    const dx = x - bx, dy = y - by;
    const along = dx * Math.cos(a) + dy * Math.sin(a);
    const across = -dx * Math.sin(a) + dy * Math.cos(a);
    const s = Math.exp(-(across * across) / (wid * wid)) * (1 - smooth(half * 0.6, half, Math.abs(along)));
    if (s > best) best = s;
  }
  return best;
}
// flowers: small blooms grouped in clusters, on a 64-cell tile (12.5 cm cells). Each bloom is a disc about 6 cm across.
// Sets FLW (its cover, 0 to 1) and FLR, FLG, FLB (its colour) from the bloom nearest to (u, v). cl is the cluster mask here.
let FLW = 0, FLR = 0, FLG = 0, FLB = 0;
const BLOOM = [
  [236, 234, 224],   // white, the most common
  [240, 206, 70],    // yellow
  [78, 112, 232],    // blue
  [150, 86, 206],    // violet
  [236, 128, 42],    // orange
  [232, 146, 176],   // pink
];
function flowers(u, v, cl) {
  FLW = 0;
  if (cl <= 0.01) return;
  const P = 64, x = u * P, y = v * P;
  const xi = Math.floor(x), yi = Math.floor(y);
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = xi + i, cy = yi + j;
    const wx = ((cx % P) + P) % P, wy = ((cy % P) + P) % P;
    if (hash(wx, wy, 70) > 0.5 * cl) continue;                       // no bloom in this cell
    const bx = cx + 0.2 + 0.6 * hash(wx, wy, 71), by = cy + 0.2 + 0.6 * hash(wx, wy, 72);
    const f = 1 - smooth(0.2, 0.28, Math.hypot(x - bx, y - by));
    if (f > FLW) {
      FLW = f;
      const pk = hash(wx, wy, 73);
      // white most often, as in the meadow photo; yellow, blue, violet, orange and pink are rarer
      const c = BLOOM[pk < 0.55 ? 0 : pk < 0.7 ? 1 : pk < 0.78 ? 2 : pk < 0.84 ? 3 : pk < 0.91 ? 4 : 5];
      FLR = c[0]; FLG = c[1]; FLB = c[2];
    }
  }
}
function grass(u, v, o) {
  // layer 1: the meadow's base, in broad patches from shade to sunlit green (2 m to 4 m across)
  const patch = fbm(u, v, 2, 3, 13);
  // layer 2: lighter, sun-struck clumps, half a metre across
  const clump = fbm(u, v, 16, 3, 15);
  // layer 3: short blades, each at its own angle
  const bl = blades(u, v, 96, 0.12, 0.3, 0.3);
  // layer 4: taller tufts of thin blades, grouped together and lighter at the tips
  const tuft = blades(u, v, 28, 0.05, 0.26, 0.18) * smooth(0.45, 0.7, fbm(u, v, 8, 2, 17));
  // layer 5: flowers in clusters, a few metres across
  flowers(u, v, smooth(0.5, 0.78, fbm(u, v, 3, 2, 18)));
  // dry straw in a few patches
  const dry = smooth(0.66, 0.82, fbm(u, v, 6, 2, 14)) * 0.15;
  // speckle: the fine variation between neighbouring blades
  const fine = vnoise(u * 160, v * 160, 160, 160, 12);

  // colour in sRGB: a sunlit yellow-green, shaded in the gaps, with the flowers mixed in
  let r = mixv(44, 96, patch), g = mixv(80, 146, patch), b = mixv(30, 56, patch);
  r = mixv(r, 128, clump * 0.5); g = mixv(g, 176, clump * 0.5); b = mixv(b, 70, clump * 0.5);
  r = mixv(r, 172, tuft * 0.5); g = mixv(g, 202, tuft * 0.5); b = mixv(b, 96, tuft * 0.5);
  r = mixv(r, 176, dry); g = mixv(g, 164, dry); b = mixv(b, 90, dry);
  r = mixv(r, FLR, FLW); g = mixv(g, FLG, FLW); b = mixv(b, FLB, FLW);
  // blades and tufts catch the light and the gaps between them go dark; clamp so bright flowers do not wrap
  const k = (0.95 + 0.08 * fine) * (1 + 0.14 * Math.max(bl, tuft) - 0.06 * (1 - bl));
  o.r = Math.min(255, r * k); o.g = Math.min(255, g * k); o.b = Math.min(255, b * k);
  o.h = 0.6 * bl + 0.3 * tuft + 0.2 * fine + 0.15 * clump + 0.25 * FLW;
  o.q = 0.9 + 0.06 * (1 - bl) + 0.04 * dry - 0.1 * FLW;
}
function soil(u, v, o) {
  worley(u * 12, v * 12, 12, 21);   // clods
  const d = WD, id = WID;
  const grain = fbm(u, v, 64, 2, 22);
  o.h = 0.8 * Math.pow(clamp01(1 - 1.6 * d), 0.5) + 0.2 * grain;
  const tone = (0.75 + 0.35 * id) * (0.9 + 0.2 * grain);
  const crev = smooth(0.35, 0.55, d);   // darker between the clods
  o.r = mixv(110 * tone, 58, crev);
  o.g = mixv(80 * tone, 42, crev);
  o.b = mixv(56 * tone, 30, crev);
  o.q = 0.93 + 0.05 * grain;
}
function gravel(u, v, o) {
  worley(u * 44, v * 44, 44, 31);   // stones, about 18 cm across
  const d = WD, id = WID;
  const grain = fbm(u, v, 96, 2, 32);
  o.h = Math.pow(clamp01(1 - 1.9 * d), 0.7) + 0.1 * grain;
  const warm = id < 0.3 ? 1 : 0;   // some stones are warm, the rest grey
  const tone = (0.72 + 0.28 * id) * (0.94 + 0.12 * grain);
  const crev = smooth(0.42, 0.55, d);
  o.r = mixv((150 + 20 * warm) * tone, 80, crev);
  o.g = mixv((146 + 4 * warm) * tone, 78, crev);
  o.b = mixv((140 - 18 * warm) * tone, 74, crev);
  o.q = 0.7 + 0.2 * id + 0.05 * grain;
}
function concrete(u, v, o) {
  // slab joints every half tile (4 m): the tile is 8 m, so the joints sit on the same grid wherever it repeats.
  // The joint width and the grain are in tile units, halved to match the 8 m tile, so they keep their size in metres.
  const fu = u % 0.5, fv = v % 0.5;
  const jd = Math.min(fu, 0.5 - fu, fv, 0.5 - fv);
  const joint = 1 - smooth(0.0036, 0.0070, jd);
  const slabTone = 0.93 + 0.12 * hash(Math.floor(u * 2), Math.floor(v * 2), 41);
  const grain = fbm(u, v, 64, 3, 42);
  worley(u * 32, v * 32, 32, 43);   // pores
  const pores = 1 - smooth(0.08, 0.16, WD);
  const stain = smooth(0.55, 0.7, fbm(u, v, 2, 3, 44));
  const tone = slabTone * (0.94 + 0.1 * grain) * (1 - 0.18 * pores) * (1 - 0.06 * stain);
  o.r = mixv(188 * tone, 120, joint);
  o.g = mixv(186 * tone, 118, joint);
  o.b = mixv(180 * tone, 114, joint);
  o.h = 0.25 * grain - 0.35 * pores - 0.9 * joint;
  o.q = mixv(0.85 + 0.08 * grain, 0.95, joint);
}

// ---- packing: each layer goes into its own 512 px cell of the two atlases ----
const enc = (s) => clamp01(s * 0.5 + 0.5) * 255;   // a slope in -1..1 stored in a byte
function packLayer(layer, index, albedo, normal) {
  const n = INNER, ox = (index % 2) * CELL, oy = Math.floor(index / 2) * CELL;
  const H = new Float32Array(n * n), R = new Float32Array(n * n * 3), Q = new Float32Array(n * n);
  const o = { h: 0, r: 0, g: 0, b: 0, q: 0 };
  for (let m = 0; m < n; m++) for (let k = 0; k < n; k++) {
    layer.paint((k + 0.5) / n, (m + 0.5) / n, o);
    const i = m * n + k;
    H[i] = o.h;
    R[i * 3] = o.r; R[i * 3 + 1] = o.g; R[i * 3 + 2] = o.b;
    Q[i] = o.q;
  }
  // slopes in metres per metre: the height in metres is h * amp, and one texel is 1/n of a tile of layer.tile metres
  const scale = (n / layer.tile) * layer.amp / 2;
  const SX = new Float32Array(n * n), SZ = new Float32Array(n * n);
  for (let m = 0; m < n; m++) for (let k = 0; k < n; k++) {
    const i = m * n + k;
    SX[i] = (H[m * n + (k + 1) % n] - H[m * n + (k - 1 + n) % n]) * scale;
    SZ[i] = (H[((m + 1) % n) * n + k] - H[((m - 1 + n) % n) * n + k]) * scale;
  }
  for (let y = 0; y < CELL; y++) {
    const m = (((y - GUT) % n) + n) % n;
    for (let x = 0; x < CELL; x++) {
      const k = (((x - GUT) % n) + n) % n;
      const src = m * n + k, dst = ((oy + y) * ATLAS + ox + x) * 4;
      albedo[dst] = R[src * 3];
      albedo[dst + 1] = R[src * 3 + 1];
      albedo[dst + 2] = R[src * 3 + 2];
      albedo[dst + 3] = Q[src] * 255;   // roughness, in the alpha channel
      normal[dst] = enc(SX[src]);
      normal[dst + 1] = enc(SZ[src]);
      normal[dst + 2] = 128;
      normal[dst + 3] = 255;
    }
  }
}

// ---- the weight map: grass, soil, gravel and concrete, from the outline, the slopes and noise ----
function blur(a, G, r, passes) {
  const t = new Float32Array(G * G);
  for (let p = 0; p < passes; p++) {
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      let s = 0;
      for (let d = -r; d <= r; d++) s += a[j * G + clamp(i + d, G)];
      t[j * G + i] = s / (2 * r + 1);
    }
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      let s = 0;
      for (let d = -r; d <= r; d++) s += t[clamp(j + d, G) * G + i];
      a[j * G + i] = s / (2 * r + 1);
    }
  }
}
const clamp = (i, G) => (i < 0 ? 0 : i >= G ? G - 1 : i);
function buildSplat(L) {
  const G = SPLAT, cell = SIZE / G;
  const h = new Float32Array(G * G), m = new Float32Array(G * G);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    const x = -SIZE / 2 + (i + 0.5) * cell, z = -SIZE / 2 + (j + 0.5) * cell, idx = j * G + i;
    h[idx] = groundY(x, z);
    m[idx] = L.inside(x, z, -4) ? 1 : 0;
  }
  blur(m, G, 2, 2);   // a soft edge along the outline, about 10 m
  const out = new Uint8Array(G * G * 4);
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    const idx = j * G + i;
    const x = -SIZE / 2 + (i + 0.5) * cell, z = -SIZE / 2 + (j + 0.5) * cell;
    const sx = (h[j * G + clamp(i + 1, G)] - h[j * G + clamp(i - 1, G)]) / (2 * cell);
    const sz = (h[clamp(j + 1, G) * G + i] - h[clamp(j - 1, G) * G + i]) / (2 * cell);
    const slope = Math.hypot(sx, sz);
    const inside = m[idx], outside = 1 - inside, edge = 4 * inside * outside;
    const soilSlope = smooth(0.25, 0.55, slope);
    const soilPatch = smooth(0.6, 0.8, vnoise(x / 45, z / 45, 1e6, 1e6, 51));
    const gravelPatch = smooth(0.74, 0.9, vnoise(x / 30, z / 30, 1e6, 1e6, 52));
    let grass = outside * (1 - soilSlope) * (1 - 0.8 * soilPatch) * (1 - 0.7 * gravelPatch);
    let soil = outside * (0.9 * soilSlope + 0.8 * soilPatch * (1 - soilSlope)) + inside * 0.1 * soilPatch;
    let gravel = outside * 0.9 * gravelPatch * (1 - soilSlope) + edge * 0.3;
    let concrete = inside * (1 - 0.25 * soilPatch) * (1 - 0.9 * edge);
    let total = grass + soil + gravel + concrete;
    if (total < 1e-4) { grass = 1; total = 1; }
    out[idx * 4] = Math.round((grass / total) * 255);
    out[idx * 4 + 1] = Math.round((soil / total) * 255);
    out[idx * 4 + 2] = Math.round((gravel / total) * 255);
    out[idx * 4 + 3] = Math.round((concrete / total) * 255);
  }
  return out;
}

// ---- the shader: stochastic sampling of the atlases, layer blend, colour variation, slope normals ----
const VERT_DECL = 'varying vec2 vTerrXZ;\nvarying vec3 vTerrN;\n';
const FRAG_DECL = /* glsl */`
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform sampler2D uSplat;
varying vec2 vTerrXZ;
varying vec3 vTerrN;
const float TERRAIN_SIZE = ${SIZE}.0;
const float ATLAS_INNER = ${(INNER / ATLAS).toFixed(9)};
const float ATLAS_PAD = ${(GUT / ATLAS).toFixed(9)};

vec2 tHash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float tNoise(vec2 p) {   // large-scale value noise, not periodic
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(tHash(i).x, tHash(i + vec2(1.0, 0.0)).x, u.x),
             mix(tHash(i + vec2(0.0, 1.0)).x, tHash(i + vec2(1.0, 1.0)).x, u.x), u.y);
}
// one layer, sampled stochastically: the four tile cells around t, each showing the tile from its own random offset,
// blended with weights that are sharp in the middle of each cell so the blend zones stay narrow
void tLayer(float layer, vec2 t, vec2 dtx, vec2 dty, out vec3 alb, out float rough, out vec2 slope) {
  vec2 q = t - 0.5;
  vec2 p = floor(q);
  vec2 f = q - p;
  // sharp blend: each tile keeps almost all the ground, and the change to the next tile takes about 1 m
  vec2 sh = smoothstep(vec2(0.38), vec2(0.62), f);
  vec2 origin = vec2(mod(layer, 2.0), floor(layer * 0.5)) * 0.5 + ATLAS_PAD;
  vec3 accA = vec3(0.0);
  float accR = 0.0, wsum = 0.0;
  vec2 accS = vec2(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 cell = p + vec2(float(i), float(j));
      float w = (i == 0 ? 1.0 - sh.x : sh.x) * (j == 0 ? 1.0 - sh.y : sh.y);
      // most of a cell is one tile alone (w is exactly 0 for the others), so the far cells are not sampled at all
      if (w <= 0.0) continue;
      vec2 off = tHash(cell + layer * vec2(13.0, 7.0));
      if (layer > 2.5) off = floor(off * 2.0) * 0.5;   // concrete: half-tile shifts keep the joints where they are
      // grass, soil and gravel: each cell also turns its tile a quarter turn or mirrors it, so neighbours never line up
      mat2 M = mat2(1.0, 0.0, 0.0, 1.0);
      vec2 c = vec2(0.0);
      if (layer < 2.5) {
        float o = floor(tHash(cell + layer * vec2(5.0, 9.0)).x * 4.0);
        if (o == 1.0) { M = mat2(0.0, -1.0, 1.0, 0.0); c = vec2(0.0, 1.0); }
        else if (o == 2.0) { M = mat2(-1.0, 0.0, 0.0, 1.0); c = vec2(1.0, 0.0); }
        else if (o == 3.0) { M = mat2(1.0, 0.0, 0.0, -1.0); c = vec2(0.0, 1.0); }
      }
      vec2 uv = origin + (M * fract(t + off) + c) * ATLAS_INNER;
      vec4 a = textureGrad(uAlbedo, uv, M * dtx * ATLAS_INNER, M * dty * ATLAS_INNER);
      vec4 n = textureGrad(uNormal, uv, M * dtx * ATLAS_INNER, M * dty * ATLAS_INNER);
      accA += a.rgb * w;
      accR += a.a * w;
      accS += (n.rg * 2.0 - 1.0) * w;
      wsum += w;
    }
  }
  wsum = max(wsum, 1e-4);
  alb = accA / wsum;
  rough = accR / wsum;
  slope = accS / wsum;
}
`;
// replaces map_fragment: the blended albedo, roughness and slope of the four layers, then the broad colour variation
const MAP_BLOCK = /* glsl */`
vec3 terrAlb = vec3(0.0);
float terrRough = 0.0;
vec2 terrSlope = vec2(0.0);
{
  vec2 dxz = dFdx(vTerrXZ), dyz = dFdy(vTerrXZ);   // taken here, outside the branches below
  vec4 splat = texture2D(uSplat, vTerrXZ / TERRAIN_SIZE + 0.5);
  float wsum = 0.0;
  for (int k = 0; k < 4; k++) {
    float w = splat[k];
    if (w < 0.02) continue;
    float inv = 1.0 / 8.0;   // every layer is 8 m per tile (see LAYERS), so the texel density is the same everywhere
    vec3 a;
    float r;
    vec2 s;
    tLayer(float(k), vTerrXZ * inv, dxz * inv, dyz * inv, a, r, s);
    terrAlb += a * w;
    terrRough += r * w;
    terrSlope += s * w;
    wsum += w;
  }
  wsum = max(wsum, 1e-4);
  terrAlb /= wsum;
  terrRough /= wsum;
  terrSlope /= wsum;
  // broad, warm and cool patches (about 160 m), mottling (about 20 m) and a fine speckle
  float big = tNoise(vTerrXZ * 0.006);
  float mid = tNoise(vTerrXZ * 0.05 + 31.0);
  float fine = tNoise(vTerrXZ * 1.7 + 7.0);
  terrAlb *= mix(vec3(0.93, 0.92, 0.87), vec3(1.05, 1.04, 0.98), big);
  terrAlb *= (0.95 + 0.10 * mid) * (0.98 + 0.04 * fine);
  diffuseColor.rgb *= terrAlb;
}
`;
// replaces normal_fragment_maps: the macro normal of the mesh, tilted by the blended slope of the bumps
const NORMAL_BLOCK = /* glsl */`
{
  vec3 terrGeo = normalize(vTerrN);
  vec3 terrWorld = normalize(vec3(terrGeo.x - terrSlope.x * terrGeo.y, terrGeo.y, terrGeo.z - terrSlope.y * terrGeo.y));
  normal = normalize((viewMatrix * vec4(terrWorld, 0.0)).xyz);
}
`;

// one texture per atlas, mipmapped; the albedo atlas holds the roughness in its alpha channel
function atlasTexture(data, colourSpace) {
  const t = new THREE.DataTexture(data, ATLAS, ATLAS);
  t.colorSpace = colourSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 8;   // the ground at a shallow angle keeps its detail
  t.needsUpdate = true;
  return t;
}

// the two atlases, shared by every terrain material
function buildAtlases() {
  const albedo = new Uint8ClampedArray(ATLAS * ATLAS * 4);
  const normal = new Uint8ClampedArray(ATLAS * ATLAS * 4);
  LAYERS.forEach((layer, i) => packLayer(layer, i, albedo, normal));
  return { albedoTex: atlasTexture(albedo, THREE.SRGBColorSpace), normalTex: atlasTexture(normal, THREE.NoColorSpace) };
}
// a weight map as a texture: w by h texels of RGBA bytes (red = grass, green = soil, blue = gravel, alpha = concrete)
function weightTexture(data, w, h) {
  const t = new THREE.DataTexture(data, w, h);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

// one blend material: the shared atlases and shader, with the weight map that says which layers show where
function makeBlendMaterial({ albedoTex, normalTex }, splatTex, key) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 });
  mat.userData.keepChannels = true;   // applyPbr (surfaces.js) must leave this material's own maps alone
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAlbedo = { value: albedoTex };
    shader.uniforms.uNormal = { value: normalTex };
    shader.uniforms.uSplat = { value: splatTex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + VERT_DECL)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvTerrXZ = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;\n\tvTerrN = normalize( mat3( modelMatrix ) * objectNormal );');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FRAG_DECL)
      .replace('#include <map_fragment>', MAP_BLOCK)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * terrRough;')
      .replace('#include <normal_fragment_maps>', NORMAL_BLOCK);
  };
  return mat;
}

// The terrain materials. The ground takes its weights from the city outline and the slopes (L). The lawns are grass only
// (a one-texel weight map, all red), so they match the grass on the ground exactly.
let WEIGHTS = null;
export function makeTerrainMaterials(L) {
  const atlases = buildAtlases();
  const splat = buildSplat(L);
  WEIGHTS = splat;
  const ground = makeBlendMaterial(atlases, weightTexture(splat, SPLAT, SPLAT), 'ground-blend-v1');
  const grass = makeBlendMaterial(atlases, weightTexture(new Uint8Array([255, 0, 0, 0]), 1, 1), 'lawn-grass-v1');
  return { ground, grass };
}

// the ground's weights as they are painted (RGBA per texel: grass, soil, gravel, concrete), over the terrain plane of
// `size` metres. grass.js reads these to decide where blades grow.
export function groundWeights() {
  return WEIGHTS ? { data: WEIGHTS, n: SPLAT, size: SIZE } : null;
}
