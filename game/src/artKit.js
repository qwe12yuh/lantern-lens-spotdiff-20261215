// Storybook ink-and-gouache illustration primitives for Lantern & Lens.
// Every function is pure and deterministic from its explicit seed/parameters
// so Left and Right plates never drift outside intended difference regions.

import { PALETTE } from './config.js';

let cachedPaperCanvas = null;

/** Deterministic mulberry32 PRNG. */
export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Generate once and reuse a subtle watercolor paper grain tile. */
export function getPaperTexture() {
  if (cachedPaperCanvas) return cachedPaperCanvas;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const rng = createRng(918273);

  g.fillStyle = '#f2eadc';
  g.fillRect(0, 0, size, size);

  // Subtle pigment tooth speckles
  for (let i = 0; i < 3600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.6 + rng() * 1.4;
    const dark = rng() > 0.45;
    g.fillStyle = dark ? 'rgba(92, 68, 46, 0.045)' : 'rgba(255, 250, 238, 0.06)';
    g.fillRect(x, y, r, r);
  }
  // Fine warm paper fibers
  g.lineWidth = 0.7;
  for (let i = 0; i < 240; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 5 + rng() * 14;
    const ang = rng() * Math.PI * 2;
    g.strokeStyle = i % 2 === 0 ? 'rgba(110, 82, 54, 0.04)' : 'rgba(255, 248, 232, 0.05)';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }
  cachedPaperCanvas = c;
  return c;
}

/** Apply paper grain overlay + delicate corner framing wash to a plate. */
export function applyPaperFinish(ctx, w, h, grainAlpha = 0.09, vignetteTint = 'rgba(22, 13, 8, 0.28)') {
  const tile = getPaperTexture();
  ctx.save();
  ctx.globalAlpha = grainAlpha;
  ctx.globalCompositeOperation = 'multiply';
  const pat = ctx.createPattern(tile, 'repeat');
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();

  // Gentle painterly edge vignette
  ctx.save();
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.36, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, vignetteTint);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function verticalGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function inkRect(ctx, x, y, w, h, fill, stroke = PALETTE.inkWarm, lw = 1.4, r = 0) {
  if (r > 0) {
    roundedRectPath(ctx, x, y, w, h, r);
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function drawWarmGlow(ctx, x, y, r, color = 'rgba(255, 224, 140, 0.55)', midColor = 'rgba(255, 195, 92, 0.16)') {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(0.45, midColor);
  g.addColorStop(1, 'rgba(255, 180, 70, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSunbeam(ctx, x1, y1, x2, y2, w1, w2, color = 'rgba(255, 236, 174, 0.18)') {
  ctx.save();
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, color);
  g.addColorStop(0.75, color.replace(/[\d.]+\)$/, '0.07)'));
  g.addColorStop(1, 'rgba(255, 236, 174, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x1 - w1 * 0.5, y1);
  ctx.lineTo(x1 + w1 * 0.5, y1);
  ctx.lineTo(x2 + w2 * 0.5, y2);
  ctx.lineTo(x2 - w2 * 0.5, y2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Painterly timber plank with curved wood grain, top bevel, and nail heads. */
export function drawWoodPlank(ctx, x, y, w, h, cTop, cBot, seed = 1, ink = PALETTE.inkWarm) {
  const rng = createRng(seed);
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, cTop);
  g.addColorStop(1, cBot);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);

  // Subtle wood grain curves clipped inside plank
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(34, 18, 9, 0.16)';
  ctx.lineWidth = 1;
  const horizontal = w >= h;
  const lines = horizontal ? Math.max(2, Math.floor(h / 5)) : Math.max(2, Math.floor(w / 5));
  for (let i = 0; i < lines; i++) {
    ctx.beginPath();
    if (horizontal) {
      const ly = y + ((i + 0.5) / lines) * h + (rng() - 0.5) * 2;
      ctx.moveTo(x, ly);
      ctx.bezierCurveTo(
        x + w * 0.33,
        ly + (rng() - 0.5) * 4,
        x + w * 0.66,
        ly + (rng() - 0.5) * 4,
        x + w,
        ly + (rng() - 0.5) * 2
      );
    } else {
      const lx = x + ((i + 0.5) / lines) * w + (rng() - 0.5) * 2;
      ctx.moveTo(lx, y);
      ctx.bezierCurveTo(
        lx + (rng() - 0.5) * 4,
        y + h * 0.33,
        lx + (rng() - 0.5) * 4,
        y + h * 0.66,
        lx + (rng() - 0.5) * 2,
        y + h
      );
    }
    ctx.stroke();
  }
  // Top highlight lip
  ctx.fillStyle = 'rgba(255, 228, 180, 0.16)';
  ctx.fillRect(x, y, w, Math.min(2, h * 0.2));
  ctx.restore();

  if (ink) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(x, y, w, h);
  }
}

/** Staggered hand-painted masonry stone wall. */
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
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = x + c * cw + offset + 1.2;
      const by = y + r * rh + 1.2;
      const bw = cw - 2.4;
      const bh = rh - 2.4;
      const col = colors[Math.floor(rng() * colors.length)];
      roundedRectPath(ctx, bx, by, bw, bh, 2.5);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 232, 0.14)';
      ctx.fillRect(bx + 1, by + 1, bw - 2, 2);
      ctx.fillStyle = 'rgba(24, 16, 12, 0.14)';
      ctx.fillRect(bx + 1, by + bh - 2.5, bw - 2, 2);
    }
  }
  ctx.restore();
}

