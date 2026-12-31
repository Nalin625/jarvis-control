// Weather: clear, partly cloudy, overcast, fog, rain and thunderstorms. A weather is a set of targets for the clouds, the
// light, the fog, the rain and the wet ground. The values ease towards their targets over several seconds, so a change
// is never a cut. The weather changes by itself every few minutes of play; set() changes it at once (for tests).
import * as THREE from 'three';
import { createRain } from './rain.js';
import * as sfx from './sound.js';

// cover: how much of the sky is cloud (0 clear to 1 covered). overcast: how grey and dark the clouds and the sky are.
// sun: how much sunlight gets through. fogNear and fogFar: the fog's distances, metres. tint: how far the fog goes to
// grey. rain: how hard it rains (0 to 1). wet: how wet the ground is (puddles and shine). storm: 1 for lightning.
export const WEATHER = {
  clear:    { cover: 0.0, overcast: 0.0, sun: 1.0,  fogNear: 190, fogFar: 680, tint: 0.0,  rain: 0.0, wet: 0.0,  storm: 0 },
  partly:   { cover: 0.5, overcast: 0.1, sun: 0.85, fogNear: 170, fogFar: 620, tint: 0.15, rain: 0.0, wet: 0.0,  storm: 0 },
  overcast: { cover: 1.0, overcast: 0.7, sun: 0.35, fogNear: 120, fogFar: 460, tint: 0.5,  rain: 0.0, wet: 0.1,  storm: 0 },
  fog:      { cover: 0.8, overcast: 0.8, sun: 0.25, fogNear: 8,   fogFar: 120, tint: 1.0,  rain: 0.0, wet: 0.15, storm: 0 },
  rain:     { cover: 1.0, overcast: 0.9, sun: 0.22, fogNear: 110, fogFar: 380, tint: 0.7,  rain: 0.7, wet: 1.0,  storm: 0 },
  storm:    { cover: 1.0, overcast: 1.0, sun: 0.1,  fogNear: 90,  fogFar: 320, tint: 0.85, rain: 1.0, wet: 1.0,  storm: 1 },
};
export const LABEL = { clear: 'CLEAR SKY', partly: 'PARTLY CLOUDY', overcast: 'OVERCAST', fog: 'FOG', rain: 'RAIN', storm: 'THUNDERSTORM' };
const WEIGHT = { clear: 3, partly: 3, overcast: 2, fog: 1, rain: 2, storm: 1 };
const KEYS = ['cover', 'overcast', 'sun', 'fogNear', 'fogFar', 'tint', 'rain', 'wet', 'storm'];
const TAU = 6;               // seconds: the time constant of a change (about 20 seconds to settle)
const GAP = [150, 300];      // seconds of play between weather changes (one game hour is one real minute)

// the lightning: a flash that dies away, with a second flicker just after the first
const flashAt = (t) => 0.9 * Math.exp(-t * 9) + 0.55 * Math.exp(-Math.pow((t - 0.2) / 0.03, 2));

// L: the lighting (lighting.js); LIGHT: the lamps, puddles and so on (world.js). onChange(name) runs on a change of weather.
export function createWeather(scene, L, LIGHT, { onChange } = {}) {
  const rain = createRain(scene);
  const lastCam = new THREE.Vector3();
  let name = 'partly';
  let target = WEATHER[name];
  const cur = { ...target, flash: 0 };
  let timer = 90;                       // seconds until the weather next changes
  let nextStrike = 4, strike = -1, thunderIn = -1;

  // the ground that gets wet: each standard material's own roughness and reflection, to scale from
  const wetMats = [];
  const seen = new Set();
  scene.traverse((o) => {
    if (!o.material) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!m.isMeshStandardMaterial || seen.has(m)) continue;
      seen.add(m);
      wetMats.push({ m, r: m.roughness, e: m.envMapIntensity === undefined ? 1 : m.envMapIntensity });
    }
  });
  let wetNow = -1;
  function applyWet(w) {
    if (Math.abs(w - wetNow) < 0.004) return;
    wetNow = w;
    for (const e of wetMats) { e.m.roughness = e.r * (1 - 0.55 * w); e.m.envMapIntensity = e.e * (1 + 0.35 * w); }
  }

  let rainSent = 0;
  function push(dt) {
    L.setWeather(cur);
    LIGHT.puddles.setWet(cur.wet);
    applyWet(cur.wet);
    if (cur.rain > 0.005 || rainSent > 0) { sfx.rain(cur.rain); rainSent = cur.rain < 0.005 ? 0 : cur.rain; }
    const e = Math.sin(Math.PI * (L.getHour() - 6) / 12);                // the sun's height, as lighting.js reads it
    const day = Math.min(1, Math.max(0, (e + 0.05) / 0.2));
    rain.update(dt, lastCam, cur.rain, [0.5 + 0.9 * cur.storm, 0.15], day);
  }

  function set(next, instant = false) {
    if (!WEATHER[next]) return;
    name = next;
    target = WEATHER[next];
    if (instant) {
      for (const k of KEYS) cur[k] = target[k];
      strike = -1; thunderIn = -1;
    }
    push(0);
    if (!instant && onChange) onChange(next);
  }

  // every frame: dt is the play time (0 while paused), camPos the camera
  function update(dt, camPos) {
    lastCam.copy(camPos);
    if (dt > 0) {
      timer -= dt;
      if (timer <= 0) {
        const others = Object.keys(WEIGHT).filter((n) => n !== name);
        let r = Math.random() * others.reduce((s, n) => s + WEIGHT[n], 0);
        let pick = others[others.length - 1];
        for (const n of others) { r -= WEIGHT[n]; if (r <= 0) { pick = n; break; } }
        timer = GAP[0] + Math.random() * (GAP[1] - GAP[0]);
        set(pick);
      }
      const k = 1 - Math.exp(-dt / TAU);
      for (const key of KEYS) cur[key] += (target[key] - cur[key]) * k;
      if (cur.storm > 0.5) {
        nextStrike -= dt;
        if (nextStrike <= 0) { strike = 0; nextStrike = 5 + Math.random() * 9; thunderIn = 0.6 + Math.random() * 2.4; }
      }
      if (strike >= 0) { strike += dt; if (strike > 1.3) strike = -1; }
      if (thunderIn > 0) { thunderIn -= dt; if (thunderIn <= 0) { thunderIn = -1; sfx.thunder(0.5 + 0.5 * Math.random()); } }
    }
    cur.flash = strike >= 0 ? flashAt(strike) : 0;
    push(dt);
  }

  push(0);
  return { update, set, name: () => name };
}
