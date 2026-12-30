// Keyboard and touch input. The game reads it once per frame with input(), and reads one-shot presses with take().
const keys = new Set();
const pulses = new Set();                 // one-shot presses: 'act', 'reload', 'jump'
// wheel: the steering wheel's turn in degrees (±135 is full lock); gas, pedal (brake) and hb (handbrake) are held pedals
const touch = { sx: 0, sy: 0, fire: false, jump: false, run: false, wheel: 0, gas: false, pedal: false, hb: false };
const clamp1 = (x) => Math.max(-1, Math.min(1, x));
let lookDx = 0, lookDy = 0;

window.addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.repeat) return;
  if (e.code === 'KeyE') pulses.add('act');
  if (e.code === 'KeyR') pulses.add('reload');
  if (e.code === 'KeyQ') pulses.add('phone');
  if (e.code === 'Space') pulses.add('jump');
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());

// The frame's movement: sx (right +), sy (forward +), look (turn and pitch), and the held buttons.
export function input() {
  const k = (c) => keys.has(c);
  const kx = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0), ky = (k('KeyW') ? 1 : 0) - (k('KeyS') ? 1 : 0);
  // in a car: W is the gas, S the brake (and reverse from a stop), A and D steer, and Space is the handbrake
  return {
    sx: clamp1(kx + touch.sx),
    sy: clamp1(ky + touch.sy + (touch.gas ? 1 : 0) - (touch.pedal ? 1 : 0)),
    steer: clamp1(kx + touch.wheel / 135),
    turn: (k('ArrowRight') ? 1 : 0) - (k('ArrowLeft') ? 1 : 0),
    tilt: (k('ArrowDown') ? 1 : 0) - (k('ArrowUp') ? 1 : 0),
    fire: k('KeyF') || touch.fire,
    brake: k('Space') || touch.jump || touch.hb,   // the handbrake: Space, the handbrake button (and jump, as before)
    run: k('ShiftLeft') || k('ShiftRight') || touch.run,
  };
}

export function take(name) {
  if (!pulses.has(name)) return false;
  pulses.delete(name);
  return true;
}

// Drag on the right side of the screen turns the camera. Returns the drag since the last call.
export function takeLook() {
  const r = { dx: lookDx, dy: lookDy };
  lookDx = 0; lookDy = 0;
  return r;
}

// A held button: the class 'on' lights it while the finger is down (the CSS shows it).
const down = (el, on, off) => {
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.classList.add('on');
    on();
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* synthetic pointers */ }
  });
  const up = (e) => { e.preventDefault(); el.classList.remove('on'); off(); };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', up);
};

export function bindButtons() {
  const q = (id) => document.getElementById(id);
  down(q('btn-fire'), () => { touch.fire = true; }, () => { touch.fire = false; });
  down(q('btn-jump'), () => { touch.jump = true; pulses.add('jump'); }, () => { touch.jump = false; });
  down(q('btn-run'), () => { touch.run = true; }, () => { touch.run = false; });
  down(q('btn-act'), () => { pulses.add('act'); }, () => {});
  down(q('btn-reload'), () => { pulses.add('reload'); }, () => {});
  down(q('btn-gas'), () => { touch.gas = true; }, () => { touch.gas = false; });
  down(q('btn-brake'), () => { touch.pedal = true; }, () => { touch.pedal = false; });
  down(q('btn-hb'), () => { touch.hb = true; }, () => { touch.hb = false; });
}

// The steering wheel: grab the rim and turn it. It turns with your finger up to its lock and springs back when let go.
export function bindWheel(el) {
  let id = null, cx = 0, cy = 0;
  const move = (e) => {
    if (e.pointerId !== id) return;
    const a = Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI;   // 0 = straight up, clockwise is positive
    touch.wheel = Math.max(-135, Math.min(135, a));
  };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    id = e.pointerId;
    const r = el.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    move(e);
    try { el.setPointerCapture(id); } catch (_) { /* synthetic pointers */ }
  });
  el.addEventListener('pointermove', move);
  const end = (e) => { if (e.pointerId !== id) return; id = null; touch.wheel = 0; };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}

export function bindStick(el, knob) {
  const R = 55;
  let id = null, cx = 0, cy = 0;
  const move = (e) => {
    if (e.pointerId !== id) return;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const d = Math.hypot(dx, dy), k = d > R ? R / d : 1;
    dx *= k; dy *= k;
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    touch.sx = dx / R; touch.sy = -dy / R;
  };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    id = e.pointerId;
    const r = el.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    move(e);
    try { el.setPointerCapture(id); } catch (_) { /* synthetic pointers */ }
  });
  el.addEventListener('pointermove', move);
  const end = (e) => {
    if (e.pointerId !== id) return;
    id = null; touch.sx = 0; touch.sy = 0;
    knob.style.transform = 'translate(0px, 0px)';
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

// Two taps close together in time and place: a double tap on a phone, or a double click with the mouse.
export function bindDoubleTap(el, fn) {
  let last = null;
  el.addEventListener('pointerdown', (e) => {
    const t = performance.now();
    if (last && t - last.t < 350 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30) { last = null; fn(); }
    else last = { t, x: e.clientX, y: e.clientY };
  });
}

export function bindLook(el) {
  let id = null, lx = 0, ly = 0;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    id = e.pointerId; lx = e.clientX; ly = e.clientY;
    try { el.setPointerCapture(id); } catch (_) { /* synthetic pointers */ }
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    lookDx += e.clientX - lx; lookDy += e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
  });
  const end = (e) => { if (e.pointerId === id) id = null; };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}
