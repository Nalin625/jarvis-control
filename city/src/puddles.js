// Planar reflections on wet pavement. At night, each lamp that stands on flat ground has a wet puddle under its pool
// of light, and the puddles reflect the city: the lamps, the cars and the sky above them. The reflection comes from a
// mirrored camera (three's Reflector), so the whole scene is drawn once more for it. To keep that cheap:
//   - it runs only at night, and not at all by day;
//   - the reflection is 512 x 512 with no antialiasing;
//   - it is redrawn every other frame (the picture from the last draw stays in place between).
// All the puddles share one mirror, so they are all at the same height: the ground is flat (height 0) only in the city
// centre, and world.js only passes the lamps there.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { WAVE_GLSL, WATER_TIME } from './water.js';

const SEG = 16;          // the edge of each puddle, in segments
const RADIUS = 2.4;      // a puddle's radius, in metres
const PUDDLE_Y = 0.03;   // just above the ground, so the puddles do not flicker against it

// the puddle shader: the reflection, tinted, and faded out at the puddle's edge (the 'fade' attribute). The water's
// waves (water.js) push the reflection about a little, so the puddle ripples the way the pool does.
const PUDDLE = {
  name: 'WetPuddle',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    opacity: { value: 0 },
    time: { value: 0 },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    attribute float fade;
    varying vec4 vUv;
    varying float vFade;
    varying vec2 vXZ;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vFade = fade;
      vXZ = (modelMatrix * vec4(position, 1.0)).xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float opacity;
    uniform float time;
    varying vec4 vUv;
    varying float vFade;
    varying vec2 vXZ;
    ${WAVE_GLSL}
    void main() {
      vec2 ws = waterSlope(vXZ, time);
      vec4 uv = vUv;
      uv.xy += ws * 0.06 * uv.w;   // a small push of the reflection by the waves' slope
      vec4 base = texture2DProj(tDiffuse, uv);
      gl_FragColor = vec4(base.rgb * color, vFade * opacity);
    }`,
};

// spots: [x, z] of each puddle's centre (the ground there must be at height 0)
export function buildPuddles(scene, spots) {
  const pos = [], fade = [], index = [];
  spots.forEach(([x, z]) => {
    const c = pos.length / 3;
    // local coordinates: the mesh is turned flat below, so local (x, -z) is world (x, 0, z)
    pos.push(x, -z, 0); fade.push(1);                       // the middle of the puddle
    for (let s = 0; s < SEG; s++) {
      const a = (s / SEG) * Math.PI * 2;
      pos.push(x + Math.cos(a) * RADIUS, -z + Math.sin(a) * RADIUS, 0); fade.push(0);   // the edge
    }
    for (let s = 0; s < SEG; s++) index.push(c, c + 1 + s, c + 1 + ((s + 1) % SEG));
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('fade', new THREE.Float32BufferAttribute(fade, 1));
  geo.setIndex(index);

  const refl = new Reflector(geo, { textureWidth: 512, textureHeight: 512, multisample: 0,
    color: 0x9fb2c4, clipBias: 0.003, shader: PUDDLE });
  refl.rotation.x = -Math.PI / 2;          // the mirror lies flat, its normal pointing up
  refl.position.y = PUDDLE_Y;
  refl.material.transparent = true;
  refl.material.depthWrite = false;
  refl.material.side = THREE.DoubleSide;   // the flip above turns the faces over, so both sides count
  refl.visible = false;
  scene.add(refl);

  // redraw the reflection at most 15 times a second: the mirror draws the whole scene, and a faster refresh of what
  // it shows (cars and lights passing in the puddles) cannot be seen
  // (and never more often than every other frame, as before, so a slow game does not redraw it more)
  let tick = 0, last = -1e9;
  const redraw = refl.onBeforeRender;
  refl.onBeforeRender = function (renderer, s, camera) {
    refl.material.uniforms.time.value = WATER_TIME.value;   // the ripples move every frame
    const now = performance.now();
    if ((tick++ & 1) === 0 && now - last >= 1000 / 15) { last = now; redraw.call(this, renderer, s, camera); }
  };

  // the puddles and their mirror show at night and in rain: night (0 to 1) and wet (0 to 1) each set how much
  let night = 0, wet = 0;
  const showPuddles = () => {
    refl.visible = Math.max(night, wet) > 0.02;
    refl.material.uniforms.opacity.value = Math.max(0.75 * night, 0.5 * wet);
  };
  return {
    // k: 0 by day, 1 at night. By day (and dry) the puddles and the mirror are not drawn at all.
    setNight(k) { night = k; showPuddles(); },
    // w: 0 dry to 1 soaked (weather.js): the puddles show, and reflect the grey sky, in rain
    setWet(w) { wet = w; showPuddles(); },
  };
}
