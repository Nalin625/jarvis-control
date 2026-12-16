// Facades: a building wall is a picture of a real wall, bay by bay and floor by floor. Each window sits back in a frame,
// with a stone sill and lintel, a shadow under the sill, and sometimes shutters or an air conditioner. The walls have
// rain stains, damp at the foot, and plaster that has come off. The pictures are painted once. Each has a height map
// as well, and that is turned into a normal map, so the light falls into the window recesses and across the ledges the
// way it does on a real wall. Each wall is a box whose UVs are in metres, so the windows keep their real size.
import * as THREE from 'three';
import { SKY_ENV } from './sky.js';

export const BAY = 3.4;          // one bay (one window's width), in metres
export const FLOOR = 3.2;        // one floor's height, in metres
const N = 4;                     // a picture holds 4 bays across and 4 floors up
const C = 128;                   // one cell (a bay by a floor) in pixels
const S = N * C;                 // the whole picture in pixels
export const TILE_W = N * BAY;   // the metres one picture covers across
export const TILE_H = N * FLOOR; // and up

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

// The colour picture and the height picture, painted together. Height runs from 0 (deep in a recess) to 1 (out front).
function pair() {
  const a = document.createElement('canvas'), h = document.createElement('canvas');
  a.width = a.height = h.width = h.height = S;
  return { ga: a.getContext('2d'), gh: h.getContext('2d') };
}
const grey = (v) => { const c = Math.round(255 * v); return `rgb(${c},${c},${c})`; };

// A rectangle, painted in colour (fill: a colour or a gradient) and at a height.
function paint(P, x, y, w, h, fill, height) {
  if (w <= 0 || h <= 0) return;
  P.ga.fillStyle = fill; P.ga.fillRect(x, y, w, h);
  P.gh.fillStyle = grey(height); P.gh.fillRect(x, y, w, h);
}
function fade(P, y, h, top, bottom) {
  const g = P.ga.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  return g;
}

// A window set into the wall: a frame set back, a glass pane further back with a sky reflection, an optional mullion
// and transom, a stone sill out at the front with its shadow under it, a lintel above, and shutters or an air conditioner.
function windowIn(P, x, y, w, h, o) {
  paint(P, x - 4, y - 4, w + 8, h + 8, o.frame, 0.45);
  paint(P, x, y, w, h, fade(P, y, h, o.glassTop, o.glassBottom), 0.2);
  if (o.mullion) paint(P, x + w / 2 - 1.5, y, 3, h, o.frame, 0.4);
  if (o.transom) paint(P, x, y + h * 0.6, w, 2.5, o.frame, 0.4);
  paint(P, x - 7, y + h + 4, w + 14, 5, o.stone, 0.95);
  paint(P, x - 6, y + h + 9, w + 12, 3, '#6b6459', 0.6);
  paint(P, x - 6, y - 10, w + 12, 4, o.stone, 0.9);
  if (o.shutters) {
    paint(P, x - 14, y - 2, 8, h + 4, o.shutters, 0.7);
    paint(P, x + w + 6, y - 2, 8, h + 4, o.shutters, 0.7);
  }
  if (o.ac) {
    paint(P, x + 3, y + h - 16, 24, 14, '#b9c0c6', 0.85);
    paint(P, x + 5, y + h - 9, 20, 2, '#6d757c', 0.9);
  }
}

// The floor line at the foot of each cell: a ledge with a light top edge.
function ledge(P, x, y, dark, light) {
  paint(P, x, y + C - 7, C, 7, dark, 0.95);
  paint(P, x, y + C - 7, C, 2, light, 1.0);
}

