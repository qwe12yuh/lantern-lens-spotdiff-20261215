// Storybook props & relics library: leather books, clocks, teapots, globes, lanterns, potions, instruments.

import { PALETTE } from '../config.js';
import { drawWarmGlow } from './lightingAndPalettes.js';
import { drawStar, inkCircle, inkPoly, inkRect, roundedPath } from './paperAndBrushKit.js';

export function drawBookRow(ctx, x, y, shelfH, books, ink = PALETTE.inkWarm) {
  let cx = x;
  for (const b of books) {
    const bw = b.w;
    const bh = b.h;
    const by = y + shelfH - bh;
    ctx.save();
    if (b.tilt) {
      ctx.translate(cx + bw * 0.5, y + shelfH);
      ctx.rotate(b.tilt);
      ctx.translate(-(cx + bw * 0.5), -(y + shelfH));
    }
    const g = ctx.createLinearGradient(cx, by, cx + bw, by);
    g.addColorStop(0, b.color);
    g.addColorStop(0.28, b.highlight || b.color);
    g.addColorStop(1, b.shade || b.color);
    roundedPath(ctx, cx, by, bw, bh, 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.15;
    ctx.stroke();
    ctx.fillStyle = b.band || '#e4be6c';
    ctx.fillRect(cx + 1.5, by + 6, bw - 3, 2.2);
    ctx.fillRect(cx + 1.5, by + bh - 9, bw - 3, 2.2);
    if (b.midBand !== false) ctx.fillRect(cx + 2.5, by + bh * 0.45, bw - 5, 1.8);
    if (bh > 32 && bw > 9) {
      const stamp = cx + bw * .5;
      ctx.fillStyle = '#ffe6919e';
      ctx.fillRect(cx + 2, by + 10, bw - 4, .9);
      ctx.fillRect(cx + 2, by + bh - 12, bw - 4, .9);
      drawStar(ctx, stamp, by + bh * .64, 4, Math.min(3.8, bw * .23), 1.4, '#ffda82bc', null);
      ctx.fillStyle = '#fff2c23d';
      ctx.fillRect(cx + 2, by + 2, 1.2, bh - 4);
      ctx.fillStyle = '#220b235c';
      ctx.fillRect(cx + bw - 3, by + 1, 2, bh - 2);
    }
    if (b.ribbon) {
      inkPoly(
        ctx,
        [
          [cx + bw * 0.5 - 3.4, by + bh],
          [cx + bw * 0.5 + 3.4, by + bh],
          [cx + bw * 0.5 + 3.8, by + bh + 11],
          [cx + bw * 0.5, by + bh + 8],
          [cx + bw * 0.5 - 3.8, by + bh + 11],
        ],
        b.ribbon,
        ink,
        0.9
      );
    }
    ctx.restore();
    cx += bw + (b.gap ?? 1.5);
  }
}

export function drawBrassLantern(ctx, cx, cy, scale = 1, lit = true, glass = '#ffe28c', glowR = 26, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (lit && glowR > 0) drawWarmGlow(ctx, 0, 2, glowR, 'rgba(255,226,134,0.52)', 'rgba(255,184,72,0.16)');
  inkPoly(ctx, [[-9, -8], [9, -8], [7, 11], [-7, 11]], lit ? glass : '#6b868e', ink, 1.4);
  if (lit) {
    ctx.beginPath();
    ctx.ellipse(0, 2, 3.2, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff9d6';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.quadraticCurveTo(0, -19, 12, -8);
  ctx.closePath();
  ctx.fillStyle = '#c89643';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  inkCircle(ctx, 0, -16, 3, null, '#dfba69', 1.6);
  inkRect(ctx, -8.5, 11, 17, 3.5, '#a87831', ink, 1.2, 1.5);
  inkPoly(ctx, [[-3, 14.5], [3, 14.5], [0, 19]], '#c89643', ink, 1.1);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-3.2, -8);
  ctx.lineTo(-2.5, 11);
  ctx.moveTo(3.2, -8);
  ctx.lineTo(2.5, 11);
  ctx.stroke();
  ctx.restore();
}

export function drawClockDial(ctx, cx, cy, r, hourAng, minAng, faceCol = '#fcf1d4', accentHand = false, ink = PALETTE.inkWarm) {
  ctx.save();
  inkCircle(ctx, cx, cy, r + 3.5, '#d9ac52', ink, 1.5);
  inkCircle(ctx, cx, cy, r, faceCol, '#735022', 1.1);
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r * 0.74), cy + Math.sin(a) * (r * 0.74));
    ctx.lineTo(cx + Math.cos(a) * (r * 0.9), cy + Math.sin(a) * (r * 0.9));
    ctx.strokeStyle = ink;
    ctx.lineWidth = h % 3 === 0 ? 1.8 : 0.95;
    ctx.stroke();
  }
  ctx.strokeStyle = ink;
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAng) * r * 0.56, cy + Math.sin(hourAng) * r * 0.56);
  ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minAng) * r * 0.8, cy + Math.sin(minAng) * r * 0.8);
  ctx.stroke();
  if (accentHand) {
    ctx.strokeStyle = '#c92e2e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy + r * 0.82);
    ctx.stroke();
  }
  inkCircle(ctx, cx, cy, 2.4, '#c92e2e', null, 0);
  ctx.restore();
}

