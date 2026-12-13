import * as THREE from 'three';

// Prateek Grand City, Siddharth Vihar, Ghaziabad, from the Grand Begonia master plan image.
//
// What is in the plan: 12 towers (8 B-series, 4 BI-series, all 96 to 100 m), a school, a commercial plot (CP-01), the
// club with a pool, the entrance gardens, a play park, a living garden, a sunken garden with an amphitheatre, tennis and
// cricket courts, and lawns. Public listings also say: a gated society, about 40 acres, 24 towers in total, basement
// parking, a clubhouse, a gym and tennis. The listings give 28 floors; the earlier developer pages gave 30 to 33.
//
// What is approximate: the towers' facades and balconies, the exact positions, and the floor count. The sandy walls and
// the gate's portico, sign and terracotta cap come from the gate photo.
//
// The city's streets are a fixed grid (roads every 60 m), so the plan cannot be placed at its exact coordinates: the
// plan's towers would cross the streets. Instead, the 15 blocks inside the society each get a fixed layout. Two towers
// per block, side by side, with the rest of the block as garden. The plan's relationships are kept: the entrance and
// the commercial plot to the north, the tower cluster in the middle, the club and pool to the south-east.
//
// The society has a boundary wall with gaps where the streets cross it, and one gate on the north side (the photo gate).
// The clubhouse is walk-in. The player starts in the living garden.

export const SOCIETY_BLOCKS = [];          // [i, j] of the 15 blocks: i = 1..3 (west to east), j = 0..4 (north to south)
for (let i = 1; i <= 3; i++) for (let j = 0; j <= 4; j++) SOCIETY_BLOCKS.push([i, j]);
export const SOCIETY_START = { x: 210, z: 137 };   // the living garden's round walk (the garden runs z 130..150)
// the wall lines sit on the block edges, about 3 m from the road edges, so that cars on the kerb do not hit them
const BOUNDARY = { x0: 69, x1: 231, z0: 8.5, z1: 291, t: 0.6, h: 1.6 };
const GATE_CX = 150;                       // the north gate, passage 4 m wide at x 148..152

// [a0, a1] pieces of [a, b] that are not inside any of the gaps
function segs(a, b, gaps) {
  const out = [];
  let s = a;
  for (const [g0, g1] of [...gaps].sort((p, q) => p[0] - q[0])) {
    if (g0 > s) out.push([s, g0]);
    s = Math.max(s, g1);
  }
  if (s < b) out.push([s, b]);
  return out;
}

// A rounded rectangle, centred on the origin (for extrusions): half sizes hw, hd and corner radius r.
function roundedRect(hw, hd, r) {
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hd); s.lineTo(hw - r, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r); s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r); s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return s;
}

// The outline of a rounded rectangle, anticlockwise. If jamb > 0, two points on the top edge (x = +-jamb) make a door gap.
function loopPts(hw, hd, r, jamb) {
  const arc = (cx, cz, a0, a1) => {
    const p = [];
    for (let i = 0; i <= 6; i++) { const a = a0 + (a1 - a0) * i / 6; p.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); }
    return p;
  };
  const br = arc(hw - r, -hd + r, -Math.PI / 2, 0);
  const tr = arc(hw - r, hd - r, 0, Math.PI / 2);
  const tl = arc(-hw + r, hd - r, Math.PI / 2, Math.PI);
  const bl = arc(-hw + r, -hd + r, Math.PI, 1.5 * Math.PI);
  const top = jamb > 0 ? [[jamb, hd], [-jamb, hd]] : [];
  return [...br, ...tr, ...top, ...tl, ...bl];
}

// A rounded wall t thick with a door gap in the top edge (z = +hd). face > 0 puts the door on +z, face < 0 on -z.
function ringShape(hw, hd, r, t, jamb, face) {
  const O = loopPts(hw, hd, r, jamb);
  const I = loopPts(hw - t, hd - t, Math.max(0.4, r - t), jamb);
  const L = O.length, M = I.length;
  const oA = O.findIndex((p) => p[0] === jamb && p[1] === hd);
  const oB = (oA + 1) % L;
  const iA = I.findIndex((p) => p[0] === jamb && p[1] === hd - t);
  const iB = (iA + 1) % M;
  const pts = [];
  for (let k = oB; ; k = (k + 1) % L) { pts.push(O[k]); if (k === oA) break; }
  for (let k = iA; ; k = (k - 1 + M) % M) { pts.push(I[k]); if (k === iB) break; }
  const flip = face > 0 ? -1 : 1;
  return new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, flip * z)));
}

