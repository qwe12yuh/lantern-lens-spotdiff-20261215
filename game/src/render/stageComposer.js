// Main Stage Composer: composites walnut folio frame, twin archival plates, numbered Tell markers,
// burning oil-lantern spine flame, shutter-blink aperture, hint compass, spectral loupe & urgency vignette.

import { LEFT_PANEL, RIGHT_PANEL, RULES, STAGE_H, STAGE_W } from '../config.js';
import { drawDualPanelSpectralLoupe } from '../optics/spectralLoupe.js';

const stageLayers = {
  drawFolioFrameChrome: null,
  drawOilLanternSpineFlame: null,
  drawNumberedFoundMarker: null,
  drawSparklesOnPanel: null,
  drawDiscoveryCallout: null,
  drawSootPuffsOnPanel: null,
  drawMissRippleWithCompass: null,
  drawHintCompassBeacon: null,
  drawShutterBlinkOverlay: null,
  drawUrgencyVignette: null,
  drawComboStreakToast: null,
  drawVerdictBannerToast: null,
  drawPauseCurtain: null,
};

/** Attach specialized stage sub-layer drawers at boot (called by renderLayersLoader.js). */
export function attachStageRenderLayers(layers) {
  Object.assign(stageLayers, layers);
}

function drawKeyboardCrosshair(ctx, panel, cursor, elapsed) {
  const cx = panel.x + cursor.x;
  const cy = panel.y + cursor.y;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 6);
  ctx.save();
  ctx.strokeStyle = 'rgba(20,12,8,0.85)';
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 13 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#ffdf78';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, 13 + pulse * 2, 0, Math.PI * 2);
  ctx.moveTo(cx - 19, cy);
  ctx.lineTo(cx - 7, cy);
  ctx.moveTo(cx + 7, cy);
  ctx.lineTo(cx + 19, cy);
  ctx.moveTo(cx, cy - 19);
  ctx.lineTo(cx, cy - 7);
  ctx.moveTo(cx, cy + 7);
  ctx.lineTo(cx, cy + 19);
  ctx.stroke();
  ctx.restore();
}

