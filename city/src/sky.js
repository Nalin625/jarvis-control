// The sky: one dome round the player, drawn by a shader. It has a zenith-to-horizon gradient that matches the fog,
// a sun disc with a soft glow, a warm band at dusk and dawn, clouds made from noise (warped so they are not round blobs,
// lit on the sun side with a cheap self-shadow towards the sun, and slate grey under heavy weather), and stars at night.
// Lighting tells it the sun direction, the day and dusk amounts and the fog colour every frame, and the weather (weather.js)
// tells it how much cloud there is, how grey it is and when lightning lights it. The dome moves with the camera (main.js),
// so it never reaches the far plane.
import * as THREE from 'three';

const DOME_RADIUS = 900;

// The reflection map: the sky as seen from the player, which the office glass reflects (see createSky).
export const SKY_ENV = new THREE.WebGLCubeRenderTarget(128, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });

// The sunset, in one place so it is easy to tune on the phone. 'warm' is 1 right at the horizon, and it fades out
// either side of it, so these colours show mostly around sunset and sunrise.
const DUSK = {
  glow: 0xff8a3d,        // the orange glow round the sun
  glowStrength: 1.1,     // how strong that glow is near the horizon
  band: 0.9,             // how strongly the warm band round the sun colours the sky
  horizon: 0xff9a5a,     // the horizon's warm colour (mixed into the fog colour)
  horizonMix: 0.75,
  zenith: 0x4a3d6e,      // the upper sky at dusk: a purple that carries the sunset colours
  zenithMix: 0.55,
  cloud: 0xff8f4a,       // the sun side of the clouds
  cloudMix: 0.8,
  cloudShade: 0x6b5a7e,  // the undersides of the clouds at dusk
  cloudShadeMix: 0.6,
};

