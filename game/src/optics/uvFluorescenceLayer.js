// Real 365nm UV Fluorescence Optical Pass for the Synchronized 2.4x Dual-Panel Brass Loupe.
// Reveals glowing cyan-violet reagent brushstrokes, watermark arcs & archival paper-fiber verification
// traces inside the UV lens on forged Plate B zones while every difference remains 100% fair in Daylight.

import { getTellFamily } from '../deduction/forensicTells.js';

/** Draw fine deterministic archival paper-fiber streaks visible under 365nm UV illumination. */
const drawArchivalUvFibers = (ctx, cx, cy, radius, px, py, zoom, isVariantPlate) => {
  ctx.save();
  ctx.strokeStyle = isVariantPlate ? 'rgba(130, 245, 255, 0.14)' : 'rgba(176, 152, 255, 0.13)';
  ctx.lineWidth = 0.9;
  const grid = 22;
  const startX = Math.floor((px - radius / zoom) / grid) * grid;
  const endX = px + radius / zoom + grid;
  const startY = Math.floor((py - radius / zoom) / grid) * grid;
  const endY = py + radius / zoom + grid;

  for (let gy = startY; gy <= endY; gy += grid) {
    for (let gx = startX; gx <= endX; gx += grid) {
      const h = ((gx * 73856093) ^ (gy * 19349663)) >>> 0;
      const fx = cx + (gx + ((h % 13) - 6) - px) * zoom;
      const fy = cy + (gy + (((h >> 5) % 13) - 6) - py) * zoom;
      if (Math.hypot(fx - cx, fy - cy) > radius - 6) continue;
      const ang = ((h >> 10) % 314) / 100;
      const len = 6 + ((h >> 18) % 8);
      ctx.beginPath();
      ctx.moveTo(fx - Math.cos(ang) * len * 0.5, fy - Math.sin(ang) * len * 0.5);
      ctx.lineTo(fx + Math.cos(ang) * len * 0.5, fy + Math.sin(ang) * len * 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// Cache only changed pigments, sampled once from the actual supersampled pair.
// Pale paper stays dark under Wood's glass, warm dyes emit pink and mineral whites emit cyan.
const emissions = new WeakMap();
const pigmentMask = ({ left, right, scale }, diff, variant) => {
  const plate = variant ? right : left;
  if (!emissions.has(plate)) emissions.set(plate, new Map());
  const cache = emissions.get(plate);
  if (cache.has(diff)) return cache.get(diff);

  const size = 2 * diff.r * scale;
  const x = (diff.x - diff.r) * scale;
  const y = (diff.y - diff.r) * scale;
  const mask = document.createElement('canvas');
  mask.width = mask.height = size;
  const image = plate.getContext('2d').getImageData(x, y, size, size);
  const other = (variant ? left : right).getContext('2d').getImageData(x, y, size, size).data;
  const pixels = image.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
    const delta = Math.abs(r-other[i]) + Math.abs(g-other[i+1]) + Math.abs(b-other[i+2]);
    const warm = Math.min(1, Math.max(0, (r-g) / 58));
    const gold = Math.min(1, Math.max(0, (g-b) / 52));
    const energy = Math.max(r, g, b) / 215;
    const chroma = Math.max(r,g,b) - Math.min(r,g,b);
    const response = Math.max((chroma - 36) / 50, (Math.min(r,g,b) - 185) / 32);
    pixels[i] = (26 + 245 * warm + 200 * gold) * energy;
    pixels[i+1] = (255 - warm * 211 + gold * 135) * energy;
    pixels[i+2] = (255 - gold * 205 - warm * 47) * energy;
    pixels[i+3] = Math.min(240, delta * 1.8) * Math.min(1, Math.max(0, response)) * (variant ? 1 : .84);
  }
  mask.getContext('2d').putImageData(image, 0, 0);
  cache.set(diff, mask);
  return mask;
};

/**
 * Render the 365nm UV prism optical interior inside an already-clipped circular loupe viewport.
 * Plate A shows crisp archival paper calibration; Plate B fluoresces with cyan-violet reagent
 * contours and Tell-code micro-traces around forged slips within the optical field!
 */
export function renderUvFluorescencePass(ctx, opts) {
  const { cx, cy, radius, px, py, zoom, state, isVariantPlate, tint } = opts;

  ctx.save();
  // Deep ultraviolet spectral wash
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = tint;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1c006748';
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // Archival paper-fiber verification grid in plate coordinates (moves naturally as you pan!)
  drawArchivalUvFibers(ctx, cx, cy, radius, px, py, zoom, isVariantPlate);

  // Delicate 365nm optical calibration ring inside the prism
  ctx.strokeStyle = isVariantPlate ? 'rgba(118, 250, 255, 0.44)' : 'rgba(182, 166, 255, 0.34)';
  ctx.lineWidth = 1.15;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.66, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Check anomalies visible inside the magnified optical cone
  const visibleSlips = state.chapter.diffs.filter(
    (d) => Math.hypot((d.x - px) * zoom, (d.y - py) * zoom) <= radius + d.r * zoom * 0.7
  );

  for (const d of visibleSlips) {
    const mx = cx + (d.x - px) * zoom;
    const my = cy + (d.y - py) * zoom;
    const half = d.r * zoom;
    ctx.save();
    ctx.shadowColor = isVariantPlate ? '#00f6ff' : '#ff3de7';
    ctx.shadowBlur = 10;
    ctx.drawImage(pigmentMask(state.plates, d, isVariantPlate), mx-half, my-half, half*2, half*2);
    ctx.restore();

    if (isVariantPlate) {
      const mr = Math.min(radius * .80, half * .79);
      // Double-glowing cyan-violet fluorescent brushwork contour arcs around forged slip
      ctx.save();
      ctx.shadowColor = 'rgba(72, 255, 244, 0.92)';
      ctx.shadowBlur = 9;
      ctx.strokeStyle = 'rgba(128, 255, 246, 0.96)';
      ctx.lineWidth = 3.4;
      ctx.setLineDash([10, 5, 3, 5]);
      ctx.beginPath();
      ctx.arc(mx, my, mr, -0.4, Math.PI * 1.65);
      ctx.stroke();
      ctx.setLineDash([]);
      // Secondary inner reagent arc
      ctx.strokeStyle = '#ff67df';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 0.84, 0.5, Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();

      // Crisp luminous fluorescent pigment micro-speckles along forged contour
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + 0.28;
        const sx = mx + Math.cos(a) * (mr * 0.86);
        const sy = my + Math.sin(a) * (mr * 0.86);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(148, 255, 248, 0.96)' : '#ffb64e';
        ctx.beginPath();
        ctx.arc(sx, sy, i % 2 === 0 ? 2.2 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

    }
  }

  // A single centered legend stays inside the glass, even between two anomalies.
  const nearest = visibleSlips.sort((a,b) =>
    Math.hypot(a.x-px, a.y-py) - Math.hypot(b.x-px, b.y-py))[0];
  if (nearest) {
    const tagY = cy + radius - 19;
    ctx.fillStyle = '#0e0829';
    ctx.strokeStyle = isVariantPlate ? '#51faff' : '#bf92ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - 40, tagY - 8, 80, 16, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isVariantPlate ? '#a3ffff' : '#f3ddff';
    ctx.font = '900 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isVariantPlate ? `UV · ${getTellFamily(nearest.tell).code}` : 'ORIGINAL', cx, tagY + .5);
  }
  ctx.restore();
}
