// The minimap: the area around the player, turned so the way the camera faces is up.
// It draws the road network from layout.js (the roads and the avenues), the buildings, the cars and the people.
import { solids, WORLD, HOSPITAL } from './world.js';

const RANGE = 70;   // metres from the centre of the map to its edge

export function makeMinimap(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, R = W / 2, S = R / RANGE;

  return function draw(P, cars, people) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, W);
    ctx.save();
    ctx.beginPath(); ctx.arc(R, R, R - 1, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#20252b'; ctx.fillRect(0, 0, W, W);

    // world metres relative to the player -> canvas pixels, rotated by the camera yaw
    const f = [Math.sin(P.camYaw), Math.cos(P.camYaw)];
    const r = [-Math.cos(P.camYaw), Math.sin(P.camYaw)];
    ctx.setTransform(S * r[0], -S * f[0], S * r[1], -S * f[1], R, R);
    ctx.translate(-P.x, -P.z);
    const reach = RANGE + 12;

    // roads: each piece is a polyline, drawn as a wide stroke (streets and avenues), with a yellow centre on avenues
    const L = WORLD.L;
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    for (const pass of ['road', 'centre']) {
      for (const pc of L.pieces) {
        const q = pc.pts[0];
        if (Math.abs(q.x - P.x) > reach + pc.len && Math.abs(q.z - P.z) > reach + pc.len) continue;
        if (pass === 'road') { ctx.strokeStyle = '#3b3f45'; ctx.lineWidth = pc.w; }
        else { if (pc.cls !== 'avenue') continue; ctx.strokeStyle = '#f2d24a'; ctx.lineWidth = 0.35; }
        ctx.beginPath();
        ctx.moveTo(pc.pts[0].x, pc.pts[0].z);
        for (let i = 1; i < pc.pts.length; i++) ctx.lineTo(pc.pts[i].x, pc.pts[i].z);
        ctx.stroke();
      }
    }

    // buildings, and the hospital in white. Rotated lots are drawn turned to their street grid.
    for (const b of solids) {
      if (b.a === undefined) {
        if (Math.abs(b.x0 - P.x) > reach + 30 || Math.abs(b.z0 - P.z) > reach + 30) continue;
        ctx.fillStyle = b.h === HOSPITAL.h ? '#f4f4f4' : '#7b838c';
        ctx.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0);
      } else {
        if (Math.abs(b.cx - P.x) > reach + 30 || Math.abs(b.cz - P.z) > reach + 30) continue;
        ctx.save();
        ctx.translate(b.cx, b.cz); ctx.rotate(b.a);
        ctx.fillStyle = b.h === HOSPITAL.h ? '#f4f4f4' : '#7b838c';
        ctx.fillRect(-b.hu, -b.hv, b.hu * 2, b.hv * 2);
        ctx.restore();
      }
    }

    // cars: yours in green, police in red, other cars in grey
    for (const c of cars) {
      if (Math.hypot(c.x - P.x, c.z - P.z) > RANGE + 10) continue;
      ctx.save();
      ctx.translate(c.x, c.z); ctx.rotate(-c.h);
      ctx.fillStyle = c.kind === 'player' ? '#52e07a' : c.kind === 'police' ? '#ff4d4d' : '#b0b8c0';
      ctx.fillRect(-1, -2.2, 2, 4.4);
      ctx.restore();
    }
    // people: friends in blue, civilians in light grey
    for (const p of people) {
      if (!p.alive) continue;
      if (Math.hypot(p.x - P.x, p.z - P.z) > RANGE + 10) continue;
      ctx.fillStyle = p.friend ? '#5aa0ff' : '#e2e7ec';
      ctx.beginPath(); ctx.arc(p.x, p.z, 1.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // you are the arrow in the middle, and the ring around the edge
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.strokeStyle = 'rgba(45,212,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(R, R, R - 2, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(R, R - 9); ctx.lineTo(R + 6, R + 6); ctx.lineTo(R - 6, R + 6); ctx.closePath(); ctx.fill();
  };
}
