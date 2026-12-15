// Chapter XIII: Clockwork Lighthouse Keep — Storm Brass & Seafoam (12 handcrafted differences).

import { drawStoneWall, drawWindowWithShutters, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { drawAstrolabeMedallion, drawCopperCoil } from '../art/clockworkAndTelegraphKit.js';
import { drawCountedCandles, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawStarfield, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { drawBrassAnchor, drawFresnelLens, drawShipPorthole } from '../art/maritimeAndSkyKit.js';
import { applyPaperFinish, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawBrassLantern, drawClockDial, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.lighthouseKeep;

export const CH13_CLOCKWORK_LIGHTHOUSE_KEEP = {
  id: 'lighthouseKeep',
  roman: 'XIII',
  title: 'Clockwork Lighthouse Keep',
  subtitle: 'Rotating brass Fresnel dome, storm-lashed portholes, gear shafts, and maritime chronometers.',
  culpritId: 'clocksmith',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'fresnel-core', name: 'Main Fresnel Beacon', tell: 'snuffedFlame', x: 300, y: 112, r: 36, caption: 'The rotating Fresnel prism lamp dimmed into cold slate glass', hint: 'Compare the grand luminous Fresnel lens centered under the dome.' },
    { id: 'storm-porthole-l', name: 'Port Storm Porthole', tell: 'invertedEmblem', x: 108, y: 158, r: 32, caption: 'A five-pointed sea star appeared inside the left storm porthole', hint: 'Inspect the circular brass porthole on the upper left wall.' },
    { id: 'storm-porthole-r', name: 'Starboard Chronometer', tell: 'timepieceSlip', x: 492, y: 158, r: 32, caption: 'Lighthouse storm chronometer swung six hours backward', hint: 'Check the round wall chronometer on the upper right.' },
    { id: 'gull-ledge', name: 'Ledge Storm Petrel', tell: 'mirroredSilhouette', x: 204, y: 174, r: 28, caption: 'The white storm petrel perched facing right instead of left', hint: 'Look at the sea bird resting near the upper stone cornice.' },
    { id: 'drive-gear-l', name: 'Port Drive Cog', tell: 'mechanicalReversal', x: 112, y: 274, r: 30, caption: 'Left turret drive gear shifted from copper gold to seafoam patina', hint: 'Compare the large brass cogwheel on the mid-left wall.' },
    { id: 'drive-gear-r', name: 'Starboard Drive Cog', tell: 'mechanicalReversal', x: 488, y: 274, r: 30, caption: 'Right counter-gear rotated teeth and shifted cobalt blue', hint: 'Inspect the toothed gear on the mid-right wall.' },
    { id: 'pendulum-astrolabe', name: 'Hanging Astrolabe Weight', tell: 'swappedCrest', x: 300, y: 254, r: 32, caption: 'The astrolabe counterweight tassel shifted crimson to emerald', hint: 'Look below the Fresnel housing at the hanging brass astrolabe.' },
    { id: 'watch-candles', name: 'Keeper Watch Candles', tell: 'countForgery', x: 192, y: 366, r: 32, caption: 'Three watch candles on the stone ledge dropped to only two', hint: 'Count the wax candles sitting on the left balcony rail.' },
    { id: 'coil-dynamo', name: 'Copper Spark Dynamo', tell: 'snuffedFlame', x: 412, y: 366, r: 30, caption: 'The brass spark-coil on the right bench lost its cyan arcs', hint: 'Check the wound copper coil on the right parapet.' },
    { id: 'wall-anchor', name: 'Keep Wall Anchor', tell: 'counterfeitHue', x: 96, y: 468, r: 32, caption: 'Forged bronze bulkhead anchor turned crimson lacquer', hint: 'Look at the ship anchor mounted on the lower-left timber.' },
    { id: 'brass-spyglass', name: 'Keeper Brass Key', tell: 'missingRelic', x: 300, y: 472, r: 34, caption: 'The gilded lighthouse master key vanished from the oak log table', hint: 'Check the wooden chart table in the lower center.' },
    { id: 'guild-seal', name: 'Harbor Master Seal', tell: 'invertedEmblem', x: 500, y: 468, r: 30, caption: 'Crimson wax charter seal hung upside down by the stairs', hint: 'Inspect the red wax seal plaque on the lower-right wall.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    vGrad(ctx, 0, 0, PLATE_W, 240, [[0, '#121d2b'], [0.55, '#1d3247'], [1, '#2a465e']]);
    drawStarfield(ctx, 20, 12, PLATE_W - 40, 150, 26, 1301, this.diffs);
    drawStoneWall(ctx, 0, 200, PLATE_W, 212, ['#33485c', '#293c4f', '#3a5166', '#253647'], '#182430', 1302, 7, 8);

    // Copper ribbed dome canopy
    ctx.beginPath();
    ctx.arc(300, 180, 250, Math.PI, 0, false);
    ctx.strokeStyle = '#c49242';
    ctx.lineWidth = 6;
    ctx.stroke();
    for (let i = 1; i <= 5; i++) {
      const x = 60 + i * 80;
      ctx.strokeStyle = 'rgba(214,174,98,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(300, 16);
      ctx.quadraticCurveTo(x, 100, x, 205);
      ctx.stroke();
    }

    drawLightShaft(ctx, 188, 92, 24, 34, 24, 96, 'rgba(180,238,255,0.12)');
    drawLightShaft(ctx, 412, 92, 576, 34, 24, 96, 'rgba(180,238,255,0.12)');

    // Brass central turret housing
    inkRect(ctx, 252, 146, 96, 22, '#735027', '#f0cb75', 1.6, 3);
    inkRect(ctx, 272, 168, 56, 34, '#4d361c', '#d9aa4e', 1.5, 2);

    // DIFF #1: Main Fresnel Beacon at (300, 112)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 112, 35, 0, Math.PI * 2);
    ctx.clip();
    drawFresnelLens(ctx, 300, 112, 24, !isVariant, '#ffe994', ink);
    ctx.restore();

    // DIFF #2: Port Storm Porthole at (108, 158)
    drawShipPorthole(ctx, 108, 158, 22, '#224f73', '#d9aa4e', isVariant, ink);

    // DIFF #3: Starboard Chronometer at (492, 158)
    drawClockDial(ctx, 492, 158, 23, isVariant ? 2.4 : -0.7, isVariant ? -0.9 : 1.5, '#f2efe2', isVariant, ink);

    inkRect(ctx, 20, 196, PLATE_W - 40, 10, '#5e4024', '#e5bd67', 1.4, 2);

    // DIFF #4: Ledge Storm Petrel at (204, 174)
    drawSongbird(ctx, 204, 174, '#e6eef7', '#89b4d9', isVariant ? 1 : -1, ink);

    // Twin gallery shutter windows behind gears
    drawWindowWithShutters(ctx, 184, 228, 44, 68, '#1e4b6b', '#4d3624', '#d9aa4e', ink);
    drawWindowWithShutters(ctx, 372, 228, 44, 68, '#1e4b6b', '#4d3624', '#d9aa4e', ink);

    // DIFF #5 & #6: Twin Drive Gears at (112, 274) and (488, 274)
    drawBrassGear(ctx, 112, 274, 21, isVariant ? '#4cc4b6' : '#d99842', 8, isVariant ? 0.35 : 0, ink);
    drawBrassGear(ctx, 488, 274, 21, isVariant ? '#4674c4' : '#d99842', 8, isVariant ? -0.42 : 0.1, ink);

    // DIFF #7: Hanging Astrolabe Weight at (300, 254)
    drawAstrolabeMedallion(ctx, 300, 248, 17, isVariant ? -0.7 : 0.7, isVariant ? '#2fb57a' : '#d63344', ink);

    // Mid-level iron catwalk & wooden timber gallery deck
    inkRect(ctx, 0, 384, PLATE_W, 14, '#593b21', '#d9aa4e', 1.4);
    for (let x = 22; x < PLATE_W; x += 38) inkRect(ctx, x, 398, 6, 26, '#384654', ink, 1);
    drawWoodPlank(ctx, 0, 412, PLATE_W, PLATE_H - 412, '#4a311e', '#2d1c10', 1303, ink);

    // DIFF #8: Keeper Watch Candles at (192, 366)
    drawCountedCandles(ctx, 192, 366, isVariant ? 2 : 3, true, ink);

    // DIFF #9: Copper Spark Dynamo at (412, 366)
    drawCopperCoil(ctx, 412, 368, '#d47e42', !isVariant, ink);

    // Central Oak Chart Table
    inkRect(ctx, 214, 444, 172, 18, '#7a4c28', '#e5bd67', 1.6, 3);
    inkRect(ctx, 232, 462, 16, 76, '#543218', ink, 1.4);
    inkRect(ctx, 352, 462, 16, 76, '#543218', ink, 1.4);
    inkRect(ctx, 248, 486, 104, 10, '#633c1e', ink, 1.2);
    drawBrassLantern(ctx, 368, 424, 0.78, true, '#ffe38f', 16, ink);

    // DIFF #10: Keep Wall Anchor at (96, 468)
    drawBrassAnchor(ctx, 96, 468, isVariant ? '#d63e48' : '#d9aa4e', false, ink);

    // DIFF #11: Keeper Brass Key on velvet tray at (300, 472)
    inkRect(ctx, 274, 456, 52, 30, '#2a3d52', '#e5bd67', 1.3, 4);
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 471);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // DIFF #12: Harbor Master Seal at (500, 468)
    drawWaxSealPlaque(ctx, 500, 468, '#b8252f', '#ffe17a', isVariant, ink);

    drawWarmGlow(ctx, 300, 540, 90, 'rgba(255,212,130,0.14)', 'rgba(255,170,80,0.03)');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
