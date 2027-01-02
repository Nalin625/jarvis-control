// PBR materials for the supercars, using real-world values: a clear-coated paint, tinted glass, carbon-weave trim,
// brushed alloy rims and rubber tyres with a tread map. The lamps and tail lights are the ordinary cars' glowing ones.
import * as THREE from 'three';
import { treadNormal } from './surfaces.js';

// a normal map of a 2x2 carbon weave: each tile runs over then under, so the light catches the bundles
function carbonNormal() {
  const N = 128, cell = 16;
  const h = new Float32Array(N * N);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const fx = (x % cell) / cell, fy = (y % cell) / cell;
      const over = (Math.floor(x / (cell / 2)) + Math.floor(y / (cell / 2))) % 2 === 0;
      h[y * N + x] = over ? Math.sin(Math.PI * fx) : Math.sin(Math.PI * fy);
    }
  }
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const g = cv.getContext('2d');
  const img = g.createImageData(N, N);
  const at = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * 2.5, dy = (at(x, y + 1) - at(x, y - 1)) * 2.5;
      const len = Math.hypot(dx, dy, 1);
      const o = (y * N + x) * 4;
      img.data[o] = (-dx / len * 0.5 + 0.5) * 255;
      img.data[o + 1] = (-dy / len * 0.5 + 0.5) * 255;
      img.data[o + 2] = (1 / len * 0.5 + 0.5) * 255;
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

// rough streaks, as on a lathe-turned alloy face: the roughness changes a little across the spokes
function brushedRoughness() {
  const N = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const g = cv.getContext('2d');
  const img = g.createImageData(N, N);
  for (let y = 0; y < N; y++) {
    const streak = 0.5 + 0.5 * Math.sin(y * 1.7) * Math.sin(y * 0.37 + 1.3);
    for (let x = 0; x < N; x++) {
      const v = Math.round((0.22 + 0.16 * streak + (Math.random() - 0.5) * 0.04) * 255);
      const o = (y * N + x) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = v;
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// glass: a dark tint, very smooth, with a clear reflection (IOR 1.5)
export const superGlass = new THREE.MeshPhysicalMaterial({
  color: 0x0c1218, roughness: 0.03, metalness: 0, ior: 1.5, specularIntensity: 0.7,
  clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.2,
});

// tyres: rubber, matte, with a tread map
export const superTyre = new THREE.MeshStandardMaterial({
  color: 0x121315, roughness: 0.78, normalMap: treadNormal(), normalScale: new THREE.Vector2(0.6, 0.6),
});

// alloy rims: metal, brushed, with a clear lacquer over it
export const superRim = new THREE.MeshPhysicalMaterial({
  color: 0xc9ced6, metalness: 1, roughness: 0.32, roughnessMap: brushedRoughness(),
  clearcoat: 0.4, clearcoatRoughness: 0.1,
});

// carbon fibre trim: the splitter, diffuser, wing, intakes, calipers and mirrors
export const superTrim = new THREE.MeshPhysicalMaterial({
  color: 0x17181b, roughness: 0.42, normalMap: carbonNormal(), normalScale: new THREE.Vector2(0.4, 0.4),
  clearcoat: 0.8, clearcoatRoughness: 0.12,
});
