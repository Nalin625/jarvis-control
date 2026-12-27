// The night sky as an environment map. An HDRI is a panorama of the light around a scene, stored as a picture that wraps
// all the way round. This one is drawn in code, as an equirectangular picture (the top row is straight up, the middle
// row is the horizon), and then turned into the reflection and fill map the materials use. After dark the city swaps to
// it: the cars, the people and the streets reflect a dark sky with stars, a moon and the glow of the city, not the bright
// studio room used by day. No image file is needed.
import * as THREE from 'three';

const W = 1024, H = 512;

// a small seeded random number generator, so the stars and lights are the same every time the game starts
function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function makeNightHdri(renderer) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const rnd = seeded(2026);
  const hz = H / 2;                                   // the horizon, in the middle of the picture

  // the sky: deep blue at the top, a warm haze at the horizon
  const sky = g.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, '#04070e');
  sky.addColorStop(0.5, '#0d1830');
  sky.addColorStop(1, '#4a3a30');
  g.fillStyle = sky;
  g.fillRect(0, 0, W, hz);

  // the ground: dark road and pavement, a little lit by the city
  const ground = g.createLinearGradient(0, hz, 0, H);
  ground.addColorStop(0, '#2c2824');
  ground.addColorStop(1, '#080808');
  g.fillStyle = ground;
  g.fillRect(0, hz, W, H - hz);

  // stars, in the upper part of the sky
  for (let i = 0; i < 520; i++) {
    const big = rnd() < 0.12;
    g.fillStyle = `rgba(255,255,255,${0.35 + rnd() * 0.65})`;
    g.fillRect(rnd() * W, rnd() * hz * 0.7, big ? 2 : 1, big ? 2 : 1);
  }

  // the city glow: warm windows and street lamps in a band along the horizon, a few cool white ones among them
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 460; i++) {
    const x = rnd() * W, y = hz - 4 - rnd() * 70;
    const rad = 3 + rnd() * 20;
    const warm = rnd() < 0.8;
    const col = warm ? '255,190,110' : '190,215,255';
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, `rgba(${col},${0.45 + rnd() * 0.55})`);
    grd.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // the moon: a soft, bright disc high in the sky
  const mx = W * 0.3, my = H * 0.16, mr = 34;
  const moon = g.createRadialGradient(mx, my, 0, mx, my, mr);
  moon.addColorStop(0, 'rgba(255,250,235,1)');
  moon.addColorStop(0.45, 'rgba(230,236,255,0.9)');
  moon.addColorStop(1, 'rgba(200,215,255,0)');
  g.fillStyle = moon;
  g.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
  g.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.PMREMGenerator(renderer).fromEquirectangular(tex).texture;
}
