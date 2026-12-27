// Textures for the surfaces that were plain colour: clothes, car paint and glass, and the wheel rims.
// Each picture is drawn on a canvas here, so the game ships no image files. The pictures are light grey or white,
// so the material's own colour still sets the hue. The texture only adds weave, grain, shine and spokes.
import * as THREE from 'three';

const cache = {};
function canvasTexture(key, size, paint, rx, ry) {
  if (cache[key]) return cache[key];
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache[key] = t;
  return t;
}

// cloth: a fine plain weave, so shirts, trousers and jackets look woven
export function fabric() {
  return canvasTexture('fabric', 128, (g, S) => {
    g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, S, S);
    const step = S / 16;                                 // 16 threads each way
    for (let i = 0; i < 16; i++) {
      const dark = i % 2 === 0 ? 0.5 : 0.22;
      g.fillStyle = `rgba(190,190,190,${dark})`;
      g.fillRect(i * step, 0, step * 0.5, S);            // one set of threads
      g.fillStyle = `rgba(176,176,176,${dark * 0.5})`;
      g.fillRect(0, i * step + step * 0.5, S, step * 0.5); // the crossing set, a little softer
    }
  }, 6, 6);
}

// car paint: a faint orange-peel grain, so the paint is not flat. Light grey, so the body colour still shows.
export function paintGrain() {
  return canvasTexture('paint', 256, (g, S) => {
    g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, S, S);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 2600; i++) {
      const v = 226 + Math.floor(rnd() * 30);
      g.fillStyle = `rgba(${v},${v},${v},0.5)`;
      g.beginPath(); g.arc(rnd() * S, rnd() * S, 0.6 + rnd() * 1.6, 0, Math.PI * 2); g.fill();
    }
  }, 3, 3);
}

// car glass: a gradient from light at the top to darker at the bottom, with two bright streaks, like sky in a window
export function glassSheen() {
  return canvasTexture('glass', 256, (g, S) => {
    const grd = g.createLinearGradient(0, 0, 0, S);
    grd.addColorStop(0, '#ffffff'); grd.addColorStop(1, '#7d8e97');
    g.fillStyle = grd; g.fillRect(0, 0, S, S);
    g.fillStyle = 'rgba(255,255,255,0.6)';
    g.beginPath(); g.moveTo(S * 0.14, 0); g.lineTo(S * 0.3, 0); g.lineTo(S * 0.06, S); g.lineTo(-S * 0.1, S); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(S * 0.5, 0); g.lineTo(S * 0.56, 0); g.lineTo(S * 0.42, S); g.lineTo(S * 0.36, S); g.closePath(); g.fill();
  }, 1, 1);
}

// a wheel rim: five spokes from a hub. The rim's round faces map onto the picture as discs, so the spokes show there.
export function rimSpokes() {
  return canvasTexture('rim', 256, (g, S) => {
    g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, S, S);
    g.fillStyle = '#7f858c';
    for (let k = 0; k < 5; k++) {
      g.save();
      g.translate(S / 2, S / 2);
      g.rotate((k * Math.PI * 2) / 5);
      g.fillRect(-S * 0.04, 0, S * 0.08, S * 0.46);
      g.restore();
    }
    g.beginPath(); g.arc(S / 2, S / 2, S * 0.09, 0, Math.PI * 2); g.fill();   // the hub
  }, 1, 1);
}
