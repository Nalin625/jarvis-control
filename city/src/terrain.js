// High-resolution texture for the roads: asphalt, painted at 1024 px on canvases (no image files). Three pictures come from
// the same painting: the colour, the normal map (the lighter stones stand higher, so they show as bumps) and the roughness
// map (wet oil is smooth). Every picture tiles, so it repeats without seams. (The ground and the lawns are terrainmat.js.)
import * as THREE from 'three';

const S = 1024;   // the colour, roughness and their canvases
const N = 512;    // the normal map (bumps need less detail than the colour)

function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function canvas() {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  return c;
}
// a mark at (x, y), drawn again across the edges where it reaches past them, so the picture tiles
function wrapped(x, y, r, draw) {
  const xs = [x], ys = [y];
  if (x - r < 0) xs.push(x + S);
  if (x + r > S) xs.push(x - S);
  if (y - r < 0) ys.push(y + S);
  if (y + r > S) ys.push(y - S);
  for (const xx of xs) for (const yy of ys) draw(xx, yy);
}
const rgba = (c, a) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;
// a soft patch of colour
function blotch(g, x, y, r, c, a) {
  wrapped(x, y, r, (px, py) => {
    const grd = g.createRadialGradient(px, py, 0, px, py, r);
    grd.addColorStop(0, rgba(c, a));
    grd.addColorStop(1, rgba(c, 0));
    g.fillStyle = grd;
    g.fillRect(px - r, py - r, r * 2, r * 2);
  });
}
// the heights, read from the colour picture's lightness at N px
function heightsOf(canvas) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d');
  g.drawImage(canvas, 0, 0, N, N);
  const d = g.getImageData(0, 0, N, N).data, H = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) H[i] = (0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2]) / 255;
  return H;
}
// the normal map: each pixel faces the way the heights slope there (the same method as surfaces.js)
function normalOf(H, strength) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d'), img = g.createImageData(N, N);
  const at = (x, y) => H[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const nx = -(at(x + 1, y) - at(x - 1, y)) * strength;
    const ny = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(nx, ny, 1), i = (y * N + x) * 4;
    img.data[i] = ((nx / l) * 0.5 + 0.5) * 255;
    img.data[i + 1] = ((ny / l) * 0.5 + 0.5) * 255;
    img.data[i + 2] = ((1 / l) * 0.5 + 0.5) * 255;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

// asphalt: a dark stone surface, with light and dark stones and a few oil stains
function asphaltPaint(g, gr) {
  const r = rng(41);
  g.fillStyle = 'rgb(74,78,85)';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 70; i++) blotch(g, r() * S, r() * S, 40 + r() * 140, r() < 0.5 ? [40, 43, 48] : [100, 104, 110], 0.18 + r() * 0.12);
  const oil = [];
  for (let i = 0; i < 12; i++) {
    const x = r() * S, y = r() * S, rad = 30 + r() * 50;
    oil.push([x, y, rad]);
    blotch(g, x, y, rad, [22, 24, 28], 0.5);   // oil
  }
  for (let i = 0; i < 3500; i++) {                 // finer, fewer stones: a grit, not spots
    const v = 70 + r() * 45, rad = 0.8 + r() * 1.6;
    g.fillStyle = `rgb(${v},${v},${v})`;
    wrapped(r() * S, r() * S, rad, (x, y) => { g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill(); });
  }
  // roughness (0.88 on the road): the oil is wet and smooth, and each stone differs a little
  gr.fillStyle = 'rgb(224,224,224)';
  gr.fillRect(0, 0, S, S);
  for (const [x, y, rad] of oil) blotch(gr, x, y, rad * 1.5, [90, 90, 90], 0.9);
  for (let i = 0; i < 4000; i++) {
    const v = 200 + r() * 55;
    gr.fillStyle = `rgb(${v},${v},${v})`;
    wrapped(r() * S, r() * S, 2, (x, y) => gr.fillRect(x - 1.5, y - 1.5, 3, 3));
  }
}

const PAINTERS = {
  asphalt: [asphaltPaint, 4],
};

// the colour, normal and roughness maps of one kind of surface, repeated rx by ry over its surface
export function groundMaps(kind, rx, ry) {
  const [draw, strength] = PAINTERS[kind];
  const colour = canvas(), rough = canvas();
  draw(colour.getContext('2d'), rough.getContext('2d'));
  const map = new THREE.CanvasTexture(colour);
  map.colorSpace = THREE.SRGBColorSpace;
  const normalMap = new THREE.CanvasTexture(normalOf(heightsOf(colour), strength));
  const roughnessMap = new THREE.CanvasTexture(rough);   // the data is read from the green channel, so it stays linear
  for (const t of [map, normalMap, roughnessMap]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 16;   // the road is seen at a shallow angle: anisotropic filtering keeps it sharp (three.js caps it at the GPU's maximum)
  }
  return { map, normalMap, roughnessMap };
}
