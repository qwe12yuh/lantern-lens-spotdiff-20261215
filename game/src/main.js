export const SPEC={chapters:20,diffs:240,forgers:6,tells:12,modes:4,lenses:3,seeds:9999};

import { ATLAS_METADATA, bakeChapterPlates, getAllChapters } from './systems/twentyChaptersAnd240Slips.js';
import { getAllForgers, getForgerById } from './systems/sixForgersDeductionDossier.js';
import { createOilLanternWickSystem } from './systems/oilLanternWickAndFlameTension.js';
import { getTellCount } from './systems/twelveForgeryTellFamilies.js';
import { LENS_ORDER } from './systems/dualPanelLoupeAndSpectralLens.js';
import { verifyAll240SlipsZeroDrift } from './systems/pixelDiffZeroDriftVerifier.js';
import { buildPrescriptiveMissAudit } from './systems/prescriptiveMissFeedbackAndCompass.js';
import { createArchivistAudioSynth } from './systems/archivistWebAudioAndFoley.js';
import { MODE_ORDER } from './systems/fourModesAnd9999DailySeeds.js';
import { renderExhibitionStage } from './render/stageComposer.js';
import { createAtlasAndForgerModalController } from './ui/atlasAndForgerCaseModal.js';

import { initTellFamilies } from './tells/tellRegistryLoader.js';
import { initGuildForgers } from './forgers/forgerRegistryLoader.js';
import { initAllTwentyChapters } from './scenes/sceneRegistryLoader.js';
import { initStageRenderLayers } from './render/renderLayersLoader.js';
import { ARCHIVIST_FOLEY_BANK } from './audio/foleyWaveforms.js';
import { STAGE_H, STAGE_W } from './config.js';
import { createForgerAtlasEngine } from './engine/spotGameState.js';
import { createHudController } from './ui/hudController.js';
import { createForgerSuspectStrip } from './ui/forgerSuspectStrip.js';
import { createDiscoveryLogBar } from './ui/discoveryLogBar.js';
import { createMissAuditBanner } from './ui/missAuditBanner.js';
import { attachDailySeedControls } from './ui/dailySeedControls.js';
import { createActionShortcuts } from './input/actionShortcuts.js';
import { attachPointerAndKeyboardInput } from './input/pointerAndKeyboard.js';
import { attachViewportScaler } from './input/viewportScaler.js';
import { applyShowcasePreset } from './shots/showcasePresets.js';
import { attachVerificationBridge } from './shots/verificationBridge.js';

export function bootLanternAndLensV3() {
  // 1. Register all 12 Forensic Tell Families, 6 Guild Forgers, 20 Illustrated Chapters & 6 Canvas Stage Layers
  initTellFamilies();
  initGuildForgers();
  initAllTwentyChapters();
  initStageRenderLayers();

  const shell = document.getElementById('viewport-shell');
  const canvas = document.getElementById('stage-canvas');
  canvas.width = STAGE_W;
  canvas.height = STAGE_H;
  const ctx = canvas.getContext('2d');

  // 2. Boot procedural Web Audio synth & master Forger's Atlas engine
  const audio = createArchivistAudioSynth();
  audio.attachSoundBanks(ARCHIVIST_FOLEY_BANK);
  const engine = createForgerAtlasEngine(audio);

  // 3. Wire UI controllers, viewport scaling & keyboard/mouse interaction
  attachViewportScaler(shell);

  let hud = null;
  let suspectStrip = null;
  let logBar = null;
  let missBanner = null;
  let atlasModal = null;

  const refreshAllUI = () => {
    hud?.update();
    suspectStrip?.update();
    logBar?.update();
    missBanner?.update();
    atlasModal?.render();
  };

  hud = createHudController(engine, audio, refreshAllUI);
  suspectStrip = createForgerSuspectStrip(engine, refreshAllUI);
  logBar = createDiscoveryLogBar(engine);
  missBanner = createMissAuditBanner(engine);
  atlasModal = createAtlasAndForgerModalController(engine, refreshAllUI);
  attachDailySeedControls(engine, () => {
    atlasModal.invalidate();
    refreshAllUI();
  });

  const shortcuts = createActionShortcuts(engine, audio);
  attachPointerAndKeyboardInput(canvas, engine, audio, refreshAllUI, shortcuts);

  const renderNow = () => renderExhibitionStage(ctx, engine);
  attachVerificationBridge(engine, renderNow, refreshAllUI);

  // Sanity snapshot proving headline imports are live
  window.__LANTERN_LENS__.spec = {
    ...SPEC,
    title: ATLAS_METADATA.title,
    loadedChapters: getAllChapters().length,
    loadedForgers: getAllForgers().length,
    loadedTells: getTellCount(),
    modes: MODE_ORDER.length,
    lenses: LENS_ORDER.length,
    verifierReady: typeof verifyAll240SlipsZeroDrift === 'function',
    wickReady: typeof createOilLanternWickSystem === 'function',
    auditReady: typeof buildPrescriptiveMissAudit === 'function',
    plateBakerReady: typeof bakeChapterPlates === 'function',
    forgerLookupReady: typeof getForgerById === 'function',
  };

  // 4. Deterministic showcase preset support (?shot=cover|loupe|pressure|complete)
  const params = new URLSearchParams(window.location.search);
  const shotName = params.get('shot');
  const frozenShot = shotName ? applyShowcasePreset(engine, shotName) : false;

  refreshAllUI();
  renderNow();
  window.__SHOT_READY__ = true;

  // 5. Real-time animation loop (freezes deterministic frame when ?shot= is present)
  let lastTime = performance.now();
  function frame(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    if (!frozenShot) {
      engine.step(dt);
      refreshAllUI();
      renderNow();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootLanternAndLensV3, { once: true });
} else {
  bootLanternAndLensV3();
}
