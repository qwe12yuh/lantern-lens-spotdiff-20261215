// Chapter XI: Autumn Tea Pavilion — Maple Scarlet & Hinoki Cedar (10 handcrafted differences).

import { drawPagodaEave, drawWaterSurface, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawFoliageCluster, drawKoiFish, drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawPaperLantern, drawTeapot } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.teaPavilion;

export const CH11_AUTUMN_TEA_PAVILION = {
  id: 'teaPavilion',
  roman: 'XI',
  title: 'Autumn Tea Pavilion',
  subtitle: 'Scarlet maple canopies, warm hinoki timber, arched garden bridge, and steaming tea.',
  culpritId: 'smuggler',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 130,
  diffs: [
    { id: 'autumn-sun', name: 'Golden Autumn Sun', tell: 'counterfeitHue', x: 472, y: 76, r: 30, caption: 'Warm amber afternoon sun shifted to pale ivory moon', hint: 'Check the upper-right autumn sky.' },
    { id: 'maple-bird', name: 'Maple Branch Robin', tell: 'missingRelic', x: 112, y: 126, r: 30, caption: 'A songbird took wing from the crimson maple canopy', hint: 'Look inside the left scarlet maple tree.' },
    { id: 'pavilion-crest', name: 'Pagoda Ridge Crest', tell: 'invertedEmblem', x: 300, y: 128, r: 26, caption: 'Gilded pavilion roof seal inverted into deep turquoise', hint: 'Examine the crest centered on the pavilion roof.' },
    { id: 'eave-lantern', name: 'Pavilion Paper Lantern', tell: 'swappedCrest', x: 222, y: 184, r: 30, caption: 'Vermilion pavilion lantern changed to an emerald star', hint: 'Inspect the lantern hanging under the left eave.' },
    { id: 'hanging-scroll', name: 'Tea Room Wall Scroll', tell: 'alteredInscription', x: 300, y: 242, r: 30, caption: 'Painted mountain scroll swapped to a crimson sun emblem', hint: 'Check the hanging scroll inside the open tea room.' },
    { id: 'right-lantern', name: 'Right Eave Lantern', tell: 'snuffedFlame', x: 382, y: 184, r: 28, caption: 'The right pavilion lantern went dim behind pale glass', hint: 'Compare the lantern hanging under the right eave.' },
    { id: 'tea-pot', name: 'Low Table Teapot', tell: 'mirroredSilhouette', x: 300, y: 332, r: 32, caption: 'Porcelain tea service pot reversed with terracotta stripes', hint: 'Examine the teapot on the low cedar tea table.' },
    { id: 'veranda-cups', name: 'Veranda Tea Cups', tell: 'countForgery', x: 382, y: 344, r: 28, caption: 'Two stoneware tea cups multiplied into three jade bowls', hint: 'Count the ceramic cups on the right veranda ledge.' },
    { id: 'bonsai-pot', name: 'Veranda Bonsai Tree', tell: 'counterfeitHue', x: 124, y: 344, r: 32, caption: 'Scarlet veranda maple bonsai shifted to golden ginkgo', hint: 'Check the potted tree on the left veranda.' },
    { id: 'bridge-post', name: 'Bridge Finial Cap', tell: 'counterfeitHue', x: 492, y: 364, r: 30, caption: 'Gilded crimson bridge finial turned jade turquoise', hint: 'Look at the carved post on the right garden bridge.' },
    { id: 'garden-koi', name: 'Garden Pond Koi', tell: 'mirroredSilhouette', x: 204, y: 492, r: 34, caption: 'Orange koi turned pale gold swimming the opposite way', hint: 'Inspect the koi fish swimming in the foreground pond.' },
    { id: 'stepping-stone', name: 'Floating Maple Leaf', tell: 'shiftedConstellation', x: 416, y: 494, r: 32, caption: 'A bright crimson maple leaf drifted onto the lotus pad', hint: 'Look near the right pond stepping stones.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Warm Golden-Apricot Autumn Sky
    vGrad(ctx, 0, 0, PLATE_W, 350, [[0, '#d98a5b'], [0.42, '#f0ba7d'], [0.85, '#fae0ad'], [1, '#f2cc8d']]);
    drawLightShaft(ctx, 440, 76, 260, 440, 68, 175, 'rgba(255,244,196,0.18)');

    // DIFF #1: Autumn Sun at (472, 76)
    ctx.save();
    ctx.beginPath();
    ctx.arc(472, 76, 29, 0, Math.PI * 2);
    ctx.clip();
    drawWarmGlow(ctx, 472, 76, 28, isVariant ? 'rgba(230,248,255,0.5)' : 'rgba(255,212,110,0.55)', 'rgba(255,180,85,0.12)');
    inkCircle(ctx, 472, 76, 18, isVariant ? '#eef7ff' : '#ffd257', ink, 1.2);
    ctx.restore();

    // 2. Crimson & Gold Autumn Maple Canopies
    drawFoliageCluster(ctx, 82, 134, 78, 64, ['#8c2020', '#c93c2b', '#f27c38'], 1101, ink);
    drawFoliageCluster(ctx, 526, 178, 72, 62, ['#8c2a1b', '#d95b2b', '#f7a440'], 1102, ink);

    // DIFF #2: Perched Songbird on left maple at (112, 126)
    if (!isVariant) drawSongbird(ctx, 112, 126, '#386f8c', '#ffe17a', 1, ink);

    // 3. Hinoki Cedar Tea Pavilion
    inkRect(ctx, 174, 166, 252, 206, '#f5e8cc', ink, 1.6);
    drawWoodPlank(ctx, 170, 166, 14, 206, '#8c5330', '#5c341b', 1105, ink);
    drawWoodPlank(ctx, 416, 166, 14, 206, '#8c5330', '#5c341b', 1106, ink);
    drawWoodPlank(ctx, 112, 366, 376, 18, '#965c36', '#633a1f', 1107, ink);
    drawPagodaEave(ctx, 142, 108, 316, 62, '#3a424d', '#e5be66', ink);
    // DIFF #3: Pavilion Ridge Seal at (300, 128)
    drawWaxSealPlaque(ctx, 300, 128, isVariant ? '#238c84' : '#c4343c', '#ffe17a', isVariant, ink);

    // DIFF #3: Left Pavilion Lantern at (222, 184)
    ctx.save();
    ctx.beginPath();
    ctx.arc(222, 184, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 222, 186, isVariant ? '#4cf0c8' : '#e83c42', isVariant ? 'star' : 'round', true, ink);
    ctx.restore();

    // DIFF #5: Right Pavilion Lantern at (382, 184)
    ctx.save();
    ctx.beginPath();
    ctx.arc(382, 184, 27, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 382, 186, isVariant ? '#738594' : '#f29f38', 'round', !isVariant, ink);
    ctx.restore();

    // DIFF #4: Hanging Ink Scroll inside tea room at (300, 242)
    inkRect(ctx, 278, 214, 44, 58, '#e8d7b5', ink, 1.4, 2);
    inkRect(ctx, 274, 212, 52, 5, '#5c351d', ink, 1.1, 1);
    inkRect(ctx, 274, 270, 52, 5, '#5c351d', ink, 1.1, 1);
    if (isVariant) {
      inkCircle(ctx, 300, 242, 13, '#d6333d', ink, 1.2);
      drawStar(ctx, 300, 242, 6, 7, 3, '#ffe17a', ink, 0.9);
    } else {
      inkPoly(ctx, [[282, 264], [296, 232], [312, 264]], '#3d586e', ink, 1.1);
      inkPoly(ctx, [[296, 264], [309, 240], [320, 264]], '#58788f', ink, 1);
    }

    // Low Cedar Tea Table & DIFF #6: Porcelain Teapot at (300, 332)
    drawWoodPlank(ctx, 238, 344, 124, 12, '#7d4928', '#522e17', 1110, ink);
    drawTeapot(ctx, 300, 332, isVariant, ink);
    // DIFF #8: Veranda Tea Cups Count at (382, 344)
    drawCountedMugs(ctx, 382, 352, isVariant ? 3 : 2, isVariant ? '#38b89a' : '#c95c3c', '#f5d273', ink);

    // DIFF #7: Veranda Bonsai Tree at (124, 344)
    inkRect(ctx, 106, 354, 36, 13, '#3b5873', ink, 1.3, 2);
    inkRect(ctx, 121, 340, 6, 15, '#5c3720', ink, 1.1);
    drawFoliageCluster(ctx, 124, 332, 22, 14, isVariant ? ['#a87d22', '#e8b638', '#ffe375'] : ['#8c1f24', '#cf3832', '#f77859'], 1112, ink);

    // 4. Shimmering Autumn Koi Pond & Arched Red Garden Bridge
    drawWaterSurface(ctx, 0, 384, PLATE_W, 194, '#246b78', '#144452', 'rgba(255,222,168,0.34)', 1115);
    // Arched scarlet bridge on right
    ctx.beginPath();
    ctx.moveTo(416, 424);
    ctx.quadraticCurveTo(506, 354, 600, 424);
    ctx.lineTo(600, 444);
    ctx.quadraticCurveTo(506, 382, 416, 444);
    ctx.closePath();
    ctx.fillStyle = '#b83232';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // DIFF #8: Bridge Post Finial at (492, 364)
    inkRect(ctx, 486, 368, 12, 26, '#b83232', ink, 1.3, 1);
    inkCircle(ctx, 492, 360, 10, isVariant ? '#38c7a3' : '#f2c85b', ink, 1.4);
    inkCircle(ctx, 492, 350, 4.5, isVariant ? '#9efce8' : '#ffe894', ink, 1);

    // DIFF #9: Pond Koi Fish at (204, 492)
    drawKoiFish(ctx, 204, 492, isVariant ? '#fff5d4' : '#f25729', isVariant ? '#f2b830' : '#fff6e8', isVariant ? '#2b5ea8' : '#261e1a', isVariant ? -1 : 1, ink);

    // DIFF #10: Stepping Stone & Drifting Maple Leaf at (416, 494)
    ctx.beginPath();
    ctx.ellipse(416, 502, 26, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7c828f';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.stroke();
    drawStar(ctx, isVariant ? 428 : 402, 496, 5, 11, 4.5, isVariant ? '#ffd447' : '#e0363e', ink, 1.1);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
