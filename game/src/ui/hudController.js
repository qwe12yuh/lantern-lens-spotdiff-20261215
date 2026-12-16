// Top Museum HUD Controller: Chapter/Atlas badge, Found/Remaining pips, Burning Oil-Wick bar,
// Score/Streak, 3-Spectrum Loupe selector, Shutter-Blink, Undo, Hint, Pause, Audio & Restart.

import { RULES } from '../config.js';
import { getLensSpectrum } from '../optics/spectralLoupe.js';

function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function createHudController(engine, audio, onRefreshAll) {
  const els = {
    atlasBtn: document.getElementById('btn-atlas'),
    atlasCounter: document.getElementById('hud-atlas-counter'),
    chapterTitle: document.getElementById('hud-chapter-title'),
    modePill: document.getElementById('hud-mode-pill'),
    foundLabel: document.getElementById('hud-found-label'),
    wickPips: document.getElementById('hud-wick-pips'),
    timerBar: document.getElementById('hud-timer-fill'),
    timerText: document.getElementById('hud-timer-text'),
    timerWrap: document.getElementById('hud-timer-wrap'),
    scoreVal: document.getElementById('hud-score'),
    streakBadge: document.getElementById('hud-streak'),
    hintBtn: document.getElementById('btn-hint'),
    loupeBtn: document.getElementById('btn-loupe'),
    lensBtn: document.getElementById('btn-lens'),
    blinkBtn: document.getElementById('btn-blink'),
    undoBtn: document.getElementById('btn-undo'),
    pauseBtn: document.getElementById('btn-pause'),
    muteBtn: document.getElementById('btn-mute'),
    viewBtn: document.getElementById('btn-view'),
    restartBtn: document.getElementById('btn-restart'),
  };

  let lastPipChapterId = '';
  let lastHudKey = '';

  function ensurePips(count) {
    if (lastPipChapterId === engine.state.chapter.id && els.wickPips.childElementCount === count) return;
    lastPipChapterId = engine.state.chapter.id;
    els.wickPips.innerHTML = Array.from({ length: count }, (_, i) => `<span class="wick-pip" data-idx="${i}"></span>`).join('');
  }

  function update() {
    const { state } = engine;
    const ch = state.chapter;
    const mode = engine.getActiveMode();
    const total = ch.diffs.length;
    const found = state.foundIds.size;
    const remaining = total - found;
    const hudKey = [
      ch.id, mode.id, state.dailyCaseCode, state.phase, found, state.timeLimit,
      Math.ceil(state.timeLeft), Math.round(state.timeLeft * 10), state.score,
      state.streak, state.hintsLeft, engine.isLoupeVisible(), state.lensMode,
      state.shutterBlinkCooldown > 0, engine.canUndo(), audio.isMuted(),
    ].join('|');
    if (hudKey === lastHudKey) return;
    lastHudKey = hudKey;
    const atlas = engine.getAtlasSummary();

    els.atlasCounter.textContent = `${atlas.foundSlips}/${atlas.totalSlips} SLIPS · ${atlas.chapterCount} CH · 6 FORGERS`;
    els.chapterTitle.textContent = `CH. ${ch.roman} · ${ch.title}`;
    els.modePill.textContent = mode.id === 'daily' ? state.dailyCaseCode : mode.label.toUpperCase();
    els.foundLabel.textContent = `${found}/${total} FOUND · ${remaining} LEFT`;

    ensurePips(total);
    const pipNodes = els.wickPips.children;
    for (let i = 0; i < pipNodes.length; i++) {
      pipNodes[i].classList.toggle('lit', i < found);
    }

    if (mode.timed) {
      const pct = Math.max(0, Math.min(100, (state.timeLeft / Math.max(1, state.timeLimit)) * 100));
      els.timerBar.style.width = `${pct.toFixed(1)}%`;
      els.timerText.textContent = formatClock(state.timeLeft);
      const urgent = state.timeLeft <= RULES.urgencyThresholdSec;
      const warn = !urgent && state.timeLeft <= RULES.warningThresholdSec;
      els.timerWrap.classList.toggle('urgent', urgent);
      els.timerWrap.classList.toggle('warn', warn);
      els.timerWrap.classList.remove('zen');
    } else {
      els.timerBar.style.width = '100%';
      els.timerText.textContent = '∞ ZEN';
      els.timerWrap.classList.remove('urgent', 'warn');
      els.timerWrap.classList.add('zen');
    }

    els.scoreVal.textContent = state.score.toLocaleString();
    els.streakBadge.textContent = state.streak >= 2 ? `×${state.streak}` : '×1';
    els.streakBadge.classList.toggle('hot', state.streak >= 3);

    els.hintBtn.textContent = `✦ HINT (${state.hintsLeft})`;
    els.hintBtn.disabled = state.hintsLeft <= 0 || state.phase !== 'playing';

    const loupeOn = engine.isLoupeVisible();
    const lens = getLensSpectrum(state.lensMode);
    els.loupeBtn.classList.toggle('active', loupeOn);
    els.lensBtn.textContent = lens.shortLabel;
    els.lensBtn.dataset.spectrum = lens.id;

    els.blinkBtn.disabled = state.shutterBlinkCooldown > 0 || state.phase !== 'playing';
    els.undoBtn.disabled = !engine.canUndo() || state.phase !== 'playing';
    els.pauseBtn.setAttribute('aria-label', state.phase === 'paused' ? 'Resume' : 'Pause');
    els.muteBtn.setAttribute('aria-pressed', String(audio.isMuted()));
  }

  els.atlasBtn.addEventListener('click', () => {
    engine.toggleAtlas();
    onRefreshAll();
  });
  els.hintBtn.addEventListener('click', () => {
    audio.unlock();
    engine.triggerHint();
    onRefreshAll();
  });
  els.loupeBtn.addEventListener('click', () => {
    audio.unlock();
    engine.toggleLoupe();
    onRefreshAll();
  });
  els.lensBtn.addEventListener('click', () => {
    audio.unlock();
    engine.cycleLensMode();
    onRefreshAll();
  });
  els.blinkBtn.addEventListener('click', () => {
    audio.unlock();
    engine.triggerShutterBlink();
    onRefreshAll();
  });
  els.undoBtn.addEventListener('click', () => {
    engine.undoLastFind();
    onRefreshAll();
  });
  els.pauseBtn.addEventListener('click', () => {
    engine.togglePause();
    onRefreshAll();
  });
  els.muteBtn.addEventListener('click', () => {
    audio.toggleMute();
    onRefreshAll();
  });
  els.viewBtn.disabled = !document.fullscreenEnabled;
  els.viewBtn.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      els.viewBtn.title = 'Fullscreen unavailable in this view';
    }
  });
  els.restartBtn.addEventListener('click', () => {
    audio.unlock();
    engine.loadChapter(engine.state.chapterIndex, { preserveScore: true });
    onRefreshAll();
  });

  return { update };
}
