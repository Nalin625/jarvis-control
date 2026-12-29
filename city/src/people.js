// People on foot: civilians and the four photo friends. They walk the pavements along the road graph (set in from each road's edge),
// flee when shot at or when a crime happens near them, and come back after a while somewhere else.
import * as THREE from 'three';
import { pushOut, rng, WORLD, EDGE } from './world.js';
import { groundY } from './layout.js';
import { blocked } from './vehicles.js';
import { fabric, fabricNormal, applyPbr } from './surfaces.js';
import { sharedGeometry } from './meshes/decode.js';
import { contactBlob } from './contact.js';

const SIDEWALK_GAP = 2;              // a walker's line is this far beyond the road's edge
const CIVILIANS = 20;
const WALK = 1.9, FLEE = 6.2;
const HP = 60, FRIEND_HP = 100;
const SHIRTS = [0xc0392b, 0x2980b9, 0x27ae60, 0xf1c40f, 0x8e44ad, 0xecf0f1, 0x34495e, 0xe67e22];
const PANTS = [0x2c3e50, 0x7f8c8d, 0x1e272e, 0x5d4037, 0x3949ab];
const SKINS = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac];

// Each friend has a face (`head`: the real width, height, jaw, chin, nose and brow, in metres), a body (`build`, in
// metres) and clothes, all matched to their photo. The photo is put on the front of a 3D head with that shape, so
// the face has depth and turns with them, instead of sitting on a flat disc.
const HEAD_DEF = { w: 0.1, hgt: 0.125, d: 0.1, jaw: 0.2, chin: 0.02, nose: 0.02, brow: 0.01, face: { ve: 0.53, vc: 0.9, vch: 0.17, ucx: 0.5 }, hl: 0.05 };
const BUILD_DEF = { shoulder: 0.15, chest: 0.155, waist: 0.13, hip: 0.15, thigh: 0.072, arm: 0.046, depth: 0.7 };
const UV_U = 0.3;   // across the front of the head, the photo's middle third; its edges fade to skin

// The four friends, dressed and built like the photos.
//   [1] B2: slim and tall, round face, short curly hair, grey tee, dark jeans
//   [2] PARI: slim and tall, long oval face, long dark hair, long red sequin gown
//   [3] SITARA: fuller build, round face, long curly hair, brown ribbed mini dress
//   [4] RUDRANSH: slim and athletic, narrow face, short hair, grey overshirt over a white tee, blue jeans
const FRIEND_LOOK = {
  1: { shirt: 0x8c9ca6, pants: 0x2b3442, skin: 0x6b4330, hair: 0x140e0c, hairStyle: 'curly', sleeve: 'short',
    head: { w: 0.098, hgt: 0.127, d: 0.1, jaw: 0.16, chin: 0.02, nose: 0.02, brow: 0.012, face: { ve: 0.52, vc: 0.93, vch: 0.12, ucx: 0.43 }, hl: 0.05 },
    build: { shoulder: 0.15, chest: 0.145, waist: 0.12, hip: 0.14, thigh: 0.066, arm: 0.042, depth: 0.62 } },
  2: { shirt: 0x8e1b2c, pants: 0x8e1b2c, skin: 0xd9a07a, hair: 0x141010, hairStyle: 'long', dress: 'gown', sleeve: 'short',
    head: { w: 0.092, hgt: 0.131, d: 0.096, jaw: 0.3, chin: 0.04, nose: 0.02, brow: 0.008, face: { ve: 0.46, vc: 0.9, vch: 0.13, ucx: 0.5 }, hl: 0.07 },
    build: { shoulder: 0.14, chest: 0.14, waist: 0.105, hip: 0.145, thigh: 0.062, arm: 0.038, depth: 0.6 } },
  3: { shirt: 0x5a2c22, pants: 0x5a2c22, skin: 0x9c6a4f, hair: 0x0d0a0a, hairStyle: 'longCurly', dress: 'mini', sleeve: 'short',
    head: { w: 0.108, hgt: 0.126, d: 0.104, jaw: 0.14, chin: 0.02, nose: 0.03, brow: 0.015, face: { ve: 0.52, vc: 0.86, vch: 0.2, ucx: 0.44 }, hl: 0.05 },
    build: { shoulder: 0.17, chest: 0.18, waist: 0.16, hip: 0.2, thigh: 0.082, arm: 0.05, depth: 0.8 } },
  4: { shirt: 0xf0efea, pants: 0x2f5f9e, skin: 0xc98f6b, hair: 0x141414, hairStyle: 'short', jacket: 0xbfbcb4, sleeve: 'long',
    head: { w: 0.1, hgt: 0.13, d: 0.1, jaw: 0.3, chin: 0.04, nose: 0.03, brow: 0.018, face: { ve: 0.77, vc: 0.94, vch: 0.3, ucx: 0.3 }, hl: 0.075 },
    build: { shoulder: 0.165, chest: 0.155, waist: 0.125, hip: 0.15, thigh: 0.072, arm: 0.046, depth: 0.66 } },
};
const HAIRS = [0x1b1b1b, 0x3b2a1c, 0x7a5a36, 0x2a2a2a, 0xb8860b];

