// render.js — everything the player sees: the twin panels, the found /
// remain counter, timer pressure, markers, hint ring, menus and endings.
// Layout helpers are exported so input.js hit-tests exactly what is drawn.

import { SCENES } from './scenes.js';
import {
  CORAL, GOLD, INK, MINT, PANEL_H, PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_W,
  PANEL_Y, PAPER, STAGE_H, STAGE_W, VIOLET, clamp, formatClock, seededRng,
} from './config.js';
import { disc, fillRR, ring, rr, star } from './art.js';
import { isMuted } from './audio.js';

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

function text(c, str, x, y, size, color, align = 'left', weight = 'bold', maxWidth = 0) {
  c.fillStyle = color;
  let fitted = size;
  c.font = `${weight} ${fitted}px ${FONT}`;
  while (maxWidth > 0 && c.measureText(str).width > maxWidth && fitted > 11) {
    fitted -= 1;
    c.font = `${weight} ${fitted}px ${FONT}`;
  }
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function playButtons() {
  return [
    { id: 'hint', x: 876, y: 88, w: 150, h: 42 },
    { id: 'pause', x: 1038, y: 88, w: 104, h: 42 },
    { id: 'menu', x: 1154, y: 88, w: 92, h: 42 },
  ];
}
export function menuCards() {
  return SCENES.map((scene, i) => ({ id: `scene-${i}`, index: i, x: 44 + i * 244, y: 252, w: 228, h: 318 }));
}
export function overlayButtons(game) {
  const y = 492;
  if (game.mode === 'sceneDone') {
    return [
      { id: 'next', x: 420, y, w: 200, h: 54, label: game.sceneIndex >= SCENES.length - 1 ? 'FINISH ★' : 'NEXT SCENE →' },
      { id: 'replay', x: 636, y, w: 150, h: 54, label: 'REPLAY' },
      { id: 'menu', x: 802, y, w: 110, h: 54, label: 'MENU' },
    ];
  }
  if (game.mode === 'timeUp') {
    return [
      { id: 'replay', x: 470, y, w: 190, h: 54, label: 'TRY AGAIN' },
      { id: 'menu', x: 676, y, w: 130, h: 54, label: 'MENU' },
    ];
  }
  if (game.mode === 'paused') {
    return [
      { id: 'resume', x: 470, y: 430, w: 190, h: 54, label: 'RESUME' },
      { id: 'menu', x: 676, y: 430, w: 130, h: 54, label: 'MENU' },
    ];
  }
  if (game.mode === 'campaignDone') {
    return [{ id: 'menu', x: 540, y, w: 200, h: 54, label: 'PLAY AGAIN' }];
  }
  return [];
}

function drawButton(c, b, label, accent = VIOLET, enabled = true) {
  c.save();
  c.globalAlpha = enabled ? 1 : 0.42;
  fillRR(c, b.x, b.y + 4, b.w, b.h, 14, 'rgba(0,0,0,0.35)');
  fillRR(c, b.x, b.y, b.w, b.h, 14, accent);
  c.strokeStyle = 'rgba(255,246,227,0.65)'; c.lineWidth = 2;
  rr(c, b.x + 1.5, b.y + 1.5, b.w - 3, b.h - 3, 13); c.stroke();
  text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 20, '#ffffff', 'center');
  c.restore();
}

function drawBackdrop(c, t) {
  const g = c.createLinearGradient(0, 0, 0, STAGE_H);
  g.addColorStop(0, '#241a4d'); g.addColorStop(0.6, '#1b1438'); g.addColorStop(1, '#120d28');
  c.fillStyle = g; c.fillRect(0, 0, STAGE_W, STAGE_H);
  const rng = seededRng(7);
  for (let i = 0; i < 70; i++) {
    const x = rng() * STAGE_W, y = rng() * STAGE_H;
    const tw = 0.35 + 0.3 * Math.sin(t * 1.6 + i * 1.7);
    disc(c, x, y, 1.7, `rgba(255,233,168,${tw.toFixed(3)})`);
  }
}

