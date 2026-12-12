// The city: a 10 x 10 grid of blocks (600 m square). Road centre lines every 60 m, 12 m wide roads,
// sidewalks, buildings set back 10 m from each road centre, some parks, and a hospital in the middle block.
import * as THREE from 'three';

export const STEP = 60;          // distance between road centre lines
export const ROAD_HALF = 6;      // half the width of a road (12 m)
export const INSET = 10;         // buildings start this far from a road centre
export const EDGE = 296;         // invisible map edge (the player and cars are kept inside)
const K_MIN = -5, K_MAX = 5;     // road lines at x = k * STEP (and z = k * STEP)

export const HOSPITAL = { x: 30, z: 30, half: 10, h: 16 };
export const SPAWN = { x: 30, z: 46 };   // respawn point, just outside the hospital
export const HORIZON = 0xcfe6f2;         // the sky's horizon colour, also the fog colour

// Seeded random number generator, so the city is the same every time.
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Everything solid. Buildings are boxes {x0,x1,z0,z1,h} (h = top height). Trees are circles {x,z,r}.
export const solids = [];
export const trees = [];

const WALL_COLOURS = [0xf2ead8, 0xc9b99a, 0x9aa6b2, 0xb55a4a, 0xd9d2c3, 0xe3c383, 0x8fb3a8, 0xa7857a, 0x6f7f91];

