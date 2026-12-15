// Storybook architectural primitives: timber planks, stone masonry, tiled roofs, awnings, water & peaks.

import { PALETTE } from '../config.js';
import { createRng, inkPoly, inkRect, roundedPath, vGrad } from './paperAndBrushKit.js';

export function drawWoodPlank(ctx, x, y, w, h, cTop, cBot, seed = 1, ink = PALETTE.inkWarm) {
  const rng = createRng(seed);
  ctx.save();
  vGrad(ctx, x, y, w, h, [[0, cTop], [1, cBot]]);
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(30,15,7,0.18)';
  ctx.lineWidth = 1;
  const horiz = w >= h;
  const lines = horiz ? Math.max(2, Math.floor(h / 5)) : Math.max(2, Math.floor(w / 5));
  for (let i = 0; i < lines; i++) {
    ctx.beginPath();
    if (horiz) {
      const ly = y + ((i + 0.5) / lines) * h + (rng() - 0.5) * 2;
      ctx.moveTo(x, ly);
      ctx.bezierCurveTo(x + w * 0.33, ly + (rng() - 0.5) * 4, x + w * 0.66, ly + (rng() - 0.5) * 4, x + w, ly);
    } else {
      const lx = x + ((i + 0.5) / lines) * w + (rng() - 0.5) * 2;
      ctx.moveTo(lx, y);
      ctx.bezierCurveTo(lx + (rng() - 0.5) * 4, y + h * 0.33, lx + (rng() - 0.5) * 4, y + h * 0.66, lx, y + h);
    }
    ctx.stroke();
  }
  // Turn the tooling with the board so the grain runs along the long edge.
  ctx.translate(x, y);
  if (!horiz) ctx.transform(0, 1, 1, 0, 0, 0);
  const length = Math.max(w, h);
  const depth = Math.min(w, h);
  for (let i = 0; i < length * depth / 170; i++) {
    const px = rng() * length, py = rng() * depth;
    ctx.beginPath();
    ctx.ellipse(px, py, 7 + rng() * 38, rng() * 1.9, rng() * .04 - .02, 0, Math.PI * 2);
    ctx.strokeStyle = i % 3 ? '#2b0a083d' : '#ffb46942';
    ctx.lineWidth = .6;
    ctx.stroke();
  }
  const bevel = ctx.createLinearGradient(0, 0, 0, depth);
  bevel.addColorStop(0, '#ffcd79a1');
  bevel.addColorStop(.18, '#ffc78842');
  bevel.addColorStop(.24, '#49230b28');
  bevel.addColorStop(.68, '#3211080a');
  bevel.addColorStop(1, '#150818ac');
  ctx.fillStyle = bevel;
  ctx.fillRect(0, 0, length, depth);
  ctx.restore();
  if (ink) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(x, y, w, h);
  }
}

export function drawStoneWall(ctx, x, y, w, h, colors, mortar = '#473c35', seed = 7, rows = 8, cols = 6) {
  const rng = createRng(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = mortar;
  ctx.fillRect(x, y, w, h);
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = x + c * cw + off + 1.2;
      const by = y + r * rh + 1.2;
      const bw = cw - 2.4;
      const bh = rh - 2.4;
      roundedPath(ctx, bx, by, bw, bh, 2.5);
      ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
      ctx.fill();
      ctx.fillStyle = 'rgba(255,248,232,0.15)';
      ctx.fillRect(bx + 1, by + 1, bw - 2, 2);
      ctx.fillStyle = 'rgba(20,12,8,0.16)';
      ctx.fillRect(bx + 1, by + bh - 2.4, bw - 2, 2);
    }
  }
  ctx.restore();
}

