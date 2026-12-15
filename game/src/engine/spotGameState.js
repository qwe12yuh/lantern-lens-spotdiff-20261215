// Master Spot-the-Difference & Forger Deduction Engine coordinating all v3 subsystems.

import { createAdaptiveWickTicker } from '../audio/adaptiveTensionTicks.js';
import { PLATE_H, PLATE_W, RULES } from '../config.js';
import { nextLensSpectrumId } from '../systems/dualPanelLoupeAndSpectralLens.js';
import {
  buildDailyCaseFromSeed,
  clampDailySeed,
  computeTodayCaseSeed,
  getDifficultyTier,
  getPlayMode,
} from '../systems/fourModesAnd9999DailySeeds.js';
import { createOilLanternWickSystem } from '../systems/oilLanternWickAndFlameTension.js';
import { buildPrescriptiveMissAudit } from '../systems/prescriptiveMissFeedbackAndCompass.js';
import { createForgerDeductionDossier, getAllForgers, getForgerById } from '../systems/sixForgersDeductionDossier.js';
import { createNarratedEvidenceLog, getTellFamily } from '../systems/twelveForgeryTellFamilies.js';
import {
  bakeChapterPlates,
  getAllChapters,
  getChapterByIndex,
  getChapterIndexById,
  getTotalAtlasSlips,
  summarizeAtlasProgress,
} from '../systems/twentyChaptersAnd240Slips.js';
import { computeAccuracyPercent, computeCaseStars, computeFindPoints, computeTimeBonus } from './comboAndScoring.js';
import {
  createUndoEvidenceHistory,
  emitDiscoverySparkles,
  findMatchingUnfoundSlip,
  isInsideAlreadyFoundSlip,
  mapStagePointToPlate,
} from './hitAndUndoManager.js';
import { persistArchivistSave } from './storagePersistence.js';

