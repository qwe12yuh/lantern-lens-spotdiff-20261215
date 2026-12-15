// Responsive 16:9 Viewport Scaler keeping the 1280x720 exhibition folio razor-sharp at any window size.

import { VIEWPORT_H, VIEWPORT_W } from '../config.js';

export function attachViewportScaler(shellEl) {
  function applyScale() {
    if (!shellEl) return;
    const scale = Math.min(window.innerWidth / VIEWPORT_W, window.innerHeight / VIEWPORT_H);
    shellEl.style.transform = `scale(${scale.toFixed(6)})`;
  }

  window.addEventListener('resize', applyScale);
  applyScale();
  return { applyScale };
}
