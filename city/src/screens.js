// The game's own screens around play: the logo while the city loads, the title over a slow turn of the city,
// the how-to card, and the pause menu. The HUD and the play itself stay in main.js, which passes in what to do.
import * as sfx from './sound.js';

const $ = (id) => document.getElementById(id);
const BOOT_MIN_MS = 2600;   // the logo stays up at least this long, however quickly the city loads
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

let state = 'boot';         // boot -> title -> play <-> pause
let starting = false;       // PLAY has been pressed and the fade is running
let hooks = { play() {}, pause() {}, resume() {} };

// the camera turns high over the city on the boot logo and the title; in play it follows the player
export const onTitle = () => state === 'boot' || state === 'title';

function soundLabels() {
  const t = sfx.isMuted() ? 'SOUND OFF' : 'SOUND ON';
  for (const id of ['title-sound', 'pause-sound']) $(id).textContent = t;
  $('btn-mute-label').textContent = t;   // the HUD button keeps its icon; only its label span changes
}
function toggleSound() { sfx.toggleMute(); soundLabels(); }

// main.js calls this once the city is built: the logo fades out and the title fades in
export function bootDone() {
  const left = Math.max(0, BOOT_MIN_MS - performance.now());
  setTimeout(() => {
    if (state !== 'boot') return;
    state = 'title';
    $('boot').classList.add('off');
    $('title').classList.remove('off');
  }, left);
}

// main.js calls this when the game really starts, however it was started
export function enterPlay() {
  state = 'play';
  starting = false;
  for (const id of ['title', 'pause', 'howto']) $(id).classList.add('off');
}

// PLAY on the title: fade to black, start the game under the black, then fade back in
async function playPressed() {
  if (state !== 'title' || starting) return;
  starting = true;
  sfx.unlock();                  // the browser lets sound start only from a tap, so unlock it here
  $('fade').classList.add('on');
  await wait(450);
  hooks.play();                  // main.js start(): running, the HUD, and enterPlay()
  $('fade').classList.remove('on');
}

function pause() {
  if (state !== 'play') return;
  state = 'pause';
  sfx.engine(0, false);
  sfx.siren(false);
  hooks.pause();
  $('pause').classList.remove('off');
}

function resume() {
  if (state !== 'pause') return;
  state = 'play';
  for (const id of ['pause', 'howto']) $(id).classList.add('off');
  hooks.resume();
}

function togglePause() {
  if (state === 'play') pause();
  else if (state === 'pause') resume();
}

// main.js passes in what starting, pausing and resuming do to the world
export function initScreens(h) {
  hooks = h;
  soundLabels();
  $('btn-play').addEventListener('click', playPressed);
  $('title-howto').addEventListener('click', () => $('howto').classList.remove('off'));
  $('pause-howto').addEventListener('click', () => $('howto').classList.remove('off'));
  $('howto-back').addEventListener('click', () => $('howto').classList.add('off'));
  $('title-sound').addEventListener('click', toggleSound);
  $('pause-sound').addEventListener('click', toggleSound);
  $('btn-resume').addEventListener('click', resume);
  $('btn-mute').addEventListener('pointerdown', (e) => { e.preventDefault(); toggleSound(); });
  $('btn-pause').addEventListener('pointerdown', (e) => { e.preventDefault(); togglePause(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
  });
  // leaving the app (a call, the home screen) pauses the game
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
}