// A tiling texture, drawn once on a canvas. rx, ry = how many times it repeats over a surface.
function tex(size, paint, rx = 1, ry = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// the same texture with its own repeat (shares the picture, so it is cheap)
function tiled(t, rx, ry) {
  const c = t.clone();
  c.repeat.set(rx, ry);
  c.needsUpdate = true;
  return c;
}
function speckle(ctx, size, r, base, amp, count) {
  for (let i = 0; i < count; i++) {
    const v = Math.round(base + (r() - 0.5) * amp);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(r() * size, r() * size, 2, 2);
  }
}

// Builds the city and adds it to the scene. Returns where the hospital and the respawn point are.
export function buildWorld(scene) {
  const rand = rng(20260612);
  const r2 = rng(99);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const addBox = (x0, x1, z0, z1, h, mat, shadow = true) => {
    const m = new THREE.Mesh(box, mat);
    m.scale.set(x1 - x0, h, z1 - z0);
    m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    m.castShadow = shadow; m.receiveShadow = true;
    scene.add(m);
    return m;
  };

  // textures: asphalt, sidewalk slabs, grass, and a building facade with windows
  const asphalt = tex(128, (g, s) => { g.fillStyle = '#4a4e55'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 80, 70, 1400); }, 1, 1);
  const slabs = tex(128, (g, s) => {
    g.fillStyle = '#bfc4c9'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 185, 40, 500);
    g.strokeStyle = '#9ba2a9'; g.lineWidth = 3;
    for (let k = 0; k <= s; k += s / 2) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, s); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(s, k); g.stroke(); }
  }, 1, 1);
  const grassT = tex(128, (g, s) => { g.fillStyle = '#4f8f4a'; g.fillRect(0, 0, s, s); speckle(g, s, r2, 110, 90, 1600); }, 1, 1);
  const facade = tex(128, (g, s) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#c9c9c9'; g.fillRect(0, s - 6, s, 6);                    // floor slab
    const x = 26, y = 22, w = 76, h = 62;
    const glass = g.createLinearGradient(0, y, 0, y + h);
    glass.addColorStop(0, '#3e5a72'); glass.addColorStop(1, '#16222e');
    g.fillStyle = '#e8e8e8'; g.fillRect(x - 4, y - 4, w + 8, h + 8);       // frame
    g.fillStyle = glass; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + 6, y + 4, 18, h - 8);   // reflection
    g.fillStyle = '#d9d9d9'; g.fillRect(x - 6, y + h + 4, w + 12, 4);       // sill
  }, 1, 1);
  const grassMat = new THREE.MeshStandardMaterial({ map: tiled(grassT, 60, 60), roughness: 1 });
  const ground = new THREE.MeshStandardMaterial({ map: tiled(slabs, 150, 150), roughness: 0.95 });
  const road = new THREE.MeshStandardMaterial({ map: tiled(asphalt, 60, 60), roughness: 0.9 });
  const paint = new THREE.MeshBasicMaterial({ color: 0xf2d24a });
  const bark = new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 1 });
  const leaves = [0x2f7d3a, 0x3d8a3f, 0x2a6e34].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.7 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd32f2f, roughness: 0.6 });
  const glassDark = new THREE.MeshStandardMaterial({ color: 0x2c4a5e, roughness: 0.2, metalness: 0.3 });

  // sidewalk floor and the roads
  const span = EDGE * 2 + 20;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(span, span), ground);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  for (let k = K_MIN; k <= K_MAX; k++) {
    const c = k * STEP;
    const across = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, span), road);
    across.rotation.x = -Math.PI / 2; across.position.set(c, 0.02, 0); across.receiveShadow = true; scene.add(across);
    const along = new THREE.Mesh(new THREE.PlaneGeometry(span, ROAD_HALF * 2), road);
    along.rotation.x = -Math.PI / 2; along.position.set(0, 0.02, c); along.receiveShadow = true; scene.add(along);
    // yellow centre lines
    const lineX = new THREE.Mesh(new THREE.PlaneGeometry(0.3, span), paint);
    lineX.rotation.x = -Math.PI / 2; lineX.position.set(c, 0.03, 0); scene.add(lineX);
    const lineZ = new THREE.Mesh(new THREE.PlaneGeometry(span, 0.3), paint);
    lineZ.rotation.x = -Math.PI / 2; lineZ.position.set(0, 0.03, c); scene.add(lineZ);
  }

  // kerbs: a raised edge on both sides of every road, broken at the crossings (one draw call for all)
  const kerbMat = new THREE.MeshStandardMaterial({ color: 0xd3d7db, roughness: 0.8 });
  const kerbList = [];
  for (let k = K_MIN; k <= K_MAX; k++) for (const sd of [-ROAD_HALF, ROAD_HALF]) {
    for (let j = K_MIN; j < K_MAX; j++) {
      const a = j * STEP + ROAD_HALF, b = (j + 1) * STEP - ROAD_HALF;
      kerbList.push([k * STEP + sd, (a + b) / 2, 0.3, b - a]);   // along z, beside the road
      kerbList.push([(a + b) / 2, k * STEP + sd, b - a, 0.3]);   // along x, beside the road
    }
  }
  const kerbMesh = new THREE.InstancedMesh(box, kerbMat, kerbList.length);
  const m4 = new THREE.Matrix4();
  kerbList.forEach(([x, z, sx, sz], n) => {
    m4.compose(new THREE.Vector3(x, 0.08, z), new THREE.Quaternion(), new THREE.Vector3(sx, 0.16, sz));
    kerbMesh.setMatrixAt(n, m4);
  });
  kerbMesh.castShadow = true; kerbMesh.receiveShadow = true;
  scene.add(kerbMesh);

  // street lamps on the sidewalk corners of every intersection (they block walkers and cars like trees do)
  const lampPts = [];
  for (let i = K_MIN; i <= K_MAX; i++) for (let j = K_MIN; j <= K_MAX; j++) for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = i * STEP + sx * 9.5, z = j * STEP + sz * 9.5;
    if (Math.abs(x) > EDGE - 4 || Math.abs(z) > EDGE - 4) continue;
    lampPts.push([x, z]);
    trees.push({ x, z, r: 0.25 });
  }
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 6, 8),
    new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.5, metalness: 0.6 }), lampPts.length);
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.18, 0.35),
    new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe9b0, emissiveIntensity: 0.4 }), lampPts.length);
  lampPts.forEach(([x, z], n) => {
    m4.makeTranslation(x, 3, z); poles.setMatrixAt(n, m4);
    m4.makeTranslation(x, 5.9, z); heads.setMatrixAt(n, m4);
  });
  poles.castShadow = true; heads.castShadow = true;
  scene.add(poles, heads);

  // blocks: i and j run from K_MIN to K_MAX - 1, so the block spans [i*STEP, (i+1)*STEP]
  for (let i = K_MIN; i < K_MAX; i++) {
    for (let j = K_MIN; j < K_MAX; j++) {
      const x0 = i * STEP + INSET, x1 = (i + 1) * STEP - INSET;
      const z0 = j * STEP + INSET, z1 = (j + 1) * STEP - INSET;
      if (i === 0 && j === 0) {
        // the hospital: white walls, a red cross, and a flat roof with a sign
        const hx0 = HOSPITAL.x - HOSPITAL.half, hz0 = HOSPITAL.z - HOSPITAL.half;
        const hs = HOSPITAL.half * 2;
        addBox(hx0, hx0 + hs, hz0, hz0 + hs, HOSPITAL.h, white);
        addBox(hx0 + 8, hx0 + 12, hz0 - 0.25, hz0 + 0.05, 3, redMat, false);   // red cross on the front
        addBox(hx0 + 9.2, hx0 + 10.8, hz0 - 0.3, hz0 + 0.1, 6, redMat, false);
        solids.push({ x0: hx0, x1: hx0 + hs, z0: hz0, z1: hz0 + hs, h: HOSPITAL.h });
        continue;
      }
      if (rand() < 0.17) {
        // park: grass and trees
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), grassMat);
        pg.rotation.x = -Math.PI / 2; pg.position.set((x0 + x1) / 2, 0.04, (z0 + z1) / 2);
        pg.receiveShadow = true; scene.add(pg);
        for (let t = 0; t < 7; t++) {
          const tx = x0 + 3 + rand() * (x1 - x0 - 6), tz = z0 + 3 + rand() * (z1 - z0 - 6);
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.6, 7), bark);
          trunk.position.set(tx, 1.3, tz); trunk.castShadow = true; scene.add(trunk);
          const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), leaves[Math.floor(rand() * leaves.length)]);
          crown.position.set(tx, 4.1, tz); crown.castShadow = true; crown.receiveShadow = true;
          crown.scale.y = 0.9; scene.add(crown);
          trees.push({ x: tx, z: tz, r: 0.5 });
        }
        continue;
      }
      // one or two buildings per block
      const parts = rand() < 0.5 ? [[x0, x1, z0, z1]] : (rand() < 0.5
        ? [[x0, x0 + (x1 - x0) / 2 - 2, z0, z1], [x0 + (x1 - x0) / 2 + 2, x1, z0, z1]]
        : [[x0, x1, z0, z0 + (z1 - z0) / 2 - 2], [x0, x1, z0 + (z1 - z0) / 2 + 2, z1]]);
      for (const [bx0, bx1, bz0, bz1] of parts) {
        const h = 8 + Math.floor(rand() * 9) * 4;          // 8 .. 40 m
        const colour = WALL_COLOURS[Math.floor(rand() * WALL_COLOURS.length)];
        // the window pattern repeats once per 3.5 m across and per 3.2 m of height
        const wallMat = new THREE.MeshStandardMaterial({
          map: tiled(facade, Math.max(1, (bx1 - bx0) / 3.5), Math.max(1, h / 3.2)),
          color: colour, roughness: 0.85,
        });
        addBox(bx0, bx1, bz0, bz1, h, wallMat);
        // a darker band along the top: a cornice
        addBox(bx0 - 0.3, bx1 + 0.3, bz0 - 0.3, bz1 + 0.3, 1.0, glassDark).position.y = h - 0.5;
        solids.push({ x0: bx0, x1: bx1, z0: bz0, z1: bz1, h });
      }
    }
  }
  return { hospital: HOSPITAL, spawn: SPAWN };
}

