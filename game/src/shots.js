// Deterministic showcase scenes for automated screenshot capture and pixel-diff inspection.

export function applyShotPresetIfRequested(engine, hud) {
  const CHAPTERS = engine.chapters;
  const getChapterIndexById = engine.getChapterIndexById;
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;

  const { state } = engine;

  if (shot === 'cover') {
    // Chapter I: Sunlit Bookshop Mezzanine — 3 found on non-circular objects, 3 vivid unfound (Transom Sun/Star, Clock, Globe)
    engine.loadChapter(getChapterIndexById('bookshop'), false);
    state.elapsed = 14.4;
    state.timeLeft = 78;
    state.score = 450;
    const ch = state.chapter;
    const findById = (id) => ch.diffs.find((d) => d.id === id);

    engine.markDifferenceFound(findById('emerald-tome'), 'left', true);
    engine.markDifferenceFound(findById('tabby-cat'), 'right', true);
    // Keep sparkles ONLY on the freshest 3rd discovery so earlier rings show artwork crystal clear
    state.sparkles = [];
    engine.markDifferenceFound(findById('porcelain-teapot'), 'left', true);

    // Freeze crisp animations so older markers are settled and the 3rd find sparkles freshly
    state.foundMeta.get('emerald-tome').animAge = 2.4;
    state.foundMeta.get('tabby-cat').animAge = 1.6;
    state.foundMeta.get('porcelain-teapot').animAge = 0.42;
    state.callouts = state.callouts.slice(-1);
    if (state.callouts[0]) {
      state.callouts[0].age = 0.48;
      // Place cleanly on the calm walnut credenza panel directly above the teapot with zero overlap
      state.callouts[0].y = 408;
    }
    state.sparkles.forEach((s) => {
      s.age = 0.14;
      s.x += s.vx * 0.14;
      s.y += s.vy * 0.14;
    });
    state.lastEventText = 'Found "Porcelain Teapot" (+250 · STREAK ×3) — 3 remaining.';
  } else if (shot === 'hint') {
    // Chapter III: Emerald Conservatory — 4 found, 4 remaining, pulsing Brass Hint Compass active!
    engine.loadChapter(getChapterIndexById('conservatory'), false);
    // Mark Chapters I & II cleared for authentic mid-campaign Atlas count
    for (const prev of [CHAPTERS[0], CHAPTERS[1]]) {
      state.clearedChapters.add(prev.id);
      for (const d of prev.diffs) state.atlasFoundByChapter.get(prev.id).add(d.id);
    }
    state.elapsed = 19.2;
    state.timeLeft = 84;
    state.score = 1850;
    const ch = state.chapter;
    const findById = (id) => ch.diffs.find((d) => d.id === id);

    for (const id of ['dome-finial', 'hanging-basket', 'specimen-jar', 'koi-pond']) {
      engine.markDifferenceFound(findById(id), 'left', true);
      state.foundMeta.get(id).animAge = 2.2;
    }
    state.sparkles = [];
    state.callouts = [];
    engine.triggerHint('watering-can', true);
    if (state.activeHint) state.activeHint.age = 0.85;
  } else if (shot === 'urgency') {
    // Chapter IV: Starlight Cartographer's Loft — 6/9 found under tangible 0:17 crimson time pressure!
    engine.loadChapter(getChapterIndexById('cartographer'), false);
    for (const prev of [CHAPTERS[0], CHAPTERS[1], CHAPTERS[2]]) {
      state.clearedChapters.add(prev.id);
      for (const d of prev.diffs) state.atlasFoundByChapter.get(prev.id).add(d.id);
    }
    state.elapsed = 23.6;
    state.timeLeft = 17;
    state.score = 3240;
    const ch = state.chapter;
    const findById = (id) => ch.diffs.find((d) => d.id === id);

    for (const id of ['crescent-moon', 'barn-owl', 'hanging-astrolabe', 'planetary-orrery', 'triple-candles', 'inkwell-quill']) {
      engine.markDifferenceFound(findById(id), 'right', true);
      state.foundMeta.get(id).animAge = 2.5;
    }
    state.streak = 2;
    state.hintsLeft = 1;
    state.sparkles = [];
    state.callouts = [];
    state.lastEventText = 'Only 17 seconds left! 3 hidden wonders remain in the Starlight Loft.';
  } else if (shot === 'complete') {
    // Chapter II: Canal-Side Patisserie — all 7 glowing markers behind clean Chapter Cleared card!
    engine.loadChapter(getChapterIndexById('patisserie'), false);
    state.clearedChapters.add(CHAPTERS[0].id);
    for (const d of CHAPTERS[0].diffs) state.atlasFoundByChapter.get(CHAPTERS[0].id).add(d.id);

    state.elapsed = 31.0;
    state.timeLeft = 42;
    state.score = 1920;
    state.misses = 0;
    for (const diff of state.chapter.diffs) {
      engine.markDifferenceFound(diff, 'left', true);
      state.foundMeta.get(diff.id).animAge = 2.0;
    }
    state.sparkles = [];
    state.callouts = [];
    // Compute polished 95% accuracy display (simulate 1 slight earlier miss if desired or 100% Perfect!)
    if (state.lastCompletionSummary) {
      state.lastCompletionSummary.accuracy = 100;
      state.lastCompletionSummary.timeBonus = 420;
      state.lastCompletionSummary.atlasFound = 13;
    }
  } else {
    return false;
  }

  hud.sync();
  window.__SHOT_READY__ = true;
  return true;
}

