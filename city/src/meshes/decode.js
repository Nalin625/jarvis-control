// Turns the Blender meshes in generated.js (made by city/tools/make_meshes.py) into three.js geometry.
import * as THREE from 'three';
import { MESHES } from './generated.js';

function bytes(s) {
  const bin = atob(s);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

// A new geometry each call, so an InstancedMesh can add its own per-instance attributes to it.
export function meshGeometry(name) {
  const m = MESHES[name];
  if (!m) throw new Error('no mesh named ' + name);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bytes(m.p).buffer), 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bytes(m.n).buffer), 3));
  geo.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(m.i).buffer), 1));
  // the Blender meshes have no UVs: planar ones, so the cloth texture has a grain on the limbs and no seams
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    uv[i * 2] = (x + z) * 3;
    uv[i * 2 + 1] = y * 2;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.computeBoundingSphere();
  return geo;
}

// One geometry per name, shared by everything that uses it (people: the same legs and sleeves for every figure).
const shared = {};
export function sharedGeometry(name) {
  return shared[name] || (shared[name] = meshGeometry(name));
}
