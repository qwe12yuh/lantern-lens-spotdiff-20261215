// Chapter VII: Violet Alchemist's Vault — Amethyst Candlelight & Crystal Alembics (10 handcrafted differences).

import { drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawBarnOwl } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawCountedCandles } from '../art/forensicDetailsKit.js';
import { drawBookRow, drawCrystalCluster, drawHourglass, drawPotionBottle, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.alchemist;

export const CH07_ALCHEMIST_VAULT = {
  id: 'alchemist',
  roman: 'VII',
  title: "Violet Alchemist's Vault",
  subtitle: 'Amethyst stone arches, crystal alembics, glowing elixirs, and arcane grimoires.',
  culpritId: 'alchemist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 125,
  diffs: [
    { id: 'vault-sigil', name: 'Archway Moon Sigil', tell: 'invertedEmblem', x: 300, y: 76, r: 30, caption: 'Gilded sun sigil above the vault swapped to an amethyst crescent', hint: 'Check the carved emblem at the top of the stone arch.' },
    { id: 'upper-crystal', name: 'Amethyst Crystal Cluster', tell: 'counterfeitHue', x: 112, y: 136, r: 32, caption: 'Violet crystal shards turned luminous emerald on the rack', hint: 'Inspect the upper-left apothecary shelf.' },
    { id: 'vault-owl', name: 'Alchemist Familiar Owl', tell: 'displacedShadow', x: 488, y: 138, r: 32, caption: 'The vault owl tucked its eyes shut with a crimson ribbon', hint: 'Look at the owl perched on the upper-right shelf.' },
    { id: 'key-ring', name: 'Iron Vault Key', tell: 'missingRelic', x: 204, y: 214, r: 28, caption: 'A gilded skeleton key vanished from the stone pillar hook', hint: 'Check the left stone archway column.' },
    { id: 'mid-vial', name: 'Shaded Cobalt Vial', tell: 'counterfeitHue', x: 56, y: 236, r: 26, caption: 'Mid-shelf cerulean flask turned glowing crimson diamond', hint: 'Compare the leftmost bottle on the middle rack.' },
    { id: 'elixir-rack', name: 'Emerald Elixir Flask', tell: 'snuffedFlame', x: 400, y: 236, r: 30, caption: 'The bright emerald flask dimmed beside the alembic', hint: 'Examine the right alcove potion rack.' },
    { id: 'alembic-coil', name: 'Center Alembic Flask', tell: 'counterfeitHue', x: 300, y: 312, r: 34, caption: 'Bubbling amethyst alembic brewed into liquid gold', hint: 'Look at the centerpiece glass retort flask.' },
    { id: 'grimoire-row', name: 'Spell Grimoire Spine', tell: 'counterfeitHue', x: 108, y: 326, r: 38, caption: 'A cobalt grimoire spine shifted crimson with brass bands', hint: 'Check the mid-left oak bookcase.' },
    { id: 'sand-timer', name: 'Bench Brass Hourglass', tell: 'shiftedConstellation', x: 492, y: 356, r: 30, caption: 'The alchemist hourglass slid leftward across the bench', hint: 'Inspect the right side of the worktable.' },
    { id: 'cauldron-steam', name: 'Glowing Mortar Bowl', tell: 'swappedCrest', x: 184, y: 468, r: 34, caption: 'Violet herbal mortar shifted into bright cyan crystals', hint: 'Look on the left front corner of the stone workbench.' },
    { id: 'bench-tapers', name: 'Alchemist Taper Candles', tell: 'countForgery', x: 300, y: 472, r: 28, caption: 'Triple wax tapers became a pair of brass bench candles', hint: 'Count the candles centered on the stone workbench.' },
    { id: 'scroll-seal', name: 'Wax-Sealed Formula', tell: 'mirroredSilhouette', x: 422, y: 472, r: 34, caption: 'Sealed formula scroll reversed with an emerald ribbon', hint: 'Check the rolled formula scroll on the right workbench.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Vaulted Amethyst Stone Chamber
    drawStoneWall(ctx, 0, 0, PLATE_W, 420, ['#342847', '#2b213d', '#3e3054'], '#1b1429', 701, 10, 8);
    // Central recessed stone arch alcove
    ctx.beginPath();
    ctx.arc(300, 194, 118, Math.PI, 0, false);
    ctx.lineTo(418, 404);
    ctx.lineTo(182, 404);
    ctx.closePath();
    vGrad(ctx, 182, 76, 236, 328, [[0, '#221836'], [0.6, '#2d2045'], [1, '#1c142e']]);
    ctx.fill();
    ctx.strokeStyle = '#6c588c';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    drawLightShaft(ctx, 300, 96, 300, 412, 54, 184, 'rgba(196,150,255,0.12)');

    // DIFF #1: Archway Keystone Sigil at (300, 76)
    inkCircle(ctx, 300, 76, 22, '#3d2c59', '#d9ae54', 2);
    if (isVariant) {
      inkCircle(ctx, 298, 76, 13, '#d6a4ff', null, 0);
      inkCircle(ctx, 304, 74, 11, '#3d2c59', null, 0);
      drawStar(ctx, 310, 70, 4, 6, 2.2, '#ffe37a', ink, 0.8);
    } else {
      drawStar(ctx, 300, 76, 8, 16, 7.5, '#ffd45e', ink, 1.2);
      inkCircle(ctx, 300, 76, 5.5, '#b83d7a', ink, 1);
    }

    // 2. Flanking Oak Apothecary Shelving Units
    for (const bx of [22, 434]) {
      inkRect(ctx, bx, 102, 144, 276, '#2b1b29', ink, 1.8, 3);
      for (const sy of [166, 258, 350]) drawWoodPlank(ctx, bx - 4, sy, 152, 10, '#6e4532', '#472a1d', 710 + sy, ink);
    }

    // DIFF #2: Crystal Cluster on upper-left rack at (112, 128)
    drawCrystalCluster(ctx, 112, 148, isVariant ? '#2ec995' : '#9c52e0', isVariant ? '#9efce0' : '#dfb5ff', 3, ink);
    drawPotionBottle(ctx, 56, 146, '#e86843', false, 'round', ink);

    // DIFF #3: Perched Owl on upper-right rack at (488, 138)
    drawBarnOwl(ctx, 488, 138, isVariant, ink);

    // Left Mid Shelf — DIFF #5: Shaded Cobalt Vial at (56, 236)
    drawPotionBottle(ctx, 56, 238, isVariant ? '#e83c5c' : '#54b8e8', false, isVariant ? 'diamond' : 'round', ink);
    drawPotionBottle(ctx, 96, 238, '#e8b643', false, 'diamond', ink);
    drawPotionBottle(ctx, 136, 238, '#d9577e', false, 'round', ink);

    // DIFF #7: Spell Grimoire Spine on lower-left shelf at (108, 318)
    drawBookRow(ctx, 34, 286, 64, [
      { w: 16, h: 52, color: '#5c366b', highlight: '#7d4d91', shade: '#391f42' },
      { w: 16, h: 56, color: '#2b5954', highlight: '#428079', shade: '#183633' },
    ], ink);
    drawBookRow(ctx, 94, 286, 64, [
      isVariant
        ? { w: 28, h: 58, color: '#b8283c', highlight: '#e0485e', shade: '#731422', band: '#ffd966' }
        : { w: 28, h: 58, color: '#26599e', highlight: '#4580cf', shade: '#163663', band: '#a8e2ff', ribbon: '#f2c95e' },
    ], ink);
    drawBookRow(ctx, 130, 286, 64, [{ w: 18, h: 50, color: '#8f6234', highlight: '#b07e4a', shade: '#5e3e1e' }], ink);

    // DIFF #4: Hanging Iron Key on left arch column at (204, 214)
    if (!isVariant) drawSkeletonKey(ctx, 204, 214, '#f2cc66', ink);

    // DIFF #5: Glowing Elixir on right alcove bracket at (400, 236)
    drawWoodPlank(ctx, 376, 254, 48, 8, '#6e4532', '#472a1d', 722, ink);
    ctx.save();
    ctx.beginPath();
    ctx.arc(400, 236, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPotionBottle(ctx, 400, 236, isVariant ? '#4b556b' : '#3bf2a6', !isVariant, 'round', ink);
    ctx.restore();

    // Right lower shelves
    drawBookRow(ctx, 446, 194, 64, [
      { w: 16, h: 52, color: '#7a2d40', highlight: '#a14058', shade: '#4d1926' },
      { w: 18, h: 58, color: '#395575', highlight: '#52749c', shade: '#23364d' },
      { w: 15, h: 48, color: '#a87d32', highlight: '#cc9f4d', shade: '#6e4f1b' },
      { w: 17, h: 54, color: '#476b4c', highlight: '#638f69', shade: '#2d4730' },
    ], ink);

    // DIFF #8: Bench Hourglass shifted on right shelf at (492, 356)
    drawHourglass(ctx, isVariant ? 478 : 506, 356, isVariant ? '#7df2df' : '#f2c95e', ink);

    // 3. Center Copper Alembic Stand & DIFF #6: Alembic Retort Flask at (300, 312)
    inkRect(ctx, 266, 352, 68, 12, '#a87138', ink, 1.4, 2);
    inkRect(ctx, 276, 364, 10, 32, '#7a4f25', ink, 1.2);
    inkRect(ctx, 314, 364, 10, 32, '#7a4f25', ink, 1.2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 312, 33, 0, Math.PI * 2);
    ctx.clip();
    drawWarmGlow(ctx, 300, 318, 30, isVariant ? 'rgba(255,216,96,0.55)' : 'rgba(186,104,255,0.55)', 'rgba(140,80,220,0.12)');
    inkCircle(ctx, 300, 320, 21, isVariant ? '#f5c23b' : '#9c4ce0', ink, 1.6);
    inkRect(ctx, 293, 286, 14, 16, '#d9eef5', ink, 1.3, 2);
    inkCircle(ctx, 294, 316, 4.5, '#fff8de', null, 0);
    inkCircle(ctx, 306, 324, 3.2, '#fff8de', null, 0);
    ctx.restore();

    // 4. Heavy Carved Stone Alchemist Workbench (y = 398..578)
    drawWoodPlank(ctx, 0, 398, PLATE_W, 20, '#694435', '#422820', 730, ink);
    vGrad(ctx, 0, 418, PLATE_W, 160, [[0, '#4a323c'], [0.5, '#38252e'], [1, '#261820']]);

    // DIFF #9: Glowing Herbal Mortar Bowl at (184, 468)
    ctx.beginPath();
    ctx.arc(184, 474, 24, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#7c768a';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    inkRect(ctx, 166, 496, 36, 7, '#605b6e', ink, 1.3, 2);
    if (isVariant) {
      drawCrystalCluster(ctx, 184, 468, '#4be8e0', '#c4fffc', 3, ink);
    } else {
      drawCrystalCluster(ctx, 184, 468, '#d452c7', '#ffb5f5', 2, ink);
      inkRect(ctx, 190, 444, 7, 28, '#c99342', ink, 1.2, 2);
    }

    // DIFF #11: Bench Taper Candles Count at (300, 472)
    drawCountedCandles(ctx, 300, 472, isVariant ? 2 : 3, true, ink);

    // DIFF #12: Wax-Sealed Formula Scroll at (422, 472)
    ctx.save();
    ctx.translate(422, 472);
    if (isVariant) ctx.scale(-1, 1);
    inkRect(ctx, -26, -12, 52, 24, '#f5e4bc', ink, 1.4, 5);
    inkRect(ctx, -28, -14, 10, 28, '#e3cb98', ink, 1.3, 4);
    inkRect(ctx, 18, -14, 10, 28, '#e3cb98', ink, 1.3, 4);
    inkRect(ctx, -4, -13, 8, 26, isVariant ? '#23946c' : '#c42e3b', ink, 1.1);
    inkCircle(ctx, 8, 6, 8, isVariant ? '#38c796' : '#d63342', ink, 1.2);
    ctx.restore();

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
