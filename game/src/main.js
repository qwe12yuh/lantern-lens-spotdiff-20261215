// Main entrypoint for Lantern & Lens: Atlas of Hidden Wonders.
// Wires responsive 1280x720 scaling, pointer & keyboard input, game loop, and verification bridge.

import { STAGE_H, STAGE_W, VIEWPORT_H, VIEWPORT_W } from './config.js';
import { createAudioEngine } from './audio.js';
import { renderStage } from './renderer.js';
import { createHudController } from './hud.js';
import { applyShotPresetIfRequested, attachVerificationBridge } from './shots.js';
import { createGameEngine } from './diffEngine.js';

const stageFrame = document.getElementById('stage-frame');
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const audio = createAudioEngine();
const engine = createGameEngine(audio);

function selectChapter(index) {
  engine.loadChapter(index, true);
  hud.sync();
  renderNow();
}

const hud = createHudController(engine, audio, selectChapter);

function fitStageToViewport() {
  const scale = Math.min(window.innerWidth / VIEWPORT_W, window.innerHeight / VIEWPORT_H);
  stageFrame.style.transform = `scale(${scale.toFixed(4)})`;
}

function getCanvasPoint(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_W,
    y: ((clientY - rect.top) / rect.height) * STAGE_H,
  };
}

function renderNow() {
  renderStage(ctx, engine.state, engine);
}

// Pointer input (click either panel, right-click hold for Dual Loupe)
canvas.addEventListener('pointermove', (e) => {
  const pt = getCanvasPoint(e.clientX, e.clientY);
  const mapped = engine.mapStageToPlate(pt.x, pt.y);
  if (mapped) {
    engine.state.pointer.inside = true;
    engine.state.pointer.panel = mapped.panel;
    engine.state.pointer.plateX = mapped.x;
    engine.state.pointer.plateY = mapped.y;
    engine.state.keyboardCursor.x = mapped.x;
    engine.state.keyboardCursor.y = mapped.y;
    engine.state.keyboardCursor.active = false;
  } else {
    engine.state.pointer.inside = false;
  }
});

canvas.addEventListener('pointerdown', (e) => {
  audio.unlock();
  canvas.focus({ preventScroll: true });
  if (e.button === 2) {
    engine.state.loupeHeld = true;
    audio.playLoupeToggle(true);
    hud.sync();
    return;
  }
  if (e.button !== 0) return;

  const pt = getCanvasPoint(e.clientX, e.clientY);
  const mapped = engine.mapStageToPlate(pt.x, pt.y);
  if (!mapped) return;

  engine.state.pointer.plateX = mapped.x;
  engine.state.pointer.plateY = mapped.y;
  engine.inspectPlatePoint(mapped.x, mapped.y, mapped.panel);
  hud.sync();
});

window.addEventListener('pointerup', (e) => {
  if (e.button === 2 && engine.state.loupeHeld) {
    engine.state.loupeHeld = false;
    audio.playLoupeToggle(false);
    hud.sync();
  }
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// Full keyboard controls: Arrows/WASD cursor + Space/Enter inspect + H hint + L loupe + M mute + R restart + 1-5 chapters
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  audio.unlock();
  engine.state.keysHeld.add(e.code);

  if (e.repeat) return;

  if (e.code === 'KeyH') {
    engine.triggerHint();
    hud.sync();
  } else if (e.code === 'KeyL') {
    engine.toggleLoupe();
    hud.sync();
  } else if (e.code === 'KeyM') {
    audio.toggleMute();
    hud.sync();
  } else if (e.code === 'KeyR') {
    engine.loadChapter(engine.state.chapterIndex, true);
    hud.sync();
  } else if (e.code === 'Tab' || e.code === 'Escape') {
    e.preventDefault();
    engine.toggleAtlas(e.code === 'Escape' ? false : undefined);
    hud.sync();
  } else if (e.code === 'Space' || e.code === 'Enter') {
    if (engine.state.phase === 'playing' && !engine.state.atlasOpen) {
      engine.state.keyboardCursor.active = true;
      engine.inspectPlatePoint(engine.state.keyboardCursor.x, engine.state.keyboardCursor.y, 'left');
      hud.sync();
    }
  } else if (e.code >= 'Digit1' && e.code <= 'Digit5') {
    const idx = Number(e.code.slice(5)) - 1;
    selectChapter(idx);
  }
});

window.addEventListener('keyup', (e) => {
  engine.state.keysHeld.delete(e.code);
});

window.addEventListener('resize', fitStageToViewport);
fitStageToViewport();

attachVerificationBridge(engine, hud, audio, renderNow);

// If deterministic showcase shot is requested, freeze on that exact rich frame
const isFrozenShot = applyShotPresetIfRequested(engine, hud);
renderNow();

if (!isFrozenShot) {
  let prev = performance.now();
  let hudAccum = 0;
  function frame(now) {
    const dt = (now - prev) / 1000;
    prev = now;
    engine.step(dt);
    renderNow();
    hudAccum += dt;
    if (hudAccum >= 0.1) {
      hudAccum = 0;
      hud.sync();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
