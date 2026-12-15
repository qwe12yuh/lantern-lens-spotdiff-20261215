// Ornate numbered Forensic Evidence Markers on BOTH plates, outer sparkles, soot puffs,
// narrated callouts & prescriptive miss ripples with directional compass bearing arrow.

import { PALETTE } from '../config.js';

// Keep the whole enamel cabochon outside the hit circle, even at a plate edge.
function pinBearing(diff, panel, neighbors) {
  let best = -Math.PI / 4;
  let clearance = -Infinity;
  for (const angle of [-0.78, -2.36, 0.78, 2.36, -1.57, 0, Math.PI, 1.57]) {
    const x = diff.x + Math.cos(angle) * (diff.r + 11);
    const y = diff.y + Math.sin(angle) * (diff.r + 11);
    let gap = Math.min(x, y, panel.w - x, panel.h - y);
    for (const other of neighbors) {
      if (other !== diff) gap = Math.min(gap, Math.hypot(other.x - x, other.y - y) - other.r - 11);
    }
    if (gap >= 12) return angle;
    if (gap > clearance) { best = angle; clearance = gap; }
  }
  return best;
}

export function drawNumberedFoundMarker(ctx, panel, diff, meta, elapsed, neighbors = []) {
  const cx = panel.x + diff.x;
  const cy = panel.y + diff.y;
  const t = Math.min(1, meta.animAge / 0.32);
  const r = diff.r + 3 + 4 * (1 - t) ** 2;
  const sweep = (1 - (1 - t) ** 3) * Math.PI * 2;
  const breathe = 0.5 + 0.5 * Math.sin(elapsed * 2.8 + diff.x * 0.05);
  ctx.save();
  ctx.translate(cx, cy);
  const halo = ctx.createRadialGradient(0, 0, r - 2, 0, 0, r + 9);
  halo.addColorStop(0, '#ffd86c00');
  halo.addColorStop(0.26, `rgba(255,218,108,${(0.23 + breathe * 0.13) * t})`);
  halo.addColorStop(1, '#4ce39e00');
  ctx.fillStyle = halo;
  ctx.fillRect(-r - 9, -r - 9, 2 * r + 18, 2 * r + 18);

  const metal = ctx.createLinearGradient(-r, -r, r, r);
  metal.addColorStop(0, '#fff9bd');
  metal.addColorStop(0.4, PALETTE.markerGold);
  metal.addColorStop(0.64, '#ffef9a');
  metal.addColorStop(0.75, '#7dffd5');
  metal.addColorStop(1, PALETTE.markerEmerald);
  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, sweep - Math.PI / 2);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#17140ef0';
  ctx.lineWidth = 3.8;
  ctx.stroke();
  ctx.strokeStyle = metal;
  ctx.lineWidth = 1.95;
  ctx.stroke();

  if (t >= 0.8 && meta.order) {
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#20190e';
      ctx.fillRect(r - 2, -1.7, 7, 3.4);
      ctx.fillStyle = '#fff2ac';
      ctx.fillRect(r - 1, -0.85, 5, 1.7);
    }
    const angle = pinBearing(diff, panel, neighbors);
    ctx.translate(Math.cos(angle) * (diff.r + 11), Math.sin(angle) * (diff.r + 11));
    const brass = ctx.createLinearGradient(-5, -9, 6, 9);
    for (const [off, c] of [[0,'#fffbc4'],[0.45,'#e8ae41'],[0.7,'#966027'],[1,'#ffe28a']]) brass.addColorStop(off, c);
    ctx.beginPath();
    ctx.arc(0, 0, 10.1, 0, Math.PI * 2);
    ctx.fillStyle = brass;
    ctx.fill();
    ctx.strokeStyle = '#24150c';
    ctx.lineWidth = 1.35;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#0a3028';
    ctx.fill();
    ctx.fillStyle = '#fff7cb';
    ctx.font = '900 10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(meta.order), 0, 0.5);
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

export function drawDiscoveryCallout(ctx, panels, callout, diffs) {
  const t = callout.age / callout.life;
  const alpha = t < 0.12 ? t / 0.12 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
  ctx.save();
  ctx.font = '700 11.5px Georgia, serif';
  const measuredTitle = ctx.measureText(callout.title).width;
  ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
  const measuredSub = ctx.measureText(callout.sub).width;
  const pillW = Math.max(188, Math.min(448, Math.max(measuredTitle, measuredSub) + 34));
  const pillH = 40;
  // Test the lower gutter first, moving up only if a slip would intersect the toast.
  const [cx, cy] = [554, 510, 452, 398, 340, 285, 230, 175].flatMap(y =>
    [640, 568, 712, 504, 776].map(x => [x, y])
  ).find(([x, y]) => panels.every(panel => diffs.every(d => {
    const dx = Math.max(0, Math.abs(panel.x + d.x - x) - pillW / 2);
    const dy = Math.max(0, Math.abs(panel.y + d.y - y) - pillH / 2);
    return Math.hypot(dx, dy) > d.r + 12;
  }))) || [640, 554];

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
  ctx.fillText(callout.title, cx, cy + 8, pillW - 24);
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
  const badgeText = miss.bearingCardinal ? `${miss.penalty} ·    ${miss.bearingCardinal}` : miss.penalty;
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
  if (miss.bearingCardinal) {
    const offset = ctx.measureText(badgeText).width / 2 - ctx.measureText(miss.bearingCardinal).width - 10;
    ctx.translate(bx + offset, by);
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#332115';
    ctx.fill();
    ctx.strokeStyle = '#fabf59';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.rotate(miss.bearingAngle || 0);
    for (const color of ['#fff2aa', '#cd923b', '#ff7460', '#cd923b']) {
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(0, -2);
      ctx.lineTo(0, 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.rotate(Math.PI / 2);
    }
  }
  ctx.restore();
}