// The sky: a dome that goes from the horizon colour up to blue, with soft clouds. Keep it centred on the camera.
export function buildSky(scene) {
  const group = new THREE.Group();
  const geo = new THREE.SphereGeometry(900, 24, 16);
  const top = new THREE.Color(0x3f8fd6), horizon = new THREE.Color(HORIZON);
  const pos = geo.attributes.position, cols = [];
  for (let i = 0; i < pos.count; i++) {
    const t = Math.max(0, Math.min(1, pos.getY(i) / 900 * 2.2));
    const c = horizon.clone().lerp(top, t);
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const dome = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.renderOrder = -1;
  group.add(dome);

  // a cloud texture: soft white blobs on a transparent background
  const cc = document.createElement('canvas');
  cc.width = cc.height = 256;
  const g = cc.getContext('2d');
  const r = rng(5);
  for (let i = 0; i < 9; i++) {
    const x = 60 + r() * 136, y = 110 + (r() - 0.5) * 40, rad = 40 + r() * 40;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  }
  const cloudTex = new THREE.CanvasTexture(cc);
  cloudTex.colorSpace = THREE.SRGBColorSpace;
  const cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false });
  for (let i = 0; i < 14; i++) {
    const ang = r() * Math.PI * 2;
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(160 + r() * 120, 60 + r() * 40), cloudMat);
    cl.position.set(Math.cos(ang) * 620, 190 + r() * 110, Math.sin(ang) * 620);
    cl.lookAt(0, cl.position.y, 0);
    group.add(cl);
  }
  scene.add(group);
  return group;
}

