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

function plasterCell(P, x, y, r) {
  const base = ['#e8e1d0', '#ddd4c0', '#efe9db', '#d6cdb9', '#e4d8c2'][Math.floor(r() * 5)];
  paint(P, x, y, C, C, base, 0.75);
  for (let k = 0; k < 2; k++) if (r() < 0.45) {                       // rain streaks running down from the top
    const sx = x + r() * (C - 14), sw = 5 + r() * 9;
    paint(P, sx, y, sw, C - 8, fade(P, y, C, 'rgba(70,60,44,0.22)', 'rgba(70,60,44,0)'), 0.75);
  }
  if (r() > 0.12) {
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

function brickCell(P, x, y, r) {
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
  if (r() > 0.1) {
    windowIn(P, x + (C - 46) / 2, y + 24, 46, 58, {
      frame: '#e6e1d6', stone: '#d9cfbd', glassTop: '#6f8797', glassBottom: '#263540',
      mullion: r() < 0.5, ac: r() < 0.1,
    });
  }
  ledge(P, x, y, '#c7bba6', '#ebe3d2');                                // a stone course at the floor line
}

function commercialCell(P, x, y, r) {
  paint(P, x, y, C, C, '#c4c9ce', 0.7);                                // pale precast concrete
  const gx = x + 9, gy = y + 8, gw = C - 18, gh = C - 36;
  paint(P, gx - 3, gy - 3, gw + 6, gh + 6, '#4a5258', 0.45);           // the steel frame
  paint(P, gx, gy, gw, gh, fade(P, gy, gh, '#a7c2d1', '#2a3d4c'), 0.2);   // the glass
  for (let k = 1; k < 3; k++) paint(P, gx + gw * k / 3 - 1.5, gy, 3, gh, '#4a5258', 0.4);
  paint(P, gx, gy + gh * 0.55, gw, 2, '#4a5258', 0.4);
  paint(P, gx, gy + gh + 4, gw, C - (gy + gh + 4) - 10, '#3e4850', 0.55);   // the spandrel panel under the glass
  ledge(P, x, y, '#9aa1a8', '#e3e6e9');
}

function colonialCell(P, x, y, r) {
  const base = ['#c8b898', '#b9a886', '#d4c4a3', '#bfae92'][Math.floor(r() * 4)];
  paint(P, x, y, C, C, base, 0.72);
  paint(P, x, y, C, 26, fade(P, y, 26, 'rgba(55,46,34,0.32)', 'rgba(55,46,34,0)'), 0.7);   // grime from the top
  if (r() < 0.35) paint(P, x + r() * C * 0.6, y + C * 0.5 + r() * C * 0.3, 12 + r() * 18, 10 + r() * 12, 'rgba(80,95,80,0.28)', 0.6);
  if (r() < 0.3) paint(P, x + r() * C * 0.7, y + r() * C * 0.5, 10 + r() * 16, 8 + r() * 14, '#9b8a70', 0.5);   // plaster off
  if (r() > 0.1) {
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
