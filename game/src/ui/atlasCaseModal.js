// Forger's Atlas & Case-Closed Verdict Modal: displays all 24 Chapters (288 Verified Slips),
// all 6 Illustrated Guild Forger Portraits with UNMASKED stamps, 4 Modes, 3 Tiers & 9,999 Daily Seeds.

import { getAllChapters } from '../atlas/chapterRegistry.js';
import { getTellFamily } from '../deduction/forensicTells.js';
import { PLATE_W } from '../config.js';
import { portraitAt } from '../forgers/portraitEngraving.js';
import {
  DIFFICULTY_ORDER,
  DIFFICULTY_TIERS,
  MODE_ORDER,
  PLAY_MODES,
} from '../modes/expeditionModes.js';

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

const wingNames = ['I', 'II', 'III', 'IV'];
const wingSize = 6;

function buildStats(stats) {
  return `<div class="kpi-grid">${stats.map(([value, label]) =>
    `<div class="kpi-box"><strong>${value}</strong><span>${label}</span></div>`
  ).join('')}</div>`;
}

function buildEvidence(entries) {
  const rows = entries.map(e =>
    `<li><b style="color:${e.color}">#${e.order} ${escapeHtml(e.symbol)}</b>${escapeHtml(e.caption)}</li>`
  ).join('');
  return `<ul class="recap">${rows || '<li>Spot a slip on either plate to start gathering evidence.</li>'}</ul>`;
}

