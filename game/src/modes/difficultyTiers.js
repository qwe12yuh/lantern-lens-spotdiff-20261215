// Three balanced difficulty tiers controlling clock generosity, hints, penalties & score multiplier.

export const DIFFICULTY_TIERS = Object.freeze({
  relaxed: {
    id: 'relaxed',
    label: 'Relaxed',
    timeScale: 1.25,
    hints: 4,
    missPenaltySec: 3,
    hitForgivenessPx: 8,
    scoreMultiplier: 1.0,
    summary: 'Extra time, 4 hints, -3s miss',
  },
  standard: {
    id: 'standard',
    label: 'Standard',
    timeScale: 1.0,
    hints: 3,
    missPenaltySec: 5,
    hitForgivenessPx: 6,
    scoreMultiplier: 1.0,
    summary: 'Balanced hunt, 3 hints, -5s miss',
  },
  master: {
    id: 'master',
    label: 'Master',
    timeScale: 0.78,
    hints: 1,
    missPenaltySec: 8,
    hitForgivenessPx: 2,
    scoreMultiplier: 1.5,
    summary: 'Tight clock, 1 hint, -8s miss, 1.5× score',
  },
});

export const DIFFICULTY_ORDER = Object.freeze(['relaxed', 'standard', 'master']);

export function getDifficultyTier(id) {
  return DIFFICULTY_TIERS[id] || DIFFICULTY_TIERS.standard;
}
