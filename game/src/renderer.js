// Main Canvas2D stage renderer for Lantern & Lens.
// Renders the walnut & gilded-brass twin book frame, plates, synchronized markers,
// hint compass halo, discovery sparkles, floating callouts, urgency vignette & loupe.

import { LEFT_PANEL, PALETTE, PLATE_H, PLATE_W, RIGHT_PANEL, RULES, STAGE_H, STAGE_W } from './config.js';
import { drawDualLoupe } from './loupe.js';

export function renderStage(ctx, state, engine) {
  ctx.save();
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);

  // Subtle walnut studio backdrop behind twin display frames
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#23160f');
  bg.addColorStop(0.5, '#19100b');
  bg.addColorStop(1, '#140c08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Micro-shake on wrong click
  let shakeX = 0;
  if (state.shakeTime > 0) {
    shakeX = Math.sin(state.shakeTime * 54) * state.shakeIntensity * (state.shakeTime / 0.28);
  }
  ctx.translate(shakeX, 0);

  // 1. Handcrafted Dark-Walnut & Gilded-Brass Folio Frame
  drawTwinFolioFrame(ctx, state);

  // 2. Blit Left (Original) and Right (Variant) High-Res Baked Plates
  if (state.plates) {
    ctx.drawImage(state.plates.left, LEFT_PANEL.x, LEFT_PANEL.y, LEFT_PANEL.w, LEFT_PANEL.h);
    ctx.drawImage(state.plates.right, RIGHT_PANEL.x, RIGHT_PANEL.y, RIGHT_PANEL.w, RIGHT_PANEL.h);
  }

  // 3. Synchronized Subtle Ambient Dust Motes (identical on both panels so never a false diff)
  drawSynchronizedAmbience(ctx, state.elapsed);

  // 4. Synchronized Luminous Discovery Markers on BOTH Left & Right Panels
  for (const diff of state.chapter.diffs) {
    const meta = state.foundMeta.get(diff.id);
    if (!meta) continue;
    drawFoundMarker(ctx, LEFT_PANEL, diff, meta, state.elapsed);
    drawFoundMarker(ctx, RIGHT_PANEL, diff, meta, state.elapsed);
  }

  // 5. Smart Hint Compass Beacon (Synchronized on BOTH Panels!)
  if (state.activeHint && state.phase === 'playing') {
    drawHintCompassBeacon(ctx, LEFT_PANEL, state.activeHint, state.elapsed, true);
    drawHintCompassBeacon(ctx, RIGHT_PANEL, state.activeHint, state.elapsed, false);
  }

  // 6. Discovery Sparkle Motes (Mirrored on BOTH Panels!)
  if (state.sparkles.length > 0) {
    drawSparklesOnPanel(ctx, LEFT_PANEL, state.sparkles);
    drawSparklesOnPanel(ctx, RIGHT_PANEL, state.sparkles);
  }

  // 7. Wrong-Click Miss Ripples
  for (const miss of state.missEffects) {
    const panel = miss.panel === 'right' ? RIGHT_PANEL : LEFT_PANEL;
    drawMissEffect(ctx, panel, miss);
  }

  // 8. Floating Discovery Callout Badges (+200 · STREAK ×3 · Name)
  for (const callout of state.callouts) {
    const panel = callout.panel === 'right' ? RIGHT_PANEL : LEFT_PANEL;
    drawDiscoveryCallout(ctx, panel, callout);
  }

  // 9. Keyboard Sighting Reticle (mirrored on both panels when keyboard navigating)
  if (state.keyboardCursor.active && state.phase === 'playing' && !state.atlasOpen) {
    drawKeyboardReticle(ctx, LEFT_PANEL, state.keyboardCursor.x, state.keyboardCursor.y, state.elapsed);
    drawKeyboardReticle(ctx, RIGHT_PANEL, state.keyboardCursor.x, state.keyboardCursor.y, state.elapsed);
  }

  // 10. Tangible Time-Pressure Vignette & Frame Tension Glow (<= 25s)
  if (state.phase === 'playing' && state.timeLeft <= RULES.urgencyThresholdSec) {
    drawUrgencyFrameGlow(ctx, state.timeLeft, state.elapsed);
  }

  // 11. Synchronized Dual-Panel Optical Magnifying Loupe
  if (engine.isLoupeVisible()) {
    drawDualLoupe(ctx, state);
  }

  ctx.restore();
}