export function drawRoofTiles(ctx, x, y, w, h, c1, c2, rows = 4, cols = 12, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const tx = x + c * cw + off;
      const ty = y + r * rh;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + cw, ty);
      ctx.lineTo(tx + cw, ty + rh * 0.68);
      ctx.arc(tx + cw * 0.5, ty + rh * 0.68, cw * 0.5, 0, Math.PI, false);
      ctx.closePath();
      ctx.fillStyle = (r + c) % 2 === 0 ? c1 : c2;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawFabricAwning(ctx, x, y, w, h, stripes, cA, cB, ink = PALETTE.inkWarm, trim = '#f2d389') {
  const sw = w / stripes;
  const dropH = h * 0.72;
  const scR = sw * 0.5;
  ctx.save();
  ctx.fillStyle = 'rgba(26,14,9,0.25)';
  ctx.fillRect(x + 4, y + dropH + 4, w - 8, 11);
  for (let i = 0; i < stripes; i++) {
    const sx = x + i * sw;
    const col = typeof cA === 'function' ? cA(i) : i % 2 === 1 ? cB : cA;
    inkPoly(
      ctx,
      [
        [sx + 5 * (i / stripes - 0.5), y],
        [sx + sw + 5 * ((i + 1) / stripes - 0.5), y],
        [sx + sw, y + dropH],
        [sx, y + dropH],
      ],
      col,
      ink,
      1.1
    );
    ctx.beginPath();
    ctx.moveTo(sx, y + dropH);
    ctx.lineTo(sx + sw, y + dropH);
    ctx.lineTo(sx + sw, y + dropH + 6);
    ctx.arc(sx + scR, y + dropH + 6, scR, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.fillStyle = 'rgba(24,12,8,0.14)';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    if (trim) {
      ctx.beginPath();
      ctx.arc(sx + scR, y + dropH + 6, scR - 2, 0.16, Math.PI - 0.16, false);
      ctx.strokeStyle = trim;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawWaterSurface(ctx, x, y, w, h, cTop, cBot, ripple = 'rgba(232,252,255,0.34)', seed = 21) {
  const rng = createRng(seed);
  ctx.save();
  vGrad(ctx, x, y, w, h, [[0, cTop], [0.58, cBot], [1, '#0d3646']]);
  // Broken vertical trails of reflected sky interrupted by the horizontal ripples.
  for (let i = 0; i < 130; i++) {
    const px = x + w * (.15 + (i % 4) * .23 + (rng() - .5) * .13);
    const py = y + rng() * h;
    ctx.fillStyle = i % 5 ? '#bfffff23' : '#fffac18c';
    ctx.beginPath();
    ctx.ellipse(px, py, 2 + rng() * 16, .5 + rng() * 1.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = ripple;
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const ry = y + 6 + rng() * (h - 12);
    const rx = x + rng() * (w - 40);
    const len = 14 + rng() * 42;
    ctx.lineWidth = 1 + rng() * 1.4;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx + len * 0.5, ry + (rng() - 0.5) * 3, rx + len, ry);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCloud(ctx, cx, cy, scale = 1, fill = '#fff7e8', shade = '#e4d3bc') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(-22, 4, 16, 0, Math.PI * 2);
  ctx.arc(0, 2, 22, 0, Math.PI * 2);
  ctx.arc(24, 5, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(-22, 0, 15, 0, Math.PI * 2);
  ctx.arc(-2, -6, 21, 0, Math.PI * 2);
  ctx.arc(22, 1, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPeak(ctx, pts, shade, snowPts, ink = PALETTE.inkSlate) {
  inkPoly(ctx, pts, shade, ink, 1.25);
  if (snowPts) inkPoly(ctx, snowPts, '#f8f0f4', null, 0);
}

export function drawCheckeredFloor(ctx, x, y, w, h, baseStops, tileRgba, cols = 10, rows = 7) {
  ctx.save();
  vGrad(ctx, x, y, w, h, baseStops);
  const rh = h / rows;
  const cw = w / cols;
  for (let r = 0; r < rows; r++) {
    const y0 = y + r * rh;
    const y1 = y0 + rh;
    const s0 = 1 + (r / rows) * 0.44;
    const s1 = 1 + ((r + 1) / rows) * 0.44;
    for (let c = -3; c <= cols + 2; c++) {
      const x0a = x + w * 0.5 + (c * cw - w * 0.5) * s0;
      const x0b = x + w * 0.5 + ((c + 1) * cw - w * 0.5) * s0;
      const x1b = x + w * 0.5 + ((c + 1) * cw - w * 0.5) * s1;
      const x1a = x + w * 0.5 + (c * cw - w * 0.5) * s1;
      const tile = [[x0a, y0], [x0b, y0], [x1b, y1], [x1a, y1]];
      inkPoly(ctx, tile, (r + c) % 2 ? '#fff7cf2b' : tileRgba, '#40311f66', 1);
      ctx.save();
      ctx.clip();
      const polish = ctx.createLinearGradient(x0a, y0, x1b, y1);
      polish.addColorStop(0, '#fffdeb77');
      polish.addColorStop(.5, '#fff8d614');
      polish.addColorStop(1, '#32484945');
      ctx.fillStyle = polish;
      ctx.fill();
      ctx.strokeStyle = '#fffbee99';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1a + 1.5, y1);
      ctx.lineTo(x0a + 1.5, y0 + 1.5);
      ctx.lineTo(x0b, y0 + 1.5);
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.strokeStyle = 'rgba(54,44,34,0.22)';
  ctx.lineWidth = 1.1;
  for (let r = 0; r <= rows; r++) {
    ctx.beginPath();
    ctx.moveTo(x, y + r * rh);
    ctx.lineTo(x + w, y + r * rh);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawPagodaEave(ctx, x, y, w, h, fill, trim, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 16, y + h);
  ctx.quadraticCurveTo(x + w * 0.14, y + h * 0.4, x + w * 0.25, y);
  ctx.lineTo(x + w * 0.75, y);
  ctx.quadraticCurveTo(x + w * 0.86, y + h * 0.4, x + w + 16, y + h);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.strokeStyle = trim;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + h - 2);
  ctx.lineTo(x + w + 14, y + h - 2);
  ctx.stroke();
  ctx.restore();
}

export function drawWroughtArch(ctx, cx, y, r, strokeDark, strokeLight) {
  ctx.beginPath();
  ctx.arc(cx, y, r, Math.PI, 0, false);
  ctx.strokeStyle = strokeDark;
  ctx.lineWidth = 2.8;
  ctx.stroke();
  ctx.strokeStyle = strokeLight;
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

export function drawWindowWithShutters(ctx, x, y, w, h, glass, shutter, mullion, ink = PALETTE.inkWarm) {
  inkRect(ctx, x, y, w, h, glass, ink, 1.4, 2);
  inkRect(ctx, x - w * 0.34, y, w * 0.34, h, shutter, ink, 1.1, 1);
  inkRect(ctx, x + w, y, w * 0.34, h, shutter, ink, 1.1, 1);
  ctx.strokeStyle = mullion;
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y);
  ctx.lineTo(x + w * 0.5, y + h);
  ctx.moveTo(x, y + h * 0.5);
  ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();
}
