// Deterministic Championship v2 showcase presets & 120/120 automated verification bridge.

import { verifyAllChaptersPixelIntegrity } from '../diff/verifyPixelIntegrity.js';

export function applyShowcaseShotIfRequested(engine, hud) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;

  const { state } = engine;

  if (shot === 'cover') {
    // Shot 1 (COVER): Warm Amber Bookshop & Apothecary Atelier — 4 numbered found rings, 6 unfound,
    // live Narrated Discovery Log, 4/120 Wonders, 12 Chapters, 4 Modes!
    engine.loadChapter(engine.getChapterIndexById('atelier'), { preserveScore: false });
    state.elapsed = 14.4;
    state.timeLeft = 86;
    state.score = 600;
    const ch = state.chapter;
    const find = (id) => ch.diffs.find((d) => d.id === id);

    engine.markDifferenceFound(find('emerald-tome'), 'left', true);
    engine.markDifferenceFound(find('amber-potion'), 'right', true);
    engine.markDifferenceFound(find('tabby-cat'), 'left', true);
    state.sparkles = [];
    engine.markDifferenceFound(find('porcelain-teapot'), 'left', true);

    state.foundMeta.get('emerald-tome').animAge = 2.6;
    state.foundMeta.get('amber-potion').animAge = 2.1;
    state.foundMeta.get('tabby-cat').animAge = 1.5;
    state.foundMeta.get('porcelain-teapot').animAge = 0.44;
    state.lantern.warmth = 0.56;
    state.lantern.comboToast = null; // Keep cover uncluttered; show floating callout cleanly on credenza
    state.callouts = state.callouts.slice(-1);
    if (state.callouts[0]) {
      state.callouts[0].age = 0.46;
      state.callouts[0].y = 406;
    }
    state.sparkles.forEach((s) => {
      s.age = 0.14;
      s.x += s.vx * 0.14;
      s.y += s.vy * 0.14;
    });
  } else if (shot === 'loupe') {
    // Shot 2: Emerald Sunlit Conservatory + LIVE 2.4x Dual-Panel Magnifying Loupe + Pulsing Hint Compass!
    engine.loadChapter(engine.getChapterIndexById('conservatory'), { preserveScore: false });
    for (const prev of [engine.chapters[0], engine.chapters[1]]) {
      state.clearedChapters.add(prev.id);
      state.chapterStars.set(prev.id, 3);
      for (const d of prev.diffs) state.atlasFoundByChapter.get(prev.id).add(d.id);
    }
    state.elapsed = 18.6;
    state.timeLeft = 88;
    state.score = 2640;
    const ch = state.chapter;
    const find = (id) => ch.diffs.find((d) => d.id === id);
    for (const id of ['dome-finial', 'hanging-basket', 'mosaic-medallion', 'koi-pond']) {
      engine.markDifferenceFound(find(id), 'left', true);
      state.foundMeta.get(id).animAge = 2.2;
    }
    state.sparkles = [];
    state.callouts = [];
    state.lantern.comboToast = null;
    state.lantern.warmth = 0.54;
    // Activate pulsing Hint Compass on Copper Watering Can AND live 2.4x Dual Loupe over Botanical Bell Jar!
    engine.triggerHint('watering-can', true);
    if (state.activeHint) state.activeHint.age = 0.85;
    state.loupeToggle = true;
    state.pointer.inside = true;
    state.pointer.plateX = 102;
    state.pointer.plateY = 342;
  } else if (shot === 'pressure') {
    // Shot 3: Starlight Observatory Loft — Cool Indigo/Gold + 0:18 Crimson Urgency + ×4 KEEN EYE! + -5s Miss!
    engine.loadChapter(engine.getChapterIndexById('observatory'), { preserveScore: false });
    for (let i = 0; i < 3; i++) {
      const prev = engine.chapters[i];
      state.clearedChapters.add(prev.id);
      state.chapterStars.set(prev.id, 3);
      for (const d of prev.diffs) state.atlasFoundByChapter.get(prev.id).add(d.id);
    }
    state.elapsed = 23.6;
    state.timeLeft = 18;
    state.score = 4380;
    const ch = state.chapter;
    const find = (id) => ch.diffs.find((d) => d.id === id);
    for (const id of ['crescent-moon', 'barn-owl', 'hanging-astrolabe', 'almanac-book', 'planetary-orrery', 'triple-candles', 'inkwell-quill']) {
      engine.markDifferenceFound(find(id), 'right', true);
      state.foundMeta.get(id).animAge = 2.5;
    }
    state.streak = 4;
    state.hintsLeft = 1;
    state.sparkles = [];
    state.callouts = [];
    state.lantern.warmth = 0.78;
    state.lantern.comboToast = { text: '×4 KEEN EYE!', streak: 4, age: 0.75, life: 2.8 };
    // Subtle authentic wrong-click -5s feedback ripple on open desk margin on right panel
    state.missEffects.push({ x: 224, y: 472, panel: 'right', age: 0.22, life: 1.0, penalty: '-5s' });
  } else if (shot === 'complete') {
    // Shot 4: Chapter II Cleared 3-Star Breakdown + 12-Chapter Expedition Atlas + 4 Modes + 3 Tiers!
    engine.loadChapter(engine.getChapterIndexById('patisserie'), { preserveScore: false });
    // Mark Ch. I, III, IV cleared so Expedition Atlas looks richly progressed (30/120 + Ch. II 10 = 40/120!)
    for (const idx of [0, 2, 3]) {
      const prev = engine.chapters[idx];
      state.clearedChapters.add(prev.id);
      state.chapterStars.set(prev.id, idx === 3 ? 2 : 3);
      for (const d of prev.diffs) state.atlasFoundByChapter.get(prev.id).add(d.id);
    }
    state.elapsed = 31.0;
    state.timeLeft = 46;
    state.score = 3850;
    state.misses = 1;
    for (const diff of state.chapter.diffs) {
      engine.markDifferenceFound(diff, 'left', true);
      state.foundMeta.get(diff.id).animAge = 2.0;
    }
    state.sparkles = [];
    state.callouts = [];
    state.lantern.comboToast = null;
    if (state.lastCompletionSummary) {
      state.lastCompletionSummary.accuracy = 91;
      state.lastCompletionSummary.mistakes = 1;
      state.lastCompletionSummary.stars = 3;
      state.lastCompletionSummary.timeBonus = 460;
    }
  } else {
    return false;
  }

  hud.sync();
  window.__SHOT_READY__ = true;
  return true;
}

export function attachVerificationBridge(engine, hud, audio, renderNow) {
  window.__LANTERN_LENS__ = {
    engine,
    hud,
    audio,
    chapters: engine.chapters,
    renderNow,
    verifyAllPixelDiffs() {
      return verifyAllChaptersPixelIntegrity(engine.chapters, engine.bakeScenePlates);
    },
  };
}
