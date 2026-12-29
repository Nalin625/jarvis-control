// Motion blur: while the car is fast, the picture keeps a little of the frames before it, so the scene smears along
// the way it moves. This is a ghosting blur (the frames just before fade out behind the picture), not a per-pixel one,
// so it is cheap to make. It costs two extra full-screen passes, so it is used only when the amount is above zero:
// at rest the frame goes straight to the screen, as before.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { AfterimagePass } from 'three/examples/jsm/postprocessing/AfterimagePass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

// renderer, scene and camera are the same ones main.js draws with
export function createMotionBlur(renderer, scene, camera) {
  // a multisampled target, so the edges stay smooth through the extra passes
  const target = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, target);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.addPass(new RenderPass(scene, camera));
  const after = new AfterimagePass(0);            // the ghosting pass: 0 is no trail, close to 1 is a long one
  composer.addPass(after);
  composer.addPass(new OutputPass());              // tone mapping and colour space, as the renderer does on screen
  let amount = 0;
  return {
    // the composer follows the renderer's resolution, which main.js may change as the frame rate moves
    setSize(w, h) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); },
    // a: 0 for no blur, up to about 0.8 for a long trail
    setAmount(a) { amount = a; after.uniforms['damp'].value = a; },
    render() {
      if (amount > 0) composer.render();
      else renderer.render(scene, camera);
    },
  };
}
