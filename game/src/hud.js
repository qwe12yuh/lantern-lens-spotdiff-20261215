// DOM HUD, Chapter Atlas modal, and Chapter Complete / Time Up summary controller.

import { RULES } from './config.js';

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export function createHudController(engine, audio, onChapterSelect) {
  const CHAPTERS = engine.chapters;
  const TOTAL_ATLAS_DIFFS = engine.totalAtlasDiffs;
  const els = {
    chapterTitle: document.getElementById('hud-chapter'),
    counterText: document.getElementById('hud-counter-text'),
    pips: document.getElementById('hud-pips'),
    timerWrap: document.getElementById('timer-wrap'),
    timerFill: document.getElementById('timer-fill'),
    timerReadout: document.getElementById('hud-timer'),
    score: document.getElementById('hud-score'),
    streak: document.getElementById('hud-streak'),
    hints: document.getElementById('hud-hints'),
    btnHint: document.getElementById('btn-hint'),
    btnLoupe: document.getElementById('btn-loupe'),
    btnAudio: document.getElementById('btn-audio'),
    btnRestart: document.getElementById('btn-restart'),
    btnAtlas: document.getElementById('btn-atlas'),
    atlasProgress: document.getElementById('hud-atlas-progress'),
    lastFind: document.getElementById('hud-last-find'),
    chapterTabs: document.getElementById('chapter-tabs'),
    modalOverlay: document.getElementById('modal-overlay'),
    modalEyebrow: document.getElementById('modal-eyebrow'),
    modalTitle: document.getElementById('modal-title'),
    modalSubtitle: document.getElementById('modal-subtitle'),
    modalStats: document.getElementById('modal-stats'),
    modalAtlasGrid: document.getElementById('modal-atlas-grid'),
    modalActions: document.getElementById('modal-actions'),
  };

  let lastChapterId = null;
  let lastModalSignature = '';

  // Wire top bar buttons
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
  els.btnAudio.addEventListener('click', () => {
    audio.toggleMute();
    sync();
  });
  els.btnRestart.addEventListener('click', () => {
    audio.unlock();
    engine.loadChapter(engine.state.chapterIndex, true);
    sync();
  });
  els.btnAtlas.addEventListener('click', () => {
    audio.unlock();
    engine.toggleAtlas();
    sync();
  });

  function rebuildChapterTabs() {
    els.chapterTabs.innerHTML = '';
    CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-tab';
      btn.dataset.chapterIndex = String(idx);
      btn.textContent = ch.roman;
      btn.title = `Chapter ${ch.roman}: ${ch.title} (${ch.diffs.length} differences)`;
      btn.addEventListener('click', () => {
        audio.unlock();
        onChapterSelect(idx);
      });
      els.chapterTabs.appendChild(btn);
    });
  }

  function rebuildPips(count) {
    els.pips.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'pip';
      els.pips.appendChild(dot);
    }
  }

  function renderModal(state) {
    const showAtlas = state.atlasOpen;
    const showEnd = !showAtlas && state.phase !== 'playing';
    const sig = showAtlas
      ? `atlas:${state.chapter.id}:${state.clearedChapters.size}:${engine.getAtlasFoundCount()}`
      : showEnd
      ? `end:${state.phase}:${state.chapter.id}:${state.score}:${state.foundIds.size}`
      : 'none';

    if (sig === lastModalSignature) return;
    lastModalSignature = sig;

    if (sig === 'none') {
      els.modalOverlay.classList.add('hidden');
      return;
    }

    els.modalOverlay.classList.remove('hidden');
    els.modalStats.innerHTML = '';
    els.modalAtlasGrid.innerHTML = '';
    els.modalActions.innerHTML = '';

    if (showAtlas) {
      els.modalEyebrow.className = 'modal-eyebrow';
      els.modalEyebrow.textContent = `ATLAS OF HIDDEN WONDERS · ${engine.getAtlasFoundCount()} / ${TOTAL_ATLAS_DIFFS} FOUND`;
      els.modalTitle.textContent = 'Select a Storybook Chapter';
      els.modalSubtitle.textContent = 'Five escalating illustrated plates — from 6 to 10 hidden differences per chapter.';
      els.modalStats.classList.add('hidden');
      els.modalAtlasGrid.classList.remove('hidden');

      CHAPTERS.forEach((ch, idx) => {
        const foundCount = state.atlasFoundByChapter.get(ch.id)?.size ?? 0;
        const cleared = state.clearedChapters.has(ch.id);
        const row = document.createElement('button');
        row.type = 'button';
        row.className = `atlas-row${idx === state.chapterIndex ? ' active' : ''}`;
        row.innerHTML = `
          <div>
            <span class="atlas-row-title">${ch.roman}. ${ch.title}</span>
            <span class="atlas-row-sub">${ch.subtitle}</span>
          </div>
          <span class="atlas-row-meta${cleared ? ' cleared' : ''}">${cleared ? '✓ ' : ''}${foundCount} / ${ch.diffs.length}</span>
        `;
        row.addEventListener('click', () => {
          onChapterSelect(idx);
        });
        els.modalAtlasGrid.appendChild(row);
      });

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'modal-btn primary';
      closeBtn.textContent = 'RESUME HUNT';
      closeBtn.addEventListener('click', () => {
        engine.toggleAtlas(false);
        sync();
      });
      els.modalActions.appendChild(closeBtn);
      return;
    }

    // Chapter Complete / Atlas Complete / Time Up modal
    els.modalStats.classList.remove('hidden');
    els.modalAtlasGrid.classList.add('hidden');
    const summary = state.lastCompletionSummary;
    const isTimeUp = state.phase === 'timeUp';
    const isGrand = state.phase === 'atlasComplete';

    els.modalEyebrow.className = isTimeUp ? 'modal-eyebrow warn' : 'modal-eyebrow';
    els.modalEyebrow.textContent = isTimeUp
      ? `CHAPTER ${state.chapter.roman} · TIME EXPIRED`
      : isGrand
      ? 'GRAND ATLAS COMPLETE · ALL 5 CHAPTERS'
      : `CHAPTER ${state.chapter.roman} CLEARED`;

    els.modalTitle.textContent = state.chapter.title;
    els.modalSubtitle.textContent = isTimeUp
      ? `You catalogued ${summary.found} of ${summary.total} differences before the lantern dimmed.`
      : isGrand
      ? `Master observer! You uncovered ${summary.atlasFound} of ${summary.atlasTotal} wonders across the Atlas.`
      : 'Every hidden variation catalogued across both plates.';

    const tiles = [
      { val: `${summary.found} / ${summary.total}`, lbl: 'Differences' },
      { val: `${summary.accuracy}%`, lbl: 'Accuracy' },
      { val: `+${summary.timeBonus}`, lbl: 'Time Bonus' },
      { val: `${summary.atlasFound} / ${summary.atlasTotal}`, lbl: 'Atlas Finds' },
    ];
    for (const tile of tiles) {
      const el = document.createElement('div');
      el.className = 'stat-tile';
      el.innerHTML = `<span class="stat-val">${tile.val}</span><span class="stat-lbl">${tile.lbl}</span>`;
      els.modalStats.appendChild(el);
    }

    if (!isTimeUp && summary.hasNextChapter) {
      const nextCh = CHAPTERS[state.chapterIndex + 1];
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.id = 'btn-next-chapter';
      nextBtn.className = 'modal-btn primary';
      nextBtn.textContent = `NEXT: CHAPTER ${nextCh.roman} (${nextCh.diffs.length} DIFFS)`;
      nextBtn.addEventListener('click', () => {
        onChapterSelect(state.chapterIndex + 1);
      });
      els.modalActions.appendChild(nextBtn);
    } else {
      const replayBtn = document.createElement('button');
      replayBtn.type = 'button';
      replayBtn.id = 'btn-replay-chapter';
      replayBtn.className = 'modal-btn primary';
      replayBtn.textContent = isTimeUp ? 'TRY CHAPTER AGAIN' : 'PLAY FROM CHAPTER I';
      replayBtn.addEventListener('click', () => {
        onChapterSelect(isTimeUp ? state.chapterIndex : 0);
      });
      els.modalActions.appendChild(replayBtn);
    }

    const atlasBtn = document.createElement('button');
    atlasBtn.type = 'button';
    atlasBtn.className = 'modal-btn secondary';
    atlasBtn.textContent = 'CHAPTER ATLAS';
    atlasBtn.addEventListener('click', () => {
      engine.toggleAtlas(true);
      sync();
    });
    els.modalActions.appendChild(atlasBtn);
  }

  function sync() {
    const { state } = engine;
    const ch = state.chapter;
    const foundCount = state.foundIds.size;
    const totalCount = ch.diffs.length;
    const remaining = totalCount - foundCount;

    if (lastChapterId !== ch.id) {
      lastChapterId = ch.id;
      rebuildPips(totalCount);
    }

    els.chapterTitle.textContent = `${ch.roman} · ${ch.title}`;
    els.counterText.textContent =
      remaining === 0
        ? `${foundCount} / ${totalCount} FOUND · ALL CLEAR!`
        : `${foundCount} / ${totalCount} FOUND · ${remaining} REMAINING`;

    // Sync jewel pips
    const pipNodes = els.pips.children;
    for (let i = 0; i < pipNodes.length; i++) {
      pipNodes[i].classList.toggle('found', i < foundCount);
    }

    // Timer gauge + urgency classes
    const pct = Math.max(0, Math.min(100, (state.timeLeft / state.timeLimit) * 100));
    els.timerFill.style.width = `${pct.toFixed(1)}%`;
    els.timerReadout.textContent = formatTime(state.timeLeft);
    els.timerWrap.classList.toggle('urgent', state.timeLeft <= RULES.urgencyThresholdSec && state.phase === 'playing');
    els.timerWrap.classList.toggle(
      'warning',
      state.timeLeft > RULES.urgencyThresholdSec && state.timeLeft <= RULES.warningThresholdSec && state.phase === 'playing'
    );

    // Score, streak & controls
    els.score.textContent = state.score.toLocaleString('en-US');
    const shownStreak = Math.max(1, state.streak);
    els.streak.textContent = `STREAK ×${shownStreak}`;
    els.streak.classList.toggle('hot', state.streak >= 2);

    els.hints.textContent = String(state.hintsLeft);
    els.btnHint.disabled = state.hintsLeft <= 0 || state.phase !== 'playing';
    els.btnHint.classList.toggle('active', Boolean(state.activeHint));
    els.btnLoupe.classList.toggle('active', engine.isLoupeVisible());
    els.btnAudio.textContent = audio.isMuted() ? '✕' : '♪';

    els.atlasProgress.textContent = `ATLAS: ${engine.getAtlasFoundCount()} / ${TOTAL_ATLAS_DIFFS} WONDERS`;
    els.lastFind.textContent = state.lastEventText;

    // Update chapter tabs active/cleared state
    for (const tab of els.chapterTabs.children) {
      const idx = Number(tab.dataset.chapterIndex);
      const tabCh = CHAPTERS[idx];
      tab.classList.toggle('current', idx === state.chapterIndex);
      tab.classList.toggle('cleared', state.clearedChapters.has(tabCh.id));
    }

    renderModal(state);
  }

  rebuildChapterTabs();
  sync();

  return { sync };
}
