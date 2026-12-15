// Chapter VIII: Alpine Clocktower Square — Rose Alpenglow Twilight (10 handcrafted differences).

import { drawFabricAwning, drawPeak, drawStoneWall, drawWindowWithShutters, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawStarfield, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawClockDial, drawPaperLantern } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.clocktower;

export const CH08_ALPINE_CLOCKTOWER = {
  id: 'clocktower',
  roman: 'VIII',
  title: 'Alpine Clocktower Square',
  subtitle: 'Alpenglow mountain peaks, ornate clocktower, festive market stalls, and vintage tram.',
  culpritId: 'clocksmith',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 130,
  diffs: [
    { id: 'hot-air-balloon', name: 'Hot-Air Balloon', tell: 'counterfeitHue', x: 124, y: 80, r: 32, caption: 'Striped crimson hot-air balloon shifted cobalt with a pennant', hint: 'Check the balloon drifting over the left peaks.' },
    { id: 'clock-weathervane', name: 'Spire Weathervane', tell: 'mirroredSilhouette', x: 300, y: 64, r: 28, caption: 'Gilded clocktower weathervane spun westward under a star', hint: 'Inspect the spire tip atop the town clocktower.' },
    { id: 'clock-dial', name: 'Town Clock Dial', tell: 'timepieceSlip', x: 300, y: 160, r: 32, caption: 'Town clock hands turned to 8:20 over a lunar sub-dial', hint: 'Read the illuminated time on the grand clock.' },
    { id: 'chalet-window', name: 'Chalet Attic Window', tell: 'displacedShadow', x: 492, y: 172, r: 30, caption: 'Warm chalet dormer glass frosted over behind burgundy shutters', hint: 'Compare the dormer window on the right chalet.' },
    { id: 'chalet-gear', name: 'Chalet Guild Cog', tell: 'mechanicalReversal', x: 100, y: 250, r: 26, caption: 'Brass clockwork wheel on the left chalet shifted to verdigris', hint: 'Check the decorative gear between the left chalet windows.' },
    { id: 'festive-lantern', name: 'Plaza String Lantern', tell: 'invertedEmblem', x: 204, y: 242, r: 30, caption: 'Ruby round street lantern swapped into a mint star lantern', hint: 'Check the lantern strung left of the clocktower.' },
    { id: 'alpine-tram', name: 'Vintage Alpine Tram', tell: 'counterfeitHue', x: 94, y: 344, r: 34, caption: 'Crimson mountain tram changed to emerald with a roof bell', hint: 'Inspect the vintage tram on the left tracks.' },
    { id: 'spruce-topper', name: 'Spruce Tree Topper', tell: 'swappedCrest', x: 504, y: 312, r: 32, caption: 'Golden spruce star topper swapped to an icy snowflake crown', hint: 'Check the ornament atop the festive spruce tree.' },
    { id: 'toy-stall', name: 'Toy Stall Showcase', tell: 'swappedCrest', x: 220, y: 388, r: 32, caption: 'Wooden rocking horse swapped for a blue toy nutcracker', hint: 'Examine the toy displayed in the left market stall.' },
    { id: 'plaza-lamppost', name: 'Corner Plaza Streetlamp', tell: 'snuffedFlame', x: 40, y: 436, r: 28, caption: 'The warm amber plaza lamppost dimmed to frosted slate', hint: 'Check the glowing globe lamp at the lower-left corner.' },
    { id: 'fountain-robin', name: 'Fountain Rim Robin', tell: 'missingRelic', x: 356, y: 462, r: 32, caption: 'Winter robin left the stone fountain for a miniature lantern', hint: 'Look atop the snow-dusted plaza fountain.' },
    { id: 'cider-stall', name: 'Spiced Cider Counter', tell: 'countForgery', x: 496, y: 486, r: 34, caption: 'Two brass cider tankards multiplied into three blue enamel cups', hint: 'Inspect the spiced-cider counter at lower right.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Alpine Rose Twilight Sky & Jagged Snow Peaks
    vGrad(ctx, 0, 0, PLATE_W, 316, [[0, '#233059'], [0.42, '#4c5482'], [0.78, '#b57b8f'], [1, '#f2b89b']]);
    drawStarfield(ctx, 0, 0, PLATE_W, 130, 18, 808, [{ x: 124, y: 80, r: 34 }, { x: 300, y: 64, r: 30 }]);
    drawPeak(ctx, [[0, 256], [82, 124], [198, 256]], '#56648a', [[82, 124], [56, 166], [86, 156], [108, 172]], ink);
    drawPeak(ctx, [[140, 264], [244, 144], [358, 264]], '#49567a', [[244, 144], [220, 176], [246, 168], [272, 182]], ink);
    drawPeak(ctx, [[364, 256], [478, 110], [600, 256]], '#526085', [[478, 110], [446, 154], [476, 144], [510, 160]], ink);

    // DIFF #1: Hot-Air Balloon at (124, 80)
    ctx.save();
    ctx.translate(124, 80);
    ctx.strokeStyle = '#d4c3aa';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6, 12);
    ctx.lineTo(-4, 20);
    ctx.moveTo(6, 12);
    ctx.lineTo(4, 20);
    ctx.stroke();
    inkRect(ctx, -6, 19, 12, 8, '#a66b38', ink, 1.2, 2);
    ctx.beginPath();
    ctx.arc(0, -6, 18.5, Math.PI * 0.85, Math.PI * 2.15, false);
    ctx.lineTo(8, 13);
    ctx.lineTo(-8, 13);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#2c6ec4' : '#d63e45';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = isVariant ? '#dff7f0' : '#f7cc5c';
    ctx.beginPath();
    ctx.ellipse(0, -5, 8.5, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isVariant ? '#38b89b' : '#b8252d';
    ctx.fillRect(-20, -4, 40, 5.5);
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    if (isVariant) inkPoly(ctx, [[0, -24], [0, -31], [12, -27.5]], '#ffd452', ink, 1);
    ctx.restore();

    // 2. Central Town Clocktower
    inkPoly(ctx, [[246, 130], [300, 80], [354, 130]], '#36546b', ink, 1.6);
    ctx.strokeStyle = '#f8f5f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(246, 130);
    ctx.lineTo(354, 130);
    ctx.stroke();

    // DIFF #2: Spire Weathervane at (300, 64)
    ctx.strokeStyle = '#f2cc68';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(300, 82);
    ctx.lineTo(300, 48);
    ctx.moveTo(280, 64);
    ctx.lineTo(320, 64);
    ctx.stroke();
    if (isVariant) {
      inkPoly(ctx, [[276, 64], [288, 57], [288, 71]], '#ff6b57', ink, 1.1);
      drawStar(ctx, 300, 49, 5, 7, 3, '#7ce6ff', ink, 0.9);
    } else {
      inkPoly(ctx, [[324, 64], [312, 57], [312, 71]], '#ffd45e', ink, 1.1);
      inkCircle(ctx, 300, 50, 4.8, '#ffd45e', ink, 1.1);
    }

    drawStoneWall(ctx, 254, 130, 92, 222, ['#dfd2bc', '#cfc0a7', '#e8dcc8'], '#6e604e', 501, 10, 4);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(254, 130, 92, 222);
    ctx.beginPath();
    ctx.arc(300, 322, 22, Math.PI, 0, false);
    ctx.lineTo(322, 352);
    ctx.lineTo(278, 352);
    ctx.closePath();
    ctx.fillStyle = '#2a2229';
    ctx.fill();
    ctx.stroke();

    // DIFF #3: Grand Town Clock Dial at (300, 160)
    drawClockDial(ctx, 300, 160, 22, isVariant ? 2.5 : 0.6, isVariant ? 0.5 : -1.1, isVariant ? '#d8ecff' : '#fff5d4', false, ink);
    if (isVariant) inkCircle(ctx, 300, 171, 6, '#2b5ca8', '#ffd45e', 1);
    else inkCircle(ctx, 300, 160, 5, '#f2c14e', ink, 0.9);

    // 3. Flanking Timber Chalets & DIFF #4: Right Chalet Window at (492, 172)
    inkRect(ctx, 16, 210, 168, 146, '#e8d7b8', ink, 1.5);
    inkPoly(ctx, [[4, 216], [100, 150], [196, 216]], '#8c4435', ink, 1.6);
    for (const wx of [34, 134]) drawWindowWithShutters(ctx, wx, 232, 28, 34, '#ffda7d', '#3a6e58', '#5c3923', ink);
    // DIFF #5: Chalet Guild Clockwork Cog at (100, 250)
    drawBrassGear(ctx, 100, 250, 14, isVariant ? '#38b8a3' : '#e0a63b', 8, isVariant ? 0.35 : 0, ink);

    inkRect(ctx, 416, 208, 168, 148, '#dfcaa4', ink, 1.5);
    inkPoly(ctx, [[402, 212], [498, 140], [596, 212]], '#7d3a32', ink, 1.6);
    drawWindowWithShutters(ctx, 478, 156, 28, 32, isVariant ? '#82d8f7' : '#ffe07a', isVariant ? '#9e2a38' : '#2e6e53', isVariant ? '#ffffff' : '#5c3923', ink);

    // Overhead Lantern Cables & DIFF #5: Left String Lantern at (204, 242)
    ctx.strokeStyle = '#241e29';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(156, 214);
    ctx.quadraticCurveTo(204, 244, 256, 222);
    ctx.moveTo(344, 222);
    ctx.quadraticCurveTo(384, 242, 424, 216);
    ctx.stroke();
    drawPaperLantern(ctx, 384, 244, '#ffbf47', 'round', true, ink);
    ctx.save();
    ctx.beginPath();
    ctx.arc(204, 242, 29, 0, Math.PI * 2);
    ctx.clip();
    drawPaperLantern(ctx, 204, 244, isVariant ? '#52f0c8' : '#e83c42', isVariant ? 'star' : 'round', true, ink);
    ctx.restore();

    // 4. Snow-Dusted Cobble Plaza & DIFF #6: Vintage Alpine Tram at (94, 344)
    vGrad(ctx, 0, 348, PLATE_W, 230, [[0, '#cfd4e3'], [0.45, '#b6bdd1'], [1, '#8d96b0']]);
    ctx.strokeStyle = '#4f576e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 380);
    ctx.lineTo(176, 380);
    ctx.moveTo(0, 390);
    ctx.lineTo(176, 390);
    ctx.stroke();

    ctx.save();
    ctx.translate(94, 344);
    for (const wx of [-17, 17]) inkCircle(ctx, wx, 24, 5.2, '#2d313d', '#c49642', 1.4);
    inkRect(ctx, -29, -14, 58, 36, isVariant ? '#238262' : '#c9343b', ink, 1.5, 5);
    inkRect(ctx, -29, 4, 58, 6, isVariant ? '#f2d98d' : '#f7e6c4', ink, 1);
    for (const wx of [-22, -6, 10]) inkRect(ctx, wx, -8, 12, 11, '#ffe48f', ink, 1.1, 2);
    inkRect(ctx, -31, -20, 62, 7, '#f5f2eb', ink, 1.3, 3);
    if (isVariant) {
      ctx.beginPath();
      ctx.arc(0, -22, 6, Math.PI, 0, false);
      ctx.closePath();
      ctx.fillStyle = '#ffd159';
      ctx.fill();
      ctx.stroke();
      inkCircle(ctx, 27, 14, 4.2, '#73f0ff', ink, 1.2);
    } else {
      ctx.strokeStyle = '#d9ac4c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, -20);
      ctx.lineTo(0, -30);
      ctx.lineTo(8, -20);
      ctx.stroke();
      inkCircle(ctx, 27, 14, 4.2, '#ffe57a', ink, 1.2);
    }
    ctx.restore();

    // 5. Festive Spruce Tree & DIFF #7: Tree Topper at (504, 312)
    inkRect(ctx, 496, 408, 16, 26, '#5c3922', ink, 1.3);
    for (const [tx, ty, tw, th] of [[504, 340, 36, 34], [504, 368, 46, 38], [504, 396, 56, 40]]) {
      inkPoly(ctx, [[tx, ty - th], [tx + tw, ty + 14], [tx - tw, ty + 14]], '#1f5c41', ink, 1.4);
    }
    inkPoly(ctx, [[504, 308], [526, 338], [482, 338]], '#256e4d', ink, 1.3);
    if (isVariant) {
      drawStar(ctx, 504, 300, 8, 14.5, 5, '#82f2ff', ink, 1.2);
      inkPoly(ctx, [[504, 326], [492, 320], [492, 332]], '#e03642', ink, 1);
      inkPoly(ctx, [[504, 326], [516, 320], [516, 332]], '#e03642', ink, 1);
    } else {
      drawStar(ctx, 504, 300, 5, 15.5, 6.8, '#ffd447', ink, 1.3);
      inkCircle(ctx, 496, 328, 4, '#ffd447', ink, 1);
      inkCircle(ctx, 512, 328, 4, '#ffd447', ink, 1);
    }

    // 6. Toy Market Stall & DIFF #8: Toy Display at (220, 388)
    drawWoodPlank(ctx, 174, 372, 8, 90, '#7d4d2c', '#4f2f1a', 510, ink);
    drawWoodPlank(ctx, 258, 372, 8, 90, '#7d4d2c', '#4f2f1a', 511, ink);
    drawWoodPlank(ctx, 166, 424, 108, 40, '#945d36', '#633b1f', 512, ink);
    drawFabricAwning(ctx, 162, 340, 116, 30, 6, '#b8353b', '#faf1dc', ink, '#f2cc66');
    if (isVariant) {
      inkRect(ctx, 212, 392, 16, 26, '#285da8', ink, 1.2, 2);
      inkRect(ctx, 213, 384, 14, 9, '#242228', ink, 1.1, 1);
      inkCircle(ctx, 220, 397, 5.2, '#fae0c3', ink, 1);
      inkRect(ctx, 212, 408, 16, 3.5, '#ffd452', ink, 0.9);
    } else {
      inkRect(ctx, 209, 400, 20, 11, '#d9483b', ink, 1.2, 4);
      inkPoly(ctx, [[226, 401], [234, 391], [240, 395], [231, 408]], '#d9483b', ink, 1.2);
      inkRect(ctx, 215, 398, 8, 5, '#ffd466', ink, 1, 1);
    }

    // 7. Plaza Stone Fountain & DIFF #9: Fountain Rim Robin at (356, 462)
    ctx.beginPath();
    ctx.ellipse(356, 526, 62, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#a6aebf';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(356, 518, 52, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#4c8ea8';
    ctx.fill();
    ctx.stroke();
    inkRect(ctx, 344, 486, 24, 34, '#c4cad9', ink, 1.4, 3);
    ctx.beginPath();
    ctx.ellipse(356, 482, 22, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#dce2f0';
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.arc(356, 462, 31, 0, Math.PI * 2);
    ctx.clip();
    if (isVariant) {
      drawWarmGlow(ctx, 356, 462, 22, 'rgba(255,226,134,0.6)', 'rgba(255,178,68,0.14)');
      inkRect(ctx, 347, 454, 18, 22, '#ffe38a', ink, 1.4, 3);
      inkPoly(ctx, [[343, 454], [356, 442], [369, 454]], '#334054', ink, 1.3);
    } else {
      ctx.beginPath();
      ctx.ellipse(348, 465, 8.5, 12.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#c99342';
      ctx.fill();
      ctx.stroke();
      drawSongbird(ctx, 366, 468, '#634d42', '#e04238', 1, ink);
    }
    ctx.restore();

    // 8. Spiced Cider Stall & DIFF #10: Counter Mugs & Wreath at (496, 486)
    drawWoodPlank(ctx, 434, 448, 10, 112, '#704426', '#472915', 520, ink);
    drawWoodPlank(ctx, 566, 448, 10, 112, '#704426', '#472915', 521, ink);
    drawWoodPlank(ctx, 428, 508, 152, 52, '#8a5532', '#59341d', 522, ink);
    drawFabricAwning(ctx, 424, 418, 160, 32, 8, '#286e56', '#f7edd5', ink, '#ffd466');
    if (isVariant) {
      drawStar(ctx, 496, 468, 6, 12.5, 6.2, '#f2b84b', ink, 1.3);
      for (const mx of [474, 496, 518]) inkRect(ctx, mx - 7, 492, 14, 15, '#3b9cd9', ink, 1.3, 2);
    } else {
      inkCircle(ctx, 496, 468, 10.5, null, '#cf8536', 4.4);
      inkCircle(ctx, 496, 468, 10.5, null, ink, 1.2);
      for (const mx of [482, 510]) {
        inkRect(ctx, mx - 8, 489, 16, 18, '#e3a844', ink, 1.3, 2);
        inkRect(ctx, mx - 8, 496, 16, 4, '#c7323b', ink, 0.9);
      }
    }

    inkRect(ctx, 36, 448, 8, 108, '#282d3b', ink, 1.3, 2);
    // DIFF #10: Corner Plaza Streetlamp at (40, 436)
    ctx.save();
    ctx.beginPath();
    ctx.arc(40, 436, 27, 0, Math.PI * 2);
    ctx.clip();
    if (!isVariant) drawWarmGlow(ctx, 40, 436, 25, 'rgba(255,224,134,0.65)', 'rgba(255,180,68,0.18)');
    inkCircle(ctx, 40, 436, 10.5, isVariant ? '#5c728a' : '#ffe58c', ink, 1.4);
    ctx.restore();
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, P.vignette);
  },
};
