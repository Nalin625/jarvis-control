// Lighting and rendering for the city: the sun and its shadows, the day and night cycle, the sky and the fog, the
// lamps and shop windows at night, contact shadows along the foot of the buildings, and how much each material
// reflects. Everything is cheap enough for a phone: one sun, one hemisphere light, one merged mesh for the contact
// shadows, and only colour changes as the time of day moves on.
import * as THREE from 'three';
import { makeNightHdri } from './hdri.js';

const SHADOW_MAP = 1024;     // 1024 is enough at this range, and it is much cheaper on a phone than 2048
const SHADOW_HALF = 45;      // the shadowed area is 45 m each way from the player
const SUN_DIST = 120;        // the sun's position is this far from the player (inside the shadow camera's range)
const DAY_MINUTES = 24;      // real minutes for one full day (one game hour is one real minute)
const START_HOUR = 9;        // the game starts in the morning

const SUN = { day: 0xfff1dc, dusk: 0xffb27a, night: 0x8fa6d6 };
const SKY = { day: 0xcfe3f5, night: 0x243752, ground: 0x6d6a5f, groundNight: 0x1f2226 };
const FOG = { day: 0xdfe6ea, night: 0x1a2232, dusk: 0xe6a88a };
// the weather greys the fog towards this, by its own amount (weather.js)
const GREY = { day: new THREE.Color(0xaab3ba), night: new THREE.Color(0x262e3a) };
const greyNow = new THREE.Color();
// the weather with no weather: clear and calm (weather.js sets the real one every frame)
const CLEAR_WX = { cover: 0, overcast: 0, sun: 1, fogNear: 190, fogFar: 680, tint: 0, rain: 0, wet: 0, storm: 0, flash: 0 };

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const scratch = new THREE.Color();

// The direction from the city towards the sun for an hour (0 to 24). At 6 it is on the east horizon, at noon high up,
// at 18 on the west horizon. Before 6 and after 18 the sun is below the ground, so the y value is below 0 (night).
export function sunDirFor(hour) {
  const th = Math.PI * (hour - 6) / 12;
  return new THREE.Vector3(Math.cos(th), Math.sin(th), 0.45).normalize();
}

