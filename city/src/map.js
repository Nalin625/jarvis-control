// The full map: the whole city from above, north at the top. It opens from the MAP button or a double tap on the minimap.
// The ground, roads, trees, blocks and the society are drawn once into a picture, the first time the map opens.
// Each time it is shown, that picture is panned and zoomed, and the police and friends are drawn live on top.
// A tap (no drag) picks a spot; TELEPORT HERE sends the player there through onTeleport(x, z).
import { solids, trees, WORLD } from './world.js';
import { HOSPITAL, SOCIETY_RECT } from './layout.js';

const K_MAX = 2;          // picture pixels per metre (the picture is at most 2048 pixels across)
const ZOOM_MAX = 3.5;     // screen pixels per metre, most zoomed in
const OPEN_ZOOM = 1.1;    // the zoom the map opens at, centred on the player
const TAP_SLOP = 10;      // screen pixels a finger may wander and still count as a tap
const C = {
  off: '#171c21', ground: '#20252b', edge: '#4a5560', society: '#26372c', road: '#3b3f45', avenue: '#f2d24a',
  tree: '#2f5a3a', low: '#6b737b', mid: '#7f8891', tall: '#98a2ab', hospital: '#f4f4f4',
};

function line(g, pts) {
  g.beginPath();
  pts.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)));
  g.stroke();
}

// The picture of the city, in metres: K picture pixels to the metre, so world (x, z) is at ((x - X0) K, (z - Z0) K).
function buildPicture() {
  const b = WORLD.L.bounds, pad = 12;
  const X0 = b.x0 - pad, Z0 = b.z0 - pad, Wm = b.x1 - b.x0 + 2 * pad, Hm = b.z1 - b.z0 + 2 * pad;
  const K = Math.min(K_MAX, 2048 / Math.max(Wm, Hm));
  const c = document.createElement('canvas');
  c.width = Math.ceil(Wm * K); c.height = Math.ceil(Hm * K);
  const g = c.getContext('2d');
  g.setTransform(K, 0, 0, K, -X0 * K, -Z0 * K);
  g.lineJoin = 'round';

  g.fillStyle = C.off; g.fillRect(X0, Z0, Wm, Hm);
  g.beginPath();
  WORLD.L.outline.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)));
  g.closePath();
  g.fillStyle = C.ground; g.fill();
  g.lineWidth = 2; g.strokeStyle = C.edge; g.stroke();

  const s = SOCIETY_RECT;
  g.fillStyle = C.society; g.fillRect(s.x0, s.z0, s.x1 - s.x0, s.z1 - s.z0);

  // roads (each piece is a polyline with its own width), then the yellow centre lines of the avenues
  g.lineCap = 'butt';
  const pieces = WORLD.L.pieces;
  g.strokeStyle = C.road;
  for (const pc of pieces) { g.lineWidth = pc.w; line(g, pc.pts); }
  g.strokeStyle = C.avenue; g.lineWidth = 0.4;
  for (const pc of pieces) if (pc.cls === 'avenue') line(g, pc.pts);

  // trees: a dark round canopy, a little wider than the trunk's reach
  g.fillStyle = C.tree;
  for (const t of trees) {
    g.beginPath(); g.arc(t.x, t.z, Math.max(1.8, t.r * 2.4), 0, Math.PI * 2); g.fill();
  }

  // the blocks, shaded by height, and the hospital in white (the same test as the minimap)
  for (const b2 of solids) {
    g.fillStyle = b2.h === HOSPITAL.h ? C.hospital : b2.h >= 40 ? C.tall : b2.h >= 12 ? C.mid : C.low;
    if (b2.a === undefined) g.fillRect(b2.x0, b2.z0, b2.x1 - b2.x0, b2.z1 - b2.z0);
    else { g.save(); g.translate(b2.cx, b2.cz); g.rotate(b2.a); g.fillRect(-b2.hu, -b2.hv, b2.hu * 2, b2.hv * 2); g.restore(); }
  }
  return { canvas: c, X0, Z0, Wm, Hm };
}

