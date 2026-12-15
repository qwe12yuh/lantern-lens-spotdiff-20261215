// Engraving, Belfry, Alembic & Origami Art Kit for Chapters XXI–XXIV.

import { PALETTE } from '../config.js';
import { drawWarmGlow } from './lightingAndPalettes.js';
import { inkCircle, inkPoly, inkRect } from './paperAndBrushKit.js';

export function drawBelfryBell(ctx, cx, cy, col = '#d9a442', clapperCol = '#f7df94', swung = false, ink = PALETTE.inkWarm) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(swung ? 0.24 : -0.18);
  inkRect(ctx, -12, -22, 24, 6, '#5c3720', ink, 1.3, 2);
  ctx.beginPath();
  ctx.moveTo(-10, -16);
  ctx.quadraticCurveTo(-12, 4, -22, 16);
  ctx.lineTo(22, 16);
  ctx.quadraticCurveTo(12, 4, 10, -16);
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  inkRect(ctx, -18, 8, 36, 4, '#fff1b3', ink, 1, 1);
  inkCircle(ctx, 0, 20, 4.5, clapperCol, ink, 1.2);
  ctx.restore();
}

export function drawAlembicRetort(ctx, cx, cy, liquidCol = '#9b6ef2', lit = true, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 29, 0, Math.PI * 2);
  ctx.clip();
  if (lit) drawWarmGlow(ctx, cx, cy + 4, 24, liquidCol + '99', liquidCol + '22');
  // Brass burner tripod stand
  inkRect(ctx, cx - 15, cy + 14, 30, 5, '#c4923e', ink, 1.2, 2);
  // Glass bulbous flask + curved neck spout
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(cx + 2, cy - 12);
  ctx.quadraticCurveTo(cx + 18, cy - 16, cx + 22, cy + 4);
  ctx.stroke();
  ctx.strokeStyle = '#cbeeff';
  ctx.lineWidth = 2.1;
  ctx.stroke();
  inkCircle(ctx, cx - 2, cy + 2, 14, '#2d3a54', ink, 1.5);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx - 2, cy + 2, 12.5, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = lit ? liquidCol : '#4a5568';
  ctx.fillRect(cx - 16, cy, 28, 16);
  ctx.restore();
  inkCircle(ctx, cx - 6, cy - 2, 3, 'rgba(255,255,255,0.45)', null, 0);
  if (lit) {
    ctx.beginPath();
    ctx.ellipse(cx - 2, cy + 12, 3.2, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffbf40';
    ctx.fill();
  }
  ctx.restore();
}

export function drawOrigamiCrane(ctx, cx, cy, col = '#f7ecd4', foldCol = '#e86848', facing = 1, ink = PALETTE.inkSlate) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(facing, 1);
  // Back wing
  inkPoly(ctx, [[-4, 2], [-18, -16], [4, -4]], foldCol, ink, 1.2);
  // Folded diamond torso
  inkPoly(ctx, [[-14, 6], [0, -5], [14, 4], [0, 12]], col, ink, 1.3);
  // Front wing
  inkPoly(ctx, [[-2, 3], [-10, -18], [10, 0]], col, ink, 1.25);
  // Neck & beak
  inkPoly(ctx, [[10, 2], [20, -10], [25, -7], [15, 5]], foldCol, ink, 1.2);
  // Tail
  inkPoly(ctx, [[-12, 5], [-24, -4], [-17, 9]], col, ink, 1.15);
  ctx.restore();
}

export function drawEngravingRoller(ctx, cx, cy, col = '#d4a348', accent = '#2e8a6b', reversed = false, ink = PALETTE.inkForest) {
  ctx.save();
  ctx.translate(cx, cy);
  if (reversed) ctx.scale(-1, 1);
  inkRect(ctx, -20, -10, 40, 20, col, ink, 1.5, 4);
  for (let x = -14; x <= 14; x += 7) {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, -9);
    ctx.lineTo(x, 9);
    ctx.stroke();
  }
  inkRect(ctx, -26, -3, 6, 6, '#5c3c20', ink, 1.1, 1);
  inkRect(ctx, 20, -3, 6, 6, '#5c3c20', ink, 1.1, 1);
  inkPoly(ctx, [[18, -10], [26, -18], [29, -15], [22, -8]], '#f5d273', ink, 1.1);
  ctx.restore();
}

export function drawBullionStack(ctx, cx, cy, count = 3, col = '#f2c44e', ink = PALETTE.inkForest) {
  ctx.save();
  ctx.translate(cx, cy);
  const drawBar = (bx, by) => {
    inkPoly(ctx, [[bx - 13, by + 6], [bx - 9, by - 5], [bx + 9, by - 5], [bx + 13, by + 6]], col, ink, 1.3);
    inkPoly(ctx, [[bx - 7, by - 3], [bx + 7, by - 3], [bx + 9, by + 2], [bx - 9, by + 2]], '#fff2b0', null, 0);
  };
  drawBar(-11, 8);
  drawBar(11, 8);
  if (count >= 3) drawBar(0, -4);
  ctx.restore();
}
