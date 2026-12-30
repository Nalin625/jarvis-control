// Driving the player's car: the steering (the wheel turns at a finite rate and springs back to the middle), the way the
// body moves (it dips under braking, lifts under acceleration, leans out of corners and bobs over the road), the
// speedometer and rev counter, and the steering wheel on the screen. Other cars keep their simple look.
import { bindWheel } from './input.js';
import { sync } from './vehicles.js';
import { impact } from './carfx.js';

const STEER_RATE = 3.2;       // how fast the wheel turns to a new place (full lock is 1, per second)
const RETURN_RATE = 3.6;      // how fast it springs back to the middle when let go
const WHEEL_R = 0.33;         // a tyre's rolling radius, metres
const LOCK = 135;             // the steering wheel's lock, degrees each way
const DIAL_MAX = 220;         // the speedometer reads to 220 km/h
const GEARS = [0, 28, 52, 80, 110, 145, 220];   // km/h where each of the six gears ends

const $ = (id) => document.getElementById(id);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const approach = (cur, target, step) => cur + clamp(target - cur, -step, step);

// the car's own motion state, made the first time it is driven
function rideOf(c) {
  return c.ride || (c.ride = { steer: 0, spin: 0, pitch: 0, roll: 0, bob: 0, t: 0, ax: 0, lat: 0, slip: 0,
    pv: c.v, ph: c.h, gear: 'N', rpm: 800 });
}

