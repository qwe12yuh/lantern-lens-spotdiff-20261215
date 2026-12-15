// Chapter XVI: Alpine Cable-Car Foundry — Glacier Slate & Ember (12 handcrafted differences).

import { drawCloud, drawPeak, drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawCeramicPot, drawFoliageCluster, drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { drawCopperCoil, drawVacuumBulb } from '../art/clockworkAndTelegraphKit.js';
import { drawChalkPlaque, drawCountedMugs } from '../art/forensicDetailsKit.js';
import { CHAPTER_PALETTES, drawLightShaft } from '../art/lightingAndPalettes.js';
import { drawCableCarCabin } from '../art/maritimeAndSkyKit.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawClockDial } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.cableFoundry;

export const CH16_ALPINE_CABLE_CAR_FOUNDRY = {
  id: 'cableFoundry',
  roman: 'XVI',
  title: 'Alpine Cable-Car Foundry',
  subtitle: 'Glacier peaks, suspended red gondola tram, giant brass pulley wheels, and steam pressure dials.',
  culpritId: 'glasswright',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'glacier-cablecar', name: 'Alpine Gondola Cabin', tell: 'counterfeitHue', x: 300, y: 122, r: 36, caption: 'Suspended scarlet cable-car cabin shifted alpine teal with a roof bell', hint: 'Look at the cable car riding the steel rope near the top.' },
    { id: 'peak-banner-l', name: 'West Station Pennant', tell: 'swappedCrest', x: 98, y: 124, r: 30, caption: 'West station crimson banner changed to sapphire gold', hint: 'Check the hanging station pennant on the upper left.' },
    { id: 'ridge-bird', name: 'Alpine Chough', tell: 'missingRelic', x: 492, y: 112, r: 30, caption: 'A gilded mountain bird vanished above the snowy ridge', hint: 'Scan the glacier sky on the upper right.' },
    { id: 'pulley-gear-l', name: 'West Traction Pulley', tell: 'mechanicalReversal', x: 114, y: 266, r: 32, caption: 'Left traction cogwheel rotated and shifted copper to glacier cyan', hint: 'Compare the large pulley wheel on the mid-left wall.' },
    { id: 'pulley-gear-r', name: 'East Traction Pulley', tell: 'mechanicalReversal', x: 486, y: 266, r: 32, caption: 'Right foundry gear shifted hue and turned counter-clockwise', hint: 'Inspect the toothed pulley on the mid-right wall.' },
    { id: 'steam-gauge', name: 'Boiler Pressure Clock', tell: 'timepieceSlip', x: 300, y: 268, r: 32, caption: 'Central boiler dial hands swung across to opposite pressure marks', hint: 'Read the large circular pressure clock in the center.' },
    { id: 'foundry-bulb', name: 'Forge Work Bulb', tell: 'snuffedFlame', x: 204, y: 348, r: 28, caption: 'Glowing amber foundry inspection bulb went unlit', hint: 'Check the glass lamp beside the left brick pier.' },
    { id: 'spark-coil', name: 'Traction Dynamo Coil', tell: 'snuffedFlame', x: 396, y: 348, r: 28, caption: 'East dynamo copper coil stopped crackling with cyan sparks', hint: 'Look at the wound copper coil on the mid-right shelf.' },
    { id: 'worker-mugs', name: 'Shift Tin Mugs', tell: 'countForgery', x: 116, y: 468, r: 32, caption: 'Three brass cocoa mugs on the workbench dropped to two', hint: 'Count the worker mugs on the lower-left timber bench.' },
    { id: 'dispatch-slate', name: 'Tram Departure Slate', tell: 'alteredInscription', x: 300, y: 472, r: 32, caption: 'Departure chalk board changed its alpine peak icon to a steaming cup', hint: 'Read the chalk schedule board centered on the platform.' },
    { id: 'forge-pine', name: 'Snowy Station Shrub', tell: 'counterfeitHue', x: 488, y: 468, r: 34, caption: 'Potted alpine conifer shifted needles from deep pine to frosted silver', hint: 'Look at the potted alpine plant on the lower right.' },
    { id: 'platform-star', name: 'Foundry Keystone Crest', tell: 'invertedEmblem', x: 204, y: 472, r: 26, caption: 'Brass foundry keystone star rotated to a crimson diamond', hint: 'Check the emblem plaque left of the departure slate.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    vGrad(ctx, 0, 0, PLATE_W, 240, [[0, '#22334d'], [0.48, '#4e6f94'], [0.85, '#a8bfd6'], [1, '#e8d7c5']]);
    drawLightShaft(ctx, 180, 0, 120, 260, 44, 110, 'rgba(255,244,218,0.14)');
    drawCloud(ctx, 168, 72, 1.0, '#fff5eb', '#c8d6e5');
    drawCloud(ctx, 412, 66, 0.95, '#fff5eb', '#c8d6e5');

    drawPeak(ctx, [[0, 218], [98, 126], [198, 218]], '#5d7794', [[98, 126], [76, 148], [120, 148]], ink);
    drawPeak(ctx, [[146, 218], [296, 108], [446, 218]], '#496380', [[296, 108], [262, 136], [282, 132], [300, 142], [326, 132]], ink);
    drawPeak(ctx, [[370, 218], [496, 134], [600, 218]], '#5d7794', [[496, 134], [472, 156], [518, 156]], ink);

    ctx.strokeStyle = '#252d3b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, 88);
    ctx.quadraticCurveTo(300, 106, PLATE_W, 88);
    ctx.stroke();

    // DIFF #1: Alpine Gondola Cabin at (300, 122)
    drawCableCarCabin(ctx, 300, 122, isVariant ? '#2b8a99' : '#c9383f', '#f5d273', isVariant, ink);

    // DIFF #2: West Station Pennant at (98, 124)
    inkRect(ctx, 79, 97, 38, 5, '#e5bd67', ink, 1.1, 2);
    inkPoly(ctx, [[82, 102], [114, 102], [114, 140], [98, 150], [82, 140]], isVariant ? '#2b5ca8' : '#b82d38', ink, 1.3);
    drawStar(ctx, 98, 121, 5, 8.5, 3.8, '#ffe38c', ink, 0.9);

    // DIFF #3: Alpine Chough at (492, 112)
    if (!isVariant) drawSongbird(ctx, 492, 112, '#f0ba4d', '#fff6dc', -1, ink);

    drawStoneWall(ctx, 0, 206, PLATE_W, 204, ['#445366', '#3a4859', '#4d5d73', '#333f4f'], '#232c38', 1601, 7, 9);
    inkRect(ctx, 0, 204, PLATE_W, 12, '#734a28', '#e5bd67', 1.4);

    inkRect(ctx, 18, 216, 28, 196, '#5c3820', ink, 1.5);
    inkRect(ctx, PLATE_W - 46, 216, 28, 196, '#5c3820', ink, 1.5);
    inkRect(ctx, 240, 216, 120, 130, '#323d4d', '#d4a348', 1.8, 5);

    // DIFF #4 & #5: Twin Traction Pulley Gears at (114, 266) and (486, 266)
    drawBrassGear(ctx, 114, 266, 23, isVariant ? '#4cc9c9' : '#d98f3f', 9, isVariant ? 0.34 : 0, ink);
    drawBrassGear(ctx, 486, 266, 23, isVariant ? '#d95248' : '#d98f3f', 9, isVariant ? -0.34 : 0, ink);

    // DIFF #6: Boiler Pressure Clock at (300, 268)
    drawClockDial(ctx, 300, 268, 23, isVariant ? 2.5 : -0.8, isVariant ? -1.1 : 1.3, '#fff6de', isVariant, ink);

    inkRect(ctx, 168, 368, 264, 12, '#6e4426', '#d9aa4e', 1.4, 2);

    // DIFF #7: Forge Work Bulb at (204, 348)
    ctx.save();
    ctx.beginPath();
    ctx.arc(204, 348, 27, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 204, 348, !isVariant, '#ffe38c', ink);
    ctx.restore();

    // DIFF #8: Traction Dynamo Coil at (396, 348)
    drawCopperCoil(ctx, 396, 350, '#d47e42', !isVariant, ink);

    drawWoodPlank(ctx, 0, 408, PLATE_W, PLATE_H - 408, '#5c3b24', '#382214', 1602, ink);
    inkRect(ctx, 56, 482, 124, 14, '#7d4f2c', '#d9aa4e', 1.4, 2);

    // DIFF #9: Shift Tin Mugs at (116, 468)
    drawCountedMugs(ctx, 116, 468, isVariant ? 2 : 3, '#e8b654', '#c93a3e', ink);

    // DIFF #10: Tram Departure Slate at (300, 472)
    drawChalkPlaque(ctx, 300, 472, isVariant ? 'cup' : 'tri', '#ffe17a', ink);

    // DIFF #11: Snowy Station Shrub at (488, 468)
    drawCeramicPot(ctx, 488, 500, 34, 22, '#9c5634', '#d48255', ink);
    drawFoliageCluster(
      ctx,
      488,
      462,
      20,
      18,
      isVariant ? ['#5c8299', '#8bb6cc', '#d4f0ff'] : ['#1a523b', '#2b7d59', '#5cb584'],
      1605,
      ink
    );

    // DIFF #12: Foundry Keystone Crest at (204, 472)
    inkCircle(ctx, 204, 472, 17, '#344154', '#e5bd67', 1.6);
    if (isVariant) {
      inkPoly(ctx, [[204, 459], [216, 472], [204, 485], [192, 472]], '#e0424d', ink, 1.2);
    } else {
      drawStar(ctx, 204, 472, 6, 12, 5.5, '#ffe17a', ink, 1.1);
    }

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
