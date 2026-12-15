// Chapter XXIII: Moonlit Origami Lantern Bridge — Moonlit Paper Indigo (12 handcrafted differences).

import { drawCloud, drawPagodaEave, drawWaterSurface, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawKoiFish } from '../art/botanicalAndFaunaKit.js';
import { drawOrigamiCrane } from '../art/engravingAndMintKit.js';
import { drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { CHAPTER_PALETTES, drawStarfield, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawPaperLantern, drawSkeletonKey, drawTeapot } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.origamiBridge;

export const CH23_ORIGAMI_BRIDGE = {
  id: 'origamiBridge',
  roman: 'XXIII',
  title: 'Moonlit Origami Lantern Bridge',
  subtitle: 'Lacquered vermilion arch bridge, floating folded paper cranes, silk lanterns, and moonlit koi.',
  culpritId: 'smuggler',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'bridge-moon', name: 'Full Harvest Moon', tell: 'shiftedConstellation', x: 300, y: 78, r: 32, caption: 'A gilded escort star drifted east across the harvest moon', hint: 'Look inside the bright full moon centered in the night sky.' },
    { id: 'crane-west', name: 'West Paper Crane', tell: 'mirroredSilhouette', x: 114, y: 126, r: 32, caption: 'Folded scarlet origami crane turned to fly westward', hint: 'Spot the paper crane gliding across the upper-left sky.' },
    { id: 'crane-east', name: 'East Paper Crane', tell: 'counterfeitHue', x: 486, y: 126, r: 32, caption: 'Ivory paper crane shifted wings to jade turquoise', hint: 'Look at the folded crane soaring on the upper right.' },
    { id: 'lantern-west', name: 'West Silk Lantern', tell: 'swappedCrest', x: 108, y: 244, r: 30, caption: 'Round crimson bridge lantern morphed into a six-point paper star', hint: 'Compare the hanging paper lantern on the left eave.' },
    { id: 'lantern-center', name: 'Archway Lantern', tell: 'snuffedFlame', x: 300, y: 236, r: 30, caption: 'Center lacquer bridge lantern snuffed out to slate grey', hint: 'Check the hanging lantern centered beneath the pagoda eave.' },
    { id: 'lantern-east', name: 'East Silk Lantern', tell: 'counterfeitHue', x: 492, y: 244, r: 30, caption: 'Golden east bridge lantern shifted to bright vermilion', hint: 'Inspect the hanging paper lantern on the right eave.' },
    { id: 'bridge-teapot', name: 'Moon-Viewing Teapot', tell: 'mirroredSilhouette', x: 196, y: 348, r: 32, caption: 'Blue-and-white tea kettle flipped spout with terracotta bands', hint: 'Check the porcelain teapot resting on the left bridge rail.' },
    { id: 'tea-bowls', name: 'Bridge Tea Bowls', tell: 'countForgery', x: 404, y: 348, r: 32, caption: 'Three gilded lacquer tea bowls dropped to two on the parapet', hint: 'Count the bowls lined up on the right bridge rail.' },
    { id: 'smuggler-key', name: 'Tollhouse Key', tell: 'missingRelic', x: 300, y: 356, r: 28, caption: 'A gilded brass smuggler key vanished from the bridge crown', hint: 'Check the center balustrade of the arched wooden bridge.' },
    { id: 'pond-koi-l', name: 'West Lantern Koi', tell: 'mirroredSilhouette', x: 132, y: 472, r: 32, caption: 'The vermilion koi swam backward beneath the west bridge pier', hint: 'Look into the moonlit river on the lower left.' },
    { id: 'river-crane', name: 'Floating Paper Boat-Crane', tell: 'missingRelic', x: 300, y: 482, r: 32, caption: 'A floating origami crane vanished from the moonlit water', hint: 'Scan the reflected moonlight in the lower-center river.' },
    { id: 'bridge-seal', name: 'River Toll Wax Seal', tell: 'invertedEmblem', x: 482, y: 472, r: 30, caption: 'Crimson river-guild seal hung upside down on the east pier', hint: 'Inspect the wax seal mounted on the lower-right stone post.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Deep Moonlit Indigo Sky, Starfield & Drifting Clouds
    vGrad(ctx, 0, 0, PLATE_W, 392, [[0, '#0d132b'], [0.45, '#1c264d'], [0.85, '#333b66'], [1, '#4a476e']]);
    drawStarfield(ctx, 18, 12, PLATE_W - 36, 210, 42, 2301, this.diffs);
    drawCloud(ctx, 174, 86, 0.92, '#3d4775', '#252d52');
    drawCloud(ctx, 428, 92, 0.88, '#3d4775', '#252d52');

    // DIFF #1: Full Harvest Moon + escort star at (300, 78)
    inkCircle(ctx, 300, 78, 25, '#fff0be', '#e8be66', 1.6);
    drawStar(ctx, isVariant ? 314 : 286, 78, 5, 9, 4, '#d96b38', ink, 0.9);

    // DIFF #2 & #3: Twin Origami Paper Cranes at (114, 126) and (486, 126)
    drawOrigamiCrane(ctx, 114, 126, '#fff4de', '#e04f42', isVariant ? -1 : 1, ink);
    drawOrigamiCrane(ctx, 486, 126, isVariant ? '#66e0c8' : '#fff4de', isVariant ? '#22877a' : '#f0b646', -1, ink);

    // Curved Pagoda Bridge Roof Eave & Vermilion Columns
    drawPagodaEave(ctx, 64, 166, 472, 46, '#2b2438', '#f0c45e', ink);
    inkRect(ctx, 84, 212, 16, 152, '#9e2b34', '#f0c45e', 1.3);
    inkRect(ctx, 500, 212, 16, 152, '#9e2b34', '#f0c45e', 1.3);

    // DIFF #4, #5, #6: Three Hanging Paper Silk Lanterns
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 244, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 108, 244, '#e64942', isVariant ? 'star' : 'round', true, ink);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 236, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 300, 236, isVariant ? '#68778c' : '#ffcf5c', 'round', !isVariant, ink);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(492, 244, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 492, 244, isVariant ? '#e8453c' : '#ffcf5c', 'round', true, ink);
    ctx.restore();

    // 2. Lacquered Timber Arch Bridge Deck & Moonlit Canal River
    drawWaterSurface(ctx, 0, 392, PLATE_W, PLATE_H - 392, '#1a385c', '#102340', 'rgba(220,240,255,0.28)', 2302);
    drawWoodPlank(ctx, 0, 366, PLATE_W, 34, '#8a2b34', '#541820', 2303, ink);
    for (let x = 22; x < PLATE_W; x += 42) inkRect(ctx, x, 336, 8, 30, '#a8333d', '#f0c45e', 1.1);
    inkRect(ctx, 0, 330, PLATE_W, 8, '#b83c44', '#f2cf78', 1.2);
    // Bridge arch cutouts over water
    inkPoly(ctx, [[0, 400], [186, 400], [140, 444], [0, 444]], '#3b2520', ink, 1.4);
    inkPoly(ctx, [[414, 400], [600, 400], [600, 444], [460, 444]], '#3b2520', ink, 1.4);

    // DIFF #7: Moon-Viewing Teapot at (196, 348)
    drawTeapot(ctx, 196, 346, isVariant, ink);

    // DIFF #8: Bridge Tea Bowls at (404, 348)
    drawCountedMugs(ctx, 404, 348, isVariant ? 2 : 3, '#f2e8d4', '#b8323b', ink);

    // DIFF #9: Tollhouse Key at (300, 356)
    inkRect(ctx, 272, 344, 56, 22, '#2d1c2e', '#f0c45e', 1.2, 4);
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 355);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // DIFF #10: West Lantern Koi at (132, 472)
    drawKoiFish(ctx, 132, 472, '#f2783d', '#fff4d4', '#b8252f', isVariant ? -1 : 1, ink);

    // DIFF #11: Floating Paper Crane on River at (300, 482)
    if (!isVariant) {
      drawOrigamiCrane(ctx, 300, 482, '#fff4de', '#f2a444', 1, ink);
    }

    // East stone pier & DIFF #12: River Toll Wax Seal at (482, 472)
    inkRect(ctx, 444, 442, 76, 68, '#4a3d4f', '#e5bd67', 1.5, 4);
    drawWaxSealPlaque(ctx, 482, 472, '#b8252f', '#ffe17a', isVariant, ink);

    wash(ctx, 300, 520, 180, 36, '#ffd89420');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
