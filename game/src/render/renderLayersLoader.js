// Render Layers Loader: attaches all 6 specialized Canvas2D stage layers into stageComposer.js.

import {
  drawDiscoveryCallout,
  drawMissRippleWithCompass,
  drawNumberedFoundMarker,
  drawSootPuffsOnPanel,
  drawSparklesOnPanel,
} from './discoveryMarkers.js';
import { drawFolioFrameChrome } from './folioFrameChrome.js';
import { drawHintCompassBeacon } from './hintCompassBeacon.js';
import { drawOilLanternSpineFlame } from './oilLanternFlameHud.js';
import { drawShutterBlinkOverlay } from './shutterBlinkOverlay.js';
import { attachStageRenderLayers } from './stageComposer.js';
import {
  drawComboStreakToast,
  drawPauseCurtain,
  drawUrgencyVignette,
  drawVerdictBannerToast,
} from './urgencyVignette.js';

export function initStageRenderLayers() {
  attachStageRenderLayers({
    drawFolioFrameChrome,
    drawOilLanternSpineFlame,
    drawNumberedFoundMarker,
    drawSparklesOnPanel,
    drawDiscoveryCallout,
    drawSootPuffsOnPanel,
    drawMissRippleWithCompass,
    drawHintCompassBeacon,
    drawShutterBlinkOverlay,
    drawUrgencyVignette,
    drawComboStreakToast,
    drawVerdictBannerToast,
    drawPauseCurtain,
  });
}
