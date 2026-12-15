// Tactile Brass Shutter-Blink Quick Compare Overlay (B key) — briefly flashes Plate B inside Plate A.

import { LEFT_PANEL, RULES } from '../config.js';

export function drawShutterBlinkOverlay(ctx, state) {
  if (!state.plates || state.shutterBlinkRemaining <= 0) return;
  const p = state.shutterBlinkRemaining / RULES.shutterBlinkDurationSec;
  const alpha = p > 0.8 ? (1 - p) / 0.2 : p < 0.22 ? p / 0.22 : 0.96;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(state.plates.right, LEFT_PANEL.x, LEFT_PANEL.y, LEFT_PANEL.w, LEFT_PANEL.h);

  // Brass camera-shutter corner brackets & aperture rim
  ctx.strokeStyle = '#ffdf78';
  ctx.lineWidth = 3;
  ctx.strokeRect(LEFT_PANEL.x + 2, LEFT_PANEL.y + 2, LEFT_PANEL.w - 4, LEFT_PANEL.h - 4);

  const bx = LEFT_PANEL.x + LEFT_PANEL.w * 0.5;
  const by = LEFT_PANEL.y + 22;
  ctx.fillStyle = 'rgba(26,15,9,0.92)';
  ctx.strokeStyle = '#ffd96e';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(bx - 88, by - 11, 176, 22, 7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fff0b8';
  ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('◐ SHUTTER BLINK · PLATE B', bx, by + 0.5);
  ctx.restore();
}