function drawPanel(c, game, variant, px, t) {
  const shake = game.shakeUntil > game.now ? Math.sin(t * 70) * 4 : 0;
  c.save();
  c.translate(shake, 0);
  fillRR(c, px - 6, PANEL_Y - 6, PANEL_W + 12, PANEL_H + 12, 20, 'rgba(0,0,0,0.45)');
  fillRR(c, px - 6, PANEL_Y - 6, PANEL_W + 12, PANEL_H + 12, 20, '#3a2b63');
  c.save();
  rr(c, px, PANEL_Y, PANEL_W, PANEL_H, 14); c.clip();
  c.translate(px, PANEL_Y);
  game.scene.paint(c, variant);
  c.restore();
  // picture label chip
  const label = variant === 0 ? '① ORIGINAL' : '② ALTERED — spot what changed';
  c.font = `bold 17px ${FONT}`;
  const w = c.measureText(label).width + 28;
  fillRR(c, px + 12, PANEL_Y + 12, w, 32, 16, 'rgba(24,16,48,0.82)');
  text(c, label, px + 12 + w / 2, PANEL_Y + 29, 17, PAPER, 'center');
  c.restore();
}

function drawMarker(c, x, y, t, color = MINT, check = true) {
  const pulse = 1 + Math.sin(t * 4) * 0.06;
  ring(c, x, y, 30 * pulse, 'rgba(255,255,255,0.95)', 7);
  ring(c, x, y, 30 * pulse, color, 4.5);
  if (check) {
    disc(c, x + 24, y - 24, 13, color);
    ring(c, x + 24, y - 24, 13, '#ffffff', 2.5);
    c.strokeStyle = '#123524'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + 18, y - 24); c.lineTo(x + 22.5, y - 19.5); c.lineTo(x + 30, y - 29);
    c.stroke();
  }
}

function drawOverlaysOnPanels(c, game, t) {
  for (const px of [PANEL_LEFT_X, PANEL_RIGHT_X]) {
    c.save();
    rr(c, px, PANEL_Y, PANEL_W, PANEL_H, 14); c.clip();
    c.translate(px, PANEL_Y);
    // found markers on BOTH pictures
    for (const i of game.found) {
      const d = game.scene.diffs[i];
      drawMarker(c, d.x, d.y, t + i * 0.4);
    }
    // time-up reveal of what was missed
    if (game.mode === 'timeUp') {
      game.scene.diffs.forEach((d, i) => {
        if (!game.found.has(i)) drawMarker(c, d.x, d.y, t, GOLD, false);
      });
    }
    // hint ring: a generous neighbourhood, never the exact spot
    if (game.hint && game.mode === 'playing') {
      const d = game.scene.diffs[game.hint.index];
      const r = 74 + Math.sin(t * 6) * 8;
      c.save();
      c.setLineDash([12, 9]);
      ring(c, d.x, d.y, r, 'rgba(255,255,255,0.9)', 7);
      ring(c, d.x, d.y, r, GOLD, 4.5);
      c.restore();
      fillRR(c, d.x - 34, d.y - r - 34, 68, 28, 14, GOLD);
      text(c, 'HINT', d.x, d.y - r - 19, 17, INK, 'center');
    }
    // twin lens: the same ring on both pictures at once
    const lens = game.hover || (game.mode === 'playing' ? game.cursor : null);
    if (lens && (game.mode === 'playing')) {
      ring(c, lens.x, lens.y, 26, 'rgba(255,201,77,0.95)', 3.5);
      ring(c, lens.x, lens.y, 26, 'rgba(36,26,61,0.55)', 1.4);
      disc(c, lens.x, lens.y, 3, GOLD);
      for (const [dx, dy] of [[0, -34], [0, 34], [-34, 0], [34, 0]]) {
        disc(c, lens.x + dx * 0.82, lens.y + dy * 0.82, 2.6, GOLD);
      }
    }
    // particles (panel-local; burst spawns them in scene units)
    for (const p of game.particles) {
      const a = clamp(1 - p.age / p.life, 0, 1);
      c.globalAlpha = a;
      disc(c, p.x, p.y, p.r, p.color);
    }
    c.globalAlpha = 1;
    c.restore();
  }
  // miss X flashes only on the panel that was clicked
  for (const f of game.flashes) {
    const px = f.panel === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X;
    const x = px + f.x, y = PANEL_Y + f.y;
    const a = clamp((f.until - game.now) / 0.9, 0, 1);
    c.save(); c.globalAlpha = a;
    ring(c, x, y, 24, '#ffffff', 7); ring(c, x, y, 24, CORAL, 4.5);
    c.strokeStyle = CORAL; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 11, y - 11); c.lineTo(x + 11, y + 11);
    c.moveTo(x + 11, y - 11); c.lineTo(x - 11, y + 11);
    c.stroke();
    fillRR(c, x - 44, y - 58, 88, 30, 15, CORAL);
    text(c, '−5 SEC', x, y - 42, 18, '#ffffff', 'center');
    c.restore();
  }
}