export function createAtlasAndForgerModalController(engine, onRefreshAll) {
  const modal = document.getElementById('atlas-modal');
  const card = document.getElementById('atlas-card');
  const previews = new Map();
  let lastRenderKey = '';
  let activeWing = 0;
  let lastChapter = null;

  function buildVerdictPane(state, summary, atlas) {
    const ch = state.chapter;
    const finished = ['chapterComplete', 'atlasComplete', 'timeUp'].includes(state.phase);
    const timeUp = state.phase === 'timeUp';
    const closed = state.dossier.verdictStatus === 'unmasked';
    const title = timeUp ? 'Oil Wick Burned Out' : state.phase === 'atlasComplete'
      ? "Forger’s Atlas Sealed" : finished ? `Chapter ${ch.roman} Cleared` : `Chapter ${ch.roman} · Field Notes`;
    const mode = engine.getActiveMode();
    const stats = finished ? [
      [`${summary.found}/${summary.total}`, 'Slips'],
      [timeUp ? '—' : summary.stars === 3 && !summary.mistakes && closed && !state.dossier.wrongAccusations
        ? 'S' : ['—','C','B','A'][summary.stars], 'Grade'],
      [state.score.toLocaleString(), 'Score'],
      [summary.mistakes || 'Zero', summary.mistakes === 1 ? 'Miss' : 'Misses'],
    ] : [
      [`${atlas.foundSlips}/${atlas.totalSlips}`, 'Slips'],
      [atlas.clearedCount, 'Cleared'], [atlas.unmaskedCount, 'Unmasked'],
      [state.score.toLocaleString(), 'Score'],
    ];

    const culprit = closed && engine.getForgerById(ch.culpritId);
    const evidence = buildEvidence(finished ? summary.recap : state.discoveryLog.recent(4));
    const portrait = culprit ? `
      <div class="verdict-portrait">${portraitAt(culprit, 'verdict')}
        <span class="wax-seal">${scalesIcon}</span>
      </div>` : '';
    const verdict = culprit ? `
      <div class="verdict-stamp">UNMASKED · CASE CLOSED</div>
      <h3>${escapeHtml(culprit.epithet)}</h3>
      <p>${escapeHtml(culprit.fullName)} · +${state.dossier.verdictBonus} verdict bonus</p>` : `
      <h3>${state.dossier.verdictStatus === 'wrongAccusation' ? 'Wrong suspect' : 'Case open'}</h3>
      <p>Match the evidence to a signature, then select a portrait to accuse.</p>`;
    const actions = finished ? `
      ${!timeUp && summary.hasNextChapter ? '<button class="btn-primary" data-action="next">Next Plate →</button>' : ''}
      <button data-action="replay">${timeUp ? 'Relight Wick' : 'Replay Plate'}</button>
      <button data-action="close">Inspect Board</button>` : `
      <button class="btn-primary" data-action="close">Resume Study</button>
      <button data-action="replay">Restart Plate</button>`;

    return `<section class="modal-verdict-pane">
      <div class="verdict-kicker">${escapeHtml(mode.id === 'daily' ? state.dailyCaseCode : mode.label)} · ${engine.getActiveDifficulty().label}</div>
      <div class="verdict-banner">
        ${portrait}
        <div class="verdict-copy">
          <h2>${title}</h2>
          <div class="verdict-sub">${escapeHtml(ch.title)}</div>
          ${verdict}
        </div>
      </div>
      ${buildStats(stats)}
      <div class="verdict-actions">${actions}<button data-action="evidence" aria-expanded="false">Evidence</button></div>
      <div class="case-notes" hidden>
        <h3>Forensic Evidence</h3>
        ${finished ? `<p>${summary.accuracy}% accuracy · +${summary.timeBonus} oil · ${summary.stars}/3 stars</p>` : ''}
        ${evidence}
        ${culprit ? `<em>${escapeHtml(culprit.verdictQuote)}</em>` : ''}
      </div>
    </section>`;
  }

  function buildForgersRow(state) {
    const closed = state.dossier.verdictStatus === 'unmasked';
    const cards = engine.evaluateSuspects().map(row => {
      const f = row.forger;
      const caught = closed && state.dossier.trueCulpritId === f.id;
      const pills = f.tells.map(tid => {
        const t = getTellFamily(tid);
        return `<span class="forger-tell-dot ${row.matchedTells.includes(tid) ? 'hit' : ''}" title="${escapeHtml(t.label)}" style="--tell-c:${t.color}">${escapeHtml(t.symbol)}</span>`;
      }).join('');
      const status = caught ? 'Unmasked' : row.eliminated ? 'Ruled out' : 'Accuse';
      const name = f.epithet.split(' ').at(-1);
      const count = state.dossier.forgerUnmaskCounts.get(f.id) || 0;
      return `<button class="forger-card ${caught ? 'unmasked' : row.eliminated ? 'cleared' : row.primeSuspect ? 'prime' : ''}"
        data-accuse="${f.id}" ${closed ? 'disabled' : ''} title="${status} · ${escapeHtml(f.epithet)} · ${escapeHtml(f.fullName)} · Caught ×${count}">
        <div class="forger-portrait">${portraitAt(f, 'atlas')}</div>
        <strong>${escapeHtml(name)}</strong>
        <span class="forger-status">${status}</span>
        ${closed ? '' : `<div class="forger-tells">${pills}<b>${row.matchedCount}/${row.totalRequired}</b></div>`}
      </button>`;
    });
    return `<div class="atlas-head-row">
      <h2>Guild of Forgers</h2>
      <span>${closed ? 'Six dossiers · Verdict sealed' : 'Accuse a suspect · +450 bold / +300 after clearing'}</span>
    </div><div class="forger-grid">${cards.join('')}</div>`;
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

  function buildFolio(state, atlas) {
    const chapters = getAllChapters();
    const start = activeWing * wingSize;
    const tabs = wingNames.map((name, i) => {
      const group = chapters.slice(i * wingSize, (i+1) * wingSize);
      const cleared = group.filter(ch => state.clearedChapters.has(ch.id)).length;
      return `<button data-wing="${i}" aria-pressed="${i === activeWing}">Wing ${name} <span>${cleared}/${group.length}</span></button>`;
    });
    const tiles = chapters.slice(start, start+wingSize).map((ch, i) => {
      const found = state.atlasFoundByChapter.get(ch.id)?.size ?? 0;
      const cleared = state.clearedChapters.has(ch.id);
      const stars = state.chapterStars.get(ch.id) || 0;
      const unmasked = state.dossier.unmaskedChapters.has(ch.id);
      return `<button class="chapter-tile" data-chapter="${start+i}" aria-current="${ch === state.chapter}"
          title="${escapeHtml(ch.paletteName)} · ${stars}/3 stars${unmasked ? ' · Unmasked' : ''}">
        <div class="tile-scene"><span class="tile-roman${ch.roman.length >= 4 ? ' long' : ''}">${ch.roman}</span>
          ${cleared ? '<span class="wax-seal" aria-label="Cleared">✓</span>' : ''}
        </div>
        <strong>${escapeHtml(ch.title)}</strong>
        <div class="tile-progress"><span style="--progress:${100*found/ch.diffs.length}%"></span>${found}/${ch.diffs.length}</div>
      </button>`;
    });
    return `<section class="atlas-folio">
      <div class="wing-strip"><h2>The Forger’s Atlas</h2>${tabs.join('')}</div>
      <div class="chapter-grid">${tiles.join('')}</div>
      <div class="atlas-ribbon">${atlas.chapterCount} ILLUSTRATED CHAPTERS · ${atlas.totalSlips} PIXEL-VERIFIED SLIPS · ${MODE_ORDER.length} EXPEDITION MODES · 9,999 DAILY SEEDS</div>
    </section>`;
  }

  // Paint a small original-plate landscape once per chapter, without baking full comparison pairs.
  function mountPreviews() {
    for (const tile of card.querySelectorAll('[data-chapter]')) {
      const ch = engine.chapters[Number(tile.dataset.chapter)];
      if (!previews.has(ch)) {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 164;
        const ctx = canvas.getContext('2d');
        ctx.scale(canvas.width / PLATE_W, canvas.width / PLATE_W);
        ctx.translate(0, -67);
        ch.render(ctx, false);
        previews.set(ch, canvas);
      }
      tile.querySelector('.tile-scene').prepend(previews.get(ch));
    }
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

    if (!lastRenderKey || lastChapter !== state.chapter) {
      activeWing = Math.floor(state.chapterIndex / wingSize);
      lastChapter = state.chapter;
    }
    const atlasSummary = engine.getAtlasSummary();
    const renderKey = [
      activeWing,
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
          ${buildForgersRow(state)}
          ${buildModesAndSeedRow(state)}
        </div>
        ${buildFolio(state, atlasSummary)}
      </div>
    `;
    mountPreviews();
  }

  card.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-wing]');
    if (tab) {
      activeWing = Number(tab.dataset.wing);
      render();
      card.querySelector('[aria-pressed="true"]').focus();
      return;
    }
    const actionBtn = e.target.closest('[data-action]');
    if (actionBtn) {
      const act = actionBtn.dataset.action;
      if (act === 'evidence') {
        const notes = card.querySelector('.case-notes');
        notes.hidden = !notes.hidden;
        actionBtn.textContent = notes.hidden ? 'Evidence' : 'Verdict';
        actionBtn.setAttribute('aria-expanded', String(!notes.hidden));
        return;
      }
      if (act === 'next') engine.advanceToNextChapter();
      else if (act === 'replay') engine.loadChapter(engine.state.chapterIndex, { preserveScore: true });
      else if (act === 'close') {
        engine.toggleAtlas(false);
        if (['chapterComplete', 'atlasComplete', 'timeUp'].includes(engine.state.phase)) {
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