// Reshapes a unit sphere into a head: a tapering jaw, a chin, a nose and a brow, at the given size. `grow` scales the
// whole thing (for hair). `hairline` (above 0) pulls the front-low part in, so hair leaves the forehead bare.
function deform(p, h, grow, hairline = 0) {
  const gauss = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const low = Math.max(0, -y);
    const taper = 1 - h.jaw * low * low;
    let X = x * h.w * grow * taper;
    let Y = y * h.hgt * grow;
    let Z = z * h.d * grow * (1 - 0.4 * h.jaw * low * low);
    if (z > 0) {
      Z += z * (h.chin * gauss(x, y, 0, -0.85, 0.35, 0.22) + h.nose * gauss(x, y, 0, -0.15, 0.12, 0.3)
        + h.brow * gauss(x, y, 0, 0.3, 0.5, 0.12));
    }
    // the hair's edge over the forehead sinks gently into the skull (no hard ledge); higher at the temples
    if (hairline && Z > 0.02) {
      const edge = hairline * (1 + 0.5 * x * x);
      const t = Math.min(1, Math.max(0, (Y - (edge - 0.03)) / 0.05));
      const k = 0.9 + 0.1 * t;
      X *= k; Y *= k; Z *= k;
    }
    p.setXYZ(i, X, Y, Z);
  }
  p.needsUpdate = true;
}

// Where the photo's point of height v sits on the head: the eyes (ny 0.05) are pinned to the photo's eyes, the crown
// to the top of the skull and the chin to the bottom, so each person's features land in the right place.
function photoV(ny, f) {
  return ny >= 0.05 ? f.ve + (f.vc - f.ve) * (ny - 0.05) / 0.95 : f.ve + (f.ve - f.vch) * (ny - 0.05) / 1.05;
}

// The head: a 3D shape with the photo on its front. UVs come from the front of the sphere, so the photo lines up
// with the face; the back and sides take the photo's skin-coloured edge.
function headGeometry(h) {
  const geo = new THREE.SphereGeometry(1, 84, 56);
  const p = geo.attributes.position;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const nx = p.getX(i), ny = p.getY(i), nz = p.getZ(i);
    if (nz > -0.02) { uv[2 * i] = h.face.ucx + UV_U * nx; uv[2 * i + 1] = photoV(ny, h.face); }
    else { uv[2 * i] = nx < 0 ? 0.02 : 0.98; uv[2 * i + 1] = 0.5; }
  }
  deform(p, h, 1);
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

