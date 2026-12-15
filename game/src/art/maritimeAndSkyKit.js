// Maritime & Skycraft Art Kit: Fresnel lenses, ship portholes, nautical anchors, tea clippers & cable cars.

import { PALETTE } from '../config.js';
import { drawWarmGlow } from './lightingAndPalettes.js';
import { drawStar, inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawFresnelLens(ctx, cx, cy, r, lit = true, glowCol = '#ffe994', ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
  ctx.clip();
  if (lit) drawWarmGlow(ctx, cx, cy, r + 9, glowCol + 'cc', glowCol + '33');
  inkCircle(ctx, cx, cy, r, lit ? glowCol : '#4a647a', '#d9aa4e', 2.2);
  for (const ring of [0.72, 0.44]) {
    inkCircle(ctx, cx, cy, r * ring, null, lit ? '#f2a93b' : '#2a3d4d', 1.5);
  }
  inkCircle(ctx, cx, cy, r * 0.22, lit ? '#ffffff' : '#738fa6', ink, 1);
  ctx.restore();
}

export function drawShipPorthole(ctx, cx, cy, r, skyCol, rimCol = '#d4a348', emblem = false, ink = PALETTE.inkSlate) {
  inkCircle(ctx, cx, cy, r + 5, rimCol, ink, 1.5);
  inkCircle(ctx, cx, cy, r, skyCol, ink, 1.3);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    inkCircle(ctx, cx + Math.cos(a) * (r + 2.5), cy + Math.sin(a) * (r + 2.5), 1.6, '#4a3319', null, 0);
  }
  if (emblem) {
    drawStar(ctx, cx, cy, 5, r * 0.56, r * 0.25, '#ffe17a', ink, 1);
  } else {
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, Math.PI * 1.15, Math.PI * 1.55);
    ctx.stroke();
  }
}

export function drawBrassAnchor(ctx, cx, cy, col = '#d9aa4e', flipped = false, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  if (flipped) ctx.scale(-1, 1);
  inkCircle(ctx, 0, -16, 4.5, null, col, 2.4);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(0, 16);
  ctx.moveTo(-10, -6);
  ctx.lineTo(10, -6);
  ctx.stroke();
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 6, 13, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.6;
  ctx.stroke();
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  inkPoly(ctx, [[-14, 11], [-18, 5], [-9, 7]], col, ink, 1);
  inkPoly(ctx, [[14, 11], [18, 5], [9, 7]], col, ink, 1);
  ctx.restore();
}

export function drawCableCarCabin(ctx, cx, cy, bodyCol, stripeCol, hasBell = false, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#333b4d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(0, -12);
  ctx.stroke();
  inkRect(ctx, -24, -12, 48, 30, bodyCol, ink, 1.5, 5);
  inkRect(ctx, -24, 4, 48, 5, stripeCol, ink, 1);
  for (const wx of [-17, -4, 9]) inkRect(ctx, wx, -8, 10, 10, '#ffe89c', ink, 1, 1.5);
  if (hasBell) inkCircle(ctx, 0, -16, 5.5, '#ffd452', ink, 1.2);
  ctx.restore();
}
