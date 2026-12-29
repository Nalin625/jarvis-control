// A distant skyline: a ring of towers and blocks just beyond the city's edge, so the city ends in more city instead of the
// green plain. Towers have crowns, spires and, on some, blue glass. Each kind is one InstancedMesh, so the whole ring is a
// few draw calls. The fog softens it into the horizon haze, and the sun and the hemisphere light darken it at night.
// The positions come from a seeded random source, so the skyline is the same every time.
import * as THREE from 'three';
import { rng } from './world.js';
import { groundY } from './layout.js';

const COUNT = 260;                 // how many blocks round the ring
const PALETTE = [0xb7b0a3, 0xa7a194, 0xc4bfb3, 0x9ea0a1, 0xb49f84, 0x8d98a1, 0xd2cabb, 0x7f8891, 0xa8b2b8];

// A window grid on a block's faces: far away it reads as lit glass rather than flat colour.
function gridTexture(base, line) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = line;
  for (let y = 4; y < 64; y += 8) for (let x = 3; x < 64; x += 8) g.fillRect(x, y, 4, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildSkyline(scene) {
  const r = rng(90817);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const blocks = [];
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
    const turn = -ang + (r() - 0.5) * 0.4;
    const colour = PALETTE[Math.floor(r() * PALETTE.length)];
    // the detail comes after the blocks, so their places and colours stay as they were
    const glassy = h > 40 && r() < 0.35;
    const crown = h > 25 && r() < 0.45, spire = h > 60 && r() < 0.5;
    const ch = 3 + r() * 5, sh = 8 + r() * 14;
    blocks.push({ x, z, w, d, h, turn, colour, glassy, crown, spire, ch, sh, base: groundY(x, z) - 1 });
  }

  // standard (PBR) materials, like the rest of the city, so the towers take the same light and channels
  const concrete = new THREE.MeshStandardMaterial({ map: gridTexture('#ffffff', 'rgba(40,56,72,0.55)'), roughness: 0.85, fog: true });
  const glass = new THREE.MeshStandardMaterial({ map: gridTexture('#6f96ad', 'rgba(205,225,235,0.55)'), roughness: 0.3, metalness: 0.2, fog: true });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c5, roughness: 0.8, fog: true });
  const spireMat = new THREE.MeshStandardMaterial({ color: 0x59606a, roughness: 0.5, metalness: 0.4, fog: true });
  const q = new THREE.Quaternion(), m = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0);
  // one InstancedMesh for a list of blocks: pose gives each one's centre and size, colour (optional) its tint
  const instanced = (list, material, pose, colour, name) => {
    if (!list.length) return null;
    const mesh = new THREE.InstancedMesh(box, material, list.length);
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    list.forEach((b, n) => {
      const [p, s] = pose(b);
      q.setFromAxisAngle(up, b.turn);
      m.compose(p, q, s);
      mesh.setMatrixAt(n, m);
      if (colour) mesh.setColorAt(n, new THREE.Color(colour(b)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
    return mesh;
  };
  const V3 = THREE.Vector3;
  instanced(blocks.filter((b) => !b.glassy), concrete,
    (b) => [new V3(b.x, b.base + b.h / 2, b.z), new V3(b.w, b.h, b.d)], (b) => b.colour, 'skyline');
  instanced(blocks.filter((b) => b.glassy), glass,
    (b) => [new V3(b.x, b.base + b.h / 2, b.z), new V3(b.w, b.h, b.d)], null, 'skyline-glass');
  instanced(blocks.filter((b) => b.crown), crownMat,
    (b) => [new V3(b.x, b.base + b.h + b.ch / 2, b.z), new V3(b.w * 0.6, b.ch, b.d * 0.6)], null, 'skyline-crown');
  instanced(blocks.filter((b) => b.spire), spireMat,
    (b) => [new V3(b.x, b.base + b.h + (b.crown ? b.ch : 0) + b.sh / 2, b.z), new V3(0.5, b.sh, 0.5)], null, 'skyline-spire');
  return scene.getObjectByName('skyline');
}
