// Clockwork & Telegraph Art Kit: telegraph keys, induction coils, vacuum bulbs, astrolabes & pendulums.

import { PALETTE } from '../config.js';
import { drawWarmGlow } from './lightingAndPalettes.js';
import { inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawTelegraphKey(ctx, cx, cy, flipped = false, brassCol = '#e0b052', ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  if (flipped) ctx.scale(-1, 1);
  inkRect(ctx, -22, 6, 44, 9, '#5e3922', ink, 1.3, 2);
  inkRect(ctx, -18, 1, 10, 6, brassCol, ink, 1.1, 1);
  inkRect(ctx, 8, 1, 10, 6, brassCol, ink, 1.1, 1);
  ctx.strokeStyle = brassCol;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(16, -8);
  ctx.stroke();
  inkCircle(ctx, 18, -10, 5.5, '#2b2421', '#f2cf78', 1.4);
  inkCircle(ctx, -2, -2, 3.5, '#c9433b', ink, 1);
  ctx.restore();
}

export function drawCopperCoil(ctx, cx, cy, col = '#d47e42', sparks = true, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  inkRect(ctx, -14, 14, 28, 7, '#5c3720', ink, 1.3, 2);
  for (let i = 0; i < 4; i++) {
    inkRect(ctx, -11, 8 - i * 6, 22, 5, col, ink, 1.1, 2);
  }
  inkCircle(ctx, 0, -16, 6.5, '#f2cf78', ink, 1.2);
  if (sparks) {
    ctx.strokeStyle = '#73f5ff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-16, -20);
    ctx.lineTo(-9, -15);
    ctx.lineTo(-14, -10);
    ctx.moveTo(16, -20);
    ctx.lineTo(9, -15);
    ctx.lineTo(14, -10);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawVacuumBulb(ctx, cx, cy, lit = true, tint = '#ffe68c', ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.clip();
  if (lit) drawWarmGlow(ctx, cx, cy - 3, 24, tint + 'bb', tint + '33');
  inkRect(ctx, cx - 8, cy + 8, 16, 10, '#c4923e', ink, 1.3, 2);
  ctx.beginPath();
  ctx.arc(cx, cy - 3, 12.5, Math.PI * 0.85, Math.PI * 2.15, false);
  ctx.lineTo(cx + 7, cy + 8);
  ctx.lineTo(cx - 7, cy + 8);
  ctx.closePath();
  ctx.fillStyle = lit ? tint : '#4a5a6e';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  if (lit) {
    ctx.strokeStyle = '#fffef0';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy + 6);
    ctx.lineTo(cx, cy - 6);
    ctx.lineTo(cx + 4, cy + 6);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawAstrolabeMedallion(ctx, cx, cy, r, rot = 0.65, tasselCol = '#d63344', ink = PALETTE.inkSlate) {
  ctx.save();
  inkCircle(ctx, cx, cy, r, null, '#e5be64', 3.2);
  inkCircle(ctx, cx, cy, r * 0.62, null, '#c4933b', 1.8);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  inkRect(ctx, -r - 1, -2, (r + 1) * 2, 4, '#ffd97a', ink, 1, 1);
  ctx.restore();
  inkPoly(ctx, [[cx, cy + r], [cx - 7, cy + r + 13], [cx + 7, cy + r + 13]], tasselCol, ink, 1.2);
  inkCircle(ctx, cx, cy + r + 2, 3, '#f5d273', ink, 1);
  ctx.restore();
}