// Builds the society into the scene. C holds what the city already has: STEP, INSET, solids, trees, TREE (tree lists by
// kind), addBox(x0, x1, z0, z1, h, mat), tiled(texture, rx, ry), facade (the window texture), grassMat, glassDark, and
// lampMat (the street lamp head material, so the lamps glow at night).
export function buildSociety(scene, C) {
  const { STEP, INSET, solids, trees, TREE, addBox, tiled, facade, grassMat, glassDark, lampMat } = C;

  // materials: the cream and sandy palette of the photos, the terracotta of the gate cap, and the garden and court colours
  const cream = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.75 });
  const sandy = new THREE.MeshStandardMaterial({ color: 0xe0cba4, roughness: 0.8, side: THREE.DoubleSide });
  const trim = new THREE.MeshStandardMaterial({ color: 0x8a7f73, roughness: 0.8 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xa0583a, roughness: 0.7 });
  const marble = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.35 });
  const colMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6 });
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xf1ead8, roughness: 0.6, side: THREE.DoubleSide });
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xd9d1bd, roughness: 0.9 });
  const poolMat = new THREE.MeshStandardMaterial({ color: 0x3ba7c9, roughness: 0.08, metalness: 0.1 });
  const courtMat = new THREE.MeshStandardMaterial({ color: 0x3f6fa0, roughness: 0.7 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.6 });
  const sandPit = new THREE.MeshStandardMaterial({ color: 0xe2cf9a, roughness: 1 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: 0.5, metalness: 0.6 });
  const playRed = new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.6 });
  const playYellow = new THREE.MeshStandardMaterial({ color: 0xf0c040, roughness: 0.6 });
  const commercial = new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.85 });
  const school = new THREE.MeshStandardMaterial({ color: 0xc9b99a, roughness: 0.85 });
  const balGeo = new THREE.BoxGeometry(2.2, 0.22, 1.1);
  const colGeo = new THREE.CylinderGeometry(0.42, 0.46, 5.5, 8);   // eight sides, not round
  const m4 = new THREE.Matrix4(), quat = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);

  // helpers
  const flatAt = (x0, x1, z0, z1, mat, y) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat);
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m);
    return m;
  };
  const flatShape = (shape, x, y, z, mat, up2) => {
    const o = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
    o.rotation.x = up2 ? -Math.PI / 2 : Math.PI / 2;
    o.position.set(x, y, z); o.receiveShadow = true; scene.add(o);
    return o;
  };
  const boxAt = (x0, x1, y0, y1, z0, z1, mat) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
    o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    o.castShadow = true; o.receiveShadow = true; scene.add(o);
    return o;
  };
  const solidBox = (x0, x1, z0, z1, h) => { solids.push({ x0, x1, z0, z1, h }); };
  const lawn = (x0, x1, z0, z1) => flatAt(x0, x1, z0, z1, grassMat, 0.05);
  const paved = (x0, x1, z0, z1) => flatAt(x0, x1, z0, z1, pathMat, 0.06);
  const tree = (x, z) => { TREE.neem.push([x, z]); trees.push({ x, z, r: 0.5 }); };
  const wall = (x0, x1, z0, z1, h, mat) => { addBox(x0, x1, z0, z1, h, mat); solids.push({ x0, x1, z0, z1, h }); };
  const lampPts = [];
  const lamp = (x, z) => { lampPts.push([x, z]); };
  const block = (i, j) => ({ x0: STEP * i + INSET, x1: STEP * (i + 1) - INSET, z0: STEP * j + INSET, z1: STEP * (j + 1) - INSET });
  // a flat-roofed block, with a band of dark glass along the top
  const plainBlock = (x0, x1, z0, z1, h, mat, glass) => {
    addBox(x0, x1, z0, z1, h, mat);
    solids.push({ x0, x1, z0, z1, h });
    if (glass) addBox(x0 - 0.3, x1 + 0.3, z0 - 0.3, z1 + 0.3, 1.0, glassDark).position.y = h - 0.5;
  };
  // a tower: sandy walls with the window texture, a balcony on every face of every floor, a parapet and a penthouse
  const tower = (x0, x1, z0, z1, h) => {
    const wallMat = new THREE.MeshStandardMaterial({
      map: tiled(facade, Math.max(1, (x1 - x0) / 3.5), Math.max(1, h / 3.2)), color: 0xd8c39d, roughness: 0.85,
    });
    addBox(x0, x1, z0, z1, h, wallMat);
    solids.push({ x0, x1, z0, z1, h });
    addBox(x0 - 0.3, x1 + 0.3, z0 - 0.3, z1 + 0.3, 1.0, glassDark).position.y = h - 0.5;
    const bal = [];
    const floors = Math.floor(h / 3.1);
    const nx = Math.max(1, Math.floor((x1 - x0) / 3.5)), nz = Math.max(1, Math.floor((z1 - z0) / 3.5));
    for (let f = 1; f < floors; f++) {
      const y = f * 3.1 + 0.2;
      for (let k = 0; k < nx; k++) {
        const x = x0 + (k + 0.5) * (x1 - x0) / nx;
        bal.push([x, y, z0 - 0.55, 0], [x, y, z1 + 0.55, 0]);
      }
      for (let k = 0; k < nz; k++) {
        const z = z0 + (k + 0.5) * (z1 - z0) / nz;
        bal.push([x0 - 0.55, y, z, Math.PI / 2], [x1 + 0.55, y, z, Math.PI / 2]);
      }
    }
    const inst = new THREE.InstancedMesh(balGeo, cream, bal.length);
    bal.forEach(([bx, by, bz, turn], n) => {
      quat.setFromAxisAngle(up, turn);
      m4.compose(new THREE.Vector3(bx, by, bz), quat, one);
      inst.setMatrixAt(n, m4);
    });
    inst.castShadow = true; scene.add(inst);
    addBox(x0 + 0.4, x1 - 0.4, z0 + 0.4, z1 - 0.4, 1.6, trim).position.y = h + 0.8;
    const qx = (x1 - x0) * 0.25, qz = (z1 - z0) * 0.25;
    addBox(x0 + qx, x1 - qx, z0 + qz, z1 - qz, 3.5, terracotta).position.y = h + 3.35;
  };
  // a walk-in building: a rounded wall ring with a door, a flat roof, a lobby with a floor and ceiling, and a desk
  const walkBuilding = (x, z, hw, hd, r, t, jamb, h, face, lobbyH, wallMat) => {
    const walls = new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape(hw, hd, r, t, jamb, face),
      { depth: h, bevelEnabled: false, curveSegments: 1 }), wallMat);
    walls.rotation.x = -Math.PI / 2; walls.position.set(x, 0, z); walls.castShadow = true; walls.receiveShadow = true;
    scene.add(walls);
    flatShape(roundedRect(hw, hd, r), x, h, z, trim, true);
    const ir = Math.max(0.4, r - t);
    flatShape(roundedRect(hw - t, hd - t, ir), x, 0.08, z, marble, true);
    flatShape(roundedRect(hw - t, hd - t, ir), x, lobbyH, z, ceilingMat, false);
    const dz = z - face * (hd - t - 1.0);
    boxAt(x - 1.3, x + 1.3, 0, 0.9, dz - 0.35, dz + 0.35, cream);
    solidBox(x - 1.3, x + 1.3, dz - 0.35, dz + 0.35, 0.9);
    solidBox(x - hw, x - hw + t, z - hd + r, z + hd - r, h);
    solidBox(x + hw - t, x + hw, z - hd + r, z + hd - r, h);
    const [a0, a1, b0, b1] = face > 0 ? [z + hd - t, z + hd, z - hd, z - hd + t] : [z - hd, z - hd + t, z + hd - t, z + hd];
    solidBox(x - hw + r, x - jamb, a0, a1, h);
    solidBox(x + jamb, x + hw - r, a0, a1, h);
    solidBox(x - hw + r, x + hw - r, b0, b1, h);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) trees.push({ x: x + sx * (hw - r), z: z + sz * (hd - r), r });
  };
  // a small court: a blue surface with white lines and a net across the middle (the long way along z)
  const court = (x0, x1, z0, z1) => {
    flatAt(x0, x1, z0, z1, courtMat, 0.06);
    const line = (ax0, ax1, az0, az1) => flatAt(ax0, ax1, az0, az1, lineMat, 0.075);
    const w = 0.12;
    line(x0, x1, z0, z0 + w); line(x0, x1, z1 - w, z1);
    line(x0, x0 + w, z0, z1); line(x1 - w, x1, z0, z1);
    line((x0 + x1) / 2 - w / 2, (x0 + x1) / 2 + w / 2, z0, z1);
  };
  // a swing set and a slide, for the play park
  const playSet = (x, z) => {
    boxAt(x - 1.6, x + 1.6, 2.2, 2.4, z - 0.06, z + 0.06, steel);
    for (const sx of [-1.5, 1.5]) boxAt(sx - 0.06, sx + 0.06, 0, 2.4, z - 0.06, z + 0.06, steel);
    for (const sx of [-0.6, 0.6]) boxAt(x + sx - 0.05, x + sx + 0.05, 1.0, 2.2, z - 0.02, z + 0.02, playYellow);
    boxAt(x + 4.0, x + 4.6, 0, 1.5, z - 0.5, z + 0.5, playRed);   // the slide's ladder side
    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 3.2), playYellow);
    slide.position.set(x + 3.0, 0.9, z); slide.rotation.z = -0.5; slide.castShadow = true; scene.add(slide);
  };

  // every block gets a base lawn, then its own layout
  for (const [i, j] of SOCIETY_BLOCKS) {
    const b = block(i, j);
    flatAt(b.x0, b.x1, b.z0, b.z1, grassMat, 0.03);
  }

  // ---- the boundary wall: the street crossings are gaps in it, and the north side has the gate passage
  const B = BOUNDARY;
  const roadZ = [60, 120, 180, 240], roadX = [120, 180];
  for (const [z0, z1] of segs(B.z0, B.z1, roadZ.map((z) => [z - 6, z + 6]))) {
    wall(B.x0, B.x0 + B.t, z0, z1, B.h, cream);
    wall(B.x1 - B.t, B.x1, z0, z1, B.h, cream);
  }
  for (const [x0, x1] of segs(B.x0, B.x1, [...roadX.map((x) => [x - 6, x + 6]), [GATE_CX - 7, GATE_CX + 7]])) {
    wall(x0, x1, B.z0, B.z0 + B.t, B.h, cream);
  }
  for (const [x0, x1] of segs(B.x0, B.x1, roadX.map((x) => [x - 6, x + 6]))) {
    wall(x0, x1, B.z1 - B.t, B.z1, B.h, cream);
  }

  // ---- the gate (from the photo): a sandy portico with a passage, four columns in front, a stepped top with the name on
  // a cream sign, and a terracotta cap. It stands against the north wall.
  const gz0 = B.z0 + B.t, gz1 = gz0 + 4, cx = GATE_CX;
  boxAt(cx - 7, cx - 2, 0, 5.5, gz0, gz1, sandy); solidBox(cx - 7, cx - 2, gz0, gz1, 5.5);
  boxAt(cx + 2, cx + 7, 0, 5.5, gz0, gz1, sandy); solidBox(cx + 2, cx + 7, gz0, gz1, 5.5);
  boxAt(cx - 5, cx + 5, 5.5, 7.2, gz0 + 0.4, gz1, sandy);
  boxAt(cx - 5.4, cx + 5.4, 7.2, 7.5, gz0 + 0.2, gz1 + 0.3, terracotta);
  for (const colX of [cx - 5.6, cx - 2.4, cx + 2.4, cx + 5.6]) {
    const col = new THREE.Mesh(colGeo, colMat);
    col.position.set(colX, 2.75, gz0 - 0.5); col.castShadow = true; scene.add(col);
    trees.push({ x: colX, z: gz0 - 0.5, r: 0.42 });
  }
  {
    const sc = document.createElement('canvas');
    sc.width = 1024; sc.height = 256;
    const sg = sc.getContext('2d');
    sg.fillStyle = '#efe2c4'; sg.fillRect(0, 0, 1024, 256);
    sg.fillStyle = '#7a5630'; sg.textAlign = 'center'; sg.textBaseline = 'middle';
    sg.font = 'bold 70px serif'; sg.fillText('PRATEEK GRAND', 512, 72);
    sg.font = 'italic bold 120px serif'; sg.fillText('CARNESIA', 512, 186);
    const signTex = new THREE.CanvasTexture(sc);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, side: THREE.DoubleSide }));
    sign.position.set(cx, 6.35, gz0 - 0.05); sign.rotation.y = Math.PI;   // it faces the road, to the north
    scene.add(sign);
  }

  // ---- column i1 (west)
  {   // the school: a 9 m block, with its field to the south
    const b = block(1, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z0 + 26, 9, school, false);
    lawn(b.x0, b.x1, b.z0 + 27, b.z1);
    tree(b.x0 + 4, b.z1 - 4); tree(b.x1 - 4, b.z1 - 4);
    lamp(b.x0 + 2, b.z1 - 2);
  }
  {   // the sports field: a tennis court and lawn
    const b = block(1, 1);
    court(b.x0 + 12, b.x0 + 28, b.z0 + 10, b.z0 + 22);
    tree(b.x0 + 4, b.z0 + 4); tree(b.x1 - 4, b.z1 - 4); tree(b.x1 - 4, b.z0 + 4);
    lamp(b.x0 + 2, b.z1 - 2); lamp(b.x1 - 2, b.z0 + 2);
  }
  for (const j of [2, 3, 4]) {   // open parks: lawns with trees
    const b = block(1, j);
    tree(b.x0 + 5, b.z0 + 5); tree(b.x1 - 5, b.z0 + 5); tree(b.x0 + 5, b.z1 - 5); tree(b.x1 - 5, b.z1 - 5);
    tree(b.x0 + 20, b.z0 + 20);
    lamp(b.x1 - 2, b.z0 + 20);
  }

  // ---- column i2 (middle)
  {   // the entrance gardens: a path from the gate, a round fountain, trees
    const b = block(2, 0);
    paved(GATE_CX - 1.2, GATE_CX + 1.2, B.z0 + B.t + 4, b.z1);
    lawn(b.x0, b.x1, b.z0, b.z1 - 0);
    const fountain = new THREE.Mesh(new THREE.CircleGeometry(3.5, 48), poolMat);
    fountain.rotation.x = -Math.PI / 2; fountain.position.set(GATE_CX, 0.09, 34); fountain.receiveShadow = true; scene.add(fountain);
    const coping = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.3, 10, 48), cream);
    coping.rotation.x = Math.PI / 2; coping.position.set(GATE_CX, 0.3, 34); coping.castShadow = true; scene.add(coping);
    tree(b.x0 + 5, b.z0 + 9); tree(b.x1 - 5, b.z0 + 9); tree(b.x0 + 5, b.z1 - 5); tree(b.x1 - 5, b.z1 - 5);
    lamp(GATE_CX - 5, 16); lamp(GATE_CX + 5, 16);
  }
  {   // two towers, side by side
    const b = block(2, 1);
    tower(b.x0 + 2, b.x0 + 20, 78, 102, 96);   // B-12
    tower(b.x0 + 22, b.x0 + 38, 78, 102, 96);  // B-11
    tree(b.x0 + 2, b.z1 - 2); tree(b.x1 - 2, b.z1 - 2);
    lamp(b.x0 + 2, b.z0 + 3); lamp(b.x1 - 2, b.z0 + 3);
  }
  {   // a tennis court and two towers
    const b = block(2, 2);
    court(b.x0 + 4, b.x0 + 20, b.z0 + 2, b.z0 + 12);
    tower(b.x0 + 2, b.x0 + 20, b.z0 + 16, b.z0 + 38, 96);   // B-6
    tower(b.x0 + 22, b.x0 + 38, b.z0 + 16, b.z0 + 38, 96);  // B-5
    lamp(b.x1 - 2, b.z0 + 6);
  }
  {   // two towers, and trees along the south side
    const b = block(2, 3);
    tower(b.x0 + 2, b.x0 + 20, b.z0 + 4, b.z0 + 26, 96);    // B-4
    tower(b.x0 + 22, b.x0 + 38, b.z0 + 4, b.z0 + 26, 96);   // B-3
    tree(b.x0 + 5, b.z1 - 3); tree(b.x1 - 5, b.z1 - 3);
    lamp(b.x0 + 2, b.z1 - 2);
  }
  {   // the play park: a sandpit, a swing set and a slide, with trees and a lamp
    const b = block(2, 4);
    flatAt(b.x0 + 4, b.x0 + 18, b.z0 + 6, b.z0 + 18, sandPit, 0.07);
    playSet(b.x1 - 9, b.z0 + 12);
    tree(b.x0 + 4, b.z1 - 4); tree(b.x1 - 4, b.z1 - 4);
    lamp(b.x1 - 2, b.z1 - 2);
  }

  // ---- column i3 (east)
  {   // the commercial plot CP-01: an 18 m block with a band of dark glass, and a paved frontage to the north
    const b = block(3, 0);
    plainBlock(b.x0 + 2, b.x1 - 2, b.z0 + 2, b.z1 - 2, 18, commercial, true);
    lamp(b.x0 + 1, b.z1 - 1);
  }
  {   // the sunken garden with an amphitheatre (steps down to the north), and two towers
    const b = block(3, 1);
    for (let s = 0; s < 3; s++) boxAt(b.x0 + 6, b.x1 - 6, 0, 0.3 * (s + 1), b.z0 + 2 + s * 2, b.z0 + 4 + s * 2, cream);
    tree(b.x0 + 6, b.z0 + 14); tree(b.x1 - 6, b.z0 + 14);
    tower(b.x0 + 2, b.x0 + 21, b.z0 + 20, b.z0 + 38, 100);   // BI-10
    tower(b.x0 + 22, b.x0 + 38, b.z0 + 20, b.z0 + 38, 100);  // BI-9
    lamp(b.x0 + 2, b.z0 + 14);
  }
  {   // the living garden: a round walk (the start point is in its middle), trees and lamps. Two towers to the south.
    const b = block(3, 2);
    const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 5.2, 48), pathMat);
    ring.rotation.x = -Math.PI / 2; ring.position.set(SOCIETY_START.x, 0.07, SOCIETY_START.z); ring.receiveShadow = true; scene.add(ring);
    tree(b.x0 + 6, b.z0 + 6); tree(b.x1 - 6, b.z0 + 6); tree(b.x0 + 6, b.z0 + 15); tree(b.x1 - 6, b.z0 + 15);
    lamp(SOCIETY_START.x - 7, SOCIETY_START.z); lamp(SOCIETY_START.x + 7, SOCIETY_START.z - 4);
    tower(b.x0 + 2, b.x0 + 21, b.z0 + 22, b.z0 + 38, 100);   // BI-7
    tower(b.x0 + 22, b.x0 + 38, b.z0 + 22, b.z0 + 38, 100);  // BI-8
  }
  {   // the club: a walk-in clubhouse, with the pool and the party lawn in front (to the south)
    const b = block(3, 3);
    walkBuilding(b.x0 + 20, b.z0 + 6.5, 19.5, 5.5, 1.2, 0.5, 1.0, 9, 1, 4.0, cream);
    paved(b.x0 + 4, b.x1 - 4, b.z0 + 12.5, b.z1 - 4);   // the pool deck
    flatAt(b.x0 + 6, b.x0 + 24, b.z0 + 14, b.z0 + 21, poolMat, 0.09);
    const cz = b.z0 + 14, ch = 0.12;   // the coping: four thin cream edges round the pool
    boxAt(b.x0 + 5.6, b.x0 + 24.4, 0, ch, cz - 0.4, cz, cream);
    boxAt(b.x0 + 5.6, b.x0 + 24.4, 0, ch, cz + 7, cz + 7.4, cream);
    boxAt(b.x0 + 5.6, b.x0 + 6, 0, ch, cz, cz + 7, cream);
    boxAt(b.x0 + 24, b.x0 + 24.4, 0, ch, cz, cz + 7, cream);
    lawn(b.x0 + 6, b.x1 - 6, b.z1 - 10, b.z1 - 2);   // the party lawn
    tree(b.x0 + 3, b.z1 - 3); tree(b.x1 - 3, b.z1 - 3);
    lamp(b.x0 + 4, b.z1 - 4); lamp(b.x1 - 4, b.z1 - 4);
  }
  {   // the south-east towers: B-2 and B-1, side by side
    const b = block(3, 4);
    tower(b.x0 + 2, b.x0 + 21, b.z0 + 6, b.z0 + 26, 96);   // B-2
    tower(b.x0 + 22, b.x0 + 38, b.z0 + 6, b.z0 + 26, 96);  // B-1
    tree(b.x0 + 3, b.z1 - 3); tree(b.x1 - 3, b.z1 - 3);
    lamp(b.x0 + 2, b.z1 - 2);
  }

  // street lamps in the gardens: a pole and a head, as one instanced mesh each
  if (lampPts.length) {
    const n = lampPts.length;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.09, 4.2, 6), steel, n);
    const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 0.18, 0.35), lampMat, n);
    lampPts.forEach(([x, z], k) => {
      m4.makeTranslation(x, 2.1, z); poles.setMatrixAt(k, m4);
      m4.makeTranslation(x, 4.3, z); heads.setMatrixAt(k, m4);
    });
    poles.castShadow = true; heads.castShadow = true;
    scene.add(poles, heads);
  }
}
