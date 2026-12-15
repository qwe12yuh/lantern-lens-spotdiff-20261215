// Mouse & full keyboard controls: Click/Space inspect, Right-Click/L Loupe, H Hint, P Pause, M Audio, R Restart.

import { STAGE_H, STAGE_W } from '../config.js';

export function bindPointerAndKeyboard(canvas, engine, audio, hud, onSelectChapter) {
  function getStagePoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * STAGE_W,
      y: ((clientY - rect.top) / rect.height) * STAGE_H,
    };
  }

  canvas.addEventListener('pointermove', (e) => {
    const pt = getStagePoint(e.clientX, e.clientY);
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
    if (engine.state.phase === 'paused') {
      engine.togglePause();
      hud.sync();
      return;
    }
    if (e.button === 2) {
      engine.state.loupeHeld = true;
      audio.playLoupeToggle(true);
      hud.sync();
      return;
    }
    if (e.button !== 0) return;

    const pt = getStagePoint(e.clientX, e.clientY);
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
    } else if (e.code === 'KeyP') {
      engine.togglePause();
      hud.sync();
    } else if (e.code === 'KeyM') {
      audio.toggleMute();
      hud.sync();
    } else if (e.code === 'KeyR') {
      engine.loadChapter(engine.state.chapterIndex, { preserveScore: true });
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
    } else if (e.code >= 'Digit1' && e.code <= 'Digit9') {
      onSelectChapter(Number(e.code.slice(5)) - 1);
    } else if (e.code === 'Digit0') {
      onSelectChapter(9);
    }
  });

  window.addEventListener('keyup', (e) => {
    engine.state.keysHeld.delete(e.code);
  });
}
