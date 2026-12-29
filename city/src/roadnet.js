// Road surfaces from the road graph in layout.js: asphalt, kerbs, centre dashes, zebra crossings, junction discs,
// the lamp posts at junctions, street trees and the overhead wires. Everything follows the ground height.
import * as THREE from 'three';
import { groundY } from './layout.js';

const KERB_H = 0.16, KERB_W = 0.35;   // kerb height and width
const TILE_M = 16;   // the asphalt picture repeats every 16 m, across and along: world-space UVs, so no stretching
const TRIM = 9;                        // kerbs, dashes and trees stop this far short of a junction

// a growing triangle mesh: rows of vertices, then one indexed geometry
function mesh() { return { p: [], uv: [], idx: [], n: 0 }; }
function strip(S, A, B) {
  // A and B are arrays of [x, y, z, u, v], one per sample; vertices alternate A, B
  const base = S.n;
  for (let i = 0; i < A.length; i++) {
    S.p.push(A[i][0], A[i][1], A[i][2], B[i][0], B[i][1], B[i][2]);
    S.uv.push(A[i][3], A[i][4], B[i][3], B[i][4]);
  }
  for (let i = 0; i + 1 < A.length; i++) {
    const a = base + 2 * i, b = a + 1, c = a + 2, d = a + 3;
    S.idx.push(a, c, b, b, c, d);
  }
  S.n += 2 * A.length;
}
function fan(S, cx, cy, cz, r, seg = 18) {
  const base = S.n;
  S.p.push(cx, cy, cz); S.uv.push(cx / TILE_M, cz / TILE_M);
  for (let k = 0; k <= seg; k++) {
    const th = (k / seg) * Math.PI * 2;
    S.p.push(cx + Math.cos(th) * r, cy, cz + Math.sin(th) * r);
    S.uv.push((cx + Math.cos(th) * r) / TILE_M, (cz + Math.sin(th) * r) / TILE_M);
  }
  for (let k = 0; k < seg; k++) S.idx.push(base, base + 2 + k, base + 1 + k);
  S.n += seg + 2;
}
function toGeometry(S) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(S.p, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(S.uv, 2));
  g.setIndex(S.idx);
  g.computeVertexNormals();
  return g;
}

// one flat rectangle lying on the ground: across the road (n) by along it (t), centred at (x, y, z)
function flat(list, x, y, z, nx, nz, tx, tz, sx, sy) { list.push({ x, y, z, nx, nz, tx, tz, sx, sy }); }

