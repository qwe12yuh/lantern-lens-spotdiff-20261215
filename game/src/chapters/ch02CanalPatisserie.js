// Chapter II: Canal-Side Patisserie — Venetian Ochre & Turquoise (10 handcrafted differences).

import {
  drawCloud,
  drawFabricAwning,
  drawRoofTiles,
  drawStoneWall,
  drawWaterSurface,
  drawWindowWithShutters,
  drawWoodPlank,
} from '../art/architecturePrimitives.js';
import { drawBloomCluster, drawFoliageCluster, drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawWarmGlow, sunDust, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, inkCircle, inkPoly, inkRect, roundedPath, vGrad } from '../art/paperAndBrushKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.patisserie;

export const CH02_CANAL_PATISSERIE = {
  id: 'patisserie',
  roman: 'II',
  title: 'Canal-Side Patisserie',
  subtitle: 'Sun-washed Venetian plaster, striped café awnings, pastries, and turquoise water.',
  culpritId: 'glasswright',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 120,
  diffs: [
    { id: 'chimney-pigeon', name: 'Chimney Pigeon', tell: 'missingRelic', x: 152, y: 74, r: 30, caption: 'The slate chimney pigeon flew off in a wisp of smoke', hint: 'Check the terracotta chimney stack.' },
    { id: 'skyline-flag', name: 'Rooftop Pennant', tell: 'counterfeitHue', x: 520, y: 84, r: 28, caption: 'Across the canal, a rooftop pennant shifted sea-teal', hint: 'Inspect the distant terracotta roofline on the right.' },
    { id: 'balcony-flowers', name: 'Balcony Window Box', tell: 'counterfeitHue', x: 306, y: 156, r: 32, caption: 'Balcony geraniums turned into golden marigolds', hint: 'Compare the flowers on the upper balcony.' },
    { id: 'shutter-wreath', name: 'Window Laurel Wreath', tell: 'alteredInscription', x: 100, y: 174, r: 28, caption: 'A braided laurel wreath appeared on the shuttered glass', hint: 'Check the upper-left shuttered window.' },
    { id: 'awning-stripes', name: 'Café Awning Stripes', tell: 'swappedCrest', x: 204, y: 246, r: 42, caption: 'The café awning swapped rose stripes for emerald gold', hint: 'Look at the center stripes of the storefront awning.' },
    { id: 'bridge-lantern', name: 'Canal Bridge Lamp', tell: 'snuffedFlame', x: 474, y: 286, r: 32, caption: 'The canal bridge lamp dimmed into cool turquoise glass', hint: 'Inspect the lamp post atop the stone bridge.' },
    { id: 'door-crest', name: 'Shop Door Glass Crest', tell: 'invertedEmblem', x: 80, y: 332, r: 26, caption: 'Patisserie door plaque inverted into an emerald glass star', hint: 'Examine the hanging sign on the left bakery door.' },
    { id: 'tiered-cake', name: 'Display Torte Cake', tell: 'swappedCrest', x: 222, y: 348, r: 34, caption: 'Berry shortcake gave way to a dark chocolate ganache torte', hint: 'Check the center cake stand inside the bakery window.' },
    { id: 'macaron-tier', name: 'Macaron Pyramid', tell: 'countForgery', x: 306, y: 368, r: 26, caption: 'Top tier macarons disappeared from the display pyramid', hint: 'Count the macarons stacked on the right window stand.' },
    { id: 'chalkboard-sign', name: 'Sidewalk Menu Board', tell: 'alteredInscription', x: 82, y: 418, r: 32, caption: 'Chalkboard croissant sketch turned into a steaming teacup', hint: 'Compare the A-frame sidewalk chalkboard.' },
    { id: 'gondola-cushion', name: 'Gondola Velvet Seat', tell: 'displacedShadow', x: 324, y: 518, r: 32, caption: 'Velvet gondola cushions shifted to jade with gold piping', hint: 'Look inside the moored gondola hull.' },
    { id: 'mooring-pole', name: 'Gondola Mooring Pole', tell: 'mirroredSilhouette', x: 496, y: 492, r: 34, caption: 'Striped mooring pole turned cobalt without its rope', hint: 'Inspect the barber-striped pole by the gondola.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Mediterranean Golden-Hour Sky & Distant Venetian Canal Facades
    vGrad(ctx, 0, 0, PLATE_W, 330, [[0, '#6fb1d4'], [0.48, '#a8d6e6'], [0.85, '#f6dfb8'], [1, '#f4c58e']]);
    wash(ctx, 369, 55, 189, 120, '#ffefaaed');
    inkCircle(ctx, 369, 55, 27, '#fff7c5', null);
    drawCloud(ctx, 438, 66, 1.05, '#fff8ea', '#e8d7c0');

    inkRect(ctx, 396, 134, 82, 186, '#e6b88e', ink, 1.3);
    drawRoofTiles(ctx, 392, 116, 90, 22, '#c75d42', '#b04d35', 2, 7, ink);
    inkRect(ctx, 476, 112, 124, 208, '#df9e7b', ink, 1.3);
    drawRoofTiles(ctx, 472, 92, 132, 24, '#b8533b', '#9e432e', 2, 8, ink);
    for (const wx of [414, 446, 500, 540]) {
      drawWindowWithShutters(ctx, wx, 158, 20, 32, '#3d586e', '#497a68', '#f5e8cc', ink);
      inkRect(ctx, wx, 210, 20, 30, '#3d586e', ink, 1.1, 2);
    }

    // DIFF #2: Distant rooftop pennant flag at (520, 84)
    ctx.strokeStyle = '#3b2b22';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(512, 96);
    ctx.lineTo(512, 66);
    ctx.stroke();
    inkPoly(ctx, [[512, 68], [540, 76], [512, 86]], isVariant ? '#29a89d' : '#d63342', ink, 1.2);
    inkCircle(ctx, 521, 77, 3, '#ffe073', null, 0);

    // Turquoise Canal Water BEHIND patisserie storefront
    drawWaterSurface(ctx, 0, 314, PLATE_W, 264, '#2d8fa1', '#1a687c', 'rgba(225,250,255,0.34)', 212);
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#f2b885';
    ctx.fillRect(402, 320, 74, 54);
    ctx.fillStyle = '#e39671';
    ctx.fillRect(482, 320, 110, 58);
    ctx.restore();

    wash(ctx, 470, 428, 54, 178, '#ffe49974');
    for (let i = 0; i < 64; i++) {
      const y = 352 + i * 3.4;
      const x = 470 + Math.sin(i * 7) * (6 + i * .45);
      ctx.fillStyle = i % 4 ? '#fed98b85' : '#ffffdfc9';
      ctx.fillRect(x - 8, y, 7 + (i % 7) * 3, 1.5);
    }

    // 2. Patisserie Townhouse Roof & Chimney
    drawRoofTiles(ctx, 10, 86, 386, 48, '#c95c3f', '#b24b31', 4, 15, ink);
    drawStoneWall(ctx, 136, 76, 32, 34, ['#b86d52', '#a85d44', '#c97c5e'], '#59372a', 201, 4, 3);
    inkRect(ctx, 132, 72, 40, 7, '#d99a74', ink, 1.3, 1);
    inkRect(ctx, 145, 58, 14, 14, '#c76442', ink, 1.2, 2);

    // DIFF #1: Chimney Pigeon vs Curling Smoke at (152, 74)
    if (isVariant) {
      for (const [cx, cy, cr] of [[152, 72, 6], [158, 64, 7.5], [148, 58, 6.8], [160, 56, 5.5]]) {
        inkCircle(ctx, cx, cy, cr, 'rgba(255,250,240,0.88)', 'rgba(130,118,108,0.55)', 1.1);
      }
      inkPoly(ctx, [[142, 77], [152, 69], [162, 77]], '#d4a348', ink, 1.2);
    } else {
      drawSongbird(ctx, 152, 74, '#708ca3', '#e8eef2', 1, ink);
    }

    // 3. Ochre Plaster Facade
    vGrad(ctx, 20, 130, 366, 314, [[0, '#f3d7a3'], [0.55, '#ebc88f'], [1, '#d9b174']]);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(20, 130, 366, 314);
    inkRect(ctx, 16, 128, 374, 10, '#f7e5c4', ink, 1.3, 1);
    inkRect(ctx, 20, 214, 366, 7, '#f2d9b0', ink, 1.1);

    // Upper-left window + DIFF #4: Laurel Wreath at (100, 174)
    drawWindowWithShutters(ctx, 72, 146, 56, 56, '#395569', '#5c917e', '#f5e8cc', ink);
    if (isVariant) {
      inkCircle(ctx, 100, 174, 14, null, '#2e7d47', 5.2);
      inkCircle(ctx, 100, 174, 14, null, '#68c474', 2.2);
      inkPoly(ctx, [[100, 186], [93, 195], [100, 192], [107, 195]], '#d63342', ink, 1);
    }

    // Upper-right French Balcony & DIFF #3: Window Box Flowers at (306, 156)
    inkRect(ctx, 272, 140, 68, 66, '#3a576b', ink, 1.5, 3);
    ctx.strokeStyle = '#f5e8cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(306, 140);
    ctx.lineTo(306, 206);
    ctx.moveTo(272, 172);
    ctx.lineTo(340, 172);
    ctx.stroke();
    inkRect(ctx, 260, 184, 92, 5, '#2b2421', ink, 1);
    for (let bx = 266; bx <= 346; bx += 10) {
      ctx.beginPath();
      ctx.moveTo(bx, 184);
      ctx.lineTo(bx, 208);
      ctx.strokeStyle = '#2b2421';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    inkRect(ctx, 256, 206, 100, 8, '#cbb597', ink, 1.4, 2);
    inkRect(ctx, 280, 166, 52, 13, '#8f5232', ink, 1.3, 2);
    drawFoliageCluster(ctx, 306, 158, 24, 11, ['#1e5430', '#38854c', '#6ec071'], 209, ink);
    drawBloomCluster(
      ctx,
      [[288, 156], [297, 150], [306, 156], [315, 150], [324, 156], [301, 161], [312, 161]],
      isVariant ? '#ffd447' : '#e33b49',
      isVariant ? '#5c3318' : '#ffe49e',
      isVariant,
      ink
    );

    // 4. Patisserie Ground Floor Shopfront & Pastries
    inkRect(ctx, 36, 258, 332, 186, '#5e3c28', ink, 1.8, 3);
    vGrad(ctx, 124, 274, 224, 152, [[0, '#593824'], [0.5, '#7a4d30'], [1, '#a67248']]);
    drawWarmGlow(ctx, 236, 326, 92, 'rgba(255,226,150,0.42)', 'rgba(255,190,96,0.1)');
    inkRect(ctx, 48, 282, 64, 160, '#3d695e', ink, 1.6, 2);
    inkRect(ctx, 56, 294, 48, 76, '#f6dfb2', ink, 1.3, 2);
    // DIFF #7: Shop Door Crest at (80, 332)
    if (isVariant) {
      inkPoly(ctx, [[80, 316], [96, 332], [80, 348], [64, 332]], '#269e7e', '#ffe17a', 1.4);
      inkCircle(ctx, 80, 332, 5.5, '#ffe17a', ink, 1);
    } else {
      inkRect(ctx, 64, 323, 32, 18, '#8c2f32', '#f2cf78', 1.2, 2);
      inkRect(ctx, 70, 330, 20, 4, '#fff2d1', null, 0);
    }
    inkCircle(ctx, 104, 386, 3.5, '#e8c166', ink, 1.1);
    inkRect(ctx, 124, 388, 224, 10, '#e8d7b8', ink, 1.2);
    inkRect(ctx, 136, 372, 42, 16, '#b88246', ink, 1.2, 4);
    for (const cx of [146, 158, 169]) {
      ctx.beginPath();
      ctx.ellipse(cx, 369, 8, 5, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e09a43';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.stroke();
    }
    inkRect(ctx, 282, 380, 48, 8, '#f4ecde', ink, 1.1, 2);
    // DIFF #9: Macaron Pyramid Count at (306, 368)
    const macs = ['#f08ca0', '#96d9b3', '#f7d374', '#b49ce8'];
    const maxRow = isVariant ? 1 : 3;
    for (let r = 0; r < maxRow; r++) {
      for (let i = 0; i < 3 - r; i++) inkRect(ctx, 292 + i * 13 + r * 6.5, 374 - r * 9, 11, 7, macs[(r + i) % 4], ink, 1, 3);
    }
    if (isVariant) {
      inkCircle(ctx, 306, 364, 7.5, '#3b73c9', ink, 1.2);
    }

    // DIFF #7: Tiered Pastry Cake at (222, 348)
    inkRect(ctx, 206, 376, 32, 5, '#f2ede4', ink, 1.2, 2);
    inkRect(ctx, 218, 366, 8, 11, '#e6dfd3', ink, 1.1);
    inkRect(ctx, 198, 361, 48, 6, '#fff8ec', ink, 1.2, 2);
    if (isVariant) {
      inkRect(ctx, 202, 341, 40, 20, '#4f2818', ink, 1.3, 3);
      inkRect(ctx, 202, 349, 40, 5, '#59c2a6', ink, 1);
      inkRect(ctx, 209, 326, 26, 15, '#5e311d', ink, 1.3, 3);
      inkPoly(ctx, [[222, 326], [222, 315], [235, 319], [222, 323]], '#ffd159', ink, 1.1);
    } else {
      inkRect(ctx, 202, 342, 40, 19, '#fff2d9', ink, 1.3, 3);
      inkRect(ctx, 202, 350, 40, 4, '#e8687a', ink, 1);
      inkRect(ctx, 209, 328, 26, 14, '#fff7e8', ink, 1.3, 3);
      for (const [sx, sy] of [[214, 325], [222, 322], [230, 325]]) inkCircle(ctx, sx, sy, 4.4, '#d92b3a', ink, 1);
    }
    ctx.strokeStyle = '#f5e8cc';
    ctx.lineWidth = 3;
    ctx.strokeRect(124, 274, 224, 152);

    // Painted Signboard & DIFF #5: Scalloped Café Awning at (204, 246)
    inkRect(ctx, 98, 202, 152, 16, '#3b2418', '#e8be66', 1.2, 3);
    ctx.fillStyle = '#f8e2a8';
    ctx.font = '700 9.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LA LANTERNE PATISSERIE', 174, 210.5);

    vGrad(ctx, 36, 258, 336, 83, [[0,'#2a151c70'], [1,'#63211100']]);
    drawFabricAwning(
      ctx,
      36,
      220,
      336,
      46,
      10,
      (idx) => {
        if (idx >= 4 && idx <= 5 && isVariant) return idx % 2 === 0 ? '#2b8f84' : '#f7de88';
        return idx % 2 === 0 ? '#c9434b' : '#fbf2de';
      },
      null,
      ink,
      '#e8be66'
    );
    ctx.beginPath();
    ctx.ellipse(204, 240, 16, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#1f6e66' : '#8f252c';
    ctx.fill();
    ctx.strokeStyle = '#f7d883';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    wash(ctx, 234, 345, 105, 87, '#ffc6563b');
    // 5. Cobblestone Quay & DIFF #8: Chalkboard Menu at (82, 418)
    drawStoneWall(ctx, 0, 440, 396, 44, ['#d6c2a3', '#c7b293', '#dfccb0'], '#695848', 214, 3, 12);
    drawStoneWall(ctx, 0, 484, 396, 24, ['#8c7d6d', '#7a6c5d', '#998977'], '#473c32', 215, 2, 10);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(0, 440, 396, 44);

    drawWoodPlank(ctx, 62, 396, 40, 46, '#875432', '#59351e', 218, ink);
    inkRect(ctx, 67, 400, 30, 34, '#24302c', '#f0dec0', 1.2, 1.5);
    if (isVariant) {
      ctx.strokeStyle = '#7de6c3';
      ctx.lineWidth = 1.3;
      ctx.strokeRect(70, 403, 24, 28);
      ctx.fillStyle = '#fff5d9';
      ctx.beginPath();
      ctx.arc(82, 420, 7, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fff5d9';
      ctx.beginPath();
      ctx.moveTo(79, 415);
      ctx.lineTo(80, 409);
      ctx.moveTo(84, 415);
      ctx.lineTo(85, 408);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#f5be5b';
      ctx.beginPath();
      ctx.ellipse(82, 414, 9, 5.5, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f28d96';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(72, 425);
      ctx.lineTo(92, 425);
      ctx.moveTo(75, 430);
      ctx.lineTo(89, 430);
      ctx.stroke();
    }

    // Bistro café table
    ctx.beginPath();
    ctx.ellipse(326, 442, 22, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5ead6';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.strokeStyle = '#2b2421';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(326, 448);
    ctx.lineTo(326, 472);
    ctx.moveTo(314, 472);
    ctx.lineTo(338, 472);
    ctx.stroke();

    // 6. Arched Stone Bridge & DIFF #6: Bridge Lamp at (474, 286)
    ctx.beginPath();
    ctx.moveTo(378, 392);
    ctx.quadraticCurveTo(486, 302, 600, 392);
    ctx.lineTo(600, 414);
    ctx.quadraticCurveTo(486, 340, 378, 414);
    ctx.closePath();
    ctx.fillStyle = '#d9c5a7';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(384, 372);
    ctx.quadraticCurveTo(486, 286, 594, 372);
    ctx.strokeStyle = '#c4ab89';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.strokeStyle = '#282321';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(474, 316);
    ctx.lineTo(474, 284);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.arc(474, 286, 31, 0, Math.PI * 2);
    ctx.clip();
    if (isVariant) {
      ctx.strokeStyle = '#282321';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(474, 292);
      ctx.quadraticCurveTo(460, 288, 460, 278);
      ctx.moveTo(474, 292);
      ctx.quadraticCurveTo(488, 288, 488, 278);
      ctx.stroke();
      for (const gx of [460, 488]) inkCircle(ctx, gx, 274, 7.8, '#73e2dc', ink, 1.2);
      inkCircle(ctx, 474, 268, 5, '#f2c962', ink, 1.1);
    } else {
      drawWarmGlow(ctx, 474, 276, 26, 'rgba(255,224,130,0.65)', 'rgba(255,185,76,0.2)');
      inkPoly(ctx, [[464, 270], [484, 270], [481, 290], [467, 290]], '#ffe58f', ink, 1.4);
      inkPoly(ctx, [[461, 270], [474, 258], [487, 270]], '#2d2622', ink, 1.3);
    }
    ctx.restore();

    // 7. Moored Gondola & DIFF #9: Gondola Cushions at (324, 522)
    ctx.fillStyle = 'rgba(11,42,54,0.42)';
    ctx.beginPath();
    ctx.ellipse(324, 552, 134, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(188, 522);
    ctx.quadraticCurveTo(212, 550, 326, 550);
    ctx.quadraticCurveTo(432, 550, 456, 510);
    ctx.lineTo(446, 508);
    ctx.quadraticCurveTo(418, 534, 326, 534);
    ctx.quadraticCurveTo(222, 534, 200, 518);
    ctx.closePath();
    ctx.fillStyle = '#232024';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = '#f2ca6b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(452, 512);
    ctx.quadraticCurveTo(460, 494, 448, 492);
    ctx.stroke();

    if (isVariant) {
      inkRect(ctx, 298, 520, 52, 15, '#2b8a83', ink, 1.3, 4);
      inkRect(ctx, 306, 512, 36, 9, '#f5d06e', ink, 1.2, 3);
    } else {
      inkRect(ctx, 298, 520, 52, 15, '#9c2d37', ink, 1.3, 4);
      inkRect(ctx, 306, 514, 36, 7, '#c74450', ink, 1.1, 3);
    }

    // DIFF #10: Mooring Pole at (496, 492)
    ctx.save();
    roundedPath(ctx, 487, 464, 18, 56, 4);
    ctx.fillStyle = '#fbf2df';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = isVariant ? '#2359a8' : '#c9333d';
    ctx.lineWidth = 7.2;
    for (let sy = 460; sy <= 528; sy += 15) {
      ctx.beginPath();
      ctx.moveTo(480, sy);
      ctx.lineTo(512, sy + 12);
      ctx.stroke();
    }
    ctx.restore();
    roundedPath(ctx, 487, 464, 18, 56, 4);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    inkCircle(ctx, 496, 464, 8, isVariant ? '#72d4c2' : '#e8bd5e', ink, 1.4);
    if (isVariant) {
      inkCircle(ctx, 496, 500, 7.2, null, '#f2ca6b', 2.5);
    } else {
      for (let r = 0; r < 3; r++) inkRect(ctx, 483, 492 + r * 5, 26, 4.4, '#d4a66a', ink, 1.1, 2);
      ctx.beginPath();
      ctx.moveTo(486, 504);
      ctx.quadraticCurveTo(470, 512, 468, 500);
      ctx.strokeStyle = '#c49358';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();

    drawFoliageCluster(ctx, 32, 530, 36, 28, ['#1b4d32', '#347d4e', '#6cb872'], 226, ink);
    sunDust(ctx, 376, 42, -184, 432, 56, 212);
    wash(ctx, 94, 412, 114, 145, '#57233738');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
