// Deterministic PRNG, watercolor paper tooth texture, and warm-ink gouache drawing primitives.

import { PALETTE } from '../config.js';

let cachedPaperTile = null;

export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getPaperGrainTile() {
  if (cachedPaperTile) return cachedPaperTile;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d', { willReadFrequently: true });
  const rng = createRng(918273);
  // Neutral paper fibers modulate both highlights and shadows under soft light.
  const tooth = g.createImageData(size, size);
  for (let i = 0; i < tooth.data.length; i += 4) {
    const value = 45 + 178 * rng();
    tooth.data.set([value + 6, value, value - 10, 255], i);
  }
  g.putImageData(tooth, 0, 0);
  for (let i = 0; i < 3800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.6 + rng() * 1.4;
    g.fillStyle = rng() > 0.48 ? 'rgba(86,62,40,0.05)' : 'rgba(255,250,236,0.065)';
    g.fillRect(x, y, r, r);
  }
  g.lineWidth = 0.7;
  for (let i = 0; i < 240; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const len = 5 + rng() * 14;
    const ang = rng() * Math.PI * 2;
    g.strokeStyle = i % 2 === 0 ? 'rgba(104,76,48,0.042)' : 'rgba(255,248,232,0.052)';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.stroke();
  }
  cachedPaperTile = c;
  return c;
}

export function applyPaperFinish(ctx, w, h, grainAlpha = 0.09, vignetteTint = 'rgba(20,12,7,0.28)') {
  const tile = getPaperGrainTile();
  ctx.save();
  ctx.globalAlpha = grainAlpha * 1.65;
  ctx.globalCompositeOperation = 'soft-light';
  const pat = ctx.createPattern(tile, 'repeat');
  if (pat) {
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();

  ctx.save();
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.47, Math.min(w, h) * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, vignetteTint);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

export function vGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [off, col] of stops) g.addColorStop(off, col);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function roundedPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function inkRect(ctx, x, y, w, h, fill, stroke = PALETTE.inkWarm, lw = 1.35, r = 0) {
  if (r > 0) roundedPath(ctx, x, y, w, h, r);
  else {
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

export function inkCircle(ctx, x, y, r, fill, stroke = PALETTE.inkWarm, lw = 1.35) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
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

export function inkPoly(ctx, pts, fill, stroke = PALETTE.inkWarm, lw = 1.3) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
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
}

export function dropShadow(ctx, cx, cy, rx, ry, alpha = 0.28) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx, ry);
  const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  shade.addColorStop(0, `rgba(18,10,6,${alpha})`);
  shade.addColorStop(.68, `rgba(18,10,6,${alpha * .75})`);
  shade.addColorStop(1, 'rgba(18,10,6,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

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
