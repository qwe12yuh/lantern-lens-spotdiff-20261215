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

/**
 * Render the 365nm UV prism optical interior inside an already-clipped circular loupe viewport.
 * Plate A shows crisp archival paper calibration; Plate B fluoresces with cyan-violet reagent
 * contours and Tell-code micro-traces around forged slips within the optical field!
 */
export function renderUvFluorescencePass(ctx, opts) {
  const { cx, cy, radius, px, py, zoom, state, isVariantPlate, tint } = opts;

  ctx.save();
  // Deep ultraviolet spectral wash
  ctx.fillStyle = tint || 'rgba(104, 68, 224, 0.24)';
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

  if (isVariantPlate) {
    for (const d of visibleSlips) {
      const mx = cx + (d.x - px) * zoom;
      const my = cy + (d.y - py) * zoom;
      const mr = Math.min(radius * 0.88, d.r * zoom * 0.64);
      const tell = getTellFamily(d.tell);

      // Luminous cyan-violet fluorescent reagent wash over forged brushstrokes (crisp even at thumbnail scale!)
      const fluo = ctx.createRadialGradient(mx, my, 4, mx, my, mr * 1.28);
      fluo.addColorStop(0, 'rgba(84, 255, 240, 0.44)');
      fluo.addColorStop(0.55, 'rgba(138, 120, 255, 0.24)');
      fluo.addColorStop(1, 'rgba(116, 78, 235, 0)');
      ctx.fillStyle = fluo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Double-glowing cyan-violet fluorescent brushwork contour arcs around forged slip
      ctx.save();
      ctx.shadowColor = 'rgba(72, 255, 244, 0.92)';
      ctx.shadowBlur = 9;
      ctx.strokeStyle = 'rgba(128, 255, 246, 0.96)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([10, 5, 3, 5]);
      ctx.beginPath();
      ctx.arc(mx, my, mr, -0.4, Math.PI * 1.65);
      ctx.stroke();
      ctx.setLineDash([]);
      // Secondary inner reagent arc
      ctx.strokeStyle = 'rgba(210, 174, 255, 0.78)';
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
        ctx.fillStyle = i % 2 === 0 ? 'rgba(148, 255, 248, 0.96)' : 'rgba(228, 194, 255, 0.9)';
        ctx.beginPath();
        ctx.arc(sx, sy, i % 2 === 0 ? 2.2 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // High-contrast UV watermark Tell badge inside bottom edge of forged region
      const tagY = Math.min(cy + radius - 14, my + mr * 0.76);
      const tagX = Math.max(cx - radius + 36, Math.min(cx + radius - 36, mx));
      ctx.fillStyle = 'rgba(14, 10, 38, 0.92)';
      ctx.strokeStyle = 'rgba(118, 255, 246, 0.95)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(tagX - 38, tagY - 8, 76, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#b4ffff';
      ctx.font = '900 8.8px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`UV · ${tell.code}`, tagX, tagY + 0.5);
    }
  } else if (visibleSlips.length > 0) {
    // Archival Original Plate A: crisp clean verification watermark stamp showing original unaltered ink
    const tagY = cy + radius - 14;
    ctx.fillStyle = 'rgba(22, 16, 46, 0.76)';
    ctx.strokeStyle = 'rgba(182, 166, 255, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(cx - 41, tagY - 7.5, 82, 15, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ddd0ff';
    ctx.font = '800 8.5px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('INK · ORIGINAL', cx, tagY + 0.5);
  }

  ctx.restore();
}