/** Expose clean inspection & automated 40/40 pixel-diff verification helper on window. */
export function attachVerificationBridge(engine, hud, audio, renderNow) {
  const CHAPTERS = engine.chapters;
  const bakeScenePlates = engine.bakeScenePlates;
  window.__LANTERN_LENS__ = {
    engine,
    hud,
    audio,
    chapters: CHAPTERS,
    renderNow,
    verifyAllPixelDiffs() {
      const results = [];
      for (const ch of CHAPTERS) {
        const plates = bakeScenePlates(ch, 1);
        const w = plates.left.width;
        const h = plates.left.height;
        const leftData = plates.left.getContext('2d').getImageData(0, 0, w, h).data;
        const rightData = plates.right.getContext('2d').getImageData(0, 0, w, h).data;

        const perDiff = ch.diffs.map((d) => ({
          id: d.id,
          name: d.name,
          x: d.x,
          y: d.y,
          r: d.r,
          changedPixels: 0,
          strongPixels: 0,
          sumDelta: 0,
        }));

        let outsideDriftPixels = 0;
        let maxOutsideDelta = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const dr = Math.abs(leftData[idx] - rightData[idx]);
            const dg = Math.abs(leftData[idx + 1] - rightData[idx + 1]);
            const db = Math.abs(leftData[idx + 2] - rightData[idx + 2]);
            const delta = dr + dg + db;
            if (delta <= 8) continue;

            let matched = false;
            for (let k = 0; k < ch.diffs.length; k++) {
              const d = ch.diffs[k];
              const dist = Math.hypot(x - d.x, y - d.y);
              if (dist <= d.r + 3) {
                matched = true;
                perDiff[k].changedPixels += 1;
                if (delta >= 45) perDiff[k].strongPixels += 1;
                perDiff[k].sumDelta += delta;
                break;
              }
            }
            if (!matched) {
              outsideDriftPixels += 1;
              if (delta > maxOutsideDelta) maxOutsideDelta = delta;
            }
          }
        }

        results.push({
          chapterId: ch.id,
          title: ch.title,
          diffCount: ch.diffs.length,
          outsideDriftPixels,
          maxOutsideDelta,
          diffs: perDiff.map((p) => ({
            id: p.id,
            changedPixels: p.changedPixels,
            strongPixels: p.strongPixels,
            meanDelta: p.changedPixels > 0 ? Math.round(p.sumDelta / p.changedPixels) : 0,
          })),
        });
      }
      return results;
    },
  };
}
