// audio.js — tiny WebAudio chimes, made on the spot. No files, no network.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.08);
}
export function playMiss() {
  tone(196, 0, 0.2, 'triangle', 0.1);
  tone(147, 0.08, 0.26, 'triangle', 0.09);
}
export function playHint() {
  tone(880, 0, 0.18, 'sine', 0.08);
  tone(1174, 0.1, 0.26, 'sine', 0.08);
}
export function playTick() { tone(1046, 0, 0.07, 'square', 0.035); }
export function playFanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.12));
  tone(1318, 0.55, 0.6, 'sine', 0.1);
}
export function playClick() { tone(740, 0, 0.08, 'triangle', 0.06); }