// A curtain wall of an office tower: blue glass, one pane per bay and floor. Each pane has its own brightness, so the grid
// does not repeat. Dark aluminium mullions and a transom frame each pane, and a dark spandrel panel hides the slab under
// it. The reflections are not painted: the glass reflects the sky map (SKY_ENV) as the camera moves.
function curtainCell(P, x, y, r) {
  paint(P, x, y, C, C, fade(P, y, C, '#8fb6cc', '#1b2d3b'), 0.2);       // the glass, set back
  const k = r();
  if (k < 0.35) paint(P, x, y, C, C, 'rgba(255,255,255,0.12)', 0.2);     // a pane that catches the light
  else if (k < 0.6) paint(P, x, y, C, C, 'rgba(0,0,0,0.18)', 0.2);       // a pane in shade
  if (r() < 0.2) paint(P, x + 5, y + 12, C - 10, 30, '#d7d0bf', 0.22);   // a blind half down
  if (r() < 0.06) paint(P, x + 20, y + 34, 44, 28, '#f0c878', 0.2);      // a lit office
  paint(P, x, y + C - 38, C, 32, '#2a343c', 0.5);                         // the spandrel under the glass
  paint(P, x, y + C - 38, C, 2, '#8c979f', 0.6);                          // the slab's edge above it
  paint(P, x, y, 5, C, '#2b333a', 0.9);                                   // the mullions at the bay's edges
  paint(P, x + C - 5, y, 5, C, '#2b333a', 0.9);
  paint(P, x, y + C - 40, C, 4, '#2b333a', 0.9);                          // the transom at the floor line
  paint(P, x, y + C - 6, C, 6, '#6e7880', 0.92);                          // the slab edge
}

function plasterCell(P, x, y, r, bare = false) {
  const base = ['#e8e1d0', '#ddd4c0', '#efe9db', '#d6cdb9', '#e4d8c2'][Math.floor(r() * 5)];
  paint(P, x, y, C, C, base, 0.75);
  for (let k = 0; k < 2; k++) if (r() < 0.45) {                       // rain streaks running down from the top
    const sx = x + r() * (C - 14), sw = 5 + r() * 9;
    paint(P, sx, y, sw, C - 8, fade(P, y, C, 'rgba(70,60,44,0.22)', 'rgba(70,60,44,0)'), 0.75);
  }
  if (!bare && r() > 0.12) {
    const big = r() < 0.55;
    const ww = big ? 48 : 36, wh = big ? 60 : 50;
    windowIn(P, x + (C - ww) / 2, y + 24, ww, wh, {
      frame: r() < 0.5 ? '#f3efe6' : '#3b4046', stone: '#ece6d8',
      glassTop: '#8fa9bc', glassBottom: '#2a3b4b',
      mullion: big && r() < 0.6,
      shutters: !big && r() < 0.25 ? '#4d6e5c' : null,
      ac: r() < 0.15,
    });
  }
  ledge(P, x, y, '#cfc6b3', '#f4efe4');
}

function brickCell(P, x, y, r, bare = false) {
  paint(P, x, y, C, C, '#8e8478', 0.42);                               // mortar, set back
  for (let row = 0; row * 8 < C - 8; row++) {
    const off = row % 2 ? 8 : 0;
    for (let bx = -off; bx < C; bx += 17) {
      const v = r();
      const x0 = Math.max(0, bx), x1 = Math.min(C, bx + 16);
      const col = `rgb(${(148 + v * 42) | 0},${(68 + v * 22) | 0},${(50 + v * 16) | 0})`;
      paint(P, x + x0, y + row * 8 + 1, x1 - x0, 6, col, 0.85);
    }
  }
  if (!bare && r() > 0.1) {
    windowIn(P, x + (C - 46) / 2, y + 24, 46, 58, {
      frame: '#e6e1d6', stone: '#d9cfbd', glassTop: '#6f8797', glassBottom: '#263540',
      mullion: r() < 0.5, ac: r() < 0.1,
    });
  }
  ledge(P, x, y, '#c7bba6', '#ebe3d2');                                // a stone course at the floor line
}

function commercialCell(P, x, y, r, bare = false) {
  paint(P, x, y, C, C, '#c4c9ce', 0.7);                                // pale precast concrete
  const gx = x + 9, gy = y + 8, gw = C - 18, gh = C - 36;
  if (!bare) {
  paint(P, gx - 3, gy - 3, gw + 6, gh + 6, '#4a5258', 0.45);           // the steel frame
  paint(P, gx, gy, gw, gh, fade(P, gy, gh, '#a7c2d1', '#2a3d4c'), 0.2);   // the glass
  for (let k = 1; k < 3; k++) paint(P, gx + gw * k / 3 - 1.5, gy, 3, gh, '#4a5258', 0.4);
  paint(P, gx, gy + gh * 0.55, gw, 2, '#4a5258', 0.4);
  paint(P, gx, gy + gh + 4, gw, C - (gy + gh + 4) - 10, '#3e4850', 0.55);   // the spandrel panel under the glass
  }
  ledge(P, x, y, '#9aa1a8', '#e3e6e9');
}

