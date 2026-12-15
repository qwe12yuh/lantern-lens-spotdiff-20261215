// Daily Case #1–9999 Seed Selector Wiring inside the Forger's Atlas modal.

import { RULES } from '../config.js';
import { clampDailySeed } from '../systems/fourModesAnd9999DailySeeds.js';

export function attachDailySeedControls(engine, onRefreshAll) {
  const card = document.getElementById('atlas-card');
  if (!card) return;

  function applySeedFromInput() {
    const input = document.getElementById('daily-seed-input');
    if (!input) return;
    const clamped = clampDailySeed(input.value);
    input.value = String(clamped);
    engine.setDailySeed(clamped, true);
    engine.toggleAtlas(true);
    onRefreshAll();
  }

  card.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-seed-action]');
    if (!btn) return;
    const action = btn.dataset.seedAction;
    if (action === 'random') {
      const nextSeed = ((engine.state.dailySeed * 173 + 419) % RULES.maxDailySeed) + 1;
      engine.setDailySeed(nextSeed, true);
      engine.toggleAtlas(true);
      onRefreshAll();
    } else if (action === 'load') {
      applySeedFromInput();
    }
  });

  card.addEventListener('keydown', (e) => {
    if (e.target && e.target.id === 'daily-seed-input' && e.key === 'Enter') {
      e.preventDefault();
      applySeedFromInput();
    }
  });
}
