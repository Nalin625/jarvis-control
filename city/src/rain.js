// Rain: a field of falling streaks round the player, drawn as one line mesh. Each streak's start is a fixed point; the
// vertex shader drops it, wraps it into a box round the camera and tilts it with the wind. The whole field is one draw
// call and needs no work on the CPU each frame.
import * as THREE from 'three';

const COUNT = 2600;   // streaks
const RANGE = 22;     // metres each way from the camera
const HEIGHT = 16;    // the rain falls from this height to the ground

const VERT = `
attribute vec4 aBase;     // x, z, height and a random seed, each in [0, 1)
attribute float aEnd;     // 0 for the streak's lower end, 1 for its upper end
uniform vec3 uCam;
uniform float uTime;
uniform float uRange;
uniform float uHeight;
uniform float uAmount;
uniform vec2 uWind;
varying float vAlpha;
void main() {
  float speed = 13.0 + 6.0 * aBase.w;                          // metres a second, a little different for each streak
  float y = mod(aBase.z * uHeight - uTime * speed, uHeight);   // 0 up to the height: falling, then wrapping
  // the streak's place is fixed in the world, but it is wrapped into a box round the camera
  vec2 rel = mod(aBase.xy * 2.0 * uRange - uCam.xz + uRange, 2.0 * uRange) - uRange;
  float len = 0.9 + 0.5 * fract(aBase.w * 13.7);               // streak length, metres
  vec3 p = vec3(uCam.x + rel.x, y, uCam.z + rel.y);
  if (aEnd > 0.5) { p.y += len; p.xz -= uWind * len * 0.12; }  // the upper end leans back against the wind
  float fadeD = 1.0 - smoothstep(uRange * 0.5, uRange, length(rel));
  float fadeY = smoothstep(0.0, 1.5, y) * (1.0 - smoothstep(uHeight - 3.0, uHeight, y));
  vAlpha = uAmount * fadeD * fadeY * mix(0.5, 0.1, aEnd) * (0.6 + 0.4 * fract(aBase.w * 5.3));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const FRAG = `
uniform vec3 uColor;
varying float vAlpha;
void main() { gl_FragColor = vec4(uColor, vAlpha); }`;

export function createRain(scene) {
  const n = COUNT * 2;
  const base = new Float32Array(n * 4), end = new Float32Array(n);
  for (let i = 0; i < COUNT; i++) {
    const x = Math.random(), z = Math.random(), h = Math.random(), s = Math.random();
    for (let k = 0; k < 2; k++) {
      const v = i * 2 + k;
      base.set([x, z, h, s], v * 4);
      end[v] = k;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));   // unused: the shader places each vertex
  geo.setAttribute('aBase', new THREE.BufferAttribute(base, 4));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  const uniforms = {
    uCam: { value: new THREE.Vector3() },
    uTime: { value: 0 },
    uRange: { value: RANGE },
    uHeight: { value: HEIGHT },
    uAmount: { value: 0 },
    uWind: { value: new THREE.Vector2(0.5, 0.15) },
    uColor: { value: new THREE.Color(0.8, 0.85, 0.9) },
  };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false });
  const mesh = new THREE.LineSegments(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.name = 'rain';
  scene.add(mesh);
  return {
    // amount: 0 (dry) to 1 (downpour); wind: [x, z] the way the wind blows; day: 0 at night, 1 in daylight (the colour)
    update(dt, cam, amount, wind, day) {
      uniforms.uTime.value += dt;
      uniforms.uCam.value.copy(cam);
      uniforms.uAmount.value = amount;
      uniforms.uWind.value.set(wind[0], wind[1]);
      uniforms.uColor.value.setRGB(0.1 + 0.7 * day, 0.13 + 0.72 * day, 0.18 + 0.72 * day);
      mesh.visible = amount > 0.01;
    },
  };
}
