// Core viewport geometry, twin exhibition plate metrics, and global tokens for Lantern & Lens v2.

export const VIEWPORT_W = 1280;
export const VIEWPORT_H = 720;
export const STAGE_W = 1280;
export const STAGE_H = 618;

export const PLATE_W = 600;
export const PLATE_H = 578;
export const PLATE_SUPERSAMPLE = 2;

export const LEFT_PANEL = Object.freeze({
  x: 24,
  y: 20,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE A · ORIGINAL',
});

export const RIGHT_PANEL = Object.freeze({
  x: 656,
  y: 20,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE B · VARIANT',
});

export const RULES = Object.freeze({
  baseFindPoints: 150,
  streakStepPoints: 50,
  maxStreakBonus: 400,
  hintDurationSec: 7.0,
  warningThresholdSec: 38,
  urgencyThresholdSec: 24,
  timeBonusPerSec: 10,
  perfectAccuracyBonus: 350,
  loupeRadius: 74,
  loupeZoom: 2.4,
  keyboardCursorSpeed: 320,
  rushDurationSec: 90,
  rushClearBonusSec: 12,
});

export const PALETTE = Object.freeze({
  walnutDark: '#160e09',
  walnutMid: '#2c1c12',
  walnutWarm: '#452c1c',
  brassLight: '#f8dc92',
  brassMid: '#c99b44',
  brassDark: '#6e4c1a',
  markerGold: '#ffd866',
  markerEmerald: '#4be39d',
  hintGold: '#ffca4d',
  missRed: '#ee4c42',
  inkWarm: '#291b14',
  inkSlate: '#1a2130',
  inkForest: '#182b20',
});