// the dial: a 240 degree sweep from 0 to 220 km/h, a tick every 10, a number every 40, a red zone from 180, and a needle
function dialMarkup() {
  const C = 100, R = 84;
  const pt = (v, r) => {
    const a = (-120 + (clamp(v, 0, DIAL_MAX) / DIAL_MAX) * 240) * Math.PI / 180;
    return [C + r * Math.sin(a), C - r * Math.cos(a)];
  };
  const arc = (v0, v1, r) => {
    const [x0, y0] = pt(v0, r), [x1, y1] = pt(v1, r);
    const large = (v1 - v0) / DIAL_MAX * 240 > 180 ? 1 : 0;
    return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  let s = `<path d="${arc(0, DIAL_MAX, R)}" fill="none" stroke="rgba(45,212,255,0.35)" stroke-width="3"/>`;
  s += `<path d="${arc(180, DIAL_MAX, R)}" fill="none" stroke="#ff5a4e" stroke-width="6"/>`;
  for (let v = 0; v <= DIAL_MAX; v += 10) {
    const major = v % 20 === 0, hot = v >= 180;
    const [x0, y0] = pt(v, R), [x1, y1] = pt(v, R - (major ? 12 : 6));
    s += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${hot ? '#ff5a4e' : '#cfeefe'}" stroke-width="${major ? 2 : 1}"/>`;
  }
  for (let v = 0; v <= DIAL_MAX; v += 40) {
    const [x, y] = pt(v, R - 26);
    s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-family="monospace" fill="#cfeefe">${v}</text>`;
  }
  s += `<g id="needle"><line x1="100" y1="100" x2="100" y2="${100 - (R - 6)}" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/></g>`;
  s += `<circle cx="100" cy="100" r="6" fill="#ffd166"/>`;
  return s;
}

// the steering wheel: a rim, three spokes and a hub, with a marker at the top that turns with it
function wheelMarkup() {
  return `<circle r="88" fill="rgba(10,20,30,0.45)" stroke="rgba(45,212,255,0.5)" stroke-width="3"/>
<circle r="66" fill="none" stroke="#1b1f24" stroke-width="15"/>
<circle r="66" fill="none" stroke="rgba(45,212,255,0.35)" stroke-width="1.5"/>
<g stroke="#aab4bd" stroke-width="9" stroke-linecap="round">
  <line x1="-50" y1="0" x2="-16" y2="6"/><line x1="50" y1="0" x2="16" y2="6"/><line x1="0" y1="52" x2="0" y2="18"/>
</g>
<circle r="20" fill="#2a3138" stroke="#2dd4ff" stroke-width="2"/>
<rect x="-6" y="-76" width="12" height="7" fill="#ffd166"/>`;
}

let needle = null;
// the last values shown (so each is only written when it changes); far away at the start, so the first frame writes them
let lastNeedle = -1e9, lastKmh = -1, lastGear = '', lastFx = -1, lastWheel = -1e9, lastRpm = -1;

// builds the dial and the wheel, and lets the wheel be turned with a finger (input.js)
export function initDrive() {
  $('dial').innerHTML = dialMarkup();
  $('wheel-svg').innerHTML = wheelMarkup();
  needle = document.getElementById('needle');
  bindWheel($('wheel'));
}

// The steering the car gets this frame. `want` is -1..1 (keys, or the wheel): the wheel turns towards it at a finite
// rate, and springs back to the middle when nothing holds it.
export function steerTowards(c, want, dt) {
  const r = rideOf(c);
  r.steer = approach(r.steer, want, (Math.abs(want) < 0.01 ? RETURN_RATE : STEER_RATE) * dt);
  return r.steer;
}

// Called after the car has moved this frame: works out the body's motion, the gear and the revs, and the tyres' grip.
export function carMotion(c, dt, handbrake) {
  const r = rideOf(c);
  if (dt <= 0) return;
  // a sudden loss of speed in one frame is a crash (a wall, or another car)
  const dv = r.pv - c.v;
  if (dv > 6) impact(clamp(dv / 25, 0.1, 0.45));
  const ax = (c.v - r.pv) / dt;                          // acceleration along the car, m/s²
  r.ax += (clamp(ax, -12, 12) - r.ax) * Math.min(1, dt * 8);
  const yawRate = wrap(c.h - r.ph) / dt;                 // how fast the car turns, rad/s
  r.lat += (c.v * yawRate - r.lat) * Math.min(1, dt * 10);   // sideways acceleration in the corner, m/s²
  r.pv = c.v; r.ph = c.h;

  // the body: the nose dips under braking and lifts under acceleration; it leans out of a corner
  r.pitch += (-r.ax * 0.0045 - r.pitch) * Math.min(1, dt * 7);
  r.roll += (clamp(r.lat * 0.0035, -0.06, 0.06) - r.roll) * Math.min(1, dt * 6);
  r.t += dt;
  const sp = Math.min(1, Math.abs(c.v) / 40);
  r.bob = Math.sin(r.t * (6 + sp * 8)) * 0.008 * sp;     // a small bob over the road, more at speed
  c.g.rotation.set(r.pitch, c.h, r.roll, 'YXZ');
  c.g.position.y += r.bob;                               // after sync() has put the car on the ground

  // the wheels roll with the road
  r.spin += c.v * dt / WHEEL_R;

  // how much the tyres are sliding: the handbrake at speed, or more sideways force than the grip holds
  r.slip = handbrake && Math.abs(c.v) > 3 ? 1 : clamp((Math.abs(r.lat) - 4) / 6, 0, 1);

  // the gears and revs, for the rev counter: each gear climbs to its top speed, then the revs drop back
  const kmh = Math.abs(c.v) * 3.6;
  if (c.v < -0.3) { r.gear = 'R'; r.rpm = 1100; }
  else if (Math.abs(c.v) <= 0.3) { r.gear = 'N'; r.rpm = 800; }
  else {
    let gi = 0;
    for (let i = 1; i <= 5; i++) if (kmh >= GEARS[i]) gi = i;
    const f = clamp((kmh - GEARS[gi]) / (GEARS[gi + 1] - GEARS[gi]), 0, 1);
    r.rpm = 1000 + 6600 * f;
    r.gear = String(gi + 1);
  }
}

// Puts the car back on its own (after getting out): no lean, the wheels straight, and the car on the ground.
export function resetRide(c) {
  const r = rideOf(c);
  r.steer = 0; r.pitch = 0; r.roll = 0; r.bob = 0; r.slip = 0; r.lat = 0; r.ax = 0;
  r.pv = c.v; r.ph = c.h;
  sync(c);
  c.g.rotation.set(0, c.h, 0, 'YXZ');
}

// The cockpit: the needle, the digits, the gear, the revs, the wheel, and the haze at speed. Called every frame in a car.
export function driveHud(c) {
  const r = rideOf(c);
  const kmh = Math.abs(c.v) * 3.6;
  const f = Math.min(1, kmh / DIAL_MAX);
  const a = -120 + f * 240;
  if (needle && Math.abs(a - lastNeedle) > 0.15) { needle.setAttribute('transform', `rotate(${a.toFixed(1)} 100 100)`); lastNeedle = a; }
  const shown = Math.round(kmh);
  if (shown !== lastKmh) { $('gkmh').textContent = shown; lastKmh = shown; }
  if (r.gear !== lastGear) { $('ggear').textContent = r.gear; lastGear = r.gear; }
  const rpm = Math.round(r.rpm / 100);
  if (rpm !== lastRpm) {
    lastRpm = rpm;
    const bar = $('grpm');
    bar.style.width = (r.rpm / 8000 * 100).toFixed(1) + '%';
    bar.style.background = r.rpm > 7000 ? '#ff5a4e' : '#2dd4ff';
  }
  const wheel = r.steer * LOCK;
  if (Math.abs(wheel - lastWheel) > 0.2) { $('wheel-rot').style.transform = `rotate(${wheel.toFixed(1)}deg)`; lastWheel = wheel; }
  const haze = f * f * 0.85;
  if (Math.abs(haze - lastFx) > 0.01) { $('speedfx').style.opacity = haze.toFixed(3); lastFx = haze; }
}
