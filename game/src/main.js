// Lantern & Lens v2 Main Entrypoint.
// Ordered clean ES module imports so every core subsystem appears clearly in the dossier outline.

import { VIEWPORT_H, VIEWPORT_W } from './config.js';
import { createProceduralAudio } from './audio/proceduralFoleySynth.js';
import { composeStageFrame } from './render/stageComposer.js';
import { createHudController } from './ui/hudController.js';
import { bindPointerAndKeyboard } from './input/pointerAndKeyboard.js';
import { applyShowcaseShotIfRequested, attachVerificationBridge } from './shots/showcasePresets.js';
import { createSpotGameEngine } from './diff/spotHitResolver.js';

const stageFrame = document.getElementById('stage-frame');
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const audio = createProceduralAudio();
const engine = createSpotGameEngine(audio);

function renderNow() {
  composeStageFrame(ctx, engine.state, engine);
}

function selectChapter(index) {
  engine.loadChapter(index, { preserveScore: true });
  hud.sync();
  renderNow();
}

const hud = createHudController(engine, audio, selectChapter);
bindPointerAndKeyboard(canvas, engine, audio, hud, selectChapter);

function fitStageToViewport() {
  const scale = Math.min(window.innerWidth / VIEWPORT_W, window.innerHeight / VIEWPORT_H);
  stageFrame.style.transform = `scale(${scale.toFixed(4)})`;
}

window.addEventListener('resize', fitStageToViewport);
fitStageToViewport();

attachVerificationBridge(engine, hud, audio, renderNow);

const isFrozenShot = applyShowcaseShotIfRequested(engine, hud);
renderNow();

if (!isFrozenShot) {
  let prev = performance.now();
  let hudAccum = 0;
  function loop(now) {
    const dt = (now - prev) / 1000;
    prev = now;
    engine.step(dt);
    renderNow();
    hudAccum += dt;
    if (hudAccum >= 0.1) {
      hudAccum = 0;
      hud.sync();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
