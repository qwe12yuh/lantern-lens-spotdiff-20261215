// Mouse, Touch & Keyboard Input Handler for twin-plate inspection, spectral loupe & shortcuts.

import { STAGE_H, STAGE_W } from '../config.js';

export function attachPointerAndKeyboardInput(canvas, engine, audio, onRefreshAll, shortcuts) {
  function clientToStage(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / Math.max(1, rect.width)) * STAGE_W,
      y: ((clientY - rect.top) / Math.max(1, rect.height)) * STAGE_H,
    };
  }

  function syncPointerFromClient(clientX, clientY) {
    const pt = clientToStage(clientX, clientY);
    const mapped = engine.mapStageToPlate(pt.x, pt.y);
    if (mapped) {
      engine.state.pointer.inside = true;
      engine.state.pointer.panel = mapped.panel;
      engine.state.pointer.plateX = mapped.x;
      engine.state.pointer.plateY = mapped.y;
      engine.state.keyboardCursor.active = false;
      return mapped;
    }
    engine.state.pointer.inside = false;
    return null;
  }

  canvas.addEventListener('pointermove', (e) => {
    syncPointerFromClient(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerleave', () => {
    engine.state.pointer.inside = false;
    engine.state.loupeHeld = false;
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock();
    const mapped = syncPointerFromClient(e.clientX, e.clientY);
    if (e.button === 2) {
      engine.state.loupeHeld = true;
      onRefreshAll();
      return;
    }
    if (e.button !== 0 || !mapped) return;
    engine.inspectPlatePoint(mapped.x, mapped.y, mapped.panel);
    onRefreshAll();
  });

  window.addEventListener('pointerup', (e) => {
    if (e.button === 2) {
      engine.state.loupeHeld = false;
      onRefreshAll();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    engine.state.keysHeld.add(e.code);
    if (shortcuts.handleKeyDown(e)) {
      onRefreshAll();
    }
  });

  window.addEventListener('keyup', (e) => {
    engine.state.keysHeld.delete(e.code);
    if (e.code === 'KeyL') {
      engine.state.loupeHeld = false;
      onRefreshAll();
    }
  });
}
