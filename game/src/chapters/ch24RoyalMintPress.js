// Chapter XXIV: Royal Mint Engraving Press — Royal Emerald Bullion (12 handcrafted differences).

import { drawCheckeredFloor, drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawCopperCoil, drawVacuumBulb } from '../art/clockworkAndTelegraphKit.js';
import { drawBullionStack, drawEngravingRoller } from '../art/engravingAndMintKit.js';
import { drawChalkPlaque, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawFramedMapPrint, drawVelvetSwag } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, sunDust, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBookRow, drawBrassGear, drawClockDial, drawCompassRose, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.royalMint;

export const CH24_ROYAL_MINT_PRESS = {
  id: 'royalMint',
  roman: 'XXIV',
  title: 'Royal Mint Engraving Press',
  subtitle: 'Emerald treasury vault, intaglio brass press rollers, stacked gold bullion, and charter dies.',
  culpritId: 'archivist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 140,
  diffs: [
    { id: 'mint-crown-crest', name: 'Royal Mint Keystone', tell: 'invertedEmblem', x: 300, y: 74, r: 30, caption: 'Emerald treasury sunburst emblem swapped to a crimson star', hint: 'Look centered beneath the vaulted emerald arch.' },
    { id: 'press-lamp-l', name: 'West Inspection Bulb', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'Left engraver vacuum inspection lamp went dark', hint: 'Compare the hanging glass bulb on the upper left.' },
    { id: 'vault-clock', name: 'Treasury Vault Clock', tell: 'timepieceSlip', x: 492, y: 126, r: 32, caption: 'Royal Mint master chronometer jumped five hours ahead', hint: 'Read the gilded clock on the upper-right stone wall.' },
    { id: 'intaglio-proof', name: 'Framed Banknote Proof', tell: 'swappedCrest', x: 300, y: 196, r: 34, caption: 'Framed twin-seal banknote plate turned into a six-point star', hint: 'Inspect the gilded proof sheet centered on the wall.' },
    { id: 'press-gear-l', name: 'Flywheel Press Gear', tell: 'mechanicalReversal', x: 112, y: 266, r: 32, caption: 'Left press flywheel gear turned cobalt and shifted teeth', hint: 'Compare the large brass cogwheel on the mid-left wall.' },
    { id: 'spark-regulator', name: 'Electrotype Coil', tell: 'snuffedFlame', x: 488, y: 266, r: 32, caption: 'Right electrotype copper coil stopped crackling with cyan sparks', hint: 'Inspect the wound copper coil on the mid-right ledge.' },
    { id: 'press-roller', name: 'Intaglio Press Roller', tell: 'mirroredSilhouette', x: 200, y: 366, r: 34, caption: 'Engraved brass printing roller reversed its lever handle', hint: 'Check the heavy brass roller cylinder on the left press bed.' },
    { id: 'bullion-bars', name: 'Royal Bullion Pyramid', tell: 'countForgery', x: 400, y: 366, r: 32, caption: 'Top gold bullion ingot vanished from the three-bar pyramid', hint: 'Count the stacked gold bars on the right press table.' },
    { id: 'vault-master-key', name: 'Mint Die-Cabinet Key', tell: 'missingRelic', x: 300, y: 368, r: 28, caption: 'The gilded master die key vanished from the emerald blotter', hint: 'Look at the center of the engraving press table.' },
    { id: 'assay-slate', name: 'Assay Purity Slate', tell: 'alteredInscription', x: 114, y: 472, r: 32, caption: 'Mint assay chalk board swapped its solar hallmark for a peak', hint: 'Read the chalk plaque standing on the lower-left plinth.' },
    { id: 'treasury-compass', name: 'Vault Floor Medallion', tell: 'displacedShadow', x: 300, y: 474, r: 36, caption: 'Inlaid vault compass shifted its cast shadow and turned sapphire', hint: 'Examine the compass star inlaid into the lower-center tiles.' },
    { id: 'royal-wax-seal', name: 'Charter Bullion Seal', tell: 'invertedEmblem', x: 486, y: 472, r: 30, caption: 'Crimson royal mint wax seal hung upside down on the strongbox', hint: 'Check the red wax seal on the lower-right iron strongbox.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Emerald & Mahogany Royal Treasury Engraving Hall
    vGrad(ctx, 0, 0, PLATE_W, 400, [[0, '#0f241c'], [0.48, '#1a3d2f'], [1, '#122920']]);
    drawStoneWall(ctx, 0, 118, PLATE_W, 282, ['#1e4535', '#17382b', '#245240', '#143025'], '#0c1c16', 2401, 7, 9);
    sunDust(ctx, 300, 10, 26, 440, 104, 2402);
    drawVelvetSwag(ctx, 18, 0, 92, 68, false, '#144d39', '#e5be66');
    drawVelvetSwag(ctx, PLATE_W - 18, 0, 92, 68, true, '#144d39', '#e5be66');

    ctx.beginPath();
    ctx.arc(300, 206, 224, Math.PI, 0, false);
    ctx.strokeStyle = '#e5be66';
    ctx.lineWidth = 5;
    ctx.stroke();

    // DIFF #1: Royal Mint Keystone at (300, 74)
    inkCircle(ctx, 300, 74, 20, isVariant ? '#a62632' : '#1f7054', '#ffe38c', 2);
    if (isVariant) drawStar(ctx, 300, 74, 5, 13, 5.5, '#ffe38c', ink, 1);
    else drawStar(ctx, 300, 74, 10, 14, 7.5, '#92ffd0', ink, 1);

    // DIFF #2: West Inspection Bulb at (108, 126)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 108, 126, !isVariant, '#ffe38c', ink);
    ctx.restore();

    // DIFF #3: Treasury Vault Clock at (492, 126)
    drawClockDial(ctx, 492, 126, 23, isVariant ? 2.4 : -0.7, isVariant ? -0.9 : 1.6, '#fff3d4', isVariant, ink);

    // DIFF #4: Framed Banknote Proof at (300, 196)
    drawFramedMapPrint(ctx, 300, 196, 86, 52, '#d4a348', '#f5ebd2', '#1d664c', isVariant, ink);

    // Wall Shelves & Mint Assay Ledgers
    drawWoodPlank(ctx, 186, 292, 228, 12, '#694024', '#3d2210', 2403, ink);
    drawBookRow(ctx, 202, 246, 46, [
      { w: 14, h: 42, color: '#1b634b', band: '#f2cf78' },
      { w: 15, h: 44, color: '#9c2c34', band: '#f2cf78' },
      { w: 14, h: 40, color: '#26537a', band: '#f2cf78' },
      { w: 15, h: 45, color: '#c48d36', band: '#291a10' },
      { w: 14, h: 41, color: '#1b634b', band: '#f2cf78' },
    ], ink);
    drawBookRow(ctx, 336, 246, 46, [
      { w: 15, h: 44, color: '#9c2c34', band: '#f2cf78' },
      { w: 14, h: 41, color: '#1b634b', band: '#f2cf78' },
      { w: 15, h: 45, color: '#c48d36', band: '#291a10' },
    ], ink);
    inkRect(ctx, 442, 286, 92, 12, '#694024', '#d9aa4e', 1.3, 2);

    // DIFF #5: Flywheel Press Gear at (112, 266)
    drawBrassGear(ctx, 112, 266, 22, isVariant ? '#3b73c9' : '#d99842', 8, isVariant ? 0.36 : 0, ink);

    // DIFF #6: Electrotype Coil at (488, 266)
    drawCopperCoil(ctx, 488, 268, '#d47e42', !isVariant, ink);

    // 2. Emerald Marble Checkered Vault Floor & Engraving Press Bed
    drawCheckeredFloor(ctx, 0, 400, PLATE_W, PLATE_H - 400, [[0, '#1e382d'], [1, '#102119']], 'rgba(220,248,232,0.14)', 10, 6);
    inkRect(ctx, 118, 382, 364, 18, '#663c22', '#e5bd67', 1.6, 4);
    inkRect(ctx, 140, 400, 16, 42, '#422412', ink, 1.3);
    inkRect(ctx, 444, 400, 16, 42, '#422412', ink, 1.3);
    inkRect(ctx, 262, 354, 76, 28, '#175740', '#e5be66', 1.3, 4);

    // DIFF #7: Intaglio Press Roller at (200, 366)
    drawEngravingRoller(ctx, 200, 366, '#d9a442', '#1d6b50', isVariant, ink);

    // DIFF #8: Royal Bullion Pyramid at (400, 366)
    drawBullionStack(ctx, 400, 368, isVariant ? 2 : 3, '#f2c44e', ink);

    // DIFF #9: Mint Die-Cabinet Key at (300, 368)
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 368);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // DIFF #10: Assay Purity Slate at (114, 472)
    drawChalkPlaque(ctx, 114, 472, isVariant ? 'tri' : 'sun', '#ffe17a', ink);

    // DIFF #11: Vault Floor Medallion with displaced shadow at (300, 474)
    ctx.save();
    ctx.fillStyle = 'rgba(6,16,12,0.58)';
    ctx.beginPath();
    ctx.ellipse(isVariant ? 309 : 292, 480, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCompassRose(ctx, 300, 474, 24, isVariant ? '#2b67b8' : '#c9343b', isVariant ? '#94ecff' : '#f2ca5e', isVariant ? 0.32 : 0, ink);

    // Iron Strongbox & DIFF #12: Charter Bullion Seal at (486, 472)
    inkRect(ctx, 444, 444, 84, 62, '#2d453b', '#e5bd67', 1.6, 4);
    drawWaxSealPlaque(ctx, 486, 472, '#b8252f', '#ffe17a', isVariant, ink);

    wash(ctx, 300, 536, 200, 36, '#7affc21e');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