/** Scalloped storybook roof tiles. */
export function drawRoofTiles(ctx, x, y, w, h, c1, c2, rows = 5, cols = 10, ink = PALETTE.inkWarm) {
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

/** Lush multi-layered gouache foliage bush/canopy cluster. */
export function drawFoliageCluster(ctx, cx, cy, rx, ry, colors, seed = 13, ink = '#192b1d') {
  const rng = createRng(seed);
  const [cShadow, cMid, cLight] = colors;
  ctx.save();

  // Base dark silhouette puffs
  const count = 11;
  const puffs = [];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const dist = 0.32 + rng() * 0.52;
    const px = cx + Math.cos(ang) * rx * dist;
    const py = cy + Math.sin(ang) * ry * dist;
    const pr = Math.min(rx, ry) * (0.34 + rng() * 0.24);
    puffs.push({ px, py, pr });
  }
  puffs.push({ px: cx, py: cy, pr: Math.min(rx, ry) * 0.52 });

  // Shadow pass
  ctx.fillStyle = cShadow;
  for (const p of puffs) {
    ctx.beginPath();
    ctx.arc(p.px, p.py + 3, p.pr * 1.04, 0, Math.PI * 2);
    ctx.fill();
  }
  // Midtone leaf puffs with ink contours
  for (const p of puffs) {
    ctx.beginPath();
    ctx.arc(p.px, p.py, p.pr, 0, Math.PI * 2);
    ctx.fillStyle = cMid;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  // Sunlit upper-left leaf highlights
  ctx.fillStyle = cLight;
  for (let i = 0; i < puffs.length; i++) {
    const p = puffs[i];
    if (p.py <= cy + ry * 0.25) {
      ctx.beginPath();
      ctx.arc(p.px - p.pr * 0.22, p.py - p.pr * 0.24, p.pr * 0.58, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Row of leather-bound storybook volumes with gold bands and highlights. */
export function drawBookRow(ctx, x, y, shelfH, books, ink = PALETTE.inkWarm) {
  let cursorX = x;
  for (const b of books) {
    const bw = b.w;
    const bh = b.h;
    const by = y + shelfH - bh;
    ctx.save();
    if (b.tilt) {
      ctx.translate(cursorX + bw * 0.5, y + shelfH);
      ctx.rotate(b.tilt);
      ctx.translate(-(cursorX + bw * 0.5), -(y + shelfH));
    }
    const grad = ctx.createLinearGradient(cursorX, by, cursorX + bw, by);
    grad.addColorStop(0, b.color);
    grad.addColorStop(0.28, b.highlight || b.color);
    grad.addColorStop(1, b.shade || b.color);
    roundedRectPath(ctx, cursorX, by, bw, bh, 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.15;
    ctx.stroke();

    // Decorative gold spine bands
    ctx.fillStyle = b.band || '#e4be6c';
    ctx.fillRect(cursorX + 1.5, by + 6, bw - 3, 2.2);
    ctx.fillRect(cursorX + 1.5, by + bh - 9, bw - 3, 2.2);
    if (b.midBand !== false) {
      ctx.fillRect(cursorX + 2.5, by + bh * 0.45, bw - 5, 1.8);
    }
    if (b.ribbon) {
      // Draped silk bookmark ribbon with clean notched swallowtail end
      ctx.beginPath();
      ctx.moveTo(cursorX + bw * 0.5 - 3.5, by + bh);
      ctx.lineTo(cursorX + bw * 0.5 + 3.5, by + bh);
      ctx.lineTo(cursorX + bw * 0.5 + 4, by + bh + 12);
      ctx.lineTo(cursorX + bw * 0.5, by + bh + 8.5);
      ctx.lineTo(cursorX + bw * 0.5 - 4, by + bh + 12);
      ctx.closePath();
      ctx.fillStyle = b.ribbon;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();
    cursorX += bw + (b.gap ?? 1.5);
  }
}

/** Striped scalloped storefront awning with pleated shadows. */
export function drawFabricAwning(ctx, x, y, w, h, stripes, cA, cB, ink = PALETTE.inkWarm, trimColor = '#f2d389') {
  const sw = w / stripes;
  const dropH = h * 0.72;
  const scallopR = sw * 0.5;
  ctx.save();
  // Soft cast shadow underneath awning
  ctx.fillStyle = 'rgba(26, 14, 9, 0.26)';
  ctx.fillRect(x + 4, y + dropH + 4, w - 8, 12);

  for (let i = 0; i < stripes; i++) {
    const sx = x + i * sw;
    const isAlt = i % 2 === 1;
    const col = typeof cA === 'function' ? cA(i) : isAlt ? cB : cA;

    // Sloped upper canopy stripe
    ctx.beginPath();
    ctx.moveTo(sx + 6 * ((i / stripes) - 0.5), y);
    ctx.lineTo(sx + sw + 6 * (((i + 1) / stripes) - 0.5), y);
    ctx.lineTo(sx + sw, y + dropH);
    ctx.lineTo(sx, y + dropH);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Hanging scalloped valance lobe
    ctx.beginPath();
    ctx.moveTo(sx, y + dropH);
    ctx.lineTo(sx + sw, y + dropH);
    ctx.lineTo(sx + sw, y + dropH + 6);
    ctx.arc(sx + scallopR, y + dropH + 6, scallopR, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.fillStyle = 'rgba(28, 14, 10, 0.14)';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    if (trimColor) {
      ctx.beginPath();
      ctx.arc(sx + scallopR, y + dropH + 6, scallopR - 2, 0.15, Math.PI - 0.15, false);
      ctx.strokeStyle = trimColor;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Shimmering storybook water surface with reflection ribbons. */
export function drawWaterSurface(ctx, x, y, w, h, cTop, cBot, rippleColor = 'rgba(235, 252, 255, 0.34)', seed = 21) {
  const rng = createRng(seed);
  ctx.save();
  verticalGrad(ctx, x, y, w, h, [
    [0, cTop],
    [0.55, cBot],
    [1, '#0e3c4c'],
  ]);

  ctx.strokeStyle = rippleColor;
  ctx.lineCap = 'round';
  for (let i = 0; i < 36; i++) {
    const ry = y + 6 + rng() * (h - 12);
    const rx = x + rng() * (w - 40);
    const len = 14 + rng() * 44;
    ctx.lineWidth = 1 + rng() * 1.5;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx + len * 0.5, ry + (rng() - 0.5) * 3, rx + len, ry);
    ctx.stroke();
  }
  ctx.restore();
}

/** Soft gouache storybook cloud puff. */
export function drawCloud(ctx, cx, cy, scale = 1, fill = '#fff7e8', shade = '#e7d7c2') {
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

/** Glazed ceramic / terracotta pot. */
export function drawCeramicPot(ctx, cx, bottomY, w, h, bodyColor, rimColor, ink = PALETTE.inkWarm) {
  const topY = bottomY - h;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.44, topY + 6);
  ctx.lineTo(cx + w * 0.44, topY + 6);
  ctx.lineTo(cx + w * 0.32, bottomY);
  ctx.lineTo(cx - w * 0.32, bottomY);
  ctx.closePath();
  ctx.fillStyle = bodyColor;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Specular streak
  ctx.fillStyle = 'rgba(255, 245, 225, 0.26)';
  ctx.fillRect(cx - w * 0.28, topY + 9, w * 0.12, h - 13);

  // Rolled rim
  inkRect(ctx, cx - w * 0.5, topY, w, 7.5, rimColor, ink, 1.3, 3);
  ctx.restore();
}

/** Hanging or mounted brass/wrought-iron lantern. */
export function drawBrassLantern(ctx, cx, cy, scale = 1, lit = true, glassColor = '#ffe28c', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  if (lit) {
    drawWarmGlow(ctx, 0, 2, 34, 'rgba(255, 226, 134, 0.52)', 'rgba(255, 184, 72, 0.16)');
  }

  // Lantern glass body
  ctx.beginPath();
  ctx.moveTo(-9, -8);
  ctx.lineTo(9, -8);
  ctx.lineTo(7, 11);
  ctx.lineTo(-7, 11);
  ctx.closePath();
  ctx.fillStyle = lit ? glassColor : '#6b868e';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Internal candle flame if lit
  if (lit) {
    ctx.beginPath();
    ctx.ellipse(0, 2, 3.2, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff9d6';
    ctx.fill();
  }

  // Brass cap and base
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.quadraticCurveTo(0, -19, 12, -8);
  ctx.closePath();
  ctx.fillStyle = '#c89643';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Hanging ring
  ctx.beginPath();
  ctx.arc(0, -16, 3.2, 0, Math.PI * 2);
  ctx.strokeStyle = '#dfba69';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Base finial
  inkRect(ctx, -8.5, 11, 17, 3.5, '#a87831', ink, 1.2, 1.5);
  ctx.beginPath();
  ctx.moveTo(-3, 14.5);
  ctx.lineTo(3, 14.5);
  ctx.lineTo(0, 19);
  ctx.closePath();
  ctx.fillStyle = '#c89643';
  ctx.fill();
  ctx.stroke();

  // Vertical brass ribs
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

/** Multi-point star polygon. */
export function drawStar(ctx, cx, cy, spikes, outerR, innerR, fill, stroke = PALETTE.inkWarm, lw = 1.1) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const ang = (i * Math.PI) / spikes - Math.PI / 2;
    const px = cx + Math.cos(ang) * r;
    const py = cy + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}
