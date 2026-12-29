// The wind, shared by the grass (grass.js) and the trees. time is advanced once a frame (updateGrass); every sway
// material reads the same two uniforms, so the grass and the trees move together.
import * as THREE from 'three';

// a direction in the world (x, z) with its strength in the length
export const WIND = {
  time: { value: 0 },
  wind: { value: new THREE.Vector2(0.9, 0.44).normalize().multiplyScalar(0.45) },
};

// How a tree part bends. Wood bends from its base: the higher a vertex is above the ground, the further it moves, so the
// trunk stays put and the crown moves most. Leaves move as one clump with the blob they sit in, from the clump's height
// above its own tree's base (aBase, one per instance), so a blob never tears off from the rest of its crown.
const WOOD = `
#ifdef USE_INSTANCING
  vec3 swayBase = instanceMatrix[3].xyz;
  float swayH = transformed.y * instanceMatrix[1].y;
#else
  vec3 swayBase = vec3(0.0);
  float swayH = transformed.y;
#endif
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 swayWP = modelMatrix * mvPosition;
float swayGust = 0.7 + 0.3 * sin(dot(swayBase.xz, vec2(0.21, 0.37)) - uTime * 1.3) + 0.15 * sin(uTime * 2.7 + swayBase.x);
float swayBend = clamp(swayH / 12.0, 0.0, 1.0);
swayWP.xz += uWind * swayGust * swayBend * swayBend * 1.8;
mvPosition = viewMatrix * swayWP;
gl_Position = projectionMatrix * mvPosition;
`;

const LEAF = `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 swayWP = modelMatrix * mvPosition;
float swayH = instanceMatrix[3].y - aBase.y;
float swayGust = 0.7 + 0.3 * sin(dot(aBase.xz, vec2(0.21, 0.37)) - uTime * 1.3) + 0.15 * sin(uTime * 2.7 + aBase.x);
float swayBend = clamp(swayH / 12.0, 0.0, 1.0);
swayWP.xz += uWind * swayGust * swayBend * swayBend * 1.8;
mvPosition = viewMatrix * swayWP;
gl_Position = projectionMatrix * mvPosition;
`;

// Makes a MeshStandardMaterial sway in the wind. leaf: true for the crowns (needs an aBase instance attribute).
export function swayMaterial(mat, { leaf = false } = {}) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = WIND.time;
    sh.uniforms.uWind = WIND.wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime;
uniform vec2 uWind;
${leaf ? 'attribute vec3 aBase;' : ''}`)
      .replace('#include <project_vertex>', leaf ? LEAF : WOOD);
  };
  mat.customProgramCacheKey = () => (leaf ? 'tree-leaf-sway-1' : 'tree-wood-sway-1');
  return mat;
}
