// Handcrafted dark-walnut & gilded-brass twin book exhibition frame with interactive lantern warmth.

import { LEFT_PANEL, RIGHT_PANEL, STAGE_H, STAGE_W } from '../config.js';

export function drawFolioFrameChrome(ctx, state) {
  const lantern = state.lantern;
  const warmth = lantern ? lantern.warmth : 0.2;
  const bloom = lantern ? lantern.bloomFlash : 0;
  const dim = lantern ? lantern.dimFlash : 0;

  ctx.save();
  // Outer carved walnut twin folio backing
  ctx.fillStyle = '#2c1b12';
  ctx.strokeStyle = dim > 0.1 ? '#b85442' : `rgba(218, 172, 82, ${(0.58 + warmth * 0.36).toFixed(3)})`;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(12, 7, STAGE_W - 24, STAGE_H - 14, 12);
  ctx.fill();
  ctx.stroke();

  // Warm lantern-lit brass hairline that brightens as player relights lanterns!
  const glowAlpha = Math.max(0.18, 0.25 + warmth * 0.45 + bloom * 0.25 - dim * 0.2);
  ctx.strokeStyle = `rgba(248, 214, 130, ${glowAlpha.toFixed(3)})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(16, 11, STAGE_W - 32, STAGE_H - 22, 9);
  ctx.stroke();

  // Central Book-Spine Brass Hinge Divider
  const sg = ctx.createLinearGradient(628, 0, 652, 0);
  sg.addColorStop(0, '#140c08');
  sg.addColorStop(0.28, '#4a3120');
  sg.addColorStop(0.5, '#d4a24a');
  sg.addColorStop(0.72, '#4a3120');
  sg.addColorStop(1, '#140c08');
  ctx.fillStyle = sg;
  ctx.fillRect(631, 13, 18, STAGE_H - 26);

  // Brass spine lantern medallions (glow brighter as lanterns relight!)
  for (const [idx, my] of [78, 309, 540].entries()) {
    const lit = lantern && lantern.litCount >= (idx + 1) * 3;
    if (lit) {
      const mg = ctx.createRadialGradient(640, my, 1, 640, my, 15);
      mg.addColorStop(0, 'rgba(255,228,136,0.75)');
      mg.addColorStop(1, 'rgba(255,190,72,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(640, my, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(640, my, 6.4, 0, Math.PI * 2);
    ctx.fillStyle = lit ? '#ffe694' : '#d6aa54';
    ctx.fill();
    ctx.strokeStyle = '#24160d';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(640, my, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = lit ? '#fff8d6' : '#472d19';
    ctx.fill();
  }

  // Individual Gilded Mats & Engraved Brass Nameplates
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
    ctx.roundRect(cx - 86, 3, 172, 17, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f5d996';
    ctx.font = '700 10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(panel.label, cx, 12);
  }

  // Corner brass rivets
  for (const [rx, ry] of [[20, 15], [STAGE_W - 20, 15], [20, STAGE_H - 15], [STAGE_W - 20, STAGE_H - 15]]) {
    ctx.beginPath();
    ctx.arc(rx, ry, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#d9ae54';
    ctx.fill();
    ctx.strokeStyle = '#1c110a';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}
