// Forger's Atlas & Case-Closed Verdict Modal: displays all 20 Chapters (240 Verified Slips),
// all 6 Illustrated Guild Forger Portraits with UNMASKED stamps, 4 Modes, 3 Tiers & 9,999 Daily Seeds.

import {
  DIFFICULTY_ORDER,
  DIFFICULTY_TIERS,
  MODE_ORDER,
  PLAY_MODES,
} from '../systems/fourModesAnd9999DailySeeds.js';
import { portraitAt } from '../forgers/portraitEngraving.js';
import { getAllForgers } from '../systems/sixForgersDeductionDossier.js';
import { getTellFamily } from '../systems/twelveForgeryTellFamilies.js';
import { getAllChapters } from '../systems/twentyChaptersAnd240Slips.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const scalesIcon = `<svg viewBox="0 0 20 18" width="1.15em" height="1em" aria-hidden="true">
  <path d="M10 1V16M4 16H16M2 4H18M5 4L1.5 11Q5 15 8.5 11ZM15 4L11.5 11Q15 15 18.5 11Z"
    stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`;

function renderStars(count) {
  let out = '';
  for (let i = 1; i <= 3; i++) {
    out += `<span class="star ${i <= count ? 'lit' : ''}">★</span>`;
  }
  return out;
}

export function createAtlasAndForgerModalController(engine, onRefreshAll) {
  const modal = document.getElementById('atlas-modal');
  const card = document.getElementById('atlas-card');
  let lastRenderKey = '';

  function buildVerdictPane(state, summary, atlasSummary) {
    const isComplete = state.phase === 'chapterComplete' || state.phase === 'atlasComplete';
    const isTimeUp = state.phase === 'timeUp';
    const culprit = summary ? summary.culprit : engine.getForgerById(state.chapter.culpritId);
    const unmasked = state.dossier.verdictStatus === 'unmasked';

    if (isComplete || isTimeUp) {
      const title =
        state.phase === 'atlasComplete'
          ? "Grand Forger's Atlas Sealed!"
          : isTimeUp
          ? 'Oil Wick Burned Out'
          : `Chapter ${summary.chapter.roman} Cleared`;
      const subtitle = isTimeUp
        ? `${summary.found} / ${summary.total} slips verified in ${summary.chapter.title}`
        : `${summary.chapter.title} · ${summary.chapter.paletteName}`;

      const verdictHtml =
        unmasked && culprit
          ? `<div class="verdict-card unmasked">
              <div class="verdict-portrait">${portraitAt(culprit, 'verdict')}</div>
              <div class="verdict-copy">
                <div class="verdict-stamp">UNMASKED</div>
                <div class="verdict-name">${escapeHtml(culprit.epithet)}</div>
                <div class="verdict-alias">${escapeHtml(culprit.fullName)} · +${state.dossier.verdictBonus} Verdict Bonus</div>
                <div class="verdict-quote">${escapeHtml(culprit.verdictQuote)}</div>
              </div>
            </div>`
          : `<div class="verdict-card open-case">
              <div class="verdict-open-title">${scalesIcon} Case Still Open — Accuse a Suspect!</div>
              <div class="verdict-open-sub">Click any matching Forger portrait on the right to stamp their Case Closed for +300 Bonus.</div>
            </div>`;

      const recapHtml = (summary.recap || [])
        .map(
          (e) =>
            `<li><span class="recap-num" style="border-color:${e.color}">#${e.order}</span><span class="recap-tell" style="color:${e.color}">${escapeHtml(e.symbol)}</span><span>${escapeHtml(e.caption)}</span></li>`
        )
        .join('');

      return `
        <div class="modal-verdict-pane">
          <div class="verdict-kicker">${escapeHtml(summary.mode.fullTitle.toUpperCase())} · ${escapeHtml(summary.difficulty.label.toUpperCase())}${summary.mode.id === 'daily' ? ` · ${escapeHtml(state.dailyCaseCode)}` : ''}</div>
          <h2 class="verdict-title">${escapeHtml(title)}</h2>
          <p class="verdict-sub">${escapeHtml(subtitle)}</p>
          <div class="verdict-stars">${renderStars(summary.stars)}</div>
          ${verdictHtml}
          <div class="kpi-grid">
            <div class="kpi-box"><span class="kpi-label">Accuracy</span><span class="kpi-val">${summary.accuracy}%</span></div>
            <div class="kpi-box"><span class="kpi-label">Mistakes</span><span class="kpi-val">${summary.mistakes}</span></div>
            <div class="kpi-box"><span class="kpi-label">Oil Bonus</span><span class="kpi-val">+${summary.timeBonus}</span></div>
            <div class="kpi-box"><span class="kpi-label">Atlas Slips</span><span class="kpi-val">${atlasSummary.foundSlips}/${atlasSummary.totalSlips}</span></div>
          </div>
          ${recapHtml ? `<div class="recap-box"><div class="recap-head">Forensic Evidence Recap</div><ul>${recapHtml}</ul></div>` : ''}
          <div class="verdict-actions">
            ${
              !isTimeUp && summary.hasNextChapter
                ? `<button type="button" class="btn-primary" data-action="next">Next Plate →</button>`
                : ''
            }
            <button type="button" class="btn-secondary" data-action="replay">${isTimeUp ? 'Relight Wick' : 'Replay Plate'}</button>
            <button type="button" class="btn-ghost" data-action="close">Inspect Board</button>
          </div>
        </div>
      `;
    }

    const activeCh = state.chapter;
    const recent = state.discoveryLog.recent(4);
    const recentHtml = recent.length
      ? recent
          .map(
            (e) =>
              `<li><span class="recap-num" style="border-color:${e.color}">#${e.order}</span><span class="recap-tell" style="color:${e.color}">${escapeHtml(e.symbol)}</span><span>${escapeHtml(e.caption)}</span></li>`
          )
          .join('')
      : `<li class="recap-empty">Spot anomalies on Plate A or B to pin Tells and narrow the 6 Guild Forgers.</li>`;

    return `
      <div class="modal-verdict-pane">
        <div class="verdict-kicker">THE FORGER'S ATLAS · ${atlasSummary.chapterCount} CHAPTERS · ${atlasSummary.totalSlips} VERIFIED SLIPS</div>
        <h2 class="verdict-title">Ch. ${escapeHtml(activeCh.roman)} · ${escapeHtml(activeCh.title)}</h2>
        <p class="verdict-sub">${escapeHtml(activeCh.subtitle)}</p>
        <div class="kpi-grid">
          <div class="kpi-box"><span class="kpi-label">Atlas Found</span><span class="kpi-val">${atlasSummary.foundSlips}/${atlasSummary.totalSlips}</span></div>
          <div class="kpi-box"><span class="kpi-label">Cleared</span><span class="kpi-val">${atlasSummary.clearedCount}/${atlasSummary.chapterCount}</span></div>
          <div class="kpi-box"><span class="kpi-label">Unmasked</span><span class="kpi-val">${atlasSummary.unmaskedCount}/${atlasSummary.chapterCount}</span></div>
          <div class="kpi-box"><span class="kpi-label">Score</span><span class="kpi-val">${state.score.toLocaleString()}</span></div>
        </div>
        <div class="recap-box">
          <div class="recap-head">Active Plate Evidence (${state.foundIds.size}/${activeCh.diffs.length})</div>
          <ul>${recentHtml}</ul>
        </div>
        <div class="verdict-actions">
          <button type="button" class="btn-primary" data-action="close">Resume Study</button>
          <button type="button" class="btn-secondary" data-action="replay">Restart Plate</button>
        </div>
      </div>
    `;
  }

  function buildForgersRow(state) {
    const evals = engine.evaluateSuspects();
    const unmaskedId = state.dossier.verdictStatus === 'unmasked' ? state.dossier.trueCulpritId : null;
    const allForgers = getAllForgers();
    const cards = (evals.length ? evals : allForgers.map((forger) => ({ forger, matchedCount: 0, totalRequired: 3, matchedTells: [], eliminated: false, primeSuspect: false }))).map((row) => {
      const f = row.forger;
      const isCulprit = unmaskedId === f.id;
      const unmaskedCount = state.dossier.forgerUnmaskCounts.get(f.id) || 0;
      const tellPills = f.tells
        .map((tid) => {
          const t = getTellFamily(tid);
          const matched = row.matchedTells.includes(tid);
          return `<span class="forger-tell-dot ${matched ? 'hit' : ''}" title="${escapeHtml(t.label)}" style="--tell-c:${t.color}">${escapeHtml(t.symbol)}</span>`;
        })
        .join('');
      return `
        <button type="button" class="forger-card ${isCulprit ? 'unmasked' : ''} ${row.primeSuspect ? 'prime' : ''} ${row.eliminated ? 'cleared' : ''}" data-accuse="${f.id}" title="Accuse ${escapeHtml(f.epithet)} (${escapeHtml(f.fullName)})">
          <div class="forger-portrait">${portraitAt(f, 'atlas')}${isCulprit ? `<span class="forger-wax-stamp">UNMASKED</span>` : ''}</div>
          <div class="forger-meta">
            <div class="forger-epithet">${escapeHtml(f.epithet.replace(/^The /, ''))}</div>
            <div class="forger-tells">${tellPills}<span class="forger-score">${isCulprit ? '3/3' : unmaskedId ? 'OUT' : `${row.matchedCount}/${row.totalRequired}`}</span></div>
            <div class="forger-foot">${isCulprit ? 'Case Closed' : unmaskedCount > 0 ? `Caught ×${unmaskedCount}` : row.eliminated ? 'Ruled Out' : 'Accuse'}</div>
          </div>
        </button>
      `;
    });

    return `
      <div class="atlas-section">
        <div class="atlas-head-row">
          <span class="atlas-section-title">6 Guild Forgers · Forensic Tell Signatures</span>
          <span class="atlas-section-hint">Click a suspect portrait to Accuse (+450 Bold / +300 Case Closed)</span>
        </div>
        <div class="forger-grid">${cards.join('')}</div>
      </div>
    `;
  }

  function buildModesAndSeedRow(state) {
    const modeButtons = MODE_ORDER.map((id) => {
      const m = PLAY_MODES[id];
      const active = state.modeId === id;
      return `<button type="button" class="mode-pill ${active ? 'active' : ''}" data-mode="${id}">
        <span class="mode-name">${escapeHtml(m.label)}</span>
        <span class="mode-tag">${escapeHtml(id === 'daily' ? state.dailyCaseCode : m.badge)}</span>
      </button>`;
    }).join('');

    const tierButtons = DIFFICULTY_ORDER.map((id) => {
      const t = DIFFICULTY_TIERS[id];
      return `<button type="button" class="tier-pill ${state.difficultyId === id ? 'active' : ''}" data-tier="${id}" title="${escapeHtml(t.summary)}">${escapeHtml(t.label)}</button>`;
    }).join('');

    return `
      <div class="modes-seed-bar">
        <div class="mode-strip">${modeButtons}</div>
        <div class="tier-seed-strip">
          <div class="tier-group">${tierButtons}</div>
          <div class="seed-picker" aria-label="Daily Case Seed 1 to 9999">
            <span class="seed-label">SEED #</span>
            <input id="daily-seed-input" class="seed-input" type="number" min="1" max="9999" value="${state.dailySeed}" />
            <button type="button" class="seed-btn" data-seed-action="random" title="Random Seed #1–9999"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" style="display:block"><rect x="1" y="1" width="14" height="14" rx="3" stroke="currentColor" fill="none"/><path d="M5 5h.1M11 5h.1M8 8h.1M5 11h.1M11 11h.1" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>
            <button type="button" class="seed-btn load" data-seed-action="load">Load</button>
          </div>
        </div>
      </div>
    `;
  }

  function buildTwentyChapterGrid(state) {
    const chapters = getAllChapters();
    const tiles = chapters
      .map((ch, idx) => {
        const foundCount = state.atlasFoundByChapter.get(ch.id)?.size ?? 0;
        const cleared = state.clearedChapters.has(ch.id);
        const unmasked = state.dossier.unmaskedChapters.has(ch.id);
        const stars = state.chapterStars.get(ch.id) || 0;
        const isCurrent = idx === state.chapterIndex;
        return `
          <button type="button" class="chapter-tile ${isCurrent ? 'current' : ''} ${cleared ? 'cleared' : ''}" data-chapter="${idx}" style="--ch-accent:${ch.paletteAccent}">
            <div class="tile-top">
              <span class="tile-roman">${escapeHtml(ch.roman)}</span>
              <span class="tile-progress">${foundCount}/${ch.diffs.length}${unmasked ? ' ' + scalesIcon : ''}</span>
            </div>
            <div class="tile-name">${escapeHtml(ch.title)}</div>
            <div class="tile-foot">
              <span class="tile-swatch"></span>
              <span class="tile-stars">${stars > 0 ? '★'.repeat(stars) : escapeHtml(ch.paletteName.split(' ')[0])}</span>
            </div>
          </button>
        `;
      })
      .join('');

    return `
      <div class="atlas-section">
        <div class="atlas-head-row">
          <span class="atlas-section-title">20-Chapter Exhibition Atlas · 240 Verified Slips</span>
          <span class="atlas-section-hint">Zero-drift pixel verified across 20 palettes</span>
        </div>
        <div class="chapter-grid-20">${tiles}</div>
      </div>
    `;
  }

  function render() {
    const { state } = engine;
    const shouldShow =
      state.atlasOpen ||
      state.phase === 'chapterComplete' ||
      state.phase === 'atlasComplete' ||
      state.phase === 'timeUp';

    modal.classList.toggle('hidden', !shouldShow);
    if (!shouldShow) {
      lastRenderKey = '';
      return;
    }

    const atlasSummary = engine.getAtlasSummary();
    const renderKey = [
      state.phase,
      state.atlasOpen,
      state.modeId,
      state.difficultyId,
      state.dailySeed,
      state.chapterIndex,
      state.foundIds.size,
      state.dossier.verdictStatus,
      state.dossier.wrongAccusations,
      atlasSummary.foundSlips,
      atlasSummary.clearedCount,
      atlasSummary.unmaskedCount,
    ].join('|');

    if (renderKey === lastRenderKey) return;
    lastRenderKey = renderKey;

    card.innerHTML = `
      <div class="atlas-layout">
        ${buildVerdictPane(state, state.lastCompletionSummary, atlasSummary)}
        <div class="atlas-explorer-pane">
          ${buildModesAndSeedRow(state)}
          ${buildForgersRow(state)}
          ${buildTwentyChapterGrid(state)}
        </div>
      </div>
    `;
  }

  card.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'next') engine.advanceToNextChapter();
      else if (act === 'replay') engine.loadChapter(engine.state.chapterIndex, { preserveScore: true });
      else if (act === 'close') {
        engine.toggleAtlas(false);
        if (engine.state.phase === 'chapterComplete' || engine.state.phase === 'timeUp') {
          engine.state.phase = 'playing';
        }
      }
      lastRenderKey = '';
      onRefreshAll();
      return;
    }

    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) {
      engine.setMode(modeBtn.dataset.mode);
      engine.toggleAtlas(true);
      lastRenderKey = '';
      onRefreshAll();
      return;
    }

    const tierBtn = e.target.closest('[data-tier]');
    if (tierBtn) {
      engine.setDifficulty(tierBtn.dataset.tier);
      engine.toggleAtlas(true);
      lastRenderKey = '';
      onRefreshAll();
      return;
    }

    const accuseBtn = e.target.closest('[data-accuse]');
    if (accuseBtn) {
      engine.accuseForger(accuseBtn.dataset.accuse);
      lastRenderKey = '';
      onRefreshAll();
      return;
    }

    const chBtn = e.target.closest('[data-chapter]');
    if (chBtn) {
      engine.loadChapter(Number(chBtn.dataset.chapter), { preserveScore: true });
      lastRenderKey = '';
      onRefreshAll();
    }
  });

  return {
    render,
    invalidate() {
      lastRenderKey = '';
    },
  };
}
