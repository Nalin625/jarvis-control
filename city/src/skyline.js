// A distant skyline: a ring of towers and blocks just beyond the city's edge, so the city ends in more city instead of the
// green plain. It is one InstancedMesh (one draw call). The fog softens it into the horizon haze, and the sun and the
// hemisphere light darken it at night like everything else. The positions come from a seeded random source, so the
// skyline is the same every time.
import * as THREE from 'three';
import { rng } from './world.js';
import { groundY } from './layout.js';

const COUNT = 260;                 // how many blocks round the ring
const PALETTE = [0xb7b0a3, 0xa7a194, 0xc4bfb3, 0x9ea0a1, 0xb49f84, 0x8d98a1, 0xd2cabb, 0x7f8891, 0xa8b2b8];

// A window grid, stretched over each block's faces. Far away it reads as lit glass rather than flat colour.
function windowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(40,56,72,0.55)';
  for (let y = 4; y < 64; y += 8) for (let x = 3; x < 64; x += 8) g.fillRect(x, y, 4, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildSkyline(scene) {
  const r = rng(90817);
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshLambertMaterial({ map: windowTexture(), fog: true });
  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  mesh.name = 'skyline';
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const col = new THREE.Color();
  for (let i = 0; i < COUNT; i++) {
    // the ring goes round the whole city, a little irregular, a little further out on some sides
    const ang = (i / COUNT) * Math.PI * 2 + (r() - 0.5) * 0.03;
    const dist = 465 + r() * 70 + 12 * Math.sin(ang * 3);
    const x = Math.cos(ang) * dist, z = Math.sin(ang) * dist;
    const w = 16 + r() * 30, d = 14 + r() * 26;
    // most blocks are low, a few are mid-height, and a handful of towers stand up above the rest
    let h = 12 + r() * r() * 60;
    if (r() < 0.12) h = 60 + r() * 50;
    if (r() < 0.03) h = 120 + r() * 60;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -ang + (r() - 0.5) * 0.4);
    p.set(x, groundY(x, z) - 1 + h / 2, z);
    s.set(w, h, d);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
    col.set(PALETTE[Math.floor(r() * PALETTE.length)]);
    mesh.setColorAt(i, col);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);
  return mesh;
}