// Pushes a circle (p.x, p.z, radius r) out of every solid it overlaps, when the solid is taller than feetY.
// Returns true if anything was pushed. Keeps the point inside the map.
export function pushOut(p, r, feetY) {
  let hit = false;
  for (const b of solids) {
    if (feetY >= b.h) continue;
    const cx = Math.max(b.x0, Math.min(p.x, b.x1));
    const cz = Math.max(b.z0, Math.min(p.z, b.z1));
    const dx = p.x - cx, dz = p.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    hit = true;
    if (d2 > 1e-9) {
      const d = Math.sqrt(d2), k = (r - d) / d;
      p.x += dx * k; p.z += dz * k;
    } else {
      // the centre is inside the box: leave by the nearest side
      const left = p.x - b.x0, right = b.x1 - p.x, back = p.z - b.z0, front = b.z1 - p.z;
      const m = Math.min(left, right, back, front);
      if (m === left) p.x = b.x0 - r;
      else if (m === right) p.x = b.x1 + r;
      else if (m === back) p.z = b.z0 - r;
      else p.z = b.z1 + r;
    }
  }
  for (const t of trees) {
    const dx = p.x - t.x, dz = p.z - t.z, min = t.r + r;
    const d2 = dx * dx + dz * dz;
    if (d2 >= min * min || d2 < 1e-9) continue;
    const d = Math.sqrt(d2), k = (min - d) / d;
    p.x += dx * k; p.z += dz * k;
    hit = true;
  }
  p.x = Math.max(-EDGE, Math.min(EDGE, p.x));
  p.z = Math.max(-EDGE, Math.min(EDGE, p.z));
  return hit;
}

// True when a point is on a road (inside a 12 m road strip). Used for AI and for traffic lanes.
export function onRoad(x, z) {
  const nx = Math.abs(((x % STEP) + STEP + STEP / 2) % STEP - STEP / 2);   // distance to nearest x-road
  const nz = Math.abs(((z % STEP) + STEP + STEP / 2) % STEP - STEP / 2);
  return nx < ROAD_HALF || nz < ROAD_HALF;
}
