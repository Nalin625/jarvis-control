// Small things that fly when a shot lands, and the brass from the gun: sparks and dust where a bullet hits a wall, a
// puff of dust where it hits a person, and a shell casing thrown out to the right. Each kind is one instanced mesh, so
// all of them together take a few draw calls. Particles shrink as they die and fall back to the ground.
import * as THREE from 'three';
import { groundY } from './layout.js';

const N_PART = 80;      // sparks and dust alive at once (a new one replaces the oldest)
const N_CASE = 12;      // shell casings alive at once
const GRAV = 9;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const _c = new THREE.Color(), _e = new THREE.Euler();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

const parts = Array.from({ length: N_PART }, (_, i) => ({ i, live: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1, size: 1 }));
const cases = Array.from({ length: N_CASE }, (_, i) => ({ i, live: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1, rx: 0, ry: 0, rz: 0 }));
let partMesh = null, caseMesh = null, partNext = 0, caseNext = 0;

export function initImpacts(scene) {
  partMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), N_PART);
  caseMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 8), new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.35, metalness: 0.8 }), N_CASE);
  for (const m of [partMesh, caseMesh]) {
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false;            // the particles move about, so their bounds are not kept up to date
    for (let i = 0; i < m.count; i++) m.setMatrixAt(i, ZERO);
    m.instanceMatrix.needsUpdate = true;
    scene.add(m);
  }
  for (let i = 0; i < N_CASE; i++) caseMesh.setColorAt(i, _c.set(0xffffff));
  caseMesh.instanceColor.needsUpdate = true;
}

// a shot lands at (x, y, z): sparks and dust off a wall, or a small spray off a person ('flesh')
export function impact(x, y, z, kind) {
  const wall = kind === 'wall';
  for (let k = 0; k < (wall ? 9 : 5); k++) {
    const p = parts[partNext]; partNext = (partNext + 1) % N_PART;
    const spark = wall && k < 5;
    const a = Math.random() * Math.PI * 2, out = 1 + Math.random() * 2.5;
    p.live = true; p.x = x; p.y = y; p.z = z;
    p.vx = Math.cos(a) * out; p.vz = Math.sin(a) * out; p.vy = 1 + Math.random() * 2.5;
    p.age = 0; p.life = spark ? 0.3 + Math.random() * 0.25 : 0.6 + Math.random() * 0.4;
    p.size = spark ? 0.7 : 1.6;
    partMesh.setColorAt(p.i, _c.set(spark ? 0xffd27a : wall ? 0xb8b0a2 : 0x8c1d1d));
  }
  partMesh.instanceColor.needsUpdate = true;
}

// a shell casing thrown out to the right of the gun (rx, rz: the player's right, in the world)
export function ejectCasing(x, y, z, rx, rz) {
  const c = cases[caseNext]; caseNext = (caseNext + 1) % N_CASE;
  c.live = true; c.x = x; c.y = y; c.z = z;
  c.vx = rx * 2.2 + (Math.random() - 0.5) * 0.6; c.vz = rz * 2.2 + (Math.random() - 0.5) * 0.6; c.vy = 2 + Math.random() * 0.8;
  c.age = 0; c.life = 2.2;
  c.rx = Math.random() * 6.3; c.ry = Math.random() * 6.3; c.rz = Math.random() * 6.3;
}

// called once a frame: moves the sparks and casings, bounces them on the ground, and shrinks them away at the end
export function updateImpacts(dt) {
  if (!partMesh || !(dt > 0)) return;
  let changed = false;
  for (const p of parts) {
    if (!p.live) continue;
    p.age += dt;
    if (p.age >= p.life) { p.live = false; partMesh.setMatrixAt(p.i, ZERO); changed = true; continue; }
    p.vy -= GRAV * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    const ground = groundY(p.x, p.z) + 0.03;
    if (p.y < ground) { p.y = ground; p.vy = -p.vy * 0.3; p.vx *= 0.6; p.vz *= 0.6; }
    const sc = p.size * (1 - 0.8 * p.age / p.life);
    _p.set(p.x, p.y, p.z); _s.set(sc, sc, sc);
    partMesh.setMatrixAt(p.i, _m.compose(_p, _q.identity(), _s));
    changed = true;
  }
  for (const c of cases) {
    if (!c.live) continue;
    c.age += dt;
    if (c.age >= c.life) { c.live = false; caseMesh.setMatrixAt(c.i, ZERO); changed = true; continue; }
    c.vy -= GRAV * dt;
    c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
    c.rx += 9 * dt; c.ry += 6 * dt;
    const ground = groundY(c.x, c.z) + 0.01;
    if (c.y < ground) { c.y = ground; c.vy = -c.vy * 0.35; c.vx *= 0.5; c.vz *= 0.5; }
    // the last half second it shrinks away, so it does not just vanish
    const left = Math.min(1, (c.life - c.age) / 0.5);
    _p.set(c.x, c.y, c.z); _e.set(c.rx, c.ry, c.rz);
    _q.setFromEuler(_e); _s.set(left, left, left);
    caseMesh.setMatrixAt(c.i, _m.compose(_p, _q, _s));
    changed = true;
  }
  if (changed) { partMesh.instanceMatrix.needsUpdate = true; caseMesh.instanceMatrix.needsUpdate = true; }
}

// how many are alive now (for the test harness)
export function impactCounts() {
  return { sparks: parts.filter((p) => p.live).length, casings: cases.filter((c) => c.live).length };
}
