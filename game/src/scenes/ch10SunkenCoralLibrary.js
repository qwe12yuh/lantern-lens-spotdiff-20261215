// Chapter X: Sunken Coral Library — Abyssal Teal & Pearl Arches (10 handcrafted differences).

import { drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawKoiFish } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawChalkPlaque, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawBookRow, drawCompassRose, drawCrystalCluster, drawGlobe, drawPotionBottle } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.coralLibrary;

export const CH10_SUNKEN_CORAL_LIBRARY = {
  id: 'coralLibrary',
  roman: 'X',
  title: 'Sunken Coral Library',
  subtitle: 'Sunlit abyssal teal columns, pearlescent coral arches, glowing tomes, and sea life.',
  culpritId: 'archivist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 130,
  diffs: [
    { id: 'arch-pearl', name: 'Keystone Pearl Orb', tell: 'snuffedFlame', x: 300, y: 74, r: 30, caption: 'The luminous sea-pearl orb dimmed to deep indigo', hint: 'Check the keystone medallion at the top of the reef arch.' },
    { id: 'upper-fish', name: 'Drifting Reef Koi', tell: 'mirroredSilhouette', x: 162, y: 122, r: 30, caption: 'Golden reef fish reversed direction in electric cyan', hint: 'Watch the swimming fish left of the sunlit shaft.' },
    { id: 'coral-fan', name: 'Upper Coral Fan', tell: 'counterfeitHue', x: 454, y: 126, r: 30, caption: 'Scarlet reef crystals turned pearlescent mint', hint: 'Check the coral growth high on the right column.' },
    { id: 'stone-tablet', name: 'Abyssal Stone Tablet', tell: 'alteredInscription', x: 94, y: 178, r: 26, caption: 'Inscribed reef tablet changed its sun glyph to a golden chalice', hint: 'Check the engraved plaque above the left book alcove.' },
    { id: 'reef-seal', name: 'Column Guild Seal', tell: 'invertedEmblem', x: 506, y: 178, r: 26, caption: 'Coral vault wax crest inverted into royal turquoise', hint: 'Inspect the medallion above the right stone alcove.' },
    { id: 'left-tome', name: 'Waterproof Sea Folio', tell: 'counterfeitHue', x: 94, y: 274, r: 38, caption: 'An emerald sea folio turned coral-crimson on the stone rack', hint: 'Inspect the recessed left stone bookshelf.' },
    { id: 'right-phial', name: 'Bioluminescent Phial', tell: 'snuffedFlame', x: 506, y: 266, r: 30, caption: 'The glowing aquamarine flask dimmed on the right shelf', hint: 'Look at the glowing potion bottle on the right shelf.' },
    { id: 'center-globe', name: 'Sunken Sea Globe', tell: 'timepieceSlip', x: 300, y: 288, r: 34, caption: 'Antique abyssal globe tilted opposite over warm gold seas', hint: 'Study the sunken globe on the central marble plinth.' },
    { id: 'sea-star', name: 'Column Sea Star', tell: 'missingRelic', x: 186, y: 368, r: 28, caption: 'A bright coral starfish slipped off the marble column', hint: 'Check the left carved stone pedestal.' },
    { id: 'chest-crystal', name: 'Sunken Treasure Shards', tell: 'counterfeitHue', x: 486, y: 422, r: 32, caption: 'Amethyst treasure shards shifted to glowing amber gold', hint: 'Inspect the open treasure coffer on the right.' },
    { id: 'floor-compass', name: 'Sunken Mosaic Compass', tell: 'timepieceSlip', x: 300, y: 478, r: 34, caption: 'Floor mariner compass rose turned gold with rotated points', hint: 'Look at the inlaid compass on the library floor.' },
    { id: 'bottom-fish', name: 'Bottom Reef Swimmer', tell: 'shiftedConstellation', x: 122, y: 486, r: 32, caption: 'A crimson reef fish darted upward past the sea fern', hint: 'Check the lower-left sandy seafloor.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Abyssal Teal Underwater Sunshafts
    vGrad(ctx, 0, 0, PLATE_W, PLATE_H, [[0, '#13576b'], [0.42, '#0d3f54'], [0.78, '#092c3d'], [1, '#061d2b']]);
    drawLightShaft(ctx, 260, 0, 210, 490, 68, 175, 'rgba(130,245,255,0.16)');
    drawLightShaft(ctx, 350, 0, 400, 490, 64, 165, 'rgba(130,245,255,0.14)');

    // 2. Sunken Marble Columns & Coral Archway
    drawStoneWall(ctx, 22, 92, 148, 344, ['#2a5d6e', '#234e5e', '#336b7d'], '#12313d', 1001, 9, 4);
    drawStoneWall(ctx, 430, 92, 148, 344, ['#2a5d6e', '#234e5e', '#336b7d'], '#12313d', 1002, 9, 4);
    ctx.beginPath();
    ctx.arc(300, 190, 128, Math.PI, 0, false);
    ctx.strokeStyle = '#4e8f9e';
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // DIFF #1: Keystone Pearl Orb at (300, 74)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 74, 29, 0, Math.PI * 2);
    ctx.clip();
    if (!isVariant) drawWarmGlow(ctx, 300, 74, 27, 'rgba(155,255,248,0.72)', 'rgba(72,210,220,0.18)');
    inkCircle(ctx, 300, 74, 17, isVariant ? '#233659' : '#c4fff9', '#e5be66', 2);
    inkCircle(ctx, 295, 69, 4.5, isVariant ? '#4b6594' : '#ffffff', null, 0);
    ctx.restore();

    // DIFF #2: Upper Swimming Fish at (162, 122)
    drawKoiFish(ctx, 162, 122, isVariant ? '#38d9f0' : '#ff9f43', '#ffffff', '#1b3659', isVariant ? -1 : 1, ink);

    // DIFF #3: Upper Right Coral Cluster at (454, 126)
    drawCrystalCluster(ctx, 454, 134, isVariant ? '#4cf2c8' : '#f25c6e', isVariant ? '#d1fff4' : '#ffb8c2', 3, ink);

    // DIFF #4 & #5: Stone Tablet & Column Guild Seal at (94, 178) & (506, 178)
    drawChalkPlaque(ctx, 94, 178, isVariant ? 'cup' : 'sun', isVariant ? '#8cf5e8' : '#ffd85e', ink);
    drawWaxSealPlaque(ctx, 506, 178, isVariant ? '#2b8f9c' : '#c93c4a', '#ffe17a', isVariant, ink);

    // 3. Recessed Stone Book Alcoves
    inkRect(ctx, 36, 212, 120, 92, '#102c38', '#5fa4b3', 1.6, 4);
    drawWoodPlank(ctx, 32, 296, 128, 10, '#4a7a85', '#2a4d57', 1005, ink);
    // DIFF #4: Sea Folio Spine at (94, 264)
    drawBookRow(ctx, 44, 232, 64, [
      { w: 16, h: 52, color: '#2b5978', highlight: '#437da3', shade: '#173447' },
      { w: 16, h: 56, color: '#784266', highlight: '#9c5b86', shade: '#4d2640' },
      isVariant
        ? { w: 26, h: 58, color: '#d43b4e', highlight: '#f26374', shade: '#8a1e2c', band: '#ffe17a' }
        : { w: 26, h: 58, color: '#249976', highlight: '#45c79f', shade: '#135c46', band: '#f5d273', ribbon: '#ffd45e' },
      { w: 16, h: 50, color: '#3b6b8c', highlight: '#598fb5', shade: '#224259' },
    ], ink);

    // Right Alchemy Alcove & DIFF #5: Bioluminescent Phial at (506, 266)
    inkRect(ctx, 444, 212, 120, 92, '#102c38', '#5fa4b3', 1.6, 4);
    drawWoodPlank(ctx, 440, 296, 128, 10, '#4a7a85', '#2a4d57', 1006, ink);
    ctx.save();
    ctx.beginPath();
    ctx.arc(506, 266, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 506, 268, isVariant ? '#384b5c' : '#4af7e8', !isVariant, 'diamond', ink);
    ctx.restore();

    // 4. Central Marble Plinth & DIFF #6: Sunken Sea Globe at (300, 288)
    inkRect(ctx, 268, 320, 64, 12, '#629ca8', ink, 1.4, 2);
    inkRect(ctx, 280, 332, 40, 82, '#477c8a', ink, 1.4, 2);
    drawGlobe(ctx, 300, 288, isVariant ? -0.4 : 0.4, !isVariant, ink);

    // DIFF #7: Column Sea Star at (186, 368)
    if (!isVariant) drawStar(ctx, 186, 368, 5, 17, 7, '#ff6e59', ink, 1.3);

    // 5. Sandy Seafloor & Mosaic Floor
    vGrad(ctx, 0, 412, PLATE_W, 166, [[0, '#2a5f6b'], [0.45, '#1d4652'], [1, '#122e38']]);

    // DIFF #8: Sunken Treasure Coffer at (486, 422)
    inkRect(ctx, 456, 424, 60, 26, '#6e4326', ink, 1.4, 3);
    drawCrystalCluster(ctx, 486, 420, isVariant ? '#f5c23b' : '#b45ef2', isVariant ? '#fff2a6' : '#e8c4ff', 3, ink);

    // DIFF #9: Floor Mariner Compass Rose at (300, 478)
    ctx.save();
    ctx.translate(300, 478);
    ctx.scale(1, 0.72);
    drawCompassRose(ctx, 0, 0, 28, isVariant ? '#f2bd3b' : '#40d9c8', isVariant ? '#fff2b3' : '#245d8f', isVariant ? 0.45 : 0, ink);
    ctx.restore();

    // DIFF #10: Bottom Reef Swimmer shifted at (122, 486)
    drawKoiFish(ctx, 122, isVariant ? 470 : 500, '#f25749', '#ffe17a', '#261e1a', 1, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
