// Chapter I: Sunlit Bookshop Mezzanine — 6 art-integrated differences.
// Warm honey-oak bookcases, stained-glass transom, reading table, globe, and tabby cat.

import {
  applyPaperFinish,
  drawBookRow,
  drawBrassLantern,
  drawCeramicPot,
  drawFoliageCluster,
  drawStar,
  drawSunbeam,
  drawWarmGlow,
  drawWoodPlank,
  inkRect,
  roundedRectPath,
  verticalGrad,
} from '../artKit.js';
import { PALETTE, PLATE_H, PLATE_W } from '../config.js';

export const BOOKSHOP_SCENE = {
  id: 'bookshop',
  roman: 'I',
  title: 'Sunlit Bookshop Mezzanine',
  subtitle: 'Warm oak shelves, stained-glass sunbeams, and a sleepy guardian.',
  timeLimit: 105,
  paletteAccent: '#e8b35a',
  diffs: [
    { id: 'transom-medallion', name: 'Stained-Glass Sunburst', x: 300, y: 84, r: 34, hint: 'Check the stained-glass transom medallion.' },
    { id: 'clock-hands', name: 'Brass Wall Clock', x: 492, y: 156, r: 32, hint: 'Compare the brass wall clock on the right.' },
    { id: 'emerald-tome', name: 'Leaning Tome & Ribbon', x: 112, y: 324, r: 38, hint: 'Inspect the middle shelf on the left bookcase.' },
    { id: 'porcelain-teapot', name: 'Porcelain Teapot', x: 318, y: 422, r: 34, hint: 'Look closely at the teapot on the reading table.' },
    { id: 'antique-globe', name: 'Terrestrial Globe', x: 486, y: 382, r: 36, hint: 'Study the antique globe on the right stand.' },
    { id: 'tabby-cat', name: 'Tabby Cat Collar & Tail', x: 156, y: 498, r: 38, hint: 'Look at the sleeping tabby cat on the cushion.' },
  ],
  render(ctx, isVariant) {
    const ink = PALETTE.inkWarm;

    // 1. Warm paneled interior wall background
    verticalGrad(ctx, 0, 0, PLATE_W, PLATE_H, [
      [0, '#4c3222'],
      [0.42, '#3d271a'],
      [0.72, '#2d1c13'],
      [1, '#23150e'],
    ]);

    // Recessed plaster wall alcove behind central arch & shelves
    verticalGrad(ctx, 184, 24, 232, 344, [
      [0, '#f0d8ab'],
      [0.55, '#dfc08b'],
      [1, '#b9935f'],
    ]);
    // Subtle wainscoting panel lines on the back alcove
    ctx.strokeStyle = 'rgba(72, 46, 26, 0.25)';
    ctx.lineWidth = 1.2;
    for (let x = 200; x <= 400; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 152);
      ctx.lineTo(x, 360);
      ctx.stroke();
    }

    // 2. Arched Stained-Glass Transom Window (centered at x=300, y=84)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 134, 98, Math.PI, 0, false);
    ctx.lineTo(398, 154);
    ctx.lineTo(202, 154);
    ctx.closePath();
    const skyGrad = ctx.createRadialGradient(300, 84, 12, 300, 124, 108);
    skyGrad.addColorStop(0, '#fff4cb');
    skyGrad.addColorStop(0.55, '#f2ca78');
    skyGrad.addColorStop(1, '#79a8b8');
    ctx.fillStyle = skyGrad;
    ctx.fill();
    ctx.clip();

    // Stained-glass mosaic radial segments
    const paneColors = ['#e8a64d', '#6ca49a', '#d77858', '#f0c869', '#5a8ea3', '#d77858', '#6ca49a', '#e8a64d'];
    for (let i = 0; i < 8; i++) {
      const a0 = Math.PI + (i / 8) * Math.PI;
      const a1 = Math.PI + ((i + 1) / 8) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(300, 134);
      ctx.arc(300, 134, 98, a0, a1);
      ctx.closePath();
      ctx.fillStyle = paneColors[i];
      ctx.globalAlpha = 0.55;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#332218';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
    // Inner decorative glass ring
    ctx.beginPath();
    ctx.arc(300, 134, 64, Math.PI, 0, false);
    ctx.strokeStyle = '#332218';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();

    // Transom wooden arch casing
    ctx.beginPath();
    ctx.arc(300, 134, 100, Math.PI, 0, false);
    ctx.lineTo(400, 154);
    ctx.lineTo(200, 154);
    ctx.closePath();
    ctx.strokeStyle = '#2d1c12';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = '#c99848';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // DIFF #1: Central Stained-Glass Medallion at (300, 84), r=34
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 84, 24, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#2b5ea8' : '#e69b2e';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    if (isVariant) {
      // Sapphire 8-point compass star with pale cyan center
      drawStar(ctx, 300, 84, 8, 20, 8, '#9be0ff', ink, 1.3);
      ctx.beginPath();
      ctx.arc(300, 84, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff5d6';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else {
      // Warm amber sunburst medallion with terracotta core
      drawStar(ctx, 300, 84, 12, 20, 12, '#ffe17a', ink, 1.2);
      ctx.beginPath();
      ctx.arc(300, 84, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#d65c36';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    ctx.restore();

    // Volumetric afternoon sunbeams streaming from transom (identical on both plates)
    drawSunbeam(ctx, 275, 148, 225, 480, 74, 175, 'rgba(255, 232, 168, 0.16)');
    drawSunbeam(ctx, 330, 148, 390, 480, 68, 165, 'rgba(255, 224, 152, 0.14)');

    // 3. Mezzanine Balcony Rail & Corbels (y = 152..182)
    drawWoodPlank(ctx, 0, 154, PLATE_W, 13, '#845433', '#5a361f', 101, ink);
    drawWoodPlank(ctx, 0, 167, PLATE_W, 7, '#643d24', '#422615', 102, ink);

    // Ornate wrought-brass balusters along center balcony
    for (let x = 206; x <= 394; x += 22) {
      inkRect(ctx, x - 2.5, 168, 5, 32, '#c89746', ink, 1.1, 1);
      ctx.beginPath();
      ctx.arc(x, 184, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#e5bd6a';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    drawWoodPlank(ctx, 194, 198, 212, 10, '#7c4e2f', '#52301b', 103, ink);

    // Hanging potted ivy on upper balcony edge
    drawCeramicPot(ctx, 224, 155, 28, 22, '#c76843', '#df845c', ink);
    drawFoliageCluster(ctx, 224, 128, 22, 16, ['#1f4d31', '#387d4b', '#6cb269'], 104, ink);
    drawCeramicPot(ctx, 376, 155, 28, 22, '#4a7f7d', '#6ca49f', ink);
    drawFoliageCluster(ctx, 376, 128, 22, 16, ['#1f4d31', '#3d8651', '#78bc72'], 105, ink);

    // 4. Floor-to-Ceiling Oak Bookcases (Left x=14..194, Right x=406..586)
    const drawBookcase = (bx, side) => {
      // Outer oak cabinet frame
      inkRect(ctx, bx, 20, 180, 444, '#3b2416', ink, 2, 3);
      drawWoodPlank(ctx, bx, 16, 180, 14, '#8d5b37', '#5f3a21', 110 + side, ink);
      drawWoodPlank(ctx, bx, 30, 11, 434, '#794b2d', '#4f2f1a', 112 + side, ink);
      drawWoodPlank(ctx, bx + 169, 30, 11, 434, '#794b2d', '#4f2f1a', 114 + side, ink);

      const shelfYs = [110, 192, 272, 352, 432];
      for (let i = 0; i < shelfYs.length; i++) {
        const sy = shelfYs[i];
        // Recessed dark shelf back shadow
        ctx.fillStyle = 'rgba(18, 10, 6, 0.42)';
        ctx.fillRect(bx + 11, sy - 68, 158, 16);
        drawWoodPlank(ctx, bx + 8, sy, 164, 11, '#8b5936', '#5c381f', 120 + side * 10 + i, ink);
      }
    };
    drawBookcase(14, 0);
    drawBookcase(406, 1);

    // Populate Left Bookcase Shelves
    // Shelf 1 (top left y=40..110)
    drawBookRow(ctx, 28, 42, 68, [
      { w: 16, h: 56, color: '#9c3b34', highlight: '#bd524a', shade: '#6b2520' },
      { w: 14, h: 50, color: '#395f75', highlight: '#527e96', shade: '#243f4f' },
      { w: 19, h: 60, color: '#c48d3b', highlight: '#dfb05d', shade: '#8a5f22' },
      { w: 13, h: 48, color: '#436947', highlight: '#5d8a62', shade: '#29452c' },
      { w: 17, h: 58, color: '#783c54', highlight: '#995470', shade: '#522537' },
      { w: 15, h: 52, color: '#a86432', highlight: '#c98049', shade: '#73411d' },
      { w: 16, h: 55, color: '#2f5759', highlight: '#45787a', shade: '#1d393b' },
      { w: 18, h: 46, color: '#b5493a', highlight: '#d46657', shade: '#7a2d22', tilt: -0.14 },
    ], ink);

    // Shelf 2 (y=122..192)
    drawBookRow(ctx, 28, 124, 68, [
      { w: 18, h: 56, color: '#3a5778', highlight: '#53769e', shade: '#243952' },
      { w: 15, h: 61, color: '#9c492e', highlight: '#bf6547', shade: '#6b2f1b' },
      { w: 14, h: 50, color: '#587043', highlight: '#76945b', shade: '#394a2a' },
      { w: 20, h: 58, color: '#6b3648', highlight: '#8c4c62', shade: '#47212e' },
      { w: 13, h: 47, color: '#c99844', highlight: '#e3b868', shade: '#8f6928' },
      { w: 16, h: 54, color: '#3d6660', highlight: '#588a82', shade: '#25423e' },
      { w: 17, h: 59, color: '#8f3a34', highlight: '#b3524b', shade: '#5e231e' },
      { w: 16, h: 51, color: '#594870', highlight: '#786394', shade: '#392d4a' },
    ], ink);

    // Shelf 3 (y=204..272)
    drawBookRow(ctx, 28, 206, 66, [
      { w: 15, h: 54, color: '#a65332', highlight: '#c9714d', shade: '#70351d' },
      { w: 19, h: 59, color: '#3b6451', highlight: '#558770', shade: '#244234' },
      { w: 14, h: 49, color: '#bd8d3e', highlight: '#dbad5c', shade: '#825e23' },
      { w: 16, h: 56, color: '#783440', highlight: '#9c4b59', shade: '#4f1e27' },
      { w: 18, h: 52, color: '#3d5873', highlight: '#577796', shade: '#26394d' },
      { w: 15, h: 58, color: '#8f6234', highlight: '#b07e4a', shade: '#5e3e1e' },
      { w: 14, h: 48, color: '#4d6f49', highlight: '#6a9165', shade: '#30472d' },
    ], ink);

    // Shelf 4 (y=284..352) — Contains DIFF #3 at (112, 312), r=34!
    drawBookRow(ctx, 28, 286, 66, [
      { w: 16, h: 55, color: '#7c432e', highlight: '#9e5c44', shade: '#522a1b' },
      { w: 15, h: 49, color: '#3b5875', highlight: '#55789c', shade: '#25384d' },
      { w: 18, h: 58, color: '#b8883b', highlight: '#d6a95a', shade: '#805c22' },
    ], ink);

    // DIFF #3: Leaning Emerald Leather Tome + Gold Ribbon Bookmark vs Crimson Tome with Brass Clasp
    ctx.save();
    const tomeX = 97;
    const tomeY = 289;
    if (isVariant) {
      // Variant: upright crimson burgundy folio with silver clasp & no trailing ribbon
      drawBookRow(ctx, tomeX, 286, 66, [
        { w: 28, h: 60, color: '#a82234', highlight: '#d43f53', shade: '#6e121e', band: '#dce6f2', tilt: 0 },
      ], ink);
      // Small ivory label plaque on spine
      inkRect(ctx, tomeX + 5, tomeY + 18, 18, 14, '#f5e8cc', ink, 1.1, 2);
      ctx.fillStyle = '#a82234';
      ctx.fillRect(tomeX + 9, tomeY + 23, 10, 3);
    } else {
      // Original: tilted lush emerald-green leather tome with trailing gold ribbon bookmark
      drawBookRow(ctx, tomeX, 286, 66, [
        {
          w: 28,
          h: 60,
          color: '#1e7850',
          highlight: '#36a674',
          shade: '#124a31',
          band: '#f2ca63',
          tilt: 0.16,
          ribbon: '#f5c542',
        },
      ], ink);
      // Small brass medallion on emerald spine
      ctx.beginPath();
      ctx.arc(tomeX + 18, tomeY + 28, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#f2ca63';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();

    drawBookRow(ctx, 136, 286, 66, [
      { w: 15, h: 52, color: '#61436e', highlight: '#825d91', shade: '#3d2847' },
      { w: 17, h: 57, color: '#9c4b32', highlight: '#bd654a', shade: '#692f1d' },
    ], ink);

    // Shelf 5 (lower left y=364..432): stacked horizontal folio books + brass bookend
    inkRect(ctx, 30, 412, 68, 19, '#7a3330', ink, 1.3, 2);
    inkRect(ctx, 34, 395, 62, 17, '#345d5e', ink, 1.3, 2);
    inkRect(ctx, 38, 380, 54, 15, '#b8873c', ink, 1.3, 2);
    drawBookRow(ctx, 112, 366, 66, [
      { w: 16, h: 55, color: '#3d5873', highlight: '#5a7a9c', shade: '#24374a' },
      { w: 17, h: 60, color: '#8f3932', highlight: '#b0514a', shade: '#5e211c' },
      { w: 15, h: 50, color: '#496e4c', highlight: '#659168', shade: '#2d472f' },
    ], ink);

    // Populate Right Bookcase Shelves
    // Upper-right top shelf (y=40..110)
    drawBookRow(ctx, 420, 42, 68, [
      { w: 16, h: 56, color: '#466b52', highlight: '#618f70', shade: '#2c4734' },
      { w: 18, h: 60, color: '#a84434', highlight: '#c9604f', shade: '#70291e' },
      { w: 15, h: 50, color: '#c4933f', highlight: '#e0b360', shade: '#876325' },
      { w: 17, h: 58, color: '#395575', highlight: '#52749c', shade: '#23364d' },
      { w: 14, h: 47, color: '#783b56', highlight: '#995372', shade: '#4f2337' },
      { w: 19, h: 55, color: '#8c5a30', highlight: '#ad7647', shade: '#5c391c' },
      { w: 16, h: 52, color: '#325b5e', highlight: '#4b7d80', shade: '#1e3b3d' },
      { w: 16, h: 57, color: '#9e4d30', highlight: '#bf6849', shade: '#6b311d' },
    ], ink);

    // Right Shelf 2 (y=122..192) — Framed niche with DIFF #2: Ornate Brass Wall Clock at (492, 156), r=32!
    drawBookRow(ctx, 420, 124, 68, [
      { w: 15, h: 55, color: '#753944', highlight: '#96515e', shade: '#4d222a' },
      { w: 16, h: 50, color: '#3c5d73', highlight: '#567e99', shade: '#253c4d' },
    ], ink);
    drawBookRow(ctx, 536, 124, 68, [
      { w: 16, h: 52, color: '#476b4c', highlight: '#638f69', shade: '#2d4730' },
      { w: 16, h: 58, color: '#a85a32', highlight: '#c9764b', shade: '#703a1e' },
    ], ink);

    // DIFF #2: Brass Mantle/Wall Clock at (492, 156), r=32
    ctx.save();
    // Wooden mantle clock arch housing
    ctx.beginPath();
    ctx.arc(492, 152, 24, Math.PI, 0, false);
    ctx.lineTo(516, 188);
    ctx.lineTo(468, 188);
    ctx.closePath();
    ctx.fillStyle = '#5c351d';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Brass bezel & cream enamel face
    ctx.beginPath();
    ctx.arc(492, 156, 19, 0, Math.PI * 2);
    ctx.fillStyle = '#d9ac52';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(492, 156, 15.5, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#dce8f2' : '#fcf1d4';
    ctx.fill();
    ctx.strokeStyle = '#735022';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Hour tick marks
    for (let h = 0; h < 12; h++) {
      const ang = (h / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(492 + Math.cos(ang) * 11.5, 156 + Math.sin(ang) * 11.5);
      ctx.lineTo(492 + Math.cos(ang) * 14, 156 + Math.sin(ang) * 14);
      ctx.strokeStyle = ink;
      ctx.lineWidth = h % 3 === 0 ? 1.7 : 0.9;
      ctx.stroke();
    }

    // Clock hands: Original 2:50 vs Variant 8:10 + crimson second hand
    ctx.strokeStyle = ink;
    ctx.lineCap = 'round';
    if (isVariant) {
      // 8:10
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(492, 156);
      ctx.lineTo(492 - 8.5, 156 + 4.5);
      ctx.stroke();
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(492, 156);
      ctx.lineTo(492 + 11.5, 156 - 5.5);
      ctx.stroke();
      // Crimson counterweight hand pointing down
      ctx.strokeStyle = '#c42b2b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(492, 156);
      ctx.lineTo(492, 156 + 13);
      ctx.stroke();
    } else {
      // 2:50
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(492, 156);
      ctx.lineTo(492 + 8.5, 156 - 4.5);
      ctx.stroke();
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(492, 156);
      ctx.lineTo(492 - 11.5, 156 - 6.5);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(492, 156, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = '#c42b2b';
    ctx.fill();
    ctx.restore();

    // Right Shelf 3 (y=204..272)
    drawBookRow(ctx, 420, 206, 66, [
      { w: 17, h: 56, color: '#9c3e32', highlight: '#bd574a', shade: '#69261d' },
      { w: 15, h: 52, color: '#395a73', highlight: '#527996', shade: '#233a4d' },
      { w: 18, h: 59, color: '#bd8a3a', highlight: '#dbab5a', shade: '#825c21' },
      { w: 16, h: 48, color: '#456b4f', highlight: '#5f8f6b', shade: '#2a4531' },
      { w: 14, h: 54, color: '#753953', highlight: '#96516f', shade: '#4d2235' },
      { w: 19, h: 57, color: '#335d61', highlight: '#4c8085', shade: '#1f3d40' },
      { w: 16, h: 51, color: '#a86032', highlight: '#c97c4b', shade: '#703d1d' },
      { w: 17, h: 56, color: '#5b456e', highlight: '#7a6091', shade: '#3a2b47' },
    ], ink);

    // Right Shelf 4 (y=284..352)
    drawBookRow(ctx, 420, 286, 66, [
      { w: 16, h: 52, color: '#537044', highlight: '#70945d', shade: '#354a2a' },
      { w: 18, h: 58, color: '#8f3a35', highlight: '#b0534d', shade: '#5e221e' },
      { w: 15, h: 49, color: '#3a5773', highlight: '#547799', shade: '#24384d' },
      { w: 17, h: 56, color: '#c29240', highlight: '#deb160', shade: '#856225' },
      { w: 16, h: 54, color: '#6b364a', highlight: '#8c4d65', shade: '#45202e' },
      { w: 18, h: 50, color: '#35615c', highlight: '#4e857e', shade: '#203f3c' },
    ], ink);

    // 5. Rolling Brass Library Ladder leaning on left bookcase (x=152..182, outside all diff circles)
    ctx.save();
    ctx.strokeStyle = '#332014';
    ctx.lineWidth = 4;
    // Top brass rail bar
    ctx.beginPath();
    ctx.moveTo(16, 114);
    ctx.lineTo(192, 114);
    ctx.strokeStyle = '#d4a64c';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Ladder side rails
    const drawRail = (xTop, xBot) => {
      ctx.beginPath();
      ctx.moveTo(xTop, 114);
      ctx.lineTo(xBot, 466);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 8.5;
      ctx.stroke();
      ctx.strokeStyle = '#a36b3d';
      ctx.lineWidth = 5.5;
      ctx.stroke();
    };
    drawRail(160, 178);
    drawRail(186, 206);
    for (let step = 0; step < 8; step++) {
      const t = (step + 0.8) / 8.6;
      const rx1 = 160 + (178 - 160) * t;
      const rx2 = 186 + (206 - 186) * t;
      const ry = 114 + (466 - 114) * t;
      ctx.beginPath();
      ctx.moveTo(rx1, ry);
      ctx.lineTo(rx2, ry);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5.5;
      ctx.stroke();
      ctx.strokeStyle = '#c98c55';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();

    // 6. Hanging Brass Pendant Lamps in center alcove
    ctx.strokeStyle = '#3a2617';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, 206);
    ctx.lineTo(250, 260);
    ctx.moveTo(350, 206);
    ctx.lineTo(350, 260);
    ctx.stroke();
    drawBrassLantern(ctx, 250, 272, 0.92, true, '#ffe394', ink);
    drawBrassLantern(ctx, 350, 272, 0.92, true, '#ffe394', ink);

    // Framed watercolor botanical print on center back wall + miniature flanking etchings
    inkRect(ctx, 268, 224, 64, 78, '#7a4d2c', ink, 1.8, 2);
    inkRect(ctx, 274, 230, 52, 66, '#f5e8cc', ink, 1, 1);
    drawFoliageCluster(ctx, 300, 264, 18, 20, ['#2a5e3c', '#458a57', '#79ba77'], 160, ink);
    ctx.strokeStyle = '#5c4028';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(300, 286);
    ctx.lineTo(300, 250);
    ctx.stroke();

    // Small gilt oval portrait frames flanking the lamps
    for (const fx of [218, 382]) {
      ctx.beginPath();
      ctx.ellipse(fx, 252, 12, 16, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#c49642';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(fx, 252, 8.5, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#efe0be';
      ctx.fill();
      ctx.fillStyle = '#6c5340';
      ctx.beginPath();
      ctx.arc(fx, 249, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(fx, 259, 5.5, Math.PI, 0, false);
      ctx.fill();
    }

    // Cozy wall-mounted wainscot bookshop cabinet beneath alcove (y=320..428)
    drawWoodPlank(ctx, 198, 326, 204, 10, '#855331', '#57331c', 162, ink);
    inkRect(ctx, 204, 336, 192, 92, '#4a2d1b', ink, 1.5, 2);
    for (const px of [214, 276, 338]) {
      inkRect(ctx, px, 346, 50, 72, '#5e3a23', '#361f12', 1.4, 2);
      inkRect(ctx, px + 5, 351, 40, 62, '#6c442a', '#8c5c3a', 1, 1);
    }
    // Small brass candlesticks & stacked antique atlas on credenza ledge
    inkRect(ctx, 214, 314, 38, 12, '#7d3036', ink, 1.1, 1.5);
    inkRect(ctx, 218, 304, 30, 10, '#2f5c57', ink, 1.1, 1.5);
    inkRect(ctx, 354, 312, 34, 14, '#395575', ink, 1.1, 1.5);

    // 7. Rich Hardwood Herringbone/Plank Floor & Persian Rug (y = 456..588)
    for (let row = 0; row < 6; row++) {
      const fy = 456 + row * 22;
      drawWoodPlank(ctx, 0, fy, PLATE_W, 22, row % 2 ? '#6e4429' : '#633c23', '#492b18', 170 + row, ink);
    }

    // Woven Burgundy & Gold Persian Rug in foreground
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(86, 474);
    ctx.lineTo(514, 474);
    ctx.lineTo(558, 578);
    ctx.lineTo(42, 578);
    ctx.closePath();
    ctx.fillStyle = '#752527';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Gold rug inner border
    ctx.beginPath();
    ctx.moveTo(106, 484);
    ctx.lineTo(494, 484);
    ctx.lineTo(532, 568);
    ctx.lineTo(68, 568);
    ctx.closePath();
    ctx.strokeStyle = '#d9a952';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = '#2d5c57';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Center diamond medallion & inner woven star motif on Persian rug
    ctx.beginPath();
    ctx.moveTo(300, 496);
    ctx.lineTo(364, 526);
    ctx.lineTo(300, 556);
    ctx.lineTo(236, 526);
    ctx.closePath();
    ctx.fillStyle = '#2a5652';
    ctx.fill();
    ctx.strokeStyle = '#e5be6a';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawStar(ctx, 300, 526, 8, 18, 8, '#c74838', '#f2cf78', 1.1);

    // Woven ivory fringe tassels along left & right rug borders
    ctx.strokeStyle = '#e8d8b5';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const lx = 86 + (42 - 86) * t;
      const rx = 514 + (558 - 514) * t;
      const ty = 476 + t * 100;
      ctx.beginPath();
      ctx.moveTo(lx, ty);
      ctx.lineTo(lx - 8, ty);
      ctx.moveTo(rx, ty);
      ctx.lineTo(rx + 8, ty);
      ctx.stroke();
    }
    ctx.restore();

    // 8. Mahogany Reading Table (center x=202..418, y=428..524)
    // Table shadow on rug
    ctx.fillStyle = 'rgba(20, 10, 6, 0.34)';
    ctx.beginPath();
    ctx.ellipse(310, 522, 118, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Turned mahogany table legs
    drawWoodPlank(ctx, 224, 456, 13, 66, '#5c341d', '#381e10', 180, ink);
    drawWoodPlank(ctx, 384, 456, 13, 66, '#5c341d', '#381e10', 181, ink);
    // Table apron & top
    drawWoodPlank(ctx, 214, 444, 192, 16, '#693c21', '#452614', 182, ink);
    drawWoodPlank(ctx, 200, 430, 220, 16, '#965c36', '#693d21', 183, ink);

    // Open Illuminated Folio Book on left side of reading table
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(212, 434);
    ctx.quadraticCurveTo(238, 420, 256, 434);
    ctx.quadraticCurveTo(274, 420, 294, 434);
    ctx.lineTo(290, 444);
    ctx.lineTo(216, 444);
    ctx.closePath();
    ctx.fillStyle = '#f8eed5';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Illuminated crimson drop-cap & text lines
    ctx.fillStyle = '#b53a2e';
    ctx.fillRect(223, 429, 7, 7);
    ctx.strokeStyle = '#735a42';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(234, 430 + i * 3.5);
      ctx.lineTo(250, 430 + i * 3.5);
      ctx.moveTo(262, 430 + i * 3.5);
      ctx.lineTo(284, 430 + i * 3.5);
      ctx.stroke();
    }
    ctx.restore();

    // Porcelain Teacup & Saucer on right side of reading table (identical on both)
    ctx.beginPath();
    ctx.ellipse(384, 432, 15, 4.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e8dfd0';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(384, 425, 8.5, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#f8f2e4';
    ctx.fill();
    ctx.stroke();

    // DIFF #4: Porcelain Teapot on Reading Table at (318, 422), r=34
    ctx.save();
    const tpX = 318;
    const tpY = 422;
    ctx.translate(tpX, tpY);
    if (isVariant) {
      // Variant: Mirror spout/handle direction & swap motif to warm terracotta/gold stripes!
      ctx.scale(-1, 1);
    }
    // Spout (points right on Original, left on Variant)
    ctx.beginPath();
    ctx.moveTo(12, 2);
    ctx.quadraticCurveTo(23, -1, 26, -12);
    ctx.lineTo(22, -13);
    ctx.quadraticCurveTo(18, -5, 11, -3);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#d96f43' : '#f4efe3';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Curved handle
    ctx.beginPath();
    ctx.arc(-15, -1, 8.5, Math.PI * 0.55, Math.PI * 1.45, false);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.2;
    ctx.stroke();
    ctx.strokeStyle = isVariant ? '#d96f43' : '#3a6b9c';
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Teapot round belly
    ctx.beginPath();
    ctx.ellipse(0, 0, 15.5, 13.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#f5d2a4' : '#f8f4e8';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Decorative belly band
    if (isVariant) {
      ctx.fillStyle = '#c74a2e';
      ctx.fillRect(-13.5, -3.5, 27, 6.5);
      ctx.fillStyle = '#f5d06e';
      ctx.fillRect(-12, -1, 24, 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#336599';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#9ac8eb';
      ctx.fill();
    }

    // Domed lid + knob
    ctx.beginPath();
    ctx.ellipse(0, -12, 9.5, 4, 0, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#c74a2e' : '#336599';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -17, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = '#f2c962';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 9. Pedestal Side Table & DIFF #5: Antique Terrestrial Globe at (486, 382), r=36
    // Side pedestal stand (below globe, identical on both)
    drawWoodPlank(ctx, 456, 418, 60, 9, '#855331', '#54321c', 190, ink);
    drawWoodPlank(ctx, 480, 427, 12, 68, '#663d22', '#422514', 191, ink);
    inkRect(ctx, 462, 492, 48, 10, '#59341d', ink, 1.5, 3);

    ctx.save();
    ctx.translate(486, 382);
    // Brass pedestal foot of globe
    inkRect(ctx, -16, 26, 32, 6, '#c4923f', ink, 1.2, 2);
    inkRect(ctx, -4, 18, 8, 9, '#a6762c', ink, 1.2, 1);

    // Tilted meridian ring & globe sphere (+24 deg original vs -24 deg variant + jade ocean tint!)
    ctx.rotate(isVariant ? -0.42 : 0.42);

    // Brass meridian arc
    ctx.beginPath();
    ctx.arc(0, -2, 24.5, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.6;
    ctx.stroke();
    ctx.strokeStyle = '#e8bf66';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Globe sphere
    ctx.beginPath();
    ctx.arc(0, -2, 20.5, 0, Math.PI * 2);
    const gGrad = ctx.createRadialGradient(-6, -8, 3, 0, -2, 21);
    if (isVariant) {
      gGrad.addColorStop(0, '#9be3d2');
      gGrad.addColorStop(0.7, '#347d78');
      gGrad.addColorStop(1, '#1d4a48');
    } else {
      gGrad.addColorStop(0, '#fff2cb');
      gGrad.addColorStop(0.7, '#d9b575');
      gGrad.addColorStop(1, '#9c7842');
    }
    ctx.fillStyle = gGrad;
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Painted vintage continents
    ctx.fillStyle = isVariant ? '#d6a456' : '#588255';
    ctx.beginPath();
    ctx.ellipse(-7, -7, 9, 6, 0.3, 0, Math.PI * 2);
    ctx.ellipse(8, 2, 10, 7, -0.4, 0, Math.PI * 2);
    ctx.ellipse(-4, 11, 7, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();
    // Latitude / longitude brass grid
    ctx.strokeStyle = 'rgba(42, 29, 23, 0.28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-21, -2);
    ctx.lineTo(21, -2);
    ctx.moveTo(0, -23);
    ctx.lineTo(0, 19);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(0, -2, 20.5, 0, Math.PI * 2);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Top axis brass finial knob
    ctx.beginPath();
    ctx.arc(0, -24.5, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#f2cf7e';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 10. Velvet Floor Cushion & DIFF #6: Sleeping Ginger Tabby Cat at (156, 498), r=38
    ctx.save();
    // Velvet cushion base (identical outside diff core)
    ctx.beginPath();
    ctx.ellipse(156, 514, 48, 19, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#315463';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(156, 509, 44, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#426e80';
    ctx.fill();
    ctx.strokeStyle = '#d9b15f';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Curled ginger tabby cat body
    ctx.beginPath();
    ctx.ellipse(152, 500, 24, 15, -0.06, 0, Math.PI * 2);
    ctx.fillStyle = '#df8642';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Tabby back stripes
    ctx.strokeStyle = '#99471b';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let s = -10; s <= 6; s += 7) {
      ctx.beginPath();
      ctx.moveTo(148 + s, 487);
      ctx.quadraticCurveTo(146 + s, 496, 150 + s, 504);
      ctx.stroke();
    }

    // Cat head & pointed ears
    ctx.beginPath();
    ctx.arc(172, 495, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = '#e8954f';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Left & right ears
    ctx.beginPath();
    ctx.moveTo(164, 486);
    ctx.lineTo(162, 476);
    ctx.lineTo(171, 483);
    ctx.closePath();
    ctx.moveTo(175, 484);
    ctx.lineTo(182, 475);
    ctx.lineTo(183, 487);
    ctx.closePath();
    ctx.fillStyle = '#e8954f';
    ctx.fill();
    ctx.stroke();

    // Sleeping contented eyes & tiny pink nose
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(169, 495, 2.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(177, 495, 2.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = '#d46c6a';
    ctx.beginPath();
    ctx.arc(173.5, 498.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // DIFF #6 features strictly inside r=38 around (156, 498):
    // Collar + Bowtie vs Gold Bell AND Tail curl up vs tucked low!
    if (isVariant) {
      // Variant: Emerald ribbon bowtie collar + curly raised tail with cream tip
      ctx.strokeStyle = '#1b8a5a';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(163, 504);
      ctx.quadraticCurveTo(172, 508, 180, 503);
      ctx.stroke();
      // Emerald bowtie
      ctx.fillStyle = '#29bd7c';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(172, 507);
      ctx.lineTo(164, 503);
      ctx.lineTo(164, 511);
      ctx.closePath();
      ctx.moveTo(172, 507);
      ctx.lineTo(180, 503);
      ctx.lineTo(180, 511);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tail curled UP into a lofty hook on the left
      ctx.beginPath();
      ctx.moveTo(134, 498);
      ctx.bezierCurveTo(123, 492, 125, 474, 139, 476);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 8.5;
      ctx.stroke();
      ctx.strokeStyle = '#e8954f';
      ctx.lineWidth = 5.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(139, 476, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = '#fff1d4';
      ctx.fill();
    } else {
      // Original: Crimson collar + golden jingle bell + tail curled snugly along front
      ctx.strokeStyle = '#b82a2a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(163, 504);
      ctx.quadraticCurveTo(172, 508, 180, 503);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(172, 509, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd45e';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Tail wrapped smoothly along lower rim of cushion
      ctx.beginPath();
      ctx.moveTo(130, 504);
      ctx.bezierCurveTo(126, 518, 152, 520, 166, 514);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = '#d67838';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    ctx.restore();

    // Subtle warm foreground potted plant at lower-left corner for rich framing
    drawCeramicPot(ctx, 48, 542, 34, 30, '#b85c3b', '#d97a54', ink);
    drawFoliageCluster(ctx, 48, 500, 26, 22, ['#1c452b', '#337544', '#63ab62'], 198, ink);

    // Watercolor paper finish
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.085, 'rgba(26, 14, 7, 0.26)');
  },
};
