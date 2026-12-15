// Chapter XXII: Ambergris Apothecary Cellar — Ambergris Indigo Cellar (12 handcrafted differences).

import { drawCheckeredFloor, drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawTabbyCat } from '../art/botanicalAndFaunaKit.js';
import { drawVacuumBulb } from '../art/clockworkAndTelegraphKit.js';
import { drawAlembicRetort } from '../art/engravingAndMintKit.js';
import { drawCountedCandles } from '../art/forensicDetailsKit.js';
import { drawAmberFossilSlab, drawMuranoVase } from '../art/glassworksAndFossilsKit.js';
import { drawVelvetSwag } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBookRow, drawCompassRose, drawCrystalCluster, drawPotionBottle } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.ambergrisCellar;

export const CH22_AMBERGRIS_CELLAR = {
  id: 'ambergrisCellar',
  roman: 'XXII',
  title: 'Ambergris Apothecary Cellar',
  subtitle: 'Vaulted amethyst stone cellar, bubbling glass alembics, rare resin phials, and lunar sigils.',
  culpritId: 'alchemist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'vault-sigil', name: 'Cellar Keystone Sigil', tell: 'swappedCrest', x: 300, y: 74, r: 30, caption: 'Amethyst cellar sun sigil swapped to a glowing emerald star', hint: 'Look at the carved keystone medallion centered high on the vault.' },
    { id: 'cellar-bulb-l', name: 'West Vault Bulb', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'Left cellar vacuum bulb dimmed inside its brass cage', hint: 'Compare the hanging glass bulb on the upper left.' },
    { id: 'cellar-bulb-r', name: 'East Vault Bulb', tell: 'counterfeitHue', x: 492, y: 126, r: 30, caption: 'Right cellar vacuum bulb shifted from amber gold to electric cyan', hint: 'Check the hanging bulb on the upper right.' },
    { id: 'alembic-main', name: 'Ambergris Alembic Retort', tell: 'snuffedFlame', x: 300, y: 214, r: 34, caption: 'The bubbling violet distillation alembic cooled and went dark', hint: 'Inspect the glass alembic flask centered on the stone arch.' },
    { id: 'amethyst-crystals', name: 'Salt Crystal Trio', tell: 'countForgery', x: 112, y: 266, r: 32, caption: 'Three amethyst apothecary crystals dropped to two on the shelf', hint: 'Count the crystal points on the mid-left oak shelf.' },
    { id: 'resin-slab', name: 'Raw Ambergris Slab', tell: 'swappedCrest', x: 488, y: 266, r: 32, caption: 'Ambergris specimen tablet swapped its coiled spiral for a fern', hint: 'Compare the glowing amber specimen block on the mid-right shelf.' },
    { id: 'tincture-flask', name: 'Elixir Tincture Flask', tell: 'counterfeitHue', x: 186, y: 366, r: 30, caption: 'Luminous emerald distillation phial shifted to deep ruby', hint: 'Look at the diamond-shaped potion bottle on the left table.' },
    { id: 'blown-decanter', name: 'Essence Decanter', tell: 'mirroredSilhouette', x: 414, y: 366, r: 30, caption: 'The violet glass decanter flipped its gilded handle side', hint: 'Inspect the tall glass decanter on the right table.' },
    { id: 'cellar-tapers', name: 'Distillery Watch Candles', tell: 'countForgery', x: 300, y: 368, r: 32, caption: 'Three melting apothecary candles dropped to two on the bench', hint: 'Count the wax tapers in the center of the workbench.' },
    { id: 'cellar-cat', name: 'Apothecary Tabby Cat', tell: 'missingRelic', x: 116, y: 472, r: 36, caption: 'The cellar ginger cat slipped off its cushion, leaving blue yarn', hint: 'Look at the crimson cushion on the lower-left mosaic floor.' },
    { id: 'floor-sigil', name: 'Alchemical Floor Compass', tell: 'displacedShadow', x: 300, y: 474, r: 36, caption: 'Floor compass rose shifted its cast shadow and turned ruby', hint: 'Study the inlaid compass star on the lower-center stone floor.' },
    { id: 'elixir-reserve', name: 'Reserve Amber Phial', tell: 'counterfeitHue', x: 486, y: 472, r: 30, caption: 'Golden ambergris reserve bottle turned vivid cobalt', hint: 'Check the round glowing phial on the lower-right crate.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Vaulted Amethyst Stone Cellar & Oak Apothecary Racks
    vGrad(ctx, 0, 0, PLATE_W, 404, [[0, '#130e24'], [0.5, '#251a40'], [1, '#1c1530']]);
    drawStoneWall(ctx, 0, 118, PLATE_W, 286, ['#2b2045', '#221838', '#332652', '#1d1430'], '#110c1f', 2201, 7, 9);
    drawLightShaft(ctx, 300, 0, 176, 480, 52, 148, 'rgba(182,150,255,0.12)');
    drawLightShaft(ctx, 300, 0, 424, 480, 52, 148, 'rgba(182,150,255,0.12)');
    drawVelvetSwag(ctx, 18, 0, 90, 68, false, '#3d194d', '#e5be66');
    drawVelvetSwag(ctx, PLATE_W - 18, 0, 90, 68, true, '#3d194d', '#e5be66');

    ctx.beginPath();
    ctx.arc(300, 210, 224, Math.PI, 0, false);
    ctx.strokeStyle = '#d4a348';
    ctx.lineWidth = 5;
    ctx.stroke();

    // DIFF #1: Cellar Keystone Sigil at (300, 74)
    inkCircle(ctx, 300, 74, 20, isVariant ? '#1f7058' : '#5e2c8a', '#f2cf78', 2);
    if (isVariant) drawStar(ctx, 300, 74, 6, 13, 5.5, '#8affd4', ink, 1);
    else drawStar(ctx, 300, 74, 10, 14, 7.5, '#ffe38c', ink, 1);

    // DIFF #2 & #3: Twin Vault Vacuum Bulbs at (108, 126) and (492, 126)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 108, 126, !isVariant, '#ffe38c', ink);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(492, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 492, 126, true, isVariant ? '#73f5ff' : '#ffe38c', ink);
    ctx.restore();

    // Wall Shelves & Apothecary Ledgers
    drawWoodPlank(ctx, 56, 286, 114, 12, '#694024', '#3d2210', 2202, ink);
    drawWoodPlank(ctx, 430, 286, 114, 12, '#694024', '#3d2210', 2203, ink);
    drawWoodPlank(ctx, 216, 240, 168, 12, '#694024', '#3d2210', 2204, ink);
    drawBookRow(ctx, 178, 198, 42, [
      { w: 12, h: 38, color: '#6b2c85', band: '#f2cf78' },
      { w: 13, h: 40, color: '#2b5e73', band: '#f2cf78' },
    ], ink);
    drawBookRow(ctx, 396, 198, 42, [
      { w: 13, h: 40, color: '#9c2d3a', band: '#f2cf78' },
      { w: 12, h: 37, color: '#2b6b54', band: '#f2cf78' },
    ], ink);

    // DIFF #4: Ambergris Alembic Retort at (300, 214)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 214, 33, 0, Math.PI * 2);
    ctx.clip();
    drawAlembicRetort(ctx, 300, 214, '#a66ef2', !isVariant, ink);
    ctx.restore();

    // DIFF #5: Salt Crystal Trio at (112, 266)
    drawCrystalCluster(ctx, 112, 272, '#9a5fe6', '#e3ccff', isVariant ? 2 : 3, ink);

    // DIFF #6: Raw Ambergris Slab at (488, 266)
    drawAmberFossilSlab(ctx, 488, 266, isVariant ? 'fern' : 'ammonite', '#f0a635', ink);

    // 2. Checkered Cellar Floor & Long Alchemist Workbench
    drawCheckeredFloor(ctx, 0, 404, PLATE_W, PLATE_H - 404, [[0, '#2a2240'], [1, '#161124']], 'rgba(218,196,255,0.13)', 10, 6);
    inkRect(ctx, 124, 382, 352, 18, '#663c22', '#e5bd67', 1.6, 4);
    inkRect(ctx, 146, 400, 16, 40, '#422412', ink, 1.3);
    inkRect(ctx, 438, 400, 16, 40, '#422412', ink, 1.3);

    // DIFF #7: Elixir Tincture Flask at (186, 366)
    ctx.save();
    ctx.beginPath();
    ctx.arc(186, 366, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 186, 366, isVariant ? '#e83b56' : '#3bd695', true, 'diamond', ink);
    ctx.restore();

    // DIFF #8: Essence Decanter at (414, 366)
    drawMuranoVase(ctx, 414, 364, '#6b3ba8', '#f2cf78', isVariant, ink);

    // DIFF #9: Distillery Watch Candles at (300, 368)
    drawCountedCandles(ctx, 300, 368, isVariant ? 2 : 3, true, ink);

    // Cushion, Floor Compass & Crate
    inkRect(ctx, 74, 466, 86, 28, '#7a2244', '#e5be66', 1.4, 8);
    inkRect(ctx, 444, 490, 84, 34, '#59341d', '#d9aa4e', 1.4, 4);

    // DIFF #10: Apothecary Tabby Cat at (116, 472)
    drawTabbyCat(ctx, 116, 468, isVariant ? 'vanished' : 'sleeping', ink);

    // DIFF #11: Alchemical Floor Compass with displaced cast shadow at (300, 474)
    ctx.save();
    ctx.fillStyle = 'rgba(8,6,18,0.6)';
    ctx.beginPath();
    ctx.ellipse(isVariant ? 309 : 292, 480, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCompassRose(ctx, 300, 474, 24, isVariant ? '#e03e4d' : '#b27af2', isVariant ? '#ffcf88' : '#85f0e8', isVariant ? 0.32 : 0, ink);

    // DIFF #12: Reserve Amber Phial at (486, 472)
    ctx.save();
    ctx.beginPath();
    ctx.arc(486, 472, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 486, 472, isVariant ? '#3478e0' : '#f2ad35', true, 'round', ink);
    ctx.restore();

    wash(ctx, 300, 540, 200, 38, '#a682ff22');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