export function renderExhibitionStage(ctx, engine) {
  const { state } = engine;
  const mode = engine.getActiveMode();

  ctx.save();
  // Dark mahogany gallery backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#170f0a');
  bg.addColorStop(0.5, '#1d120c');
  bg.addColorStop(1, '#120a07');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Subtle miss-shake offset
  if (state.shakeTime > 0) {
    const mag = state.shakeIntensity * (state.shakeTime / 0.28);
    ctx.translate(Math.sin(state.elapsed * 85) * mag, Math.cos(state.elapsed * 64) * mag * 0.45);
  }

  // 1. Handcrafted walnut & brass twin folio exhibition frame
  if (stageLayers.drawFolioFrameChrome) stageLayers.drawFolioFrameChrome(ctx, state);

  // 2. Twin supersampled archival plates (Left = Original A, Right = Suspected Forgery B)
  if (state.plates) {
    ctx.drawImage(state.plates.left, LEFT_PANEL.x, LEFT_PANEL.y, LEFT_PANEL.w, LEFT_PANEL.h);
    ctx.drawImage(state.plates.right, RIGHT_PANEL.x, RIGHT_PANEL.y, RIGHT_PANEL.w, RIGHT_PANEL.h);
  }

  // 3. Tactile Shutter-Blink Quick Compare overlay (flashes Plate B inside Plate A briefly)
  if (state.shutterBlinkRemaining > 0 && stageLayers.drawShutterBlinkOverlay) {
    stageLayers.drawShutterBlinkOverlay(ctx, state);
  }

  // 4. Synchronized numbered Forensic Evidence Markers on BOTH panels
  if (stageLayers.drawNumberedFoundMarker) {
    for (const diff of state.chapter.diffs) {
      if (!state.foundIds.has(diff.id)) continue;
      const meta = state.foundMeta.get(diff.id) || { order: 1, animAge: 1 };
      stageLayers.drawNumberedFoundMarker(ctx, LEFT_PANEL, diff, meta, state.elapsed, state.chapter.diffs);
      stageLayers.drawNumberedFoundMarker(ctx, RIGHT_PANEL, diff, meta, state.elapsed, state.chapter.diffs);
    }
  }

  // 5. Hint Compass Beacon on both plates
  if (state.activeHint && state.phase === 'playing' && !state.atlasOpen && stageLayers.drawHintCompassBeacon) {
    stageLayers.drawHintCompassBeacon(ctx, LEFT_PANEL, state.activeHint, state.elapsed, false);
    stageLayers.drawHintCompassBeacon(ctx, RIGHT_PANEL, state.activeHint, state.elapsed, true);
  }

  // 6. Discovery sparkles, soot smoke puffs, miss compass ripples & floating narrated callouts
  if (stageLayers.drawSparklesOnPanel) {
    stageLayers.drawSparklesOnPanel(ctx, LEFT_PANEL, state.sparkles);
    stageLayers.drawSparklesOnPanel(ctx, RIGHT_PANEL, state.sparkles);
  }
  if (stageLayers.drawSootPuffsOnPanel && state.wick.sootPuffs.length > 0) {
    stageLayers.drawSootPuffsOnPanel(ctx, LEFT_PANEL, RIGHT_PANEL, state.wick.sootPuffs);
  }
  if (stageLayers.drawMissRippleWithCompass) {
    for (const miss of state.missEffects) {
      stageLayers.drawMissRippleWithCompass(ctx, miss.panel === 'right' ? RIGHT_PANEL : LEFT_PANEL, miss);
    }
  }
  if (stageLayers.drawDiscoveryCallout) {
    // The log retains the previous pin. Give the most recent caption its own clear space.
    const latest = state.callouts.at(-1);
    if (latest && !state.activeMissAudit) {
      stageLayers.drawDiscoveryCallout(ctx, [LEFT_PANEL, RIGHT_PANEL], latest, state.chapter.diffs);
    }
  }

  // 7. Live Burning Brass Oil-Lantern Wick flame mounted in center spine
  if (stageLayers.drawOilLanternSpineFlame) {
    stageLayers.drawOilLanternSpineFlame(ctx, state, mode.timed);
  }

  // 8. Low Oil-Wick Flame Crisis pulsing ember vignette
  if (mode.timed && state.phase === 'playing' && !state.atlasOpen && state.timeLeft <= RULES.urgencyThresholdSec) {
    if (stageLayers.drawUrgencyVignette) stageLayers.drawUrgencyVignette(ctx, state.timeLeft, state.elapsed);
  }

  // 9. Keyboard sight cursor & Synchronized Dual-Panel 2.4x Spectral Loupe
  if (state.phase === 'playing' && !state.atlasOpen) {
    if (state.keyboardCursor.active) {
      drawKeyboardCrosshair(ctx, LEFT_PANEL, state.keyboardCursor, state.elapsed);
      drawKeyboardCrosshair(ctx, RIGHT_PANEL, state.keyboardCursor, state.elapsed);
    }
    if (engine.isLoupeVisible()) {
      drawDualPanelSpectralLoupe(ctx, state, {
        leftPanel: LEFT_PANEL,
        rightPanel: RIGHT_PANEL,
        plateW: LEFT_PANEL.w,
        plateH: LEFT_PANEL.h,
        radius: RULES.loupeRadius,
        zoom: RULES.loupeZoom,
      });
    }
  }

  // 10. Top-center Keen Eye combo toast & Forger Verdict wax-seal toast
  if (state.phase === 'playing' && !state.atlasOpen) {
    if (state.activeVerdictToast && stageLayers.drawVerdictBannerToast) {
      stageLayers.drawVerdictBannerToast(ctx, state.activeVerdictToast);
    } else if (state.wick.comboToast && stageLayers.drawComboStreakToast) {
      stageLayers.drawComboStreakToast(ctx, state.wick.comboToast);
    }
  }

  // 11. Pause curtain
  if (state.phase === 'paused' && stageLayers.drawPauseCurtain) {
    stageLayers.drawPauseCurtain(ctx);
  }

  ctx.restore();
}
