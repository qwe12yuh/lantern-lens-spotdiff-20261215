// Handcrafted dark-walnut & gilded-brass twin book exhibition frame with interactive oil-wick warmth.

import { LEFT_PANEL, RIGHT_PANEL, STAGE_H, STAGE_W } from '../config.js';

export function drawFolioFrameChrome(ctx, state) {
  const wick = state.wick;
  const warmth = wick ? wick.warmth : 0.2;
  const flare = wick ? wick.flareFlash : 0;
  const soot = wick ? wick.sootFlash : 0;

  ctx.save();
  // Outer carved walnut twin folio backing
  ctx.fillStyle = '#291910';
  ctx.strokeStyle = soot > 0.12 ? '#b85442' : `rgba(222, 178, 86, ${(0.56 + warmth * 0.38).toFixed(3)})`;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(12, 6, STAGE_W - 24, STAGE_H - 12, 12);
  ctx.fill();
  ctx.stroke();

  // Warm oil-lantern brass hairline that brightens as player spots anomalies!
  const glowAlpha = Math.max(0.16, 0.24 + warmth * 0.46 + flare * 0.24 - soot * 0.2);
  ctx.strokeStyle = `rgba(248, 214, 130, ${glowAlpha.toFixed(3)})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(16, 10, STAGE_W - 32, STAGE_H - 20, 9);
  ctx.stroke();

  // Central Book-Spine Brass Hinge Divider
  const sg = ctx.createLinearGradient(628, 0, 652, 0);
  sg.addColorStop(0, '#140c08');
  sg.addColorStop(0.28, '#4a3120');
  sg.addColorStop(0.5, '#d4a24a');
  sg.addColorStop(0.72, '#4a3120');
  sg.addColorStop(1, '#140c08');
  ctx.fillStyle = sg;
  ctx.fillRect(631, 12, 18, STAGE_H - 24);

  // Brass spine evidence-tier rivets (bottom & mid-low)
  for (const [idx, my] of [186, 392, 540].entries()) {
    const lit = wick && wick.litCount >= (idx + 1) * 4;
    if (lit) {
      const mg = ctx.createRadialGradient(640, my, 1, 640, my, 14);
      mg.addColorStop(0, 'rgba(255,228,136,0.72)');
      mg.addColorStop(1, 'rgba(255,190,72,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(640, my, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(640, my, 5.8, 0, Math.PI * 2);
    ctx.fillStyle = lit ? '#ffe694' : '#c99c4a';
    ctx.fill();
    ctx.strokeStyle = '#24160d';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(640, my, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = lit ? '#fff8d6' : '#472d19';
    ctx.fill();
  }

  // Individual Gilded Mats & Engraved Brass Plate Nameplates
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    ctx.strokeStyle = '#d9aa4e';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(panel.x - 2, panel.y - 2, panel.w + 4, panel.h + 4);
    ctx.strokeStyle = '#140c07';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(panel.x - 4, panel.y - 4, panel.w + 8, panel.h + 8);

    const cx = panel.x + panel.w * 0.5;
    ctx.fillStyle = '#21140d';
    ctx.strokeStyle = '#c89b47';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - 96, 2, 192, 16, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f5d996';
    ctx.font = '700 9.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(panel.label, cx, 10.5);
  }

  // Corner brass rivets
  for (const [rx, ry] of [[20, 14], [STAGE_W - 20, 14], [20, STAGE_H - 14], [STAGE_W - 20, STAGE_H - 14]]) {
    ctx.beginPath();
    ctx.arc(rx, ry, 3.1, 0, Math.PI * 2);
    ctx.fillStyle = '#d9ae54';
    ctx.fill();
    ctx.strokeStyle = '#1c110a';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}
