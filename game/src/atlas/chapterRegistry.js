// 24-Chapter Atlas & 288-Slip Registry: manages chapter progression, 2x deterministic baking & culprit links.

const registeredChapters = [];
const plateCache = new Map();

export const ATLAS_METADATA = Object.freeze({
  chapterCount: 24,
  slipsPerChapter: 12,
  totalVerifiedSlips: 288,
  title: "Lantern & Lens: The Forger's Atlas",
});

/** Register all 24 illustrated chapter modules at boot (called by chapterLoader.js). */
export function registerChapterModules(chapterList) {
  registeredChapters.length = 0;
  for (const ch of chapterList) {
    registeredChapters.push(ch);
  }
  plateCache.clear();
  return registeredChapters;
}

export function getAllChapters() {
  return registeredChapters;
}

export function getTotalAtlasSlips() {
  return registeredChapters.reduce((sum, ch) => sum + ch.diffs.length, 0);
}

export function getChapterByIndex(index) {
  if (registeredChapters.length === 0) return null;
  const safe = ((index % registeredChapters.length) + registeredChapters.length) % registeredChapters.length;
  return registeredChapters[safe];
}

export function getChapterIndexById(id) {
  const idx = registeredChapters.findIndex((c) => c.id === id);
  return idx >= 0 ? idx : 0;
}

export function getChapterById(id) {
  return registeredChapters[getChapterIndexById(id)] || null;
}

/** Summarize chapter statistics across all 24 plates for Atlas HUD & completion plaques. */
export function summarizeAtlasProgress(atlasFoundByChapter, clearedChapters, unmaskedChapters) {
  let foundSlips = 0;
  let totalSlips = 0;
  for (const ch of registeredChapters) {
    totalSlips += ch.diffs.length;
    foundSlips += atlasFoundByChapter.get(ch.id)?.size ?? 0;
  }
  return {
    foundSlips,
    totalSlips,
    clearedCount: clearedChapters.size,
    unmaskedCount: unmaskedChapters.size,
    chapterCount: registeredChapters.length,
    percent: totalSlips > 0 ? Math.round((foundSlips / totalSlips) * 100) : 0,
  };
}

/**
 * Bake deterministic 2x supersampled Left (Original) and Right (Suspected Forgery) plates.
 * Uses willReadFrequently CPU rasterization so unchanged pixels remain 100% bit-identical.
 */
export function bakeChapterPlates(chapter, scale = 2, plateW = 600, plateH = 564) {
  const key = `${chapter.id}@${scale}`;
  if (plateCache.has(key)) return plateCache.get(key);

  const renderPlate = (isVariant) => {
    const canvas = document.createElement('canvas');
    canvas.width = plateW * scale;
    canvas.height = plateH * scale;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.save();
    ctx.scale(scale, scale);
    chapter.render(ctx, isVariant);
    ctx.restore();
    return canvas;
  };

  const plates = { left: renderPlate(false), right: renderPlate(true), scale };
  plateCache.set(key, plates);
  return plates;
}

export function clearPlateCache() {
  plateCache.clear();
}

export function listChaptersByForger(forgerId) {
  return registeredChapters.filter((ch) => ch.culpritId === forgerId);
}
