// Interiors & Textiles Art Kit: velvet drapes, Persian rugs, wainscot panels, stained arches & wall frames.

import { PALETTE } from '../config.js';
import { drawStar, inkCircle, inkPoly, inkRect, vGrad } from './paperAndBrushKit.js';

export function drawVelvetSwag(ctx, x, y, w, h, flipX = false, fill = '#631e2c', trim = '#e5be66') {
  ctx.save();
  ctx.translate(x, y);
  if (flipX) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.quadraticCurveTo(w * 0.58, h * 0.54, 0, h);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = trim;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();
}

export function drawWovenCarpet(ctx, cx, topY, topW, botW, h, bodyCol, borderCol, medCol, ink = PALETTE.inkWarm) {
  const halfT = topW * 0.5;
  const halfB = botW * 0.5;
  inkPoly(ctx, [[cx - halfT, topY], [cx + halfT, topY], [cx + halfB, topY + h], [cx - halfB, topY + h]], bodyCol, ink, 1.8);
  ctx.beginPath();
  ctx.moveTo(cx - halfT + 14, topY + 9);
  ctx.lineTo(cx + halfT - 14, topY + 9);
  ctx.lineTo(cx + halfB - 18, topY + h - 9);
  ctx.lineTo(cx - halfB + 18, topY + h - 9);
  ctx.closePath();
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  inkPoly(ctx, [[cx, topY + 18], [cx + 58, topY + h * 0.5], [cx, topY + h - 18], [cx - 58, topY + h * 0.5]], medCol, borderCol, 1.8);
  drawStar(ctx, cx, topY + h * 0.5, 8, 16, 7.5, bodyCol, borderCol, 1.1);
}

export function drawFramedMapPrint(ctx, cx, cy, w, h, frameCol, paperCol, accentCol, isVariant = false, ink = PALETTE.inkWarm) {
  inkRect(ctx, cx - w * 0.5, cy - h * 0.5, w, h, frameCol, ink, 1.5, 2);
  inkRect(ctx, cx - w * 0.5 + 4, cy - h * 0.5 + 4, w - 8, h - 8, paperCol, ink, 1, 1);
  if (isVariant) {
    drawStar(ctx, cx, cy, 6, Math.min(w, h) * 0.28, Math.min(w, h) * 0.12, accentCol, ink, 1);
  } else {
    inkCircle(ctx, cx - w * 0.16, cy, Math.min(w, h) * 0.22, null, accentCol, 1.3);
    inkCircle(ctx, cx + w * 0.16, cy, Math.min(w, h) * 0.22, null, accentCol, 1.3);
  }
}

export function drawArchTransomBackdrop(ctx, cx, springY, r, skyStops, panes, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, springY, r, Math.PI, 0, false);
  ctx.lineTo(cx + r, springY + 18);
  ctx.lineTo(cx - r, springY + 18);
  ctx.closePath();
  vGrad(ctx, cx - r, springY - r, r * 2, r + 18, skyStops);
  ctx.clip();
  for (let i = 0; i < panes.length; i++) {
    ctx.beginPath();
    ctx.moveTo(cx, springY);
    ctx.arc(cx, springY, r, Math.PI + (i / panes.length) * Math.PI, Math.PI + ((i + 1) / panes.length) * Math.PI);
    ctx.closePath();
    ctx.fillStyle = panes[i];
    ctx.globalAlpha = 0.5;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, springY, r + 1.5, Math.PI, 0, false);
  ctx.lineTo(cx + r + 1.5, springY + 18);
  ctx.lineTo(cx - r - 1.5, springY + 18);
  ctx.closePath();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.stroke();
}
