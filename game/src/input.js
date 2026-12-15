// input.js — mouse and keyboard. Clicks land on buttons, menu cards or
// either picture; the arrow keys steer the twin lens that mirrors across
// both panels, and Enter marks where it rests.

import { PANEL_H, PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_W, PANEL_Y } from './config.js';
import { menuCards, overlayButtons, playButtons } from './render.js';
import { isMuted, playClick, setMuted } from './audio.js';

function inside(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return null;
  if (x >= PANEL_LEFT_X && x <= PANEL_LEFT_X + PANEL_W) {
    return { panel: 0, x: x - PANEL_LEFT_X, y: y - PANEL_Y };
  }
  if (x >= PANEL_RIGHT_X && x <= PANEL_RIGHT_X + PANEL_W) {
    return { panel: 1, x: x - PANEL_RIGHT_X, y: y - PANEL_Y };
  }
  return null;
}

export function attachInput(canvas, game, toStage, announce) {
  const act = (id) => {
    playClick();
    if (id.startsWith('scene-')) game.startScene(Number(id.slice(6)));
    else if (id === 'hint') game.useHint();
    else if (id === 'pause') game.mode = game.mode === 'paused' ? 'playing' : 'paused';
    else if (id === 'resume') game.mode = 'playing';
    else if (id === 'menu') game.mode = 'menu';
    else if (id === 'replay') game.startScene(game.sceneIndex);
    else if (id === 'next') game.nextScene();
    announce(game);
  };

  canvas.addEventListener('pointermove', (event) => {
    const { x, y } = toStage(event);
    const hit = panelAt(x, y);
    game.hover = hit && game.mode === 'playing' ? { x: hit.x, y: hit.y } : null;
    if (hit) game.cursor = { x: hit.x, y: hit.y };
  });
  canvas.addEventListener('pointerleave', () => { game.hover = null; });

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = toStage(event);
    if (game.mode === 'menu') {
      const card = menuCards().find((r) => inside(x, y, r));
      if (card) act(card.id);
      return;
    }
    const overlay = overlayButtons(game).find((r) => inside(x, y, r));
    if (overlay) { act(overlay.id); return; }
    if (game.mode === 'playing' || game.mode === 'paused') {
      const button = playButtons().find((r) => inside(x, y, r));
      if (button) { act(button.id); return; }
    }
    const hit = panelAt(x, y);
    if (hit && game.mode === 'playing') {
      game.mark(hit.x, hit.y, hit.panel);
      announce(game);
    }
  });

  const held = new Set();
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    if (key === 'm') { setMuted(!isMuted()); game.say(isMuted() ? 'Sound off.' : 'Sound on.'); return; }
    if (game.mode === 'menu') {
      const n = Number(key);
      if (n >= 1 && n <= 5) act(`scene-${n - 1}`);
      return;
    }
    if (key === 'h') { act('hint'); return; }
    if (key === 'p' || key === 'escape') {
      if (game.mode === 'playing' || game.mode === 'paused') act('pause');
      else if (game.mode !== 'menu') act('menu');
      return;
    }
    if (game.mode === 'sceneDone' && (key === 'enter' || key === ' ')) { act('next'); return; }
    if (game.mode === 'timeUp' && (key === 'enter' || key === ' ')) { act('replay'); return; }
    if (game.mode !== 'playing') return;
    held.add(key);
    const step = event.shiftKey ? 42 : 18;
    if (key === 'arrowleft' || key === 'a') game.moveCursor(-step, 0);
    if (key === 'arrowright' || key === 'd') game.moveCursor(step, 0);
    if (key === 'arrowup' || key === 'w') game.moveCursor(0, -step);
    if (key === 'arrowdown' || key === 's') game.moveCursor(0, step);
    if (key === 'enter' || key === ' ') {
      game.mark(game.cursor.x, game.cursor.y, 0);
      announce(game);
    }
  });
  window.addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));

  // Smooth held-key lens movement, called once per frame by main.js.
  return function pollHeldKeys(dt) {
    if (game.mode !== 'playing') return;
    const speed = 340 * dt;
    if (held.has('arrowleft') || held.has('a')) game.moveCursor(-speed, 0);
    if (held.has('arrowright') || held.has('d')) game.moveCursor(speed, 0);
    if (held.has('arrowup') || held.has('w')) game.moveCursor(0, -speed);
    if (held.has('arrowdown') || held.has('s')) game.moveCursor(0, speed);
  };
}
