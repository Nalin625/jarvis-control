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

// ---- the PBR channels: bumps, roughness and metalness that go with the colour pictures ---------------
// A normal, roughness or metalness picture holds numbers, not colours, so it is not read as sRGB.
const data = {};
function dataTexture(key, rx, ry, makeCanvas) {
  if (data[key]) return data[key];
  const t = new THREE.CanvasTexture(makeCanvas());
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 4;
  data[key] = t;
  return t;
}
function picture(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  return c;
}
// the heights in a picture, read from its red channel (0 low, 1 high)
function heightsOf(canvas) {
  const S = canvas.width;
  const px = canvas.getContext('2d').getImageData(0, 0, S, S).data;
  const H = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) H[i] = px[i * 4] / 255;
  return H;
}
// a normal map from heights: the slope at each pixel becomes the direction the surface faces, so bumps catch the light
function normalPicture(S, H, strength) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const img = g.createImageData(S, S);
  const at = (x, y) => H[((y + S) % S) * S + ((x + S) % S)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const nx = -(at(x + 1, y) - at(x - 1, y)) * strength;
    const ny = (at(x, y + 1) - at(x, y - 1)) * strength;
    const l = Math.hypot(nx, ny, 1);
    const i = (y * S + x) * 4;
    img.data[i] = ((nx / l) * 0.5 + 0.5) * 255;
    img.data[i + 1] = ((ny / l) * 0.5 + 0.5) * 255;
    img.data[i + 2] = ((1 / l) * 0.5 + 0.5) * 255;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}
// a grey picture of random values between lo and hi (0 to 255), for roughness grain
function noisePicture(S, lo, hi, seed) {
  return picture(S, (g) => {
    const img = g.createImageData(S, S);
    let s = seed;
    for (let i = 0; i < S * S; i++) {
      s = (s * 16807) % 2147483647;
      const v = lo + (s / 2147483647) * (hi - lo);
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
}

// cloth: the weave in relief, so the light catches each thread (same repeat as the colour weave)
export function fabricNormal() {
  return dataTexture('fabricNormal', 6, 6, () => {
    const S = 128, H = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      H[y * S + x] = 0.5 + 0.25 * Math.sin((2 * Math.PI * 16 * x) / S) + 0.25 * Math.sin((2 * Math.PI * 16 * y) / S);
    }
    return normalPicture(S, H, 2.5);
  });
}

// car paint: a faint bumpy orange peel, which the clear coat picks up
export function paintNormal() {
  return dataTexture('paintNormal', 3, 3, () => {
    const dots = picture(256, (g, S) => {
      g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 1400; i++) {
        const x = rnd() * S, y = rnd() * S, r = 3 + rnd() * 5;
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, '#ffffff'); grd.addColorStop(1, 'rgba(128,128,128,0)');
        g.fillStyle = grd; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
    });
    return normalPicture(256, heightsOf(dots), 0.6);
  });
}

// car paint: the shine varies a little from place to place, so it is not one flat gloss
export function paintRough() {
  return dataTexture('paintRough', 3, 3, () => noisePicture(256, 215, 255, 23));
}

// a wheel rim's metal: bright where the metal is bare, dimmer on the painted spokes
export function rimMetal() {
  return dataTexture('rimMetal', 1, 1, () => picture(256, (g, S) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, S, S);
    g.fillStyle = '#8a8a8a';
    for (let k = 0; k < 5; k++) {
      g.save();
      g.translate(S / 2, S / 2);
      g.rotate((k * Math.PI * 2) / 5);
      g.fillRect(-S * 0.04, 0, S * 0.08, S * 0.46);
      g.restore();
    }
    g.beginPath(); g.arc(S / 2, S / 2, S * 0.09, 0, Math.PI * 2); g.fill();
  }));
}

// tyre tread: ridges that run around the tyre, so the rubber is not smooth
export function treadNormal() {
  return dataTexture('treadNormal', 1, 1, () => {
    const S = 128, H = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) H[y * S + x] = 0.5 + 0.5 * Math.sin((2 * Math.PI * 6 * y) / S);
    return normalPicture(S, H, 2.0);
  });
}

// ---- emissive maps: which parts of a light glow -----------------------------------------------------
// a car lamp's lens: the middle of the lamp glows, and the edges stay dark like the housing
export function lensGlow() {
  return canvasTexture('lens', 64, (g, S) => {
    const grd = g.createLinearGradient(0, 0, 0, S);
    grd.addColorStop(0, '#202020'); grd.addColorStop(0.5, '#ffffff'); grd.addColorStop(1, '#202020');
    g.fillStyle = grd; g.fillRect(0, 0, S, S);
  }, 1, 1);
}
