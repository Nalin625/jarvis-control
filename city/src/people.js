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

// The four friends, dressed like the photos. makeHuman reads these looks.
//   [1] B2: grey tee, dark jeans, short curly hair
//   [2] PARI: long red gown, long hair
//   [3] SITARA: brown ribbed mini dress, long curly hair
//   [4] RUDRANSH: grey overshirt over a white tee, blue jeans, short hair
const FRIEND_LOOK = {
  1: { shirt: 0x8c9ca6, pants: 0x2b3442, skin: 0x6b4330, hair: 0x140e0c, curly: true, long: false, sleeve: 'short' },
  2: { shirt: 0x8e1b2c, pants: 0x8e1b2c, skin: 0xd9a07a, hair: 0x141010, curly: false, long: true, dress: 'gown', sleeve: 'short' },
  3: { shirt: 0x5a2c22, pants: 0x5a2c22, skin: 0x9c6a4f, hair: 0x0d0a0a, curly: true, long: true, dress: 'mini', sleeve: 'short' },
  4: { shirt: 0xf0efea, pants: 0x2f5f9e, skin: 0xc98f6b, hair: 0x141414, curly: false, long: false, jacket: 0xbfbcb4, sleeve: 'long' },
};
const HAIRS = [0x1b1b1b, 0x3b2a1c, 0x7a5a36, 0x2a2a2a, 0xb8860b];

// The face: the photo cropped to a soft-edged oval, so it sits on the head rather than looking like a square.
// With no photo yet, a simple drawn face on the skin colour.
export function faceMaterial(photo, skin) {
  const c = document.createElement('canvas');
  c.width = c.height = 384;
  const g = c.getContext('2d');
  const mask = () => {
    g.globalCompositeOperation = 'destination-in';
    const grd = g.createRadialGradient(192, 196, 130, 192, 196, 192);
    grd.addColorStop(0, 'rgba(0,0,0,1)');
    grd.addColorStop(0.75, 'rgba(0,0,0,0.9)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 384, 384);
    g.globalCompositeOperation = 'source-over';
  };
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2 });
  const drawn = () => {
    g.clearRect(0, 0, 384, 384);
    g.fillStyle = '#' + skin.toString(16).padStart(6, '0');
    g.fillRect(0, 0, 384, 384);
    g.fillStyle = '#1b1b1b';
    g.beginPath(); g.ellipse(132, 172, 24, 16, 0, 0, Math.PI * 2); g.ellipse(252, 172, 24, 16, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#7a2e2e'; g.lineWidth = 12;
    g.beginPath(); g.arc(192, 262, 52, 0.25, Math.PI - 0.25); g.stroke();
    mask();
    tex.needsUpdate = true;
  };
  if (photo) {
    const img = new Image();
    img.onload = () => {
      g.clearRect(0, 0, 384, 384);
      g.drawImage(img, 0, 0, 384, 384);
      mask();
      tex.needsUpdate = true;
    };
    img.onerror = drawn;
    img.src = photo;
  } else {
    drawn();
  }
  return mat;
}

