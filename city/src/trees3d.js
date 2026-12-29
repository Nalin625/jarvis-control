// Procedural trees: the wood of a tree is grown from a seed. A trunk rises from the ground, each branch splits into two or
// three smaller branches, and those split again, down a few levels. Every branch is a tapering tube, and the whole frame
// is merged into one mesh. Different seeds give different shapes, so the trees in the city do not look copied. The
// leaves are small faceted clumps placed in the crown (world.js does that, from its own random draws).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);

function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// grows the wood of one tree: a trunk of length `trunk`, then branches down `depth` levels. girth scales the trunk's
// thickness (1 is the thin old trunk; the kinds in world.js use a thicker one)
export function growWood(seed, trunk, depth = 3, girth = 1) {
  const r = seeded(seed);
  const parts = [];
  // one branch: a tube from `base` along `dir`, tapering from radius r0 at its base to r1 at its tip
  const grow = (base, dir, len, r0, r1, level) => {
    const geo = new THREE.CylinderGeometry(r1, r0, len, 10, 1, true);  // open at both ends: bark, no caps
    geo.translate(0, len / 2, 0);
    geo.applyMatrix4(new THREE.Matrix4().compose(base, new THREE.Quaternion().setFromUnitVectors(UP, dir), new THREE.Vector3(1, 1, 1)));
    parts.push(geo.toNonIndexed());
    if (level === 0 || len < 0.35) return;
    const kids = 2 + Math.floor(r() * 2);
    for (let k = 0; k < kids; k++) {
      const at = 0.45 + 0.55 * r();                                   // how far along this branch the child leaves it
      const p = base.clone().addScaledVector(dir, len * at);
      // the child leans off this branch, turned about a random sideways axis, and a little towards the sky
      let axis = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).cross(dir);
      if (axis.lengthSq() < 1e-6) axis = new THREE.Vector3(1, 0, 0).cross(dir);
      axis.normalize();
      const cd = dir.clone().applyAxisAngle(axis, 0.35 + 0.5 * r()).lerp(UP, 0.12).normalize();
      const rAt = r0 + (r1 - r0) * at;                                // the radius where the child starts
      const cr0 = rAt * 0.7;
      grow(p, cd, len * (0.6 + 0.2 * r()), cr0, cr0 * 0.55, level - 1);
    }
  };
  grow(new THREE.Vector3(0, 0, 0), UP, trunk, 0.3 * girth, 0.22 * girth, depth);
  return mergeGeometries(parts);
}
