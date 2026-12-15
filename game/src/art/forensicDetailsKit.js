// Forensic Details Art Kit: counted trinket rows, wax seals, parchment plaques & crescent motifs.

import { PALETTE } from '../config.js';
import { drawStar, inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawCountedMugs(ctx, cx, cy, count = 2, col = '#e3a844', band = '#c7323b', ink = PALETTE.inkWarm) {
  const step = count === 3 ? 18 : 22;
  const start = cx - ((count - 1) * step) * 0.5;
  for (let i = 0; i < count; i++) {
    const mx = start + i * step;
    inkRect(ctx, mx - 7, cy - 8, 14, 16, col, ink, 1.3, 2);
    inkRect(ctx, mx - 7, cy - 2, 14, 3.8, band, ink, 0.9);
  }
}

export function drawWaxSealPlaque(ctx, cx, cy, col = '#b8252f', starCol = '#ffe17a', inverted = false, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  if (inverted) ctx.rotate(Math.PI);
  inkPoly(ctx, [[-8, 6], [-11, 20], [-2, 16], [2, 16], [11, 20], [8, 6]], col, ink, 1.1);
  inkCircle(ctx, 0, 0, 13, col, ink, 1.4);
  drawStar(ctx, 0, 0, 5, 8, 3.5, starCol, ink, 0.9);
  ctx.restore();
}

export function drawChalkPlaque(ctx, cx, cy, symbol = 'sun', col = '#ffe17a', ink = PALETTE.inkWarm) {
  inkRect(ctx, cx - 22, cy - 16, 44, 32, '#24302c', '#d4a650', 1.6, 3);
  if (symbol === 'sun') {
    drawStar(ctx, cx, cy, 8, 11, 5, col, ink, 0.9);
  } else if (symbol === 'cup') {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy + 1, 8, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 3, cy - 2);
    ctx.lineTo(cx - 2, cy - 9);
    ctx.moveTo(cx + 3, cy - 2);
    ctx.lineTo(cx + 4, cy - 9);
    ctx.stroke();
  } else {
    inkPoly(ctx, [[cx, cy - 10], [cx + 12, cy + 8], [cx - 12, cy + 8]], col, ink, 1);
  }
}

export function drawCountedCandles(ctx, cx, cy, count = 3, litMid = true, ink = PALETTE.inkSlate) {
  const xs = count === 3 ? [cx - 16, cx, cx + 16] : [cx - 10, cx + 10];
  inkRect(ctx, cx - 21, cy + 12, 42, 5.5, '#c99742', ink, 1.2, 2);
  xs.forEach((x, idx) => {
    const h = idx === 1 && count === 3 ? 22 : 16;
    const top = cy + 12 - h;
    inkRect(ctx, x - 4, top, 8, h, '#f7edd5', ink, 1.1, 1.5);
    const isLit = !(count === 3 && idx === 1 && !litMid);
    if (isLit) {
      ctx.beginPath();
      ctx.ellipse(x, top - 5, 3, 5.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ffbc42';
      ctx.fill();
      inkCircle(ctx, x, top - 4, 1.6, '#fff9d6', null, 0);
    } else {
      ctx.strokeStyle = '#c8dff5';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, top - 2);
      ctx.quadraticCurveTo(x - 5, top - 8, x + 3, top - 12);
      ctx.stroke();
    }
  });
}
