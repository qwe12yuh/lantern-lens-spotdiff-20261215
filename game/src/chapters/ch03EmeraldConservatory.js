// Chapter III: Emerald Sunlit Conservatory — Botanical Jade & Glass (10 handcrafted differences).

import { drawCheckeredFloor, drawCloud, drawWaterSurface, drawWoodPlank, drawWroughtArch } from '../art/architecturePrimitives.js';
import {
  drawBloomCluster,
  drawButterfly,
  drawCeramicPot,
  drawFoliageCluster,
  drawKoiFish,
  drawPalmFan,
  drawSongbird,
} from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, sunDust, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassLantern, drawWateringCan } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.conservatory;

export const CH03_EMERALD_CONSERVATORY = {
  id: 'conservatory',
  roman: 'III',
  title: 'Emerald Sunlit Conservatory',
  subtitle: 'Victorian glasshouse dome, feathery palms, specimen orchids, and darting koi.',
  culpritId: 'alchemist',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 125,
  diffs: [
    { id: 'dome-finial', name: 'Glass Dome Finial', tell: 'swappedCrest', x: 300, y: 68, r: 30, caption: 'Cupola sunburst weathervane swapped for an emerald spire', hint: 'Inspect the cupola finial atop the glass dome.' },
    { id: 'right-dome-lamp', name: 'Glasshouse Eave Lantern', tell: 'snuffedFlame', x: 542, y: 104, r: 26, caption: 'The upper glasshouse brass lantern dimmed behind slate glass', hint: 'Check the lantern hanging near the upper-right glass pane.' },
    { id: 'hanging-basket', name: 'Hanging Fern Blossoms', tell: 'counterfeitHue', x: 132, y: 158, r: 32, caption: 'Hanging magenta fuchsia bells shifted into gold marigolds', hint: 'Compare the flowers in the left hanging planter.' },
    { id: 'morpho-butterfly', name: 'Fluttering Butterfly', tell: 'counterfeitHue', x: 468, y: 160, r: 32, caption: 'An orange monarch butterfly became an electric-blue morpho', hint: 'Look at the butterfly near the right palms.' },
    { id: 'fountain-bird', name: 'Fountain Songbird', tell: 'swappedCrest', x: 300, y: 264, r: 32, caption: 'The turquoise fountain songbird gave way to a pink lotus spout', hint: 'Examine the upper tier of the stone fountain.' },
    { id: 'rose-trellis', name: 'Climbing Palm Roses', tell: 'missingRelic', x: 530, y: 274, r: 30, caption: 'A cluster of climbing crimson roses vanished from the palm', hint: 'Check the right lush palm canopy.' },
    { id: 'specimen-jar', name: 'Botanical Bell Jar', tell: 'swappedCrest', x: 102, y: 342, r: 32, caption: 'Pink orchid under the bell jar morphed into spotted toadstools', hint: 'Inspect inside the glass cloche on the potting bench.' },
    { id: 'bench-books', name: 'Lower Bench Herbarium', tell: 'displacedShadow', x: 74, y: 410, r: 26, caption: 'Shaded seed packets shifted to a cobalt botanical journal', hint: 'Check the lower shelf underneath the wooden potting bench.' },
    { id: 'watering-can', name: 'Copper Watering Can', tell: 'mirroredSilhouette', x: 178, y: 448, r: 34, caption: 'Copper watering can flipped left with a turquoise enamel band', hint: 'Compare the watering can beside the bench.' },
    { id: 'mosaic-medallion', name: 'Mosaic Floor Rosette', tell: 'invertedEmblem', x: 506, y: 410, r: 32, caption: 'Terracotta floor sunburst swapped to a cobalt diamond inlay', hint: 'Check the tile medallion on the right path.' },
    { id: 'koi-pond', name: 'Koi Fish & Lotus', tell: 'mirroredSilhouette', x: 380, y: 480, r: 36, caption: 'Vermilion koi reversed course beneath a sunlit yellow lotus', hint: 'Look closely inside the foreground koi pond.' },
    { id: 'garden-trowel', name: 'Terracotta Seedling Pot', tell: 'shiftedConstellation', x: 86, y: 514, r: 30, caption: 'A glazed seedling pot shifted beside the front fern', hint: 'Check the lower-left limestone tiles.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Daylight Sky & Misty Outer Botanical Park
    vGrad(ctx, 0, 0, PLATE_W, 372, [[0, '#3596b6'], [0.42, '#a2e0e4'], [0.85, '#ebf8db'], [1, '#cfe8c8']]);
    drawCloud(ctx, 134, 60, 0.9, '#ffffff', '#dff0f2');
    drawCloud(ctx, 474, 70, 1.0, '#ffffff', '#dff0f2');
    ctx.fillStyle = 'rgba(130,186,150,0.42)';
    ctx.beginPath();
    ctx.moveTo(0, 354);
    ctx.quadraticCurveTo(150, 264, 300, 308);
    ctx.quadraticCurveTo(450, 254, 600, 340);
    ctx.lineTo(600, 372);
    ctx.lineTo(0, 372);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(92,156,118,0.34)';
    for (const [tx, th] of [[86, 92], [122, 74], [222, 84], [380, 90], [416, 68], [516, 86]]) {
      ctx.beginPath();
      ctx.ellipse(tx, 336 - th * 0.45, 13, th * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    wash(ctx, 404, 51, 145, 136, '#fff8bfe6');
    // Mist-softened trees behind the windows, seen through the glass ribs.
    for (let x = 0; x < 620; x += 17) {
      const height = 33 + 20 * Math.sin(x * .14) + 55 * Math.abs(x - 300) / 300;
      wash(ctx, x, 276 - height * .28, 32, height, '#45967569');
    }
    // 2. Vaulted Victorian Glasshouse Dome & Filigree Arches
    ctx.beginPath();
    ctx.arc(300, 256, 266, Math.PI, 0, false);
    ctx.lineTo(566, 366);
    ctx.lineTo(34, 366);
    ctx.closePath();
    ctx.fillStyle = 'rgba(232,250,240,0.14)';
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI + i * Math.PI / 8;
      ctx.beginPath();
      ctx.moveTo(300, 256);
      ctx.arc(300, 256, 266, a + .025, a + .28);
      ctx.fillStyle = i % 2 ? '#faffdf28' : '#2485aa1d';
      ctx.fill();
    }
    ctx.restore();
    for (const r of [266, 206, 146, 90]) drawWroughtArch(ctx, 300, 256, r, '#38574c', '#f5f0e2');
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(a) * 90, 256 + Math.sin(a) * 90);
      ctx.lineTo(300 + Math.cos(a) * 266, 256 + Math.sin(a) * 266);
      ctx.strokeStyle = '#3a594e';
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = '#f5f0e2';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    // Repeating cast-iron scrollwork and brass bosses follow each arch.
    for (let i = 0; i <= 8; i++) {
      ctx.save();
      ctx.translate(300, 256);
      ctx.rotate(Math.PI * (i - 4) / 8);
      for (const r of [146, 206, 266]) {
        inkCircle(ctx, 0, -r, 4, '#b99047', '#194136', 1.3);
        inkCircle(ctx, -1, -r - 1, 1.6, '#fffccc', null);
      }
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir, 1);
        ctx.beginPath();
        ctx.moveTo(1, -209);
        ctx.bezierCurveTo(24, -207, 29, -228, 15, -228);
        ctx.bezierCurveTo(5, -228, 6, -215, 15, -220);
        ctx.moveTo(1, -148);
        ctx.quadraticCurveTo(1, -167, 18, -167);
        ctx.bezierCurveTo(27, -167, 23, -154, 16, -159);
        ctx.strokeStyle = '#285545cf';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    for (let x = 44; x <= 556; x += 64) {
      inkRect(ctx, x - 3, 254, 6, 120, '#f0ead9', '#324d43', 1.2);
      if (x < 556) drawWroughtArch(ctx, x + 32, 286, 29, '#3a594e', '#f5f0e2');
    }
    inkRect(ctx, 20, 250, 560, 10, '#ebe3cf', '#324d43', 1.4, 2);
    inkRect(ctx, 0, 338, PLATE_W, 20, '#d8ceb7', '#324d43', 1.3);

    drawLightShaft(ctx, 240, 92, 175, 434, 62, 165, 'rgba(255,252,210,0.2)');
    drawLightShaft(ctx, 360, 102, 430, 434, 58, 155, 'rgba(255,252,210,0.18)');

    wash(ctx, 400, 37, 123, 115, '#fff89eab');
    sunDust(ctx, 416, -4, -245, 442, 72, 350);
    sunDust(ctx, 365, 8, -252, 440, 21, 351);
    // DIFF #1: Cupola Roof Finial at (300, 68)
    inkRect(ctx, 282, 82, 36, 9, '#ebe2cc', ink, 1.3, 2);
    if (isVariant) {
      inkPoly(ctx, [[300, 43], [311, 70], [300, 82], [289, 70]], '#29b388', ink, 1.4);
      ctx.beginPath();
      ctx.arc(300, 65, 8.5, 0.3, Math.PI * 1.6);
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#d4a342';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(278, 68);
      ctx.lineTo(322, 68);
      ctx.stroke();
      drawStar(ctx, 300, 64, 10, 17.5, 9.5, '#ffd45e', ink, 1.3);
      inkCircle(ctx, 300, 64, 5.8, '#e07a38', ink, 1.1);
    }

    // 3. Feathery Palms, Foliage & DIFF #5: Climbing Crimson Roses at (530, 274)
    drawPalmFan(ctx, 42, 322, 7, 114, 1.65, -Math.PI * 0.44);
    drawPalmFan(ctx, 558, 322, 7, 114, 1.65, -Math.PI * 0.56);
    drawFoliageCluster(ctx, 56, 264, 56, 74, ['#16452c', '#2b7346', '#5cb06c'], 301, ink);
    drawFoliageCluster(ctx, 544, 262, 58, 76, ['#16452c', '#286e43', '#56a866'], 302, ink);
    drawFoliageCluster(ctx, 182, 310, 48, 42, ['#1a4f32', '#31804e', '#65ba72'], 303, ink);
    drawFoliageCluster(ctx, 420, 310, 50, 42, ['#1a4f32', '#31804e', '#65ba72'], 304, ink);
    drawBloomCluster(ctx, [[62, 238], [84, 274], [196, 300], [408, 298]], '#f07ca0', '#ffe375', false, ink);
    if (!isVariant) {
      drawBloomCluster(ctx, [[518, 262], [534, 258], [544, 274], [526, 286], [514, 278]], '#e83a5c', '#ffe375', false, ink);
    }

    // Hanging Baskets & DIFF #2: Left Hanging Fern Blossoms at (132, 158)
    ctx.strokeStyle = '#5c4632';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(468, 86);
    ctx.lineTo(454, 116);
    ctx.moveTo(468, 86);
    ctx.lineTo(482, 116);
    ctx.moveTo(132, 88);
    ctx.lineTo(116, 150);
    ctx.moveTo(132, 88);
    ctx.lineTo(148, 150);
    ctx.stroke();
    drawCeramicPot(ctx, 468, 122, 30, 16, '#b87c4a', '#d69963', ink);
    drawFoliageCluster(ctx, 468, 102, 22, 11, ['#1d5734', '#378750', '#70bf74'], 306, ink);

    ctx.beginPath();
    ctx.arc(132, 152, 20, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#b87d44';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    drawFoliageCluster(ctx, 132, 146, 24, 10, ['#1a4f30', '#33804c', '#69ba70'], 308, ink);
    drawBloomCluster(
      ctx,
      [[116, 158], [126, 166], [138, 165], [148, 157], [132, 151]],
      isVariant ? '#ffbe33' : '#c43b8c',
      '#fff5e0',
      isVariant,
      ink
    );

    // DIFF #2: Upper Right Glasshouse Brass Lantern at (542, 104)
    ctx.strokeStyle = '#38574c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(542, 60);
    ctx.lineTo(542, 92);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.arc(542, 104, 25, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 542, 106, 0.92, !isVariant, '#ffe58f', 22, ink);
    ctx.restore();

    // DIFF #3: Butterfly at (468, 160)
    drawButterfly(ctx, 468, 160, isVariant ? '#2287e6' : '#f28424', isVariant ? '#7ce6ff' : '#ffd25a', isVariant ? 0.34 : -0.26, 1, ink);

    // 4. Checkered Sage & Limestone Terrace Floor
    drawCheckeredFloor(ctx, 0, 354, PLATE_W, 224, [[0, '#e3d8be'], [0.5, '#d1c3a5'], [1, '#b5a384']], 'rgba(71,124,107,0.36)', 10, 7);

    for (const x of [49, 178, 420, 554]) {
      wash(ctx, x, 355, 92, 31, '#173128a8');
      wash(ctx, x - 24, 375, 76, 28, '#08684342', -.3);
    }
    for (const x of [245, 335, 410]) wash(ctx, x, 416, 22, 124, '#fffccd8f', .55);
    wash(ctx, 266, 377, 120, 26, '#334337a6', -.13);
    wash(ctx, 97, 456, 115, 17, '#3f281680');
    wash(ctx, 165, 464, 37, 8, '#43342398');
    wash(ctx, 99, 537, 70, 11, '#2d382882');

    // DIFF #8: Mosaic Tile Medallion at (506, 410)
    ctx.save();
    ctx.translate(506, 410);
    ctx.scale(1, 0.68);
    inkCircle(ctx, 0, 0, 29, '#f2e8d2', ink, 2);
    if (isVariant) {
      inkPoly(ctx, [[0, -23], [23, 0], [0, 23], [-23, 0]], '#2466a8', ink, 1.5);
      inkPoly(ctx, [[0, -13], [13, 0], [0, 13], [-13, 0]], '#3dc28d', ink, 1.3);
    } else {
      drawStar(ctx, 0, 0, 8, 24, 10.5, '#c95c3c', ink, 1.4);
      inkCircle(ctx, 0, 0, 8.5, '#f2c85b', ink, 1.4);
    }
    ctx.restore();

    // 5. Central Tiered Stone Fountain & DIFF #4: Songbird vs Lotus at (300, 264)
    ctx.beginPath();
    ctx.ellipse(300, 358, 68, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#b5ab99';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(300, 352, 58, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#47a9b8';
    ctx.fill();
    ctx.stroke();
    inkRect(ctx, 286, 300, 28, 52, '#cfc6b4', ink, 1.4, 3);
    ctx.beginPath();
    ctx.ellipse(300, 300, 42, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#dcd4c3';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(300, 297, 34, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#62c4d1';
    ctx.fill();
    ctx.strokeStyle = 'rgba(225,252,255,0.78)';
    ctx.lineWidth = 2.2;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(300 + dir * 26, 302);
      ctx.quadraticCurveTo(300 + dir * 42, 322, 300 + dir * 44, 350);
      ctx.stroke();
    }
    inkRect(ctx, 293, 274, 14, 22, '#d9d1c0', ink, 1.3, 2);
    ctx.beginPath();
    ctx.ellipse(300, 274, 20, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e6dfd0';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.stroke();

    if (isVariant) {
      for (const ang of [-0.55, 0, 0.55]) {
        ctx.save();
        ctx.translate(300, 268);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.ellipse(0, -8, 6, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f282a4';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#9cf0ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(300, 254);
      ctx.quadraticCurveTo(282, 242, 276, 270);
      ctx.moveTo(300, 254);
      ctx.quadraticCurveTo(318, 242, 324, 270);
      ctx.stroke();
    } else {
      drawSongbird(ctx, 298, 262, '#2ea3b8', '#f29849', 1, ink);
    }

    // 6. Cedar Potting Bench & DIFF #6: Botanical Specimen Bell Jar at (102, 342)
    drawWoodPlank(ctx, 36, 374, 12, 82, '#6e472b', '#472c1a', 310, ink);
    drawWoodPlank(ctx, 162, 374, 12, 82, '#6e472b', '#472c1a', 311, ink);
    drawWoodPlank(ctx, 26, 364, 158, 13, '#9c6841', '#6e4629', 312, ink);
    drawWoodPlank(ctx, 36, 420, 136, 9, '#825433', '#5c3920', 313, ink);
    // DIFF #8: Lower Bench Herbarium Stack at (74, 410)
    if (isVariant) {
      inkRect(ctx, 56, 404, 36, 15, '#2b5ea8', '#f2cf78', 1.3, 2);
      inkCircle(ctx, 74, 411, 4, '#ffe17a', ink, 0.9);
    } else {
      inkRect(ctx, 58, 408, 16, 11, '#f2e0b8', ink, 1.1, 1.5);
      inkRect(ctx, 76, 405, 16, 14, '#d96b43', ink, 1.1, 1.5);
    }
    drawCeramicPot(ctx, 54, 364, 22, 18, '#c76843', '#df855e', ink);
    drawFoliageCluster(ctx, 54, 340, 14, 12, ['#1e5733', '#3a8c52', '#70bf74'], 315, ink);
    drawCeramicPot(ctx, 152, 364, 20, 16, '#487f7c', '#68a39f', ink);
    drawFoliageCluster(ctx, 152, 344, 12, 10, ['#1e5733', '#3a8c52', '#70bf74'], 316, ink);

    inkRect(ctx, 82, 358, 40, 6, '#5c381f', ink, 1.2, 2);
    if (isVariant) {
      for (const [mx, my, mw, mh] of [[95, 346, 9, 12], [108, 342, 11, 16], [102, 351, 7, 7]]) {
        inkRect(ctx, mx - 2.5, my, 5, mh, '#f5ebd6', ink, 1, 1);
        ctx.beginPath();
        ctx.arc(mx, my + 2, mw, Math.PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = '#d93d32';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        inkCircle(ctx, mx - 3, my - 2, 1.6, '#fff5d6', null, 0);
        inkCircle(ctx, mx + 3, my - 3, 1.5, '#fff5d6', null, 0);
      }
    } else {
      ctx.strokeStyle = '#2d7a45';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(102, 358);
      ctx.quadraticCurveTo(99, 340, 104, 326);
      ctx.stroke();
      for (const [ox, oy] of [[97, 342], [108, 336], [102, 326]]) {
        inkCircle(ctx, ox, oy, 6.2, '#f078b4', ink, 1);
        inkCircle(ctx, ox, oy, 2.3, '#ffe375', null, 0);
      }
    }
    ctx.beginPath();
    ctx.arc(102, 338, 18, Math.PI, 0, false);
    ctx.lineTo(120, 358);
    ctx.lineTo(84, 358);
    ctx.closePath();
    ctx.fillStyle = 'rgba(220,250,255,0.28)';
    ctx.fill();
    ctx.strokeStyle = '#629299';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    inkCircle(ctx, 102, 318, 3.2, '#e0f7fa', '#629299', 1.2);

    // DIFF #7: Copper Watering Can at (178, 448)
    drawWateringCan(ctx, 178, 448, isVariant ? '#2b8a83' : '#df9d48', isVariant ? '#f2cf72' : '#9c5b22', isVariant ? -1 : 1, ink);

    // 7. Foreground Koi Pond & DIFF #9: Koi Fish & Lotus at (376, 476)
    wash(ctx, 367, 515, 184, 65, '#27302acc');
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(382, 502, 150, 54, 0, 0, Math.PI * 2);
    const coping = ctx.createLinearGradient(382, 448, 382, 556);
    for (const [t, c] of [[0,'#ffffe1'],[.2,'#a58869'],[.62,'#e1d6b6'],[.91,'#fff8d9'],[1,'#85745a']]) coping.addColorStop(t, c);
    ctx.fillStyle = coping;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(382, 502, 136, 43, 0, 0, Math.PI * 2);
    ctx.clip();
    drawWaterSurface(ctx, 240, 456, 286, 96, '#2ea1a8', '#166673', 'rgba(218,252,255,0.35)', 325);
    wash(ctx, 340, 479, 100, 26, '#bbffea6e');
    for (const [x, y] of [[286,501],[446,516],[392,487]]) {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(x, y, 22 + i * 8, 7 + i * 4, -.08, .36, Math.PI * 1.8);
        ctx.strokeStyle = i === 1 ? '#c5fff790' : '#84eee46b';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    const drawPad = (px, py, pr, a0) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.arc(px, py, pr, a0 + 0.3, a0 + Math.PI * 2 - 0.3);
      ctx.closePath();
      const lily = ctx.createLinearGradient(px, py - pr, px, py + pr);
      lily.addColorStop(0, '#a2d969');
      lily.addColorStop(.35, '#4da766');
      lily.addColorStop(1, '#196052');
      ctx.fillStyle = lily;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };
    drawPad(292, 500, 17, 0.4);
    drawPad(458, 508, 19, 2.2);
    drawPad(326, 528, 15, 1.3);
    drawPad(432, 478, 14, 3.8);
    drawPad(360, 482, 13, 0.8);
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(360 + Math.cos(a) * 5, 477 + Math.sin(a) * 3.5, 4.5, 2.8, a, 0, Math.PI * 2);
      ctx.fillStyle = isVariant ? '#ffe052' : '#f78cb8';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    inkCircle(ctx, 360, 477, 2.5, isVariant ? '#d96926' : '#ffe46b', null, 0);
    drawKoiFish(ctx, 390, 486, isVariant ? '#fff9e6' : '#f25729', isVariant ? '#f2b830' : '#fff6e8', isVariant ? '#2b5ea8' : '#261e1a', isVariant ? -1 : 1, ink);
    ctx.restore();

    // DIFF #10: Glazed Seedling Pot shifted at (86, 514)
    drawCeramicPot(ctx, isVariant ? 98 : 74, 528, 22, 20, isVariant ? '#38859c' : '#c96843', isVariant ? '#6bc2d6' : '#e3875f', ink);
    drawFoliageCluster(ctx, isVariant ? 98 : 74, 502, 12, 9, ['#1d5432', '#3a8f54', '#72c478'], 333, ink);

    drawFoliageCluster(ctx, 34, 542, 40, 32, ['#143d25', '#286b40', '#58ad68'], 340, ink);
    drawFoliageCluster(ctx, 560, 542, 44, 34, ['#143d25', '#286b40', '#58ad68'], 341, ink);

    sunDust(ctx, 503, 20, -215, 465, 38, 355);
    wash(ctx, 294, 357, 66, 12, '#cafbff5e');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, P.vignette);
  },
};
