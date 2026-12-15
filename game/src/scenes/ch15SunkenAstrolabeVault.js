// Chapter XV: Sunken Astrolabe Vault — Deep Prussian & Gold (12 handcrafted differences).

import { drawStoneWall } from '../art/architecturePrimitives.js';
import { drawKoiFish } from '../art/botanicalAndFaunaKit.js';
import { drawAstrolabeMedallion, drawVacuumBulb } from '../art/clockworkAndTelegraphKit.js';
import { drawCountedCandles } from '../art/forensicDetailsKit.js';
import { drawAmberFossilSlab } from '../art/glassworksAndFossilsKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawStarfield } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawCompassRose, drawCrystalCluster, drawHourglass, drawPotionBottle } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.astrolabeVault;

export const CH15_SUNKEN_ASTROLABE_VAULT = {
  id: 'astrolabeVault',
  roman: 'XV',
  title: 'Sunken Astrolabe Vault',
  subtitle: 'Flooded Prussian stone sanctum, gilded celestial rings, luminous diving bulbs, and vault fish.',
  culpritId: 'alchemist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'vault-oculus', name: 'Vault Zenith Star', tell: 'shiftedConstellation', x: 300, y: 74, r: 30, caption: 'The gilded zenith star drifted sideways beneath the skylight', hint: 'Look at the glowing star crest at the top center.' },
    { id: 'diving-bulb-l', name: 'Port Diving Bulb', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'Left underwater vacuum lamp went dark inside its glass dome', hint: 'Compare the glowing diving bulb on the upper left.' },
    { id: 'diving-bulb-r', name: 'Starboard Diving Bulb', tell: 'counterfeitHue', x: 492, y: 126, r: 30, caption: 'Right vacuum lamp shifted from amber gold to sea-cyan', hint: 'Check the hanging diving bulb on the upper right.' },
    { id: 'upper-koi', name: 'Vault Lantern Koi', tell: 'mirroredSilhouette', x: 196, y: 176, r: 30, caption: 'The golden koi swam opposite through the vaulted arch', hint: 'Spot the fish gliding through the upper-left water.' },
    { id: 'grand-astrolabe', name: 'Grand Brass Astrolabe', tell: 'mechanicalReversal', x: 300, y: 242, r: 36, caption: 'Central astrolabe alidade rotated backward with a sapphire tassel', hint: 'Inspect the ornate hanging brass astrolabe in the middle.' },
    { id: 'coral-plume-l', name: 'Vault Crystal Cluster', tell: 'counterfeitHue', x: 104, y: 282, r: 32, caption: 'Ruby sea-crystals shifted to luminous amethyst quartz', hint: 'Look at the crystal cluster sprouting on the left ledge.' },
    { id: 'gear-relic-r', name: 'Flooded Tide Cog', tell: 'mechanicalReversal', x: 496, y: 282, r: 30, caption: 'Submerged bronze tide-wheel rotated and turned teal', hint: 'Check the gear mounted on the right stone column.' },
    { id: 'elixir-phial', name: 'Abyssal Elixir Phial', tell: 'counterfeitHue', x: 186, y: 368, r: 30, caption: 'Glowing amber alchemist phial shifted to vivid ruby', hint: 'Inspect the sealed glass flask on the left plinth.' },
    { id: 'amber-slab', name: 'Sunken Ammonite Relic', tell: 'swappedCrest', x: 414, y: 368, r: 30, caption: 'Amber specimen tablet swapped its spiral ammonite for a fern', hint: 'Check the glowing amber fossil slab on the right plinth.' },
    { id: 'mosaic-compass', name: 'Vault Floor Compass', tell: 'displacedShadow', x: 300, y: 468, r: 36, caption: 'Floor compass rose shifted its cast shadow and turned crimson', hint: 'Study the sunken mosaic compass centered on the stone floor.' },
    { id: 'seal-hourglass', name: 'Tide Sandglass', tell: 'missingRelic', x: 112, y: 472, r: 30, caption: 'The brass tide-hourglass vanished from the lower-left dais', hint: 'Check the lower-left stone pedestal.' },
    { id: 'vault-candles', name: 'Waterproof Taper Stand', tell: 'countForgery', x: 488, y: 472, r: 30, caption: 'Three sealed sanctum candles dropped to two on the right dais', hint: 'Count the tapers on the lower-right brass stand.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    vGrad(ctx, 0, 0, PLATE_W, PLATE_H, [[0, '#0b1e36'], [0.42, '#133254'], [0.78, '#173e61'], [1, '#0e2438']]);
    drawLightShaft(ctx, 300, 0, 170, 520, 68, 170, 'rgba(130,210,255,0.12)');
    drawLightShaft(ctx, 300, 0, 430, 520, 68, 170, 'rgba(130,210,255,0.12)');
    drawStarfield(ctx, 20, 18, PLATE_W - 40, 220, 24, 1501, this.diffs);

    drawStoneWall(ctx, 0, 160, 74, 240, ['#213a54', '#1a3047', '#26425e'], '#0e1b29', 1502, 7, 2);
    drawStoneWall(ctx, PLATE_W - 74, 160, 74, 240, ['#213a54', '#1a3047', '#26425e'], '#0e1b29', 1503, 7, 2);
    ctx.beginPath();
    ctx.arc(300, 180, 226, Math.PI, 0, false);
    ctx.strokeStyle = '#d4a64a';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Overhead water surface shimmer lines
    ctx.strokeStyle = 'rgba(166,232,255,0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(136, 36);
    ctx.quadraticCurveTo(180, 32, 224, 36);
    ctx.moveTo(376, 40);
    ctx.quadraticCurveTo(420, 36, 464, 40);
    ctx.stroke();

    // DIFF #1: Vault Zenith Star at (300, 74)
    inkCircle(ctx, 300, 74, 24, null, 'rgba(232,192,102,0.45)', 1.5);
    drawStar(ctx, isVariant ? 314 : 288, 74, 6, 13, 5.5, '#ffe38c', ink, 1.1);

    // DIFF #2 & #3: Twin Diving Vacuum Bulbs at (108, 126) and (492, 126)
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

    // DIFF #4: Vault Lantern Koi at (196, 176)
    drawKoiFish(ctx, 196, 176, '#f59c42', '#fff2cc', '#c9342b', isVariant ? -1 : 1, ink);

    ctx.strokeStyle = '#c4963e';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(300, 106);
    ctx.lineTo(300, 212);
    ctx.stroke();

    // DIFF #5: Grand Brass Astrolabe at (300, 242)
    drawAstrolabeMedallion(ctx, 300, 236, 22, isVariant ? -0.82 : 0.72, isVariant ? '#4688f2' : '#d63848', ink);

    // DIFF #6: Left Vault Crystal Cluster at (104, 282)
    drawCrystalCluster(ctx, 104, 284, isVariant ? '#a96ef2' : '#e84d58', isVariant ? '#e8d4ff' : '#ffb8bf', 3, ink);

    // DIFF #7: Flooded Tide Cog at (496, 282)
    drawBrassGear(ctx, 496, 282, 21, isVariant ? '#45c7bd' : '#d99842', 8, isVariant ? 0.38 : 0, ink);

    drawStoneWall(ctx, 0, 396, PLATE_W, PLATE_H - 396, ['#1d3247', '#16283b', '#223b52'], '#0d1926', 1504, 6, 8);
    inkRect(ctx, 146, 392, 82, 14, '#365470', '#d9aa4e', 1.4, 2);
    inkRect(ctx, 372, 392, 82, 14, '#365470', '#d9aa4e', 1.4, 2);

    // DIFF #8: Abyssal Elixir Phial at (186, 368)
    ctx.save();
    ctx.beginPath();
    ctx.arc(186, 368, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 186, 368, isVariant ? '#e83b56' : '#f2b842', true, 'diamond', ink);
    ctx.restore();

    // DIFF #9: Sunken Ammonite Relic at (414, 368)
    drawAmberFossilSlab(ctx, 414, 368, isVariant ? 'fern' : 'ammonite', '#f0a835', ink);

    inkRect(ctx, 68, 496, 88, 18, '#2b4560', '#d9aa4e', 1.5, 3);
    inkRect(ctx, 444, 496, 88, 18, '#2b4560', '#d9aa4e', 1.5, 3);

    // DIFF #10: Vault Floor Compass with displaced cast shadow at (300, 468)
    ctx.save();
    ctx.fillStyle = 'rgba(5,10,20,0.58)';
    ctx.beginPath();
    ctx.ellipse(isVariant ? 309 : 292, 476, 25, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCompassRose(ctx, 300, 468, 25, isVariant ? '#e03e4d' : '#d9a442', isVariant ? '#ffcf88' : '#7ae6f5', isVariant ? 0.3 : 0, ink);

    // DIFF #11: Tide Sandglass at (112, 472)
    if (!isVariant) {
      drawHourglass(ctx, 112, 472, '#75e8de', ink);
    }

    // DIFF #12: Waterproof Taper Stand at (488, 472)
    drawCountedCandles(ctx, 488, 472, isVariant ? 2 : 3, true, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