export function drawTeapot(ctx, cx, cy, isVariant = false, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  if (isVariant) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.moveTo(12, 2);
  ctx.quadraticCurveTo(23, -1, 25, -12);
  ctx.lineTo(21, -13);
  ctx.quadraticCurveTo(17, -5, 11, -3);
  ctx.closePath();
  ctx.fillStyle = isVariant ? '#d96f43' : '#f4efe3';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-15, -1, 8.5, Math.PI * 0.55, Math.PI * 1.45, false);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.strokeStyle = isVariant ? '#d96f43' : '#3a6b9c';
  ctx.lineWidth = 2.1;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 15.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = isVariant ? '#f5d2a4' : '#f8f4e8';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  if (isVariant) {
    ctx.fillStyle = '#c74a2e';
    ctx.fillRect(-13.5, -3.5, 27, 6.5);
    ctx.fillStyle = '#f5d06e';
    ctx.fillRect(-12, -1, 24, 2);
  } else {
    inkCircle(ctx, 0, 0, 6.5, '#336599', null, 0);
    inkCircle(ctx, 0, 0, 3, '#9ac8eb', null, 0);
  }
  ctx.beginPath();
  ctx.ellipse(0, -12, 9.5, 4, 0, Math.PI, 0, false);
  ctx.closePath();
  ctx.fillStyle = isVariant ? '#c74a2e' : '#336599';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  inkCircle(ctx, 0, -17, 2.8, '#f2c962', ink, 1.1);
  ctx.restore();
}

export function drawGlobe(ctx, cx, cy, tilt = 0.4, jade = false, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  inkRect(ctx, -15, 24, 30, 5.5, '#c4923f', ink, 1.2, 2);
  inkRect(ctx, -3.5, 17, 7, 8, '#a6762c', ink, 1.1, 1);
  ctx.rotate(tilt);
  ctx.beginPath();
  ctx.arc(0, -2, 23, -Math.PI * 0.55, Math.PI * 0.55);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.4;
  ctx.stroke();
  ctx.strokeStyle = '#e8bf66';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  const g = ctx.createRadialGradient(-5, -7, 2, 0, -2, 20);
  if (jade) {
    g.addColorStop(0, '#9be3d2');
    g.addColorStop(0.7, '#347d78');
    g.addColorStop(1, '#1d4a48');
  } else {
    g.addColorStop(0, '#fff2cb');
    g.addColorStop(0.7, '#d9b575');
    g.addColorStop(1, '#9c7842');
  }
  inkCircle(ctx, 0, -2, 19.5, g, null, 0);
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, -2, 19.5, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = jade ? '#d6a456' : '#588255';
  ctx.beginPath();
  ctx.ellipse(-6, -6, 8.5, 5.5, 0.3, 0, Math.PI * 2);
  ctx.ellipse(7, 2, 9.5, 6.5, -0.4, 0, Math.PI * 2);
  ctx.ellipse(-4, 10, 6.5, 4, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  inkCircle(ctx, 0, -2, 19.5, null, ink, 1.45);
  inkCircle(ctx, 0, -23, 2.8, '#f2cf7e', ink, 1.1);
  ctx.restore();
}

export function drawPotionBottle(ctx, cx, cy, liquidCol, glowing = true, shape = 'round', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  if (glowing) drawWarmGlow(ctx, 0, 3, 22, liquidCol + '99', liquidCol + '28');
  if (shape === 'diamond') {
    inkPoly(ctx, [[0, -10], [13, 3], [0, 16], [-13, 3]], liquidCol, ink, 1.4);
  } else {
    inkCircle(ctx, 0, 5, 12.5, liquidCol, ink, 1.4);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.34)';
  ctx.beginPath();
  ctx.ellipse(-4.5, 1.5, 2.6, 5.5, -0.3, 0, Math.PI * 2);
  ctx.fill();
  inkRect(ctx, -4.5, -13, 9, 8, '#d9eef5', ink, 1.2, 1.5);
  inkRect(ctx, -3.5, -18, 7, 5.5, '#b87d45', ink, 1.1, 1.5);
  ctx.restore();
}

export function drawHourglass(ctx, cx, cy, sandCol = '#f2c95e', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  inkRect(ctx, -12, -17, 24, 4, '#c79642', ink, 1.2, 1.5);
  inkRect(ctx, -12, 13, 24, 4, '#c79642', ink, 1.2, 1.5);
  ctx.strokeStyle = '#c79642';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-9, -13);
  ctx.lineTo(-9, 13);
  ctx.moveTo(9, -13);
  ctx.lineTo(9, 13);
  ctx.stroke();
  inkPoly(ctx, [[-8, -13], [8, -13], [1.5, 0], [8, 13], [-8, 13], [-1.5, 0]], 'rgba(220,248,255,0.45)', ink, 1.2);
  inkPoly(ctx, [[-5, -10], [5, -10], [0, -2]], sandCol, null, 0);
  inkPoly(ctx, [[-6, 12], [6, 12], [0, 4]], sandCol, null, 0);
  ctx.restore();
}