export function makeFullMap(root, canvas, onTeleport = () => {}) {
  const ctx = canvas.getContext('2d');
  const view = { cx: 0, cz: 0, z: OPEN_ZOOM };   // the centre (world metres) and the zoom (screen pixels per metre)
  const touches = new Map();
  const hint = root.querySelector('#fm-hint'), selBox = root.querySelector('#fm-sel');
  let base = null, open = false, W = 1, H = 1, dpr = 1, zMin = 0.2, me = null, pinch = 0;
  let sel = null;     // the spot picked by a tap, in world metres: { x, z }
  let tap = null;     // the finger that may still turn out to be a tap: { id, x, y, moved }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (base) zMin = Math.min(W / base.Wm, H / base.Hm) * 0.95;   // the whole city fits on screen at the least zoom
  }
  function clampView() {
    const b = WORLD.L.bounds;
    view.cx = Math.min(b.x1, Math.max(b.x0, view.cx));
    view.cz = Math.min(b.z1, Math.max(b.z0, view.cz));
  }
  // zoom to z, keeping the point under screen position (sx, sy) where it is
  function zoomAt(z, sx, sy) {
    const nz = Math.min(ZOOM_MAX, Math.max(zMin, z));
    const wx = view.cx + (sx - W / 2) / view.z, wz = view.cz + (sy - H / 2) / view.z;
    view.z = nz;
    view.cx = wx - (sx - W / 2) / nz; view.cz = wz - (sy - H / 2) / nz;
    clampView();
  }
  const local = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function pair() {
    const [a, b] = [...touches.values()];
    return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  // the bar under the top of the map: the hint, or the TELEPORT HERE and CANCEL buttons once a spot is picked
  function showSel() {
    hint.classList.toggle('hidden', !!sel);
    selBox.classList.toggle('hidden', !sel);
  }
  function pick(p) {
    sel = { x: view.cx + (p.x - W / 2) / view.z, z: view.cz + (p.y - H / 2) / view.z };
    showSel();
  }
  function clearSel() { sel = null; showSel(); }
  showSel();

  // drag to pan; two fingers (or the wheel) to zoom; a tap picks a spot
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointers */ }
    const p = local(e);
    touches.set(e.pointerId, p);
    if (touches.size === 1) tap = { id: e.pointerId, x: p.x, y: p.y, moved: false };
    else if (tap) tap.moved = true;          // a second finger: this is a pinch, not a tap
    if (touches.size === 2) pinch = pair().d;
  });
  canvas.addEventListener('pointermove', (e) => {
    const prev = touches.get(e.pointerId);
    if (!prev) return;
    const p = local(e);
    touches.set(e.pointerId, p);
    if (tap && tap.id === e.pointerId && Math.hypot(p.x - tap.x, p.y - tap.y) > TAP_SLOP) tap.moved = true;
    if (touches.size === 1) {
      view.cx -= (p.x - prev.x) / view.z; view.cz -= (p.y - prev.y) / view.z;
      clampView();
    } else if (touches.size === 2) {
      const q = pair();
      if (pinch > 0 && q.d > 0) zoomAt(view.z * q.d / pinch, q.x, q.y);
      pinch = q.d;
    }
  });
  const release = (e, ended) => {
    const isTap = ended && tap && tap.id === e.pointerId && !tap.moved && touches.size === 1;
    touches.delete(e.pointerId);
    pinch = touches.size === 2 ? pair().d : 0;
    if (touches.size === 0) tap = null;
    if (isTap) pick(local(e));
  };
  canvas.addEventListener('pointerup', (e) => release(e, true));
  canvas.addEventListener('pointercancel', (e) => release(e, false));
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = local(e);
    zoomAt(view.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p.x, p.y);
  }, { passive: false });

  function openMap(P) {
    if (!base) base = buildPicture();
    me = P;
    resize();
    view.z = Math.min(ZOOM_MAX, Math.max(zMin, OPEN_ZOOM));
    view.cx = P.x; view.cz = P.z;
    clampView();
    clearSel();
    open = true;
    root.classList.remove('hidden');
  }
  function closeMap() {
    open = false;
    touches.clear(); tap = null;
    clearSel();
    root.classList.add('hidden');
  }

  root.querySelector('#fm-close').addEventListener('click', closeMap);
  root.querySelector('#fm-in').addEventListener('click', () => zoomAt(view.z * 1.5, W / 2, H / 2));
  root.querySelector('#fm-out').addEventListener('click', () => zoomAt(view.z / 1.5, W / 2, H / 2));
  root.querySelector('#fm-me').addEventListener('click', () => {
    if (!me) return;
    view.cx = me.x; view.cz = me.z;
    clampView();
  });
  root.querySelector('#fm-cancel').addEventListener('click', clearSel);
  root.querySelector('#fm-tp').addEventListener('click', () => {
    if (!sel) return;
    const spot = sel;
    closeMap();
    onTeleport(spot.x, spot.z);
  });
  window.addEventListener('keydown', (e) => { if (open && e.code === 'Escape') closeMap(); });
  window.addEventListener('resize', () => { if (open) { resize(); clampView(); } });

  function label(g, text, x, y, colour) {
    g.lineWidth = 3; g.strokeStyle = 'rgba(5,8,11,0.9)';
    g.strokeText(text, x, y);
    g.fillStyle = colour; g.fillText(text, x, y);
  }
  function dot(g, x, y, r, colour) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = colour; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = '#05080b'; g.stroke();
  }

  // one frame of the map: the picture, then the labels, the police, the friends, the picked spot and you
  function draw(P, cars, people) {
    if (!open || !base) return;
    const k = view.z;
    const sx = (x) => W / 2 + (x - view.cx) * k, sy = (z) => H / 2 + (z - view.cz) * k;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = C.off; ctx.fillRect(0, 0, W, H);

    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W / 2 - view.cx * k), dpr * (H / 2 - view.cz * k));
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(base.canvas, base.X0, base.Z0, base.Wm, base.Hm);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const s = SOCIETY_RECT;
    label(ctx, 'SOCIETY', sx((s.x0 + s.x1) / 2), sy((s.z0 + s.z1) / 2), '#7ff0a6');
    label(ctx, 'HOSPITAL', sx(HOSPITAL.x), sy(HOSPITAL.z) - 18, '#ffffff');

    for (const c of cars) if (c.kind === 'police') dot(ctx, sx(c.x), sy(c.z), 4.5, '#ff4d4d');
    for (const p of people) if (p.alive && p.friend) dot(ctx, sx(p.x), sy(p.z), 4, '#5aa0ff');

    // the picked spot: a gold ring and crosshair, with the distance from you
    if (sel) {
      const mx = sx(sel.x), my = sy(sel.z);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(mx, my, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mx - 19, my); ctx.lineTo(mx - 7, my); ctx.moveTo(mx + 7, my); ctx.lineTo(mx + 19, my);
      ctx.moveTo(mx, my - 19); ctx.lineTo(mx, my - 7); ctx.moveTo(mx, my + 7); ctx.lineTo(mx, my + 19);
      ctx.stroke();
      label(ctx, Math.round(Math.hypot(sel.x - P.x, sel.z - P.z)) + ' m', mx, my - 28, '#ffd166');
    }

    // you: an arrow along the way the camera faces (north is the top of the map)
    const ax = sx(P.x), ay = sy(P.z);
    const fx = Math.sin(P.camYaw), fz = Math.cos(P.camYaw);
    ctx.beginPath(); ctx.arc(ax, ay, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(45,212,255,0.25)'; ctx.fill();
    ctx.save();
    ctx.translate(ax, ay); ctx.rotate(Math.atan2(fz, fx));
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-7, 7); ctx.lineTo(-4, 0); ctx.lineTo(-7, -7); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#05080b'; ctx.lineWidth = 2;
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  return {
    open: openMap,
    close: closeMap,
    isOpen: () => open,
    draw,
    state: () => ({ open, cx: view.cx, cz: view.cz, z: view.z, zMin, sel }),
  };
}