function colonialCell(P, x, y, r, bare = false) {
  const base = ['#c8b898', '#b9a886', '#d4c4a3', '#bfae92'][Math.floor(r() * 4)];
  paint(P, x, y, C, C, base, 0.72);
  paint(P, x, y, C, 26, fade(P, y, 26, 'rgba(55,46,34,0.32)', 'rgba(55,46,34,0)'), 0.7);   // grime from the top
  if (r() < 0.35) paint(P, x + r() * C * 0.6, y + C * 0.5 + r() * C * 0.3, 12 + r() * 18, 10 + r() * 12, 'rgba(80,95,80,0.28)', 0.6);
  if (r() < 0.3) paint(P, x + r() * C * 0.7, y + r() * C * 0.5, 10 + r() * 16, 8 + r() * 14, '#9b8a70', 0.5);   // plaster off
  if (!bare && r() > 0.1) {
    windowIn(P, x + (C - 40) / 2, y + 20, 40, 84, {
      frame: '#e8e0cd', stone: '#d9cdb5', glassTop: '#7b8f8e', glassBottom: '#243033',
      shutters: '#3e5d4a',
    });
  }
  ledge(P, x, y, '#9e907a', '#d9cdb8');
}

// A height picture into a normal map: the slope of the height at each pixel becomes the direction the surface faces.
function normalMap(hc) {
  const src = hc.getContext('2d').getImageData(0, 0, S, S).data;
  const out = document.createElement('canvas');
  out.width = out.height = S;
  const og = out.getContext('2d');
  const img = og.createImageData(S, S), o = img.data;
  const H = (x, y) => src[(((y + S) % S) * S + ((x + S) % S)) * 4] / 255;   // wraps, so the picture tiles
  const k = 2.5;                                                           // how steep the edges look
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const nx = -(H(x + 1, y) - H(x - 1, y)) * k, ny = (H(x, y + 1) - H(x, y - 1)) * k;
      const l = Math.sqrt(nx * nx + ny * ny + 1);
      const i = (y * S + x) * 4;
      o[i] = (nx / l * 0.5 + 0.5) * 255;
      o[i + 1] = (ny / l * 0.5 + 0.5) * 255;
      o[i + 2] = (0.5 / l + 0.5) * 255;
      o[i + 3] = 255;
    }
  }
  og.putImageData(img, 0, 0);
  return out;
}

function texOf(canvas, colour) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// One style: paint the picture (a cell per bay and floor, drawn from the bottom row up), then its normal map.
function buildStyle(cell, seed) {
  const P = pair(), r = rng(seed);
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) cell(P, col * C, (N - 1 - row) * C, r);
  }
  // a plain patch in the top corner for the roofs, so a roof is never the windows
  P.ga.fillStyle = '#77736c'; P.ga.fillRect(0, 0, 12, 12);
  P.gh.fillStyle = grey(0.5); P.gh.fillRect(0, 0, 12, 12);
  return { map: texOf(P.ga.canvas, true), normal: texOf(normalMap(P.gh.canvas), false), roof: [6 / S, 1 - 6 / S] };
}

// The four wall styles, painted once.
export function makeFacadeStyles() {
  return {
    plaster: buildStyle(plasterCell, 101),
    brick: buildStyle(brickCell, 202),
    commercial: buildStyle(commercialCell, 303),
    colonial: buildStyle(colonialCell, 404),
    curtain: { ...buildStyle(curtainCell, 505), env: SKY_ENV.texture },
    bareColonial: buildStyle((P, x, y, r) => colonialCell(P, x, y, r, true), 333),
    bareCommercial: buildStyle((P, x, y, r) => commercialCell(P, x, y, r, true), 444),
    // the same plaster and brick with no painted windows: the residential walls cut real windows into them
    barePlaster: buildStyle((P, x, y, r) => plasterCell(P, x, y, r, true), 111),
    bareBrick: buildStyle((P, x, y, r) => brickCell(P, x, y, r, true), 222),
  };
}

