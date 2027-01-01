// Sound for DOWNTOWN. Every sound is made in the browser with WebAudio, so the game ships no audio files.
// Browsers only let a page make sound after a tap, so the PLAY button calls unlock(). If the device has no
// audio, every call here does nothing.
let ctx = null, out = null, noise = null, tried = false;
let muted = false;
let sirenNodes = null, engineNodes = null;
const LEVEL = 0.7;

function audio() {
  if (ctx) return ctx;
  if (tried) return null;
  tried = true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch (e) { return null; }
  out = ctx.createGain();
  out.gain.value = muted ? 0 : LEVEL;
  out.connect(ctx.destination);
  // one shared buffer of white noise for shots and crashes
  noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.6), ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

// the phone's sound stops while the app is in the background, and comes back with it
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {});
  else ctx.resume().catch(() => {});
});

export function unlock() {
  const c = audio();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

// one tone: a wave that starts at f0, glides to f1, and fades out over `secs`
function tone(type, f0, f1, secs, vol) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + secs);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + secs);
  o.connect(g); g.connect(out);
  o.start(t); o.stop(t + secs + 0.02);
}

// a burst of noise through a low-pass filter, fading out over `secs`
function burst(cutoff, secs, vol) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  src.buffer = noise;
  f.type = 'lowpass'; f.frequency.value = cutoff;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + secs);
  src.connect(f); f.connect(g); g.connect(out);
  src.start(t, Math.random() * 0.2);
  src.stop(t + secs + 0.02);
}

// the tyres squealing: a looping band of noise whose loudness follows how hard the tyres are sliding (0..1)
let squealNodes = null;
export function squeal(amount) {
  const c = audio();
  if (!c) return;
  if (!squealNodes) {
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noise; src.loop = true;
    f.type = 'bandpass'; f.frequency.value = 2300; f.Q.value = 6;
    g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(out);
    src.start();
    squealNodes = { f, g };
  }
  const t = c.currentTime;
  squealNodes.f.frequency.setTargetAtTime(2100 + 500 * Math.min(1, amount), t, 0.08);
  squealNodes.g.gain.setTargetAtTime(Math.min(0.09, amount * 0.09), t, 0.06);
}

// ---- the one-off sounds -------------------------------------------------------------------------
export function shot(vol = 1) {
  burst(2200, 0.12, 0.5 * vol);
  tone('sine', 160, 45, 0.18, 0.7 * vol);
}
export function hurt() {
  tone('sine', 140, 40, 0.3, 0.8);
  burst(500, 0.15, 0.25);
}
export function kill() {
  tone('triangle', 700, 1300, 0.14, 0.18);
}
export function crash() {
  burst(700, 0.45, 0.6);
  tone('sine', 90, 30, 0.35, 0.6);
}
// a footstep on the pavement: a soft thud, a little heavier when running
export function step(run) {
  burst(run ? 900 : 650, 0.05, run ? 0.16 : 0.12);
}
export function jump() {
  tone('sine', 220, 330, 0.1, 0.12);
}
// the landing: heavier the harder the fall (hit is 0 to 1)
export function land(hit) {
  burst(320, 0.12, 0.08 + 0.25 * hit);
  tone('sine', 110, 55, 0.14, 0.08 + 0.25 * hit);
}
// a short click for getting in (up) or out (down) of a car
export function click(up) {
  tone('square', up ? 520 : 780, up ? 780 : 520, 0.06, 0.1);
}

// ---- the looping sounds -------------------------------------------------------------------------
// rain on the roofs and the road: quiet noise through a low filter, fading with the rain (weather.js)
let rainNodes = null;
export function rain(amount) {
  const c = audio();
  if (!c) return;
  if (!rainNodes) {
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noise; src.loop = true;
    f.type = 'lowpass'; f.frequency.value = 1600;
    g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(out);
    src.start();
    rainNodes = { g };
  }
  rainNodes.g.gain.setTargetAtTime(0.06 * amount, c.currentTime, 0.4);
}
// thunder: a long low rumble, which the weather plays a second or two after each flash
export function thunder(vol = 1) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime;
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  src.buffer = noise; src.loop = true;
  f.type = 'lowpass'; f.frequency.value = 170;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.55 * vol, t + 0.08);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
  src.connect(f); f.connect(g); g.connect(out);
  src.start(t, Math.random() * 0.3);
  src.stop(t + 3);
}
// the police siren: a wave that sweeps up and down while there is a wanted level
export function siren(on) {
  const c = audio();
  if (!c) return;
  if (on && !sirenNodes) {
    const o = c.createOscillator(), lfo = c.createOscillator(), depth = c.createGain(), g = c.createGain();
    o.type = 'triangle';
    o.frequency.value = 820;
    lfo.frequency.value = 0.9;
    depth.gain.value = 240;
    lfo.connect(depth); depth.connect(o.frequency);
    g.gain.value = 0.06;
    o.connect(g); g.connect(out);
    o.start(); lfo.start();
    sirenNodes = { o, lfo, g };
  } else if (!on && sirenNodes) {
    const { o, lfo, g } = sirenNodes;
    sirenNodes = null;
    g.gain.setTargetAtTime(0, c.currentTime, 0.05);
    o.stop(c.currentTime + 0.3); lfo.stop(c.currentTime + 0.3);
  }
}

// the car engine: a low hum that rises with speed while you are driving
export function engine(speed, on, rpm = 0) {
  const c = audio();
  if (!c) return;
  if (on && !engineNodes) {
    const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth';
    f.type = 'lowpass'; f.frequency.value = 500;
    g.gain.value = 0;
    o.connect(f); f.connect(g); g.connect(out);
    o.start();
    engineNodes = { o, g };
  }
  if (!engineNodes) return;
  const t = c.currentTime;
  // the pitch follows the rev counter when there is one (driving.js), and the speed otherwise
  const hz = rpm > 0 ? 35 + rpm / 90 : 38 + Math.min(48, speed) * 2.2;
  engineNodes.o.frequency.setTargetAtTime(hz, t, 0.1);
  engineNodes.g.gain.setTargetAtTime(on ? 0.035 + Math.min(0.03, speed * 0.002) : 0, t, 0.1);
}

// ---- the mute switch ----------------------------------------------------------------------------
export function isMuted() { return muted; }
export function toggleMute() {
  muted = !muted;
  if (ctx && out) out.gain.setTargetAtTime(muted ? 0 : LEVEL, ctx.currentTime, 0.05);
  return muted;
}
