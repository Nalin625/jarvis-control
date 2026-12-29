// The leaves of the trees. A crown is a cloud of flat cards, each a single quad (two triangles) with a leaf picture cut out
// of it (alpha-tested, so the corners are see-through). Close up, a crown is a scatter of leaves with gaps and edges, not a
// ball. There are three leaf shapes, so the leaves do not repeat; each card picks one. The cards sway in the wind with the
// rest of the tree (wind.js), and cast leaf-shaped shadows (the depth material cuts the same picture out, so a shadow has
// the same holes as its leaves).
import * as THREE from 'three';

export const LEAF_SHAPES = 3;
const TEX = [];

// a leaf outline: from the tip (top) round to the base (bottom) and back. The three shapes differ in width and length.
function outline(g, shape) {
  g.beginPath();
  if (shape === 0) {            // pointed, a little fuller below the middle
    g.moveTo(64, 4);
    g.bezierCurveTo(112, 30, 118, 88, 64, 124);
    g.bezierCurveTo(10, 88, 16, 30, 64, 4);
  } else if (shape === 1) {     // broad and round, with a short tip
    g.moveTo(64, 10);
    g.bezierCurveTo(122, 24, 124, 100, 64, 120);
    g.bezierCurveTo(4, 100, 6, 24, 64, 10);
  } else {                      // narrow and long
    g.moveTo(64, 2);
    g.bezierCurveTo(94, 30, 94, 96, 64, 126);
    g.bezierCurveTo(34, 96, 34, 30, 64, 2);
  }
  g.closePath();
}

// the picture of one leaf shape: light, so the tree's tint (the instance colour) sets the green; a midrib and side veins
export function leafTexture(shape = 0) {
  if (TEX[shape]) return TEX[shape];
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  outline(g, shape);
  const grd = g.createLinearGradient(0, 2, 0, 126);
  grd.addColorStop(0, '#f2fbe6');
  grd.addColorStop(0.55, '#ffffff');
  grd.addColorStop(1, '#d2e6bb');
  g.fillStyle = grd;
  g.fill();
  g.strokeStyle = 'rgba(70,100,50,0.45)';
  g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(64, 10); g.lineTo(64, 118); g.stroke();
  g.lineWidth = 1.4;
  g.beginPath();
  for (let k = 0; k < 5; k++) {
    const y = 30 + k * 16, spread = shape === 2 ? 22 : 28;
    g.moveTo(64, y); g.lineTo(64 - spread, y - 13);
    g.moveTo(64, y); g.lineTo(64 + spread, y - 13);
  }
  g.stroke();
  TEX[shape] = new THREE.CanvasTexture(c);
  TEX[shape].colorSpace = THREE.SRGBColorSpace;
  return TEX[shape];
}

// one leaf card, centred on its origin, facing +z. A new geometry each call: each crown adds its own aBase attribute.
export function leafCardGeometry() {
  return new THREE.PlaneGeometry(1, 1);
}

// the shadow of a leaf of one shape: the same picture, cut out, so a shadow has the holes of its leaves
export function leafDepthMaterial(shape = 0) {
  return new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTexture(shape), alphaTest: 0.5, side: THREE.DoubleSide });
}
