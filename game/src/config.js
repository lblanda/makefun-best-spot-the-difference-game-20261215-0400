// Twinlight Atelier — shared layout, palette and tuning constants.
// The stage is a fixed 1280x720 canvas, letterboxed to fit any window.
// Each picture panel is PANEL_W x PANEL_H scene units; scene painters draw
// in those units and difference hotspots are listed in the same space.

export const STAGE_W = 1280;
export const STAGE_H = 720;
export const PANEL_W = 580;
export const PANEL_H = 452;
export const PANEL_Y = 150;
export const PANEL_LEFT_X = 36;
export const PANEL_RIGHT_X = STAGE_W - 36 - PANEL_W;

export const INK = '#241a3d';
export const PAPER = '#fff6e3';
export const GOLD = '#ffc94d';
export const MINT = '#3ee6a8';
export const CORAL = '#ff6b6b';
export const VIOLET = '#7c5cff';

export const SCORE_FIND = 100;
export const SCORE_STREAK_BONUS = 15;
export const SCORE_MISS = -25;
export const SCORE_HINT = -50;
export const MISS_TIME_PENALTY = 5;
export const HINTS_PER_SCENE = 3;
export const HINT_SECONDS = 2.6;

export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }

// Deterministic little rng so both panels paint identical decoration.
export function seededRng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
