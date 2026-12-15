// Live 6-Forger Deduction Suspect Strip tucked cleanly into the bottom dossier bar.
// Displays all 6 mini Forger SVG portraits, live Tell-match pips (0/3..3/3), ruled-out cross-outs & 1-click Accuse!

import { portraitAt } from '../forgers/portraitEngraving.js';

function escapeHtml(str) {
  return String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function createForgerSuspectStrip(engine, onRefreshAll) {
  const container = document.getElementById('forger-suspect-strip');
  let lastKey = '';

  function update() {
    if (!container) return;
    const { state } = engine;
    const evals = engine.evaluateSuspects();
    const unmaskedId = state.dossier.verdictStatus === 'unmasked' ? state.dossier.trueCulpritId : null;

    const key = [
      state.chapter.id,
      state.foundIds.size,
      state.dossier.verdictStatus,
      evals.map((e) => `${e.forger.id}:${e.matchedCount}:${e.eliminated ? 1 : 0}`).join(','),
    ].join('|');
    if (key === lastKey) return;
    lastKey = key;

    const ready = evals.filter((row) => row.primeSuspect && row.matchedCount === 3);
    const prompt = !unmaskedId && ready.length === 1 ? ready[0] : null;
    const html = evals
      .map((row) => {
        const f = row.forger;
        const isUnmasked = unmaskedId === f.id;
        const shortName = f.epithet.replace(/^The /, '').split(' ').slice(-1)[0];
        const statusLabel = isUnmasked ? 'UNMASKED' : row.eliminated ? 'OUT' : `${row.matchedCount}/3`;
        return `
          <button
            type="button"
            class="suspect-chip ${isUnmasked ? 'unmasked' : ''} ${row.primeSuspect ? 'prime' : ''} ${row.eliminated ? 'eliminated' : ''}"
            data-suspect="${f.id}"
            title="Accuse ${escapeHtml(f.epithet)} (${escapeHtml(f.fullName)}) — ${row.matchedCount}/3 Tells matched"
          >
            <span class="suspect-avatar">${portraitAt(f, 'strip')}</span>
            <span class="suspect-info">
              <span class="suspect-name">${escapeHtml(shortName)}</span>
              <span class="suspect-match">${statusLabel}</span>
              ${row === prompt ? '<span class="accuse-tag">ACCUSE ▸</span>' : ''}
            </span>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `<span class="suspect-strip-label">FORGERS</span>${html}`;
  }

  if (container) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-suspect]');
      if (!btn) return;
      engine.accuseForger(btn.dataset.suspect);
      lastKey = '';
      onRefreshAll();
    });
  }

  return { update };
}
