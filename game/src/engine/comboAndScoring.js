// Scoring math, streak bonus scaling, star ratings, and accuracy calculators.

import { RULES } from '../config.js';
import { getTellFamily } from '../systems/twelveForgeryTellFamilies.js';

export function computeFindPoints(streak, diff, difficultyTier) {
  const tell = getTellFamily(diff.tell);
  const streakBonus = Math.min(Math.max(0, streak - 1) * RULES.streakStepPoints, RULES.maxStreakBonus);
  const raw = (RULES.baseFindPoints + streakBonus) * (tell.scoreWeight || 1.0) * difficultyTier.scoreMultiplier;
  return Math.round(raw / 5) * 5;
}

export function computeAccuracyPercent(hits, misses) {
  const total = hits + misses;
  if (total <= 0) return 100;
  return Math.round((hits / total) * 100);
}

export function computeCaseStars(accuracy, timeRatio, timed, unmasked) {
  if (accuracy >= 88 && (timeRatio >= 0.22 || !timed) && unmasked) return 3;
  if (accuracy >= 85 && (timeRatio >= 0.25 || !timed)) return 3;
  if (accuracy >= 70) return 2;
  return 1;
}

export function computeTimeBonus(timeLeft, timed) {
  if (!timed) return 0;
  return Math.round(Math.max(0, timeLeft) * RULES.timeBonusPerSec);
}