function drawHud(c, game, t) {
  const scene = game.scene;
  text(c, '✦ TWINLIGHT ATELIER', 38, 34, 19, GOLD);
  text(c, `${game.sceneIndex + 1}. ${scene.name}`, 38, 72, 36, PAPER, 'left', 'bold', 372);
  text(c, scene.tagline, 38, 108, 19, '#cbbcf5', 'left', 'normal');
  // campaign dots
  SCENES.forEach((s, i) => {
    const x = 44 + i * 34, y = 134;
    const done = game.progress[i].done;
    disc(c, x, y, i === game.sceneIndex ? 11 : 8,
      done ? MINT : i === game.sceneIndex ? GOLD : '#4a3a75');
    if (done) star(c, x, y, 6, '#123524');
  });
  // the counter the whole game turns on
  const cx = STAGE_W / 2;
  fillRR(c, cx - 232, 16, 464, 76, 22, 'rgba(255,246,227,0.1)');
  c.strokeStyle = 'rgba(255,201,77,0.55)'; c.lineWidth = 2;
  rr(c, cx - 232, 16, 464, 76, 22); c.stroke();
  text(c, `FOUND ${game.foundCount} / ${scene.diffs.length}`, cx - 112, 54, 35, MINT, 'center', 'bold', 218);
  text(c, '·', cx + 6, 54, 35, PAPER, 'center');
  const remainColor = game.remaining <= 2 && game.mode === 'playing' ? CORAL : GOLD;
  text(c, `${game.remaining} TO GO`, cx + 122, 54, 35, remainColor, 'center', 'bold', 190);
  // found pips
  const total = scene.diffs.length;
  const pipW = Math.min(30, 380 / total);
  const startX = cx - ((total - 1) * pipW) / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * pipW;
    disc(c, x, 112, 10, i < game.foundCount ? MINT : '#4a3a75');
    if (i < game.foundCount) {
      c.strokeStyle = '#123524'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 4.5, 112); c.lineTo(x - 1, 115.5); c.lineTo(x + 5, 108); c.stroke();
    } else {
      text(c, '?', x, 113, 14, '#cbbcf5', 'center');
    }
  }
  // timer + score
  const urgent = game.timeLeft <= 15 && game.mode === 'playing';
  const timerColor = urgent ? (Math.sin(t * 8) > 0 ? CORAL : '#ffb3b3') : PAPER;
  text(c, `⏱ ${formatClock(game.timeLeft)}`, 1242, 44, 42, timerColor, 'right');
  text(c, `SCORE ${game.sceneScore}`, 1242, 80, 21, GOLD, 'right');
  const [hintB, pauseB, menuB] = playButtons();
  drawButton(c, hintB, `💡 HINT × ${game.hintsLeft}`, '#b8860b', game.hintsLeft > 0 && game.mode === 'playing');
  drawButton(c, pauseB, game.mode === 'paused' ? '▶ RESUME' : '⏸ PAUSE', VIOLET);
  drawButton(c, menuB, 'MENU', '#4a3a75');
  // timer bar: pressure you can feel
  const frac = clamp(game.timeLeft / scene.seconds, 0, 1);
  fillRR(c, 36, 140, STAGE_W - 72, 7, 3.5, 'rgba(255,255,255,0.14)');
  const barColor = frac > 0.45 ? MINT : frac > 0.2 ? GOLD : CORAL;
  if (frac > 0) fillRR(c, 36, 140, (STAGE_W - 72) * frac, 7, 3.5, barColor);
}

function drawFooter(c, game) {
  const y = 622;
  fillRR(c, 36, y, STAGE_W - 72, 76, 18, 'rgba(255,246,227,0.08)');
  // streak meter
  text(c, game.streak >= 2 ? `🔥 STREAK ×${game.streak}` : 'STREAK', 62, y + 26, 21,
    game.streak >= 2 ? GOLD : '#cbbcf5');
  for (let i = 0; i < 8; i++) {
    fillRR(c, 62 + i * 26, y + 44, 20, 12, 6, i < game.streak ? GOLD : '#4a3a75');
  }
  text(c, `misses ${game.misses}`, 62, y + 68, 15, '#9d8fd0', 'left', 'normal');
  // message / instructions
  const msg = game.messageUntil > game.now ? game.message
    : 'Click a difference in EITHER picture — or steer the twin lens with ←↑↓→ and press Enter.';
  text(c, msg, STAGE_W / 2, y + 28, 23, PAPER, 'center', 'bold', 660);
  const last = game.foundLabels[game.foundLabels.length - 1];
  text(c, last ? `last find: ${last}` : 'H = hint · P = pause · M = sound on/off',
    STAGE_W / 2, y + 58, 17, '#cbbcf5', 'center', 'normal');
  // right: difficulty ladder
  text(c, `SCENE ${game.sceneIndex + 1} OF ${SCENES.length}`, 1218, y + 26, 19, GOLD, 'right');
  text(c, `${game.scene.diffs.length} differences · ${formatClock(game.scene.seconds)}`,
    1218, y + 54, 17, '#cbbcf5', 'right', 'normal');
}