const VERT = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = `
precision highp float;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunCol;
uniform vec3 uSunDir;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform float uDay;
uniform float uNight;
uniform float uWarm;
uniform float uSunVis;
uniform float uTime;
uniform float uCover;
uniform float uOver;
uniform float uFlash;
uniform vec3 uGlow;
uniform float uGlowStrength;
uniform float uBand;
varying vec3 vDir;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}
float fbm3(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}
float stars(vec3 d) {
  vec3 g = floor(d * 240.0);
  float h = fract(sin(dot(g, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  return step(0.9968, h) * (0.45 + 0.55 * fract(h * 91.7));
}

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;

  // the gradient: pale at the horizon (the same colour as the fog), deeper overhead
  float up = smoothstep(0.0, 0.62, y);
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.72));

  // the sun: a wide soft glow, a tighter halo and a small disc
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 4.0) * 0.12 + pow(sd, 22.0) * 0.22) * uSunVis;
  col += uSunCol * pow(sd, 900.0) * 5.0 * uSunVis;
  // the sunset: a warm gold wash along the horizon, deepest round the sun. It blends the colour in rather than adding
  // light, so the tone mapping does not bleach it to white.
  float warmWash = uWarm * uGlowStrength * (0.2 + 0.8 * pow(sd, 2.0)) * (1.0 - smoothstep(0.0, 0.45, y));
  col = mix(col, uGlow * 1.2, clamp(warmWash, 0.0, 1.0));
  float band = uWarm * pow(sd, 2.5) * (1.0 - smoothstep(0.0, 0.4, y));
  col = mix(col, uSunCol * 0.9 + vec3(0.18, 0.05, 0.0), band * uBand);

  // grey weather: the sky loses its blue and goes to a flat grey, darker when the weather is heavy
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum) * vec3(0.93, 0.96, 1.0) * (0.35 + 0.65 * uDay) * (1.0 - 0.3 * uOver), uOver * 0.5);
  // lightning lights the whole sky for a moment
  col += vec3(0.5, 0.56, 0.72) * uFlash * 0.3;

  // clouds: noise projected onto a plane above the player, drifting with the wind. The shape is pushed about by slow
  // noise, and each part is darker where more cloud lies between it and the sun.
  if (y > 0.0) {
    vec2 uv = d.xz / (y + 0.12) * 1.25 + uTime * vec2(0.012, 0.005);
    vec2 warp = vec2(noise(uv * 0.9 + vec2(3.1, 1.7)), noise(uv * 0.9 + vec2(7.7, 5.3))) - 0.5;
    vec2 q = uv + warp * 0.6;
    float dens = fbm(q);
    float cl = smoothstep(uCover, uCover + 0.22, dens) * smoothstep(0.015, 0.2, y);
    float toSun = fbm3(q + uSunDir.xz / max(uSunDir.y, 0.25) * 0.2);
    float shade = clamp(0.5 + (dens - toSun) * 3.0, 0.0, 1.0);
    float edge = clamp((dens - uCover) * 3.2, 0.0, 1.0);             // thin edges catch more light
    vec3 cLit = mix(uCloudShade, uCloudLit, clamp(0.3 + 0.5 * shade + 0.25 * edge + 0.3 * sd, 0.0, 1.0));
    cLit = mix(cLit, uGlow * 1.1, uWarm * sd * sd * 0.6);           // at sunset the clouds by the sun take its gold
    cLit = mix(cLit, vec3(0.3, 0.33, 0.37) * (0.25 + 0.75 * uDay) * (1.0 - 0.35 * uOver), uOver * 0.6 * (1.0 - 0.5 * shade));   // heavy cloud goes slate, darker in a storm
    cLit += vec3(0.6, 0.66, 0.82) * uFlash * (0.4 + cl);            // the flash lights the cloud from inside
    col = mix(col, cLit, cl * 0.94);
  }

  // below the horizon, the far ground (the terrain covers the rest of the view)
  col = mix(col, uGround, 1.0 - smoothstep(-0.04, 0.01, y));

  // stars come out as the sun goes down, unless the cloud hides them
  col += vec3(0.82, 0.88, 1.0) * stars(d) * uNight * (1.0 - uOver) * smoothstep(0.05, 0.3, y);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createSky(scene) {
  const uniforms = {
    uZenith: { value: new THREE.Color(0x2c6fc2) },
    uHorizon: { value: new THREE.Color(0xdfe6ea) },
    uGround: { value: new THREE.Color(0x7f8f72) },
    uSunCol: { value: new THREE.Color(0xfff1dc) },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uCloudLit: { value: new THREE.Color(0xffffff) },
    uCloudShade: { value: new THREE.Color(0xb4c0cf) },
    uDay: { value: 1 },
    uNight: { value: 0 },
    uWarm: { value: 0 },
    uSunVis: { value: 1 },
    uTime: { value: 0 },
    uCover: { value: 0.5 },
    uOver: { value: 0 },
    uFlash: { value: 0 },
    uGlow: { value: new THREE.Color(DUSK.glow) },
    uGlowStrength: { value: DUSK.glowStrength },
    uBand: { value: DUSK.band },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: VERT, fragmentShader: FRAG,
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: true,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(DOME_RADIUS, 48, 24), mat);
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  mesh.name = 'sky';
  scene.add(mesh);
  // the sky is on its own layer, so the reflection camera sees only the sky (the main camera also sees layer 1)
  mesh.layers.set(1);
  const envCam = new THREE.CubeCamera(1, 2000, SKY_ENV);
  envCam.layers.set(1);
  scene.add(envCam);
  let envTimer = 0;
  let sunBase = 1;     // the sun disc's visibility from the sun's height alone (the weather scales it in setWeather)

  // colours for each part of the day (linear values, set through THREE.Color)
  const dayZ = new THREE.Color(0x2c6fc2), duskZ = new THREE.Color(DUSK.zenith), nightZ = new THREE.Color(0x0b1224);
  const dayG = new THREE.Color(0x7f8f72), nightG = new THREE.Color(0x1b1f1a);
  const duskH = new THREE.Color(DUSK.horizon);
  const dayCL = new THREE.Color(0xffffff), duskCL = new THREE.Color(DUSK.cloud), nightCL = new THREE.Color(0x3b4a6a);
  const dayCS = new THREE.Color(0xb4c0cf), nightCS = new THREE.Color(0x0d1220), duskCS = new THREE.Color(DUSK.cloudShade);

  return {
    mesh,
    // dir: the direction to the sun; day: 1 in full daylight, 0 at night; warm: 1 at the horizon; sunColor: the sun's
    // colour now; fogColor: the fog's colour now, so the horizon melts into the haze
    setLight({ dir, sunColor, fogColor }) {
      const u = uniforms;
      const e = dir.y;                                             // the sun's height: below 0 is under the horizon
      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      // the sky's own day, dusk and night amounts, read from the sun's height rather than the lighting's day value
      const dayAmt = clamp01((e + 0.1) / 0.25);                    // 1 in daylight, 0 once the sun is well down
      const dusk = clamp01(1 - Math.abs(e) / 0.22);               // 1 right at the horizon, fading both ways
      const nightAmt = clamp01(-e / 0.1);                          // 1 well below the horizon, 0 while the sun is up
      u.uSunDir.value.copy(dir).normalize();
      u.uDay.value = dayAmt;
      u.uNight.value = nightAmt;
      u.uWarm.value = dusk;
      sunBase = clamp01((e + 0.03) / 0.06);                       // the disc fades out as the sun sets
      u.uSunVis.value = sunBase;
      if (sunColor) u.uSunCol.value.copy(sunColor);
      u.uZenith.value.copy(nightZ).lerp(dayZ, dayAmt).lerp(duskZ, dusk * DUSK.zenithMix);
      if (fogColor) u.uHorizon.value.copy(fogColor).lerp(duskH, dusk * DUSK.horizonMix);
      u.uGround.value.copy(nightG).lerp(dayG, dayAmt);
      u.uCloudLit.value.copy(nightCL).lerp(dayCL, dayAmt).lerp(duskCL, dusk * DUSK.cloudMix);
      u.uCloudShade.value.copy(nightCS).lerp(dayCS, dayAmt).lerp(duskCS, dusk * DUSK.cloudShadeMix);
    },
    // the weather, after setLight: p.cover (0 clear to 1 covered), p.overcast (how grey), p.sun (how much sun gets
    // through), p.flash (lightning, 0 to about 1)
    setWeather(p) {
      uniforms.uCover.value = 0.62 - 0.36 * p.cover;
      uniforms.uOver.value = p.overcast;
      uniforms.uSunVis.value = sunBase * p.sun;
      uniforms.uFlash.value = p.flash;
    },
    // real seconds, for the clouds' drift
    tick(dt) { uniforms.uTime.value += dt; },
    // the reflection map, drawn again every half second from where the player stands
    updateEnv(renderer, pos, dt) {
      envTimer -= dt;
      if (envTimer > 0) return;
      envTimer = 1.0;   // the sky's reflection is redrawn once a second: it changes slowly, and each redraw draws the scene six times
      envCam.position.copy(pos);
      envCam.update(renderer, scene);
    },
  };
}