// A rounded person standing with the face towards local +z, feet on the floor. The limbs hang from hip and
// shoulder pivots, so they swing from the joint. look: { shirt, pants, skin, hair, curly, long, sleeve ('short' or
// 'long'), dress ('mini' or 'gown'), jacket }. photo: a face photo as a data URL, or null.
export function makeHuman(look, photo = null) {
  const g = new THREE.Group();
  const std = (c, rough = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: rough });
  const mesh = (geo, m, parent, x, y, z) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    (parent || g).add(o);
    return o;
  };
  const ell = (r, m, x, y, z, sx, sy, sz, parent) => {
    const o = mesh(new THREE.SphereGeometry(r, 16, 12), m, parent, x, y, z);
    o.scale.set(sx, sy, sz);
    return o;
  };
  const cap = (r, len, m, x, y, z, parent) => mesh(new THREE.CapsuleGeometry(r, len, 4, 10), m, parent, x, y, z);

  const skin = std(look.skin), shirt = std(look.shirt), pants = std(look.pants);
  const hair = std(look.hair, 0.6), shoe = std(0x1d1d1d, 0.5);
  const sleeve = look.jacket !== undefined ? std(look.jacket) : shirt;

  // legs: a pivot at each hip. A gown hides the legs; a mini dress shows them as skin.
  const hipL = new THREE.Group(), hipR = new THREE.Group();
  hipL.position.set(-0.105, 0.92, 0); hipR.position.set(0.105, 0.92, 0);
  g.add(hipL, hipR);
  if (look.dress !== 'gown') {
    const legs = look.dress === 'mini' ? skin : pants;
    cap(0.072, 0.6, legs, 0, -0.42, 0, hipL);
    cap(0.072, 0.6, legs, 0, -0.42, 0, hipR);
  }
  ell(0.075, shoe, 0, -0.87, 0.04, 0.9, 0.6, 1.7, hipL);
  ell(0.075, shoe, 0, -0.87, 0.04, 0.9, 0.6, 1.7, hipR);

  // trunk: one smooth lathe with a waist (radius by height), squashed front to back so it is not round
  if (!look.dress) ell(0.165, pants, 0, 0.9, 0, 1.0, 0.75, 0.7);   // trousers cover the hip joints
  const trunkPts = [[0, 0.93], [0.15, 0.93], [0.172, 0.99], [0.155, 1.07], [0.14, 1.13], [0.16, 1.24],
    [0.165, 1.33], [0.15, 1.42], [0.095, 1.49], [0, 1.5]].map(([r, y]) => new THREE.Vector2(r, y));
  const trunk = mesh(new THREE.LatheGeometry(trunkPts, 20), shirt, null, 0, 0, 0);
  trunk.scale.z = 0.72;
  if (look.jacket !== undefined) {
    const jp = trunkPts.slice(1, -2).map((v) => new THREE.Vector2(v.x * 1.08 + 0.012, v.y));
    const jacketShell = mesh(new THREE.LatheGeometry(jp, 20), sleeve, null, 0, 0, 0);
    jacketShell.scale.z = 0.74;
  }
  mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.12, 12), skin, null, 0, 1.56, 0);   // neck

  // dresses: a cone from the waist down
  const dressMat = new THREE.MeshStandardMaterial({ color: look.shirt, roughness: 0.8, side: THREE.DoubleSide });
  if (look.dress === 'mini') {
    const pts = [new THREE.Vector2(0.15, 0.98), new THREE.Vector2(0.19, 0.9), new THREE.Vector2(0.23, 0.74), new THREE.Vector2(0.26, 0.6)];
    mesh(new THREE.LatheGeometry(pts, 24), dressMat, null, 0, 0, 0).scale.z = 0.8;
  } else if (look.dress === 'gown') {
    const pts = [new THREE.Vector2(0.15, 0.98), new THREE.Vector2(0.19, 0.9), new THREE.Vector2(0.2, 0.8),
      new THREE.Vector2(0.25, 0.55), new THREE.Vector2(0.31, 0.3), new THREE.Vector2(0.36, 0.1), new THREE.Vector2(0.37, 0.05)];
    mesh(new THREE.LatheGeometry(pts, 24), dressMat, null, 0, 0, 0).scale.z = 0.8;
  }

  // head, ears, and the face on the front of it
  const head = ell(0.125, skin, 0, 1.68, 0, 0.95, 1.12, 0.98);
  ell(0.028, skin, -0.118, 1.67, 0, 0.6, 1, 1);
  ell(0.028, skin, 0.118, 1.67, 0, 0.6, 1, 1);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.1, 40), faceMaterial(photo, look.skin));
  face.position.set(0, 1.67, 0.128);
  g.add(face);

  // hair: a cap, curls at the back if curly, and long hair down the back if long
  ell(0.13, hair, 0, 1.745, -0.02, 1.0, 0.45, 1.0);
  if (look.curly) {
    // curls sit on the skull over the top and back (a golden-angle spread), so they read as one curly head of hair
    const N = 22, golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const a = 0.35 + (i / N) * 1.9;             // polar angle from the top of the head
      const t = i * golden;                       // azimuth
      const dx = Math.sin(a) * Math.cos(t), dy = Math.cos(a), dz = Math.sin(a) * Math.sin(t);
      if (dz > 0.25) continue;                    // keep the curls off the face side
      ell(0.052, hair, dx * 0.122, 1.69 + dy * 0.12, dz * 0.12 - 0.005, 1, 0.95, 1);
    }
  }
  if (look.long) cap(0.085, 0.55, hair, 0, 1.22, -0.12);

  // arms: pivots at the shoulders. Short sleeves show the forearm as skin; long sleeves cover it.
  const shL = new THREE.Group(), shR = new THREE.Group();
  shL.position.set(-0.215, 1.42, 0); shR.position.set(0.215, 1.42, 0);
  g.add(shL, shR);
  for (const sh of [shL, shR]) {
    ell(0.062, sleeve, 0, 0, 0, 1, 1, 1, sh);
    if (look.sleeve === 'short') {
      cap(0.06, 0.12, sleeve, 0, -0.1, 0, sh);
      cap(0.05, 0.3, skin, 0, -0.31, 0, sh);
    } else {
      cap(0.058, 0.42, sleeve, 0, -0.27, 0, sh);
    }
    ell(0.05, skin, 0, -0.52, 0.01, 0.85, 1.1, 0.7, sh);   // hand
  }

  g.userData = { legL: hipL, legR: hipR, armL: shL, armR: shR, head };
  return g;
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
    const look = friend ? FRIEND_LOOK[i] : { shirt: pick(SHIRTS), pants: pick(PANTS), skin, hair: pick(HAIRS),
      long: rand() < 0.3, curly: rand() < 0.4, sleeve: rand() < 0.5 ? 'short' : 'long' };
    const root = makeHuman(look, photo);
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
