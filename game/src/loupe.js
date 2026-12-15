// Synchronized Dual-Panel Optical Magnifying Loupe.
// Draws magnified crops from the 2x supersampled Left & Right plates simultaneously.

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from './config.js';

export function drawDualLoupe(ctx, state) {
  const { plates, pointer } = state;
  if (!plates) return;

  const px = Math.max(8, Math.min(PLATE_W - 8, pointer.plateX));
  const py = Math.max(8, Math.min(PLATE_H - 8, pointer.plateY));
  const radius = RULES.loupeRadius;
  const zoom = RULES.loupeZoom;
  const scale = plates.scale || 2;

  const renderSingleLens = (panel, plateCanvas, tag) => {
    const cx = panel.x + px;
    const cy = panel.y + py;

    ctx.save();
    // Soft brass drop shadow beneath magnifying ring
    ctx.shadowColor = 'rgba(8, 4, 2, 0.65)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = '#332215';
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Clip circular optical glass lens
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    // Dark velvet backing if magnifying near plate corners
    ctx.fillStyle = '#1b120c';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    // Draw zoomed plate crop from 2x supersampled source canvas
    const srcHalf = (radius / zoom) * scale;
    const sx = px * scale - srcHalf;
    const sy = py * scale - srcHalf;
    const sSize = srcHalf * 2;
    ctx.drawImage(plateCanvas, sx, sy, sSize, sSize, cx - radius, cy - radius, radius * 2, radius * 2);

    // Delicate optical glass curvature sheen & inner rim shadow
    const glassGrad = ctx.createRadialGradient(
      cx - radius * 0.28,
      cy - radius * 0.3,
      radius * 0.1,
      cx,
      cy,
      radius
    );
    glassGrad.addColorStop(0, 'rgba(255, 252, 238, 0.22)');
    glassGrad.addColorStop(0.65, 'rgba(255, 250, 230, 0.02)');
    glassGrad.addColorStop(1, 'rgba(20, 12, 8, 0.32)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    // Subtle brass sighting crosshair
    ctx.strokeStyle = 'rgba(255, 224, 134, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy);
    ctx.lineTo(cx - 4, cy);
    ctx.moveTo(cx + 4, cy);
    ctx.lineTo(cx + 12, cy);
    ctx.moveTo(cx, cy - 12);
    ctx.lineTo(cx, cy - 4);
    ctx.moveTo(cx, cy + 4);
    ctx.lineTo(cx, cy + 12);
    ctx.stroke();
    ctx.restore();

    // Beveled antique-brass outer lens bezel
    const ringGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    ringGrad.addColorStop(0, '#fff0ba');
    ringGrad.addColorStop(0.32, '#d4a347');
    ringGrad.addColorStop(0.7, '#7d591e');
    ringGrad.addColorStop(1, '#f2cf7e');

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3, 0, Math.PI * 2);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
    ctx.strokeStyle = '#1c120b';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#291a10';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tiny engraved brass badge ("2.2× A" / "2.2× B")
    const badgeY = cy + radius + 12 > panel.y + panel.h - 10 ? cy - radius - 14 : cy + radius + 12;
    ctx.fillStyle = 'rgba(28, 18, 12, 0.92)';
    ctx.strokeStyle = '#d9ac52';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - 26, badgeY - 9, 52, 17, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8dea0';
    ctx.font = '700 10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, cx, badgeY);
    ctx.restore();
  };

  renderSingleLens(LEFT_PANEL, plates.left, '2.2× A');
  renderSingleLens(RIGHT_PANEL, plates.right, '2.2× B');
}
