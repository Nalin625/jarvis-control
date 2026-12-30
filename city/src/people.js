// People on foot: civilians and the four photo friends. They walk the pavements along the road graph (set in from each road's
// edge), flee when shot at or when a crime happens near them, and come back after a while somewhere else. Each one is a
// skinned body (humans.js), which walks, runs or stands still at the pace it is moving.
import { pushOut, rng, WORLD, EDGE } from './world.js';
import { groundY } from './layout.js';
import { blocked } from './vehicles.js';
import { makeHuman } from './humans.js';

// people farther than this from the player cast no shadow (their shadows are too small to see)
const PERSON_SHADOW = 25;

export { makeHuman };

const SIDEWALK_GAP = 2;              // a walker's line is this far beyond the road's edge
const CIVILIANS = 20;
const WALK = 1.9, FLEE = 6.2;
const HP = 60, FRIEND_HP = 100;
const SHIRTS = [0xc0392b, 0x2980b9, 0x27ae60, 0xf1c40f, 0x8e44ad, 0xecf0f1, 0x34495e, 0xe67e22];
const PANTS = [0x2c3e50, 0x7f8c8d, 0x1e272e, 0x5d4037, 0x3949ab];
const SKINS = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac];
const SHOES = [0x1d1d1d, 0x3b2a1c, 0xe8e6e1, 0x2b2b2b];
const HAIRS = [0x1b1b1b, 0x3b2a1c, 0x7a5a36, 0x2a2a2a, 0xb8860b];

// The four friends, dressed like their photos. Their bodies, heads and hair are made in Blender (meshes/humans.js).
//   [1] B2: slim and tall, round face, short curly hair, grey tee, dark jeans
//   [2] PARI: slim and tall, long oval face, long dark hair, long red sequin gown
//   [3] SITARA: fuller build, round face, long curly hair, brown ribbed mini dress
//   [4] RUDRANSH: slim and athletic, narrow face, short hair, grey overshirt over a white tee, blue jeans
const FRIEND_LOOK = {
  1: { body: 'F1', hairVariant: 'hairF1', shirt: 0x8c9ca6, pants: 0x2b3442, skin: 0x6b4330, hair: 0x140e0c, hairStyle: 'curly', sleeve: 'short' },
  2: { body: 'F2', hairVariant: 'hairF2', shirt: 0x8e1b2c, pants: 0x8e1b2c, skin: 0xd9a07a, hair: 0x141010, hairStyle: 'long', dress: 'gown', sleeve: 'short' },
  3: { body: 'F3', hairVariant: 'hairF3', shirt: 0x5a2c22, pants: 0x5a2c22, skin: 0x9c6a4f, hair: 0x0d0a0a, hairStyle: 'longCurly', dress: 'mini', sleeve: 'short' },
  4: { body: 'F4', hairVariant: 'hairF4', shirt: 0xf0efea, pants: 0x2f5f9e, skin: 0xc98f6b, hair: 0x141414, hairStyle: 'short', jacket: 0xbfbcb4, sleeve: 'long' },
};

