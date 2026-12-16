// Four Playable Modes (Expedition, 90s Oil-Wick Rush, Zen Archive, Daily Case #1–9999) + 3 Difficulty Tiers.

import { RULES } from '../config.js';

export const PLAY_MODES = Object.freeze({
  expedition: {
    id: 'expedition',
    label: 'Expedition',
    fullTitle: 'Forger Expedition',
    badge: '24 CHAPTERS',
    timed: true,
    penalties: true,
    description: 'Investigate all 24 archival plates (288 verified slips) and unmask all 6 Guild Forgers.',
  },
  rush: {
    id: 'rush',
    label: '90s Oil Rush',
    fullTitle: '90s Oil-Wick Rush',
    badge: 'WICK SPRINT',
    timed: true,
    penalties: true,
    sharedClockSec: RULES.rushDurationSec,
    clearBonusSec: RULES.rushClearBonusSec,
    description: 'Race a single 90-second burning oil wick across rotating chapters (+14s per clear).',
  },
  zen: {
    id: 'zen',
    label: 'Zen Archive',
    fullTitle: 'Zen Archive',
    badge: 'UNTIMED',
    timed: false,
    penalties: false,
    description: 'Inspect every painted plate at leisure with infinite oil and zero soot penalty.',
  },
  daily: {
    id: 'daily',
    label: 'Daily Case',
    fullTitle: 'Daily Case #1–9999',
    badge: '9,999 SEEDS',
    timed: true,
    penalties: true,
    description: 'Deterministic seeded 3-plate Guild Case selected from 9,999 numbered case files.',
  },
});

export const MODE_ORDER = Object.freeze([
  'expedition', 'rush', 'zen', 'daily',
]);

export const DIFFICULTY_TIERS = Object.freeze({
  relaxed: {
    id: 'relaxed',
    label: 'Relaxed',
    timeScale: 1.25,
    hints: 4,
    missPenaltySec: 3,
    hitForgivenessPx: 8,
    scoreMultiplier: 1.0,
    summary: 'Extra oil, 4 hints, -3s soot',
  },
  standard: {
    id: 'standard',
    label: 'Standard',
    timeScale: 1.0,
    hints: 3,
    missPenaltySec: 5,
    hitForgivenessPx: 6,
    scoreMultiplier: 1.0,
    summary: 'Balanced case, 3 hints, -5s soot',
  },
  master: {
    id: 'master',
    label: 'Master',
    timeScale: 0.78,
    hints: 1,
    missPenaltySec: 8,
    hitForgivenessPx: 2,
    scoreMultiplier: 1.5,
    summary: 'Short wick, 1 hint, -8s soot, 1.5× score',
  },
});

export const DIFFICULTY_ORDER = Object.freeze(['relaxed', 'standard', 'master']);

export function getPlayMode(id) {
  return PLAY_MODES[id] || PLAY_MODES.expedition;
}

export function getDifficultyTier(id) {
  return DIFFICULTY_TIERS[id] || DIFFICULTY_TIERS.standard;
}

export function clampDailySeed(rawSeed) {
  const n = Math.floor(Number(rawSeed) || 1);
  return Math.max(1, Math.min(RULES.maxDailySeed, n));
}

/** Compute today's default deterministic Case Number in 1..9999 from UTC date. */
export function computeTodayCaseSeed(dateObj = new Date()) {
  const y = dateObj.getUTCFullYear();
  const m = dateObj.getUTCMonth() + 1;
  const d = dateObj.getUTCDate();
  const hash = ((y * 372 + m * 31 + d) * 2654435761) >>> 0;
  return (hash % RULES.maxDailySeed) + 1;
}

/** Deterministically build a 3-chapter Forger Case File for any Daily Seed #1..#9999. */
export function buildDailyCaseFromSeed(seedNum, totalChapters = 24) {
  const seed = clampDailySeed(seedNum);
  let h = (seed ^ 0x9e3779b9) >>> 0;
  const pool = Array.from({ length: totalChapters }, (_, i) => i);
  const chapterIndices = [];
  for (let k = 0; k < Math.min(3, totalChapters); k++) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const idx = h % pool.length;
    chapterIndices.push(pool.splice(idx, 1)[0]);
  }
  const parScore = 3600 + (seed % 9) * 150;
  return {
    seed,
    caseCode: `CASE #${String(seed).padStart(4, '0')}`,
    chapterIndices,
    parScore,
  };
}
