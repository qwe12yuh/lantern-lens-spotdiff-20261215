// Chapter V: Crimson Lantern Night Market — Vermilion & Indigo Dusk (10 handcrafted differences).

import { drawFabricAwning, drawPagodaEave, drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawFoliageCluster, drawKoiFish, drawTabbyCat } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawStarfield, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawChalkPlaque, drawCountedMugs } from '../art/forensicDetailsKit.js';
import { drawPaperLantern, drawTeapot } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.nightMarket;

export const CH05_LANTERN_NIGHT_MARKET = {
  id: 'nightMarket',
  roman: 'V',
  title: 'Crimson Lantern Night Market',
  subtitle: 'Glowing vermilion lanterns strung between gilded pagoda eaves and tea stalls.',
  culpritId: 'smuggler',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 120,
  diffs: [
    { id: 'harvest-moon', name: 'Harvest Lantern Moon', tell: 'counterfeitHue', x: 112, y: 74, r: 30, caption: 'The harvest moon shifted from amber gold to pale rose', hint: 'Check the evening moon above the left pagoda.' },
    { id: 'pagoda-finial', name: 'Pagoda Roof Spire', tell: 'swappedCrest', x: 300, y: 70, r: 28, caption: 'Gilded pagoda spire swapped to a jade lotus orb', hint: 'Inspect the highest pagoda roof peak.' },
    { id: 'upper-lantern', name: 'String Star Lantern', tell: 'invertedEmblem', x: 472, y: 124, r: 30, caption: 'A crimson round lantern morphed into a mint star lantern', hint: 'Check the hanging lantern on the right wire.' },
    { id: 'shoji-window', name: 'Glowing Shoji Screen', tell: 'snuffedFlame', x: 146, y: 204, r: 30, caption: 'Warm shoji lantern light dimmed behind the lattice', hint: 'Compare the left upper pagoda window.' },
    { id: 'banner-scroll', name: 'Calligraphy Banner', tell: 'alteredInscription', x: 300, y: 214, r: 30, caption: 'The crimson shop banner turned indigo with gold seals', hint: 'Look at the vertical banner beneath the center eaves.' },
    { id: 'koi-windsock', name: 'Koi Paper Windsock', tell: 'mirroredSilhouette', x: 472, y: 248, r: 32, caption: 'The painted koi windsock flipped direction in the breeze', hint: 'Check the koi streamer hanging on the right.' },
    { id: 'noodle-awning', name: 'Market Stall Canopy', tell: 'counterfeitHue', x: 142, y: 342, r: 34, caption: 'Scarlet noodle stall canopy shifted to saffron and teal', hint: 'Inspect the striped awning of the left food stall.' },
    { id: 'tea-kettle', name: 'Counter Tea Kettle', tell: 'mirroredSilhouette', x: 454, y: 392, r: 32, caption: 'Porcelain counter teapot spun around with red stripes', hint: 'Check the teapot on the right tea counter.' },
    { id: 'noodle-cups', name: 'Stall Ceramic Cups', tell: 'countForgery', x: 192, y: 416, r: 28, caption: 'Two scarlet stall cups multiplied into three turquoise mugs', hint: 'Count the ceramic cups on the left noodle counter.' },
    { id: 'stone-lantern', name: 'Courtyard Stone Lamp', tell: 'snuffedFlame', x: 298, y: 456, r: 30, caption: 'The courtyard stone lantern flame went out', hint: 'Examine the carved stone pedestal lamp in the center.' },
    { id: 'market-cat', name: 'Lucky Market Cat', tell: 'missingRelic', x: 136, y: 498, r: 36, caption: 'The market tabby slipped away leaving a ball of yarn', hint: 'Check the velvet mat in front of the left stall.' },
    { id: 'stall-plaque', name: 'Night Tea Plaque', tell: 'alteredInscription', x: 454, y: 496, r: 28, caption: 'Chalkboard tea sign swapped its golden sun for a steaming cup', hint: 'Check the signboard standing before the right tea stall.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Deep Crimson-Indigo Evening Sky
    vGrad(ctx, 0, 0, PLATE_W, 340, [[0, '#18142b'], [0.45, '#301d3b'], [0.8, '#6e2c3e'], [1, '#b8534a']]);
    drawStarfield(ctx, 0, 0, PLATE_W, 180, 42, 505, [{ x: 112, y: 74, r: 32 }, { x: 300, y: 70, r: 30 }]);

    // DIFF #1: Harvest Moon at (112, 74)
    ctx.save();
    ctx.beginPath();
    ctx.arc(112, 74, 29, 0, Math.PI * 2);
    ctx.clip();
    drawWarmGlow(ctx, 112, 74, 28, isVariant ? 'rgba(255,155,195,0.45)' : 'rgba(255,220,120,0.45)', 'rgba(255,160,100,0.1)');
    inkCircle(ctx, 112, 74, 18, isVariant ? '#ff9cc4' : '#ffe182', ink, 1.3);
    inkCircle(ctx, 106, 70, 4.5, isVariant ? '#e878a8' : '#f2c152', null, 0);
    ctx.restore();

    // 2. Central Two-Tier Pagoda Pavilion
    inkRect(ctx, 210, 166, 180, 224, '#472226', ink, 1.6);
    inkRect(ctx, 76, 174, 134, 216, '#3a1d24', ink, 1.5);
    inkRect(ctx, 390, 174, 134, 216, '#3a1d24', ink, 1.5);
    drawPagodaEave(ctx, 198, 92, 204, 44, '#24314a', '#e8be66', ink);
    drawPagodaEave(ctx, 64, 146, 148, 34, '#2d3b57', '#d9a852', ink);
    drawPagodaEave(ctx, 388, 146, 148, 34, '#2d3b57', '#d9a852', ink);
    drawPagodaEave(ctx, 184, 250, 232, 34, '#24314a', '#e8be66', ink);

    // DIFF #2: Pagoda Roof Finial at (300, 70)
    if (isVariant) {
      inkRect(ctx, 296, 78, 8, 15, '#d9ab4c', ink, 1.1);
      inkCircle(ctx, 300, 66, 13, '#38c7a3', ink, 1.4);
      drawStar(ctx, 300, 66, 6, 8, 3.5, '#fff5cc', ink, 0.9);
    } else {
      inkPoly(ctx, [[300, 48], [308, 82], [292, 82]], '#f2c85b', ink, 1.3);
      inkRect(ctx, 286, 82, 28, 8, '#c9933b', ink, 1.2, 2);
      inkCircle(ctx, 300, 62, 5.5, '#e8433e', ink, 1.1);
    }

    // Overhead Lantern Wires & Lanterns
    ctx.strokeStyle = '#181018';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(28, 118);
    ctx.quadraticCurveTo(116, 154, 202, 120);
    ctx.moveTo(398, 120);
    ctx.quadraticCurveTo(476, 154, 574, 118);
    ctx.stroke();
    drawPaperLantern(ctx, 64, 136, '#e83c42', 'round', true, ink);
    drawPaperLantern(ctx, 540, 136, '#f29f38', 'round', true, ink);

    // DIFF #3: Hanging String Lantern at (472, 124)
    ctx.save();
    ctx.beginPath();
    ctx.arc(472, 124, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 472, 126, isVariant ? '#4cf0c8' : '#e83c42', isVariant ? 'star' : 'round', true, ink);
    ctx.restore();

    // DIFF #4: Glowing Shoji Screen Window at (146, 204)
    inkRect(ctx, 122, 184, 48, 42, isVariant ? '#38465e' : '#ffe38c', ink, 1.5, 2);
    ctx.strokeStyle = '#47281a';
    ctx.lineWidth = 1.8;
    for (const lx of [138, 154]) {
      ctx.beginPath();
      ctx.moveTo(lx, 184);
      ctx.lineTo(lx, 226);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(122, 205);
    ctx.lineTo(170, 205);
    ctx.stroke();

    // DIFF #5: Center Vertical Calligraphy Banner at (300, 214)
    inkRect(ctx, 282, 188, 36, 52, isVariant ? '#274d8f' : '#c93038', '#f2cc66', 1.6, 2);
    for (const [by, r] of [[202, 6], [216, 5], [229, 6]]) {
      inkCircle(ctx, 300, by, r, isVariant ? '#7ce6ff' : '#ffe17a', ink, 1);
    }

    // DIFF #6: Koi Paper Windsock at (472, 248)
    drawKoiFish(ctx, 472, 248, isVariant ? '#35b8a8' : '#f25735', '#fff4d4', '#ffd159', isVariant ? -1 : 1, ink);

    // 3. Cobblestone Night Plaza & Market Stalls
    drawStoneWall(ctx, 0, 386, PLATE_W, 192, ['#4a4154', '#3f3747', '#564c61'], '#241e2b', 515, 7, 11);

    // Left Noodle Stall & DIFF #7: Awning at (142, 342)
    drawWoodPlank(ctx, 64, 344, 10, 126, '#7a4526', '#4a2614', 520, ink);
    drawWoodPlank(ctx, 212, 344, 10, 126, '#7a4526', '#4a2614', 521, ink);
    drawWoodPlank(ctx, 56, 408, 174, 62, '#8c4f2b', '#592e17', 522, ink);
    // DIFF #9: Stall Ceramic Cups Count at (192, 416)
    drawCountedMugs(ctx, 192, 414, isVariant ? 3 : 2, isVariant ? '#35b8a8' : '#d63e45', '#ffd45e', ink);
    ctx.save();
    ctx.beginPath();
    ctx.arc(142, 342, 33, 0, Math.PI * 2);
    ctx.clip();
    drawFabricAwning(ctx, 110, 318, 66, 44, 4, isVariant ? '#2b8f84' : '#c9343b', isVariant ? '#f7d86e' : '#faf0d7', ink, '#f2cc66');
    ctx.restore();
    // Side eaves outside diff #7 (identical)
    inkRect(ctx, 54, 318, 56, 24, '#9c2d35', ink, 1.3, 2);
    inkRect(ctx, 176, 318, 56, 24, '#9c2d35', ink, 1.3, 2);

    // Right Tea Stall & DIFF #8: Porcelain Counter Teapot at (454, 392)
    drawWoodPlank(ctx, 378, 344, 10, 126, '#7a4526', '#4a2614', 524, ink);
    drawWoodPlank(ctx, 526, 344, 10, 126, '#7a4526', '#4a2614', 525, ink);
    drawWoodPlank(ctx, 370, 408, 174, 62, '#8c4f2b', '#592e17', 526, ink);
    drawFabricAwning(ctx, 368, 316, 178, 32, 6, '#286b58', '#f7edd5', ink, '#ffd466');
    drawTeapot(ctx, 454, 392, isVariant, ink);

    // DIFF #9: Courtyard Stone Lantern at (298, 456)
    inkRect(ctx, 286, 474, 24, 34, '#8c8a99', ink, 1.4, 2);
    inkRect(ctx, 276, 504, 44, 10, '#757382', ink, 1.4, 2);
    ctx.save();
    ctx.beginPath();
    ctx.arc(298, 456, 29, 0, Math.PI * 2);
    ctx.clip();
    if (!isVariant) drawWarmGlow(ctx, 298, 458, 25, 'rgba(255,222,124,0.72)', 'rgba(255,160,54,0.18)');
    inkRect(ctx, 284, 446, 28, 26, isVariant ? '#363b4a' : '#ffe38a', ink, 1.4, 2);
    inkPoly(ctx, [[274, 448], [298, 430], [322, 448]], '#6e6d7d', ink, 1.4);
    ctx.restore();

    // DIFF #10: Lucky Market Cat on velvet mat at (136, 500)
    ctx.beginPath();
    ctx.ellipse(136, 514, 44, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#852432';
    ctx.fill();
    ctx.strokeStyle = '#e5be66';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawTabbyCat(ctx, 136, 498, isVariant ? 'vanished' : 'sleeping', ink);
    // DIFF #12: Night Tea Signboard Plaque at (454, 496)
    drawChalkPlaque(ctx, 454, 496, isVariant ? 'cup' : 'sun', isVariant ? '#73f0dc' : '#ffd85e', ink);

    drawFoliageCluster(ctx, 548, 524, 42, 30, ['#1a3d2b', '#2e6945', '#5aa168'], 540, ink);
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
