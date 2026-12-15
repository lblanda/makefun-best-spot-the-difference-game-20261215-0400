// game.js — the rules of Twinlight Atelier: marking differences, streaks,
// misclick penalties, limited hints, the countdown, stars and progress.
// Rendering and input live elsewhere; this file only owns state.

import { SCENES } from './scenes.js';
import {
  HINTS_PER_SCENE, HINT_SECONDS, MISS_TIME_PENALTY, SCORE_FIND, SCORE_HINT,
  SCORE_MISS, SCORE_STREAK_BONUS, clamp,
} from './config.js';
import { playFanfare, playFind, playHint, playMiss, playTick } from './audio.js';

export class TwinlightGame {
  constructor() {
    this.mode = 'menu'; // menu | playing | paused | sceneDone | timeUp | campaignDone
    this.sceneIndex = 0;
    this.progress = SCENES.map(() => ({ done: false, stars: 0, best: 0 }));
    this.totalScore = 0;
    this.cursor = { x: 290, y: 226 }; // twin-lens position, panel units
    this.hover = null;                // {x, y} while the mouse is over a panel
    this.particles = [];
    this.flashes = [];                // miss X marks {x, y, panel, until}
    this.now = 0;
    this.resetSceneState();
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get foundCount() { return this.found.size; }
  get remaining() { return this.scene.diffs.length - this.found.size; }

  resetSceneState() {
    this.found = new Set();
    this.foundLabels = [];
    this.timeLeft = this.scene.seconds;
    this.sceneScore = 0;
    this.hintsLeft = HINTS_PER_SCENE;
    this.hint = null;        // {index, until}
    this.streak = 0;
    this.bestStreak = 0;
    this.misses = 0;
    this.hintsUsed = 0;
    this.lastTickSecond = -1;
    this.message = '';
    this.messageUntil = 0;
    this.shakeUntil = 0;
    this.finishedAt = 0;
  }

  startScene(index) {
    this.sceneIndex = clamp(index, 0, SCENES.length - 1);
    this.resetSceneState();
    this.mode = 'playing';
    this.say(`${this.scene.name}: find ${this.scene.diffs.length} differences!`);
  }

  say(text, seconds = 2.6) {
    this.message = text;
    this.messageUntil = this.now + seconds;
  }

  // Mark a point (panel units) in either picture. Returns what happened.
  mark(x, y, panel) {
    if (this.mode !== 'playing') return 'ignored';
    const diffs = this.scene.diffs;
    let best = -1, bestDist = Infinity;
    diffs.forEach((d, i) => {
      if (this.found.has(i)) return;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best >= 0) {
      this.found.add(best);
      this.foundLabels.push(diffs[best].label);
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const gained = SCORE_FIND + (this.streak - 1) * SCORE_STREAK_BONUS;
      this.sceneScore += gained;
      if (this.hint && this.hint.index === best) this.hint = null;
      this.burst(diffs[best].x, diffs[best].y);
      playFind(this.streak);
      this.say(this.remaining === 0
        ? 'Every difference found!'
        : `Found it — ${diffs[best].label}. ${this.remaining} to go!`);
      if (this.remaining === 0) this.completeScene();
      return 'found';
    }
    // A miss: time and points sting, the streak breaks.
    this.misses += 1;
    this.streak = 0;
    this.sceneScore = Math.max(0, this.sceneScore + SCORE_MISS);
    this.timeLeft = Math.max(0, this.timeLeft - MISS_TIME_PENALTY);
    this.flashes.push({ x, y, panel, until: this.now + 0.9 });
    this.shakeUntil = this.now + 0.28;
    playMiss();
    this.say(`Not a difference — minus ${MISS_TIME_PENALTY} seconds!`);
    if (this.timeLeft <= 0) this.timeUp();
    return 'miss';
  }

  useHint() {
    if (this.mode !== 'playing' || this.hintsLeft <= 0 || this.remaining === 0) return false;
    const open = this.scene.diffs.map((d, i) => i).filter((i) => !this.found.has(i));
    const index = open[Math.floor(Math.random() * open.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.sceneScore = Math.max(0, this.sceneScore + SCORE_HINT);
    this.hint = { index, until: this.now + HINT_SECONDS };
    playHint();
    this.say('The gold ring marks the neighbourhood — the exact spot is yours to find.');
    return true;
  }

  completeScene() {
    const timeBonus = Math.round(this.timeLeft) * 5;
    this.sceneScore += timeBonus;
    this.timeBonus = timeBonus;
    this.stars = this.misses === 0 && this.hintsUsed === 0 ? 3
      : this.misses <= 3 && this.hintsUsed <= 1 ? 2 : 1;
    const record = this.progress[this.sceneIndex];
    record.done = true;
    record.stars = Math.max(record.stars, this.stars);
    record.best = Math.max(record.best, this.sceneScore);
    this.totalScore = this.progress.reduce((sum, p) => sum + p.best, 0);
    this.mode = 'sceneDone';
    this.finishedAt = this.now;
    playFanfare();
    for (let i = 0; i < 5; i++) {
      this.burst(80 + Math.random() * 420, 70 + Math.random() * 200, true);
    }
  }

  timeUp() {
    this.mode = 'timeUp';
    this.finishedAt = this.now;
    this.say('Time! The amber rings show what was still hiding.');
  }

  nextScene() {
    if (this.sceneIndex >= SCENES.length - 1) {
      this.mode = 'campaignDone';
      playFanfare();
    } else {
      this.startScene(this.sceneIndex + 1);
    }
  }

  burst(x, y, big = false) {
    const colors = ['#3ee6a8', '#ffc94d', '#ff8fab', '#4cc9f0', '#fff6e3'];
    const n = big ? 42 : 26;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * (big ? 190 : 130);
      this.particles.push({
        x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
        life: 0.9 + Math.random() * 0.5, age: 0,
        r: 2.5 + Math.random() * 3.5, color: colors[i % colors.length],
      });
    }
  }

  update(dt) {
    this.now += dt;
    for (const p of this.particles) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
    }
    this.particles = this.particles.filter((p) => p.age < p.life);
    this.flashes = this.flashes.filter((f) => f.until > this.now);
    if (this.hint && this.hint.until <= this.now) this.hint = null;
    if (this.mode !== 'playing') return;
    this.timeLeft -= dt;
    const whole = Math.ceil(this.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== this.lastTickSecond) {
      this.lastTickSecond = whole;
      playTick();
    }
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.timeUp();
    }
  }

  moveCursor(dx, dy) {
    this.cursor.x = clamp(this.cursor.x + dx, 8, 572);
    this.cursor.y = clamp(this.cursor.y + dy, 8, 444);
    this.hover = null;
  }
}
