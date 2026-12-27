// Volumetric light: the glow of the street lamps at night. Each lamp has a soft beam that falls from its head to the
// pavement, and a halo round the head. The beams are open cones with a warm glow fading towards the ground, and the
// halos turn to face the camera every frame. Each set is one instanced mesh, so all the lamps take one draw call each.
// The light is additive, so it only brightens what is behind it, and the walls still hide it (depth test is on).
import * as THREE from 'three';

const HEAD = 7.3;            // the lamp head's height above the ground (world.js puts the lamp heads here)
const BEAM_R = 3.2;          // the beam's radius at the ground
const TOP_R = 0.3;           // its radius at the lamp head
const SEG = 20;

// the cone, open at both ends, with its colour fading from the lamp head (bright) to the ground (none)
function beamGeometry() {
  const geo = new THREE.CylinderGeometry(TOP_R, BEAM_R, HEAD, SEG, 1, true);
  geo.translate(0, HEAD / 2, 0);            // from the ground (y 0) up to the lamp head (y HEAD)
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 4);
  for (let i = 0; i < pos.count; i++) {
    const t = Math.min(1, Math.max(0, pos.getY(i) / HEAD));   // 0 at the ground, 1 at the head
    col[i * 4] = 1; col[i * 4 + 1] = 0.85; col[i * 4 + 2] = 0.55;
    col[i * 4 + 3] = 0.5 * t * t;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 4));
  return geo;
}

// the halo: a soft warm disc, bright in the middle and gone at the edge
function haloTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,230,170,1)');
  grd.addColorStop(0.2, 'rgba(255,200,120,0.6)');
  grd.addColorStop(1, 'rgba(255,180,100,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// spots: [x, y, z] of each lamp's foot. Returns { setNight(k), draw(camera) }: k is 0 by day, 1 at night.
export function buildLampBeams(scene, spots) {
  const n = Math.max(1, spots.length);
  const beamMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide });
  const haloMat = new THREE.MeshBasicMaterial({ map: haloTexture(), transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false });
  const beams = new THREE.InstancedMesh(beamGeometry(), beamMat, n);
  const halos = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6, 2.6), haloMat, n);
  halos.instanceMatrix.setUsage(THREE.DynamicDrawUsage);   // turned to face the camera each frame
  beams.frustumCulled = halos.frustumCulled = false;
  beams.count = halos.count = spots.length;
  beams.visible = halos.visible = false;

  const o = new THREE.Object3D();
  spots.forEach(([x, y, z], i) => {
    o.position.set(x, y, z);
    o.updateMatrix();
    beams.setMatrixAt(i, o.matrix);
  });
  beams.instanceMatrix.needsUpdate = true;
  scene.add(beams, halos);

  const heads = spots.map(([x, y, z]) => new THREE.Vector3(x, y + HEAD, z));
  return {
    setNight(k) {
      beamMat.opacity = 0.9 * k;
      haloMat.opacity = k;
      beams.visible = halos.visible = k > 0.02;
    },
    // a plane faces +z, so pointing it at the camera turns its front to the camera
    draw(camera) {
      if (!halos.visible) return;
      heads.forEach((h, i) => {
        o.position.copy(h);
        o.lookAt(camera.position);
        o.updateMatrix();
        halos.setMatrixAt(i, o.matrix);
      });
      halos.instanceMatrix.needsUpdate = true;
    },
  };
}
