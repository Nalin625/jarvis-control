// People on foot: civilians and the four photo friends. They walk the sidewalks (8 m from each road centre),
// flee when shot at or when a crime happens near them, and come back after a while somewhere else.
import * as THREE from 'three';
import { pushOut, rng, STEP, EDGE } from './world.js';
import { blocked } from './vehicles.js';

const SIDEWALK = 8;                  // sidewalk centre line, 8 m from a road centre
const CIVILIANS = 20;
const WALK = 1.9, FLEE = 6.2;
const HP = 60, FRIEND_HP = 100;
const SHIRTS = [0xc0392b, 0x2980b9, 0x27ae60, 0xf1c40f, 0x8e44ad, 0xecf0f1, 0x34495e, 0xe67e22];
const PANTS = [0x2c3e50, 0x7f8c8d, 0x1e272e, 0x5d4037, 0x3949ab];
const SKINS = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac];

// The four friends, dressed like the photos: [1] B2 (grey tee, jeans), [2] PARI (red dress), [3] SITARA (brown dress), [4] RUDRANSH (grey jacket, jeans).
const FRIEND_LOOK = {
  1: { shirt: 0x8c9ca6, pants: 0x2b3442, skin: 0x6b4330, hair: 0x140e0c, long: false },
  2: { shirt: 0x8e1b2c, pants: 0x7a1424, skin: 0xd9a07a, hair: 0x141010, long: true, dress: true },
  3: { shirt: 0x5a2c22, pants: 0x5a2c22, skin: 0x9c6a4f, hair: 0x0d0a0a, long: true, dress: true },
  4: { shirt: 0xcfc9bb, pants: 0x2f5f9e, skin: 0xc98f6b, hair: 0x141414, long: false },
};
const HAIRS = [0x1b1b1b, 0x3b2a1c, 0x7a5a36, 0x2a2a2a, 0xb8860b];

// Builds a human standing with its face towards local +z. Returns the group with limb references.
// look (optional): { shirt, pants, skin, hair, long, dress } for the clothes and hair.
export function makeHuman(shirt, pants, skin, faceMat, look = null) {
  const g = new THREE.Group();
  const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 });
  const box = (w, h, d, m, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    g.add(mesh);
    return mesh;
  };
  const shoe = mat(0x1d1d1d);
  const legL = box(0.18, 0.8, 0.2, mat(pants), -0.14, 0.4, 0);
  const legR = box(0.18, 0.8, 0.2, mat(pants), 0.14, 0.4, 0);
  box(0.2, 0.12, 0.3, shoe, -0.14, 0.06, 0.04);
  box(0.2, 0.12, 0.3, shoe, 0.14, 0.06, 0.04);
  box(0.5, 0.7, 0.28, mat(shirt), 0, 1.15, 0);
  if (look && look.dress) box(0.56, 0.95, 0.34, mat(shirt), 0, 0.6, 0);   // a long dress covers the legs
  const armL = box(0.14, 0.6, 0.14, mat(shirt), -0.34, 1.1, 0);
  const armR = box(0.14, 0.6, 0.14, mat(shirt), 0.34, 1.1, 0);
  const headM = [mat(skin), mat(skin), mat(skin), mat(skin), faceMat, mat(skin)];   // +z side is the face
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.36), headM);
  head.position.set(0, 1.6, 0);
  head.castShadow = true;
  g.add(head);
  if (look && look.hair !== undefined) {
    const hair = mat(look.hair);
    box(0.38, 0.1, 0.38, hair, 0, 1.8, -0.01);                     // hair on top
    box(0.38, 0.14, 0.08, hair, 0, 1.7, -0.19);                    // back of the head
    if (look.long) box(0.4, 0.5, 0.1, hair, 0, 1.4, -0.19);      // long hair down the back
  }
  g.userData = { legL, legR, armL, armR, head };
  return g;
}

// A face for the front of the head: the photo if one was given, otherwise a plain drawn face.
export function faceMaterial(photo, skin) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
  if (photo) {
    new THREE.TextureLoader().load(photo, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      mat.map = tex; mat.color.set(0xffffff); mat.needsUpdate = true;
    }, undefined, () => {});
    return mat;
  }
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#' + skin.toString(16).padStart(6, '0'); x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#1b1b1b';
  x.fillRect(18, 24, 8, 8); x.fillRect(38, 24, 8, 8);
  x.fillStyle = '#7a2e2e'; x.fillRect(22, 42, 20, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  mat.map = t;
  return mat;
}