export function createForgerAtlasEngine(audio) {
  const chapters = getAllChapters();
  const atlasFoundByChapter = new Map(chapters.map((c) => [c.id, new Set()]));
  const chapterStars = new Map();
  const clearedChapters = new Set();
  const discoveryLog = createNarratedEvidenceLog();
  const wickSystem = createOilLanternWickSystem();
  const deduction = createForgerDeductionDossier();
  const undoHistory = createUndoEvidenceHistory();
  const wickTicker = createAdaptiveWickTicker(audio);

  const initialSeed = computeTodayCaseSeed();
  const initialDaily = buildDailyCaseFromSeed(initialSeed, Math.max(1, chapters.length));

  const state = {
    modeId: 'expedition',
    difficultyId: 'standard',
    dailySeed: initialDaily.seed,
    dailyCaseCode: initialDaily.caseCode,
    dailyParScore: initialDaily.parScore,
    dailyStep: 0,
    dailyChapters: initialDaily.chapterIndices,
    chapterIndex: 0,
    chapter: chapters[0],
    plates: null,
    foundIds: new Set(),
    foundMeta: new Map(),
    score: 0,
    chapterScore: 0,
    streak: 0,
    bestStreak: 0,
    hits: 0,
    misses: 0,
    hintsLeft: 3,
    activeHint: null,
    activeMissAudit: null,
    activeVerdictToast: null,
    timeLimit: 120,
    timeLeft: 120,
    phase: 'playing', // 'playing' | 'paused' | 'chapterComplete' | 'timeUp' | 'atlasComplete'
    atlasOpen: false,
    elapsed: 0,
    shakeTime: 0,
    shakeIntensity: 0,
    sparkles: [],
    callouts: [],
    missEffects: [],
    pointer: { inside: false, panel: null, plateX: PLATE_W * 0.5, plateY: PLATE_H * 0.5 },
    keyboardCursor: { active: false, x: PLATE_W * 0.5, y: PLATE_H * 0.5 },
    keysHeld: new Set(),
    loupeToggle: false,
    loupeHeld: false,
    lensMode: 'daylight', // 'daylight' | 'oil' | 'uv'
    shutterBlinkRemaining: 0,
    shutterBlinkCooldown: 0,
    clearedChapters,
    chapterStars,
    atlasFoundByChapter,
    discoveryLog,
    wick: wickSystem.state,
    dossier: deduction.state,
    lastCompletionSummary: null,
  };

  function getActiveMode() {
    return getPlayMode(state.modeId);
  }

  function getActiveDifficulty() {
    return getDifficultyTier(state.difficultyId);
  }

  function ensureChapterEntry(chId) {
    if (!state.atlasFoundByChapter.has(chId)) state.atlasFoundByChapter.set(chId, new Set());
    return state.atlasFoundByChapter.get(chId);
  }

  function loadChapter(index, opts = {}) {
    const { preserveScore = true, preserveRushClock = false } = opts;
    const ch = getChapterByIndex(index);
    if (!ch) return;
    const mode = getActiveMode();
    const tier = getActiveDifficulty();

    state.chapterIndex = getAllChapters().indexOf(ch);
    state.chapter = ch;
    state.plates = bakeChapterPlates(ch);
    state.foundIds = new Set();
    state.foundMeta = new Map();
    discoveryLog.clear();
    undoHistory.clear();
    wickSystem.reset(ch.diffs.length);
    deduction.resetForChapter(ch);
    ensureChapterEntry(ch.id);

    if (!preserveScore) state.score = 0;
    state.chapterScore = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hits = 0;
    state.misses = 0;
    state.hintsLeft = tier.hints;
    state.activeHint = null;
    state.activeMissAudit = null;
    state.activeVerdictToast = null;
    state.shutterBlinkRemaining = 0;
    state.shutterBlinkCooldown = 0;

    if (mode.id === 'rush') {
      state.timeLimit = mode.sharedClockSec;
      if (!preserveRushClock) state.timeLeft = mode.sharedClockSec;
    } else {
      const scaled = Math.round((ch.timeLimit || 120) * tier.timeScale);
      state.timeLimit = scaled;
      state.timeLeft = scaled;
    }
    wickTicker.reset(state.timeLeft);
    state.phase = 'playing';
    state.atlasOpen = false;
    state.shakeTime = 0;
    state.sparkles = [];
    state.callouts = [];
    state.missEffects = [];
    state.lastCompletionSummary = null;
  }

  function setMode(modeId) {
    state.modeId = getPlayMode(modeId).id;
    state.dailyStep = 0;
    const startIdx = state.modeId === 'daily' ? state.dailyChapters[0] : state.chapterIndex;
    loadChapter(startIdx, { preserveScore: false, preserveRushClock: false });
  }

  function setDifficulty(difficultyId) {
    state.difficultyId = getDifficultyTier(difficultyId).id;
    loadChapter(state.chapterIndex, { preserveScore: true, preserveRushClock: false });
  }

  function setDailySeed(rawSeed, activateDaily = true) {
    const built = buildDailyCaseFromSeed(clampDailySeed(rawSeed), Math.max(1, getAllChapters().length));
    state.dailySeed = built.seed;
    state.dailyCaseCode = built.caseCode;
    state.dailyParScore = built.parScore;
    state.dailyChapters = built.chapterIndices;
    state.dailyStep = 0;
    if (activateDaily) {
      state.modeId = 'daily';
      loadChapter(built.chapterIndices[0], { preserveScore: false, preserveRushClock: false });
    }
    persistArchivistSave(state);
    return built;
  }

  function getAtlasSummary() {
    return summarizeAtlasProgress(state.atlasFoundByChapter, state.clearedChapters, deduction.state.unmaskedChapters);
  }

  function isLoupeVisible() {
    return state.phase === 'playing' && !state.atlasOpen && (state.loupeToggle || state.loupeHeld);
  }

  function setLensMode(modeId) {
    state.lensMode = modeId;
    if (!state.loupeToggle && !state.loupeHeld) state.loupeToggle = true;
    audio?.playLoupeSpectrum(modeId);
    return state.lensMode;
  }

  function cycleLensMode() {
    return setLensMode(nextLensSpectrumId(state.lensMode));
  }

  function toggleLoupe() {
    state.loupeToggle = !state.loupeToggle;
    audio?.playLoupeSpectrum(state.lensMode);
    return state.loupeToggle;
  }

  function triggerShutterBlink() {
    if (state.phase !== 'playing' || state.atlasOpen || state.shutterBlinkCooldown > 0) return false;
    state.shutterBlinkRemaining = RULES.shutterBlinkDurationSec;
    state.shutterBlinkCooldown = RULES.shutterBlinkCooldownSec;
    audio?.playShutterBlink();
    return true;
  }

  function markDifferenceFound(diff, panel = 'left', silent = false) {
    if (!diff || state.foundIds.has(diff.id)) return null;
    state.foundIds.add(diff.id);
    ensureChapterEntry(state.chapter.id).add(diff.id);

    const orderNum = state.foundIds.size;
    const tier = getActiveDifficulty();
    const mode = getActiveMode();
    state.hits += 1;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    const points = computeFindPoints(state.streak, diff, tier);
    state.score += points;
    state.chapterScore += points;

    const tell = getTellFamily(diff.tell);
    state.foundMeta.set(diff.id, {
      order: orderNum,
      foundAt: state.elapsed,
      animAge: 0,
      points,
      streak: state.streak,
      tellId: tell.id,
      tellCode: tell.code,
      tellColor: tell.color,
    });

    undoHistory.push({ diffId: diff.id, points, prevStreak: state.streak - 1 });
    discoveryLog.record(orderNum, diff, points, state.streak);
    deduction.pinEvidence(orderNum, diff);

    const restoredOilSec = wickSystem.onSlipFound(orderNum, state.streak, mode.timed);
    if (restoredOilSec > 0) {
      state.timeLeft = Math.min(state.timeLimit, state.timeLeft + restoredOilSec);
    }

    if (state.activeHint && state.activeHint.diffId === diff.id) state.activeHint = null;
    state.activeMissAudit = null;

    // Eight fine glints leave the reticle and evidence number legible during the burst.
    emitDiscoverySparkles(state.sparkles, diff.x, diff.y, diff.r, 8);
    state.callouts.push({
      x: diff.x,
      y: diff.y,
      panel,
      title: diff.caption || diff.name,
      sub:
        state.streak >= 2
          ? `+${points} · STREAK ×${state.streak} · ${tell.shortLabel.toUpperCase()}`
          : `+${points} · #${orderNum} · ${tell.shortLabel.toUpperCase()}`,
      age: 0,
      life: 2.9,
    });

    if (!silent) audio?.playFound(state.streak);

    const remaining = state.chapter.diffs.length - state.foundIds.size;
    if (remaining === 0) completeChapter(silent);
    return { diff, order: orderNum, points, streak: state.streak, remaining, restoredOilSec };
  }

  function undoLastFind() {
    if (state.phase !== 'playing' || state.atlasOpen || !undoHistory.canUndo()) return false;
    const snap = undoHistory.pop();
    if (!snap) return false;
    state.foundIds.delete(snap.diffId);
    state.foundMeta.delete(snap.diffId);
    state.score = Math.max(0, state.score - snap.points);
    state.chapterScore = Math.max(0, state.chapterScore - snap.points);
    state.hits = Math.max(0, state.hits - 1);
    state.streak = Math.max(0, snap.prevStreak);
    discoveryLog.popLast();
    deduction.unpinLastEvidence();
    wickSystem.state.litCount = state.foundIds.size;
    return true;
  }

  function accuseForger(forgerId, silent = false) {
    const remaining = state.chapter.diffs.length - state.foundIds.size;
    const verdict = deduction.accuseForger(forgerId, remaining);
    if (verdict.alreadyClosed) return verdict;

    if (verdict.correct) {
      state.score += verdict.bonus;
      state.chapterScore += verdict.bonus;
      state.activeVerdictToast = {
        correct: true,
        headline: verdict.bold ? `UNMASKED EARLY! +${verdict.bonus}` : `CASE CLOSED! +${verdict.bonus}`,
        sub: `${verdict.forger.epithet} (${verdict.forger.fullName})`,
        age: 0,
        life: 3.4,
      };
      if (state.lastCompletionSummary) {
        state.lastCompletionSummary.verdict = verdict;
        state.lastCompletionSummary.unmasked = true;
        state.lastCompletionSummary.culprit = verdict.forger;
        state.lastCompletionSummary.stars = computeCaseStars(
          state.lastCompletionSummary.accuracy,
          state.timeLeft / Math.max(1, state.timeLimit),
          getActiveMode().timed,
          true
        );
      }
      if (!silent) audio?.playVerdictStamp(true);
      persistArchivistSave(state);
    } else {
      const mode = getActiveMode();
      if (mode.penalties && mode.timed) {
        state.timeLeft = Math.max(0, state.timeLeft - (verdict.penaltySec || RULES.wrongAccusationPenaltySec));
      }
      state.shakeTime = 0.34;
      state.shakeIntensity = 6.5;
      state.activeVerdictToast = {
        correct: false,
        headline: `FALSE ACCUSATION · -${verdict.penaltySec}s OIL`,
        sub: `${verdict.forger.epithet} doesn't match all plate Tells!`,
        age: 0,
        life: 3.2,
      };
      if (!silent) audio?.playVerdictStamp(false);
      if (mode.timed && state.timeLeft <= 0) triggerTimeUp();
    }
    return verdict;
  }

  function completeChapter(silent = false) {
    const mode = getActiveMode();
    state.clearedChapters.add(state.chapter.id);
    const accuracy = computeAccuracyPercent(state.hits, state.misses);
    const timeBonus = computeTimeBonus(state.timeLeft, mode.timed);
    const perfectBonus = state.misses === 0 ? RULES.perfectAccuracyBonus : 0;
    const unmasked = deduction.state.verdictStatus === 'unmasked';
    const stars = computeCaseStars(accuracy, state.timeLeft / Math.max(1, state.timeLimit), mode.timed, unmasked);
    state.chapterStars.set(state.chapter.id, Math.max(state.chapterStars.get(state.chapter.id) || 0, stars));

    if (mode.id === 'rush') {
      state.timeLeft = Math.min(mode.sharedClockSec, state.timeLeft + mode.clearBonusSec);
    }
    state.score += timeBonus + perfectBonus;
    state.chapterScore += timeBonus + perfectBonus;

    const allCh = getAllChapters();
    let nextIndex = (state.chapterIndex + 1) % allCh.length;
    let hasNextChapter = state.chapterIndex < allCh.length - 1;
    if (mode.id === 'daily') {
      hasNextChapter = state.dailyStep < state.dailyChapters.length - 1;
      if (hasNextChapter) nextIndex = state.dailyChapters[state.dailyStep + 1];
    } else if (mode.id === 'rush') {
      hasNextChapter = true;
    }

    const allCleared = state.clearedChapters.size === allCh.length;
    state.phase = allCleared && mode.id === 'expedition' && !hasNextChapter ? 'atlasComplete' : 'chapterComplete';
    const summary = getAtlasSummary();
    state.lastCompletionSummary = {
      chapter: state.chapter,
      mode,
      difficulty: getActiveDifficulty(),
      found: state.chapter.diffs.length,
      total: state.chapter.diffs.length,
      accuracy,
      mistakes: state.misses,
      stars,
      timeLeft: Math.ceil(state.timeLeft),
      timeBonus,
      perfectBonus,
      bestStreak: state.bestStreak,
      chapterScore: state.chapterScore,
      totalScore: state.score,
      atlasFound: summary.foundSlips,
      atlasTotal: summary.totalSlips,
      hasNextChapter,
      nextIndex,
      unmasked,
      culprit: deduction.getTrueCulprit(),
      recap: discoveryLog.recent(4),
    };
    if (!silent) audio?.playChapterClear();
    persistArchivistSave(state);
  }

  function advanceToNextChapter() {
    const mode = getActiveMode();
    if (mode.id === 'daily') {
      state.dailyStep = Math.min(state.dailyChapters.length - 1, state.dailyStep + 1);
      loadChapter(state.dailyChapters[state.dailyStep], { preserveScore: true, preserveRushClock: false });
    } else if (mode.id === 'rush') {
      loadChapter((state.chapterIndex + 1) % getAllChapters().length, { preserveScore: true, preserveRushClock: true });
    } else {
      loadChapter((state.chapterIndex + 1) % getAllChapters().length, { preserveScore: true, preserveRushClock: false });
    }
  }

  function triggerMiss(plateX, plateY, panel = 'left', silent = false) {
    const mode = getActiveMode();
    const tier = getActiveDifficulty();
    const penalty = mode.penalties ? tier.missPenaltySec : 0;
    state.misses += 1;
    state.streak = 0;
    wickSystem.onSootMisclick(plateX, plateY, panel);
    if (penalty > 0) state.timeLeft = Math.max(0, state.timeLeft - penalty);
    state.shakeTime = 0.28;
    state.shakeIntensity = 5.5;

    const audit = buildPrescriptiveMissAudit(plateX, plateY, panel, state.chapter, state.foundIds, penalty);
    state.activeMissAudit = audit;
    state.missEffects.push({
      x: plateX,
      y: plateY,
      panel,
      age: 0,
      life: 1.15,
      penalty: penalty > 0 ? `-${penalty}s` : 'SOOT',
      bearingAngle: audit ? audit.bearingAngle : 0,
      bearingCardinal: audit ? audit.bearingCardinal : '',
    });

    if (!silent) audio?.playMissSoot();
    if (mode.timed && state.timeLeft <= 0) triggerTimeUp();
    return { hit: false, penalty, audit };
  }

  function inspectPlatePoint(plateX, plateY, panel = 'left') {
    if (state.phase !== 'playing' || state.atlasOpen) return { hit: false, ignored: true };
    const hit = findMatchingUnfoundSlip(state.chapter, state.foundIds, plateX, plateY, getActiveDifficulty().hitForgivenessPx);
    if (hit) return { hit: true, ...markDifferenceFound(hit, panel, false) };
    if (isInsideAlreadyFoundSlip(state.chapter, state.foundIds, plateX, plateY)) {
      return { hit: false, alreadyFound: true };
    }
    return triggerMiss(plateX, plateY, panel, false);
  }

  function triggerHint(preferredDiffId = null, silent = false) {
    if (state.phase !== 'playing' || state.atlasOpen || state.hintsLeft <= 0) return null;
    const remaining = state.chapter.diffs.filter((d) => !state.foundIds.has(d.id));
    if (remaining.length === 0) return null;
    let target = preferredDiffId ? remaining.find((d) => d.id === preferredDiffId) : null;
    if (!target) target = remaining.find((d) => !state.activeHint || d.id !== state.activeHint.diffId) || remaining[0];
    state.hintsLeft -= 1;
    state.activeHint = {
      diffId: target.id,
      name: target.name,
      tell: target.tell,
      hintText: target.hint,
      x: target.x,
      y: target.y,
      r: target.r,
      age: 0,
      duration: RULES.hintDurationSec,
    };
    if (!silent) audio?.playHintCompass();
    return state.activeHint;
  }

  function triggerTimeUp() {
    state.timeLeft = 0;
    state.phase = 'timeUp';
    const summary = getAtlasSummary();
    state.lastCompletionSummary = {
      chapter: state.chapter,
      mode: getActiveMode(),
      difficulty: getActiveDifficulty(),
      found: state.foundIds.size,
      total: state.chapter.diffs.length,
      accuracy: computeAccuracyPercent(state.hits, state.misses),
      mistakes: state.misses,
      stars: 0,
      timeLeft: 0,
      timeBonus: 0,
      perfectBonus: 0,
      bestStreak: state.bestStreak,
      chapterScore: state.chapterScore,
      totalScore: state.score,
      atlasFound: summary.foundSlips,
      atlasTotal: summary.totalSlips,
      hasNextChapter: false,
      nextIndex: state.chapterIndex,
      unmasked: deduction.state.verdictStatus === 'unmasked',
      culprit: deduction.getTrueCulprit(),
      recap: discoveryLog.recent(4),
    };
  }

  function togglePause() {
    if (state.atlasOpen) return state.phase;
    state.phase = state.phase === 'playing' ? 'paused' : state.phase === 'paused' ? 'playing' : state.phase;
    return state.phase;
  }

  function toggleAtlas(force) {
    state.atlasOpen = typeof force === 'boolean' ? force : !state.atlasOpen;
    return state.atlasOpen;
  }

  function step(dt) {
    const safeDt = Math.min(dt, 0.08);
    if (state.phase === 'paused') return;
    state.elapsed += safeDt;

    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - safeDt);
    if (state.shutterBlinkRemaining > 0) state.shutterBlinkRemaining = Math.max(0, state.shutterBlinkRemaining - safeDt);
    if (state.shutterBlinkCooldown > 0) state.shutterBlinkCooldown = Math.max(0, state.shutterBlinkCooldown - safeDt);

    const mode = getActiveMode();
    if (state.phase === 'playing' && !state.atlasOpen) {
      let dx = 0;
      let dy = 0;
      if (state.keysHeld.has('ArrowLeft') || state.keysHeld.has('KeyA')) dx -= 1;
      if (state.keysHeld.has('ArrowRight') || state.keysHeld.has('KeyD')) dx += 1;
      if (state.keysHeld.has('ArrowUp') || state.keysHeld.has('KeyW')) dy -= 1;
      if (state.keysHeld.has('ArrowDown') || state.keysHeld.has('KeyS')) dy += 1;
      if (dx !== 0 || dy !== 0) {
        const mag = Math.hypot(dx, dy);
        state.keyboardCursor.active = true;
        state.keyboardCursor.x = Math.max(12, Math.min(PLATE_W - 12, state.keyboardCursor.x + (dx / mag) * RULES.keyboardCursorSpeed * safeDt));
        state.keyboardCursor.y = Math.max(12, Math.min(PLATE_H - 12, state.keyboardCursor.y + (dy / mag) * RULES.keyboardCursorSpeed * safeDt));
        state.pointer.plateX = state.keyboardCursor.x;
        state.pointer.plateY = state.keyboardCursor.y;
        state.pointer.inside = true;
      }

      if (mode.timed) {
        state.timeLeft = Math.max(0, state.timeLeft - safeDt);
        wickTicker.update(state.timeLeft, true);
        if (state.timeLeft <= 0) triggerTimeUp();
      }
    }

    wickSystem.step(safeDt, state.timeLeft, state.timeLimit, mode.timed);

    for (const meta of state.foundMeta.values()) meta.animAge += safeDt;
    if (state.activeHint) {
      state.activeHint.age += safeDt;
      if (state.activeHint.age >= state.activeHint.duration) state.activeHint = null;
    }
    if (state.activeMissAudit) {
      state.activeMissAudit.age += safeDt;
      if (state.activeMissAudit.age >= state.activeMissAudit.life) state.activeMissAudit = null;
    }
    if (state.activeVerdictToast) {
      state.activeVerdictToast.age += safeDt;
      if (state.activeVerdictToast.age >= state.activeVerdictToast.life) state.activeVerdictToast = null;
    }
    for (let i = state.sparkles.length - 1; i >= 0; i--) {
      const s = state.sparkles[i];
      s.age += safeDt;
      s.x += s.vx * safeDt;
      s.y += s.vy * safeDt;
      s.vy += 44 * safeDt;
      if (s.age >= s.life) state.sparkles.splice(i, 1);
    }
    for (let i = state.callouts.length - 1; i >= 0; i--) {
      state.callouts[i].age += safeDt;
      if (state.callouts[i].age >= state.callouts[i].life) state.callouts.splice(i, 1);
    }
    for (let i = state.missEffects.length - 1; i >= 0; i--) {
      state.missEffects[i].age += safeDt;
      if (state.missEffects[i].age >= state.missEffects[i].life) state.missEffects.splice(i, 1);
    }
  }

  if (chapters.length > 0) loadChapter(0, { preserveScore: false });

  return {
    state,
    get chapters() {
      return getAllChapters();
    },
    get totalAtlasDiffs() {
      return getTotalAtlasSlips();
    },
    get forgers() {
      return getAllForgers();
    },
    getForgerById,
    bakeChapterPlates,
    getChapterIndexById,
    getActiveMode,
    getActiveDifficulty,
    getAtlasSummary,
    evaluateSuspects: () => deduction.evaluateSuspects(),
    canUndo: () => undoHistory.canUndo(),
    loadChapter,
    setMode,
    setDifficulty,
    setDailySeed,
    advanceToNextChapter,
    mapStageToPlate: mapStagePointToPlate,
    inspectPlatePoint,
    markDifferenceFound,
    undoLastFind,
    accuseForger,
    triggerMiss,
    triggerHint,
    triggerShutterBlink,
    setLensMode,
    cycleLensMode,
    togglePause,
    toggleLoupe,
    toggleAtlas,
    isLoupeVisible,
    step,
  };
}
