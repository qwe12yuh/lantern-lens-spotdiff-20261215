// Chapter XX: Grand Cartographer's Dome — Gilded Celestial Vault (12 handcrafted differences).

import { drawCheckeredFloor, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawBarnOwl } from '../art/botanicalAndFaunaKit.js';
import { drawAstrolabeMedallion } from '../art/clockworkAndTelegraphKit.js';
import { drawChalkPlaque, drawCountedCandles } from '../art/forensicDetailsKit.js';
import { drawFramedMapPrint, drawVelvetSwag } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawStarfield, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBookRow, drawBrassLantern, drawClockDial, drawCompassRose, drawGlobe, drawHourglass, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.cartographerDome;

export const CH20_GRAND_CARTOGRAPHER_DOME = {
  id: 'cartographerDome',
  roman: 'XX',
  title: "Grand Cartographer's Dome",
  subtitle: 'Gilded celestial rotunda, zodiac skylight, twin brass globes, grand compass marble, and owl sentry.',
  culpritId: 'scribe',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 140,
  diffs: [
    { id: 'zenith-constellation', name: 'Dome Polaris Star', tell: 'shiftedConstellation', x: 300, y: 74, r: 30, caption: 'The gilded Polaris star drifted east across the zodiac skylight', hint: 'Look at the bright guiding star at the apex of the dome.' },
    { id: 'rotunda-lamp-l', name: 'West Rotunda Lantern', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'West hanging celestial lantern went dark beneath the arch', hint: 'Compare the hanging brass lantern on the upper left.' },
    { id: 'rotunda-clock', name: 'Sidereal Dome Clock', tell: 'timepieceSlip', x: 492, y: 126, r: 32, caption: 'The gilded sidereal timepiece jumped five hours backward', hint: 'Read the ornate brass clock on the upper-right pillar.' },
    { id: 'celestial-astrolabe', name: 'Grand Vault Astrolabe', tell: 'mechanicalReversal', x: 300, y: 196, r: 34, caption: 'Suspended bronze astrolabe rotated opposite with an emerald tassel', hint: 'Inspect the gilded astrolabe hanging below the zenith star.' },
    { id: 'dome-owl', name: 'Archivist Barn Owl', tell: 'mirroredSilhouette', x: 112, y: 266, r: 32, caption: 'The white observatory owl closed its eyes and wore a crimson scarf', hint: 'Look at the perched barn owl on the mid-left gallery rail.' },
    { id: 'world-folio', name: 'Gilded Hemisphere Map', tell: 'swappedCrest', x: 488, y: 266, r: 34, caption: 'Framed twin-hemisphere map turned into a six-point compass star', hint: 'Inspect the gilded map print hanging on the mid-right wall.' },
    { id: 'west-globe', name: 'Celestial West Globe', tell: 'mirroredSilhouette', x: 186, y: 362, r: 34, caption: 'Left cartographer globe tilted opposite with jade star-charts', hint: 'Compare the brass globe resting on the left map desk.' },
    { id: 'east-globe', name: 'Meridian Sandglass', tell: 'counterfeitHue', x: 414, y: 362, r: 30, caption: 'Golden meridian hourglass sand shifted to luminous aqua', hint: 'Check the brass hourglass on the right map desk.' },
    { id: 'vault-key', name: 'Rotunda Master Key', tell: 'missingRelic', x: 300, y: 368, r: 28, caption: 'The gilded atlas vault key vanished from the royal velvet cushion', hint: 'Look at the crimson cushion centered on the great map table.' },
    { id: 'guild-slate', name: 'Atlas Latitude Slate', tell: 'alteredInscription', x: 114, y: 474, r: 32, caption: 'Cartographer latitude chalk tablet swapped its sun for a peak', hint: 'Read the chalk plaque standing on the lower-left plinth.' },
    { id: 'marble-compass', name: 'Grand Marble Compass', tell: 'displacedShadow', x: 300, y: 474, r: 36, caption: 'Inlaid marble compass rose turned sapphire with shifted shadow', hint: 'Study the inlaid compass medallion in the center of the floor.' },
    { id: 'altar-tapers', name: 'Guild Archive Tapers', tell: 'countForgery', x: 486, y: 474, r: 32, caption: 'Three brass reading tapers dropped to two on the lower-right dais', hint: 'Count the wax tapers on the lower-right brass stand.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Gilded Midnight Celestial Rotunda & Zodiac Ribbing
    vGrad(ctx, 0, 0, PLATE_W, 396, [[0, '#0c1026'], [0.45, '#192347'], [0.85, '#2b345c'], [1, '#3b3754']]);
    drawStarfield(ctx, 18, 12, PLATE_W - 36, 220, 48, 2001, this.diffs);
    drawLightShaft(ctx, 300, 12, 160, 480, 62, 160, 'rgba(255,224,140,0.13)');
    drawLightShaft(ctx, 300, 12, 440, 480, 62, 160, 'rgba(255,224,140,0.13)');

    // Concentric gilded dome arches
    ctx.beginPath();
    ctx.arc(300, 220, 260, Math.PI, 0, false);
    ctx.strokeStyle = '#e8c166';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(300, 220, 188, Math.PI, 0, false);
    ctx.strokeStyle = 'rgba(232,193,102,0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawVelvetSwag(ctx, 16, 0, 92, 68, false, '#4c1836', '#e5be66');
    drawVelvetSwag(ctx, PLATE_W - 16, 0, 92, 68, true, '#4c1836', '#e5be66');

    // DIFF #1: Dome Polaris Star at (300, 74)
    inkCircle(ctx, 300, 74, 24, null, 'rgba(242,208,120,0.48)', 1.5);
    drawStar(ctx, isVariant ? 314 : 288, 74, 8, 13, 5.5, '#ffe58c', ink, 1.1);

    // DIFF #2: West Rotunda Lantern at (108, 126)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 108, 126, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #3: Sidereal Dome Clock at (492, 126)
    drawClockDial(ctx, 492, 126, 23, isVariant ? 2.4 : -0.7, isVariant ? -0.9 : 1.6, '#fff3d4', isVariant, ink);

    // Rotunda Gallery Balcony & Atlas Bookshelves
    drawWoodPlank(ctx, 0, 296, PLATE_W, 14, '#6e4526', '#422612', 2002, ink);
    drawBookRow(ctx, 206, 244, 52, [
      { w: 15, h: 46, color: '#8f2936', band: '#f0cb75' },
      { w: 14, h: 42, color: '#27597d', band: '#f0cb75' },
      { w: 16, h: 48, color: '#2b6b54', band: '#f0cb75' },
      { w: 14, h: 40, color: '#c48d36', band: '#291a10' },
      { w: 15, h: 45, color: '#613275', band: '#f0cb75' },
    ], ink);
    drawBookRow(ctx, 326, 244, 52, [
      { w: 15, h: 44, color: '#27597d', band: '#f0cb75' },
      { w: 16, h: 48, color: '#8f2936', band: '#f0cb75' },
      { w: 14, h: 41, color: '#c48d36', band: '#291a10' },
      { w: 15, h: 45, color: '#2b6b54', band: '#f0cb75' },
    ], ink);

    // DIFF #4: Grand Vault Astrolabe at (300, 196)
    ctx.strokeStyle = '#d4a348';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(300, 102);
    ctx.lineTo(300, 170);
    ctx.stroke();
    drawAstrolabeMedallion(ctx, 300, 190, 21, isVariant ? -0.78 : 0.72, isVariant ? '#2fb87d' : '#d63344', ink);

    // DIFF #5: Archivist Barn Owl at (112, 266)
    drawBarnOwl(ctx, 112, 266, isVariant, ink);

    // DIFF #6: Gilded Hemisphere Map at (488, 266)
    drawFramedMapPrint(ctx, 488, 266, 78, 52, '#d4a348', '#f7ecd0', '#2b558a', isVariant, ink);

    // 2. Grand Marble Checkered Rotunda Floor & Cartographer Table
    drawCheckeredFloor(ctx, 0, 396, PLATE_W, PLATE_H - 396, [[0, '#2a2c47'], [1, '#17192b']], 'rgba(242,208,132,0.16)', 10, 6);
    inkRect(ctx, 134, 378, 332, 20, '#6b4122', '#e5bd67', 1.6, 4);
    inkRect(ctx, 158, 398, 16, 42, '#472813', ink, 1.3);
    inkRect(ctx, 426, 398, 16, 42, '#472813', ink, 1.3);
    inkRect(ctx, 264, 358, 72, 20, '#8a2334', '#e5be66', 1.3, 4);

    // DIFF #7: Celestial West Globe at (186, 362)
    drawGlobe(ctx, 186, 356, isVariant ? -0.42 : 0.42, isVariant, ink);

    // DIFF #8: Meridian Sandglass at (414, 362)
    drawHourglass(ctx, 414, 360, isVariant ? '#66f0e4' : '#f2c95e', ink);

    // DIFF #9: Rotunda Master Key at (300, 368)
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 368);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // Plinths & DIFF #10: Atlas Latitude Slate at (114, 474)
    drawChalkPlaque(ctx, 114, 474, isVariant ? 'tri' : 'sun', '#ffe17a', ink);

    // DIFF #11: Grand Marble Compass at (300, 474)
    ctx.save();
    ctx.fillStyle = 'rgba(8,8,18,0.56)';
    ctx.beginPath();
    ctx.ellipse(isVariant ? 310 : 292, 482, 28, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCompassRose(ctx, 300, 474, 25, isVariant ? '#2b67b8' : '#c9343b', isVariant ? '#94ecff' : '#f2ca5e', isVariant ? 0.35 : 0, ink);

    // DIFF #12: Guild Archive Tapers at (486, 474)
    drawCountedCandles(ctx, 486, 474, isVariant ? 2 : 3, true, ink);

    drawWarmGlow(ctx, 300, 540, 80, 'rgba(255,216,120,0.14)', 'rgba(255,180,80,0.03)');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
