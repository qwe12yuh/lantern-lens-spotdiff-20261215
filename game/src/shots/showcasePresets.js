// Deterministic Showcase Presets (?shot=cover|loupe|pressure|complete) for real browser capture.

export function applyShowcasePreset(engine, shotName) {
  const { state } = engine;
  const markById = (id, panel = 'left') => {
    const diff = state.chapter.diffs.find((d) => d.id === id);
    if (diff) engine.markDifferenceFound(diff, panel, true);
  };

  const inspect = (id, lens) => {
    const { x, y } = state.chapter.diffs.find(d => d.id === id);
    state.loupeToggle = true;
    state.lensMode = lens;
    Object.assign(state.pointer, { inside: true, panel: 'left', plateX: x, plateY: y });
  };

  if (shotName === 'cover') {
    // Shot 1: Chapter I Bookshop & Apothecary Atelier — 4 numbered anomalies found, 8 unfound,
    // burning oil-wick, live 6-Forger Deduction Strip narrowing suspects, crisp narrated discovery log!
    engine.loadChapter(engine.getChapterIndexById('atelier'), { preserveScore: false });
    state.timeLeft = 96;
    state.elapsed = 12.6;
    markById('emerald-tome', 'left');
    markById('hanging-key', 'left');
    markById('tabby-cat', 'left');
    markById('framed-moth', 'right');
    for (const meta of state.foundMeta.values()) meta.animAge = 1.2;
    state.sparkles = []; // Settled pins, past the brief discovery burst.
    state.callouts = [
      {
        x: 300,
        y: 384,
        panel: 'right',
        title: 'A golden luna moth emerged in the botanical frame',
        sub: '+300 · STREAK ×4 · TELL: INSCRIPTION → MOTH ARCHIVIST (2/3)',
        age: 0.45,
        life: 3.2,
      },
    ];
    state.wick.comboToast = null;
    state.keyboardCursor.active = false;
    inspect('amber-potion', 'daylight');
    return true;
  }

  if (shotName === 'loupe') {
    // Shot 2: Chapter III Emerald Sunlit Conservatory — LIVE 2.4x Dual-Panel 365nm UV Prism Loupe
    // magnifying the Pink Orchid vs Spotted Toadstools bell-jar + pulsing Hint Compass + forensic Tells!
    engine.loadChapter(engine.getChapterIndexById('conservatory'), { preserveScore: false });
    state.timeLeft = 88;
    state.elapsed = 9.2;
    markById('right-dome-lamp', 'right');
    markById('morpho-butterfly', 'right');
    markById('hanging-basket', 'left');
    markById('mosaic-medallion', 'left');
    for (const meta of state.foundMeta.values()) meta.animAge = 1.2;
    state.callouts = [];
    state.wick.comboToast = null;
    state.sparkles = [];
    inspect('specimen-jar', 'uv');
    engine.triggerHint('koi-pond', true);
    if (state.activeHint) state.activeHint.age = 0.85;
    return true;
  }

  if (shotName === 'pressure') {
    // Shot 3: Chapter IV Starlight Observatory Loft — 0:18 Low Oil-Wick Flame Crisis,
    // pulsing ember vignette, -5s Soot Puff + Prescriptive Miss-Audit Toast + Keen-Eye streak + Hint Compass!
    engine.loadChapter(engine.getChapterIndexById('observatory'), { preserveScore: false });
    state.timeLeft = 23; // will deduct -5s down to 0:18 on triggerMiss!
    state.elapsed = 14.3;
    markById('triple-candles', 'left');
    markById('constellation-star', 'right');
    markById('barn-owl', 'left');
    markById('wall-starchart', 'right');
    markById('planetary-orrery', 'left');
    markById('compass-rose', 'right');
    for (const meta of state.foundMeta.values()) meta.animAge = 1.2;
    state.callouts = [];
    state.sparkles = [];
    engine.triggerMiss(264, 266, 'left', true);
    inspect('crescent-moon', 'oil');
    state.timeLeft = 18;
    state.shakeTime = 0;
    if (state.missEffects[0]) state.missEffects[0].age = 0.24;
    if (state.activeMissAudit) state.activeMissAudit.age = 0.24;
    state.wick.sootFlash = 0.25;
    state.wick.urgencyLevel = 0.65;
    state.wick.oilRatio = 18 / state.timeLimit;
    state.wick.comboToast = {
      text: '×4 KEEN EYE · +3s OIL!',
      streak: 4,
      age: 0.45,
      life: 3.0,
    };
    engine.triggerHint('inkwell-quill', true);
    if (state.activeHint) state.activeHint.age = 0.72;
    return true;
  }

  if (shotName === 'complete') {
    // Shot 4: Rich Forger's Atlas & Case-Closed Verdict over completed Ch. II Canal-Side Patisserie —
    // 24 Chapters (288 Slips), 6 Illustrated Guild Forger Portraits with UNMASKED wax seal, Daily Seed #4242!
    engine.setDailySeed(4242, false);

    // Populate authentic prior Expedition progress across the 24-chapter Atlas
    const priorCleared = ['atelier', 'conservatory', 'observatory', 'nightMarket', 'clocktower', 'lighthouseKeep', 'gildedBelfry'];
    for (const chId of priorCleared) {
      const ch = engine.chapters.find((c) => c.id === chId);
      if (!ch) continue;
      state.clearedChapters.add(ch.id);
      state.chapterStars.set(ch.id, 3);
      state.dossier.unmaskedChapters.add(ch.id);
      state.dossier.forgerUnmaskCounts.set(ch.culpritId, (state.dossier.forgerUnmaskCounts.get(ch.culpritId) || 0) + 1);
      const set = state.atlasFoundByChapter.get(ch.id) || new Set();
      for (const d of ch.diffs) set.add(d.id);
      state.atlasFoundByChapter.set(ch.id, set);
    }
    // Partial finds on three additional chapters across three wings
    for (const [chId, n] of [['harbor', 7], ['cartographerDome', 5], ['royalMint', 4]]) {
      const ch = engine.chapters.find((c) => c.id === chId);
      if (!ch) continue;
      const set = state.atlasFoundByChapter.get(ch.id) || new Set();
      for (const d of ch.diffs.slice(0, n)) set.add(d.id);
      state.atlasFoundByChapter.set(ch.id, set);
    }

    engine.loadChapter(engine.getChapterIndexById('patisserie'), { preserveScore: false });
    state.score = 18450;
    state.timeLeft = 78;
    state.misses = 0;
    state.elapsed = 16.2;
    // Mark 11 slips, unmask The Glasswright early for dramatic Case-Closed verdict, then finish 12th slip!
    const diffs = state.chapter.diffs;
    for (let i = 0; i < diffs.length - 1; i++) {
      engine.markDifferenceFound(diffs[i], i % 2 === 0 ? 'left' : 'right', true);
    }
    engine.accuseForger('glasswright', true);
    engine.markDifferenceFound(diffs[diffs.length - 1], 'right', true);
    for (const meta of state.foundMeta.values()) meta.animAge = 1.2;
    state.callouts = [];
    state.sparkles = [];
    state.activeVerdictToast = null;
    state.wick.comboToast = null;
    return true;
  }

  return false;
}