export function createPeople(scene, faces, names) {
  const rand = rng(777);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const list = [];

  // a random spot on a sidewalk, at least `far` metres from (px, pz)
  function spot(px, pz, far) {
    for (let t = 0; t < 12; t++) {
      const k = Math.floor(rand() * 11) - 5;
      const along = (rand() * 2 - 1) * (EDGE - 8);
      const axis = rand() < 0.5 ? 'z' : 'x';
      const side = rand() < 0.5 ? -SIDEWALK : SIDEWALK;
      const line = k * STEP + side;
      if (Math.abs(line) > EDGE - 4) continue;     // no sidewalks beyond the edge of the map
      const x = axis === 'z' ? line : along, z = axis === 'z' ? along : line;
      if (Math.hypot(x - px, z - pz) >= far) return { x, z, axis, dir: rand() < 0.5 ? -1 : 1 };
    }
    return { x: 30, z: 46, axis: 'z', dir: 1 };
  }

  function place(p, s) {
    p.x = s.x; p.z = s.z; p.axis = s.axis; p.dir = s.dir;
    p.hp = p.friend ? FRIEND_HP : HP;
    p.alive = true; p.state = 'walk'; p.timer = 8 + rand() * 12; p.fall = 0;
    p.root.visible = true; p.root.rotation.x = 0;
    p.root.position.set(p.x, 0, p.z);
  }

  // a spot 'min'..'max' metres from (px, pz), on a sidewalk, with a clear line to them
  function nearSpot(px, pz, min, max) {
    for (let t = 0; t < 60; t++) {
      const ang = rand() * Math.PI * 2, r = min + rand() * (max - min);
      const x = px + Math.cos(ang) * r, z = pz + Math.sin(ang) * r;
      const kx = Math.round(x / STEP) * STEP, kz = Math.round(z / STEP) * STEP;
      let s;
      if (Math.abs(x - kx) < Math.abs(z - kz)) s = { x: kx + (x < kx ? -SIDEWALK : SIDEWALK), z, axis: 'z', dir: rand() < 0.5 ? -1 : 1 };
      else s = { x, z: kz + (z < kz ? -SIDEWALK : SIDEWALK), axis: 'x', dir: rand() < 0.5 ? -1 : 1 };
      if (Math.abs(s.x) > EDGE - 4 || Math.abs(s.z) > EDGE - 4) continue;
      const d = Math.hypot(s.x - px, s.z - pz);
      if (d >= min && d <= max && !blocked(s.x, s.z, px, pz)) return s;
    }
    return spot(px, pz, min);
  }

  function addPerson(i, friend) {
    const skin = pick(SKINS);
    const photo = friend ? faces[i] : null;
    const look = friend ? FRIEND_LOOK[i] : { hair: pick(HAIRS), long: rand() < 0.3 };
    const useSkin = friend ? look.skin : skin;
    const root = makeHuman(friend ? look.shirt : pick(SHIRTS), friend ? look.pants : pick(PANTS), useSkin,
      faceMaterial(photo, useSkin), look);
    scene.add(root);
    const p = { root, friend, idx: i, name: friend ? names[i] : null, speed: friend ? WALK + 0.2 : WALK + rand() * 0.4, phase: rand() * 6 };
    place(p, spot(0, 0, 0));
    list.push(p);
    return p;
  }

  // the four friends, then the civilians
  for (let i = 1; i < 5; i++) addPerson(i, true);
  for (let i = 0; i < CIVILIANS; i++) addPerson(-1, false);

  function respawn(p, px, pz) { place(p, spot(px, pz, 70)); }

  return {
    list,
    // one frame: walking, fleeing, fallen bodies and respawns
    update(dt, px, pz) {
      for (const p of list) {
        if (!p.alive) {
          p.fall = Math.min(1, p.fall + dt * 2.5);
          p.root.rotation.x = -Math.PI / 2 * p.fall;
          p.root.position.y = 0.2 * p.fall;
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
          continue;
        }
        p.moving = true;
        if (p.state === 'follow') {
          // with you: walk to you, stop a couple of metres off, and catch up if you get far away or stall
          let dx = px - p.x, dz = pz - p.z, d = Math.hypot(dx, dz);
          p.fT = (p.fT || 0) + dt;
          if (p.fT > 3) {
            // walking but no closer in 3 s (stuck behind a building), or far behind: come round by another way
            const stuck = p.fBestD !== undefined && d > p.fBestD - 1 && d > 2.5;
            if (stuck || d > 30) {
              const s = nearSpot(px, pz, 12, 22);
              p.x = s.x; p.z = s.z;
              dx = px - p.x; dz = pz - p.z; d = Math.hypot(dx, dz);
            }
            p.fBestD = d; p.fT = 0;
          }
          p.moving = d > 2.5;
          if (p.moving) {
            const sp = Math.min((d > 8 ? 6 : 3.4) * dt, d);
            p.x += (dx / d) * sp; p.z += (dz / d) * sp;
          }
          p.root.rotation.y = Math.atan2(dx, dz);
        } else if (p.state === 'flee') {
          // run directly away from the player; leave the map area after a while and come back elsewhere
          const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz) || 1;
          const sp = FLEE * dt;
          p.x += (dx / d) * sp; p.z += (dz / d) * sp;
          p.root.rotation.y = Math.atan2(dx, dz);
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
        } else {
          p.timer -= dt;
          if (p.timer <= 0) { p.dir = -p.dir; p.timer = 8 + rand() * 12; }
          const step = p.speed * dt * p.dir;
          if (p.axis === 'z') p.z += step; else p.x += step;
          if (Math.abs(p.z) > EDGE - 4 || Math.abs(p.x) > EDGE - 4) p.dir = -p.dir;
          p.root.rotation.y = p.axis === 'z' ? (p.dir > 0 ? 0 : Math.PI) : (p.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
        }
        const hit = pushOut(p, 0.35, 0);
        if (hit && p.state === 'walk') p.dir = -p.dir;
        p.root.position.set(p.x, 0, p.z);
        // a little leg and arm swing while moving
        p.phase += dt * p.speed * 6;
        const u = p.root.userData, s = Math.sin(p.phase) * 0.6 * (p.moving ? 1 : 0);
        u.legL.rotation.x = s; u.legR.rotation.x = -s;
        u.armL.rotation.x = -s * 0.7; u.armR.rotation.x = s * 0.7;
      }
    },
    // who is standing at (x, z) within `radius`; they run off, and the count is returned (crimes they saw)
    witnesses(x, z, radius) {
      let n = 0;
      for (const p of list) {
        if (!p.alive || p.state === 'flee' || p.state === 'follow') continue;
        if (Math.hypot(p.x - x, p.z - z) <= radius) {
          p.state = 'flee'; p.timer = 12; n++;
        }
      }
      return n;
    },
    // a vehicle at (x, z) moving fast enough knocks down whoever it reaches. Returns the number killed.
    runOver(x, z, r, spareFollowers = false) {
      let n = 0;
      for (const p of list) {
        if (!p.alive) continue;
        if (p.state === 'follow' && spareFollowers) continue;   // other cars do not run down your friends
        if (Math.hypot(p.x - x, p.z - z) < r + 0.4) { p.alive = false; p.hp = 0; p.fall = 0; p.timer = 14; n++; }
      }
      return n;
    },
    // the nearest person along a ray (origin, unit direction) within range; body shots and headshots
    shoot(ox, oy, oz, dx, dy, dz, range) {
      let best = null;
      for (const p of list) {
        if (!p.alive) continue;
        const cy = 1.0;
        // distance along the ray to the person's centre, then how far off the ray
        const tx = p.x - ox, ty = cy - oy, tz = p.z - oz;
        const t = tx * dx + ty * dy + tz * dz;
        if (t < 0 || t > range) continue;
        const qx = ox + dx * t - p.x, qy = oy + dy * t - cy, qz = oz + dz * t - p.z;
        const off = Math.hypot(qx, qy, qz);
        if (off > 0.5) continue;
        const headshot = oy + dy * t > 1.4;
        if (!best || t < best.dist) best = { person: p, dist: t, head: headshot };
      }
      return best;
    },
    // damage a person; returns true if that killed them
    hurt(p, amount, head) {
      if (!p.alive) return false;
      p.hp -= head ? HP * 3 : amount;
      if (p.hp <= 0) {
        p.alive = false; p.hp = 0; p.fall = 0; p.timer = 14;
        return true;
      }
      p.state = 'flee'; p.timer = 12;
      return false;
    },
    // a friend is called: they walk to you from 30 to 50 m away. False if they are down.
    callFriend(idx, px, pz) {
      const p = list.find((q) => q.friend && q.idx === idx);
      if (!p || !p.alive) return false;
      if (p.state !== 'follow') {
        const s = nearSpot(px, pz, 30, 50);
        p.x = s.x; p.z = s.z; p.axis = s.axis; p.dir = s.dir;
        p.state = 'follow'; p.fBestD = undefined; p.fT = 0;
      }
      return true;
    },
    // you died: the friends with you go back to their own walks
    dismissAll() {
      for (const p of list) if (p.friend && p.state === 'follow') { p.state = 'walk'; p.timer = 10; }
    },
  };
}
