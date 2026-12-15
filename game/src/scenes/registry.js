// Ordered Chapter Atlas registry and 2x supersampled plate baker.

import { PLATE_H, PLATE_SUPERSAMPLE, PLATE_W } from '../config.js';
import { BOOKSHOP_SCENE } from './bookshop.js';
import { PATISSERIE_SCENE } from './patisserie.js';
import { CONSERVATORY_SCENE } from './conservatory.js';
import { CARTOGRAPHER_SCENE } from './cartographer.js';
import { CLOCKTOWER_SCENE } from './clocktower.js';

export const CHAPTERS = Object.freeze([
  BOOKSHOP_SCENE,
  PATISSERIE_SCENE,
  CONSERVATORY_SCENE,
  CARTOGRAPHER_SCENE,
  CLOCKTOWER_SCENE,
]);

export const TOTAL_ATLAS_DIFFS = CHAPTERS.reduce((sum, ch) => sum + ch.diffs.length, 0);

const plateCache = new Map();

export function getChapterByIndex(index) {
  const safe = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
  return CHAPTERS[safe];
}

export function getChapterIndexById(id) {
  const idx = CHAPTERS.findIndex((c) => c.id === id);
  return idx >= 0 ? idx : 0;
}

/**
 * Bake deterministic high-resolution Left (original) and Right (variant) offscreen plates.
 * Supersampled at 2x so the Dual-Panel Magnifying Loupe renders razor-sharp zoomed inkwork.
 */
export function bakeScenePlates(chapter, scale = PLATE_SUPERSAMPLE) {
  const key = `${chapter.id}@${scale}`;
  if (plateCache.has(key)) return plateCache.get(key);

  const makePlate = (isVariant) => {
    const canvas = document.createElement('canvas');
    canvas.width = PLATE_W * scale;
    canvas.height = PLATE_H * scale;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.save();
    ctx.scale(scale, scale);
    chapter.render(ctx, isVariant);
    ctx.restore();
    return canvas;
  };

  const plates = {
    left: makePlate(false),
    right: makePlate(true),
    scale,
  };
  plateCache.set(key, plates);
  return plates;
}
