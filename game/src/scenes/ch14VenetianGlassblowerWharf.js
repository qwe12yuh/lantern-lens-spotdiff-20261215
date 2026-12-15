// Chapter XIV: Venetian Glassblower's Wharf — Murano Furnace Crimson (12 handcrafted differences).

import { drawFabricAwning, drawStoneWall, drawWaterSurface, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { drawChalkPlaque, drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawGlassFurnaceMouth, drawMuranoVase } from '../art/glassworksAndFossilsKit.js';
import { drawArchTransomBackdrop, drawVelvetSwag } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassLantern, drawClockDial } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.glassblower;

export const CH14_VENETIAN_GLASSBLOWER_WHARF = {
  id: 'glassblower',
  roman: 'XIV',
  title: "Venetian Glassblower's Wharf",
  subtitle: 'Glowing Murano brick kiln, blown-glass amphorae, canal dockside, and gilded guild rosettes.',
  culpritId: 'glasswright',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'guild-rosette', name: 'Murano Transom Medallion', tell: 'swappedCrest', x: 300, y: 84, r: 30, caption: 'Crimson Murano sun crest became a cobalt star rosette', hint: 'Look centered inside the arched stained-glass transom.' },
    { id: 'dock-lantern-l', name: 'Port Kiln Sconce', tell: 'snuffedFlame', x: 96, y: 128, r: 30, caption: 'Left Venetian iron lantern went dark beside the awning', hint: 'Compare the hanging brass lantern on the upper left.' },
    { id: 'wharf-clock', name: 'Kiln Annealing Clock', tell: 'timepieceSlip', x: 502, y: 128, r: 30, caption: 'The annealing workshop dial jumped four hours ahead', hint: 'Check the clock mounted on the upper-right brickwork.' },
    { id: 'awning-bird', name: 'Canopy Lagoon Pigeon', tell: 'mirroredSilhouette', x: 194, y: 190, r: 28, caption: 'The white lagoon pigeon turned to face the canal', hint: 'Spot the bird perched near the left striped canopy.' },
    { id: 'furnace-mouth', name: 'Glory-Hole Glass Kiln', tell: 'snuffedFlame', x: 300, y: 248, r: 34, caption: 'Molten orange fire inside the brick furnace mouth cooled dark', hint: 'Check the arched hearth of the central glass kiln.' },
    { id: 'ruby-vase', name: 'Ruby Blown Amphora', tell: 'counterfeitHue', x: 112, y: 298, r: 30, caption: 'Ruby Murano blown vase turned Venetian turquoise', hint: 'Inspect the tall glass amphora on the left shelf.' },
    { id: 'cobalt-vase', name: 'Cobalt Swirl Decanter', tell: 'mirroredSilhouette', x: 488, y: 298, r: 30, caption: 'The gilded handle on the right cobalt vase switched sides', hint: 'Compare the glass decanter on the right display ledge.' },
    { id: 'glass-goblets', name: 'Annealed Glass Row', tell: 'countForgery', x: 202, y: 368, r: 30, caption: 'Three gilded Murano goblets on the workbench dropped to two', hint: 'Count the goblets lined up on the left wooden bench.' },
    { id: 'guild-chalk', name: 'Glassmaker Price Slate', tell: 'alteredInscription', x: 400, y: 368, r: 30, caption: 'Workshop chalk board changed its glowing goblet symbol to a sun', hint: 'Read the chalk plaque resting on the right bench.' },
    { id: 'wax-charter', name: 'Doge Guild Seal', tell: 'invertedEmblem', x: 96, y: 472, r: 30, caption: 'Doge charter wax seal was stamped upside down on the crate', hint: 'Check the crimson wax seal on the lower-left dock crate.' },
    { id: 'gondola-lamp', name: 'Moored Skiff Lantern', tell: 'snuffedFlame', x: 300, y: 488, r: 32, caption: 'The bow lantern of the moored glass-skiff went unlit', hint: 'Inspect the lantern on the wooden boat along the canal.' },
    { id: 'emerald-flask', name: 'Emerald Lagoon Flagon', tell: 'missingRelic', x: 500, y: 472, r: 30, caption: 'An emerald blown-glass flagon vanished from the wharf bollard', hint: 'Check the right dockside timber post.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    vGrad(ctx, 0, 0, PLATE_W, 160, [[0, '#361a24'], [0.55, '#8c3c36'], [1, '#eb925c']]);
    drawStoneWall(ctx, 0, 128, PLATE_W, 270, ['#874331', '#753828', '#914b37', '#693022'], '#471e15', 1401, 9, 10);
    drawLightShaft(ctx, 300, 28, 220, 410, 40, 120, 'rgba(255,210,140,0.12)');
    drawLightShaft(ctx, 300, 28, 380, 410, 40, 120, 'rgba(255,210,140,0.12)');

    drawArchTransomBackdrop(ctx, 300, 114, 72, [[0, '#ffcb73'], [1, '#c9433b']], ['#e86843', '#f2b84b', '#3a9ea8', '#f2b84b', '#e86843'], ink);
    drawVelvetSwag(ctx, 20, 0, 96, 72, false, '#5e1a28', '#e5be66');
    drawVelvetSwag(ctx, PLATE_W - 20, 0, 96, 72, true, '#5e1a28', '#e5be66');

    // DIFF #1: Murano Transom Medallion at (300, 84)
    inkCircle(ctx, 300, 84, 19, isVariant ? '#2258a8' : '#b82834', '#ffe17a', 2);
    if (isVariant) drawStar(ctx, 300, 84, 6, 14, 6, '#8ff2ff', ink, 1);
    else drawStar(ctx, 300, 84, 10, 14, 7.5, '#ffe588', ink, 1);

    drawFabricAwning(ctx, 42, 164, 130, 34, 6, '#b82c38', '#f7e6c4', ink);
    drawFabricAwning(ctx, 428, 164, 130, 34, 6, '#286c7d', '#f7e6c4', ink);

    // DIFF #2: Port Kiln Sconce at (96, 128)
    ctx.save();
    ctx.beginPath();
    ctx.arc(96, 128, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 96, 128, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #3: Kiln Annealing Clock at (502, 128)
    drawClockDial(ctx, 502, 128, 22, isVariant ? 1.8 : -0.9, isVariant ? -1.4 : 0.7, '#fff3d6', isVariant, ink);

    // DIFF #4: Canopy Lagoon Pigeon at (194, 190)
    drawSongbird(ctx, 194, 190, '#edf2f7', '#9bb5cc', isVariant ? 1 : -1, ink);

    // Brick Furnace Chimney & Flanking Alcoves
    inkRect(ctx, 222, 172, 156, 168, '#5c2b20', '#d49e52', 1.8, 6);
    inkRect(ctx, 240, 184, 120, 20, '#85422e', ink, 1.2, 2);
    inkRect(ctx, 68, 224, 88, 98, '#2b1915', '#d9a452', 1.6, 8);
    inkRect(ctx, 444, 224, 88, 98, '#2b1915', '#d9a452', 1.6, 8);

    // DIFF #5: Glory-Hole Glass Kiln at (300, 248)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 248, 33, 0, Math.PI * 2);
    ctx.clip();
    drawGlassFurnaceMouth(ctx, 300, 248, !isVariant, ink);
    ctx.restore();

    drawWoodPlank(ctx, 44, 318, 138, 14, '#7a4a2a', '#4a2914', 1402, ink);
    drawWoodPlank(ctx, 418, 318, 138, 14, '#7a4a2a', '#4a2914', 1403, ink);

    // DIFF #6 & #7: Blown Murano Vases at (112, 298) and (488, 298)
    drawMuranoVase(ctx, 112, 298, isVariant ? '#2ba8ad' : '#cf2f3e', '#f2cf78', false, ink);
    drawMuranoVase(ctx, 488, 298, '#2864b8', '#f2cf78', isVariant, ink);

    drawWoodPlank(ctx, 0, 386, PLATE_W, 44, '#6e4226', '#452614', 1404, ink);

    // DIFF #8: Annealed Glass Row at (202, 368)
    drawCountedMugs(ctx, 202, 368, isVariant ? 2 : 3, '#f2c85b', '#288294', ink);

    // DIFF #9: Glassmaker Price Slate at (400, 368)
    drawChalkPlaque(ctx, 400, 368, isVariant ? 'sun' : 'cup', '#ffe17a', ink);

    drawWaterSurface(ctx, 0, 430, PLATE_W, PLATE_H - 430, '#227285', '#154d5e', 'rgba(195,248,255,0.32)', 1407);

    drawWoodPlank(ctx, 28, 436, 134, 96, '#6b3e22', '#422412', 1405, ink);
    drawWoodPlank(ctx, 438, 436, 134, 96, '#6b3e22', '#422412', 1406, ink);

    inkPoly(ctx, [[196, 502], [404, 502], [382, 534], [218, 534]], '#3d2216', '#e5bd67', 1.6);
    inkRect(ctx, 232, 496, 136, 8, '#8c4b2b', ink, 1.2);

    // DIFF #10: Doge Guild Seal at (96, 472)
    drawWaxSealPlaque(ctx, 96, 472, '#b8252f', '#ffe17a', isVariant, ink);

    // DIFF #11: Moored Skiff Lantern at (300, 488)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 488, 31, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 300, 488, 1.05, !isVariant, '#ffdf85', 24, ink);
    ctx.restore();

    // DIFF #12: Emerald Lagoon Flagon at (500, 472)
    if (!isVariant) {
      drawMuranoVase(ctx, 500, 472, '#2eb87d', '#ffe17a', false, ink);
    }

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
