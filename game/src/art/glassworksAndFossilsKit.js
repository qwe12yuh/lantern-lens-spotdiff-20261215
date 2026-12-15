// Glassworks & Fossils Art Kit: Murano blown vessels, glass furnace domes, amber resin fossils & ammonites.

import { PALETTE } from '../config.js';
import { drawWarmGlow } from './lightingAndPalettes.js';
import { inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawMuranoVase(ctx, cx, cy, colA, colB, flipped = false, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  if (flipped) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.ellipse(0, 4, 14, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = colA;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  inkRect(ctx, -13, 2, 26, 6, colB, ink, 1);
  inkPoly(ctx, [[-6, -10], [-9, -19], [9, -19], [6, -10]], colA, ink, 1.3);
  ctx.beginPath();
  ctx.arc(14, 0, 7, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.strokeStyle = colB;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

export function drawAmberFossilSlab(ctx, cx, cy, fossilType = 'fern', glowCol = '#ffb838', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  inkPoly(ctx, [[-17, -14], [15, -18], [21, 6], [6, 19], [-18, 13]], glowCol, ink, 1.5);
  inkPoly(ctx, [[-11, -9], [10, -12], [14, 4], [3, 13], [-12, 8]], '#ffe28c', null, 0);
  ctx.strokeStyle = '#5c3114';
  ctx.lineWidth = 1.8;
  if (fossilType === 'ammonite') {
    ctx.beginPath();
    for (let t = 0; t < 18; t++) {
      const a = t * 0.48;
      const r = t * 0.62;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-7, 10);
    ctx.lineTo(7, -10);
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(i * 2.5, -i * 3);
      ctx.lineTo(i * 2.5 - 5, -i * 3 - 4);
      ctx.moveTo(i * 2.5, -i * 3);
      ctx.lineTo(i * 2.5 + 5, -i * 3 + 1);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawGlassFurnaceMouth(ctx, cx, cy, lit = true, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.arc(cx, cy + 6, 22, Math.PI, 0, false);
  ctx.lineTo(cx + 22, cy + 20);
  ctx.lineTo(cx - 22, cy + 20);
  ctx.closePath();
  ctx.fillStyle = lit ? '#ff7d38' : '#3a3538';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  if (lit) {
    drawWarmGlow(ctx, cx, cy + 6, 26, 'rgba(255,232,140,0.8)', 'rgba(255,112,48,0.28)');
    inkCircle(ctx, cx, cy + 8, 10, '#fff29c', null, 0);
  }
  ctx.restore();
}