function drawMenu(c, game, t) {
  text(c, '✦ TWINLIGHT ATELIER ✦', STAGE_W / 2, 74, 58, PAPER, 'center');
  text(c, 'SPOT THE DIFFERENCE', STAGE_W / 2, 126, 34, GOLD, 'center');
  text(c, 'Five hand-painted picture pairs. Every pair hides a few quiet changes — find them all before the light runs out.',
    STAGE_W / 2, 168, 21, '#e6dcff', 'center', 'normal');
  const doneCount = game.progress.filter((p) => p.done).length;
  text(c, doneCount
    ? `Progress: ${doneCount} of ${SCENES.length} scenes complete · total score ${game.totalScore}`
    : 'Click a scene to begin — Harbor Dawn is the gentle one.',
  STAGE_W / 2, 206, 20, MINT, 'center');
  for (const card of menuCards()) {
    const scene = SCENES[card.index];
    const record = game.progress[card.index];
    const hoverLift = Math.sin(t * 2 + card.index) * 2;
    c.save();
    c.translate(0, hoverLift);
    fillRR(c, card.x, card.y + 6, card.w, card.h, 20, 'rgba(0,0,0,0.4)');
    fillRR(c, card.x, card.y, card.w, card.h, 20, '#2e2160');
    c.strokeStyle = record.done ? MINT : 'rgba(255,201,77,0.6)'; c.lineWidth = 2.5;
    rr(c, card.x + 1, card.y + 1, card.w - 2, card.h - 2, 19); c.stroke();
    // live miniature of the scene itself
    c.save();
    rr(c, card.x + 10, card.y + 10, card.w - 20, 162, 12); c.clip();
    c.translate(card.x + 10, card.y + 10);
    c.scale((card.w - 20) / PANEL_W, 162 / PANEL_H);
    scene.paint(c, 0);
    c.restore();
    text(c, `${card.index + 1}. ${scene.name}`, card.x + card.w / 2, card.y + 196, 21, PAPER, 'center', 'bold', card.w - 18);
    text(c, scene.tagline, card.x + card.w / 2, card.y + 224, 15, '#cbbcf5', 'center', 'normal', card.w - 18);
    text(c, `${scene.diffs.length} differences · ⏱ ${formatClock(scene.seconds)}`,
      card.x + card.w / 2, card.y + 252, 18, GOLD, 'center');
    for (let s = 0; s < 3; s++) {
      star(c, card.x + card.w / 2 - 30 + s * 30, card.y + 284, 13,
        s < record.stars ? GOLD : '#4a3a75');
    }
    if (record.done) text(c, `best ${record.best}`, card.x + card.w / 2, card.y + 306, 15, MINT, 'center');
    c.restore();
  }
  text(c, 'How to play: click a changed detail in either picture. A miss costs 5 seconds. Hints ring the neighbourhood, never the spot.',
    STAGE_W / 2, 612, 20, PAPER, 'center', 'normal');
  text(c, 'Keyboard: ←↑↓→ move the twin lens (it shows on both pictures) · Enter marks · H hint · P pause · M sound',
    STAGE_W / 2, 646, 19, '#cbbcf5', 'center', 'normal');
  text(c, isMuted() ? 'sound off (M)' : 'sound on (M)', STAGE_W / 2, 682, 16, '#9d8fd0', 'center', 'normal');
}