// A wall box, between absolute extents (x0..x1, y0..y1 the height, z0..z1), added to parent. Its UVs are in metres, so
// a bay is 3.4 m wide and a floor 3.2 m high, wherever the wall faces.
export function facadeBox(parent, x0, x1, z0, z1, y0, y1, style, tint = 0xffffff, rough = 0.85, metal = 0) {
  const w = x1 - x0, d = z1 - z0, h = y1 - y0;
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(0, h / 2, 0);                                  // the base at y = 0, so the floors start at the ground
  const pos = geo.attributes.position, nrm = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    let s, t;
    if (Math.abs(nrm.getX(i)) > 0.5) { s = pos.getZ(i) + d / 2; t = pos.getY(i); }       // a wall facing along x
    else if (Math.abs(nrm.getY(i)) > 0.5) { uv.setXY(i, style.roof[0], style.roof[1]); continue; }   // the roof: the plain patch
    else { s = pos.getX(i) + w / 2; t = pos.getY(i); }                                  // a wall facing along z
    uv.setXY(i, s / TILE_W, t / TILE_H);
  }
  uv.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({
    map: style.map, normalMap: style.normal, normalScale: new THREE.Vector2(1, 1), color: tint, roughness: rough, metalness: metal,
  });
  if (style.env) { mat.envMap = style.env; mat.envMapIntensity = 1; }
  const m = new THREE.Mesh(geo, mat);
  m.position.set((x0 + x1) / 2, y0, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

// ---------------------------------------------------------------------------------------------------------------------
// Real windows. The walls of the city are built from boxes rather than painted: each window is a hole in a skin of wall,
// RECESS deep, so its reveals are real faces that take the light; a glass pane sits at the back of the hole, with a stone
// sill, and some have an air conditioner or shutters. The skin, glass, sills and roofs are merged into a few meshes for
// the whole city, with each wall's tint as a vertex colour, so the windows add little to the draw calls.
// ---------------------------------------------------------------------------------------------------------------------
export const RECESS = 0.35;            // how far a window sits back from the wall
const WIN_SILL = 0.9, WIN_H = 1.8;     // a window's sill and height, before the variety below
const WIN_MAX_W = 1.5;                 // and its width at most
const SHUTTERS = ['#4d6e5c', '#3b5f7a', '#8c3b2e', '#e9e3d4'];
const AC_COLOUR = '#c4cbd1', SILL_COLOUR = '#e6e0d2', FRAME_LIGHT = '#f3efe6', FRAME_DARK = '#3b4046';
// the bare picture each kind of wall uses (the same plaster, brick and so on, with no painted windows)
const BARE = { plaster: 'barePlaster', brick: 'bareBrick', colonial: 'bareColonial', commercial: 'bareCommercial' };

// The grid of bays on a face, and how the face maps: s runs along it, y is the height and d the depth in from the outer
// face. U and V are the body's half-sizes; nU and nV are the bays across its front and its sides.
function faceSpec(face, U, V, nU, nV) {
  const D = RECESS;
  if (face === 'front' || face === 'back') {
    const sp = 2 * U / nU, front = face === 'front';
    return {
      s0: -U, s1: U, count: nU, sp, c: (k) => -U + (k + 0.5) * sp,
      P: front ? (s, y, d) => [s, y, -V + d] : (s, y, d) => [s, y, V - d],
      nrm: front ? [0, 0, -1] : [0, 0, 1], floorMin: front ? 1 : 0,
    };
  }
  // the sides run between the front and back walls, so the three do not overlap
  const sp = 2 * V / nV, left = face === 'left';
  return {
    s0: -(V - D), s1: V - D, count: nV, sp, c: (k) => -V + (k + 0.5) * sp,
    P: left ? (s, y, d) => [-U + d, y, s] : (s, y, d) => [U - d, y, s],
    nrm: left ? [-1, 0, 0] : [1, 0, 0], floorMin: 0,
  };
}

// The windows on one face, drawn from rnd: one in most bays, on each whole floor that fits between y0 and y1. Each varies
// a little in width, height and sill; some have an air conditioner below, or shutters beside.
function holesOn(spec, y0, y1, rnd) {
  const maxW = Math.min(WIN_MAX_W, spec.sp - 1.0), holes = [];
  if (maxW < 0.8) return holes;
  for (let f = Math.max(spec.floorMin, Math.ceil(y0 / FLOOR - 1e-6)); f * FLOOR + FLOOR <= y1 + 1e-6; f++) {
    const fy = f * FLOOR;
    // one sill and one height for the whole floor, so the floor's wall is cut in only a few places (fewer pieces)
    const sill = WIN_SILL * (0.8 + 0.3 * rnd()), wh = WIN_H * (0.85 + 0.25 * rnd());
    const c0 = fy + sill, c1 = Math.min(fy + sill + wh, fy + FLOOR - 0.5);
    for (let k = 0; k < spec.count; k++) {
      if (rnd() >= 0.85) continue;
      const c = spec.c(k);
      const ww = maxW * (0.75 + 0.25 * rnd());
      const dark = rnd() < 0.5, ac = rnd() < 0.12;
      const shutters = rnd() < 0.2 ? SHUTTERS[Math.floor(rnd() * SHUTTERS.length)] : null;
      holes.push({ a: c - ww / 2, b: c + ww / 2, c: c0, d: c1, dark, ac, shutters });
    }
  }
  return holes;
}

// The wall left on a face once the holes are cut: rectangles [a, b, c, d] in the face's (s, y).
function leftOver(s0, s1, y0, y1, holes) {
  const ys = [y0, y1];
  for (const h of holes) ys.push(h.c, h.d);
  const cuts = [...new Set(ys.filter((y) => y >= y0 && y <= y1))].sort((p, q) => p - q);
  const out = [];
  for (let j = 0; j + 1 < cuts.length; j++) {
    const c = cuts[j], d = cuts[j + 1], mid = (c + d) / 2;
    const cover = holes.filter((h) => h.c <= mid && h.d >= mid).sort((p, q) => p.a - q.a);
    let cur = s0;
    for (const h of cover) {
      if (h.a > cur + 1e-6) out.push([cur, h.a, c, d]);
      cur = Math.max(cur, h.b);
    }
    if (cur < s1 - 1e-6) out.push([cur, s1, c, d]);
  }
  return out;
}

// The lot-local box spanned by a rectangle on a face, from depth d0 to depth d1
function boxBetween(spec, a, b, c, d, d0, d1) {
  const pts = [];
  for (const s of [a, b]) for (const y of [c, d]) for (const dep of [d0, d1]) pts.push(spec.P(s, y, dep));
  const us = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), vs = pts.map((p) => p[2]);
  return { u0: Math.min(...us), u1: Math.max(...us), y0: Math.min(...ys), y1: Math.max(...ys), v0: Math.min(...vs), v1: Math.max(...vs) };
}

