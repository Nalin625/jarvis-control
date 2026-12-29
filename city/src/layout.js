// The shape of the city as data: outline, districts, road network, lots and ground height.
// Pure JavaScript (no three.js) so it can be checked with node. Everything is seeded.
//
// The centre (hospital, spawn, the old streets) and the Prateek Grand City society stay on the old 60 m grid,
// so they keep their exact positions. The rest is split into irregular cells, each with its own rotated grid.
// The edges between cells are curved avenues, and the outline is a ring road.

export const ROAD_HALF = 6;          // a street is 12 m wide
export const AVENUE_HALF = 7;        // an avenue is 14 m wide
export const INSET = 10;             // a lot is at least this far from a street centre
export const EDGE_SETBACK = 10;      // and from an avenue centre (7 m road + 3 m pavement)
export const BEND_MARGIN = 2;        // free-to-free avenues may bend this far, so their lots keep further back
export const STEP = 60;              // the pinned grid
export const HOSPITAL = { x: 30, z: 30, half: 10, h: 16 };
export const SPAWN = { x: 30, z: 46 };
export const SOCIETY_START = { x: 210, z: 137 };
export const CENTRE_RECT = { x0: -180, x1: 60, z0: -180, z1: 180 };
export const SOCIETY_RECT = { x0: 60, x1: 360, z0: -120, z1: 540 };   // 300 m by 660 m: the township, 5 by 11 blocks (extended south)

// ---------- seeded numbers ----------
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
const keyOf = (x, z) => Math.round(x * 100) + ',' + Math.round(z * 100);
const strHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

// ---------- convex polygons (counter-clockwise arrays of {x,z}) ----------
function hull(points) {
  const p = points.slice().sort((a, b) => a.x - b.x || a.z - b.z);
  const cross = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  lo.pop(); up.pop();
  return lo.concat(up);
}
// keep the part of a convex polygon with nx*x + nz*z <= c
function clipHalf(poly, nx, nz, c) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = nx * a.x + nz * a.z - c, db = nx * b.x + nz * b.z - c;
    if (da <= 0) out.push(a);
    if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
    }
  }
  return out;
}
function clipBox(poly, x0, x1, z0, z1) {
  let p = poly;
  p = clipHalf(p, 1, 0, x1); p = clipHalf(p, -1, 0, -x0);
  p = clipHalf(p, 0, 1, z1); p = clipHalf(p, 0, -1, -z0);
  return p;
}
function area(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a.x * b.z - b.x * a.z; } return s / 2; }
function centroid(p) { let x = 0, z = 0; for (const q of p) { x += q.x; z += q.z; } return { x: x / p.length, z: z / p.length }; }
// signed distance from q to the line of edge a->b: positive on the inside (polygons are counter-clockwise)
function insideDist(a, b, q) { const ex = b.x - a.x, ez = b.z - a.z, L = Math.hypot(ex, ez) || 1; return (ex * (q.z - a.z) - ez * (q.x - a.x)) / L; }
function containsConvex(poly, q, margin = 0) {
  for (let i = 0; i < poly.length; i++) if (insideDist(poly[i], poly[(i + 1) % poly.length], q) < margin) return false;
  return true;
}
// the part of the line O + t*D that lies inside a convex polygon: [t0, t1] or null
function clipLine(poly, O, D) {
  let t0 = -1e5, t1 = 1e5;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b.x - a.x, ez = b.z - a.z;
    const f0 = ex * (O.z - a.z) - ez * (O.x - a.x), f1 = ex * D.z - ez * D.x;
    if (Math.abs(f1) < 1e-12) { if (f0 < 0) return null; continue; }
    const t = -f0 / f1;
    if (f1 > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
  }
  return t1 > t0 ? [t0, t1] : null;
}
// does the line run along one of the polygon's edges?
function alongEdge(poly, O, D) {
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ex = b.x - a.x, ez = b.z - a.z;
    const f0 = ex * (O.z - a.z) - ez * (O.x - a.x), f1 = ex * D.z - ez * D.x;
    if (Math.abs(f0) < 0.01 && Math.abs(f1) < 1e-9) return true;
  }
  return false;
}

