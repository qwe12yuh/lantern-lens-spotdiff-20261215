// Chapter XVIII: Amber Fossil Conservatory — Honey Resin & Moss (12 handcrafted differences).

import { drawCheckeredFloor, drawWoodPlank, drawWroughtArch } from '../art/architecturePrimitives.js';
import { drawButterfly, drawCeramicPot, drawFoliageCluster, drawPalmFan } from '../art/botanicalAndFaunaKit.js';
import { drawChalkPlaque, drawCountedCandles, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawAmberFossilSlab } from '../art/glassworksAndFossilsKit.js';
import { drawArchTransomBackdrop } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassLantern, drawCrystalCluster, drawPotionBottle, drawWateringCan } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.amberFossil;

export const CH18_AMBER_FOSSIL_CONSERVATORY = {
  id: 'amberFossil',
  roman: 'XVIII',
  title: 'Amber Fossil Conservatory',
  subtitle: 'Sun-drenched honey glasshouse, prehistoric amber slabs, pinned luna moths, and mossy specimen benches.',
  culpritId: 'archivist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'amber-transom', name: 'Dome Resin Crest', tell: 'invertedEmblem', x: 300, y: 78, r: 30, caption: 'Golden honey sun emblem inverted into an emerald crescent star', hint: 'Check the stained medallion high in the glass dome.' },
    { id: 'glasshouse-lamp-l', name: 'West Glasshouse Lamp', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'Left brass greenhouse lamp went out beneath the ferns', hint: 'Compare the hanging brass lantern on the upper left.' },
    { id: 'luna-moth-r', name: 'Pinned Luna Moth', tell: 'counterfeitHue', x: 492, y: 126, r: 32, caption: 'Amber-gold moth perched near the glass panes turned sapphire violet', hint: 'Look at the large moth hovering on the upper right.' },
    { id: 'specimen-slab-l', name: 'West Amber Fossil', tell: 'swappedCrest', x: 196, y: 214, r: 32, caption: 'Left honey-amber slab swapped its curled ammonite for a fern leaf', hint: 'Inspect the glowing fossil resin slab on the upper-left shelf.' },
    { id: 'specimen-slab-r', name: 'East Amber Fossil', tell: 'counterfeitHue', x: 404, y: 214, r: 32, caption: 'Right fossil resin block shifted from golden honey to emerald jade', hint: 'Compare the amber fossil display on the upper-right shelf.' },
    { id: 'center-cloche', name: 'Bell-Jar Specimen Moth', tell: 'missingRelic', x: 300, y: 256, r: 34, caption: 'The prized scarlet butterfly vanished from inside the glass bell jar', hint: 'Look inside the central glass cloche dome.' },
    { id: 'resin-phial', name: 'Sap Resin Jar', tell: 'counterfeitHue', x: 102, y: 322, r: 30, caption: 'Golden tree-sap elixir flask shifted to bright cobalt', hint: 'Inspect the glowing round flask on the far-left bench.' },
    { id: 'botany-slate', name: 'Herbarium Chalk Label', tell: 'alteredInscription', x: 496, y: 322, r: 30, caption: 'Catalog chalk slate changed its fossil sun badge to a mountain peak', hint: 'Read the chalk specimen board on the far-right bench.' },
    { id: 'amber-crystals', name: 'Fossilized Quartz Trio', tell: 'countForgery', x: 200, y: 374, r: 30, caption: 'Three honey-amber resin crystals dropped to two on the stone bench', hint: 'Count the amber crystals on the mid-left counter.' },
    { id: 'archivist-candles', name: 'Catalog Wax Tapers', tell: 'countForgery', x: 400, y: 374, r: 30, caption: 'Three study tapers on the specimen tray dropped to two', hint: 'Count the wax candles on the mid-right counter.' },
    { id: 'brass-can', name: 'Moss Watering Can', tell: 'mirroredSilhouette', x: 118, y: 472, r: 34, caption: 'The copper watering can flipped direction and turned emerald green', hint: 'Look at the watering can on the lower-left mosaic floor.' },
    { id: 'museum-seal', name: 'Curator Resin Seal', tell: 'invertedEmblem', x: 482, y: 472, r: 30, caption: 'Crimson archive wax seal hung upside down on the crate', hint: 'Check the wax seal plaque on the lower-right specimen box.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Warm Honey-Sunlit Glasshouse Sky & Wrought-Iron Ribbing
    vGrad(ctx, 0, 0, PLATE_W, 396, [[0, '#544123'], [0.35, '#8c6b32'], [0.72, '#d4a652'], [1, '#f5d996']]);
    drawLightShaft(ctx, 300, 0, 150, 480, 56, 150, 'rgba(255,244,190,0.18)');
    drawLightShaft(ctx, 300, 0, 450, 480, 56, 150, 'rgba(255,244,190,0.18)');

    // Glass dome wrought arches & ferns
    drawArchTransomBackdrop(ctx, 300, 122, 82, [[0, '#fff2b8'], [1, '#d99838']], ['#f2b84b', '#d98a38', '#4fa36b', '#d98a38', '#f2b84b'], ink);
    drawWroughtArch(ctx, 110, 190, 92, '#2a3828', '#526b4b');
    drawWroughtArch(ctx, 490, 190, 92, '#2a3828', '#526b4b');
    drawPalmFan(ctx, 34, 240, 7, 74, 1.3, -0.8, '#286e42', '#479c60', ink);
    drawPalmFan(ctx, 566, 240, 7, 74, 1.3, Math.PI + 0.8, '#286e42', '#479c60', ink);

    // DIFF #1: Dome Resin Crest at (300, 78)
    inkCircle(ctx, 300, 78, 19, isVariant ? '#236e50' : '#d68224', '#fff0b3', 2);
    if (isVariant) drawStar(ctx, 300, 78, 5, 13, 5.5, '#96ffd2', ink, 1);
    else drawStar(ctx, 300, 78, 10, 14, 7.5, '#ffe994', ink, 1);

    // DIFF #2: West Glasshouse Lamp at (108, 126)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 108, 126, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #3: Pinned Luna Moth at (492, 126)
    drawButterfly(ctx, 492, 126, isVariant ? '#6f5be8' : '#f2b842', isVariant ? '#c9bfff' : '#fff2b3', 0.24, 1.05, ink);

    // Upper Timber Display Shelves
    drawWoodPlank(ctx, 142, 236, 110, 12, '#7a4d28', '#4d2e16', 1801, ink);
    drawWoodPlank(ctx, 348, 236, 110, 12, '#7a4d28', '#4d2e16', 1802, ink);

    // DIFF #4 & #5: Twin Amber Fossil Slabs at (196, 214) and (404, 214)
    drawAmberFossilSlab(ctx, 196, 214, isVariant ? 'fern' : 'ammonite', '#f0a629', ink);
    drawAmberFossilSlab(ctx, 404, 214, 'fern', isVariant ? '#3db87a' : '#f0a629', ink);

    // Central Pedestal & Bell-Jar Glass Cloche
    inkRect(ctx, 258, 294, 84, 16, '#6e4522', '#e5bd67', 1.4, 3);
    inkRect(ctx, 276, 310, 48, 86, '#523218', ink, 1.4);
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 256, 32, Math.PI, 0, false);
    ctx.lineTo(332, 294);
    ctx.lineTo(268, 294);
    ctx.closePath();
    ctx.fillStyle = 'rgba(245,252,240,0.28)';
    ctx.fill();
    ctx.strokeStyle = '#e5bd67';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // DIFF #6: Bell-Jar Specimen Butterfly at (300, 256)
    if (!isVariant) {
      drawButterfly(ctx, 300, 260, '#d93848', '#ffd980', -0.1, 0.92, ink);
    }

    // Side Specimen Benches
    drawWoodPlank(ctx, 46, 344, 114, 14, '#7a4d28', '#4a2b14', 1803, ink);
    drawWoodPlank(ctx, 440, 344, 114, 14, '#7a4d28', '#4a2b14', 1804, ink);
    drawWoodPlank(ctx, 148, 392, 304, 16, '#694020', '#422510', 1805, ink);

    // DIFF #7: Sap Resin Jar at (102, 322)
    ctx.save();
    ctx.beginPath();
    ctx.arc(102, 322, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 102, 322, isVariant ? '#3478e0' : '#f2ad35', true, 'round', ink);
    ctx.restore();

    // DIFF #8: Herbarium Chalk Label at (496, 322)
    drawChalkPlaque(ctx, 496, 322, isVariant ? 'tri' : 'sun', '#ffe17a', ink);

    // DIFF #9: Fossilized Quartz Trio at (200, 374)
    drawCrystalCluster(ctx, 200, 380, '#e89b2d', '#ffeba6', isVariant ? 2 : 3, ink);

    // DIFF #10: Catalog Wax Tapers at (400, 374)
    drawCountedCandles(ctx, 400, 376, isVariant ? 2 : 3, true, ink);

    // 2. Checkered Mosaic Stone Floor & Foreground Planters
    drawCheckeredFloor(ctx, 0, 408, PLATE_W, PLATE_H - 408, [[0, '#594832'], [1, '#33281b']], 'rgba(240,214,158,0.16)', 10, 6);
    drawCeramicPot(ctx, 300, 514, 48, 32, '#9e5430', '#d48252', ink);
    drawFoliageCluster(ctx, 300, 470, 28, 22, ['#1e5735', '#348550', '#63ba79'], 1806, ink);

    // DIFF #11: Moss Watering Can at (118, 472)
    drawWateringCan(ctx, 118, 472, isVariant ? '#2b9c6e' : '#d6893c', '#f2cf78', isVariant ? -1 : 1, ink);

    // Lower-right specimen crate & DIFF #12: Curator Resin Seal at (482, 472)
    inkRect(ctx, 442, 444, 80, 64, '#6e4222', '#e5bd67', 1.5, 4);
    drawWaxSealPlaque(ctx, 482, 472, '#b8252f', '#ffe17a', isVariant, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