// A batch of quads in world space: positions, normals, UVs and colours, merged into one geometry
const _p = new THREE.Vector3(), _q = new THREE.Vector3();
class Batch {
  constructor() { this.pos = []; this.nrm = []; this.uv = []; this.col = []; this.idx = []; }
  // four lot-local corners [u, y, v] in order round the quad, a lot-local normal, four UVs and a colour; M makes them world
  quad(M, corners, n, uvs, col) {
    _q.set(n[0], n[1], n[2]).transformDirection(M);
    const nx = _q.x, ny = _q.y, nz = _q.z, k = this.pos.length / 3;
    for (let j = 0; j < 4; j++) {
      _p.set(corners[j][0], corners[j][1], corners[j][2]).applyMatrix4(M);
      this.pos.push(_p.x, _p.y, _p.z);
      this.nrm.push(nx, ny, nz);
      this.uv.push(uvs[j][0], uvs[j][1]);
      this.col.push(col[0], col[1], col[2]);
    }
    // the winding must face the normal, or the quad is shaded as if it were turned away
    const P = this.pos, o = k * 3;
    const ex = P[o + 3] - P[o], ey = P[o + 4] - P[o + 1], ez = P[o + 5] - P[o + 2];
    const fx = P[o + 6] - P[o], fy = P[o + 7] - P[o + 1], fz = P[o + 8] - P[o + 2];
    const cx = ey * fz - ez * fy, cy = ez * fx - ex * fz, cz = ex * fy - ey * fx;
    if (cx * nx + cy * ny + cz * nz < 0) this.idx.push(k, k + 2, k + 1, k, k + 3, k + 2);
    else this.idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    this.pos = this.nrm = this.uv = this.col = this.idx = [];   // the arrays are now in the geometry: let them go
    return g;
  }
}

