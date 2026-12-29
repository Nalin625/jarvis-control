// Moving water. Each water surface is a flat mesh whose normals are tilted in the shader by six travelling waves, so the
// light, the sky reflection and the sun's glints all move with the waves. Around the edge, the water turns white (foam),
// it is clearer at the edges and deeper blue in the middle (depth), and near the camera it bends the light from what lies
// under it (refraction, a transmission pass). Far away it uses a simpler material, because refraction costs a second pass.
import * as THREE from 'three';

// the time in seconds: main.js sets it once a frame, and every water surface reads the same value
export const WATER_TIME = { value: 0 };

// the slope of the water at a point (x, z): the x and z parts of the height's gradient, summed over six waves
export const WAVE_GLSL = /* glsl */`
vec2 waveSlope(vec2 p, float t, vec2 d, float k, float a, float s) {
  return d * (k * a * cos(k * dot(d, p) + s * t));
}
vec2 waterSlope(vec2 p, float t) {
  return waveSlope(p, t, normalize(vec2(0.92, 0.39)), 2.6, 0.030, 0.9)
       + waveSlope(p, t, normalize(vec2(-0.45, 0.89)), 3.9, 0.018, 1.1)
       + waveSlope(p, t, normalize(vec2(0.20, -0.98)), 6.0, 0.010, 1.6)
       + waveSlope(p, t, normalize(vec2(-0.80, -0.60)), 9.5, 0.006, 2.1)
       + waveSlope(p, t, normalize(vec2(0.60, 0.80)), 16.0, 0.0022, 2.8)
       + waveSlope(p, t, normalize(vec2(-0.30, -0.95)), 22.0, 0.0014, 3.4);
}`;

const NEAR = 40;          // metres: within this, the water refracts; beyond, it uses the simpler material
const WATER = [];         // every water surface, so each can switch its detail by distance

// the box round a shape, in its own coordinates
function shapeBox(shape) {
  const pts = shape.getPoints(16);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of pts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  return { minX, minY, w: maxX - minX || 1, h: maxY - minY || 1, pts };
}
// is (x, y) inside the polygon (ray casting)
function inside(pts, x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}
// the distance from (x, y) to the segment a-b
function segDist(x, y, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / L2));
  return Math.hypot(a.x + dx * t - x, a.y + dy * t - y);
}
// a picture of the water's shape: red holds the metres to the edge (up to 2 m), green the depth (0 at the edge, 1 at the
// deepest point). Each texel is one spot on the water, so the foam and the depth follow the outline exactly.
function shapeField(box) {
  const { pts } = box, W = 192, H = Math.max(4, Math.round((W * box.h) / box.w));
  const dist = new Float32Array(W * H);
  let maxD = 1e-3;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = box.minX + ((i + 0.5) / W) * box.w, y = box.minY + ((j + 0.5) / H) * box.h;
    let d = -1;
    if (inside(pts, x, y)) {
      d = Infinity;
      for (let k = 0; k < pts.length; k++) d = Math.min(d, segDist(x, y, pts[k], pts[(k + 1) % pts.length]));
      maxD = Math.max(maxD, d);
    }
    dist[j * W + i] = d;
  }
  const data = new Uint8Array(W * H * 4);
  for (let n = 0; n < W * H; n++) {
    const d = dist[n];
    data[n * 4] = d < 0 ? 0 : (Math.min(d, 2) / 2) * 255;
    data[n * 4 + 1] = d < 0 ? 0 : (d / maxD) * 255;
    data[n * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

// one water material. Near (transmission > 0) it refracts and takes its depth colour from the field; far it is a
// transparent surface. Both carry the waves and the foam.
function waterMaterial({ color, field, transmission, depth }) {
  const near = transmission > 0;
  const mat = new THREE.MeshPhysicalMaterial({
    color, roughness: 0.03, metalness: 0, ior: 1.33, specularIntensity: 1,
    transmission, thickness: depth,
    transparent: !near, opacity: 0.82,
    attenuationColor: new THREE.Color(0.3, 0.75, 0.9), attenuationDistance: 0.9,   // light is lost with depth: blue-green
    thicknessMap: near ? field : null,   // the depth: the thickness is scaled by the field's green (0 at the edge)
  });
  mat.userData.keepChannels = true;   // the waves are its bumps, so surfaces.js does not add a normal map
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWaterTime = WATER_TIME;
    shader.uniforms.uField = { value: field };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vWaterXZ;\nvarying vec2 vWaterUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  vWaterXZ = (modelMatrix * vec4(transformed, 1.0)).xz;\n  vWaterUv = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uWaterTime;\nuniform sampler2D uField;\nvarying vec2 vWaterXZ;\nvarying vec2 vWaterUv;\n' + WAVE_GLSL)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  vec2 ws = waterSlope(vWaterXZ, uWaterTime);
  normal = normalize((viewMatrix * vec4(normalize(vec3(-ws.x, 1.0, -ws.y)), 0.0)).xyz);
  // foam: white where the water meets the edge, and on the steepest crests
  float edgeM = texture2D(uField, vWaterUv).r * 2.0;   // metres to the edge
  float churn = 0.5 + 0.5 * sin(vWaterXZ.x * 9.0 + uWaterTime * 1.7) * sin(vWaterXZ.y * 7.0 - uWaterTime * 1.3);
  float shore = (1.0 - smoothstep(0.05, 0.45, edgeM)) * smoothstep(0.25, 0.8, churn + 0.35);
  float crest = smoothstep(0.12, 0.24, length(ws)) * 0.35;
  float foamAmt = clamp(shore + crest, 0.0, 1.0);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3(0.82, 0.9, 0.94) * foamAmt * 0.3;`);
  };
  mat.customProgramCacheKey = () => (near ? 'water-near' : 'water-far');
  return mat;
}

// A water surface over a flat shape (the shape's own coordinates, laid flat at height y, centred on x and z).
export function makeWaterMesh(shape, { color = 0xdff3f8, depth = 1.5, x = 0, y = 0.11, z = 0 } = {}) {
  const box = shapeBox(shape);
  const geo = new THREE.ShapeGeometry(shape);
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = (p.getX(i) - box.minX) / box.w;
    uv[i * 2 + 1] = (p.getY(i) - box.minY) / box.h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const field = shapeField(box);
  const near = waterMaterial({ color, field, transmission: 0.95, depth });
  const far = waterMaterial({ color, field, transmission: 0, depth });
  const mesh = new THREE.Mesh(geo, far);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  mesh.userData.waterLOD = { near, far };
  WATER.push(mesh);
  return mesh;
}

// main.js calls this once a frame: the refracting material near the camera, the simpler one beyond
const _p = new THREE.Vector3();
export function updateWater(camera) {
  for (const m of WATER) {
    m.getWorldPosition(_p);
    m.material = _p.distanceTo(camera.position) < NEAR ? m.userData.waterLOD.near : m.userData.waterLOD.far;
  }
}