// The sun, the hemisphere light, and the apply() that sets colours and intensities for the current hour.
export function createLighting(scene, renderer, sky, LIGHT) {
  const hemi = new THREE.HemisphereLight(SKY.day, SKY.ground, 0.8);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(SUN.day, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(SHADOW_MAP, SHADOW_MAP);
  Object.assign(sun.shadow.camera, { left: -SHADOW_HALF, right: SHADOW_HALF, top: SHADOW_HALF, bottom: -SHADOW_HALF, near: 1, far: 320 });
  sun.shadow.camera.layers.enable(1);   // the grass shadow casters are on layer 1 (grass.js): only the shadow pass draws them
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  let wx = CLEAR_WX;
  let hour = START_HOUR;
  let dir = sunDirFor(hour);

  // the reflection and fill map: the studio room by day (set in main.js), the night sky after dark (hdri.js)
  const dayEnv = scene.environment, nightEnv = makeNightHdri(renderer);
  let night = false;
  const setEnv = (on) => {
    if (on === night) return;
    night = on;
    scene.environment = on ? nightEnv : dayEnv;
  };

  const apply = () => {
    dir = sunDirFor(hour);
    const e = dir.y;                                               // the sun's height: below 0 is night
    const day = clamp01((e + 0.05) / 0.2);                         // 1 in full daylight, 0 at night
    const warm = clamp01(1 - Math.max(e, 0) / 0.4);                // 1 at the horizon (dawn and dusk), 0 at midday
    sun.color.set(SUN.day).lerp(scratch.set(SUN.dusk), warm).lerp(scratch.set(SUN.night), 1 - day);
    sun.intensity = 2.2 * day * wx.sun;
    // grey skies scatter more of the light down, so the sky light is stronger under cloud; lightning lights the city
    hemi.intensity = (0.22 + (0.8 - 0.22) * day) * (1 + 0.3 * wx.overcast) + 1.4 * wx.flash;
    hemi.color.set(SKY.night).lerp(scratch.set(SKY.day), day);
    hemi.groundColor.set(SKY.groundNight).lerp(scratch.set(SKY.ground), day);
    if (scene.fog) {
      scene.fog.color.set(FOG.night).lerp(scratch.set(FOG.day), day).lerp(scratch.set(FOG.dusk), warm * day * 0.5);   // the haze warms at sunset
      scene.fog.color.lerp(greyNow.copy(GREY.night).lerp(GREY.day, day), wx.tint);   // the weather greys it
      scene.fog.near = wx.fogNear;
      scene.fog.far = wx.fogFar;
    }
    sky.setLight({ dir, day, warm, sunColor: sun.color, fogColor: scene.fog ? scene.fog.color : null });   // the sky follows the hour
    sky.setWeather(wx);                                                                                  // ...and the weather
    setEnv(day < (night ? 0.45 : 0.3));   // the night sky takes over once the sun is down; the margin stops dusk flicker
    if (LIGHT.lampMat) LIGHT.lampMat.emissiveIntensity = 0.4 + (1 - day) * 2.6;      // the street lamps come on at dusk
    if (LIGHT.shopGlowMat) LIGHT.shopGlowMat.emissiveIntensity = (1 - day) * 0.9;     // the shop windows light up at night
    if (LIGHT.carLampMat) LIGHT.carLampMat.emissiveIntensity = 0.5 + (1 - day) * 1.4;   // car headlights: dim by day, bright at night
    if (LIGHT.lampBeams) LIGHT.lampBeams.setNight(1 - day);                             // the street lamps' beams and halos (beams.js)
    if (LIGHT.puddles) LIGHT.puddles.setNight(1 - day);   // the wet puddles and their reflections at night (puddles.js)
    if (LIGHT.windowMat) LIGHT.windowMat.emissiveIntensity = (1 - day) * 1.3;        // the lit windows of the flats and offices
    if (LIGHT.poolMat) LIGHT.poolMat.opacity = (1 - day) * 0.6;                       // the warm pools under the street lamps
    renderer.toneMappingExposure = (1.05 + (1 - day) * 0.12) * (1 - 0.06 * wx.overcast);
  };
  apply();

  return {
    // called every frame of play: the clock moves on, and the colours follow it
    tick(dt) { hour = (hour + dt * 24 / (DAY_MINUTES * 60)) % 24; apply(); sky.tick(dt); },
    // the shadow area and the sun move with the player, so the shadows stay around you
    follow(px, pz) {
      sun.target.position.set(px, 0, pz);
      sun.position.set(px + dir.x * SUN_DIST, dir.y * SUN_DIST, pz + dir.z * SUN_DIST);
    },
    setHour(h) { hour = ((h % 24) + 24) % 24; apply(); },
    // the weather's values (weather.js), applied at once: they are absolute, so the same values give the same picture
    setWeather(p) { wx = p; apply(); },
    getHour() { return hour; },
    sun,
  };
}

// Reflections: the studio room map is bright, so every surface got a full reflection and looked like plastic. Now
// metal gets most, glass and glazed surfaces a lot, and matte surfaces (asphalt, concrete, plaster, wood, leaves) a little.
// Call it once, after the city is built and before the people and cars are made.
export function tuneMaterials(scene) {
  const seen = new Set();
  scene.traverse((o) => {
    if (!o.material) return;
    for (const mat of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!mat.isMeshStandardMaterial || seen.has(mat)) continue;
      seen.add(mat);
      if (mat.metalness >= 0.4) mat.envMapIntensity = 1.1;
      else if (mat.roughness <= 0.35) mat.envMapIntensity = 0.9;
      else mat.envMapIntensity = 0.3;
    }
  });
}
