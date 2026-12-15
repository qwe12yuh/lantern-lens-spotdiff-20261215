// Chapter IX: Clockwork Brass Greenhouse — Burnished Copper & Terrarium Glass (10 handcrafted differences).

import { drawCheckeredFloor, drawWoodPlank, drawWroughtArch } from '../art/architecturePrimitives.js';
import { drawButterfly, drawCeramicPot, drawFoliageCluster, drawPalmFan } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawBrassGear, drawClockDial, drawHourglass, drawWateringCan } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.clockwork;

export const CH09_CLOCKWORK_GREENHOUSE = {
  id: 'clockwork',
  roman: 'IX',
  title: 'Clockwork Brass Greenhouse',
  subtitle: 'Sunlit copper gears driving botanical terrariums, glass domes, and brass gauges.',
  culpritId: 'clocksmith',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 130,
  diffs: [
    { id: 'crown-gear', name: 'Dome Crown Gear', tell: 'mechanicalReversal', x: 300, y: 74, r: 30, caption: 'The burnished dome gear shifted to oxidized verdigris', hint: 'Check the giant gear at the top of the glass arch.' },
    { id: 'left-gauge', name: 'Pressure Dial Gauge', tell: 'timepieceSlip', x: 118, y: 156, r: 30, caption: 'Brass humidity dial needle swung to the opposite mark', hint: 'Compare the brass pressure gauge on the upper left.' },
    { id: 'right-gear', name: 'Right Pinion Gear', tell: 'mechanicalReversal', x: 486, y: 156, r: 30, caption: 'Copper pinion gear shifted to polished steel silver', hint: 'Inspect the toothed gear mounted on the upper right.' },
    { id: 'mech-butterfly', name: 'Clockwork Moth', tell: 'counterfeitHue', x: 300, y: 196, r: 30, caption: 'Gilded brass moth wings turned iridescent sapphire', hint: 'Look at the mechanical moth hovering mid-dome.' },
    { id: 'pipe-crest', name: 'Copper Pipe Seal', tell: 'invertedEmblem', x: 410, y: 264, r: 26, caption: 'Bolted copper guild seal flipped upside-down in cobalt', hint: 'Check the cross-pipe running across the right glasshouse.' },
    { id: 'terracotta-fern', name: 'Upper Terrarium Pot', tell: 'missingRelic', x: 112, y: 278, r: 30, caption: 'A crimson blossom vanished from the left terrarium pot', hint: 'Check the potted fern on the left copper shelf.' },
    { id: 'steam-lamp', name: 'Copper Valve Lamp', tell: 'snuffedFlame', x: 488, y: 278, r: 30, caption: 'The warm amber steam gauge lamp dimmed out', hint: 'Inspect the glowing valve lamp on the right pipe.' },
    { id: 'bench-timer', name: 'Copper Hourglass', tell: 'shiftedConstellation', x: 300, y: 344, r: 30, caption: 'The botanical hourglass slid right across the brass table', hint: 'Check the hourglass on the center workbench.' },
    { id: 'watering-pot', name: 'Riveted Watering Can', tell: 'mirroredSilhouette', x: 146, y: 446, r: 34, caption: 'Copper watering can flipped left with a turquoise stripe', hint: 'Compare the watering can on the left tiles.' },
    { id: 'floor-pots', name: 'Oil Canisters Row', tell: 'countForgery', x: 222, y: 492, r: 28, caption: 'Two brass oil canisters became three cerulean flasks', hint: 'Count the oil canisters lined up on the front tiles.' },
    { id: 'floor-gear', name: 'Inlaid Floor Cog', tell: 'swappedCrest', x: 326, y: 486, r: 32, caption: 'Brass floor cog swapped to a copper star dial', hint: 'Examine the decorative cog inlaid in the center floor.' },
    { id: 'terrarium-jar', name: 'Glass Specimen Dome', tell: 'swappedCrest', x: 486, y: 454, r: 32, caption: 'Glowing amber fern inside the dome turned violet crystal', hint: 'Look inside the glass dome on the right floor.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Warm Amber-Gold Steampunk Conservatory Sky
    vGrad(ctx, 0, 0, PLATE_W, 370, [[0, '#c28b52'], [0.45, '#e8c284'], [0.85, '#f5e1b5'], [1, '#d8c89e']]);
    drawWroughtArch(ctx, 300, 256, 260, '#5c381f', '#d9a452');
    drawWroughtArch(ctx, 300, 256, 196, '#5c381f', '#d9a452');
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      ctx.strokeStyle = '#5c381f';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(a) * 100, 256 + Math.sin(a) * 100);
      ctx.lineTo(300 + Math.cos(a) * 260, 256 + Math.sin(a) * 260);
      ctx.stroke();
    }
    drawLightShaft(ctx, 250, 96, 190, 440, 62, 160, 'rgba(255,238,176,0.18)');

    // Copper wall pipes
    inkRect(ctx, 42, 110, 12, 264, '#b8723a', ink, 1.3);
    inkRect(ctx, 546, 110, 12, 264, '#b8723a', ink, 1.3);
    inkRect(ctx, 42, 252, 516, 10, '#c48045', ink, 1.3);
    // DIFF #5: Bolted Copper Guild Seal at (410, 264)
    drawWaxSealPlaque(ctx, 410, 264, isVariant ? '#2b67b8' : '#b8353b', '#ffe17a', isVariant, ink);

    // DIFF #1: Crown Gear at (300, 74)
    drawBrassGear(ctx, 300, 74, 21, isVariant ? '#389e8c' : '#e0aa48', 8, isVariant ? 0.4 : 0, ink);

    // DIFF #2: Left Pressure Dial Gauge at (118, 156)
    drawClockDial(ctx, 118, 156, 20, isVariant ? -2.4 : -0.5, isVariant ? 0.8 : -1.8, isVariant ? '#d8f2ee' : '#fff2d1', isVariant, ink);

    // DIFF #3: Right Pinion Gear at (486, 156)
    drawBrassGear(ctx, 486, 156, 20, isVariant ? '#b8cad9' : '#d6783b', 10, isVariant ? 0.3 : 0, ink);

    // DIFF #4: Clockwork Butterfly/Moth at (300, 196)
    drawButterfly(ctx, 300, 196, isVariant ? '#2b6ec9' : '#e0a63b', isVariant ? '#8ce8ff' : '#fff0a8', isVariant ? 0.25 : -0.22, 1, ink);

    // Palms framing sides
    drawPalmFan(ctx, 54, 344, 6, 98, 1.4, -Math.PI * 0.42, '#2a6b44', '#46945d', ink);
    drawPalmFan(ctx, 546, 344, 6, 98, 1.4, -Math.PI * 0.58, '#2a6b44', '#46945d', ink);

    // DIFF #5: Left Shelf Terrarium Pot at (112, 278)
    drawWoodPlank(ctx, 74, 302, 76, 9, '#7a4b2b', '#4d2d18', 901, ink);
    drawCeramicPot(ctx, 112, 302, 28, 22, '#c4643c', '#e08458', ink);
    drawFoliageCluster(ctx, 112, 274, 22, 14, ['#1b4d30', '#337d4a', '#68b86d'], 902, ink);
    if (!isVariant) {
      inkCircle(ctx, 102, 270, 5.5, '#e83c52', ink, 1);
      inkCircle(ctx, 114, 265, 5.5, '#e83c52', ink, 1);
      inkCircle(ctx, 124, 272, 5.5, '#e83c52', ink, 1);
    }

    // DIFF #6: Right Copper Valve Lamp at (488, 278)
    ctx.save();
    ctx.beginPath();
    ctx.arc(488, 278, 29, 0, Math.PI * 2);
    ctx.clip();
    if (!isVariant) drawWarmGlow(ctx, 488, 278, 26, 'rgba(255,222,126,0.72)', 'rgba(255,160,52,0.18)');
    inkCircle(ctx, 488, 278, 17, '#b87639', ink, 1.5);
    inkCircle(ctx, 488, 278, 11.5, isVariant ? '#3b4a59' : '#ffe894', ink, 1.2);
    ctx.restore();

    // 2. Checkered Copper-Slate Floor
    drawCheckeredFloor(ctx, 0, 366, PLATE_W, 212, [[0, '#c7b89e'], [0.5, '#b09f84'], [1, '#8c7a61']], 'rgba(92,70,48,0.22)', 10, 6);

    // Center Brass Workbench & DIFF #7: Copper Hourglass shifted at (300, 344)
    drawWoodPlank(ctx, 212, 362, 176, 13, '#8f5a34', '#5c361c', 910, ink);
    drawWoodPlank(ctx, 226, 375, 11, 56, '#694024', '#422514', 911, ink);
    drawWoodPlank(ctx, 362, 375, 11, 56, '#694024', '#422514', 912, ink);
    drawHourglass(ctx, isVariant ? 314 : 286, 344, isVariant ? '#59e0d2' : '#f2c95e', ink);

    // DIFF #9: Copper Watering Can at (146, 446)
    drawWateringCan(ctx, 146, 446, isVariant ? '#2c8c84' : '#d98c3c', isVariant ? '#f5d273' : '#7a451c', isVariant ? -1 : 1, ink);
    // DIFF #10: Oil Canisters Count at (222, 492)
    drawCountedMugs(ctx, 222, 492, isVariant ? 3 : 2, isVariant ? '#3896c9' : '#d99842', '#5c341d', ink);

    // DIFF #9: Inlaid Floor Cog at (326, 486)
    ctx.save();
    ctx.translate(326, 486);
    ctx.scale(1, 0.7);
    if (isVariant) {
      inkCircle(ctx, 0, 0, 24, '#2d5c78', '#f2cf78', 2);
      drawBrassGear(ctx, 0, 0, 14, '#73e2dc', 6, 0.5, ink);
    } else {
      drawBrassGear(ctx, 0, 0, 22, '#d99e42', 8, 0, ink);
    }
    ctx.restore();

    // DIFF #10: Glass Specimen Terrarium Dome at (486, 454)
    inkRect(ctx, 464, 474, 44, 7, '#6e4526', ink, 1.3, 2);
    if (isVariant) {
      inkPoly(ctx, [[476, 474], [486, 442], [496, 474]], '#a852e8', ink, 1.3);
      inkPoly(ctx, [[470, 474], [476, 454], [484, 474]], '#d68cff', ink, 1.1);
    } else {
      drawFoliageCluster(ctx, 486, 458, 16, 13, ['#c47d22', '#f2b844', '#ffe58c'], 920, ink);
    }
    ctx.beginPath();
    ctx.arc(486, 454, 20, Math.PI, 0, false);
    ctx.lineTo(506, 474);
    ctx.lineTo(466, 474);
    ctx.closePath();
    ctx.fillStyle = 'rgba(220,250,255,0.26)';
    ctx.fill();
    ctx.strokeStyle = '#629299';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
