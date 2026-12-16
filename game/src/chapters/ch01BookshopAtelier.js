// Chapter I: Bookshop & Apothecary Atelier — Warm Amber Mahogany (12 handcrafted differences).

import { drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawCeramicPot, drawFoliageCluster, drawTabbyCat } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, sunDust, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, dropShadow, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import {
  drawBookRow,
  drawBrassLantern,
  drawClockDial,
  drawGlobe,
  drawHourglass,
  drawSkeletonKey,
  drawTeapot,
} from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.atelier;

export const CH01_BOOKSHOP_ATELIER = {
  id: 'atelier',
  roman: 'I',
  title: 'Bookshop & Apothecary Atelier',
  subtitle: 'Sunlit oak mezzanines, glowing elixirs, rare folios, and a sleepy guardian.',
  culpritId: 'archivist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 120,
  diffs: [
    { id: 'stained-sunburst', name: 'Stained-Glass Sunburst', tell: 'invertedEmblem', x: 300, y: 82, r: 32, caption: 'Stained-glass sunburst swapped to a sapphire star', hint: 'Inspect the arched stained-glass medallion.' },
    { id: 'brass-hourglass', name: 'Upper Brass Hourglass', tell: 'shiftedConstellation', x: 104, y: 86, r: 32, caption: 'Brass hourglass slid across the upper shelf', hint: 'Check the top shelf of the left bookcase.' },
    { id: 'balcony-berries', name: 'Balcony Ivy Blooms', tell: 'countForgery', x: 378, y: 126, r: 26, caption: 'Golden blossoms sprouted across the right balcony ivy', hint: 'Compare the potted ivy on the right mezzanine.' },
    { id: 'mantle-clock', name: 'Mantle Clock Hands', tell: 'timepieceSlip', x: 494, y: 154, r: 32, caption: 'Mantle clock hands spun backward to 8:10', hint: 'Compare the brass clock on the right shelf.' },
    { id: 'hanging-key', name: 'Mezzanine Skeleton Key', tell: 'missingRelic', x: 236, y: 184, r: 28, caption: 'A brass skeleton key vanished from the rail', hint: 'Scan along the left brass balcony balusters.' },
    { id: 'framed-moth', name: 'Herbarium Luna Moth', tell: 'alteredInscription', x: 300, y: 260, r: 30, caption: 'A golden luna moth emerged in the botanical frame', hint: 'Look inside the framed herbarium print.' },
    { id: 'emerald-tome', name: 'Leaning Leather Folio', tell: 'counterfeitHue', x: 112, y: 324, r: 38, caption: 'Emerald leather folio blushed crimson without its ribbon', hint: 'Check the middle-left oak bookshelf.' },
    { id: 'amber-potion', name: 'Apothecary Elixir Phial', tell: 'snuffedFlame', x: 494, y: 274, r: 30, caption: 'The glowing elixir phial dimmed on the rack', hint: 'Inspect the potion bottle on the right shelf.' },
    { id: 'porcelain-teapot', name: 'Porcelain Teapot', tell: 'mirroredSilhouette', x: 316, y: 416, r: 34, caption: 'Porcelain teapot spun around with terracotta stripes', hint: 'Compare the teapot on the reading table.' },
    { id: 'terrestrial-globe', name: 'Terrestrial Globe', tell: 'timepieceSlip', x: 490, y: 382, r: 34, caption: 'Terrestrial globe tilted opposite over jade seas', hint: 'Study the antique globe on the right pedestal.' },
    { id: 'tabby-cat', name: 'Sleeping Tabby Cat', tell: 'missingRelic', x: 156, y: 492, r: 36, caption: 'The ginger tabby cat slipped quietly off its cushion', hint: 'Look at the velvet cushion on the rug.' },
    { id: 'rug-medallion', name: 'Persian Rug Star', tell: 'swappedCrest', x: 300, y: 514, r: 30, caption: 'Woven crimson rug sunburst shifted to a sapphire diamond', hint: 'Examine the center medallion woven into the Persian rug.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Warm paneled mahogany walls & sunlit plaster alcove
    vGrad(ctx, 0, 0, PLATE_W, PLATE_H, [[0, '#4c3121'], [0.45, '#3b2518'], [0.76, '#2b1a11'], [1, '#21130c']]);
    vGrad(ctx, 184, 22, 232, 344, [[0, '#f3dca9'], [0.55, '#dfc08b'], [1, '#b8915c']]);
    ctx.strokeStyle = 'rgba(72,46,26,0.22)';
    ctx.lineWidth = 1.2;
    for (let x = 200; x <= 400; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 150);
      ctx.lineTo(x, 358);
      ctx.stroke();
    }

    wash(ctx, 300, 93, 162, 200, '#fff6baa8');
    // Warm damask and shaded seams recessed behind the balcony.
    for (let y = 220; y < 322; y += 24) {
      for (let x = 214; x < 410; x += 28) {
        drawStar(ctx, x, y, 4, 6, 2, '#74320a25', null);
      }
    }
    vGrad(ctx, 192, 204, 216, 58, [[0, '#431c0bc2'], [1, '#68280c00']]);

    // 2. Arched Stained-Glass Transom Window
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 132, 98, Math.PI, 0, false);
    ctx.lineTo(398, 152);
    ctx.lineTo(202, 152);
    ctx.closePath();
    const sg = ctx.createRadialGradient(300, 82, 12, 300, 122, 108);
    sg.addColorStop(0, '#fff4cb');
    sg.addColorStop(0.55, '#f2ca78');
    sg.addColorStop(1, '#79a8b8');
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.clip();
    const panes = ['#e8a64d', '#6ca49a', '#d77858', '#f0c869', '#5a8ea3', '#d77858', '#6ca49a', '#e8a64d'];
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(300, 132);
      ctx.arc(300, 132, 98, Math.PI + (i / 8) * Math.PI, Math.PI + ((i + 1) / 8) * Math.PI);
      ctx.closePath();
      ctx.fillStyle = panes[i];
      ctx.globalAlpha = 0.56;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#332218';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(300, 132, 89, Math.PI, 0, false);
    ctx.strokeStyle = '#683a23';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI + (i + .5) * Math.PI / 8;
      const x = 300 + Math.cos(a) * 77, y = 132 + Math.sin(a) * 77;
      inkCircle(ctx, x, y, 6.8, i % 2 ? '#cf664c' : '#217975', '#4b2b26', 1.5);
      inkCircle(ctx, x - 1, y - 2, 2.5, '#ffe9a2', null);
    }
    ctx.beginPath();
    ctx.arc(300, 132, 64, Math.PI, 0, false);
    ctx.strokeStyle = '#332218';
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(300, 132, 100, Math.PI, 0, false);
    ctx.lineTo(400, 152);
    ctx.lineTo(200, 152);
    ctx.closePath();
    ctx.strokeStyle = '#2d1c12';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = '#d1a14d';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    wash(ctx, 296, 127, 96, 89, '#fff19d97');

    // DIFF #1: Stained-glass medallion at (300, 82)
    inkCircle(ctx, 300, 82, 23, isVariant ? '#2b5ea8' : '#e69b2e', ink, 2.1);
    if (isVariant) {
      drawStar(ctx, 300, 82, 8, 19.5, 7.5, '#9be0ff', ink, 1.3);
      inkCircle(ctx, 300, 82, 5, '#fff5d6', ink, 1.1);
    } else {
      drawStar(ctx, 300, 82, 12, 19.5, 11.5, '#ffe17a', ink, 1.2);
      inkCircle(ctx, 300, 82, 8, '#d65c36', ink, 1.2);
    }

    // Volumetric afternoon sunbeams
    drawLightShaft(ctx, 274, 146, 224, 474, 72, 174, 'rgba(255,232,168,0.16)');
    drawLightShaft(ctx, 330, 146, 390, 474, 68, 162, 'rgba(255,224,152,0.14)');

    // 3. Mezzanine Balcony Rail & Corbels
    drawWoodPlank(ctx, 0, 152, PLATE_W, 13, '#885735', '#5a361f', 101, ink);
    drawWoodPlank(ctx, 0, 165, PLATE_W, 7, '#643d24', '#422615', 102, ink);
    for (let x = 206; x <= 394; x += 22) {
      inkRect(ctx, x - 2.5, 166, 5, 32, '#c89746', ink, 1.1, 1);
      inkCircle(ctx, x, 182, 4.4, '#e5bd6a', ink, 1);
    }
    drawWoodPlank(ctx, 194, 196, 212, 10, '#7c4e2f', '#52301b', 103, ink);

    // DIFF #4: Hanging Brass Skeleton Key on left balcony rail at (236, 184)
    if (!isVariant) {
      drawSkeletonKey(ctx, 236, 184, '#ffe17a', ink);
    }

    drawCeramicPot(ctx, 222, 152, 26, 20, '#c76843', '#df845c', ink);
    drawFoliageCluster(ctx, 222, 127, 20, 15, ['#1f4d31', '#387d4b', '#6cb269'], 104, ink);
    drawCeramicPot(ctx, 378, 152, 26, 20, '#4a7f7d', '#6ca49f', ink);
    drawFoliageCluster(ctx, 378, 127, 20, 15, ['#1f4d31', '#3d8651', '#78bc72'], 105, ink);
    // DIFF #3: Balcony Ivy Blooms at (378, 126)
    if (isVariant) {
      for (const [bx, by] of [[368, 122], [378, 117], [388, 124], [373, 132], [384, 131]]) {
        inkCircle(ctx, bx, by, 4.2, '#ffd447', ink, 1);
      }
    } else {
      inkCircle(ctx, 378, 126, 4.2, '#e83e54', ink, 1);
    }

    // 4. Floor-to-Ceiling Oak Bookcases
    const drawBookcase = (bx, side) => {
      inkRect(ctx, bx, 18, 180, 442, '#3b2416', ink, 2, 3);
      drawWoodPlank(ctx, bx, 14, 180, 14, '#905d38', '#5f3a21', 110 + side, ink);
      drawWoodPlank(ctx, bx, 28, 11, 432, '#794b2d', '#4f2f1a', 112 + side, ink);
      drawWoodPlank(ctx, bx + 169, 28, 11, 432, '#794b2d', '#4f2f1a', 114 + side, ink);
      for (const [i, sy] of [106, 188, 268, 348, 428].entries()) {
        vGrad(ctx, bx + 11, sy - 76, 158, 76,
          [[0, '#10091acc'], [.56, '#411e1a33'], [.94, '#d0792c30'], [1, '#32150b4f']]);
        for (const edge of [bx + 5, bx + 175]) {
          inkRect(ctx, edge - 5, sy - 6, 10, 17, '#b37237', ink, 1, 2);
          inkCircle(ctx, edge, sy + 2, 3.3, '#f5cb6b', '#49281a', 1);
        }
        drawWoodPlank(ctx, bx + 8, sy, 164, 11, '#8d5b37', '#5c381f', 120 + side * 10 + i, ink);
      }
    };
    drawBookcase(14, 0);
    drawBookcase(406, 1);

    // Left Shelf 1 (with DIFF #2: Brass Hourglass shifted inside x=80..128, y=54..104)
    drawBookRow(ctx, 28, 38, 68, [
      { w: 16, h: 56, color: '#9c3b34', highlight: '#bd524a', shade: '#6b2520' },
      { w: 14, h: 50, color: '#395f75', highlight: '#527e96', shade: '#243f4f' },
      { w: 16, h: 54, color: '#436947', highlight: '#5d8a62', shade: '#29452c' },
    ], ink);
    drawHourglass(ctx, isVariant ? 117 : 91, 88, isVariant ? '#73e2dc' : '#f5cc5c', ink);
    drawBookRow(ctx, 136, 38, 68, [
      { w: 16, h: 55, color: '#2f5759', highlight: '#45787a', shade: '#1d393b' },
      { w: 17, h: 48, color: '#b5493a', highlight: '#d46657', shade: '#7a2d22', tilt: -0.14 },
    ], ink);

    // Left Shelf 2 & 3
    drawBookRow(ctx, 28, 120, 68, [
      { w: 18, h: 56, color: '#3a5778', highlight: '#53769e', shade: '#243952' },
      { w: 15, h: 61, color: '#9c492e', highlight: '#bf6547', shade: '#6b2f1b' },
      { w: 14, h: 50, color: '#587043', highlight: '#76945b', shade: '#394a2a' },
      { w: 20, h: 58, color: '#6b3648', highlight: '#8c4c62', shade: '#47212e' },
      { w: 13, h: 47, color: '#c99844', highlight: '#e3b868', shade: '#8f6928' },
      { w: 16, h: 54, color: '#3d6660', highlight: '#588a82', shade: '#25423e' },
      { w: 17, h: 59, color: '#8f3a34', highlight: '#b3524b', shade: '#5e231e' },
      { w: 16, h: 51, color: '#594870', highlight: '#786394', shade: '#392d4a' },
    ], ink);
    drawBookRow(ctx, 28, 202, 66, [
      { w: 15, h: 54, color: '#a65332', highlight: '#c9714d', shade: '#70351d' },
      { w: 19, h: 59, color: '#3b6451', highlight: '#558770', shade: '#244234' },
      { w: 14, h: 49, color: '#bd8d3e', highlight: '#dbad5c', shade: '#825e23' },
      { w: 16, h: 56, color: '#783440', highlight: '#9c4b59', shade: '#4f1e27' },
      { w: 18, h: 52, color: '#3d5873', highlight: '#577796', shade: '#26394d' },
      { w: 15, h: 58, color: '#8f6234', highlight: '#b07e4a', shade: '#5e3e1e' },
      { w: 14, h: 48, color: '#4d6f49', highlight: '#6a9165', shade: '#30472d' },
    ], ink);

    // Left Shelf 4 — DIFF #6: Leaning Emerald Leather Folio vs Upright Crimson Folio at (108, 320)
    drawBookRow(ctx, 28, 282, 66, [
      { w: 16, h: 55, color: '#7c432e', highlight: '#9e5c44', shade: '#522a1b' },
      { w: 15, h: 49, color: '#3b5875', highlight: '#55789c', shade: '#25384d' },
      { w: 16, h: 58, color: '#b8883b', highlight: '#d6a95a', shade: '#805c22' },
    ], ink);
    if (isVariant) {
      drawBookRow(ctx, 94, 282, 66, [{ w: 28, h: 60, color: '#a82234', highlight: '#d43f53', shade: '#6e121e', band: '#dce6f2' }], ink);
      inkRect(ctx, 99, 304, 18, 14, '#f5e8cc', ink, 1.1, 2);
      ctx.fillStyle = '#a82234';
      ctx.fillRect(103, 309, 10, 3);
    } else {
      drawBookRow(ctx, 94, 282, 66, [{ w: 28, h: 60, color: '#1e7850', highlight: '#36a674', shade: '#124a31', band: '#f2ca63', tilt: 0.14, ribbon: '#f5c542' }], ink);
      inkCircle(ctx, 111, 314, 5, '#f2ca63', ink, 1);
    }
    drawBookRow(ctx, 134, 282, 66, [
      { w: 15, h: 52, color: '#61436e', highlight: '#825d91', shade: '#3d2847' },
      { w: 17, h: 57, color: '#9c4b32', highlight: '#bd654a', shade: '#692f1d' },
    ], ink);

    // Left Shelf 5
    inkRect(ctx, 30, 408, 68, 19, '#7a3330', ink, 1.3, 2);
    inkRect(ctx, 34, 391, 62, 17, '#345d5e', ink, 1.3, 2);
    inkRect(ctx, 38, 376, 54, 15, '#b8873c', ink, 1.3, 2);
    drawBookRow(ctx, 112, 362, 66, [
      { w: 16, h: 55, color: '#3d5873', highlight: '#5a7a9c', shade: '#24374a' },
      { w: 17, h: 60, color: '#8f3932', highlight: '#b0514a', shade: '#5e211c' },
      { w: 15, h: 50, color: '#496e4c', highlight: '#659168', shade: '#2d472f' },
    ], ink);

    // Right Bookcase Shelves
    drawBookRow(ctx, 420, 38, 68, [
      { w: 16, h: 56, color: '#466b52', highlight: '#618f70', shade: '#2c4734' },
      { w: 18, h: 60, color: '#a84434', highlight: '#c9604f', shade: '#70291e' },
      { w: 15, h: 50, color: '#c4933f', highlight: '#e0b360', shade: '#876325' },
      { w: 17, h: 58, color: '#395575', highlight: '#52749c', shade: '#23364d' },
      { w: 14, h: 47, color: '#783b56', highlight: '#995372', shade: '#4f2337' },
      { w: 19, h: 55, color: '#8c5a30', highlight: '#ad7647', shade: '#5c391c' },
      { w: 16, h: 52, color: '#325b5e', highlight: '#4b7d80', shade: '#1e3b3d' },
      { w: 16, h: 57, color: '#9e4d30', highlight: '#bf6849', shade: '#6b311d' },
    ], ink);

    // Right Shelf 2 — DIFF #3: Brass Mantle Clock at (494, 154)
    drawBookRow(ctx, 420, 120, 68, [
      { w: 15, h: 55, color: '#753944', highlight: '#96515e', shade: '#4d222a' },
      { w: 16, h: 50, color: '#3c5d73', highlight: '#567e99', shade: '#253c4d' },
    ], ink);
    drawBookRow(ctx, 538, 120, 68, [
      { w: 16, h: 52, color: '#476b4c', highlight: '#638f69', shade: '#2d4730' },
      { w: 16, h: 58, color: '#a85a32', highlight: '#c9764b', shade: '#703a1e' },
    ], ink);
    ctx.beginPath();
    ctx.arc(494, 150, 24, Math.PI, 0, false);
    ctx.lineTo(518, 186);
    ctx.lineTo(470, 186);
    ctx.closePath();
    ctx.fillStyle = '#5c351d';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawClockDial(ctx, 494, 154, 15.5, isVariant ? 2.6 : -0.5, isVariant ? -0.5 : -2.6, isVariant ? '#dce8f2' : '#fcf1d4', isVariant, ink);

    // The apothecary bay spans the middle shelves.
    drawBookRow(ctx, 420, 202, 66, [
      { w: 17, h: 56, color: '#9c3e32', highlight: '#bd574a', shade: '#69261d' },
      { w: 15, h: 52, color: '#395a73', highlight: '#527996', shade: '#233a4d' },
      { w: 16, h: 58, color: '#bd8a3a', highlight: '#dbab5a', shade: '#825c21' },
    ], ink);
    drawBookRow(ctx, 526, 202, 66, [
      { w: 16, h: 51, color: '#a86032', highlight: '#c97c4b', shade: '#703d1d' },
      { w: 17, h: 56, color: '#5b456e', highlight: '#7a6091', shade: '#3a2b47' },
    ], ink);
    drawBookRow(ctx, 420, 282, 66, [
      { w: 16, h: 52, color: '#537044', highlight: '#70945d', shade: '#354a2a' },
      { w: 18, h: 58, color: '#8f3a35', highlight: '#b0534d', shade: '#5e221e' },
      { w: 15, h: 49, color: '#3a5773', highlight: '#547799', shade: '#24384d' },
    ], ink);
    drawBookRow(ctx, 526, 282, 66, [
      { w: 16, h: 54, color: '#6b364a', highlight: '#8c4d65', shade: '#45202e' },
      { w: 18, h: 50, color: '#35615c', highlight: '#4e857e', shade: '#203f3c' },
    ], ink);
    for (const bx of [14, 406]) {
      for (const sy of [106, 188, 268, 348, 428]) {
        vGrad(ctx, bx + 11, sy - 75, 158, 75, [[0,'#14091eaa'], [.43,'#24183205'], [.93,'#cc6b210a'], [1,'#220b1466']]);
      }
      wash(ctx, bx + 94, 19, 98, 6, '#ffb54e75');
      drawStar(ctx, bx + 90, 21, 4, 7, 2.7, '#ffcc6d', ink, .8);
    }
    drawApothecaryBay(ctx, isVariant, ink);

    // 5. Rolling Brass Library Ladder
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(16, 110);
    ctx.lineTo(192, 110);
    ctx.stroke();
    for (const [xt, xb] of [[160, 178], [186, 206]]) {
      ctx.beginPath();
      ctx.moveTo(xt, 110);
      ctx.lineTo(xb, 460);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 8.4;
      ctx.stroke();
      ctx.strokeStyle = '#a36b3d';
      ctx.lineWidth = 5.2;
      ctx.stroke();
    }
    for (let s = 0; s < 8; s++) {
      const t = (s + 0.8) / 8.6;
      const ry = 110 + 350 * t;
      ctx.beginPath();
      ctx.moveTo(160 + 18 * t, ry);
      ctx.lineTo(186 + 20 * t, ry);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5.4;
      ctx.stroke();
      ctx.strokeStyle = '#c98c55';
      ctx.lineWidth = 2.9;
      ctx.stroke();
    }

    // 6. Center Alcove Hanging Lanterns, Portraits & Herbarium Frame
    ctx.strokeStyle = '#3a2617';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, 204);
    ctx.lineTo(250, 256);
    ctx.moveTo(350, 204);
    ctx.lineTo(350, 256);
    ctx.stroke();
    wash(ctx, 250, 268, 48, 68, '#fff586b8');
    wash(ctx, 350, 268, 48, 68, '#fff586b8');
    drawBrassLantern(ctx, 250, 268, 0.9, true, '#ffe394', 28, ink);
    drawBrassLantern(ctx, 350, 268, 0.9, true, '#ffe394', 28, ink);

    // Framed Herbarium Print — DIFF #5: Hidden Golden Luna Moth at (300, 260)
    inkRect(ctx, 268, 222, 64, 76, '#7a4d2c', ink, 1.8, 2);
    inkRect(ctx, 274, 228, 52, 64, '#f5e8cc', ink, 1, 1);
    drawFoliageCluster(ctx, 300, 262, 17, 19, ['#2a5e3c', '#458a57', '#79ba77'], 160, ink);
    ctx.strokeStyle = '#5c4028';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(300, 284);
    ctx.lineTo(300, 248);
    ctx.stroke();
    if (isVariant) {
      // Golden luna moth perched boldly over the herbarium leaves!
      inkPoly(ctx, [[300, 256], [282, 245], [286, 265]], '#ffd859', ink, 1.2);
      inkPoly(ctx, [[300, 256], [318, 245], [314, 265]], '#ffd859', ink, 1.2);
      inkPoly(ctx, [[300, 261], [288, 274], [295, 276]], '#f2a83b', ink, 1.1);
      inkPoly(ctx, [[300, 261], [312, 274], [305, 276]], '#f2a83b', ink, 1.1);
      inkRect(ctx, 298, 250, 4, 15, '#5c3318', ink, 0.8, 2);
      inkCircle(ctx, 290, 255, 2.5, '#d63e45', null, 0);
      inkCircle(ctx, 310, 255, 2.5, '#d63e45', null, 0);
    }

    // Flanking gilt oval portraits
    for (const fx of [218, 382]) {
      ctx.beginPath();
      ctx.ellipse(fx, 250, 12, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#c49642';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(fx, 250, 8.5, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#efe0be';
      ctx.fill();
      inkCircle(ctx, fx, 247, 3.2, '#6c5340', null, 0);
    }

    // Wainscot bookshop credenza
    drawWoodPlank(ctx, 198, 322, 204, 10, '#855331', '#57331c', 162, ink);
    inkRect(ctx, 204, 332, 192, 92, '#4a2d1b', ink, 1.5, 2);
    for (const px of [214, 276, 338]) {
      inkRect(ctx, px, 342, 50, 72, '#5e3a23', '#361f12', 1.4, 2);
      drawWoodPlank(ctx, px + 5, 347, 40, 62, '#885633', '#4c261d', px, '#ab7545');
      inkCircle(ctx, px + 25, 358, 4, '#c68a37', ink, 1.3);
      inkCircle(ctx, px + 24, 357, 1.6, '#ffea95', null);
    }
    inkRect(ctx, 214, 310, 38, 12, '#7d3036', ink, 1.1, 1.5);
    inkRect(ctx, 218, 300, 30, 10, '#2f5c57', ink, 1.1, 1.5);
    inkRect(ctx, 354, 308, 34, 14, '#395575', ink, 1.1, 1.5);

    // 7. Hardwood Floor & Woven Burgundy Persian Rug
    for (let row = 0; row < 6; row++) {
      drawWoodPlank(ctx, 0, 450 + row * 22, PLATE_W, 22, row % 2 ? '#6e4429' : '#633c23', '#492b18', 170 + row, ink);
    }
    wash(ctx, 300, 462, 350, 27, '#190b12db');
    ctx.save();
    ctx.shadowColor = '#180916d4';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 6;
    inkPoly(ctx, [[86, 468], [514, 468], [558, 568], [42, 568]], '#812334', ink, 2);
    ctx.restore();
    ctx.save();
    ctx.clip();
    // Alternating warp and weft and two mirrored bands of kilim diamonds.
    for (let y = 468; y < 566; y += 2) {
      ctx.fillStyle = y % 4 ? '#ffce8023' : '#18082442';
      ctx.fillRect(40, y, 520, .8);
    }
    for (let x = 42; x < 560; x += 3) {
      ctx.fillStyle = '#ffc37818';
      ctx.fillRect(x, 468, .7, 100);
    }
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const x = 300 + dir * (83 + i * 21);
        for (const y of [490, 540]) {
          inkPoly(ctx, [[x-10,y],[x,y-7],[x+10,y],[x,y+7]], '#513039', '#c98c56', 1);
          drawStar(ctx, x, y, 4, 4, 1.5, '#ffbd70', null);
        }
      }
      drawStar(ctx, 300 + dir * 138, 515, 8, 18, 9, '#28625c', '#d3a558', 1.5);
    }
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(106, 478);
    ctx.lineTo(494, 478);
    ctx.lineTo(532, 558);
    ctx.lineTo(68, 558);
    ctx.closePath();
    ctx.strokeStyle = '#d9a952';
    ctx.lineWidth = 3;
    ctx.stroke();
    inkPoly(ctx, [[300, 488], [364, 514], [300, 540], [236, 514]], '#2a5652', '#e5be6a', 2);
    // DIFF #12: Woven Carpet Medallion at (300, 514)
    if (isVariant) {
      inkPoly(ctx, [[300, 496], [322, 514], [300, 532], [278, 514]], '#2b67b8', '#ffe17a', 1.5);
      inkCircle(ctx, 300, 514, 6.5, '#73f0e0', ink, 1.1);
    } else {
      drawStar(ctx, 300, 514, 8, 18, 8, '#c74838', '#f2cf78', 1.1);
    }
    ctx.strokeStyle = '#e8d8b5';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const ty = 470 + t * 96;
      ctx.beginPath();
      ctx.moveTo(86 - 44 * t, ty);
      ctx.lineTo(78 - 44 * t, ty);
      ctx.moveTo(514 + 44 * t, ty);
      ctx.lineTo(522 + 44 * t, ty);
      ctx.stroke();
    }

    // 8. Mahogany Reading Table, Open Folio, Teacup & DIFF #8: Porcelain Teapot at (316, 416)
    dropShadow(ctx, 310, 516, 118, 14, 0.34);
    drawWoodPlank(ctx, 224, 450, 13, 66, '#5c341d', '#381e10', 180, ink);
    drawWoodPlank(ctx, 384, 450, 13, 66, '#5c341d', '#381e10', 181, ink);
    drawWoodPlank(ctx, 214, 438, 192, 16, '#693c21', '#452614', 182, ink);
    drawWoodPlank(ctx, 200, 424, 220, 16, '#965c36', '#693d21', 183, ink);

    // Open Illuminated Folio
    ctx.beginPath();
    ctx.moveTo(212, 428);
    ctx.quadraticCurveTo(238, 414, 256, 428);
    ctx.quadraticCurveTo(274, 414, 294, 428);
    ctx.lineTo(290, 438);
    ctx.lineTo(216, 438);
    ctx.closePath();
    ctx.fillStyle = '#f8eed5';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#b53a2e';
    ctx.fillRect(223, 423, 7, 7);

    ctx.fillStyle = '#ad8156';
    for (const x of [233, 262]) {
      for (let i = 0; i < 3; i++) ctx.fillRect(x, 427 + 3 * i, 17 + 4 * (i % 2), .9);
    }
    // Teacup & Saucer
    ctx.beginPath();
    ctx.ellipse(384, 426, 15, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e8dfd0';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(384, 419, 8.5, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#f8f2e4';
    ctx.fill();
    ctx.stroke();

    drawTeapot(ctx, 316, 416, isVariant, ink);

    // 9. Pedestal Side Table & DIFF #9: Terrestrial Globe at (490, 382)
    drawWoodPlank(ctx, 460, 414, 60, 9, '#855331', '#54321c', 190, ink);
    drawWoodPlank(ctx, 484, 423, 12, 68, '#663d22', '#422514', 191, ink);
    inkRect(ctx, 466, 488, 48, 10, '#59341d', ink, 1.5, 3);
    drawGlobe(ctx, 490, 382, isVariant ? -0.42 : 0.42, isVariant, ink);

    // 10. Velvet Cushion & DIFF #10: Sleeping Tabby Cat Slipped Away at (156, 494)
    ctx.beginPath();
    ctx.ellipse(156, 510, 46, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#315463';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(156, 505, 42, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#426e80';
    ctx.fill();
    ctx.strokeStyle = '#d9b15f';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    drawTabbyCat(ctx, 156, 494, isVariant ? 'vanished' : 'sleeping', ink);

    wash(ctx, 50, 536, 52, 11, '#160c10bf');
    // Foreground potted plant
    drawCeramicPot(ctx, 48, 536, 34, 30, '#b85c3b', '#d97a54', ink);
    drawFoliageCluster(ctx, 48, 494, 26, 22, ['#1c452b', '#337544', '#63ab62'], 198, ink);

    wash(ctx, 134, 520, 155, 40, '#ffae3d38', -.2);
    wash(ctx, 298, 424, 165, 52, '#ffd97040');
    sunDust(ctx, 268, 97, -171, 420, 43, 172);
    sunDust(ctx, 353, 99, -164, 402, 30, 173);
    wash(ctx, 304, 140, 84, 22, '#ffed9385');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.085, P.vignette);
  },
};

