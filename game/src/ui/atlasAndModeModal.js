// Dual-column Chapter Complete (3-Star Accuracy + Recap) & 12-Chapter Expedition Atlas + 4 Modes Modal.

import { DIFFICULTY_ORDER, DIFFICULTY_TIERS } from '../modes/difficultyTiers.js';
import { GAME_MODES, MODE_ORDER } from '../modes/expeditionRushZenDaily.js';

export function createAtlasAndModeModal(engine, onSelectChapter, onSync) {
  const overlay = document.getElementById('modal-overlay');
  const eyebrowEl = document.getElementById('modal-eyebrow');
  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const starsEl = document.getElementById('modal-stars');
  const statsEl = document.getElementById('modal-stats');
  const recapEl = document.getElementById('modal-recap');
  const modeStripEl = document.getElementById('modal-modes');
  const diffStripEl = document.getElementById('modal-difficulties');
  const atlasGridEl = document.getElementById('modal-atlas-grid');
  const actionsEl = document.getElementById('modal-actions');

  let lastSig = '';

  function render() {
    const { state } = engine;
    const showAtlas = state.atlasOpen;
    const showEnd = !showAtlas && (state.phase === 'chapterComplete' || state.phase === 'timeUp' || state.phase === 'atlasComplete');
    const sig = showAtlas
      ? `atlas:${state.modeId}:${state.difficultyId}:${state.chapterIndex}:${engine.getAtlasFoundCount()}:${state.clearedChapters.size}`
      : showEnd
      ? `end:${state.phase}:${state.modeId}:${state.difficultyId}:${state.chapter.id}:${state.score}:${state.foundIds.size}`
      : 'none';

    if (sig === lastSig) return;
    lastSig = sig;

    if (sig === 'none') {
      overlay.classList.add('hidden');
      return;
    }

    overlay.classList.remove('hidden');
    const summary = state.lastCompletionSummary;
    const isTimeUp = state.phase === 'timeUp';

    // Left Summary Column
    if (showAtlas) {
      eyebrowEl.className = 'modal-eyebrow';
      eyebrowEl.textContent = `EXPEDITION ATLAS · 12 CHAPTERS · ${engine.getAtlasFoundCount()} / ${engine.totalAtlasDiffs} WONDERS`;
      titleEl.textContent = 'Lantern & Lens Atlas';
      subtitleEl.textContent = `${engine.getActiveMode().fullTitle} · ${engine.getActiveDifficulty().label} Tier (${engine.getActiveDifficulty().summary})`;
      starsEl.textContent = '◈ 120 HANDCRAFTED DIFFERENCES · 8 MUTATION FAMILIES ◈';
    } else {
      eyebrowEl.className = isTimeUp ? 'modal-eyebrow warn' : 'modal-eyebrow';
      eyebrowEl.textContent = isTimeUp
        ? `CHAPTER ${state.chapter.roman} · TIME EXPIRED`
        : state.phase === 'atlasComplete'
        ? 'GRAND ATLAS COMPLETE · ALL 12 CHAPTERS'
        : `CHAPTER ${state.chapter.roman} CLEARED · ${summary.mode.fullTitle.toUpperCase()}`;
      titleEl.textContent = state.chapter.title;
      subtitleEl.textContent = isTimeUp
        ? `Catalogued ${summary.found} of ${summary.total} differences before the lantern dimmed.`
        : 'Every art-integrated variation catalogued across both plates.';
      starsEl.textContent = isTimeUp ? '☆ ☆ ☆' : '★'.repeat(summary.stars) + '☆'.repeat(3 - summary.stars) + `  ${summary.stars}-STAR RATING`;
    }

    // Stat tiles
    statsEl.innerHTML = '';
    const tiles = showAtlas
      ? [
          { val: `${engine.getAtlasFoundCount()} / ${engine.totalAtlasDiffs}`, lbl: 'Atlas Wonders' },
          { val: `${state.clearedChapters.size} / 12`, lbl: 'Chapters Clear' },
          { val: state.score.toLocaleString('en-US'), lbl: 'Total Score' },
          { val: state.dailySeedLabel, lbl: 'Daily Seed' },
        ]
      : [
          { val: `${summary.found} / ${summary.total}`, lbl: 'Differences' },
          { val: `${summary.accuracy}%`, lbl: 'Accuracy' },
          { val: `${summary.mistakes}`, lbl: summary.mistakes === 1 ? 'Mistake' : 'Mistakes' },
          { val: `+${summary.timeBonus}`, lbl: 'Time Bonus' },
        ];
    for (const t of tiles) {
      const div = document.createElement('div');
      div.className = 'stat-tile';
      div.innerHTML = `<span class="stat-val">${t.val}</span><span class="stat-lbl">${t.lbl}</span>`;
      statsEl.appendChild(div);
    }

    // Narrated Finds Recap list
    recapEl.innerHTML = '';
    const recapEntries = showAtlas ? state.discoveryLog.recent(4) : summary.recap || [];
    if (recapEntries.length > 0) {
      recapEl.classList.remove('hidden');
      const heading = document.createElement('div');
      heading.className = 'recap-heading';
      heading.textContent = 'NARRATED DISCOVERY LOG RECAP';
      recapEl.appendChild(heading);
      for (const entry of recapEntries) {
        const row = document.createElement('div');
        row.className = 'recap-line';
        row.innerHTML = `<span class="recap-num">#${entry.order}</span> <span>“${entry.caption}”</span> <span class="recap-mut">${entry.mutationLabel}</span>`;
        recapEl.appendChild(row);
      }
    } else {
      recapEl.classList.add('hidden');
    }

    // 4 Playable Modes strip
    modeStripEl.innerHTML = '';
    for (const mid of MODE_ORDER) {
      const m = GAME_MODES[mid];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mode-pill${state.modeId === mid ? ' active' : ''}`;
      btn.dataset.mode = mid;
      btn.innerHTML = `<span>${m.label}</span><small>${m.badge}</small>`;
      btn.addEventListener('click', () => {
        engine.setMode(mid);
        onSync();
      });
      modeStripEl.appendChild(btn);
    }

    // 3 Difficulty Tiers strip
    diffStripEl.innerHTML = '';
    for (const did of DIFFICULTY_ORDER) {
      const d = DIFFICULTY_TIERS[did];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tier-pill${state.difficultyId === did ? ' active' : ''}`;
      btn.dataset.tier = did;
      btn.textContent = d.label;
      btn.title = d.summary;
      btn.addEventListener('click', () => {
        engine.setDifficulty(did);
        onSync();
      });
      diffStripEl.appendChild(btn);
    }

    // 12-Chapter Expedition Atlas Grid (3 cols × 4 rows — super crisp!)
    atlasGridEl.innerHTML = '';
    engine.chapters.forEach((ch, idx) => {
      const found = state.atlasFoundByChapter.get(ch.id)?.size ?? 0;
      const cleared = state.clearedChapters.has(ch.id);
      const st = state.chapterStars.get(ch.id) || 0;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `atlas-tile${idx === state.chapterIndex ? ' active' : ''}${cleared ? ' cleared' : ''}`;
      card.dataset.chapterId = ch.id;
      card.innerHTML = `
        <span class="tile-top">
          <span class="tile-swatch" style="background:${ch.paletteAccent}"></span>
          <span class="tile-roman">${ch.roman}</span>
          <span class="tile-count">${found}/${ch.diffs.length}</span>
        </span>
        <span class="tile-name">${ch.title}</span>
        <span class="tile-stars">${cleared ? '★'.repeat(st) + '☆'.repeat(3 - st) : ch.paletteName}</span>
      `;
      card.addEventListener('click', () => onSelectChapter(idx));
      atlasGridEl.appendChild(card);
    });

    // Modal action buttons
    actionsEl.innerHTML = '';
    if (showAtlas) {
      const resumeBtn = document.createElement('button');
      resumeBtn.type = 'button';
      resumeBtn.className = 'modal-btn primary';
      resumeBtn.textContent = 'RESUME STUDY';
      resumeBtn.addEventListener('click', () => {
        engine.toggleAtlas(false);
        onSync();
      });
      actionsEl.appendChild(resumeBtn);
    } else if (!isTimeUp && summary.hasNextChapter) {
      const nextCh = engine.chapters[summary.nextIndex];
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.id = 'btn-next-chapter';
      nextBtn.className = 'modal-btn primary';
      nextBtn.textContent = `NEXT: CHAPTER ${nextCh.roman} · ${nextCh.title}`;
      nextBtn.addEventListener('click', () => {
        engine.advanceToNextChapter();
        onSync();
      });
      actionsEl.appendChild(nextBtn);
    } else {
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.id = 'btn-replay-chapter';
      retryBtn.className = 'modal-btn primary';
      retryBtn.textContent = isTimeUp ? 'TRY CHAPTER AGAIN' : 'NEW EXPEDITION';
      retryBtn.addEventListener('click', () => {
        onSelectChapter(isTimeUp ? state.chapterIndex : 0);
      });
      actionsEl.appendChild(retryBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'modal-btn secondary';
    closeBtn.textContent = showAtlas ? 'RESTART CHAPTER' : 'REPLAY CHAPTER';
    closeBtn.addEventListener('click', () => {
      engine.loadChapter(state.chapterIndex, { preserveScore: true });
      onSync();
    });
    actionsEl.appendChild(closeBtn);
  }

  return { render };
}
