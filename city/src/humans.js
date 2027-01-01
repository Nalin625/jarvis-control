// The people: skinned bodies, clothes, hair and faces, and the motions they walk, run and stand with. The meshes and
// motions are made in Blender by city/tools/make_people.py (meshes/humans.js). Each person has one 20-bone skeleton, and
// the body and hair are skinned to it. The bones sit under the person's group, so moving or turning the group carries
// the skeleton and everything skinned to it; the skinned meshes stay at the scene's origin.
import * as THREE from 'three';
import { BONES, BONE_OFFSET, BONE_PARENT, MATERIALS, GEOS, CLIPS } from './meshes/humans.js';
import { fabric, fabricNormal, applyPbr } from './surfaces.js';
import { contactBlob } from './contact.js';

const NAMES = BONES.map((b) => b.replace(/\./g, '_'));   // track names: no dots inside a bone's name
const NB = NAMES.length;

function bytes(s) {
  const bin = atob(s);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
const f32 = (s) => new Float32Array(bytes(s).buffer);
const u16 = (s) => new Uint16Array(bytes(s).buffer);

// One geometry per body or hair variant, shared by every person who has it.
const GEO = {};
function geometry(name) {
  if (GEO[name]) return GEO[name];
  const g = GEOS[name];
  if (!g) throw new Error('no people mesh named ' + name);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(f32(g.pos), 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(f32(g.nrm), 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(f32(g.uv), 2));
  const sk = bytes(g.skin), wt = bytes(g.wt);
  const skinIndex = new Uint16Array(sk.length);
  skinIndex.set(sk);
  const skinWeight = new Float32Array(wt.length);
  for (let i = 0; i < wt.length; i++) skinWeight[i] = wt[i] / 255;
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
  geo.setIndex(new THREE.Uint16BufferAttribute(u16(g.idx), 1));
  for (const [mat, start, count] of g.groups) geo.addGroup(start, count, mat);
  return (GEO[name] = geo);
}

// The motions as three.js clips: a quaternion track for every bone, and the root's track for the body's rise and fall.
const CLIP = {};
function clip(name) {
  if (CLIP[name]) return CLIP[name];
  const c = CLIPS[name], n = c.n;
  const times = new Float32Array(n + 1);
  for (let k = 0; k <= n; k++) times[k] = (k * c.dur) / n;
  const Q = f32(c.q), T = f32(c.t);
  const tracks = [];
  for (let b = 1; b < NB; b++) {
    const v = new Float32Array((n + 1) * 4);
    for (let k = 0; k <= n; k++) for (let j = 0; j < 4; j++) v[k * 4 + j] = Q[(k * NB + b) * 4 + j];
    tracks.push(new THREE.QuaternionKeyframeTrack(NAMES[b] + '.quaternion', times, v));
  }
  tracks.push(new THREE.VectorKeyframeTrack(NAMES[0] + '.position', times, T));
  return (CLIP[name] = new THREE.AnimationClip(name, c.dur, tracks));
}

// Which motion a walking speed (metres a second) calls for, and how fast to play it so the feet keep pace.
function motionFor(speed) {
  if (speed < 0.3) return { name: 'idle', rate: 1 };
  if (speed < 2.8) return { name: 'walk', rate: speed / CLIPS.walk.speed };
  if (speed < 4.6) return { name: 'brisk', rate: speed / CLIPS.brisk.speed };
  return { name: 'run', rate: speed / CLIPS.run.speed };
}

function cloth(c) {
  return new THREE.MeshStandardMaterial({ color: c, map: fabric(), normalMap: fabricNormal(),
    normalScale: new THREE.Vector2(0.3, 0.3), roughness: 0.85 });   // woven, with the weave in relief (softer: the big folds read as rings up close)
}

// The face: the photo (for a friend) cut to an oval and faded into the skin at its edges. Without a photo, a drawn face
// on the skin colour: eyes with whites, irises and lids, brows, a nose's shadow, lips and a little colour in the cheeks.
function faceTexture(photo, skinHex, S) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const skin = '#' + skinHex.toString(16).padStart(6, '0');
  const X = (u) => u * S, Y = (v) => (1 - v) * S;   // texture v runs up the image
  const drawn = () => {
    g.fillStyle = skin; g.fillRect(0, 0, S, S);
    const glow = g.createRadialGradient(X(0.5), Y(0.55), S * 0.05, X(0.5), Y(0.55), S * 0.5);
    glow.addColorStop(0, 'rgba(255,240,225,0.10)'); glow.addColorStop(1, 'rgba(0,0,0,0.06)');
    g.fillStyle = glow; g.fillRect(0, 0, S, S);
    for (const u of [0.3, 0.7]) {
      g.fillStyle = 'rgba(214,116,104,0.16)'; g.beginPath(); g.arc(X(u), Y(0.45), S * 0.09, 0, Math.PI * 2); g.fill();
    }
    for (const u of [0.385, 0.615]) {
      g.fillStyle = '#f2ece6'; g.beginPath(); g.ellipse(X(u), Y(0.535), S * 0.05, S * 0.023, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4a3322'; g.beginPath(); g.arc(X(u), Y(0.535), S * 0.02, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0c0806'; g.beginPath(); g.arc(X(u), Y(0.535), S * 0.009, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(X(u) + S * 0.006, Y(0.541), S * 0.0035, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2a1a10'; g.lineWidth = S * 0.011; g.beginPath();
      g.ellipse(X(u), Y(0.535), S * 0.052, S * 0.025, 0, Math.PI * 1.06, Math.PI * 1.94); g.stroke();
      g.strokeStyle = 'rgba(35,22,14,0.85)'; g.lineWidth = S * 0.014; g.lineCap = 'round'; g.beginPath();
      g.moveTo(X(u) - S * 0.05, Y(0.6)); g.quadraticCurveTo(X(u), Y(0.628), X(u) + S * 0.05, Y(0.606)); g.stroke();
    }
    g.fillStyle = 'rgba(120,60,40,0.22)'; g.beginPath(); g.ellipse(X(0.5), Y(0.455), S * 0.03, S * 0.03, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(110,55,35,0.35)'; g.lineWidth = S * 0.008; g.beginPath();
    g.moveTo(X(0.512), Y(0.555)); g.quadraticCurveTo(X(0.522), Y(0.49), X(0.512), Y(0.452)); g.stroke();
    g.fillStyle = '#a4534f'; g.beginPath(); g.ellipse(X(0.5), Y(0.36), S * 0.065, S * 0.018, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#5a2424'; g.lineWidth = S * 0.006; g.beginPath();
    g.moveTo(X(0.44), Y(0.362)); g.quadraticCurveTo(X(0.5), Y(0.352), X(0.56), Y(0.362)); g.stroke();
    tex.needsUpdate = true;
  };
  drawn();
  if (photo) {
    const img = new Image();
    img.onload = () => {
      g.fillStyle = skin; g.fillRect(0, 0, S, S);
      const t = document.createElement('canvas');
      t.width = t.height = S;
      const tg = t.getContext('2d');
      tg.drawImage(img, 0, 0, S, S);
      tg.globalCompositeOperation = 'destination-in';
      const grd = tg.createRadialGradient(S / 2, S / 2, S * 0.27, S / 2, S / 2, S * 0.45);
      grd.addColorStop(0, 'rgba(0,0,0,1)'); grd.addColorStop(0.6, 'rgba(0,0,0,0.85)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
      tg.fillStyle = grd; tg.fillRect(0, 0, S, S);
      g.drawImage(t, 0, 0);
      tex.needsUpdate = true;
    };
    img.onerror = () => {};   // keep the drawn face
    img.src = photo;
  }
  return tex;
}

// A person. look: { body ('civSlim', 'civBroad', 'F1'..'F4'), hairVariant ('hairCiv_short'.. or 'hairF1'..), skin, shirt,
// pants, hair, shoe, sleeve ('short' or 'long'), jacket (a colour, for an overshirt), dress (any value: a dress), scale
// ([x, y, z] of the whole figure) }. photo: a face photo, or null. The group, body and hair go in the scene.
export function makeHuman(look, photo, scene, scale = [1, 1, 1]) {
  const skin = look.skin;
  const mats = {
    skin: new THREE.MeshStandardMaterial({ color: skin, roughness: 0.55 }),
    face: new THREE.MeshStandardMaterial({ map: faceTexture(photo, skin, photo ? 512 : 256), roughness: 0.8, envMapIntensity: 0.3 }),
    torso: cloth(look.shirt),
    sleeveShort: cloth(look.shirt),
    sleeveLong: cloth(look.jacket !== undefined ? look.jacket : look.shirt),
    pants: cloth(look.pants),
    dress: cloth(look.shirt),
    jacket: cloth(look.jacket !== undefined ? look.jacket : look.shirt),
    shoe: new THREE.MeshStandardMaterial({ color: look.shoe !== undefined ? look.shoe : 0x1d1d1d, roughness: 0.45 }),
  };
  // skin, face and hair keep their own look: the generic stone bumps would show as stripes on the mesh's UVs
  mats.skin.userData.keepChannels = true;
  mats.face.userData.keepChannels = true;
  // the sleeves: one or the other, and the overshirt over everything when a person wears one
  mats.sleeveShort.visible = look.sleeve !== 'long' && look.jacket === undefined;
  mats.sleeveLong.visible = look.sleeve === 'long' && look.jacket === undefined;
  mats.jacket.visible = look.jacket !== undefined;
  mats.dress.visible = !!look.dress;
  const body = new THREE.SkinnedMesh(geometry(look.body || 'civSlim'), MATERIALS.map((k) => mats[k]));
  const hairMat = new THREE.MeshStandardMaterial({ color: look.hair, roughness: 0.55 });
  hairMat.userData.keepChannels = true;
  const hair = new THREE.SkinnedMesh(geometry(look.hairVariant || 'hairCiv_short'), hairMat);

  // the skeleton, at rest and at the origin; the group is then placed and scaled
  const bones = NAMES.map((n) => { const b = new THREE.Bone(); b.name = n; return b; });
  const off = f32(BONE_OFFSET);
  for (let i = 0; i < NB; i++) bones[i].position.set(off[i * 3], off[i * 3 + 1], off[i * 3 + 2]);
  const group = new THREE.Group();
  for (let i = 0; i < NB; i++) (BONE_PARENT[i] < 0 ? group : bones[BONE_PARENT[i]]).add(bones[i]);
  group.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  for (const m of [body, hair]) {
    m.castShadow = true;
    m.receiveShadow = true;
    m.frustumCulled = false;   // the skin moves with the bones, so the rest pose's bounds are no guide
    m.bind(skeleton);
  }
  applyPbr(body);
  applyPbr(hair);
  group.scale.set(scale[0], scale[1], scale[2]);
  group.add(contactBlob(0.8, 0.6));   // the soft shade under the feet (contact.js)
  scene.add(group, body, hair);

  const mixer = new THREE.AnimationMixer(group);
  const actions = {};
  let current = null, currentName = null;
  let shadowsOn = true;
  return {
    group, body, hair, mixer,
    // walking at `speed` metres a second (0 standing still): the right motion, played at the right pace
    play(speed, airborne = false) {
      if (airborne) {
        // in the air: hold a stride from the run (frozen a quarter of the way round its cycle), with the legs apart
        const r = actions.run || (actions.run = mixer.clipAction(clip('run')));
        if (currentName !== 'air') {
          r.setLoop(THREE.LoopRepeat, Infinity);
          if (current && current !== r) current.fadeOut(0.12);
          r.reset().fadeIn(0.12).play();
          current = r;
          currentName = 'air';
        }
        r.time = r.getClip().duration * 0.25;
        r.timeScale = 0;
        return;
      }
      const m = motionFor(speed);
      if (m.name !== currentName) {
        const a = actions[m.name] || (actions[m.name] = mixer.clipAction(clip(m.name)));
        a.setLoop(THREE.LoopRepeat, Infinity);
        if (current && current !== a) current.fadeOut(0.25);
        a.reset().fadeIn(0.25).play();
        current = a;
        currentName = m.name;
      }
      current.timeScale = m.rate;
    },
    update(dt) { mixer.update(dt); },
    setVisible(v) { group.visible = v; body.visible = v; hair.visible = v; },
    // a person far from the player casts no shadow: it is too small to see, and each part costs a draw (people.js)
    setShadows(on) { if (shadowsOn === on) return; shadowsOn = on; group.traverse((o) => { if (o.isMesh) o.castShadow = on; }); },
  };
}
