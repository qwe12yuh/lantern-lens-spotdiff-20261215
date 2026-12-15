// Master Canvas2D Stage Composer orchestrating plates, markers, hint beacon, urgency glow & dual loupe.

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES, STAGE_H, STAGE_W } from '../config.js';
import { drawDualPanelMagnifier } from '../loupe/dualPanelMagnifier.js';
import { drawDiscoveryCallout, drawMissRipple, drawNumberedFoundMarker, drawSparklesOnPanel } from './discoveryMarkers.js';
import { drawFolioFrameChrome } from './folioFrameChrome.js';
import { drawHintCompassBeacon } from './hintCompassBeacon.js';
import { drawComboStreakToast, drawPauseCurtain, drawUrgencyVignette } from './urgencyVignette.js';

export function composeStageFrame(ctx, state, engine) {
  ctx.save();
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);

  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#23160f');
  bg.addColorStop(0.5, '#19100b');
  bg.addColorStop(1, '#140c08');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  if (state.shakeTime > 0) {
    ctx.translate(Math.sin(state.shakeTime * 54) * state.shakeIntensity * (state.shakeTime / 0.28), 0);
  }

  // 1. Handcrafted Dark-Walnut & Gilded-Brass Twin Exhibition Frame
  drawFolioFrameChrome(ctx, state);

  // 2. Blit High-Res 2x Baked Original & Variant Plates
  if (state.plates) {
    ctx.drawImage(state.plates.left, LEFT_PANEL.x, LEFT_PANEL.y, LEFT_PANEL.w, LEFT_PANEL.h);
    ctx.drawImage(state.plates.right, RIGHT_PANEL.x, RIGHT_PANEL.y, RIGHT_PANEL.w, RIGHT_PANEL.h);
  }

  // 3. Synchronized Subtle Ambient Dust Motes (100% identical on both panels)
  drawSynchronizedDust(ctx, state.elapsed);

  // 4. Numbered Luminous Discovery Markers mirrored on BOTH panels
  for (const diff of state.chapter.diffs) {
    const meta = state.foundMeta.get(diff.id);
    if (!meta) continue;
    drawNumberedFoundMarker(ctx, LEFT_PANEL, diff, meta, state.elapsed);
    drawNumberedFoundMarker(ctx, RIGHT_PANEL, diff, meta, state.elapsed);
  }

  // 5. Pulsing Brass Hint Compass Beacon
  if (state.activeHint && state.phase === 'playing') {
    drawHintCompassBeacon(ctx, LEFT_PANEL, state.activeHint, state.elapsed, true);
    drawHintCompassBeacon(ctx, RIGHT_PANEL, state.activeHint, state.elapsed, false);
  }

  // 6. Mirrored Discovery Sparkle Motes
  if (state.sparkles.length > 0) {
    drawSparklesOnPanel(ctx, LEFT_PANEL, state.sparkles);
    drawSparklesOnPanel(ctx, RIGHT_PANEL, state.sparkles);
  }

  // 7. Wrong-Click Miss Ripples (-5s feedback)
  for (const miss of state.missEffects) {
    drawMissRipple(ctx, miss.panel === 'right' ? RIGHT_PANEL : LEFT_PANEL, miss);
  }

  // 8. Floating Narrated Discovery Callouts
  for (const callout of state.callouts) {
    drawDiscoveryCallout(ctx, callout.panel === 'right' ? RIGHT_PANEL : LEFT_PANEL, callout);
  }

  // 9. Keyboard Sighting Reticle
  if (state.keyboardCursor.active && state.phase === 'playing' && !state.atlasOpen) {
    drawKeyboardReticle(ctx, LEFT_PANEL, state.keyboardCursor.x, state.keyboardCursor.y, state.elapsed);
    drawKeyboardReticle(ctx, RIGHT_PANEL, state.keyboardCursor.x, state.keyboardCursor.y, state.elapsed);
  }

  // 10. Low-Time Crimson Urgency Vignette + Keen-Eye Combo Toast
  if (state.phase === 'playing' && engine.getActiveMode().timed && state.timeLeft <= RULES.urgencyThresholdSec) {
    drawUrgencyVignette(ctx, state.timeLeft, state.elapsed);
  }
  if (state.phase === 'playing' && state.lantern?.comboToast) {
    drawComboStreakToast(ctx, state.lantern.comboToast);
  }

  // 11. Live Synchronized Dual-Panel 2.4x Optical Magnifying Loupe
  if (engine.isLoupeVisible()) {
    drawDualPanelMagnifier(ctx, state);
  }

  // 12. Pause Curtain
  if (state.phase === 'paused') {
    drawPauseCurtain(ctx);
  }

  ctx.restore();
}

function drawSynchronizedDust(ctx, elapsed) {
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const bx = ((i * 89 + 43) % (PLATE_W - 40)) + 20;
    const by = ((i * 71 + 35) % (PLATE_H - 40)) + 20;
    const dx = Math.sin(elapsed * 0.55 + i * 1.7) * 8;
    const dy = Math.cos(elapsed * 0.42 + i * 2.3) * 6;
    const alpha = 0.08 + 0.06 * (0.5 + 0.5 * Math.sin(elapsed * 1.4 + i));
    const r = 1.2 + (i % 3) * 0.5;
    ctx.fillStyle = `rgba(255,244,204,${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(LEFT_PANEL.x + bx + dx, LEFT_PANEL.y + by + dy, r, 0, Math.PI * 2);
    ctx.arc(RIGHT_PANEL.x + bx + dx, RIGHT_PANEL.y + by + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawKeyboardReticle(ctx, panel, px, py, elapsed) {
  const cx = panel.x + px;
  const cy = panel.y + py;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5);
  ctx.save();
  ctx.strokeStyle = 'rgba(18,10,6,0.8)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 17 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff0b3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 17 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