export function buildRoadNetwork(scene, L, M) {
  const asphalt = mesh(), kerbs = mesh(), discs = mesh();
  const dashes = [], bars = [];
  const lampSpots = [], treeSpots = [];
  const wirePts = [];
  const WIRE_Y = 6.9;

  const isJunction = (nodeId) => L.nodes[nodeId].out.length >= 3;

  // asphalt and kerbs along every piece, trimmed short of junctions for the kerbs only
  for (const pc of L.pieces) {
    const hw = pc.w / 2;
    const n = Math.max(2, Math.ceil(pc.len / 2));
    const rows = [];
    for (let i = 0; i <= n; i++) {
      const s = (i / n) * pc.len;
      const p = L.pointOn(pc, s);
      rows.push({ x: p.x, z: p.z, tx: p.tx, tz: p.tz, s });
    }
    const left = [], right = [];
    for (const r of rows) {
      const nx = -r.tz, nz = r.tx;
      const yc = groundY(r.x, r.z) + 0.03;
      const ax = r.x + nx * hw, az = r.z + nz * hw, bx = r.x - nx * hw, bz = r.z - nz * hw;
      left.push([ax, yc, az, ax / TILE_M, az / TILE_M]);
      right.push([bx, yc, bz, bx / TILE_M, bz / TILE_M]);
    }
    strip(asphalt, left, right);

    // kerbs: a light strip on each side, from hw to hw + KERB_W
    const atStart = isJunction(pc.a), atEnd = isJunction(pc.b);
    const ks = atStart ? TRIM : 0, ke = pc.len - (atEnd ? TRIM : 0);
    if (ke - ks > 2) {
      const kn = Math.max(2, Math.ceil((ke - ks) / 2));
      for (const side of [1, -1]) {
        const A = [], B = [];
        for (let i = 0; i <= kn; i++) {
          const s = ks + (i / kn) * (ke - ks);
          const p = L.pointOn(pc, s);
          const nx = -p.tz * side, nz = p.tx * side;
          const yk = groundY(p.x, p.z) + KERB_H;
          A.push([p.x + nx * hw, yk, p.z + nz * hw, 0, 0]);
          B.push([p.x + nx * (hw + KERB_W), yk, p.z + nz * (hw + KERB_W), 1, 0]);
        }
        strip(kerbs, A, B);
      }
    }

    // centre dashes on avenues
    if (pc.cls === 'avenue' && pc.len > 24) {
      for (let s = TRIM + 2; s < pc.len - TRIM - 2; s += 8) {
        const p = L.pointOn(pc, s);
        flat(dashes, p.x, groundY(p.x, p.z) + 0.05, p.z, -p.tz, p.tx, p.tx, p.tz, 0.22, 3);
      }
    }

    // street trees on both pavements, away from the junctions
    if (pc.len > 40) {
      for (let s = TRIM + 12; s < pc.len - TRIM - 12; s += 26) {
        for (const side of [1, -1]) {
          const p = L.pointOn(pc, s);
          const off = hw + 2.2;
          treeSpots.push([p.x - p.tz * off * side, p.z + p.tx * off * side]);
        }
      }
    }

    // overhead wires: a pair of lines along each side, sampled between the lamp heights
    if (pc.len > 30) {
      for (const side of [1, -1]) {
        const off = hw + 2.2;
        for (let s = 0; s + 10 <= pc.len; s += 10) {
          const a = L.pointOn(pc, s), b = L.pointOn(pc, s + 10);
          wirePts.push(a.x - a.tz * off * side, WIRE_Y + groundY(a.x, a.z), a.z + a.tx * off * side,
            b.x - b.tz * off * side, WIRE_Y + groundY(b.x, b.z), b.z + b.tx * off * side);
        }
      }
    }
  }

  // junction discs (so the ends of the strips meet) and the zebra crossings and lamps at each junction
  for (const node of L.nodes) {
    if (!node.out.length) continue;
    let r = 0;
    for (const pid of node.out) r = Math.max(r, L.pieces[pid].w / 2);
    fan(discs, node.x, groundY(node.x, node.z) + 0.035, node.z, r + 0.3);
    if (node.out.length < 3) continue;
    for (const pid of node.out) {
      const pc = L.pieces[pid];
      const atA = pc.a === node.id ? true : false;
      const s0 = atA ? 10 : pc.len - 10;
      if (pc.len < 24) continue;
      const p = L.pointOn(pc, s0);
      const hw = pc.w / 2;
      const nx = -p.tz, nz = p.tx;
      // six bars across the road, one every 1.1 m along it
      for (let k = 0; k < 6; k++) {
        const d = (k - 2.5) * 1.1;
        const px = p.x + p.tx * d, pz = p.z + p.tz * d;
        flat(bars, px, groundY(px, pz) + 0.04, pz, nx, nz, p.tx, p.tz, hw * 1.7, 0.55);
      }
    }
    // a lamp post on each corner of the junction
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      lampSpots.push([node.x + sx * 7.6, node.z + sz * 7.6]);
    }
  }

  // ----- meshes -----
  const add = (geo, mat, cast = false) => { const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.castShadow = cast; scene.add(m); return m; };
  add(toGeometry(asphalt), M.asphalt);
  add(toGeometry(discs), M.asphalt);
  add(toGeometry(kerbs), M.kerb, true);

  const flatGeo = new THREE.PlaneGeometry(1, 1);
  const quat = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), mat4 = new THREE.Matrix4();
  const place = (inst, list) => {
    const im = new THREE.InstancedMesh(flatGeo, inst, list.length);
    list.forEach((b, n) => {
      // columns: across (x), along (t), up (y), so the plane's local x and y lie flat on the road
      mat4.makeBasis(new THREE.Vector3(b.nx, 0, b.nz), new THREE.Vector3(b.tx, 0, b.tz), new THREE.Vector3(0, 1, 0));
      quat.setFromRotationMatrix(mat4);
      pos.set(b.x, b.y, b.z); scl.set(b.sx, b.sy, 1);
      mat4.compose(pos, quat, scl);
      im.setMatrixAt(n, mat4);
    });
    im.receiveShadow = true;
    scene.add(im);
    return im;
  };
  place(M.paint, dashes);
  place(M.zebra, bars);

  // wires
  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3));
  scene.add(new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x1d1d1d })));

  return { lampSpots, treeSpots };
}

// The ground the roads take, for the grass to keep off (grass.js): each piece's asphalt and kerbs as a long outline, and a
// disc at each junction. The same widths as the road surfaces above.
export function roadFootprints(L) {
  const polys = [];
  for (const pc of L.pieces) {
    const hw = pc.w / 2 + KERB_W + 0.3;
    const n = Math.max(2, Math.ceil(pc.len / 2));
    const left = [], right = [];
    for (let i = 0; i <= n; i++) {
      const p = L.pointOn(pc, (i / n) * pc.len);
      left.push([p.x - p.tz * hw, p.z + p.tx * hw]);
      right.push([p.x + p.tz * hw, p.z - p.tx * hw]);
    }
    polys.push(left.concat(right.reverse()));
  }
  for (const node of L.nodes) {
    if (node.out.length < 2) continue;
    const r = 9, pts = [];
    for (let k = 0; k < 12; k++) pts.push([node.x + r * Math.cos((k / 12) * Math.PI * 2), node.z + r * Math.sin((k / 12) * Math.PI * 2)]);
    polys.push(pts);
  }
  return polys;
}