export function createPeople(scene, faces, names) {
  const rand = rng(777);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const list = [];

  // a walker on the pavement beside road piece pc: at arc length s, on `side` (-1 or 1) of the road centre
  function walkerAt(pc, s, side, dir) {
    const q = WORLD.L.pointOn(pc, s);
    const off = side * (pc.w / 2 + SIDEWALK_GAP);
    return { x: q.x - q.tz * off, z: q.z + q.tx * off, pc, s, side, dir };
  }

  // a random spot on a pavement, at least `far` metres from (px, pz)
  function spot(px, pz, far) {
    const L = WORLD.L;
    for (let t = 0; t < 40; t++) {
      const pc = L.pieces[Math.floor(rand() * L.pieces.length)];
      const s = rand() * pc.len;
      const q = L.pointOn(pc, s);
      if (Math.hypot(q.x - px, q.z - pz) >= far) return walkerAt(pc, s, rand() < 0.5 ? -1 : 1, rand() < 0.5 ? -1 : 1);
    }
    return walkerAt(L.pieces[0], 0, 1, 1);
  }

  // a walker moves `dist` metres along their road; at a junction they take a random way on
  function walkOn(p, dist) {
    p.s += p.dir * dist;
    if (p.s < 0 || p.s > p.pc.len) {
      const end = p.s > p.pc.len ? 1 : -1;
      const over = end > 0 ? p.s - p.pc.len : -p.s;
      const nx = WORLD.L.next(p.pc, end, rand);
      p.pc = nx.piece; p.dir = nx.dir;
      p.s = nx.dir > 0 ? over : nx.piece.len - over;
    }
    p.s = Math.max(0, Math.min(p.pc.len, p.s));
    const w = walkerAt(p.pc, p.s, p.side, p.dir);
    p.x = w.x; p.z = w.z;
  }

  function place(p, s) {
    p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
    p.hp = p.friend ? FRIEND_HP : HP;
    p.alive = true; p.state = 'walk'; p.timer = 8 + rand() * 12; p.fall = 0;
    p.human.setVisible(true); p.root.rotation.x = 0;
    p.root.position.set(p.x, groundY(p.x, p.z), p.z);
  }

  // a spot 'min'..'max' metres from (px, pz), on a pavement, with a clear line to them
  function nearSpot(px, pz, min, max) {
    const L = WORLD.L;
    for (let t = 0; t < 60; t++) {
      const ang = rand() * Math.PI * 2, r = min + rand() * (max - min);
      const near = L.nearestRoad(px + Math.cos(ang) * r, pz + Math.sin(ang) * r);
      if (!near) continue;
      const s = walkerAt(near.piece, near.s, rand() < 0.5 ? -1 : 1, rand() < 0.5 ? -1 : 1);
      if (!L.inside(s.x, s.z, 3)) continue;
      const d = Math.hypot(s.x - px, s.z - pz);
      if (d >= min && d <= max && !blocked(s.x, s.z, px, pz)) return s;
    }
    return spot(px, pz, min);
  }

  function addPerson(i, friend) {
    const skin = pick(SKINS);
    const photo = friend ? faces[i] : null;
    // civilians: a random build, height, hair and clothes within the range of the city's people (1.63 to 1.85 m)
    let look;
    if (friend) {
      look = FRIEND_LOOK[i];
    } else {
      const r = rand(), style = r < 0.3 ? 'long' : r < 0.55 ? 'curly' : 'short';
      const w = 0.93 + rand() * 0.14;
      look = { body: pick(['civSlim', 'civBroad']), hairVariant: 'hairCiv_' + style, shirt: pick(SHIRTS), pants: pick(PANTS),
        skin, hair: pick(HAIRS), sleeve: rand() < 0.5 ? 'short' : 'long', shoe: pick(SHOES),
        scale: [w, 0.92 + rand() * 0.12, w * (0.97 + rand() * 0.06)] };
    }
    const human = makeHuman(look, photo, scene, look.scale || [1, 1, 1]);
    const p = { root: human.group, human, friend, idx: i, name: friend ? names[i] : null, speed: friend ? WALK + 0.2 : WALK + rand() * 0.4 };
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
        p.human.setShadows(Math.hypot(p.x - px, p.z - pz) < PERSON_SHADOW);
        if (!p.alive) {
          p.fall = Math.min(1, p.fall + dt * 2.5);
          p.root.rotation.x = -Math.PI / 2 * p.fall;
          p.root.position.y = groundY(p.x, p.z) + 0.2 * p.fall;
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
          p.human.play(0);
          p.human.update(dt);
          continue;
        }
        // how fast they move this frame (metres a second): what the body walks, runs or stands still at
        let spd = 0;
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
              p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
              dx = px - p.x; dz = pz - p.z; d = Math.hypot(dx, dz);
            }
            p.fBestD = d; p.fT = 0;
          }
          p.moving = d > 2.5;
          if (p.moving) {
            const sp = Math.min((d > 8 ? 6 : 3.4) * dt, d);
            p.x += (dx / d) * sp; p.z += (dz / d) * sp;
            spd = d > 8 ? 6 : 3.4;   // the same pace as above: a run to catch up, a walk near you
          }
          p.root.rotation.y = Math.atan2(dx, dz);
        } else if (p.state === 'flee') {
          // run directly away from the player; leave the map area after a while and come back elsewhere
          const dx = p.x - px, dz = p.z - pz, d = Math.hypot(dx, dz) || 1;
          const sp = FLEE * dt;
          p.x += (dx / d) * sp; p.z += (dz / d) * sp;
          spd = FLEE;
          p.root.rotation.y = Math.atan2(dx, dz);
          p.timer -= dt;
          if (p.timer <= 0) respawn(p, px, pz);
        } else {
          p.timer -= dt;
          if (p.timer <= 0) { p.dir = -p.dir; p.timer = 8 + rand() * 12; }
          walkOn(p, p.speed * dt);
          const q = WORLD.L.pointOn(p.pc, p.s);
          p.root.rotation.y = Math.atan2(q.tx * p.dir, q.tz * p.dir);
          spd = p.speed;
        }
        const hit = pushOut(p, 0.35, 0);
        if (hit && p.state === 'walk') p.dir = -p.dir;
        p.root.position.set(p.x, groundY(p.x, p.z), p.z);
        // the body walks, runs or stands still, at the pace it is moving
        p.human.play(spd);
        p.human.update(dt);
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
        const g = groundY(p.x, p.z), cy = g + 1.0;
        // distance along the ray to the person's centre, then how far off the ray
        const tx = p.x - ox, ty = cy - oy, tz = p.z - oz;
        const t = tx * dx + ty * dy + tz * dz;
        if (t < 0 || t > range) continue;
        const qx = ox + dx * t - p.x, qy = oy + dy * t - cy, qz = oz + dz * t - p.z;
        const off = Math.hypot(qx, qy, qz);
        if (off > 0.5) continue;
        const headshot = oy + dy * t > g + 1.4;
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
        p.x = s.x; p.z = s.z; p.pc = s.pc; p.s = s.s; p.side = s.side; p.dir = s.dir;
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
