// main.js — boot Twinlight Atelier: letterbox the 1280x720 stage into the
// window, run the frame loop, and honour ?shot=<name> for screenshots.

import { STAGE_H, STAGE_W } from './config.js';
import { TwinlightGame } from './game.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = new TwinlightGame();

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const staging = shotName ? applyShot(game, shotName) : false;

let scale = 1;
let offsetX = 0;
let offsetY = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  scale = Math.min(canvas.width / STAGE_W, canvas.height / STAGE_H);
  offsetX = (canvas.width - STAGE_W * scale) / 2;
  offsetY = (canvas.height - STAGE_H * scale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const dpr = canvas.width / rect.width;
  return {
    x: ((event.clientX - rect.left) * dpr - offsetX) / scale,
    y: ((event.clientY - rect.top) * dpr - offsetY) / scale,
  };
}

function announce(g) {
  if (g.mode === 'menu') status.textContent = 'Twinlight Atelier menu. Choose a scene.';
  else if (g.mode === 'sceneDone') status.textContent = `${g.scene.name} complete. Score ${g.sceneScore}.`;
  else if (g.mode === 'timeUp') status.textContent = `Time up. Found ${g.foundCount} of ${g.scene.diffs.length}.`;
  else status.textContent = `${g.scene.name}: ${g.foundCount} found, ${g.remaining} remaining. ${g.message}`;
}

const pollHeldKeys = attachInput(canvas, game, toStage, announce);
announce(game);

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!staging) {
    pollHeldKeys(dt);
    game.update(dt);
  } else {
    game.now += dt; // keep markers pulsing in staged shots, freeze the clock
    game.particles = game.particles.filter((p) => (p.age += dt) < p.life);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#120d28';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  render(ctx, game, nowMs / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
