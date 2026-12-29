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

// The normal of a leaf card. A card's own normal is its flat face, which can point away from the sun, so the leaf is lit as
// if it faced out from its clump's centre (aAxis), with a little lift so the tops of the crowns catch more light.
const LEAF_NORMAL = `
vec3 objectNormal = vec3( normal );
#ifdef USE_INSTANCING
  vec3 lfOut = normalize( normalize( instanceMatrix[3].xyz - aAxis ) + vec3( 0.0, 0.5, 0.0 ) );
  objectNormal = transpose( mat3( instanceMatrix ) ) * lfOut;
#endif
`;

// Makes a MeshStandardMaterial sway in the wind. leaf: true for the crowns (needs aBase and aAxis instance attributes).
export function swayMaterial(mat, { leaf = false } = {}) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = WIND.time;
    sh.uniforms.uWind = WIND.wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime;
uniform vec2 uWind;
${leaf ? 'attribute vec3 aBase;\nattribute vec3 aAxis;' : ''}`)
      .replace('#include <beginnormal_vertex>', leaf ? LEAF_NORMAL : '#include <beginnormal_vertex>')
      .replace('#include <project_vertex>', leaf ? LEAF : WOOD);
    if (leaf) {
      // a double-sided leaf normally flips its normal when seen from behind; keep the outward normal on both faces instead
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>',
        THREE.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;', ''));
    }
  };
  mat.customProgramCacheKey = () => (leaf ? 'tree-leaf-sway-2' : 'tree-wood-sway-1');
  return mat;
}

// The shadow of a leaf card swayed like the leaf itself, so the shadows of the crowns move with the crowns.
export function swayDepthMaterial(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = WIND.time;
    sh.uniforms.uWind = WIND.wind;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uTime;
uniform vec2 uWind;
attribute vec3 aBase;`)
      .replace('#include <project_vertex>', LEAF);
  };
  mat.customProgramCacheKey = () => 'tree-leaf-depth-sway-1';
  return mat;
}
