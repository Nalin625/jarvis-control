// The minimap: the area around the player, turned so the way the camera faces is up.
import { solids, STEP, EDGE, HOSPITAL } from './world.js';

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

    // roads
    ctx.fillStyle = '#3b3f45';
    for (let k = -5; k <= 5; k++) {
      const c = k * STEP;
      ctx.fillRect(c - 6, -EDGE, 12, EDGE * 2);
      ctx.fillRect(-EDGE, c - 6, EDGE * 2, 12);
    }
    ctx.strokeStyle = '#f2d24a'; ctx.lineWidth = 0.4;
    for (let k = -5; k <= 5; k++) {
      ctx.beginPath(); ctx.moveTo(k * STEP, -EDGE); ctx.lineTo(k * STEP, EDGE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-EDGE, k * STEP); ctx.lineTo(EDGE, k * STEP); ctx.stroke();
    }

    // buildings, and the hospital in white
    for (const b of solids) {
      if (Math.abs(b.x0 - P.x) > 110 || Math.abs(b.z0 - P.z) > 110) continue;
      ctx.fillStyle = b.h === HOSPITAL.h ? '#f4f4f4' : '#7b838c';
      ctx.fillRect(b.x0, b.z0, b.x1 - b.x0, b.z1 - b.z0);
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
