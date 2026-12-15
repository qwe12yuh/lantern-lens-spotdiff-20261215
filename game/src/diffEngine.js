// Core Spot-the-Difference game state machine, hit detection, streaks, hints & progression.

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from './config.js';
import { CHAPTERS, TOTAL_ATLAS_DIFFS, bakeScenePlates, getChapterByIndex, getChapterIndexById } from './scenes/registry.js';

export function createGameEngine(audio) {
  const atlasFoundByChapter = new Map(CHAPTERS.map((c) => [c.id, new Set()]));
  const clearedChapters = new Set();

  const state = {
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
    hintsLeft: RULES.hintsPerChapter,
    activeHint: null,
    timeLimit: CHAPTERS[0].timeLimit,
    timeLeft: CHAPTERS[0].timeLimit,
    lastTickSecond: CHAPTERS[0].timeLimit,
    phase: 'playing', // 'playing' | 'chapterComplete' | 'timeUp' | 'atlasComplete'
    atlasOpen: false,
    elapsed: 0,
    shakeTime: 0,
    shakeIntensity: 0,
    lastEventText: 'Inspect both plates closely — click either side to mark a difference.',
    sparkles: [],
    callouts: [],
    missEffects: [],
    pointer: {
      inside: false,
      panel: null,
      plateX: PLATE_W * 0.5,
      plateY: PLATE_H * 0.5,
    },
    keyboardCursor: {
      active: false,
      x: PLATE_W * 0.5,
      y: PLATE_H * 0.5,
    },
    keysHeld: new Set(),
    loupeToggle: false,
    loupeHeld: false,
    clearedChapters,
    atlasFoundByChapter,
    lastCompletionSummary: null,
  };

  function loadChapter(index, preserveTotalScore = true) {
    const ch = getChapterByIndex(index);
    state.chapterIndex = CHAPTERS.indexOf(ch);
    state.chapter = ch;
    state.plates = bakeScenePlates(ch);
    state.foundIds = new Set();
    state.foundMeta = new Map();
    if (!preserveTotalScore) {
      state.score = 0;
    }
    state.chapterScore = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hits = 0;
    state.misses = 0;
    state.hintsLeft = RULES.hintsPerChapter;
    state.activeHint = null;
    state.timeLimit = ch.timeLimit;
    state.timeLeft = ch.timeLimit;
    state.lastTickSecond = Math.ceil(ch.timeLimit);
    state.phase = 'playing';
    state.atlasOpen = false;
    state.shakeTime = 0;
    state.sparkles = [];
    state.callouts = [];
    state.missEffects = [];
    state.lastCompletionSummary = null;
    state.lastEventText = `Chapter ${ch.roman}: ${ch.title} — ${ch.diffs.length} differences await.`;
  }

  function getAtlasFoundCount() {
    let total = 0;
    for (const set of state.atlasFoundByChapter.values()) {
      total += set.size;
    }
    return total;
  }

  function isLoupeVisible() {
    return state.phase === 'playing' && !state.atlasOpen && (state.loupeToggle || state.loupeHeld);
  }

  function mapStageToPlate(stageX, stageY) {
    if (
      stageX >= LEFT_PANEL.x &&
      stageX <= LEFT_PANEL.x + LEFT_PANEL.w &&
      stageY >= LEFT_PANEL.y &&
      stageY <= LEFT_PANEL.y + LEFT_PANEL.h
    ) {
      return { panel: 'left', x: stageX - LEFT_PANEL.x, y: stageY - LEFT_PANEL.y };
    }
    if (
      stageX >= RIGHT_PANEL.x &&
      stageX <= RIGHT_PANEL.x + RIGHT_PANEL.w &&
      stageY >= RIGHT_PANEL.y &&
      stageY <= RIGHT_PANEL.y + RIGHT_PANEL.h
    ) {
      return { panel: 'right', x: stageX - RIGHT_PANEL.x, y: stageY - RIGHT_PANEL.y };
    }
    return null;
  }

  function spawnDiscoverySparkles(plateX, plateY, radius = 34, count = 20) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (i % 3) * 0.14;
      const startR = radius * 0.92;
      const spd = 28 + (i % 4) * 16;
      state.sparkles.push({
        x: plateX + Math.cos(ang) * startR,
        y: plateY + Math.sin(ang) * startR,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 8,
        size: 2.3 + (i % 3) * 1.15,
        color: i % 3 === 0 ? '#6ef2b8' : i % 2 === 0 ? '#ffe17a' : '#fff7dc',
        age: 0,
        life: 0.78 + (i % 4) * 0.14,
      });
    }
  }

  function markDifferenceFound(diff, panel = 'left', silent = false) {
    if (state.foundIds.has(diff.id)) return null;
    state.foundIds.add(diff.id);
    state.atlasFoundByChapter.get(state.chapter.id).add(diff.id);

    state.hits += 1;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    const streakBonus = Math.min((state.streak - 1) * RULES.streakStepPoints, RULES.maxStreakBonus);
    const points = RULES.baseFindPoints + streakBonus;
    state.score += points;
    state.chapterScore += points;

    state.foundMeta.set(diff.id, {
      foundAt: state.elapsed,
      animAge: 0,
      points,
      streak: state.streak,
    });

    if (state.activeHint && state.activeHint.diffId === diff.id) {
      state.activeHint = null;
    }

    spawnDiscoverySparkles(diff.x, diff.y, diff.r, 20);
    state.callouts.push({
      x: diff.x,
      y: diff.y,
      panel,
      title: diff.name,
      sub: state.streak >= 2 ? `+${points} · STREAK ×${state.streak}` : `+${points}`,
      age: 0,
      life: 2.6,
    });

    const remaining = state.chapter.diffs.length - state.foundIds.size;
    state.lastEventText = `Found "${diff.name}" (+${points})${remaining > 0 ? ` — ${remaining} remaining.` : ' — Chapter cleared!'}`;

    if (!silent) {
      audio?.playFound(state.streak);
    }

    if (remaining === 0) {
      completeChapter(silent);
    }

    return { diff, points, streak: state.streak, remaining };
  }

  function completeChapter(silent = false) {
    state.clearedChapters.add(state.chapter.id);
    const accuracy = state.hits + state.misses > 0 ? Math.round((state.hits / (state.hits + state.misses)) * 100) : 100;
    const timeBonus = Math.round(Math.max(0, state.timeLeft) * RULES.timeBonusPerSec);
    const perfectBonus = state.misses === 0 ? RULES.perfectAccuracyBonus : 0;
    state.score += timeBonus + perfectBonus;
    state.chapterScore += timeBonus + perfectBonus;

    const allCleared = state.clearedChapters.size === CHAPTERS.length;
    state.phase = allCleared && state.chapterIndex === CHAPTERS.length - 1 ? 'atlasComplete' : 'chapterComplete';
    state.lastCompletionSummary = {
      chapter: state.chapter,
      found: state.chapter.diffs.length,
      total: state.chapter.diffs.length,
      accuracy,
      timeLeft: Math.ceil(state.timeLeft),
      timeBonus,
      perfectBonus,
      bestStreak: state.bestStreak,
      chapterScore: state.chapterScore,
      totalScore: state.score,
      atlasFound: getAtlasFoundCount(),
      atlasTotal: TOTAL_ATLAS_DIFFS,
      hasNextChapter: state.chapterIndex < CHAPTERS.length - 1,
    };
    if (!silent) {
      audio?.playChapterClear();
    }
  }

  function inspectPlatePoint(plateX, plateY, panel = 'left') {
    if (state.phase !== 'playing' || state.atlasOpen) return { hit: false, ignored: true };

    // Generous forgiveness buffer (+6px) for fair, tactile click/keyboard spotting
    let bestMatch = null;
    let bestDist = Infinity;
    for (const diff of state.chapter.diffs) {
      if (state.foundIds.has(diff.id)) continue;
      const d = Math.hypot(plateX - diff.x, plateY - diff.y);
      if (d <= diff.r + 6 && d < bestDist) {
        bestDist = d;
        bestMatch = diff;
      }
    }

    if (bestMatch) {
      const res = markDifferenceFound(bestMatch, panel, false);
      return { hit: true, ...res };
    }

    // Check if clicking an already-found difference (don't unfairly penalize!)
    for (const diff of state.chapter.diffs) {
      if (!state.foundIds.has(diff.id)) continue;
      if (Math.hypot(plateX - diff.x, plateY - diff.y) <= diff.r + 4) {
        state.lastEventText = `Already catalogued: "${diff.name}".`;
        return { hit: false, alreadyFound: true };
      }
    }

    // Wrong click penalty: -5s, streak reset, subtle red ripple + shake
    state.misses += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - RULES.wrongClickPenaltySec);
    state.shakeTime = 0.28;
    state.shakeIntensity = 5.5;
    state.missEffects.push({
      x: plateX,
      y: plateY,
      panel,
      age: 0,
      life: 0.9,
      penalty: `-${RULES.wrongClickPenaltySec}s`,
    });
    state.lastEventText = `No difference there (-${RULES.wrongClickPenaltySec}s penalty · streak reset).`;
    audio?.playMiss();

    if (state.timeLeft <= 0) {
      triggerTimeUp();
    }
    return { hit: false, penalty: RULES.wrongClickPenaltySec };
  }

  function triggerHint(preferredDiffId = null, silent = false) {
    if (state.phase !== 'playing' || state.atlasOpen) return null;
    if (state.hintsLeft <= 0) {
      state.lastEventText = 'No Hint Compass charges left for this chapter.';
      return null;
    }
    const remaining = state.chapter.diffs.filter((d) => !state.foundIds.has(d.id));
    if (remaining.length === 0) return null;

    let target = preferredDiffId ? remaining.find((d) => d.id === preferredDiffId) : null;
    if (!target) {
      // Pick the first unfound difference that isn't already actively hinted
      target = remaining.find((d) => !state.activeHint || d.id !== state.activeHint.diffId) || remaining[0];
    }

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
    state.lastEventText = `Compass Pulse: ${target.hint}`;
    if (!silent) {
      audio?.playHint();
    }
    return state.activeHint;
  }

  function triggerTimeUp() {
    state.timeLeft = 0;
    state.phase = 'timeUp';
    const accuracy = state.hits + state.misses > 0 ? Math.round((state.hits / (state.hits + state.misses)) * 100) : 0;
    state.lastCompletionSummary = {
      chapter: state.chapter,
      found: state.foundIds.size,
      total: state.chapter.diffs.length,
      accuracy,
      timeLeft: 0,
      timeBonus: 0,
      perfectBonus: 0,
      bestStreak: state.bestStreak,
      chapterScore: state.chapterScore,
      totalScore: state.score,
      atlasFound: getAtlasFoundCount(),
      atlasTotal: TOTAL_ATLAS_DIFFS,
      hasNextChapter: state.chapterIndex < CHAPTERS.length - 1,
    };
  }

  function step(dt) {
    const safeDt = Math.min(dt, 0.08);
    state.elapsed += safeDt;

    if (state.shakeTime > 0) {
      state.shakeTime = Math.max(0, state.shakeTime - safeDt);
    }

    // Smooth keyboard cursor movement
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

      // Countdown timer & clockwork urgency tick
      state.timeLeft = Math.max(0, state.timeLeft - safeDt);
      const wholeSec = Math.ceil(state.timeLeft);
      if (wholeSec < state.lastTickSecond) {
        state.lastTickSecond = wholeSec;
        if (wholeSec > 0 && wholeSec <= RULES.urgencyThresholdSec) {
          audio?.playTick(wholeSec <= 10);
        }
      }
      if (state.timeLeft <= 0) {
        triggerTimeUp();
      }
    }

    // Advance marker animations
    for (const meta of state.foundMeta.values()) {
      meta.animAge += safeDt;
    }

    // Advance hint compass timer
    if (state.activeHint) {
      state.activeHint.age += safeDt;
      if (state.activeHint.age >= state.activeHint.duration) {
        state.activeHint = null;
      }
    }

    // Advance sparkles
    for (let i = state.sparkles.length - 1; i >= 0; i--) {
      const s = state.sparkles[i];
      s.age += safeDt;
      s.x += s.vx * safeDt;
      s.y += s.vy * safeDt;
      s.vy += 45 * safeDt;
      if (s.age >= s.life) state.sparkles.splice(i, 1);
    }

    // Advance floating discovery callouts
    for (let i = state.callouts.length - 1; i >= 0; i--) {
      const c = state.callouts[i];
      c.age += safeDt;
      if (c.age >= c.life) state.callouts.splice(i, 1);
    }

    // Advance miss effects
    for (let i = state.missEffects.length - 1; i >= 0; i--) {
      const m = state.missEffects[i];
      m.age += safeDt;
      if (m.age >= m.life) state.missEffects.splice(i, 1);
    }
  }

  function toggleLoupe() {
    state.loupeToggle = !state.loupeToggle;
    audio?.playLoupeToggle(state.loupeToggle);
    return state.loupeToggle;
  }

  function toggleAtlas(forceState) {
    state.atlasOpen = typeof forceState === 'boolean' ? forceState : !state.atlasOpen;
    return state.atlasOpen;
  }

  // Initialize Chapter I
  loadChapter(0, false);

  return {
    state,
    chapters: CHAPTERS,
    totalAtlasDiffs: TOTAL_ATLAS_DIFFS,
    bakeScenePlates,
    getChapterIndexById,
    loadChapter,
    mapStageToPlate,
    inspectPlatePoint,
    markDifferenceFound,
    triggerHint,
    toggleLoupe,
    toggleAtlas,
    isLoupeVisible,
    getAtlasFoundCount,
    step,
  };
}
