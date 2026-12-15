// Ornate numbered Forensic Evidence Markers on BOTH plates, outer sparkles, soot puffs,
// narrated callouts & prescriptive miss ripples with directional compass bearing arrow.

import { PALETTE } from '../config.js';

export function drawNumberedFoundMarker(ctx, panel, diff, meta, elapsed) {
  const cx = panel.x + diff.x;
  const cy = panel.y + diff.y;
  const t = Math.min(1, meta.animAge / 0.36);
  const easeOutBack = 1 + 1.45 * Math.pow(t - 1, 3) + 0.75 * Math.pow(t - 1, 2);
  const r = (diff.r + 3) * (0.86 + 0.14 * easeOutBack);
  const sweep = Math.min(1, meta.animAge / 0.28) * Math.PI * 2;
  const breathe = 0.5 + 0.5 * Math.sin(elapsed * 2.8 + diff.x * 0.05);

  ctx.save();
  const halo = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r + 13);
  halo.addColorStop(0, 'rgba(255,218,108,0)');
  halo.addColorStop(0.65, `rgba(255,218,108,${(0.24 + breathe * 0.12).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(76,227,158,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 13, 0, Math.PI * 2);
  ctx.fill();

  // Dark ink contrast rim so luminous ring pops vividly on both light & dark scenes
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + sweep);
  ctx.strokeStyle = 'rgba(18,10,6,0.9)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Luminous gilded-gold to emerald-mint primary ring
  const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rg.addColorStop(0, '#fff7c4');
  rg.addColorStop(0.5, PALETTE.markerGold);
  rg.addColorStop(1, PALETTE.markerEmerald);
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + sweep);
  ctx.strokeStyle = rg;
  ctx.lineWidth = 3.7;
  ctx.stroke();

  // Delicate inner double filigree arc
  ctx.beginPath();
  ctx.arc(cx, cy, r - 4.8, -Math.PI * 0.35, -Math.PI * 0.35 + sweep * 0.92);
  ctx.strokeStyle = 'rgba(255,249,218,0.68)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Crisp numbered forensic evidence pin on upper-right rim (tinted with Tell family color!)
  if (t >= 0.8 && meta.order) {
    const bx = cx + Math.cos(-0.68) * r;
    const by = cy + Math.sin(-0.68) * r;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#24150c';
    ctx.fill();
    ctx.strokeStyle = meta.tellColor || '#ffe17a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#fff5cf';
    ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(meta.order), bx, by + 0.5);
  }
  ctx.restore();
}

export function drawSparklesOnPanel(ctx, panel, sparkles) {
  ctx.save();
  for (const s of sparkles) {
    const alpha = Math.max(0, 1 - s.age / s.life);
    const sx = panel.x + s.x;
    const sy = panel.y + s.y;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(sx, sy - s.size * 1.7);
    ctx.lineTo(sx + s.size * 0.55, sy - s.size * 0.55);
    ctx.lineTo(sx + s.size * 1.7, sy);
    ctx.lineTo(sx + s.size * 0.55, sy + s.size * 0.55);
    ctx.lineTo(sx, sy + s.size * 1.7);
    ctx.lineTo(sx - s.size * 0.55, sy + s.size * 0.55);
    ctx.lineTo(sx - s.size * 1.7, sy);
    ctx.lineTo(sx - s.size * 0.55, sy - s.size * 0.55);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawSootPuffsOnPanel(ctx, leftPanel, rightPanel, sootPuffs) {
  ctx.save();
  for (const p of sootPuffs) {
    const panel = p.panel === 'right' ? rightPanel : leftPanel;
    const alpha = Math.max(0, (1 - p.age / p.life) * 0.65);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#2a201d';
    ctx.beginPath();
    ctx.arc(panel.x + p.x, panel.y + p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawDiscoveryCallout(ctx, panel, callout) {
  const t = callout.age / callout.life;
  const alpha = t < 0.12 ? t / 0.12 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
  const floatY = -Math.min(18, callout.age * 16);
  const rawX = panel.x + callout.x;
  const rawY = panel.y + callout.y - 48 + floatY;
  ctx.save();
  ctx.font = '700 11.5px Georgia, serif';
  const measuredTitle = ctx.measureText(callout.title).width;
  ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
  const measuredSub = ctx.measureText(callout.sub).width;
  const pillW = Math.max(188, Math.min(352, Math.max(measuredTitle, measuredSub) + 34));
  const pillH = 40;
  const cx = Math.max(panel.x + pillW * 0.5 + 10, Math.min(panel.x + panel.w - pillW * 0.5 - 10, rawX));
  const cy = Math.max(panel.y + 30, Math.min(panel.y + panel.h - 30, rawY));

  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  const g = ctx.createLinearGradient(cx, cy - pillH * 0.5, cx, cy + pillH * 0.5);
  g.addColorStop(0, 'rgba(42,27,17,0.96)');
  g.addColorStop(1, 'rgba(24,15,10,0.96)');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#f5cf73';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(cx - pillW * 0.5, cy - pillH * 0.5, pillW, pillH, 9);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#6cf2b4';
  ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(callout.sub, cx, cy - 7.5);
  ctx.fillStyle = '#fff5dc';
  ctx.font = '700 11.5px Georgia, serif';
  ctx.fillText(callout.title, cx, cy + 8);
  ctx.restore();
}

export function drawMissRippleWithCompass(ctx, panel, miss) {
  const t = miss.age / miss.life;
  const alpha = Math.max(0, 1 - t * 0.85);
  const cx = panel.x + miss.x;
  const cy = panel.y + miss.y;

  ctx.save();
  ctx.globalAlpha = alpha;
  // Soot crimson shock ring
  ctx.beginPath();
  ctx.arc(cx, cy, 12 + t * 24, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.missRed;
  ctx.lineWidth = 2.8 * (1 - t * 0.42);
  ctx.stroke();

  // Soot X mark
  ctx.strokeStyle = '#ff7266';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy - 7);
  ctx.lineTo(cx + 7, cy + 7);
  ctx.moveTo(cx + 7, cy - 7);
  ctx.lineTo(cx - 7, cy + 7);
  ctx.stroke();

  // Directional warm golden compass pull arrow pointing toward nearest unfound slip!
  if (typeof miss.bearingAngle === 'number') {
    const dist = 24 + t * 6;
    const ax = cx + Math.cos(miss.bearingAngle) * dist;
    const ay = cy + Math.sin(miss.bearingAngle) * dist;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(miss.bearingAngle);
    ctx.fillStyle = '#ffd973';
    ctx.strokeStyle = '#24140a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-4, -6);
    ctx.lineTo(-1, 0);
    ctx.lineTo(-4, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Penalty pill with cardinal direction
  const badgeText = miss.bearingCardinal ? `${miss.penalty} · 🧭 ${miss.bearingCardinal}` : miss.penalty;
  ctx.font = '800 11px ui-monospace, Menlo, monospace';
  const pillW = Math.max(58, ctx.measureText(badgeText).width + 18);
  const bx = Math.max(panel.x + pillW * 0.5 + 8, Math.min(panel.x + panel.w - pillW * 0.5 - 8, cx));
  const by = Math.max(panel.y + 24, cy - 32 - t * 9);

  ctx.fillStyle = 'rgba(48,12,12,0.95)';
  ctx.strokeStyle = '#ff7266';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(bx - pillW * 0.5, by - 10, pillW, 20, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffcbc4';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badgeText, bx, by + 0.5);
  ctx.restore();
}
