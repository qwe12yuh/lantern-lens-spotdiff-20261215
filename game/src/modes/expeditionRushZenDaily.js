// Four playable game modes: Atlas Expedition, 90s Lantern Rush, Zen Study, and Daily Seeded Challenge.

import { RULES } from '../config.js';

export const GAME_MODES = Object.freeze({
  expedition: {
    id: 'expedition',
    label: 'Expedition',
    fullTitle: 'Atlas Expedition',
    badge: '12 CHAPTERS',
    timed: true,
    penalties: true,
    description: 'Journey through all 12 handcrafted storybook chapters (120 wonders) earning 3-star ratings.',
  },
  rush: {
    id: 'rush',
    label: '90s Rush',
    fullTitle: '90s Lantern Rush',
    badge: 'ARCADE SPRINT',
    timed: true,
    penalties: true,
    sharedClockSec: RULES.rushDurationSec,
    clearBonusSec: RULES.rushClearBonusSec,
    description: 'Race a single 90-second lantern clock across rotating chapters (+12s per clear).',
  },
  zen: {
    id: 'zen',
    label: 'Zen Study',
    fullTitle: 'Zen Study',
    badge: 'UNTIMED',
    timed: false,
    penalties: false,
    description: 'Savor every painted diorama at your own pace with no timer and no miss penalty.',
  },
  daily: {
    id: 'daily',
    label: 'Daily Seed',
    fullTitle: 'Daily Seeded Challenge',
    badge: '3-PLATE GAUNTLET',
    timed: true,
    penalties: true,
    description: 'Deterministic date-seeded 3-chapter challenge with shared seed across players.',
  },
});

export const MODE_ORDER = Object.freeze(['expedition', 'rush', 'zen', 'daily']);

export function getGameMode(id) {
  return GAME_MODES[id] || GAME_MODES.expedition;
}

/** Deterministic daily seed string & 3 distinct chapter indices for Daily Seeded Challenge. */
export function buildDailyGauntlet(totalChapters = 12, dateObj = new Date()) {
  const y = dateObj.getUTCFullYear();
  const m = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getUTCDate()).padStart(2, '0');
  const seedLabel = `${y}-${m}-${d}`;
  let h = 2166136261;
  for (let i = 0; i < seedLabel.length; i++) {
    h = Math.imul(h ^ seedLabel.charCodeAt(i), 16777619) >>> 0;
  }
  const pool = Array.from({ length: totalChapters }, (_, i) => i);
  const picks = [];
  for (let k = 0; k < 3; k++) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const idx = h % pool.length;
    picks.push(pool.splice(idx, 1)[0]);
  }
  return { seedLabel, chapterIndices: picks };
}
