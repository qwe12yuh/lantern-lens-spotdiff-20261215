// Ordered 12-Chapter Storybook Atlas registry (120 art-integrated differences) & 2x plate baker.

import { PLATE_H, PLATE_SUPERSAMPLE, PLATE_W } from '../config.js';
import { CH01_BOOKSHOP_ATELIER } from './ch01BookshopAtelier.js';
import { CH02_CANAL_PATISSERIE } from './ch02CanalPatisserie.js';
import { CH03_EMERALD_CONSERVATORY } from './ch03EmeraldConservatory.js';
import { CH04_STARLIGHT_OBSERVATORY } from './ch04StarlightObservatory.js';
import { CH05_LANTERN_NIGHT_MARKET } from './ch05LanternNightMarket.js';
import { CH06_DAWN_HARBOR_LIGHTHOUSE } from './ch06DawnHarborLighthouse.js';
import { CH07_ALCHEMIST_VAULT } from './ch07AlchemistVault.js';
import { CH08_ALPINE_CLOCKTOWER } from './ch08AlpineClocktower.js';
import { CH09_CLOCKWORK_GREENHOUSE } from './ch09ClockworkGreenhouse.js';
import { CH10_SUNKEN_CORAL_LIBRARY } from './ch10SunkenCoralLibrary.js';
import { CH11_AUTUMN_TEA_PAVILION } from './ch11AutumnTeaPavilion.js';
import { CH12_SKYSHIP_CARTOGRAPHY_DECK } from './ch12SkyshipCartographyDeck.js';

export const CHAPTERS = Object.freeze([
  CH01_BOOKSHOP_ATELIER,
  CH02_CANAL_PATISSERIE,
  CH03_EMERALD_CONSERVATORY,
  CH04_STARLIGHT_OBSERVATORY,
  CH05_LANTERN_NIGHT_MARKET,
  CH06_DAWN_HARBOR_LIGHTHOUSE,
  CH07_ALCHEMIST_VAULT,
  CH08_ALPINE_CLOCKTOWER,
  CH09_CLOCKWORK_GREENHOUSE,
  CH10_SUNKEN_CORAL_LIBRARY,
  CH11_AUTUMN_TEA_PAVILION,
  CH12_SKYSHIP_CARTOGRAPHY_DECK,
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

/** Bake deterministic 2x supersampled Left (original) & Right (variant) plates with CPU raster stability. */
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

  const plates = { left: makePlate(false), right: makePlate(true), scale };
  plateCache.set(key, plates);
  return plates;
}
