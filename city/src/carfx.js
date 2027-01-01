// Effects for the car you drive: tyre smoke from the rear wheels when they slide, the squeal of the tyres, a widening of
// the view at speed, and a jolt of the camera when the car hits something (with a rumble at high speed). The smoke is one
// point cloud, so all of it takes one draw call; each puff grows and thins out as it drifts up and away.
import * as THREE from 'three';
import { groundY } from './layout.js';
import * as sfx from './sound.js';

const N = 220;                       // puffs alive at once (a new one replaces the oldest)
const BASE_FOV = 60;                 // the camera's field of view on foot (main.js)
const REAR = [[-0.95, -1.3], [0.95, -1.3]];   // the rear wheels, in the car's own frame (x across, z forward)

const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3);
const age = new Float32Array(N), life = new Float32Array(N), s0 = new Float32Array(N), s1 = new Float32Array(N);
const aSize = new Float32Array(N), aAlpha = new Float32Array(N);
let next = 0, points = null, mat = null, renderer = null, camera = null;
let shake = 0, rumble = 0, fov = BASE_FOV, squealing = false;
const rearAcc = [0, 0];              // smoke waiting to be made, per rear wheel
const sizes = { s0: 0.45, s1: 2.4 };

// skid marks: a dark strip on the road where a rear wheel slides. They are kept in one ring of quads (two triangles
// each), so they take one draw call, and a new mark replaces the oldest.
const SKID_N = 480, SKID_HALF = 0.14, SKID_STEP = 0.3;   // marks kept, half the width of a mark, metres between marks
const skidPos = new Float32Array(SKID_N * 6 * 3);
let skidNext = 0, skidMesh = null;
const skidLast = [null, null];      // where each rear wheel last left a mark (null: not sliding)

// the brake lights: a red glow at each tail light of the car you drive, while braking (local x and z in the car's frame)
const TAIL_AT = [[-0.62, -2.4], [0.62, -2.4]];
let brakeGlow = null;

const VERT = `
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(1.0, -mv.z);
  vA = aAlpha;
}`;
const FRAG = `
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float a = (1.0 - smoothstep(0.2, 1.0, dot(p, p))) * vA;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a * 0.55);
}`;

export function initCarFx(scene, rend, cam) {
  renderer = rend; camera = cam;
  for (let i = 0; i < N; i++) { age[i] = 1; life[i] = 1; pos[i * 3 + 1] = -1000; }
  const geo = new THREE.BufferGeometry();
  const usage = (a) => { a.setUsage(THREE.DynamicDrawUsage); return a; };
  geo.setAttribute('position', usage(new THREE.BufferAttribute(pos, 3)));
  geo.setAttribute('aSize', usage(new THREE.BufferAttribute(aSize, 1)));
  geo.setAttribute('aAlpha', usage(new THREE.BufferAttribute(aAlpha, 1)));
  mat = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 1 }, uColor: { value: new THREE.Color(0.8, 0.8, 0.78) } },
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
  });
  points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', usage(new THREE.BufferAttribute(skidPos, 3)));   // all zero until a mark is laid
  skidMesh = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({
    color: 0x151515, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,   // sits on the road without flickering
  }));
  skidMesh.frustumCulled = false;
  scene.add(skidMesh);

  const glowTex = glowTexture();
  brakeGlow = TAIL_AT.map(() => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xff2a1a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    }));
    sp.scale.set(1.1, 1.1, 1);
    sp.visible = false;
    scene.add(sp);
    return sp;
  });
}

// a soft white dot that fades out at its edge; the sprites tint it red
function glowTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}

// one mark: a strip on the road from (ax, az) to (bx, bz), just above the ground
function addSkid(ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
  if (len < 1e-4) return;
  const nx = (-dz / len) * SKID_HALF, nz = (dx / len) * SKID_HALF;
  const corners = [[ax + nx, az + nz], [ax - nx, az - nz], [bx - nx, bz - nz], [bx + nx, bz + nz]];
  const v = corners.map(([x, z]) => [x, groundY(x, z) + 0.05, z]);
  const tri = [v[0], v[1], v[2], v[0], v[2], v[3]];
  const base = skidNext * 18;
  tri.forEach((q, k) => { skidPos[base + k * 3] = q[0]; skidPos[base + k * 3 + 1] = q[1]; skidPos[base + k * 3 + 2] = q[2]; });
  skidNext = (skidNext + 1) % SKID_N;
  skidMesh.geometry.attributes.position.needsUpdate = true;
}

// the brake glows sit at the tail lights of the car you drive; they are hidden unless it is braking
export function updateBrakeGlow(car, braking) {
  if (!brakeGlow) return;
  brakeGlow.forEach((sp, k) => {
    sp.visible = !!car && braking;
    if (!sp.visible) return;
    const c = Math.cos(car.h), s = Math.sin(car.h), [lx, lz] = TAIL_AT[k];
    const wx = car.x + s * lz + c * lx, wz = car.z + c * lz - s * lx;
    sp.position.set(wx, groundY(wx, wz) + 0.74, wz);
  });
}