function drawTwinFolioFrame(ctx, state) {
  // Outer carved walnut twin folio backing
  ctx.save();
  ctx.fillStyle = '#2d1c12';
  ctx.strokeStyle = '#735020';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(12, 8, STAGE_W - 24, STAGE_H - 16, 12);
  ctx.fill();
  ctx.stroke();

  // Inner antique brass border hairline
  ctx.strokeStyle = 'rgba(242, 207, 126, 0.34)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(16, 12, STAGE_W - 32, STAGE_H - 24, 9);
  ctx.stroke();

  // Central Book-Spine Brass Hinge Divider (between x=624 and x=656)
  const spineGrad = ctx.createLinearGradient(628, 0, 652, 0);
  spineGrad.addColorStop(0, '#140c08');
  spineGrad.addColorStop(0.28, '#4a3120');
  spineGrad.addColorStop(0.5, '#c99944');
  spineGrad.addColorStop(0.72, '#4a3120');
  spineGrad.addColorStop(1, '#140c08');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(631, 14, 18, STAGE_H - 28);

  // Brass spine medallions
  for (const my of [78, 316, 554]) {
    ctx.beginPath();
    ctx.arc(640, my, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#e6bd65';
    ctx.fill();
    ctx.strokeStyle = '#24160d';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(640, my, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#472d19';
    ctx.fill();
  }

  // Individual Gilded Mats & Engraved Brass Nameplates for Plate A & Plate B
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    ctx.strokeStyle = '#d9aa4e';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(panel.x - 2, panel.y - 2, panel.w + 4, panel.h + 4);
    ctx.strokeStyle = '#140c07';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(panel.x - 4, panel.y - 4, panel.w + 8, panel.h + 8);

    // Top engraved brass label tucked cleanly on top bezel
    const cx = panel.x + panel.w * 0.5;
    ctx.fillStyle = '#21140d';
    ctx.strokeStyle = '#c89b47';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - 86, 4, 172, 18, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f5d996';
    ctx.font = '700 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(panel.label, cx, 13.5);
  }

  // Corner brass rivets
  for (const [rx, ry] of [[20, 16], [STAGE_W - 20, 16], [20, STAGE_H - 16], [STAGE_W - 20, STAGE_H - 16]]) {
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

function drawSynchronizedAmbience(ctx, elapsed) {
  // Subtle floating dust motes rendered identically on both panels
  ctx.save();
  for (let i = 0; i < 14; i++) {
    const baseX = ((i * 89 + 43) % (PLATE_W - 40)) + 20;
    const baseY = ((i * 71 + 35) % (PLATE_H - 40)) + 20;
    const dx = Math.sin(elapsed * 0.55 + i * 1.7) * 9;
    const dy = Math.cos(elapsed * 0.42 + i * 2.3) * 7;
    const alpha = 0.08 + 0.07 * (0.5 + 0.5 * Math.sin(elapsed * 1.4 + i));
    const r = 1.2 + (i % 3) * 0.55;
    ctx.fillStyle = `rgba(255, 244, 204, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(LEFT_PANEL.x + baseX + dx, LEFT_PANEL.y + baseY + dy, r, 0, Math.PI * 2);
    ctx.arc(RIGHT_PANEL.x + baseX + dx, RIGHT_PANEL.y + baseY + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFoundMarker(ctx, panel, diff, meta, elapsed) {
  const cx = panel.x + diff.x;
  const cy = panel.y + diff.y;
  const t = Math.min(1, meta.animAge / 0.36);
  // Crisp elastic pop-in scale
  const easeOutBack = 1 + 1.45 * Math.pow(t - 1, 3) + 0.75 * Math.pow(t - 1, 2);
  const r = (diff.r + 3) * (0.86 + 0.14 * easeOutBack);
  const sweep = Math.min(1, meta.animAge / 0.28) * Math.PI * 2;
  const breathe = 0.5 + 0.5 * Math.sin(elapsed * 2.8 + diff.x * 0.05);

  ctx.save();
  // Soft warm gold/emerald outer glow halo
  const halo = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r + 13);
  halo.addColorStop(0, 'rgba(255, 218, 108, 0)');
  halo.addColorStop(0.65, `rgba(255, 218, 108, ${(0.24 + breathe * 0.12).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(76, 227, 158, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 13, 0, Math.PI * 2);
  ctx.fill();

  // Dark contrast outline underneath ring so gold pops vividly on BOTH light & dark art!
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + sweep);
  ctx.strokeStyle = 'rgba(18, 10, 6, 0.85)';
  ctx.lineWidth = 7.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Primary luminous gilded-gold ring
  const ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ringGrad.addColorStop(0, '#fff5ba');
  ringGrad.addColorStop(0.5, PALETTE.markerGold);
  ringGrad.addColorStop(1, PALETTE.markerEmerald);
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI * 0.5, -Math.PI * 0.5 + sweep);
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 3.8;
  ctx.stroke();

  // Inner delicate hand-inked double filigree arc
  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, -Math.PI * 0.35, -Math.PI * 0.35 + sweep * 0.92);
  ctx.strokeStyle = 'rgba(255, 249, 218, 0.72)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Four tiny cardinal brass diamond accents once circle completes
  if (t >= 0.85) {
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      const dx = cx + Math.cos(a) * r;
      const dy = cy + Math.sin(a) * r;
      ctx.beginPath();
      ctx.arc(dx, dy, 2.7, 0, Math.PI * 2);
      ctx.fillStyle = '#fff9d6';
      ctx.fill();
      ctx.strokeStyle = '#1c120a';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawHintCompassBeacon(ctx, panel, hint, elapsed, showLabel) {
  const cx = panel.x + hint.x;
  const cy = panel.y + hint.y;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5.2);
  const baseR = hint.r + 12;
  const sonarPhase = (elapsed * 0.9) % 1;

  ctx.save();
  // Expanding sonar compass ring
  ctx.beginPath();
  ctx.arc(cx, cy, baseR + sonarPhase * 28, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255, 214, 102, ${((1 - sonarPhase) * 0.72).toFixed(3)})`;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Warm golden beacon halo
  const grad = ctx.createRadialGradient(cx, cy, baseR * 0.4, cx, cy, baseR + 18);
  grad.addColorStop(0, 'rgba(255, 214, 96, 0.05)');
  grad.addColorStop(0.7, `rgba(255, 206, 82, ${(0.24 + pulse * 0.18).toFixed(3)})`);
  grad.addColorStop(1, 'rgba(255, 190, 62, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR + 18, 0, Math.PI * 2);
  ctx.fill();

  // Dark contrast outer backing + rotating dashed brass compass dial
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 0.75);
  ctx.setLineDash([11, 7]);
  ctx.beginPath();
  ctx.arc(0, 0, baseR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(22, 12, 6, 0.85)';
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.strokeStyle = '#ffd562';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.setLineDash([]);

  // 4 Brass Compass Pointer Chevrons pointing inward
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    const tipDist = baseR - 2 - pulse * 4;
    ctx.beginPath();
    ctx.moveTo(tipDist, 0);
    ctx.lineTo(tipDist + 11, -5.5);
    ctx.lineTo(tipDist + 11, 5.5);
    ctx.closePath();
    ctx.fillStyle = '#ffe58c';
    ctx.fill();
    ctx.strokeStyle = '#24140a';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Unmistakable Compass Pulse ribbon tag on left panel placed cleanly away from markers
  if (showLabel) {
    const preferBelow = cy + baseR + 28 < panel.y + panel.h - 14;
    const labelY = preferBelow ? cy + baseR + 22 : cy - baseR - 20;
    const clampedX = Math.max(panel.x + 88, Math.min(panel.x + panel.w - 88, cx));
    ctx.fillStyle = 'rgba(30, 18, 10, 0.94)';
    ctx.strokeStyle = '#ffd666';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(clampedX - 80, labelY - 12, 160, 24, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffe591';
    ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ COMPASS HINT PULSE', clampedX, labelY + 0.5);
  }
  ctx.restore();
}

function drawSparklesOnPanel(ctx, panel, sparkles) {
  ctx.save();
  for (const s of sparkles) {
    const alpha = Math.max(0, 1 - s.age / s.life);
    const sx = panel.x + s.x;
    const sy = panel.y + s.y;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    // Crisp 4-point star sparkle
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

function drawDiscoveryCallout(ctx, panel, callout) {
  const t = callout.age / callout.life;
  const alpha = t < 0.12 ? t / 0.12 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
  const floatY = -Math.min(18, callout.age * 16);
  const rawX = panel.x + callout.x;
  const rawY = panel.y + callout.y - 48 + floatY;
  const pillW = Math.max(156, Math.min(238, callout.title.length * 7.8 + 46));
  const pillH = 38;
  const cx = Math.max(panel.x + pillW * 0.5 + 10, Math.min(panel.x + panel.w - pillW * 0.5 - 10, rawX));
  const cy = Math.max(panel.y + 30, Math.min(panel.y + panel.h - 30, rawY));

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;

  const grad = ctx.createLinearGradient(cx, cy - pillH * 0.5, cx, cy + pillH * 0.5);
  grad.addColorStop(0, 'rgba(42, 27, 17, 0.96)');
  grad.addColorStop(1, 'rgba(24, 15, 10, 0.96)');
  ctx.fillStyle = grad;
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
  ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(callout.sub, cx, cy - 7.5);

  ctx.fillStyle = '#fff5dc';
  ctx.font = '700 12px Georgia, serif';
  ctx.fillText(callout.title, cx, cy + 8);
  ctx.restore();
}

function drawMissEffect(ctx, panel, miss) {
  const t = miss.age / miss.life;
  const alpha = Math.max(0, 1 - t);
  const cx = panel.x + miss.x;
  const cy = panel.y + miss.y;

  ctx.save();
  ctx.globalAlpha = alpha;
  // Expanding crimson ripple
  ctx.beginPath();
  ctx.arc(cx, cy, 10 + t * 28, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.missRed;
  ctx.lineWidth = 2.6 * (1 - t * 0.5);
  ctx.stroke();

  // Crisp red X
  ctx.strokeStyle = '#ff6d63';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy - 7);
  ctx.lineTo(cx + 7, cy + 7);
  ctx.moveTo(cx + 7, cy - 7);
  ctx.lineTo(cx - 7, cy + 7);
  ctx.stroke();

  // Floating -5s badge
  ctx.fillStyle = 'rgba(46, 12, 12, 0.92)';
  ctx.strokeStyle = '#ff6d63';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - 22, cy - 34 - t * 14, 44, 19, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ff968f';
  ctx.font = '800 11px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(miss.penalty, cx, cy - 24.5 - t * 14);
  ctx.restore();
}

function drawKeyboardReticle(ctx, panel, plateX, plateY, elapsed) {
  const cx = panel.x + plateX;
  const cy = panel.y + plateY;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5);

  ctx.save();
  ctx.strokeStyle = 'rgba(18, 10, 6, 0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 18 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fff0b3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 18 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();

  // Crosshair ticks
  ctx.beginPath();
  ctx.moveTo(cx - 24, cy);
  ctx.lineTo(cx - 12, cy);
  ctx.moveTo(cx + 12, cy);
  ctx.lineTo(cx + 24, cy);
  ctx.moveTo(cx, cy - 24);
  ctx.lineTo(cx, cy - 12);
  ctx.moveTo(cx, cy + 12);
  ctx.lineTo(cx, cy + 24);
  ctx.stroke();
  ctx.restore();
}

function drawUrgencyFrameGlow(ctx, timeLeft, elapsed) {
  const severity = Math.min(1, (RULES.urgencyThresholdSec - timeLeft) / RULES.urgencyThresholdSec + 0.34);
  const pulse = 0.6 + 0.4 * Math.sin(elapsed * 6.8);
  const alpha = severity * (0.34 + 0.28 * pulse);

  ctx.save();
  // Pulsing crimson-amber inner vignette across both panels & walnut frame!
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    const vig = ctx.createRadialGradient(
      panel.x + panel.w * 0.5,
      panel.y + panel.h * 0.5,
      panel.w * 0.28,
      panel.x + panel.w * 0.5,
      panel.y + panel.h * 0.5,
      panel.w * 0.72
    );
    vig.addColorStop(0, 'rgba(224, 56, 44, 0)');
    vig.addColorStop(0.7, `rgba(224, 56, 44, ${(alpha * 0.48).toFixed(3)})`);
    vig.addColorStop(1, `rgba(235, 58, 42, ${(alpha * 1.05).toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(panel.x, panel.y, panel.w, panel.h);

    // Glowing crimson inner tension border
    ctx.strokeStyle = `rgba(255, 102, 84, ${(0.55 + 0.4 * pulse).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(panel.x + 1.5, panel.y + 1.5, panel.w - 3, panel.h - 3);
  }

  // Outer stage crimson urgency rim glow
  ctx.strokeStyle = `rgba(255, 84, 70, ${(0.38 + 0.38 * pulse).toFixed(3)})`;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(12, 8, STAGE_W - 24, STAGE_H - 16, 12);
  ctx.stroke();

  // Tactile subtle urgency badge tucked cleanly at bottom center of book spine
  const secs = Math.max(0, Math.ceil(timeLeft));
  const label = `⏳ HURRY · 0:${String(secs).padStart(2, '0')}`;
  ctx.fillStyle = 'rgba(54, 12, 12, 0.94)';
  ctx.strokeStyle = `rgba(255, 110, 96, ${(0.65 + 0.35 * pulse).toFixed(3)})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - 66, STAGE_H - 36, 132, 24, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffaba3';
  ctx.font = '800 11.5px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, STAGE_W * 0.5, STAGE_H - 23.5);
  ctx.restore();
}
