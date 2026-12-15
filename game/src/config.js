// Core layout geometry, scoring rules, and visual tokens for Lantern & Lens.

export const VIEWPORT_W = 1280;
export const VIEWPORT_H = 720;
export const STAGE_W = 1280;
export const STAGE_H = 632;

// Twin storybook plate geometry (occupies >76% of the 1280x720 viewport in pure art)
export const PLATE_W = 600;
export const PLATE_H = 588;
export const PLATE_SUPERSAMPLE = 2;

export const LEFT_PANEL = Object.freeze({
  x: 24,
  y: 22,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE A · ORIGINAL',
});

export const RIGHT_PANEL = Object.freeze({
  x: 656,
  y: 22,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE B · VARIANT',
});

export const RULES = Object.freeze({
  baseFindPoints: 150,
  streakStepPoints: 50,
  maxStreakBonus: 350,
  wrongClickPenaltySec: 5,
  hintsPerChapter: 3,
  hintDurationSec: 6.5,
  warningThresholdSec: 40,
  urgencyThresholdSec: 25,
  timeBonusPerSec: 10,
  perfectAccuracyBonus: 300,
  loupeRadius: 72,
  loupeZoom: 2.25,
  keyboardCursorSpeed: 310,
});

export const PALETTE = Object.freeze({
  walnutDark: '#1a110b',
  walnutMid: '#2f1f14',
  walnutLight: '#493121',
  brassLight: '#f6d88c',
  brassMid: '#c89b47',
  brassDark: '#6f4e1c',
  markerGold: '#ffd96e',
  markerEmerald: '#4ce39e',
  hintGold: '#ffca52',
  missRed: '#ef4c43',
  inkWarm: '#2a1d17',
  inkSlate: '#1c2330',
});
