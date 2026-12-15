// Botanical & fauna storybook illustrators: layered foliage, palm fans, pots, cats, owls, birds, koi, butterflies.

import { PALETTE } from '../config.js';
import { createRng, drawStar, inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawFoliageCluster(ctx, cx, cy, rx, ry, colors, seed = 13, ink = '#192b1d') {
  const rng = createRng(seed);
  const [cShadow, cMid, cLight] = colors;
  ctx.save();
  const puffs = [];
  for (let i = 0; i < 11; i++) {
    const ang = (i / 11) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const dist = 0.32 + rng() * 0.5;
    puffs.push({
      px: cx + Math.cos(ang) * rx * dist,
      py: cy + Math.sin(ang) * ry * dist,
      pr: Math.min(rx, ry) * (0.34 + rng() * 0.24),
    });
  }
  puffs.push({ px: cx, py: cy, pr: Math.min(rx, ry) * 0.52 });
  ctx.fillStyle = cShadow;
  for (const p of puffs) {
    ctx.beginPath();
    ctx.arc(p.px, p.py + 3, p.pr * 1.04, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const { px, py, pr } of puffs) {
    const lit = py <= cy + ry * .24;
    const crown = ctx.createRadialGradient(px - pr * .25, py - pr * .52, 0, px, py, pr);
    crown.addColorStop(0, lit ? cLight : cMid);
    crown.addColorStop(.54, cMid);
    crown.addColorStop(1, cShadow);
    inkCircle(ctx, px, py, pr, crown, ink, .86);
    // Tapered paired leaves follow the lit edge of each crown.
    const pairs = pr > 12 ? 9 : 3;
    for (let i = 0; i < pairs; i++) {
      const a = rng() * 5.4 - 4.3;
      const d = (.12 + rng() * .56) * pr;
      const size = pr * (.16 + rng() * .16);
      ctx.save();
      ctx.translate(px + Math.cos(a) * d, py + Math.sin(a) * d);
      ctx.rotate(a);
      ctx.scale(size, size);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(.2, side * .9, 1.28, side * .65);
        ctx.quadraticCurveTo(.86, side * .04, 0, 0);
        ctx.fillStyle = side === 1 ? '#102e2a62' : lit && i % 3 === 0 ? '#edff939e' : cLight;
        ctx.fill();
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

export function drawPalmFan(ctx, ox, oy, count, len, spread, startAng, c1 = '#2a7d4a', c2 = '#46a160', ink = '#182b20') {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const ang = startAng + (i / Math.max(1, count - 1) - 0.5) * spread;
    const ex = ox + Math.cos(ang) * len;
    const ey = oy + Math.sin(ang) * len;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.quadraticCurveTo(ox + Math.cos(ang - 0.22) * len * 0.58, oy + Math.sin(ang - 0.22) * len * 0.58, ex, ey);
    ctx.quadraticCurveTo(ox + Math.cos(ang + 0.22) * len * 0.58, oy + Math.sin(ang + 0.22) * len * 0.58, ox, oy);
    ctx.fillStyle = i % 2 === 0 ? c1 : c2;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCeramicPot(ctx, cx, bottomY, w, h, bodyColor, rimColor, ink = PALETTE.inkWarm) {
  const topY = bottomY - h;
  ctx.save();
  inkPoly(
    ctx,
    [
      [cx - w * 0.44, topY + 6],
      [cx + w * 0.44, topY + 6],
      [cx + w * 0.32, bottomY],
      [cx - w * 0.32, bottomY],
    ],
    bodyColor,
    ink,
    1.3
  );
  ctx.fillStyle = 'rgba(255,245,225,0.26)';
  ctx.fillRect(cx - w * 0.28, topY + 9, w * 0.12, h - 13);
  inkRect(ctx, cx - w * 0.5, topY, w, 7.5, rimColor, ink, 1.3, 3);
  ctx.restore();
}

export function drawTabbyCat(ctx, cx, cy, variant = 'sleeping', ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  if (variant === 'vanished') {
    // Sleeping tabby slipped away — leaves a coiled blue-teal yarn ball & tiny paw print on cushion!
    inkCircle(ctx, 2, 2, 11.5, '#3b95ad', ink, 1.4);
    ctx.strokeStyle = '#9be5f5';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(2, 2, 7.5, 0.3, 2.5);
    ctx.moveTo(-6, 5);
    ctx.quadraticCurveTo(3, -4, 10, 4);
    ctx.moveTo(10, 8);
    ctx.quadraticCurveTo(22, 12, 25, 4);
    ctx.stroke();
    ctx.restore();
    return;
  }
  // Plump curled ginger tabby body
  ctx.beginPath();
  ctx.ellipse(-4, 2, 23, 14, -0.06, 0, Math.PI * 2);
  ctx.fillStyle = '#e08640';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.strokeStyle = '#964419';
  ctx.lineWidth = 2.3;
  ctx.lineCap = 'round';
  for (let s = -10; s <= 5; s += 7) {
    ctx.beginPath();
    ctx.moveTo(s - 4, -10);
    ctx.quadraticCurveTo(s - 6, -2, s - 2, 6);
    ctx.stroke();
  }
  inkCircle(ctx, 15, -3, 11, '#ea974f', ink, 1.4);
  inkPoly(ctx, [[7, -11], [6, -21], [14, -14]], '#ea974f', ink, 1.3);
  inkPoly(ctx, [[18, -13], [24, -22], [25, -10]], '#ea974f', ink, 1.3);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(12, -3, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(20, -3, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  inkCircle(ctx, 16, 0.5, 1.8, '#d96a68', null, 0);
  // Crimson collar + golden bell + tucked tail
  ctx.strokeStyle = '#b82a2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(7, 6);
  ctx.quadraticCurveTo(15, 10, 23, 5);
  ctx.stroke();
  inkCircle(ctx, 15, 11, 3.6, '#ffd45e', ink, 1.1);
  ctx.beginPath();
  ctx.moveTo(-25, 6);
  ctx.bezierCurveTo(-28, 19, -4, 21, 10, 15);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 7.5;
  ctx.stroke();
  ctx.strokeStyle = '#d67838';
  ctx.lineWidth = 4.6;
  ctx.stroke();
  ctx.restore();
}

export function drawBarnOwl(ctx, cx, cy, isVariant = false, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.ellipse(0, 10, 15, 19, 0, 0, Math.PI * 2);
  ctx.fillStyle = isVariant ? '#d8c0a2' : '#f4ece0';
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-11, 12, 6, 13, 0.14, 0, Math.PI * 2);
  ctx.ellipse(11, 12, 6, 13, -0.14, 0, Math.PI * 2);
  ctx.fillStyle = isVariant ? '#8a6649' : '#c9b393';
  ctx.fill();
  ctx.stroke();
  inkCircle(ctx, 0, -8, 13, isVariant ? '#d8c0a2' : '#faf3e6', ink, 1.4);
  ctx.beginPath();
  ctx.ellipse(0, -6, 10, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#fff9ee';
  ctx.fill();
  if (isVariant) {
    inkPoly(ctx, [[-10, -16], [-16, -26], [-4, -19]], '#8a6649', ink, 1.3);
    inkPoly(ctx, [[10, -16], [16, -26], [4, -19]], '#8a6649', ink, 1.3);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-5, -7, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(5, -7, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    inkRect(ctx, -11, 2, 22, 5, '#cc353d', ink, 1, 2);
  } else {
    for (const ex of [-5, 5]) {
      inkCircle(ctx, ex, -8, 3.6, '#ffb833', ink, 1);
      inkCircle(ctx, ex + 0.5, -8, 1.7, '#141118', null, 0);
    }
  }
  inkPoly(ctx, [[-2.5, -5], [2.5, -5], [0, 0]], '#e8a83c', ink, 1);
  ctx.restore();
}

export function drawSongbird(ctx, cx, cy, bodyCol, breastCol, facing = 1, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(facing, 1);
  inkPoly(ctx, [[-9, 2], [-21, -4], [-15, 7]], bodyCol, ink, 1.2);
  ctx.beginPath();
  ctx.ellipse(0, 2, 12, 8.2, -0.14, 0, Math.PI * 2);
  ctx.fillStyle = bodyCol;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(5, 4, 6.2, 4.8, 0, 0, Math.PI * 2);
  ctx.fillStyle = breastCol;
  ctx.fill();
  inkCircle(ctx, 11, -6, 5.8, bodyCol, ink, 1.3);
  inkPoly(ctx, [[16, -7], [22, -5], [16, -3]], '#ffd04d', ink, 1);
  inkCircle(ctx, 13, -7, 1.3, '#141c1a', null, 0);
  ctx.restore();
}

export function drawButterfly(ctx, cx, cy, outerCol, innerCol, angle = -0.24, scale = 1, ink = '#182b20') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(dir * 12, -5, 13, 9, dir * -0.35, 0, Math.PI * 2);
    ctx.fillStyle = outerCol;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(dir * 11, -5, 7, 4.5, dir * -0.35, 0, Math.PI * 2);
    ctx.fillStyle = innerCol;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(dir * 9, 7, 8.2, 6.8, dir * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = outerCol;
    ctx.fill();
    ctx.stroke();
    inkCircle(ctx, dir * 10, 8, 2.1, '#ffffff', null, 0);
  }
  inkRect(ctx, -2, -9, 4, 18, '#241b16', ink, 0.8, 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-1, -9);
  ctx.quadraticCurveTo(-6, -15, -9, -14);
  ctx.moveTo(1, -9);
  ctx.quadraticCurveTo(6, -15, 9, -14);
  ctx.stroke();
  ctx.restore();
}

export function drawKoiFish(ctx, cx, cy, bodyCol, spot1, spot2, facing = 1, ink = '#182b20') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(facing, 1);
  inkPoly(ctx, [[11, 0], [20, -6.5], [17.5, 0], [20, 6.5]], bodyCol, ink, 1);
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 6.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = bodyCol;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.1;
  ctx.stroke();
  inkCircle(ctx, -4, -1, 4, spot1, null, 0);
  inkCircle(ctx, 4, 1, 3.2, spot2, null, 0);
  ctx.restore();
}

export function drawBloomCluster(ctx, pts, col, core, star = false, ink = PALETTE.inkWarm) {
  for (const [fx, fy] of pts) {
    if (star) drawStar(ctx, fx, fy, 7, 6, 3, col, ink, 0.9);
    else {
      inkCircle(ctx, fx, fy, 5, col, ink, 1);
      inkCircle(ctx, fx, fy, 2, core, null, 0);
    }
  }
}