// The face texture: the photo cut to an oval and faded into the skin colour at its edges. Until the photo loads,
// (or with no photo) a drawn face: two eyes and a mouth on the skin colour.
function faceTexture(photo, skinHex, S) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const skin = '#' + skinHex.toString(16).padStart(6, '0');
  const drawn = () => {
    g.fillStyle = skin; g.fillRect(0, 0, S, S);
    const X = (u) => u * S, Y = (v) => (1 - v) * S;   // texture v runs up the image
    g.fillStyle = '#1b1b1b';
    for (const u of [0.38, 0.62]) { g.beginPath(); g.ellipse(X(u), Y(0.53), S * 0.04, S * 0.025, 0, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#7a2e2e'; g.lineWidth = S * 0.03; g.lineCap = 'round';
    g.beginPath(); g.arc(X(0.5), Y(0.36), S * 0.1, 0.25, Math.PI - 0.25); g.stroke();
    tex.needsUpdate = true;
  };
  drawn();
  if (photo) {
    const img = new Image();
    img.onload = () => {
      g.fillStyle = skin; g.fillRect(0, 0, S, S);
      const t = document.createElement('canvas');
      t.width = t.height = S;
      const tg = t.getContext('2d');
      tg.drawImage(img, 0, 0, S, S);
      tg.globalCompositeOperation = 'destination-in';
      const grd = tg.createRadialGradient(S / 2, S / 2, S * 0.27, S / 2, S / 2, S * 0.45);
      grd.addColorStop(0, 'rgba(0,0,0,1)'); grd.addColorStop(0.6, 'rgba(0,0,0,0.85)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
      tg.fillStyle = grd; tg.fillRect(0, 0, S, S);
      g.drawImage(t, 0, 0);
      tex.needsUpdate = true;
    };
    img.onerror = () => {};   // keep the drawn face
    img.src = photo;
  }
  return tex;
}

// The trunk's side profile: radius by height, for hips, waist, chest and shoulders.
function trunkPoints(b) {
  const s = b.shoulder, c = b.chest, wa = b.waist, hp = b.hip;
  return [[0, 0.93], [hp, 0.93], [hp * 1.03, 0.99], [wa, 1.07], [wa * 0.98, 1.13], [c, 1.24], [c * 1.02, 1.33],
    [s, 1.42], [s * 0.6, 1.49], [0, 1.5]].map(([r, y]) => new THREE.Vector2(r, y));
}

// A person standing, with the face towards local +z, feet on the floor. The limbs hang from hip and shoulder pivots,
// so they swing from the joint. look: { shirt, pants, skin, hair, hairStyle ('short', 'curly', 'long', 'longCurly'),
// sleeve ('short' or 'long'), dress ('mini' or 'gown'), jacket, head, build }. photo: a face photo, or null.
export function makeHuman(look, photo = null) {
  const h = { ...HEAD_DEF, ...look.head };
  const b = { ...BUILD_DEF, ...look.build };
  const style = look.hairStyle || (look.long ? (look.curly ? 'longCurly' : 'long') : (look.curly ? 'curly' : 'short'));
  const g = new THREE.Group();
  const std = (c, rough = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: rough });
  const cloth = (c) => new THREE.MeshStandardMaterial({ color: c, map: fabric(), normalMap: fabricNormal(),
    normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.85 });   // woven clothes, with the weave in relief
  const mesh = (geo, m, parent, x, y, z) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    (parent || g).add(o);
    return o;
  };
  const ell = (r, m, x, y, z, sx, sy, sz, parent) => {
    const o = mesh(new THREE.SphereGeometry(r, 28, 20), m, parent, x, y, z);
    o.scale.set(sx, sy, sz);
    return o;
  };
  const cap = (r, len, m, x, y, z, parent) => mesh(new THREE.CapsuleGeometry(r, len, 8, 24), m, parent, x, y, z);

  const skin = std(look.skin), shirt = cloth(look.shirt), pants = cloth(look.pants);
  const hair = std(look.hair, 0.55), shoe = std(0x1d1d1d, 0.5);
  const sleeve = look.jacket !== undefined ? cloth(look.jacket) : shirt;

  // legs: a pivot at each hip. A gown hides the legs; a mini dress shows them as skin.
  const hipX = b.hip * 0.6;
  const hipL = new THREE.Group(), hipR = new THREE.Group();
  hipL.position.set(-hipX, 0.92, 0); hipR.position.set(hipX, 0.92, 0);
  g.add(hipL, hipR);
  // the legs and shoes are Blender shapes from the hip pivot down (meshes/generated.js); the thigh's width follows b.thigh
  const legK = b.thigh / 0.072;
  if (look.dress !== 'gown') {
    const legs = look.dress === 'mini' ? skin : pants;
    for (const hip of [hipL, hipR]) mesh(sharedGeometry('leg'), legs, hip, 0, 0, 0).scale.set(legK, 1, legK);
  }
  for (const hip of [hipL, hipR]) mesh(sharedGeometry('shoe'), shoe, hip, 0, 0, 0);

  // trunk: one smooth lathe with a waist, squashed front to back, so it is not round
  if (!look.dress) ell(b.hip * 1.02, pants, 0, 0.9, 0, 1, 0.75, b.depth * 0.9);   // trousers cover the hip joints
  mesh(new THREE.LatheGeometry(trunkPoints(b), 40), shirt, null, 0, 0, 0).scale.z = b.depth;
  if (look.jacket !== undefined) {
    const jp = trunkPoints(b).slice(1, -2).map((v) => new THREE.Vector2(v.x * 1.07 + 0.01, v.y));
    mesh(new THREE.LatheGeometry(jp, 40), sleeve, null, 0, 0, 0).scale.z = b.depth * 1.06;
  }
  mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.12, 24), skin, null, 0, 1.56, 0);   // neck

  // dresses: a cone from the waist down, sized to the hips
  const f = b.hip / 0.15;
  const dressMat = new THREE.MeshStandardMaterial({ color: look.shirt, map: fabric(), normalMap: fabricNormal(),
    normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.75, side: THREE.DoubleSide });
  if (look.dress === 'mini') {
    const pts = [[0.15, 0.98], [0.19, 0.9], [0.23, 0.74], [0.26, 0.6]].map(([r, y]) => new THREE.Vector2(r * f, y));
    mesh(new THREE.LatheGeometry(pts, 40), dressMat, null, 0, 0, 0).scale.z = b.depth * 1.02;
  } else if (look.dress === 'gown') {
    const pts = [[0.15, 0.98], [0.19, 0.9], [0.2, 0.8], [0.25, 0.55], [0.31, 0.3], [0.36, 0.1], [0.37, 0.05]]
      .map(([r, y]) => new THREE.Vector2(r * f, y));
    mesh(new THREE.LatheGeometry(pts, 40), dressMat, null, 0, 0, 0).scale.z = b.depth * 1.02;
  }

  // the head: the 3D shape with the photo on its front, ears, and hair
  const headG = new THREE.Group();
  headG.position.set(0, 1.68, 0);
  g.add(headG);
  // the face is lit by the sun and the room, but not washed out by its reflections, so the photo keeps its colours
  const headMat = new THREE.MeshStandardMaterial({ map: faceTexture(photo, look.skin, photo ? 512 : 256), roughness: 0.85, envMapIntensity: 0.3 });
  const headMesh = new THREE.Mesh(headGeometry(h), headMat);
  headMesh.castShadow = true;
  headG.add(headMesh);
  ell(0.026, skin, -h.w - 0.002, 0, 0, 0.5, 1, 0.8, headG);
  ell(0.026, skin, h.w + 0.002, 0, 0, 0.5, 1, 0.8, headG);

  // hair: a cap fitted to the skull, with curls or long hair as the style asks
  const shell = new THREE.SphereGeometry(1, 72, 48, 0, Math.PI * 2, 0, Math.PI * 0.62);
  deform(shell.attributes.position, h, 1.07, h.hl);
  shell.computeVertexNormals();
  const cap0 = new THREE.Mesh(shell, hair);
  cap0.castShadow = true;
  headG.add(cap0);
  if (style === 'curly' || style === 'longCurly') {
    // curls sit on the skull over the top and back (a golden-angle spread), not over the forehead
    const N = 34, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const a = 0.3 + (i / N) * 1.85;             // polar angle from the top of the head, down the back
      const t = i * golden;
      const dx = Math.sin(a) * Math.cos(t), dy = Math.cos(a), dz = Math.sin(a) * Math.sin(t);
      if (dz > 0.15 && dy < 0.7) continue;     // nothing over the forehead, eyes or cheeks
      mesh(new THREE.SphereGeometry(0.028 + 0.005 * (i % 3), 20, 14), hair, headG,
        dx * h.w * 1.1, dy * h.hgt * 1.08, dz * h.d * 1.1);
    }
  }
  if (style === 'long') cap(0.072, 0.5, hair, 0, -0.3, -0.1, headG);
  if (style === 'longCurly') {
    // long curls falling down the back, in two columns
    for (let k = 0; k < 9; k++) for (const side of [-1, 1]) {
      mesh(new THREE.SphereGeometry(0.046, 20, 14), hair, headG, side * 0.07, -0.08 - k * 0.042, -0.1 - (k % 2) * 0.02);
    }
  }

  // arms: pivots at the shoulders. Short sleeves show the forearm as skin; long sleeves cover it.
  const armX = b.shoulder + 0.035;
  const shL = new THREE.Group(), shR = new THREE.Group();
  shL.position.set(-armX, 1.42, 0); shR.position.set(armX, 1.42, 0);
  g.add(shL, shR);
  // long sleeves and hands are Blender shapes from the shoulder pivot down, the width following b.arm; short sleeves keep
  // their capsules (and the shoulder ball that goes with them)
  const armK = b.arm / 0.046;
  for (const sh of [shL, shR]) {
    if (look.sleeve === 'short') {
      ell(b.arm + 0.012, sleeve, 0, 0, 0, 1, 1, 1, sh);
      cap(b.arm + 0.012, 0.12, sleeve, 0, -0.1, 0, sh);
      cap(b.arm, 0.3, skin, 0, -0.31, 0, sh);
      ell(b.arm + 0.004, skin, 0, -0.52, 0.01, 0.85, 1.1, 0.7, sh);   // hand
    } else {
      mesh(sharedGeometry('sleeve'), sleeve, sh, 0, 0, 0).scale.set(armK, 1, armK);
      mesh(sharedGeometry('hand'), skin, sh, 0, 0, 0).scale.set(armK, 1, armK);
    }
  }

  g.userData = { legL: hipL, legR: hipR, armL: shL, armR: shR, head: headG };
  applyPbr(g);   // the skin, hair and any parts without their own channels (surfaces.js)
  g.add(contactBlob(0.8, 0.6));   // the soft shade under the feet, where the figure meets the ground (contact.js)
  return g;
}

