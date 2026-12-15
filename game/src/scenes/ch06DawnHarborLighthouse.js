// Chapter VI: Golden Dawn Harbor Lighthouse — Peach Sunrise & Cobalt Tide (10 handcrafted differences).

import { drawCloud, drawRoofTiles, drawStoneWall, drawWaterSurface, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawFoliageCluster, drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawChalkPlaque, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawBrassLantern, drawCompassRose } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.harbor;

export const CH06_DAWN_HARBOR_LIGHTHOUSE = {
  id: 'harbor',
  roman: 'VI',
  title: 'Golden Dawn Harbor Lighthouse',
  subtitle: 'Peach sunrise beams, crimson-striped lighthouse tower, sailboats, and wooden pier.',
  culpritId: 'scribe',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 120,
  diffs: [
    { id: 'lighthouse-beam', name: 'Lighthouse Beacon Lamp', tell: 'snuffedFlame', x: 468, y: 102, r: 30, caption: 'The lighthouse beacon lantern dimmed into morning blue', hint: 'Check the glass lantern room atop the lighthouse.' },
    { id: 'dawn-gull', name: 'Soaring Harbor Gull', tell: 'missingRelic', x: 256, y: 84, r: 28, caption: 'A harbor gull glided out of the golden clouds', hint: 'Scan the sunrise sky left of the lighthouse.' },
    { id: 'tower-stripe', name: 'Lighthouse Paint Band', tell: 'counterfeitHue', x: 468, y: 204, r: 32, caption: 'Crimson lighthouse band changed to maritime teal', hint: 'Compare the middle stripe of the lighthouse tower.' },
    { id: 'cottage-roof', name: 'Harbor Keeper Pennant', tell: 'mirroredSilhouette', x: 142, y: 186, r: 30, caption: 'The harbor keeper weather flag reversed in the sea wind', hint: 'Inspect the roof ridge of the stone harbor cottage.' },
    { id: 'cottage-window', name: 'Keeper Cottage Porthole', tell: 'swappedCrest', x: 142, y: 282, r: 28, caption: 'Brass ship porthole swapped to a ruby stained compass', hint: 'Look at the round window on the harbor cottage.' },
    { id: 'tide-notice', name: 'Tide Notice Board', tell: 'alteredInscription', x: 90, y: 316, r: 24, caption: 'Tide board chalk sun changed into a harbor beacon triangle', hint: 'Check the chalkboard pinned on the cottage door.' },
    { id: 'fishing-sail', name: 'Morning Sailboat', tell: 'counterfeitHue', x: 306, y: 312, r: 34, caption: 'The terracotta fishing sail shifted to striped cobalt blue', hint: 'Compare the sailboat crossing the harbor.' },
    { id: 'pier-lantern', name: 'Harbor Pier Lantern', tell: 'snuffedFlame', x: 526, y: 392, r: 30, caption: 'The pier-end brass lamp went dark before dawn', hint: 'Check the hanging lamp at the right pier post.' },
    { id: 'channel-seal', name: 'Pier Harbor Crest', tell: 'invertedEmblem', x: 386, y: 406, r: 26, caption: 'Harbor guild wax crest inverted from crimson to sapphire', hint: 'Inspect the guild seal nailed to the right pier post.' },
    { id: 'life-buoy', name: 'Harbor Life Ring', tell: 'counterfeitHue', x: 106, y: 426, r: 30, caption: 'Scarlet life preserver ring turned sunshine gold', hint: 'Inspect the life ring hung on the left wooden pier.' },
    { id: 'harbor-buoy', name: 'Floating Channel Bell', tell: 'shiftedConstellation', x: 266, y: 486, r: 32, caption: 'The channel marker buoy drifted eastward on the tide', hint: 'Look at the bobbing buoy in the foreground water.' },
    { id: 'pier-compass', name: 'Harbor Brass Compass', tell: 'timepieceSlip', x: 444, y: 492, r: 34, caption: 'Inlaid brass compass rose rotated with cyan cardinal points', hint: 'Check the navigational compass plaque on the pier deck.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Peach & Lavender Dawn Sunrise Sky
    vGrad(ctx, 0, 0, PLATE_W, 330, [[0, '#4f6d9e'], [0.42, '#9989ab'], [0.76, '#f2a684'], [1, '#ffe19e']]);
    drawWarmGlow(ctx, 298, 306, 130, 'rgba(255,244,184,0.65)', 'rgba(255,190,115,0.2)');
    drawLightShaft(ctx, 298, 296, 180, 20, 42, 120, 'rgba(255,240,188,0.14)');
    drawCloud(ctx, 118, 72, 0.95, '#fff3df', '#e8b9a5');
    drawCloud(ctx, 358, 66, 0.85, '#fff3df', '#e8b9a5');

    // DIFF #2: Harbor Gull at (256, 84)
    if (!isVariant) {
      drawSongbird(ctx, 256, 84, '#f5f2eb', '#d8e3ed', 1, ink);
    }

    // 2. Shimmering Cobalt Morning Sea
    drawWaterSurface(ctx, 0, 316, PLATE_W, 262, '#2a6f9c', '#184b73', 'rgba(255,228,176,0.34)', 606);

    // Rocky Breakwater Promontory (Right & Left)
    inkPoly(ctx, [[376, 336], [420, 298], [568, 296], [600, 342], [376, 342]], '#585c6b', ink, 1.5);
    inkPoly(ctx, [[0, 336], [234, 336], [250, 366], [0, 366]], '#5d606e', ink, 1.5);

    // 3. Harbor Keeper Stone Cottage (Left)
    drawStoneWall(ctx, 56, 224, 168, 118, ['#d9cab4', '#c9b89f', '#e3d6c1'], '#63574a', 610, 6, 6);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(56, 224, 168, 118);
    drawRoofTiles(ctx, 44, 198, 192, 30, '#3a5778', '#2a415c', 3, 10, ink);
    inkRect(ctx, 74, 276, 36, 64, '#7d4728', ink, 1.4, 2);
    // DIFF #6: Tide Notice Board on cottage door at (90, 316)
    ctx.save();
    ctx.translate(90, 316);
    ctx.scale(0.68, 0.68);
    drawChalkPlaque(ctx, 0, 0, isVariant ? 'tri' : 'sun', isVariant ? '#73f0dc' : '#ffe17a', ink);
    ctx.restore();

    // DIFF #4: Keeper Cottage Roof Pennant at (142, 186)
    ctx.strokeStyle = '#2d2622';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(142, 200);
    ctx.lineTo(142, 168);
    ctx.stroke();
    if (isVariant) {
      inkPoly(ctx, [[142, 170], [116, 179], [142, 188]], '#32b89a', ink, 1.2);
    } else {
      inkPoly(ctx, [[142, 170], [168, 179], [142, 188]], '#e04248', ink, 1.2);
    }

    // DIFF #5: Cottage Round Porthole Window at (142, 282)
    inkCircle(ctx, 142, 282, 20, '#c79540', ink, 1.6);
    inkCircle(ctx, 142, 282, 15, isVariant ? '#d63b4b' : '#ffe38c', ink, 1.2);
    if (isVariant) {
      drawStar(ctx, 142, 282, 6, 11, 4.5, '#ffe58c', ink, 1);
    } else {
      ctx.strokeStyle = '#5c3c22';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(127, 282);
      ctx.lineTo(157, 282);
      ctx.moveTo(142, 267);
      ctx.lineTo(142, 297);
      ctx.stroke();
    }

    // 4. Striped Coastal Lighthouse Tower (Right)
    inkPoly(ctx, [[434, 302], [446, 126], [490, 126], [502, 302]], '#faf2df', ink, 1.6);
    inkPoly(ctx, [[436, 260], [500, 260], [497, 232], [439, 232]], '#c9343b', ink, 1.2);
    inkPoly(ctx, [[444, 162], [492, 162], [490, 134], [446, 134]], '#c9343b', ink, 1.2);

    // DIFF #3: Center Lighthouse Stripe Band at (468, 204)
    inkPoly(ctx, [[440, 218], [496, 218], [494, 186], [442, 186]], isVariant ? '#22878c' : '#c9343b', ink, 1.3);
    inkCircle(ctx, 468, 202, 6.5, isVariant ? '#ffe073' : '#2a3c59', ink, 1.1);

    // Gallery Deck & DIFF #1: Lighthouse Beacon Lantern at (468, 102)
    inkRect(ctx, 438, 120, 60, 8, '#2c3547', ink, 1.4, 2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(468, 102, 29, 0, Math.PI * 2);
    ctx.clip();
    if (!isVariant) drawWarmGlow(ctx, 468, 104, 27, 'rgba(255,235,140,0.8)', 'rgba(255,190,75,0.25)');
    inkRect(ctx, 452, 90, 32, 30, isVariant ? '#4b6e87' : '#fff09c', ink, 1.4, 2);
    inkPoly(ctx, [[446, 90], [468, 72], [490, 90]], '#c9343b', ink, 1.4);
    ctx.restore();

    // 5. DIFF #6: Morning Sailboat at (306, 312)
    inkPoly(ctx, [[276, 330], [336, 330], [326, 342], [286, 342]], '#5c3620', ink, 1.4);
    ctx.strokeStyle = '#382214';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(306, 330);
    ctx.lineTo(306, 282);
    ctx.stroke();
    inkPoly(ctx, [[306, 284], [334, 324], [306, 324]], isVariant ? '#2b67b8' : '#df5a42', ink, 1.3);
    inkPoly(ctx, [[304, 290], [282, 324], [304, 324]], isVariant ? '#f5eedc' : '#f7cf74', ink, 1.3);

    // 6. Foreground Timber Harbor Piers (Left & Right)
    drawWoodPlank(ctx, 0, 396, 174, 18, '#8a5836', '#5e3820', 620, ink);
    drawWoodPlank(ctx, 0, 414, 174, 52, '#694025', '#472a17', 621, ink);
    drawWoodPlank(ctx, 362, 434, 238, 130, '#7d4f30', '#54321c', 622, ink);
    drawWoodPlank(ctx, 378, 384, 16, 54, '#5c3720', '#382012', 624, ink);
    // DIFF #9: Harbor Guild Crest on pier post at (386, 406)
    drawWaxSealPlaque(ctx, 386, 406, isVariant ? '#2b67b8' : '#c9333d', '#ffe17a', isVariant, ink);
    drawWoodPlank(ctx, 518, 354, 14, 100, '#5c3720', '#382012', 623, ink);

    // DIFF #7: Pier Lantern at (526, 392)
    ctx.save();
    ctx.beginPath();
    ctx.arc(526, 392, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 526, 392, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #8: Harbor Life Ring at (106, 426)
    inkCircle(ctx, 106, 426, 20, null, isVariant ? '#f5c23b' : '#d6333d', 8);
    inkCircle(ctx, 106, 426, 24, null, ink, 1.3);
    inkCircle(ctx, 106, 426, 16, null, ink, 1.3);
    for (const a of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
      ctx.strokeStyle = '#faf3e0';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(106 + Math.cos(a) * 16, 426 + Math.sin(a) * 16);
      ctx.lineTo(106 + Math.cos(a) * 24, 426 + Math.sin(a) * 24);
      ctx.stroke();
    }

    // DIFF #9: Floating Channel Buoy shifted at (266, 486)
    const bx = isVariant ? 280 : 252;
    inkPoly(ctx, [[bx - 13, 496], [bx + 13, 496], [bx + 8, 472], [bx - 8, 472]], isVariant ? '#2b8a83' : '#d63c3c', ink, 1.3);
    inkCircle(ctx, bx, 468, 5, '#ffe173', ink, 1.1);

    // DIFF #10: Inlaid Brass Pier Compass at (444, 492)
    drawCompassRose(ctx, 444, 492, 24, isVariant ? '#28859e' : '#c9433b', isVariant ? '#8ef5e4' : '#f2c95e', isVariant ? 0.45 : 0, ink);

    drawFoliageCluster(ctx, 32, 540, 38, 28, ['#244d38', '#3c7a57', '#6eb37e'], 630, ink);
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
