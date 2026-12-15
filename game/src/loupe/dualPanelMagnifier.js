// Synchronized Dual-Panel 2.4x Optical Magnifying Loupe.
// Samples directly from 2x supersampled Left & Right plates simultaneously for crisp zoomed inspection.

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from '../config.js';

export function drawDualPanelMagnifier(ctx, state) {
  const { plates, pointer } = state;
  if (!plates) return;

  const px = Math.max(10, Math.min(PLATE_W - 10, pointer.plateX));
  const py = Math.max(10, Math.min(PLATE_H - 10, pointer.plateY));
  const radius = RULES.loupeRadius;
  const zoom = RULES.loupeZoom;
  const scale = plates.scale || 2;

  const renderLens = (panel, plateCanvas, badgeText) => {
    const cx = panel.x + px;
    const cy = panel.y + py;

    ctx.save();
    // Mahogany brass handle angled away from center props (lower-left when near left edge, lower-right otherwise)
    const handleAng = px < 220 ? 1.98 : 0.76;
    const hx1 = cx + Math.cos(handleAng) * (radius + 4);
    const hy1 = cy + Math.sin(handleAng) * (radius + 4);
    const hx2 = cx + Math.cos(handleAng) * (radius + 34);
    const hy2 = cy + Math.sin(handleAng) * (radius + 34);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#180f09';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(hx1, hy1);
    ctx.lineTo(hx2, hy2);
    ctx.stroke();
    ctx.strokeStyle = '#6e4223';
    ctx.lineWidth = 9.5;
    ctx.stroke();
    ctx.strokeStyle = '#e5bd67';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(hx1, hy1);
    ctx.lineTo(cx + Math.cos(handleAng) * (radius + 14), cy + Math.sin(handleAng) * (radius + 14));
    ctx.stroke();

    // Elevated shadow beneath optical brass ring
    ctx.shadowColor = 'rgba(8,4,2,0.72)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = '#2c1c12';
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Clip optical glass interior & draw magnified 2.4x crop from supersampled plate
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#1a110b';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const srcHalf = (radius / zoom) * scale;
    ctx.drawImage(
      plateCanvas,
      px * scale - srcHalf,
      py * scale - srcHalf,
      srcHalf * 2,
      srcHalf * 2,
      cx - radius,
      cy - radius,
      radius * 2,
      radius * 2
    );

    // Subtle curved crystal lens highlight + rim shading
    const gl = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.32, radius * 0.08, cx, cy, radius);
    gl.addColorStop(0, 'rgba(255,254,242,0.28)');
    gl.addColorStop(0.55, 'rgba(255,250,232,0.03)');
    gl.addColorStop(1, 'rgba(18,10,6,0.34)');
    ctx.fillStyle = gl;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    // Specular glass arc
    ctx.strokeStyle = 'rgba(255,255,245,0.42)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 9, Math.PI * 1.12, Math.PI * 1.44);
    ctx.stroke();

    // Fine brass reticle crosshair
    ctx.strokeStyle = 'rgba(255,226,138,0.72)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - 13, cy);
    ctx.lineTo(cx - 4, cy);
    ctx.moveTo(cx + 4, cy);
    ctx.lineTo(cx + 13, cy);
    ctx.moveTo(cx, cy - 13);
    ctx.lineTo(cx, cy - 4);
    ctx.moveTo(cx, cy + 4);
    ctx.lineTo(cx, cy + 13);
    ctx.stroke();
    ctx.restore();

    // Beveled antique-brass bezel ring
    const rg = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    rg.addColorStop(0, '#fff4c4');
    rg.addColorStop(0.32, '#dfa94b');
    rg.addColorStop(0.68, '#7a561d');
    rg.addColorStop(1, '#f7d889');
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = rg;
    ctx.lineWidth = 6.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#191009';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Crisp engraved magnification badge above lens
    const badgeY = cy - radius - 17 < panel.y + 18 ? cy + radius + 17 : cy - radius - 17;
    const badgeX = Math.max(panel.x + 54, Math.min(panel.x + panel.w - 54, cx));
    ctx.fillStyle = 'rgba(26,16,10,0.94)';
    ctx.strokeStyle = '#f2cc70';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(badgeX - 48, badgeY - 10, 96, 20, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, badgeX, badgeY + 0.5);
    ctx.restore();
  };

  renderLens(LEFT_PANEL, plates.left, '◎ 2.4× LOUPE A');
  renderLens(RIGHT_PANEL, plates.right, '◎ 2.4× LOUPE B');
}