function drawApothecaryBay(ctx, isVariant, ink) {
  ctx.save();
  ctx.translate(494, 274);
  // A round-headed recess cuts through the shelf, with turned jambs and a projecting sill.
  const backing = ctx.createRadialGradient(0, 5, 1, 0, 0, 39);
  backing.addColorStop(0, '#ffce68');
  backing.addColorStop(.57, '#ab5020');
  backing.addColorStop(1, '#42191a');
  ctx.beginPath();
  ctx.arc(0, -11, 23, Math.PI, 0);
  ctx.lineTo(23, 23);
  ctx.lineTo(-23, 23);
  ctx.closePath();
  ctx.fillStyle = backing;
  ctx.fill();
  for (const [width, color] of [[8, ink], [6, '#874126'], [3, '#c27b3b'], [1, '#ffcf75']]) {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  for (const side of [-1, 1]) {
    const x = side * 23;
    for (const y of [-14, 17]) inkRect(ctx, x - 4, y, 8, 5, '#d2944d', ink, 1, 1);
    inkCircle(ctx, x, 1, 2.6, '#ffd788', ink, .9);
    for (let i = 1; i < 5; i++) {
      const a = i * .3;
      inkCircle(ctx, side * Math.sin(a) * 19, -11 - Math.cos(a) * 19, .95, '#ffbf61', null);
    }
  }
  drawStar(ctx, 0, -34, 4, 6, 2.8, '#ffde83', ink, 1);
  drawWoodPlank(ctx, -29, 22, 58, 7, '#cc8246', '#67331f', 127, ink);
  wash(ctx, 0, 21, 24, 5, '#33110deb');

  // Only the glass and its reflected light vary inside the original 30px hit circle.
  ctx.beginPath();
  ctx.arc(0, 0, 29, 0, Math.PI * 2);
  ctx.clip();
  wash(ctx, 0, 5, 28, 27, isVariant ? '#acd4ef80' : '#46ffd3ee');
  wash(ctx, 0, 21, 18, 3, isVariant ? '#d4e2ec88' : '#74ffcfff');
  const glass = ctx.createRadialGradient(-5, 1, 1, 0, 6, 16);
  const colors = isVariant ? ['#cee7ed','#7395ae','#263653','#abdbf2'] : ['#edffad','#26efb5','#01645c','#87fff6'];
  colors.forEach((c, i) => glass.addColorStop([0,.42,.82,1][i], c));
  inkRect(ctx, -5, -17, 10, 13, glass, ink, 1.2, 2);
  ctx.beginPath();
  if (isVariant) ctx.arc(0, 6, 15, 0, Math.PI * 2);
  else {
    ctx.moveTo(-5,-9);
    ctx.lineTo(-16,3);
    ctx.lineTo(-6,20);
    ctx.lineTo(6,20);
    ctx.lineTo(16,3);
    ctx.lineTo(5,-9);
    ctx.closePath();
  }
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = isVariant ? '#b5dcff' : '#baffde';
  ctx.lineWidth = .85;
  ctx.stroke();
  if (!isVariant) {
    inkPoly(ctx, [[-15,3],[-7,5],[0,19]], '#ccffff72', null);
    inkPoly(ctx, [[15,3],[7,5],[0,19]], '#00334877', null);
    inkPoly(ctx, [[-15,3],[0,-7],[15,3],[0,6]], '#eeffb251', null);
  }
  inkRect(ctx, -4.5, -23, 9, 7, '#b65a31', ink, 1.2, 1.5);
  inkRect(ctx, -6.5, -18, 13, 5, '#dc983b', ink, 1, 1.6);
  inkRect(ctx, -5, -17, 7, 1.5, '#fff8ba', null);
  drawStar(ctx, -8, 0, 4, 5.2, 1.6, '#fffef1', null);
  for (const [x,y,r] of [[-3,-10,1],[6,3,1.4],[3,8,.9],[-2,12,1.2]]) inkCircle(ctx,x,y,r,'#eeffffdd',null);
  ctx.restore();
}