export function drawSkeletonKey(ctx, cx, cy, col = '#f0c762', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  inkCircle(ctx, 0, -10, 7, null, ink, 4.4);
  inkCircle(ctx, 0, -10, 7, null, col, 2.4);
  inkRect(ctx, -2, -3, 4, 21, col, ink, 1.1, 1);
  inkRect(ctx, 2, 9, 6, 3, col, ink, 1, 0.5);
  inkRect(ctx, 2, 14, 5, 3, col, ink, 1, 0.5);
  ctx.restore();
}

export function drawCompassRose(ctx, cx, cy, r, primary, secondary, rot = 0, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  inkCircle(ctx, 0, 0, r + 2, '#fcf2d9', '#6b4a2c', 1.5);
  ctx.rotate(rot);
  drawStar(ctx, 0, 0, 4, r, r * 0.27, primary, ink, 1.2);
  ctx.rotate(Math.PI / 4);
  drawStar(ctx, 0, 0, 4, r * 0.68, r * 0.2, secondary, ink, 1);
  inkCircle(ctx, 0, 0, 4.8, '#243a5e', ink, 1.1);
  ctx.restore();
}

export function drawWateringCan(ctx, cx, cy, bodyCol, bandCol, facing = 1, ink = '#182b20') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(facing, 1);
  inkPoly(ctx, [[10, 5], [25, -11], [21, -14], [7, -2]], bodyCol, ink, 1.3);
  ctx.beginPath();
  ctx.ellipse(25, -13, 4.8, 2.8, -0.7, 0, Math.PI * 2);
  ctx.fillStyle = '#f2cc6e';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-12, 0, 9.5, Math.PI * 0.45, Math.PI * 1.55, false);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.strokeStyle = bodyCol;
  ctx.lineWidth = 2.1;
  ctx.stroke();
  inkRect(ctx, -12, -11, 24, 26, bodyCol, ink, 1.4, 4);
  inkRect(ctx, -12, -1, 24, 5.5, bandCol, ink, 1);
  ctx.fillStyle = 'rgba(255,248,224,0.34)';
  ctx.fillRect(-8, -9, 4, 22);
  ctx.restore();
}

export function drawPaperLantern(ctx, cx, cy, col, shape = 'round', lit = true, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  if (lit) drawWarmGlow(ctx, 0, 0, 23, col + '88', col + '22');
  if (shape === 'star') {
    drawStar(ctx, 0, 0, 6, 15.5, 7.2, col, ink, 1.35);
    inkCircle(ctx, 0, 0, 4, '#fff8d6', null, 0);
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 0, 12.5, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.strokeStyle = '#ffd870';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.5, 10.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    inkRect(ctx, -6, -13.5, 12, 3.2, '#d9a944', ink, 1);
    inkRect(ctx, -6, 10.5, 12, 3.2, '#d9a944', ink, 1);
  }
  ctx.restore();
}

export function drawBrassGear(ctx, cx, cy, r, col, teeth = 8, rot = 0, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    inkRect(ctx, -3, -r - 4.5, 6, 6, col, ink, 1.1, 1);
    ctx.restore();
  }
  inkCircle(ctx, 0, 0, r, col, ink, 1.4);
  inkCircle(ctx, 0, 0, r * 0.42, '#291c12', ink, 1.2);
  ctx.restore();
}

export function drawCrystalCluster(ctx, cx, cy, col, hiCol, count = 3, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  const specs = count === 3 ? [[-10, 6, -0.3, 18], [0, 4, 0, 24], [10, 7, 0.3, 16]] : [[-8, 6, -0.25, 20], [8, 6, 0.25, 20]];
  for (const [sx, sy, ang, h] of specs) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(ang);
    inkPoly(ctx, [[-5.5, 6], [-4.5, -h + 7], [0, -h], [4.5, -h + 7], [5.5, 6]], col, ink, 1.3);
    inkPoly(ctx, [[-2, 4], [-1.5, -h + 8], [0, -h + 2], [2.5, -h + 8]], hiCol, null, 0);
    ctx.restore();
  }
  ctx.restore();
}
