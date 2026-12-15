// Core Spot-the-Difference state machine: hit resolution, 4 modes, 3 tiers, pause, hints & stars.

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from '../config.js';
import { getDifficultyTier } from '../modes/difficultyTiers.js';
import { buildDailyGauntlet, getGameMode } from '../modes/expeditionRushZenDaily.js';
import { createLanternHook } from './lanternProgressionHook.js';
import { createNarratedLog } from './narratedDiscoveryLog.js';
import { CHAPTERS, TOTAL_ATLAS_DIFFS, bakeScenePlates, getChapterByIndex, getChapterIndexById } from '../scenes/twelveChapterAtlas.js';

export function createSpotGameEngine(audio) {
  const atlasFoundByChapter = new Map(CHAPTERS.map((c) => [c.id, new Set()]));
  const chapterStars = new Map();
  const clearedChapters = new Set();
  const discoveryLog = createNarratedLog();
  const lanternHook = createLanternHook();
  const dailyGauntlet = buildDailyGauntlet(CHAPTERS.length);

  const state = {
    modeId: 'expedition',
    difficultyId: 'standard',
    dailyStep: 0,
    dailySeedLabel: dailyGauntlet.seedLabel,
    dailyChapters: dailyGauntlet.chapterIndices,
    chapterIndex: 0,
    chapter: CHAPTERS[0],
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
    timeLimit: 115,
    timeLeft: 115,
    lastTickSecond: 115,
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
    clearedChapters,
    chapterStars,
    atlasFoundByChapter,
    discoveryLog,
    lantern: lanternHook.state,
    lastCompletionSummary: null,
  };

  function getActiveMode() {
    return getGameMode(state.modeId);
  }

  function getActiveDifficulty() {
    return getDifficultyTier(state.difficultyId);
  }

  function loadChapter(index, opts = {}) {
    const { preserveScore = true, preserveRushClock = false } = opts;
    const ch = getChapterByIndex(index);
    const mode = getActiveMode();
    const diffTier = getActiveDifficulty();

    state.chapterIndex = CHAPTERS.indexOf(ch);
    state.chapter = ch;
    state.plates = bakeScenePlates(ch);
    state.foundIds = new Set();
    state.foundMeta = new Map();
    discoveryLog.clear();
    lanternHook.reset(ch.diffs.length);

    if (!preserveScore) state.score = 0;
    state.chapterScore = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hits = 0;
    state.misses = 0;
    state.hintsLeft = diffTier.hints;
    state.activeHint = null;

    if (mode.id === 'rush') {
      state.timeLimit = mode.sharedClockSec;
      if (!preserveRushClock) state.timeLeft = mode.sharedClockSec;
    } else {
      const scaled = Math.round(ch.timeLimit * diffTier.timeScale);
      state.timeLimit = scaled;
      state.timeLeft = scaled;
    }
    state.lastTickSecond = Math.ceil(state.timeLeft);
    state.phase = 'playing';
    state.atlasOpen = false;
    state.shakeTime = 0;
    state.sparkles = [];
    state.callouts = [];
    state.missEffects = [];
    state.lastCompletionSummary = null;
  }

  function setMode(modeId) {
    state.modeId = getGameMode(modeId).id;
    state.dailyStep = 0;
    const startIdx = state.modeId === 'daily' ? state.dailyChapters[0] : state.chapterIndex;
    loadChapter(startIdx, { preserveScore: false, preserveRushClock: false });
  }

  function setDifficulty(difficultyId) {
    state.difficultyId = getDifficultyTier(difficultyId).id;
    loadChapter(state.chapterIndex, { preserveScore: true, preserveRushClock: false });
  }

  function getAtlasFoundCount() {
    let total = 0;
    for (const s of state.atlasFoundByChapter.values()) total += s.size;
    return total;
  }

  function isLoupeVisible() {
    return state.phase === 'playing' && !state.atlasOpen && (state.loupeToggle || state.loupeHeld);
  }

  function mapStageToPlate(stageX, stageY) {
    if (stageX >= LEFT_PANEL.x && stageX <= LEFT_PANEL.x + LEFT_PANEL.w && stageY >= LEFT_PANEL.y && stageY <= LEFT_PANEL.y + LEFT_PANEL.h) {
      return { panel: 'left', x: stageX - LEFT_PANEL.x, y: stageY - LEFT_PANEL.y };
    }
    if (stageX >= RIGHT_PANEL.x && stageX <= RIGHT_PANEL.x + RIGHT_PANEL.w && stageY >= RIGHT_PANEL.y && stageY <= RIGHT_PANEL.y + RIGHT_PANEL.h) {
      return { panel: 'right', x: stageX - RIGHT_PANEL.x, y: stageY - RIGHT_PANEL.y };
    }
    return null;
  }

  function spawnDiscoverySparkles(plateX, plateY, radius = 32, count = 18) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (i % 3) * 0.14;
      const startR = radius * 0.9;
      const spd = 28 + (i % 4) * 16;
      state.sparkles.push({
        x: plateX + Math.cos(ang) * startR,
        y: plateY + Math.sin(ang) * startR,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 8,
        size: 2.2 + (i % 3) * 1.1,
        color: i % 3 === 0 ? '#6ef2b8' : i % 2 === 0 ? '#ffe17a' : '#fff8df',
        age: 0,
        life: 0.76 + (i % 4) * 0.13,
      });
    }
  }

  function computeStars(accuracy, timeRatio) {
    if (accuracy >= 90 && (timeRatio >= 0.25 || !getActiveMode().timed)) return 3;
    if (accuracy >= 72) return 2;
    return 1;
  }

  function markDifferenceFound(diff, panel = 'left', silent = false) {
    if (!diff || state.foundIds.has(diff.id)) return null;
    state.foundIds.add(diff.id);
    state.atlasFoundByChapter.get(state.chapter.id).add(diff.id);

    const orderNum = state.foundIds.size;
    const tier = getActiveDifficulty();
    state.hits += 1;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    const streakBonus = Math.min((state.streak - 1) * RULES.streakStepPoints, RULES.maxStreakBonus);
    const points = Math.round((RULES.baseFindPoints + streakBonus) * tier.scoreMultiplier);
    state.score += points;
    state.chapterScore += points;

    state.foundMeta.set(diff.id, {
      order: orderNum,
      foundAt: state.elapsed,
      animAge: 0,
      points,
      streak: state.streak,
    });

    discoveryLog.record(orderNum, diff, points, state.streak);
    lanternHook.onFind(orderNum, state.streak);

    if (state.activeHint && state.activeHint.diffId === diff.id) {
      state.activeHint = null;
    }

    spawnDiscoverySparkles(diff.x, diff.y, diff.r, 18);
    state.callouts.push({
      x: diff.x,
      y: diff.y,
      panel,
      title: diff.caption || diff.name,
      sub: state.streak >= 2 ? `+${points} · STREAK ×${state.streak}` : `+${points} · #${orderNum}`,
      age: 0,
      life: 2.8,
    });

    if (!silent) audio?.playFound(state.streak);

    const remaining = state.chapter.diffs.length - state.foundIds.size;
    if (remaining === 0) completeChapter(silent);
    return { diff, order: orderNum, points, streak: state.streak, remaining };
  }

  function completeChapter(silent = false) {
    const mode = getActiveMode();
    state.clearedChapters.add(state.chapter.id);
    const accuracy = state.hits + state.misses > 0 ? Math.round((state.hits / (state.hits + state.misses)) * 100) : 100;
    const timeBonus = mode.timed ? Math.round(Math.max(0, state.timeLeft) * RULES.timeBonusPerSec) : 0;
    const perfectBonus = state.misses === 0 ? RULES.perfectAccuracyBonus : 0;
    const stars = computeStars(accuracy, state.timeLeft / Math.max(1, state.timeLimit));
    const prevStars = state.chapterStars.get(state.chapter.id) || 0;
    state.chapterStars.set(state.chapter.id, Math.max(prevStars, stars));

    if (mode.id === 'rush') {
      state.timeLeft = Math.min(mode.sharedClockSec, state.timeLeft + mode.clearBonusSec);
    }

    state.score += timeBonus + perfectBonus;
    state.chapterScore += timeBonus + perfectBonus;

    let nextIndex = (state.chapterIndex + 1) % CHAPTERS.length;
    let hasNextChapter = state.chapterIndex < CHAPTERS.length - 1;
    if (mode.id === 'daily') {
      hasNextChapter = state.dailyStep < state.dailyChapters.length - 1;
      if (hasNextChapter) nextIndex = state.dailyChapters[state.dailyStep + 1];
    } else if (mode.id === 'rush') {
      hasNextChapter = true;
    }

    const allCleared = state.clearedChapters.size === CHAPTERS.length;
    state.phase = allCleared && mode.id === 'expedition' && !hasNextChapter ? 'atlasComplete' : 'chapterComplete';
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
      atlasFound: getAtlasFoundCount(),
      atlasTotal: TOTAL_ATLAS_DIFFS,
      hasNextChapter,
      nextIndex,
      recap: discoveryLog.recent(4),
    };
    if (!silent) audio?.playChapterClear();
  }

  function advanceToNextChapter() {
    const mode = getActiveMode();
    if (mode.id === 'daily') {
      state.dailyStep = Math.min(state.dailyChapters.length - 1, state.dailyStep + 1);
      loadChapter(state.dailyChapters[state.dailyStep], { preserveScore: true, preserveRushClock: false });
    } else if (mode.id === 'rush') {
      loadChapter((state.chapterIndex + 1) % CHAPTERS.length, { preserveScore: true, preserveRushClock: true });
    } else {
      loadChapter((state.chapterIndex + 1) % CHAPTERS.length, { preserveScore: true, preserveRushClock: false });
    }
  }

  function triggerMiss(plateX, plateY, panel = 'left', silent = false) {
    const mode = getActiveMode();
    const tier = getActiveDifficulty();
    const penalty = mode.penalties ? tier.missPenaltySec : 0;
    state.misses += 1;
    state.streak = 0;
    lanternHook.onMiss();
    if (penalty > 0) {
      state.timeLeft = Math.max(0, state.timeLeft - penalty);
    }
    state.shakeTime = 0.28;
    state.shakeIntensity = 5.5;
    state.missEffects.push({
      x: plateX,
      y: plateY,
      panel,
      age: 0,
      life: 1.0,
      penalty: penalty > 0 ? `-${penalty}s` : 'MISS',
    });
    if (!silent) audio?.playMiss();
    if (mode.timed && state.timeLeft <= 0) triggerTimeUp();
    return { hit: false, penalty };
  }

  function inspectPlatePoint(plateX, plateY, panel = 'left') {
    if (state.phase !== 'playing' || state.atlasOpen) return { hit: false, ignored: true };
    const forgiveness = getActiveDifficulty().hitForgivenessPx;

    let bestMatch = null;
    let bestDist = Infinity;
    for (const diff of state.chapter.diffs) {
      if (state.foundIds.has(diff.id)) continue;
      const d = Math.hypot(plateX - diff.x, plateY - diff.y);
      if (d <= diff.r + forgiveness && d < bestDist) {
        bestDist = d;
        bestMatch = diff;
      }
    }
    if (bestMatch) return { hit: true, ...markDifferenceFound(bestMatch, panel, false) };

    for (const diff of state.chapter.diffs) {
      if (state.foundIds.has(diff.id) && Math.hypot(plateX - diff.x, plateY - diff.y) <= diff.r + 4) {
        return { hit: false, alreadyFound: true };
      }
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
      hintText: target.hint,
      x: target.x,
      y: target.y,
      r: target.r,
      age: 0,
      duration: RULES.hintDurationSec,
    };
    if (!silent) audio?.playHint();
    return state.activeHint;
  }

  function triggerTimeUp() {
    state.timeLeft = 0;
    state.phase = 'timeUp';
    const accuracy = state.hits + state.misses > 0 ? Math.round((state.hits / (state.hits + state.misses)) * 100) : 0;
    state.lastCompletionSummary = {
      chapter: state.chapter,
      mode: getActiveMode(),
      difficulty: getActiveDifficulty(),
      found: state.foundIds.size,
      total: state.chapter.diffs.length,
      accuracy,
      mistakes: state.misses,
      stars: 0,
      timeLeft: 0,
      timeBonus: 0,
      perfectBonus: 0,
      bestStreak: state.bestStreak,
      chapterScore: state.chapterScore,
      totalScore: state.score,
      atlasFound: getAtlasFoundCount(),
      atlasTotal: TOTAL_ATLAS_DIFFS,
      hasNextChapter: false,
      nextIndex: state.chapterIndex,
      recap: discoveryLog.recent(4),
    };
  }

  function togglePause() {
    if (state.atlasOpen) return state.phase;
    if (state.phase === 'playing') state.phase = 'paused';
    else if (state.phase === 'paused') state.phase = 'playing';
    return state.phase;
  }

  function toggleLoupe() {
    state.loupeToggle = !state.loupeToggle;
    audio?.playLoupeToggle(state.loupeToggle);
    return state.loupeToggle;
  }

  function toggleAtlas(force) {
    state.atlasOpen = typeof force === 'boolean' ? force : !state.atlasOpen;
    return state.atlasOpen;
  }

  function step(dt) {
    const safeDt = Math.min(dt, 0.08);
    if (state.phase === 'paused') return;
    state.elapsed += safeDt;
    lanternHook.step(safeDt);

    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - safeDt);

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

      if (getActiveMode().timed) {
        state.timeLeft = Math.max(0, state.timeLeft - safeDt);
        const whole = Math.ceil(state.timeLeft);
        if (whole < state.lastTickSecond) {
          state.lastTickSecond = whole;
          if (whole > 0 && whole <= RULES.urgencyThresholdSec) audio?.playTick(whole <= 10);
        }
        if (state.timeLeft <= 0) triggerTimeUp();
      }
    }

    for (const meta of state.foundMeta.values()) meta.animAge += safeDt;
    if (state.activeHint) {
      state.activeHint.age += safeDt;
      if (state.activeHint.age >= state.activeHint.duration) state.activeHint = null;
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

  loadChapter(0, { preserveScore: false });

  return {
    state,
    chapters: CHAPTERS,
    totalAtlasDiffs: TOTAL_ATLAS_DIFFS,
    bakeScenePlates,
    getChapterIndexById,
    getActiveMode,
    getActiveDifficulty,
    loadChapter,
    setMode,
    setDifficulty,
    advanceToNextChapter,
    mapStageToPlate,
    inspectPlatePoint,
    markDifferenceFound,
    triggerMiss,
    triggerHint,
    togglePause,
    toggleLoupe,
    toggleAtlas,
    isLoupeVisible,
    getAtlasFoundCount,
    lanternHook,
    step,
  };
}