// A box in a lot's frame, as its faces. The top and bottom are left out where they are the body's own top and bottom
// (the roof covers the top, and the ground hides the bottom). tex: the style, for its UVs; null for plain colour.
function emitBox(B, M, bx, bodyBottom, bodyTop, col, tex) {
  const { u0, u1, v0, v1, y0: ya, y1: yb } = bx;
  const side = (s, y) => (tex ? [s / TILE_W, y / TILE_H] : [0, 0]);
  const top = tex ? tex.roof : [0, 0];
  B.quad(M, [[u1, ya, v0], [u1, ya, v1], [u1, yb, v1], [u1, yb, v0]], [1, 0, 0],
    [side(v0, ya), side(v1, ya), side(v1, yb), side(v0, yb)], col);
  B.quad(M, [[u0, ya, v1], [u0, ya, v0], [u0, yb, v0], [u0, yb, v1]], [-1, 0, 0],
    [side(v1, ya), side(v0, ya), side(v0, yb), side(v1, yb)], col);
  B.quad(M, [[u0, ya, v1], [u1, ya, v1], [u1, yb, v1], [u0, yb, v1]], [0, 0, 1],
    [side(u0, ya), side(u1, ya), side(u1, yb), side(u0, yb)], col);
  B.quad(M, [[u0, ya, v0], [u1, ya, v0], [u1, yb, v0], [u0, yb, v0]], [0, 0, -1],
    [side(u0, ya), side(u1, ya), side(u1, yb), side(u0, yb)], col);
  if (ya > bodyBottom + 1e-6) B.quad(M, [[u0, ya, v0], [u1, ya, v0], [u1, ya, v1], [u0, ya, v1]], [0, -1, 0], [top, top, top, top], col);
  if (yb < bodyTop - 1e-6) B.quad(M, [[u0, yb, v0], [u1, yb, v0], [u1, yb, v1], [u0, yb, v1]], [0, 1, 0], [top, top, top, top], col);
}

// A window's glass picture: a frame of the given colour round a pane, with a mullion, a transom and a sky reflection
function windowPicture(frame) {
  const c = document.createElement('canvas'); c.width = 96; c.height = 144;
  const g = c.getContext('2d');
  g.fillStyle = frame; g.fillRect(0, 0, 96, 144);
  const gl = g.createLinearGradient(0, 8, 0, 136);
  gl.addColorStop(0, '#8fa9bc'); gl.addColorStop(1, '#263a4a');
  g.fillStyle = gl; g.fillRect(8, 8, 80, 128);
  g.fillStyle = frame; g.fillRect(46, 8, 4, 128); g.fillRect(8, 90, 80, 4);
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(14, 14, 14, 62);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// a lot's frame as a matrix: its base and centre in the world, turned to its street grid (as W in world.js)
function lotMatrix(lot) {
  return new THREE.Matrix4().makeTranslation(lot.wx, lot.base, lot.wz).multiply(new THREE.Matrix4().makeRotationY(-lot.a));
}
function colourOf(hex) { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; }

// Contact shading: quads that darken a surface where it meets another, from black at the edge to clear. They sit a little
// off the wall, and are drawn transparent after the solid things.
class Shade {
  constructor() { this.pos = []; this.col = []; this.idx = []; }
  quad(M, corners, alphas) {
    const k = this.pos.length / 3;
    for (let j = 0; j < 4; j++) {
      _p.set(corners[j][0], corners[j][1], corners[j][2]).applyMatrix4(M);
      this.pos.push(_p.x, _p.y, _p.z);
      this.col.push(0, 0, 0, alphas[j]);
    }
    this.idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 4));
    g.setIndex(this.idx);
    return g;
  }
}