export function createPeople(scene, faces, names) {
  const rand = rng(777);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const list = [];

  // a walker on the pavement beside road piece pc: at arc length s, on `side` (-1 or 1) of the road centre
  function walkerAt(pc, s, side, dir) {
    const q = WORLD.L.pointOn(pc, s);
    const off = side * (pc.w / 2 + SIDEWALK_GAP);
    return { x: q.x - q.tz * off, z: q.z + q.tx * off, pc, s, side, dir };
  }

  // a random spot on a pavement, at least `far` metres from (px, pz)
  function spot(px, pz, far) {
    const L = WORLD.L;
    for (let t = 0; t < 40; t++) {
      const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
      const s = rand() * pc.len;
      const q = L.pointOn(pc, s);
      if (Math.hypot(q.x - px, q.z - pz) >= far) return walkerAt(pc, s, rand() < 0.5 ? -1 : 1, rand() < 0.5 ? -1 : 1);
    }
    return walkerAt(L.pieces[0], 0, 1, 1);
  }

  // a walker moves `dist` metres along their road; at a junction they take a random way on
  function walkOn(p, dist) {
    p.s += p.dir * dist;
    if (p.s < 0 || p.s > p.pc.len) {
      const end = p.s > p.pc.len ? 1 : -1;
      const over = end > 0 ? p.s - p.pc.len : -p.s;
      const nx = WORLD.L.next(p.pc, end, rand);
      p.pc = nx.piece; p.dir = nx.dir;
      p.s = nx.dir > 0 ? over : nx.piece.len - over;
    }
    p.s = Math.max(0, Math.min(p.pc.len, p.s));
    const w = walkerAt(p.pc, p.s, p.side, p.dir);
    p.x = w.x; p.z = w.z;
  }

  function place(p, s) {
    p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
    p.hp = p.friend ? FRIEND_HP : HP;
    p.alive = true; p.state = 'walk'; p.timer = 8 + rand() * 12; p.fall = 0;
    p.root.visible = true; p.root.rotation.x = 0;
    p.root.position.set(p.x, groundY(p.x, p.z), p.z);
  }

  // a spot 'min'..'max' metres from (px, pz), on a pavement, with a clear line to them
  function nearSpot(px, pz, min, max) {
    const L = WORLD.L;
    for (let t = 0; t < 60; t++) {
      const ang = rand() * Math.PI * 2, r = min + rand() * (max - min);
      const near = L.nearestRoad(px + Math.cos(ang) * r, pz + Math.sin(ang) * r);
      if (!near) continue;
      const s = walkerAt(near.piece, near.s, rand() < 0.5 ? -1 : 1, rand() < 0.5 ? -1 : 1);
      if (!L.inside(s.x, s.z, 3)) continue;
      const d = Math.hypot(s.x - px, s.z - pz);
      if (d >= min && d <= max && !blocked(s.x, s.z, px, pz)) return s;
    }
    return spot(px, pz, min);
  }

  function addPerson(i, friend) {
    const skin = pick(SKINS);
    const photo = friend ? faces[i] : null;
    // civilians: a random build and hair within the range of the city's people
    const r = rand();
    const look = friend ? FRIEND_LOOK[i] : { shirt: pick(SHIRTS), pants: pick(PANTS), skin, hair: pick(HAIRS),
      hairStyle: r < 0.3 ? 'long' : r < 0.55 ? 'curly' : 'short', sleeve: rand() < 0.5 ? 'short' : 'long',
      build: { shoulder: 0.13 + rand() * 0.04, chest: 0.135 + rand() * 0.04, waist: 0.1 + rand() * 0.04,
        hip: 0.13 + rand() * 0.04, thigh: 0.06 + rand() * 0.02, arm: 0.04 + rand() * 0.01, depth: 0.6 + rand() * 0.15 } };
    const root = makeHuman(look, photo);
    if (!friend) root.scale.setScalar(0.9 + rand() * 0.12);   // civilians are 1.63 to 1.85 m
    scene.add(root);
    const p = { root, friend, idx: i, name: friend ? names[i] : null, speed: friend ? WALK + 0.2 : WALK + rand() * 0.4, phase: rand() * 6 };
    place(p, spot(0, 0, 0));
    list.push(p);
    return p;
  }

  // the four friends, then the civilians
  for (let i = 1; i < 5; i++) addPerson(i, true);
  for (let i = 0; i < CIVILIANS; i++) addPerson(-1, false);

  function respawn(p, px, pz) { place(p, spot(px, pz, 70)); }

  return {
    list,
    // one frame: walking, fleeing, fallen bodies and respawns
    update(dt, px, pz) {
      for (const p of list) {
        if (!p.alive) {
          p.fall = Math.min(1, p.fall + dt * 2.5);
          p.root.rotation.x = -Math.PI / 2 * p.fall;
          p.root.position.y = groundY(p.x, p.z) + 0.2 * p.fall;
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
          continue;
        }
        p.moving = true;
        if (p.state === 'follow') {
          // with you: walk to you, stop a couple of metres off, and catch up if you get far away or stall
          let dx = px - p.x, dz = pz - p.z, d = Math.hypot(dx, dz);
          p.fT = (p.fT || 0) + dt;
          if (p.fT > 3) {
            // walking but no closer in 3 s (stuck behind a building), or far behind: come round by another way
            const stuck = p.fBestD !== undefined && d > p.fBestD - 1 && d > 2.5;
            if (stuck || d > 30) {
              const s = nearSpot(px, pz, 12, 22);
              p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
              dx = px - p.x; dz = pz - p.z; d = Math.hypot(dx, dz);
            }
            p.fBestD = d; p.fT = 0;
          }
          p.moving = d > 2.5;
          if (p.moving) {
            const sp = Math.min((d > 8 ? 6 : 3.4) * dt, d);
            p.x += (dx / d) * sp; p.z += (dz / d) * sp;
          }
          p.root.rotation.y = Math.atan2(dx, dz);
        } else if (p.state === 'flee') {
          // run directly away from the player; leave the map area after a while and come back elsewhere
          const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz) || 1;
          const sp = FLEE * dt;
          p.x += (dx / d) * sp; p.z += (dz / d) * sp;
          p.root.rotation.y = Math.atan2(dx, dz);
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
        } else {
          p.timer -= dt;
          if (p.timer <= 0) { p.dir = -p.dir; p.timer = 8 + rand() * 12; }
          walkOn(p, p.speed * dt);
          const q = WORLD.L.pointOn(p.pc, p.s);
          p.root.rotation.y = Math.atan2(q.tx * p.dir, q.tz * p.dir);
        }
        const hit = pushOut(p, 0.35, 0);
        if (hit && p.state === 'walk') p.dir = -p.dir;
        p.root.position.set(p.x, groundY(p.x, p.z), p.z);
        // a little leg and arm swing while moving
        p.phase += dt * p.speed * 6;
        const u = p.root.userData, s = Math.sin(p.phase) * 0.6 * (p.moving ? 1 : 0);
        u.legL.rotation.x = s; u.legR.rotation.x = -s;
        u.armL.rotation.x = -s * 0.7; u.armR.rotation.x = s * 0.7;
      }
    },
    // who is standing at (x, z) within `radius`; they run off, and the count is returned (crimes they saw)
    witnesses(x, z, radius) {
      let n = 0;
      for (const p of list) {
        if (!p.alive || p.state === 'flee' || p.state === 'follow') continue;
        if (Math.hypot(p.x - x, p.z - z) <= radius) {
          p.state = 'flee'; p.timer = 12; n++;
        }
      }
      return n;
    },
    // a vehicle at (x, z) moving fast enough knocks down whoever it reaches. Returns the number killed.
    runOver(x, z, r, spareFollowers = false) {
      let n = 0;
      for (const p of list) {
        if (!p.alive) continue;
        if (p.state === 'follow' && spareFollowers) continue;   // other cars do not run down your friends
        if (Math.hypot(p.x - x, p.z - z) < r + 0.4) { p.alive = false; p.hp = 0; p.fall = 0; p.timer = 14; n++; }
      }
      return n;
    },
    // the nearest person along a ray (origin, unit direction) within range; body shots and headshots
    shoot(ox, oy, oz, dx, dy, dz, range) {
      let best = null;
      for (const p of list) {
        if (!p.alive) continue;
        const g = groundY(p.x, p.z), cy = g + 1.0;
        // distance along the ray to the person's centre, then how far off the ray
        const tx = p.x - ox, ty = cy - oy, tz = p.z - oz;
        const t = tx * dx + ty * dy + tz * dz;
        if (t < 0 || t > range) continue;
        const qx = ox + dx * t - p.x, qy = oy + dy * t - cy, qz = oz + dz * t - p.z;
        const off = Math.hypot(qx, qy, qz);
        if (off > 0.5) continue;
        const headshot = oy + dy * t > g + 1.4;
        if (!best || t < best.dist) best = { person: p, dist: t, head: headshot };
      }
      return best;
    },
    // damage a person; returns true if that killed them
    hurt(p, amount, head) {
      if (!p.alive) return false;
      p.hp -= head ? HP * 3 : amount;
      if (p.hp <= 0) {
        p.alive = false; p.hp = 0; p.fall = 0; p.timer = 14;
        return true;
      }
      p.state = 'flee'; p.timer = 12;
      return false;
    },
    // a friend is called: they walk to you from 30 to 50 m away. False if they are down.
    callFriend(idx, px, pz) {
      const p = list.find((q) => q.friend && q.idx === idx);
      if (!p || !p.alive) return false;
      if (p.state !== 'follow') {
        const s = nearSpot(px, pz, 30, 50);
        p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
        p.state = 'follow'; p.fBestD = undefined; p.fT = 0;
      }
      return true;
    },
    // you died: the friends with you go back to their own walks
    dismissAll() {
      for (const p of list) if (p.friend && p.state === 'follow') { p.state = 'walk'; p.timer = 10; }
    },
  };
}
