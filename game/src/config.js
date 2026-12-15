// Core viewport geometry, twin exhibition plate metrics, wick rules, and color tokens for Lantern & Lens v3.

export const VIEWPORT_W = 1280;
export const VIEWPORT_H = 720;
export const STAGE_W = 1280;
export const STAGE_H = 602;

// Twin illustrated plates occupy >73% of 1280x720 in pure art + >83% with walnut/brass folio frame
export const PLATE_W = 600;
export const PLATE_H = 564;
export const PLATE_SUPERSAMPLE = 2;

export const LEFT_PANEL = Object.freeze({
  x: 24,
  y: 19,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE A · ARCHIVAL ORIGINAL',
});

export const RIGHT_PANEL = Object.freeze({
  x: 656,
  y: 19,
  w: PLATE_W,
  h: PLATE_H,
  label: 'PLATE B · SUSPECTED FORGERY',
});

export const RULES = Object.freeze({
  baseFindPoints: 150,
  streakStepPoints: 50,
  maxStreakBonus: 450,
  hintDurationSec: 7.5,
  warningThresholdSec: 40,
  urgencyThresholdSec: 25,
  timeBonusPerSec: 10,
  perfectAccuracyBonus: 400,
  boldAccusationBonus: 450,
  caseClosedBonus: 300,
  wrongAccusationPenaltySec: 12,
  streakOilRefillSec: 3,
  loupeRadius: 76,
  loupeZoom: 2.4,
  shutterBlinkDurationSec: 0.42,
  shutterBlinkCooldownSec: 3.5,
  keyboardCursorSpeed: 330,
  rushDurationSec: 90,
  rushClearBonusSec: 14,
  maxDailySeed: 9999,
});

export const PALETTE = Object.freeze({
  walnutDark: '#140c08',
  walnutMid: '#2b1b11',
  walnutWarm: '#472d1c',
  brassLight: '#f8dd94',
  brassMid: '#cb9c45',
  brassDark: '#6e4c19',
  markerGold: '#ffd866',
  markerEmerald: '#4be39d',
  hintGold: '#ffca4d',
  missRed: '#ee4c42',
  uvViolet: '#9f7bff',
  oilAmber: '#ffb84d',
  inkWarm: '#291b14',
  inkSlate: '#192130',
  inkForest: '#172b20',
});