// The walls of the city. body() adds one body of walls to the batches; build() adds the meshes to the scene.
// The windows draw from rnd, or from the walls' own stream when none is passed.
export function makeWalls(styles, groundY) {
  const skins = {};                                       // one batch per kind of wall
  const skinOf = (kind) => {
    if (!skins[kind]) skins[kind] = { B: new Batch(), style: styles[BARE[kind]] };
    return skins[kind];
  };
  const trim = new Batch(), glassA = new Batch(), glassB = new Batch(), glassL = new Batch();
  // about one window in five is lit at night. It is picked by a hash of the window's place, so no random draws change
  const litWindow = (lot, x, y, z) => {
    const v = Math.sin((lot.wx + x) * 12.9898 + (lot.wz + z) * 78.233 + y * 37.719) * 43758.5453;
    return v - Math.floor(v) < 0.2;
  };
  const shade = new Shade();
  const OUT = 0.03;                                       // how far the shading sits off the wall
  // the height the terrain mesh draws at (x, z): it is a grid of 8 m cells, drawn as flat triangles between their corners
  const terrainAt = (x, z) => {
    const x0 = Math.floor(x / 8) * 8, z0 = Math.floor(z / 8) * 8, fx = (x - x0) / 8, fz = (z - z0) / 8;
    const a = groundY(x0, z0), b = groundY(x0 + 8, z0), c = groundY(x0, z0 + 8), d = groundY(x0 + 8, z0 + 8);
    return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
  };
  // the lot-local height of the drawn ground under a lot-local point, a little above it: where the wall meets the ground
  const groundAt = (lot, M, u, v) => {
    const w = _p.set(u, 0, v).applyMatrix4(M);
    return terrainAt(w.x, w.z) - lot.base + 0.06;
  };
  // the foot of each face: a dark band on the ground beside it, and a dark strip up the wall from the ground
  const footShade = (lot, U, V, M) => {
    for (const f of FACES) {
      const sp = faceSpec(f, U, V, 1, 1), L = f === 'left' || f === 'right' ? V : U;
      const g = (s, d) => { const p = sp.P(s, 0, d); return [p[0], groundAt(lot, M, p[0], p[2]), p[2]]; };
      shade.quad(M, [g(-L, 0), g(L, 0), g(L, -1.6), g(-L, -1.6)], [0.5, 0.5, 0, 0]);
      const b0 = g(-L, -OUT), b1 = g(L, -OUT);
      shade.quad(M, [b0, b1, [b1[0], b1[1] + 1.6, b1[2]], [b0[0], b0[1] + 1.6, b0[2]]], [0.45, 0.45, 0, 0]);
    }
  };
  // each corner: a dark edge 0.7 m wide up the wall from y0 to y1
  const cornerShade = (lot, U, V, M, y0, y1) => {
    for (const f of FACES) {
      const sp = faceSpec(f, U, V, 1, 1), L = f === 'left' || f === 'right' ? V : U;
      for (const [edge, inner] of [[-L, -L + 0.7], [L, L - 0.7]]) {
        const pt = (s, y) => sp.P(s, y, -OUT);
        shade.quad(M, [pt(edge, y0), pt(inner, y0), pt(inner, y1), pt(edge, y1)], [0.3, 0, 0, 0.3]);
      }
    }
  };
  // a band of shade on one face between lot-local heights y0 and y1 (a balcony's shadow on the wall above it)
  const shadeFace = (lot, face, s0, s1, y0, y1, aBottom, aTop) => {
    const sp = faceSpec(face, lot.hu, lot.hv, 1, 1), M = lotMatrix(lot);
    shade.quad(M, [sp.P(s0, y0, -OUT), sp.P(s1, y0, -OUT), sp.P(s1, y1, -OUT), sp.P(s0, y1, -OUT)], [aBottom, aBottom, aTop, aTop]);
  };
  const wr = rng(6006);
  const FACES = ['front', 'back', 'left', 'right'];
  const SILL = colourOf(SILL_COLOUR), AC = colourOf(AC_COLOUR), WHITE = colourOf('#ffffff');

  // a body of walls: the lot's box from height y0 to y1 (above its base), half-sizes U and V, with its windows cut in.
  // opt.nU and opt.nV are the bays across its front and its sides (the balconies use the same grid).
  const body = (lot, U, V, y0, y1, kind, tint, rnd, opt) => {
    rnd = rnd || wr;
    const nU = (opt && opt.nU) || Math.max(1, Math.floor(2 * U / 3.6));
    const nV = (opt && opt.nV) || Math.max(1, Math.floor(2 * V / 3.6));
    const M = lotMatrix(lot), D = RECESS, col = colourOf(tint), S = skinOf(kind);
    const specs = FACES.map((f) => faceSpec(f, U, V, nU, nV));
    const holes = specs.map((sp) => holesOn(sp, y0, y1, rnd));
    specs.forEach((sp, i) => {
      for (const [a, b, c, d] of leftOver(sp.s0, sp.s1, y0, y1, holes[i])) {
        emitBox(S.B, M, boxBetween(sp, a, b, c, d, 0, D), y0, y1, col, S.style);
      }
      for (const h of holes[i]) {
        const mid = sp.P((h.a + h.b) / 2, (h.c + h.d) / 2, D);
        const glass = litWindow(lot, mid[0], mid[1], mid[2]) ? glassL : (h.dark ? glassB : glassA);
        glass.quad(M, [sp.P(h.a, h.c, D), sp.P(h.b, h.c, D), sp.P(h.b, h.d, D), sp.P(h.a, h.d, D)], sp.nrm,
          [[0, 0], [1, 0], [1, 1], [0, 1]], WHITE);
        // a stone sill out from the wall at the foot of the window
        emitBox(trim, M, boxBetween(sp, h.a - 0.12, h.b + 0.12, h.c - 0.12, h.c, -0.14, 0.02), -Infinity, Infinity, SILL, null);
        if (h.ac) emitBox(trim, M, boxBetween(sp, h.b - 0.95, h.b - 0.05, h.c - 0.78, h.c - 0.3, -0.5, 0.02), -Infinity, Infinity, AC, null);
        if (h.shutters) {
          const sc = colourOf(h.shutters);
          for (const s0 of [h.a - 0.42, h.b + 0.04]) {
            emitBox(trim, M, boxBetween(sp, s0, s0 + 0.38, h.c, h.d, -0.06, 0.02), -Infinity, Infinity, sc, null);
          }
        }
      }
    });
    if (y0 === 0) footShade(lot, U, V, M);
    cornerShade(lot, U, V, M, y0, y1);
    // the roof: a plain cap over the whole body
    S.B.quad(M, [[-U, y1, -V], [U, y1, -V], [U, y1, V], [-U, y1, V]], [0, 1, 0],
      [S.style.roof, S.style.roof, S.style.roof, S.style.roof], col);
  };

  const pictureA = windowPicture(FRAME_LIGHT), pictureB = windowPicture(FRAME_DARK);
  // lit windows: the same dark glass, with a warm glow that lighting.js turns up after dark
  const litMat = new THREE.MeshStandardMaterial({
    map: pictureB, roughness: 0.3, metalness: 0.05, emissive: 0xffb866, emissiveIntensity: 0, side: THREE.DoubleSide,
  });
  const glassMat = (picture) => new THREE.MeshStandardMaterial({
    map: picture, roughness: 0.2, metalness: 0.1, envMap: SKY_ENV.texture, envMapIntensity: 0.9, side: THREE.DoubleSide,
  });
  const build = (scene) => {
    const add = (geo, mat, shadow) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = shadow; m.receiveShadow = true; scene.add(m);
    };
    for (const kind of Object.keys(skins)) {
      const S = skins[kind];
      if (!S.B.idx.length) continue;
      add(S.B.geometry(), new THREE.MeshStandardMaterial({
        map: S.style.map, normalMap: S.style.normal, normalScale: new THREE.Vector2(1, 1),
        vertexColors: true, roughness: 0.85, side: THREE.DoubleSide,
      }), true);
    }
    if (trim.idx.length) add(trim.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide }), true);
    if (glassA.idx.length) add(glassA.geometry(), glassMat(pictureA), false);
    if (glassB.idx.length) add(glassB.geometry(), glassMat(pictureB), false);
    if (glassL.idx.length) add(glassL.geometry(), litMat, false);
    if (shade.idx.length) {
      const m = new THREE.Mesh(shade.geometry(), new THREE.MeshBasicMaterial({
        vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      }));
      m.receiveShadow = false; m.castShadow = false; scene.add(m);
    }
  };
  // the frame of a curtain wall: a dark mullion at each bay line and a fin at each floor line, out from the glass. They sit
  // where the painted mullions are, so the painted lines and the real ones agree.
  const frame = (lot, U, V, y0, y1) => {
    const M = lotMatrix(lot), MULL = colourOf('#2b333a'), FIN = colourOf('#6e7880');
    if (y0 === 0) footShade(lot, U, V, M);
    cornerShade(lot, U, V, M, y0, y1);
    for (const f of FACES) {
      const sp = faceSpec(f, U, V, 1, 1);
      const L = f === 'left' || f === 'right' ? V : U;          // the whole face, corner to corner
      sp.s0 = -L; sp.s1 = L;
      const stations = [];
      for (let s = -L; s <= L + 1e-6; s += BAY) stations.push(s);
      if (stations[stations.length - 1] < L - 0.5) stations.push(L);
      for (const s of stations) {
        emitBox(trim, M, boxBetween(sp, s - 0.06, s + 0.06, y0, y1, -0.14, 0.02), -Infinity, Infinity, MULL, null);
      }
      for (let y = y0 + FLOOR; y <= y1 + 1e-6; y += FLOOR) {
        emitBox(trim, M, boxBetween(sp, -L, L, y - 0.12, y + 0.12, -0.22, 0.02), -Infinity, Infinity, FIN, null);
      }
    }
  };
  return { body, frame, shadeFace, build, litMat };
}