function drawOverlay(c, game, t) {
  if (!['sceneDone', 'timeUp', 'paused', 'campaignDone'].includes(game.mode)) return;
  c.fillStyle = game.mode === 'timeUp' ? 'rgba(18,13,40,0.45)' : 'rgba(18,13,40,0.72)';
  c.fillRect(0, 0, STAGE_W, STAGE_H);
  const w = 640, h = game.mode === 'paused' ? 300 : 400;
  const x = (STAGE_W - w) / 2, y = game.mode === 'paused' ? 190 : 150;
  fillRR(c, x, y + 8, w, h, 28, 'rgba(0,0,0,0.45)');
  fillRR(c, x, y, w, h, 28, '#2e2160');
  c.strokeStyle = GOLD; c.lineWidth = 3; rr(c, x + 2, y + 2, w - 4, h - 4, 26); c.stroke();
  const cx = STAGE_W / 2;
  if (game.mode === 'sceneDone') {
    text(c, '🎉 SCENE COMPLETE!', cx, y + 56, 42, PAPER, 'center');
    text(c, game.scene.name, cx, y + 100, 24, GOLD, 'center');
    for (let s = 0; s < 3; s++) {
      const pop = 1 + Math.max(0, Math.sin(t * 5 - s * 0.7)) * 0.12;
      star(c, cx - 64 + s * 64, y + 152, 30 * pop, s < game.stars ? GOLD : '#4a3a75');
    }
    text(c, `All ${game.scene.diffs.length} differences found with ${formatClock(game.timeLeft)} to spare`,
      cx, y + 206, 22, PAPER, 'center', 'normal');
    text(c, `time bonus +${game.timeBonus} · misses ${game.misses} · hints used ${game.hintsUsed} · best streak ×${game.bestStreak}`,
      cx, y + 240, 19, '#cbbcf5', 'center', 'normal');
    text(c, `SCENE SCORE ${game.sceneScore}`, cx, y + 282, 34, MINT, 'center');
    text(c, `campaign total ${game.totalScore}`, cx, y + 316, 19, GOLD, 'center', 'normal');
  } else if (game.mode === 'timeUp') {
    text(c, '⏱ TIME UP!', cx, y + 56, 44, CORAL, 'center');
    text(c, `You found ${game.foundCount} of ${game.scene.diffs.length} — ${game.remaining} stayed hidden.`,
      cx, y + 108, 24, PAPER, 'center', 'normal');
    text(c, 'The amber rings on both pictures show where they were.', cx, y + 146, 20, '#cbbcf5', 'center', 'normal');
    const missed = game.scene.diffs.filter((d, i) => !game.found.has(i)).slice(0, 4);
    missed.forEach((d, i) => {
      text(c, `• ${d.label}`, cx, y + 192 + i * 32, 20, GOLD, 'center', 'normal');
    });
    text(c, `score ${game.sceneScore}`, cx, y + 192 + missed.length * 32 + 6, 22, MINT, 'center');
  } else if (game.mode === 'paused') {
    text(c, '⏸ PAUSED', cx, y + 70, 44, PAPER, 'center');
    text(c, `${game.scene.name} · ${game.remaining} differences still hiding · ${formatClock(game.timeLeft)} left`,
      cx, y + 126, 21, '#cbbcf5', 'center', 'normal');
    text(c, 'The pictures are covered while you rest your eyes.', cx, y + 162, 19, '#9d8fd0', 'center', 'normal');
  } else if (game.mode === 'campaignDone') {
    const stars = game.progress.reduce((s, p) => s + p.stars, 0);
    text(c, '🏆 ATELIER MASTER!', cx, y + 60, 44, GOLD, 'center');
    text(c, 'Every picture pair in the atelier has given up its secrets.', cx, y + 112, 22, PAPER, 'center', 'normal');
    text(c, `★ ${stars} of ${SCENES.length * 3} stars`, cx, y + 168, 34, GOLD, 'center');
    text(c, `TOTAL SCORE ${game.totalScore}`, cx, y + 226, 40, MINT, 'center');
    text(c, SCENES.map((s, i) => `${i + 1}:${game.progress[i].stars}★`).join('   '),
      cx, y + 282, 22, '#cbbcf5', 'center');
  }
  for (const b of overlayButtons(game)) {
    drawButton(c, b, b.label, b.id === 'next' || b.id === 'replay' || b.id === 'resume' ? '#2a9d8f' : VIOLET);
  }
}

export function render(c, game, t) {
  drawBackdrop(c, t);
  if (game.mode === 'menu') {
    drawMenu(c, game, t);
    return;
  }
  drawHud(c, game, t);
  drawPanel(c, game, 0, PANEL_LEFT_X, t);
  drawPanel(c, game, 1, PANEL_RIGHT_X, t);
  drawOverlaysOnPanels(c, game, t);
  drawFooter(c, game);
  drawOverlay(c, game, t);
}