// ---------- polylines ----------
function cumOf(pts) { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z)); return c; }
// the point at arc length s, with its unit tangent
function along(pts, cum, s) {
  const n = pts.length;
  s = Math.max(0, Math.min(cum[n - 1], s));
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
  const a = pts[lo], b = pts[Math.min(lo + 1, n - 1)];
  const seg = (cum[Math.min(lo + 1, n - 1)] - cum[lo]) || 1, t = (s - cum[lo]) / seg;
  const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1;
  return { x: a.x + dx * t, z: a.z + dz * t, tx: dx / L, tz: dz / L };
}
// the closest point on a polyline: { x, z, s, d }
function nearestOn(pts, cum, q) {
  let best = { x: pts[0].x, z: pts[0].z, s: 0, d: Infinity };
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.z - a.z) * dz) / L2));
    const x = a.x + dx * t, z = a.z + dz * t, d = Math.hypot(q.x - x, q.z - z);
    if (d < best.d) best = { x, z, s: cum[i] + Math.hypot(x - a.x, z - a.z), d };
  }
  return best;
}

// ---------- ground height ----------
// Hills, at most about 7 m. Flat on the centre and the society, and blending in over the 20 m beyond them,
// so their footings and the start point stay at ground level.
function pinnedDistance(x, z) {
  const d = (r) => Math.hypot(Math.max(r.x0 - x, 0, x - r.x1), Math.max(r.z0 - z, 0, z - r.z1));
  return Math.min(d(CENTRE_RECT), d(SOCIETY_RECT));
}
// Displacement: real relief on the grass beyond the ring road. The terrain mesh (world.js) is built from this same
// function, so the cars, people and props stand on exactly the ground that is drawn. Zero on the city and its ring road.
let OUTLINE = null;   // the city outline, set by buildLayout
function hash2(i, j) {
  let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1;   // in [-1, 1)
}
// smooth value noise, about [-1, 1]; one lattice cell per unit
function vnoise(x, z) {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// three octaves: rolling banks about 60 m across, with smaller bumps down to about 13 m
function relief(x, z) {
  return 1.0 * vnoise(x / 60, z / 60) + 0.4 * vnoise(x / 26 + 17.3, z / 26 - 9.1) + 0.12 * vnoise(x / 13 - 3.7, z / 13 + 21.4);
}
// flat on the ring road and for 18 m beyond it, then full relief by 40 m out
function groundDetail(x, z) {
  if (!OUTLINE || Math.hypot(x, z) < 300) return 0;   // the outline never comes within about 335 m of the centre
  let edge = Infinity;
  for (let i = 0; i < OUTLINE.length; i++) edge = Math.min(edge, insideDist(OUTLINE[i], OUTLINE[(i + 1) % OUTLINE.length], { x, z }));
  const out = -edge;   // roughly how far beyond the outline this point lies
  if (out <= 18) return 0;
  const t = Math.min(1, (out - 18) / 22), m = t * t * (3 - 2 * t);
  return m * relief(x, z) * RELIEF;
}
// the broad hills are twice the height they were (about 7 m at the top); the relief beyond the ring road is 1.8 times
const HILL = 2.0, RELIEF = 1.8;
export function groundY(x, z) {
  const t = Math.max(0, Math.min(1, (pinnedDistance(x, z) - 20) / 60));
  const w = t * t * (3 - 2 * t);
  const h = w <= 0 ? 0 : HILL * (1.6 * Math.sin(x * 0.0062 + 0.7) * Math.cos(z * 0.0049 + 1.9)
    + 1.1 * Math.sin((x + z) * 0.0093 + 2.3) + 0.7 * Math.cos((x - 1.3 * z) * 0.0117 + 0.4)) * w;
  return h + groundDetail(x, z);
}

// ---------- the layout ----------
export function buildLayout(seed = 20260612) {
  const R = rng(seed);

  // 1. the outline: a convex, irregular ring. Corners of the pinned rectangles are pushed out so they always lie inside.
  const pts = [];
  for (let k = 0; k < 40; k++) {
    const th = (k / 40) * Math.PI * 2 + (R() - 0.5) * 0.08;
    const r = 395 + 30 * Math.sin(3 * th + 1.3) + 18 * Math.sin(5 * th + 0.4) + 8 * Math.sin(9 * th + 2.1);
    pts.push({ x: Math.cos(th) * r, z: Math.sin(th) * r });
  }
  const CORNERS = [[-180, -180], [60, -180], [60, 180], [-180, 180], [60, -120], [360, -120], [360, 540], [60, 540]];
  for (const [x, z] of CORNERS) { const d = Math.hypot(x, z) || 1; pts.push({ x: x + (x / d) * 34, z: z + (z / d) * 34 }); }
  const outline = hull(pts);
  OUTLINE = outline;   // the displacement (groundDetail) keeps off the city

  // 2. cells. The pinned centre and society are whole cells; the rest of the outline is cut into convex pieces.
  const big = 1e4;
  const cells = [];
  // the pinned centre and society are whole cells
  for (const [box, tag] of [[CENTRE_RECT, 'centre'], [SOCIETY_RECT, 'society']]) {
    cells.push({ poly: clipBox(outline, box.x0, box.x1, box.z0, box.z1), pinned: tag });
  }
  // the rest of the outline is cut into convex pieces, then each piece is split into compact Voronoi cells
  const freeBoxes = [
    [-big, -180, -big, big], [-180, 60, 180, big], [-180, 60, -big, -180],
    [60, 360, 540, big], [60, 360, -big, -120], [360, big, -big, big],
  ];
  for (const b of freeBoxes) {
    const fp = clipBox(outline, ...b);
    if (fp.length < 3 || Math.abs(area(fp)) < 2000) continue;
    const A = Math.abs(area(fp));
    const bx0 = Math.min(...fp.map((p) => p.x)), bx1 = Math.max(...fp.map((p) => p.x));
    const bz0 = Math.min(...fp.map((p) => p.z)), bz1 = Math.max(...fp.map((p) => p.z));
    const want = Math.max(1, Math.round(A / 40000));
    const seeds = [];
    for (let tries = 0; tries < 2000 && seeds.length < want; tries++) {
      const x = bx0 + R() * (bx1 - bx0), z = bz0 + R() * (bz1 - bz0);
      if (!containsConvex(fp, { x, z }, 12)) continue;
      if (seeds.some((s) => Math.hypot(s.x - x, s.z - z) < 75)) continue;
      seeds.push({ x, z });
    }
    if (seeds.length === 0) seeds.push(centroid(fp));
    for (let i = 0; i < seeds.length; i++) {
      const si = seeds[i];
      let poly = fp;
      for (let j = 0; j < seeds.length; j++) {
        if (j === i) continue;
        const sj = seeds[j];
        // the half of the plane nearer to si
        poly = clipHalf(poly, sj.x - si.x, sj.z - si.z, (sj.x * sj.x + sj.z * sj.z - si.x * si.x - si.z * si.z) / 2);
        if (poly.length < 3) break;
      }
      if (poly.length >= 3 && Math.abs(area(poly)) >= 4000) cells.push({ poly, pinned: null });
    }
  }
  cells.forEach((c, i) => { c.id = i; });

  // each cell has its own grid. The pinned ones keep the old 60 m grid at the origin.
  for (const c of cells) {
    const ce = centroid(c.poly);
    c.area = Math.abs(area(c.poly));
    if (c.pinned) c.frame = { ox: 0, oz: 0, a: 0, s: STEP };
    else {
      // the grid is centred so the cell's middle falls inside a block, not on a street
      const a = (R() - 0.5) * 0.7, s = 50 + R() * 24, h = s / 2;
      c.frame = { ox: ce.x - h * (Math.cos(a) - Math.sin(a)), oz: ce.z - h * (Math.sin(a) + Math.cos(a)), a, s };
    }
    const d = Math.hypot(ce.x, ce.z);
    if (c.pinned === 'centre') c.district = 'old';
    else if (c.pinned === 'society') c.district = 'society';
    else if (d < 230) c.district = R() < 0.4 ? 'market' : 'core';
    else if (d < 330) c.district = R() < 0.5 ? 'residential' : 'market';
    else c.district = R() < 0.5 ? 'industrial' : 'residential';
  }

  // the middle of the city is always core (offices and hotels): the two free cells nearest the centre are core. This only
  // changes a label, so the random draws above are the same as before.
  const dist = (c) => { const q = centroid(c.poly); return Math.hypot(q.x, q.z); };
  const nearest = cells.filter((c) => !c.pinned).sort((p, q) => dist(p) - dist(q));
  for (const c of nearest.slice(0, 2)) c.district = 'core';

  // 3. edges. Each cell edge is cut at every vertex lying on it, so neighbours share their edges exactly.
  const vertexList = [], vertexSeen = new Set();
  for (const c of cells) for (const p of c.poly) {
    const k = keyOf(p.x, p.z);
    if (!vertexSeen.has(k)) { vertexSeen.add(k); vertexList.push(p); }
  }
  const arts = new Map();
  const edgeKey = (p, q) => { const a = keyOf(p.x, p.z), b = keyOf(q.x, q.z); return a < b ? a + '|' + b : b + '|' + a; };
  for (const c of cells) {
    c.arts = [];
    for (let i = 0; i < c.poly.length; i++) {
      const a = c.poly[i], b = c.poly[(i + 1) % c.poly.length];
      const L = Math.hypot(b.x - a.x, b.z - a.z);
      const on = [];
      for (const v of vertexList) {
        const t = ((v.x - a.x) * (b.x - a.x) + (v.z - a.z) * (b.z - a.z)) / (L * L);
        if (t <= 1e-6 || t >= 1 - 1e-6) continue;
        const px = a.x + (b.x - a.x) * t, pz = a.z + (b.z - a.z) * t;
        if (Math.hypot(v.x - px, v.z - pz) < 0.05) on.push({ t, p: v });
      }
      on.sort((p, q) => p.t - q.t);
      const seq = [a, ...on.map((o) => o.p), b];
      for (let j = 0; j + 1 < seq.length; j++) {
        const p = seq[j], q = seq[j + 1];
        const key = edgeKey(p, q);
        if (!arts.has(key)) {
          // a gentle bend. Pinned cells are created first, so their edges stay straight (the society's gates line up).
          const len = Math.hypot(q.x - p.x, q.z - p.z);
          const Rk = rng(strHash(key));
          const n = Math.max(1, Math.floor(len / 30));
          const nx = -(q.z - p.z) / len, nz = (q.x - p.x) / len;
          const amp = c.pinned ? 0 : Math.min(BEND_MARGIN, len * 0.03);
          const line = [p];
          for (let m = 1; m < n; m++) {
            const t = m / n, bend = (Rk() - 0.5) * 2 * amp;
            line.push({ x: p.x + (q.x - p.x) * t + nx * bend, z: p.z + (q.z - p.z) * t + nz * bend });
          }
          line.push(q);
          arts.set(key, { a: p, b: q, pts: line, cum: cumOf(line), nodes: [] });
        }
        c.arts.push(arts.get(key));
      }
    }
  }

  // 4. nodes: one per place where roads meet, merged within 1.2 m
  const nodes = [];
  const hash = new Map();
  const nodeAt = (x, z) => {
    const gx = Math.floor(x / 2), gz = Math.floor(z / 2);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const list = hash.get((gx + i) + ',' + (gz + j));
      if (!list) continue;
      for (const id of list) if (Math.hypot(nodes[id].x - x, nodes[id].z - z) < 1.2) return id;
    }
    const id = nodes.length;
    nodes.push({ x, z, out: [] });
    const k = gx + ',' + gz;
    if (!hash.has(k)) hash.set(k, []);
    hash.get(k).push(id);
    return id;
  };
  for (const a of arts.values()) {
    a.nodes.push({ s: 0, id: nodeAt(a.a.x, a.a.z) });
    a.nodes.push({ s: a.cum[a.cum.length - 1], id: nodeAt(a.b.x, a.b.z) });
  }
  // a node on an avenue at arc length s
  const artNode = (a, s) => {
    const q = along(a.pts, a.cum, s);
    const id = nodeAt(q.x, q.z);
    if (!a.nodes.some((n) => n.id === id)) a.nodes.push({ s, id });
    return id;
  };

  // 5. streets: grid lines inside each cell, from one edge of the cell to the other
  const roads = [];
  for (const c of cells) {
    if (c.pinned === 'society') continue;   // society.js builds its own streets
    const { ox, oz, a, s } = c.frame;
    const U = { x: Math.cos(a), z: Math.sin(a) }, V = { x: -Math.sin(a), z: Math.cos(a) };
    const O = { x: ox, z: oz };
    const span = Math.max(...c.poly.map((p) => Math.hypot(p.x - ox, p.z - oz))) + s;
    const K = Math.ceil(span / s) + 1;
    const lines = [];
    for (let k = -K; k <= K; k++) {
      // fam 'u': a line of constant u running along V.  fam 'v': a line of constant v running along U.
      for (const fam of ['u', 'v']) {
        const P0 = fam === 'u' ? { x: O.x + k * s * U.x, z: O.z + k * s * U.z } : { x: O.x + k * s * V.x, z: O.z + k * s * V.z };
        const D = fam === 'u' ? V : U;
        if (alongEdge(c.poly, P0, D)) continue;   // a cell edge already has its avenue
        const ch = clipLine(c.poly, P0, D);
        if (!ch || ch[1] - ch[0] < 30) continue;   // no slivers
        lines.push({ fam, k, P0, D, t0: ch[0], t1: ch[1], params: [] });
      }
    }
    // the ends snap onto the nearest avenue of this cell
    for (const ln of lines) {
      for (const t of [ln.t0, ln.t1]) {
        const e = { x: ln.P0.x + ln.D.x * t, z: ln.P0.z + ln.D.z * t };
        let best = null;
        for (const art of c.arts) {
          const nr = nearestOn(art.pts, art.cum, e);
          if (!best || nr.d < best.nr.d) best = { art, nr };
        }
        ln.params.push({ id: artNode(best.art, best.nr.s), t: 0 });
      }
    }
    // crossings between the two families
    for (const A of lines) for (const B of lines) {
      if (A.fam !== 'u' || B.fam !== 'v') continue;
      const x = O.x + A.k * s * U.x + B.k * s * V.x, z = O.z + A.k * s * U.z + B.k * s * V.z;
      const tA = B.k * s, tB = A.k * s;
      if (tA < A.t0 || tA > A.t1 || tB < B.t0 || tB > B.t1) continue;
      if (!containsConvex(c.poly, { x, z }, 0.5)) continue;
      const id = nodeAt(x, z);
      A.params.push({ id, t: 0 });
      B.params.push({ id, t: 0 });
    }
    for (const ln of lines) {
      for (const p of ln.params) { const n = nodes[p.id]; p.t = (n.x - ln.P0.x) * ln.D.x + (n.z - ln.P0.z) * ln.D.z; }
      ln.params.sort((p, q) => p.t - q.t);
      const uniq = [];
      for (const p of ln.params) if (!uniq.length || uniq[uniq.length - 1].id !== p.id) uniq.push(p);
      for (let m = 0; m + 1 < uniq.length; m++) {
        roads.push({ a: uniq[m].id, b: uniq[m + 1].id, cls: 'street', pts: [nodes[uniq[m].id], nodes[uniq[m + 1].id]] });
      }
    }
  }

  // 6. avenues: each edge's nodes cut it into pieces
  for (const a of arts.values()) {
    a.nodes.sort((p, q) => p.s - q.s);
    const uniq = [];
    for (const n of a.nodes) if (!uniq.length || uniq[uniq.length - 1].id !== n.id) uniq.push(n);
    for (let m = 0; m + 1 < uniq.length; m++) {
      const s0 = uniq[m].s, s1 = uniq[m + 1].s;
      const seq = [nodes[uniq[m].id]];
      for (let i = 0; i < a.pts.length; i++) if (a.cum[i] > s0 + 0.01 && a.cum[i] < s1 - 0.01) seq.push(a.pts[i]);
      seq.push(nodes[uniq[m + 1].id]);
      roads.push({ a: uniq[m].id, b: uniq[m + 1].id, cls: 'avenue', pts: seq });
    }
  }

  // 7. pieces: the road graph. Zero-length and self-looping roads are dropped first, then the ids are assigned.
  const piece = [];
  for (const r of roads) {
    if (r.a === r.b) continue;
    const pts = r.pts.map((p) => ({ x: p.x, z: p.z }));
    const cum = cumOf(pts);
    const len = cum[cum.length - 1];
    if (len < 1) continue;
    piece.push({ id: piece.length, a: r.a, b: r.b, cls: r.cls, pts, cum, len, w: r.cls === 'avenue' ? AVENUE_HALF * 2 : ROAD_HALF * 2 });
  }
  for (const n of nodes) n.out = [];
  for (const p of piece) { nodes[p.a].out.push(p.id); nodes[p.b].out.push(p.id); }

  // 8. lots: the blocks between the streets. Each block is one lot, or two lots, or a park.
  const lots = [];
  for (const c of cells) {
    if (c.pinned === 'society') continue;
    const { ox, oz, a, s } = c.frame;
    const cs = Math.cos(a), sn = Math.sin(a);
    const world = (u, v) => ({ x: ox + u * cs - v * sn, z: oz + u * sn + v * cs });
    const margin = (c.pinned ? EDGE_SETBACK : EDGE_SETBACK + BEND_MARGIN) - 0.05;
    const span = Math.max(...c.poly.map((p) => Math.hypot(p.x - ox, p.z - oz))) + s;
    const K = Math.ceil(span / s) + 1;
    for (let ku = -K; ku < K; ku++) for (let kv = -K; kv < K; kv++) {
      let u0 = ku * s + INSET, u1 = (ku + 1) * s - INSET, v0 = kv * s + INSET, v1 = (kv + 1) * s - INSET;
      // fit the block into the district: where a corner falls outside, that side is pulled in by 2 m (down to 14 m)
      let fitted = false;
      for (let it = 0; it < 12; it++) {
        const cs = [world(u0, v0), world(u1, v0), world(u1, v1), world(u0, v1)];
        const out = cs.map((q) => !containsConvex(c.poly, q, margin));
        if (!out.some(Boolean)) { fitted = true; break; }
        if (out[0]) { u0 += 2; v0 += 2; }
        if (out[1]) { u1 -= 2; v0 += 2; }
        if (out[2]) { u1 -= 2; v1 -= 2; }
        if (out[3]) { u0 += 2; v1 -= 2; }
        if (u1 - u0 < 14 || v1 - v0 < 14) break;
      }
      if (!fitted) continue;
      if (c.pinned === 'centre' && ku === 0 && kv === 0) {
        lots.push({ id: lots.length, cell: c.id, district: 'old', kind: 'hospital', park: false,
          ox: 0, oz: 0, a: 0, cu: HOSPITAL.x, cv: HOSPITAL.z, hu: HOSPITAL.half, hv: HOSPITAL.half });
        continue;
      }
      const r = R();
      const park = !c.pinned && R() < (c.district === 'outer' || c.district === 'residential' ? 0.2 : 0.1);
      const cuC = (u0 + u1) / 2, cvC = (v0 + v1) / 2;
      const parts = park || r < 0.5 ? [[u0, u1, v0, v1]]
        : r < 0.75 ? [[u0, cuC - 2, v0, v1], [cuC + 2, u1, v0, v1]]
        : [[u0, u1, v0, cvC - 2], [u0, u1, cvC + 2, v1]];
      for (const [pu0, pu1, pv0, pv1] of parts) {
        if (pu1 - pu0 < 10 || pv1 - pv0 < 10) continue;   // too small for a building
        lots.push({ id: lots.length, cell: c.id, district: c.district, kind: park ? 'park' : 'lot', park,
          ox, oz, a, cu: (pu0 + pu1) / 2, cv: (pv0 + pv1) / 2, hu: (pu1 - pu0) / 2, hv: (pv1 - pv0) / 2 });
      }
    }
  }
  // two of the outer lots become temples
  let temples = 0;
  for (const l of lots) {
    if (temples >= 2) break;
    if (l.district === 'outer' && !l.park && l.hu > 12 && l.hv > 12) { l.kind = 'temple'; l.hu = 8; l.hv = 8; temples++; }
  }

  const bounds = {
    x0: Math.min(...outline.map((p) => p.x)), x1: Math.max(...outline.map((p) => p.x)),
    z0: Math.min(...outline.map((p) => p.z)), z1: Math.max(...outline.map((p) => p.z)),
  };

  return {
    seed, outline, bounds, cells, nodes, pieces: piece, lots,
    // a point at arc length s along a piece, with its tangent from a towards b
    pointOn(pc, s) { const q = along(pc.pts, pc.cum, s); return { x: q.x, z: q.z, tx: q.tx, tz: q.tz }; },
    // the nearest road point to (x, z)
    nearestRoad(x, z, filter) {
      let best = null;
      for (const pc of piece) {
        if (filter && !filter(pc)) continue;
        const nr = nearestOn(pc.pts, pc.cum, { x, z });
        if (!best || nr.d < best.d) best = { piece: pc, s: nr.s, d: nr.d, x: nr.x, z: nr.z };
      }
      return best;
    },
    // leaving piece pc at its end `dir` (+1 = at b, -1 = at a), pick a random onward piece.
    // Returns { piece, dir, s } where dir is +1 if the new piece is walked a->b and s is where it starts.
    next(pc, dir, rand) {
      const node = dir > 0 ? pc.b : pc.a;
      const opts = nodes[node].out.filter((id) => id !== pc.id);
      const pick = opts.length ? opts[Math.floor(rand() * opts.length)] : pc.id;
      const np = piece[pick];
      const nd = np.a === node ? 1 : -1;
      return { piece: np, dir: nd, s: nd > 0 ? 0 : np.len };
    },
    inside(x, z, margin = 0) { return containsConvex(outline, { x, z }, margin); },
    // push a point back inside the outline, keeping `margin` from its edge
    clamp(p, margin = 3) {
      for (let it = 0; it < 2; it++) for (let i = 0; i < outline.length; i++) {
        const a = outline[i], b = outline[(i + 1) % outline.length];
        const d = insideDist(a, b, p);
        if (d < margin) {
          const ex = b.x - a.x, ez = b.z - a.z, L = Math.hypot(ex, ez) || 1;
          p.x += (-ez / L) * (margin - d); p.z += (ex / L) * (margin - d);
        }
      }
      return p;
    },
    groundY,
  };
}
