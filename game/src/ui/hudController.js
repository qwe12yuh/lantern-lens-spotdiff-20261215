// Top Museum Brass HUD Controller: lantern pips, remaining counter, mode pill, timer & action controls.

import { RULES } from '../config.js';
import { createAtlasAndModeModal } from './atlasAndModeModal.js';
import { createDiscoveryLogBar } from './discoveryLogBar.js';

function formatClock(sec, timed) {
  if (!timed) return 'ZEN ∞';
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function createHudController(engine, audio, onSelectChapter) {
  const els = {
    chapterTitle: document.getElementById('hud-chapter'),
    modePill: document.getElementById('hud-mode-pill'),
    counterText: document.getElementById('hud-counter-text'),
    lanternPips: document.getElementById('hud-lantern-pips'),
    timerWrap: document.getElementById('timer-wrap'),
    timerFill: document.getElementById('timer-fill'),
    timerReadout: document.getElementById('hud-timer'),
    score: document.getElementById('hud-score'),
    streak: document.getElementById('hud-streak'),
    hints: document.getElementById('hud-hints'),
    btnHint: document.getElementById('btn-hint'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnPause: document.getElementById('btn-pause'),
    btnAudio: document.getElementById('btn-audio'),
    btnRestart: document.getElementById('btn-restart'),
    btnAtlas: document.getElementById('btn-atlas'),
  };

  let lastChapterId = null;

  const logBar = createDiscoveryLogBar(engine, audio, onSelectChapter);
  const modal = createAtlasAndModeModal(engine, onSelectChapter, sync);

  els.btnHint.addEventListener('click', () => {
    audio.unlock();
    engine.triggerHint();
    sync();
  });
  els.btnLoupe.addEventListener('click', () => {
    audio.unlock();
    engine.toggleLoupe();
    sync();
  });
  els.btnPause.addEventListener('click', () => {
    audio.unlock();
    engine.togglePause();
    sync();
  });
  els.btnAudio.addEventListener('click', () => {
    audio.toggleMute();
    sync();
  });
  els.btnRestart.addEventListener('click', () => {
    audio.unlock();
    engine.loadChapter(engine.state.chapterIndex, { preserveScore: true });
    sync();
  });
  els.btnAtlas.addEventListener('click', () => {
    audio.unlock();
    engine.toggleAtlas();
    sync();
  });

  function rebuildLanternPips(count) {
    els.lanternPips.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const pip = document.createElement('span');
      pip.className = 'lantern-pip';
      els.lanternPips.appendChild(pip);
    }
  }

  function sync() {
    const { state } = engine;
    const ch = state.chapter;
    const mode = engine.getActiveMode();
    const foundCount = state.foundIds.size;
    const totalCount = ch.diffs.length;
    const remaining = totalCount - foundCount;

    if (lastChapterId !== ch.id) {
      lastChapterId = ch.id;
      rebuildLanternPips(totalCount);
    }

    els.chapterTitle.textContent = `${ch.roman} · ${ch.title}`;
    els.modePill.textContent = `${mode.label.toUpperCase()} · 12 CH · 4 MODES`;
    els.counterText.textContent =
      remaining === 0 ? `${foundCount} / ${totalCount} FOUND · ALL CLEAR!` : `${foundCount} / ${totalCount} FOUND · ${remaining} REMAINING`;

    const pips = els.lanternPips.children;
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('lit', i < foundCount);

    const pct = mode.timed ? Math.max(0, Math.min(100, (state.timeLeft / Math.max(1, state.timeLimit)) * 100)) : 100;
    els.timerFill.style.width = `${pct.toFixed(1)}%`;
    els.timerReadout.textContent = formatClock(state.timeLeft, mode.timed);
    els.timerWrap.classList.toggle('urgent', mode.timed && state.timeLeft <= RULES.urgencyThresholdSec && state.phase === 'playing');
    els.timerWrap.classList.toggle(
      'warning',
      mode.timed && state.timeLeft > RULES.urgencyThresholdSec && state.timeLeft <= RULES.warningThresholdSec && state.phase === 'playing'
    );

    els.score.textContent = state.score.toLocaleString('en-US');
    const streakShown = Math.max(1, state.streak);
    els.streak.textContent = `STREAK ×${streakShown}`;
    els.streak.classList.toggle('hot', state.streak >= 2);

    els.hints.textContent = String(state.hintsLeft);
    els.btnHint.disabled = state.hintsLeft <= 0 || state.phase !== 'playing';
    els.btnHint.classList.toggle('active', Boolean(state.activeHint));
    els.btnLoupe.classList.toggle('active', engine.isLoupeVisible());
    els.btnPause.classList.toggle('active', state.phase === 'paused');
    els.btnPause.textContent = state.phase === 'paused' ? '▶' : '❚❚';
    els.btnAudio.textContent = audio.isMuted() ? '✕' : '♪';

    logBar.sync();
    modal.render();
  }

  sync();
  return { sync };
}
