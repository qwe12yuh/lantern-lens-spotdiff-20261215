// Deterministic Verification Bridge (window.__LANTERN_LENS__) for automated 288/288 pixel-diff & play testing.

import { verifyAllSlipsZeroDrift } from '../verify/pixelDiffAudit.js';

export function attachVerificationBridge(engine, renderNow, onRefreshAll) {
  window.__LANTERN_LENS__ = {
    engine,
    verifyAllSlips() {
      return verifyAllSlipsZeroDrift(engine.chapters, engine.bakeChapterPlates, engine.getForgerById);
    },
    verifyAll240Slips() {
      return verifyAllSlipsZeroDrift(engine.chapters, engine.bakeChapterPlates, engine.getForgerById);
    },
    renderNow() {
      onRefreshAll();
      renderNow();
    },
    getSummary() {
      const { state } = engine;
      const atlas = engine.getAtlasSummary();
      return {
        chapterId: state.chapter.id,
        chapterCount: engine.chapters.length,
        totalAtlasDiffs: engine.totalAtlasDiffs,
        forgerCount: engine.forgers.length,
        foundCount: state.foundIds.size,
        chapterDiffCount: state.chapter.diffs.length,
        modeId: state.modeId,
        difficultyId: state.difficultyId,
        dailySeed: state.dailySeed,
        dailyCaseCode: state.dailyCaseCode,
        lensMode: state.lensMode,
        loupeVisible: engine.isLoupeVisible(),
        phase: state.phase,
        score: state.score,
        streak: state.streak,
        misses: state.misses,
        hintsLeft: state.hintsLeft,
        verdictStatus: state.dossier.verdictStatus,
        unmaskedCount: atlas.unmaskedCount,
        atlasFound: atlas.foundSlips,
      };
    },
  };
}