function spawn(x, y, z, vx, vy, vz, secs) {
  const i = next;
  next = (next + 1) % N;
  pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
  vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
  age[i] = 0; life[i] = secs;
  s0[i] = sizes.s0 * (0.8 + Math.random() * 0.4); s1[i] = sizes.s1 * (0.8 + Math.random() * 0.4);
}

// A hit: the camera jolts for a moment (k is about 0.1 for a bump and 0.45 for a wreck), and a crash is heard.
export function impact(k) {
  shake = Math.max(shake, k);
  if (k > 0.2) sfx.crash();
}

// The jolt and the rumble, as a camera offset in metres (main.js adds it to the camera's place).
export function shakeOffset(now) {
  const a = (shake * 0.35 + rumble) ;
  if (a < 1e-4) return [0, 0, 0];
  return [Math.sin(now * 41) * a, Math.sin(now * 53 + 1.3) * a * 0.7, Math.sin(now * 37 + 2.1) * a * 0.5];
}

// Called once a frame: makes the smoke, moves it on, sets the squeal, and widens the view with speed.
// `car` is the car you are driving, or null on foot.
export function updateCarFx(dt, car) {
  const onCar = !!car;
  const speedFrac = onCar ? Math.min(1, Math.abs(car.v) / 46) : 0;
  // a skid mark starts again from where a slide begins, not from the end of an old one
  if (!onCar || !car.ride || car.ride.slip <= 0.15 || Math.abs(car.v) <= 4) { skidLast[0] = null; skidLast[1] = null; }

  // the tyres: smoke from the rear wheels while they slide
  if (onCar && car.ride && dt > 0) {
    const r = car.ride, v = Math.abs(car.v);
    const sliding = r.slip > 0.15 && v > 4;
    if (sliding) {
      const c = Math.cos(car.h), s = Math.sin(car.h);
      REAR.forEach(([lx, lz], w) => {
        // the mark on the road under this wheel, laid in strips as the wheel moves on
        const rwx = car.x + s * lz + c * lx, rwz = car.z + c * lz - s * lx;
        const last = skidLast[w];
        if (!last) skidLast[w] = [rwx, rwz];
        else if (Math.hypot(rwx - last[0], rwz - last[1]) > SKID_STEP) { addSkid(last[0], last[1], rwx, rwz); skidLast[w] = [rwx, rwz]; }
        rearAcc[w] += 55 * r.slip * dt;
        while (rearAcc[w] >= 1) {
          rearAcc[w] -= 1;
          const wx = car.x + s * lz + c * lx, wz = car.z + c * lz - s * lx;
          // the puff drifts back and out from the wheel, and up
          const back = -car.v * 0.12;
          spawn(wx + (Math.random() - 0.5) * 0.4, groundY(wx, wz) + 0.3, wz + (Math.random() - 0.5) * 0.4,
            s * back + (Math.random() - 0.5) * 1.2, 0.6 + Math.random() * 0.6, c * back + (Math.random() - 0.5) * 1.2,
            1.0 + Math.random() * 0.6);
        }
      });
    }
    sfx.squeal(v > 5 ? r.slip * 0.9 : 0);
    squealing = true;
  } else if (squealing) {
    sfx.squeal(0);
    squealing = false;
  }

  // the puffs: each grows, thins, and drifts up
  if (dt > 0) {
    for (let i = 0; i < N; i++) {
      if (age[i] < life[i]) {
        age[i] += dt;
        const k = age[i] / life[i];
        pos[i * 3] += vel[i * 3] * dt;
        pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
        pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
        const drag = Math.max(0, 1 - 1.4 * dt);
        vel[i * 3] *= drag; vel[i * 3 + 2] *= drag; vel[i * 3 + 1] = vel[i * 3 + 1] * drag + 0.4 * dt;
        aSize[i] = s0[i] + (s1[i] - s0[i]) * k;
        aAlpha[i] = Math.min(1, k * 6) * (1 - k) * 1.4;
      } else {
        aAlpha[i] = 0;
        pos[i * 3 + 1] = -1000;
      }
    }
    if (points) {
      points.geometry.attributes.position.needsUpdate = true;
      points.geometry.attributes.aSize.needsUpdate = true;
      points.geometry.attributes.aAlpha.needsUpdate = true;
    }
  }

  // the view widens with speed, and the shake dies away
  shake = Math.max(0, shake - dt * 2.5);
  rumble = onCar ? Math.max(0, speedFrac - 0.5) * 0.03 : 0;
  const want = BASE_FOV + 10 * speedFrac;
  const step = clamp(want - fov, -dt * 6, dt * 6);
  if (camera && Math.abs(step) > 1e-4) {
    fov += step;
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  if (mat && renderer && camera) mat.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan(fov * Math.PI / 360));
}

function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
