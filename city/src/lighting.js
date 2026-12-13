// Lighting and rendering for the city: the sun and its shadows, the day and night cycle, the sky and the fog, the
// lamps and shop windows at night, contact shadows along the foot of the buildings, and how much each material
// reflects. Everything is cheap enough for a phone: one sun, one hemisphere light, one merged mesh for the contact
// shadows, and only colour changes as the time of day moves on.
import * as THREE from 'three';

const SHADOW_MAP = 1024;     // 1024 is enough at this range, and it is much cheaper on a phone than 2048
const SHADOW_HALF = 45;      // the shadowed area is 45 m each way from the player
const SUN_DIST = 120;        // the sun's position is this far from the player (inside the shadow camera's range)
const DAY_MINUTES = 24;      // real minutes for one full day (one game hour is one real minute)
const START_HOUR = 9;        // the game starts in the morning

const SUN = { day: 0xfff1dc, dusk: 0xffb27a, night: 0x8fa6d6 };
const SKY = { day: 0xcfe3f5, night: 0x243752, ground: 0x6d6a5f, groundNight: 0x1f2226 };
const FOG = { day: 0xdfe6ea, night: 0x1a2232 };
const SKY_TINT = { day: 0xffffff, dusk: 0xffc9a0, night: 0x2a3a5c };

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
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // the sky dome and the clouds: a colour that multiplies their own colours, so the sky goes dusky and dark at night
  const skyMats = [];
  sky.traverse((o) => { if (o.isMesh && o.material && o.material.isMeshBasicMaterial && !skyMats.includes(o.material)) skyMats.push(o.material); });

  let hour = START_HOUR;
  let dir = sunDirFor(hour);

  const apply = () => {
    dir = sunDirFor(hour);
    const e = dir.y;                                               // the sun's height: below 0 is night
    const day = clamp01((e + 0.05) / 0.2);                         // 1 in full daylight, 0 at night
    const warm = clamp01(1 - Math.max(e, 0) / 0.4);                // 1 at the horizon (dawn and dusk), 0 at midday
    sun.color.set(SUN.day).lerp(scratch.set(SUN.dusk), warm).lerp(scratch.set(SUN.night), 1 - day);
    sun.intensity = 2.2 * day;
    hemi.intensity = 0.22 + (0.8 - 0.22) * day;
    hemi.color.set(SKY.night).lerp(scratch.set(SKY.day), day);
    hemi.groundColor.set(SKY.groundNight).lerp(scratch.set(SKY.ground), day);
    if (scene.fog) scene.fog.color.set(FOG.night).lerp(scratch.set(FOG.day), day);
    const tint = scratch.set(SKY_TINT.day).lerp(new THREE.Color(SKY_TINT.dusk), warm * day).lerp(new THREE.Color(SKY_TINT.night), 1 - day);
    for (const m of skyMats) m.color.copy(tint);
    if (LIGHT.lampMat) LIGHT.lampMat.emissiveIntensity = 0.4 + (1 - day) * 2.6;      // the street lamps come on at dusk
    if (LIGHT.shopGlowMat) LIGHT.shopGlowMat.emissiveIntensity = (1 - day) * 0.9;     // the shop windows light up at night
    renderer.toneMappingExposure = 1.05 + (1 - day) * 0.12;
  };
  apply();

  return {
    // called every frame of play: the clock moves on, and the colours follow it
    tick(dt) { hour = (hour + dt * 24 / (DAY_MINUTES * 60)) % 24; apply(); },
    // the shadow area and the sun move with the player, so the shadows stay around you
    follow(px, pz) {
      sun.target.position.set(px, 0, pz);
      sun.position.set(px + dir.x * SUN_DIST, dir.y * SUN_DIST, pz + dir.z * SUN_DIST);
    },
    setHour(h) { hour = ((h % 24) + 24) % 24; apply(); },
    getHour() { return hour; },
    sun,
  };
}

// Contact shadows: a soft dark band on the pavement along the foot of every tall solid (buildings, the hospital, the
// walls of the compounds), fading out over 1.6 m, so that the buildings sit on the ground rather than float over it.
export function buildContactAO(scene, solids) {
  const pos = [], col = [], idx = [];
  const A = 0.45, W = 1.6, Y = 0.03;
  // one strip: inner edge a to b at alpha A, outer edge pushed out by (ox, oz) at alpha 0
  const strip = (ax, az, bx, bz, ox, oz) => {
    const n = pos.length / 3;
    pos.push(ax, Y, az, bx, Y, bz, bx + ox, Y, bz + oz, ax + ox, Y, az + oz);
    col.push(0, 0, 0, A, 0, 0, 0, A, 0, 0, 0, 0, 0, 0, 0, 0);
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  for (const s of solids) {
    if (s.h < 1.2) continue;                                   // low things (fences, kerbs) cast hardly any shade
    strip(s.x0, s.z0, s.x1, s.z0, 0, -W);
    strip(s.x1, s.z0, s.x1, s.z1, W, 0);
    strip(s.x1, s.z1, s.x0, s.z1, 0, W);
    strip(s.x0, s.z1, s.x0, s.z0, -W, 0);
  }
  if (!idx.length) return;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }));
  mesh.renderOrder = 1;
  scene.add(mesh);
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
