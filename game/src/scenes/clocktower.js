// Chapter V: Alpine Clocktower Market — 10 art-integrated differences.
// Snow-dusted alpine dusk peaks, gilded town clocktower, festive market stalls, vintage tram & balloon.

import {
  applyPaperFinish,
  drawFabricAwning,
  drawRoofTiles,
  drawStar,
  drawStoneWall,
  drawWarmGlow,
  drawWoodPlank,
  inkRect,
  roundedRectPath,
  verticalGrad,
} from '../artKit.js';
import { PALETTE, PLATE_H, PLATE_W } from '../config.js';

export const CLOCKTOWER_SCENE = {
  id: 'clocktower',
  roman: 'V',
  title: 'Alpine Clocktower Market',
  subtitle: 'Festive lanterns, mountain peaks, and a bustling snow-dusted twilight plaza.',
  timeLimit: 140,
  paletteAccent: '#e87872',
  diffs: [
    { id: 'hot-air-balloon', name: 'Hot-Air Balloon', x: 124, y: 82, r: 34, hint: 'Compare the striped hot-air balloon over the left peaks.' },
    { id: 'clock-weathervane', name: 'Spire Weathervane', x: 300, y: 66, r: 30, hint: 'Check the gilded weathervane atop the clocktower spire.' },
    { id: 'clock-dial', name: 'Town Clock Dial', x: 300, y: 162, r: 34, hint: 'Read the illuminated time on the grand town clockface.' },
    { id: 'chalet-window', name: 'Chalet Attic Window', x: 492, y: 174, r: 32, hint: 'Compare the glowing dormer window on the right chalet.' },
    { id: 'festive-lantern', name: 'Plaza String Lantern', x: 204, y: 244, r: 32, hint: 'Look at the hanging lantern strung left of the clocktower.' },
    { id: 'alpine-tram', name: 'Vintage Alpine Tram', x: 94, y: 348, r: 36, hint: 'Inspect the mountain tram gliding along the left square.' },
    { id: 'spruce-topper', name: 'Festive Spruce Topper', x: 504, y: 316, r: 34, hint: 'Check the crown ornament atop the decorated spruce tree.' },
    { id: 'toy-stall', name: 'Toy Stall Display', x: 220, y: 392, r: 34, hint: 'Examine the canopy pennants and toy inside the left stall.' },
    { id: 'fountain-robin', name: 'Fountain Rim Finial', x: 356, y: 468, r: 34, hint: 'Look closely at the top of the snow-dusted plaza fountain.' },
    { id: 'cider-stall', name: 'Spiced Cider Counter', x: 496, y: 492, r: 36, hint: 'Inspect the mugs and hanging sign at the cider stall.' },
  ],
  render(ctx, isVariant) {
    const ink = PALETTE.inkSlate;

    // 1. Alpine Blue-Hour Twilight Sky with Rose Alpenglow Horizon
    verticalGrad(ctx, 0, 0, PLATE_W, 320, [
      [0, '#233059'],
      [0.42, '#4c5482'],
      [0.78, '#b57b8f'],
      [1, '#f2b89b'],
    ]);

    // Soft evening stars in upper sky (avoiding diff zones)
    ctx.fillStyle = '#fff3cf';
    for (const [sx, sy] of [[42, 34], [218, 28], [392, 36], [468, 48], [554, 30], [74, 118]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Jagged Snow-Capped Alpine Mountain Peaks
    const drawPeak = (pts, shade, snowPts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(snowPts[0][0], snowPts[0][1]);
      for (let i = 1; i < snowPts.length; i++) ctx.lineTo(snowPts[i][0], snowPts[i][1]);
      ctx.closePath();
      ctx.fillStyle = '#f8eef2';
      ctx.fill();
    };
    drawPeak([[0, 260], [82, 126], [198, 260]], '#56648a', [[82, 126], [56, 168], [86, 158], [108, 174]]);
    drawPeak([[140, 268], [244, 146], [358, 268]], '#49567a', [[244, 146], [220, 178], [246, 170], [272, 184]]);
    drawPeak([[364, 260], [478, 112], [600, 260]], '#526085', [[478, 112], [446, 156], [476, 146], [510, 162]]);

    // DIFF #1: Striped Hot-Air Balloon drifting over left alpine peaks at (124, 82), r=34
    ctx.save();
    ctx.translate(124, 82);
    // Wicker gondola basket + ropes
    ctx.strokeStyle = '#d4c3aa';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-6, 12);
    ctx.lineTo(-4, 21);
    ctx.moveTo(6, 12);
    ctx.lineTo(4, 21);
    ctx.stroke();
    inkRect(ctx, -6, 20, 12, 8, '#a66b38', ink, 1.2, 2);

    // Balloon envelope silhouette
    ctx.beginPath();
    ctx.arc(0, -6, 19, Math.PI * 0.85, Math.PI * 2.15, false);
    ctx.lineTo(8, 13);
    ctx.lineTo(-8, 13);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#2c6ec4' : '#d63e45';
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Vertical colored gores/panels: Crimson/Gold vs Cobalt/Mint-Cream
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

    // Small festive flag pennant on Variant balloon crown
    if (isVariant) {
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(0, -32);
      ctx.lineTo(12, -28.5);
      ctx.lineTo(0, -25);
      ctx.fillStyle = '#ffd452';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 3. Central Stone & Timber Town Clocktower (x=250..350, y=94..358)
    // Steep slate spire roof
    ctx.beginPath();
    ctx.moveTo(246, 132);
    ctx.lineTo(300, 82);
    ctx.lineTo(354, 132);
    ctx.closePath();
    ctx.fillStyle = '#36546b';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Snow trim on spire eaves
    ctx.strokeStyle = '#f8f5f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(246, 132);
    ctx.lineTo(354, 132);
    ctx.stroke();

    // DIFF #2: Clocktower Spire Weathervane at (300, 66), r=30
    ctx.save();
    ctx.strokeStyle = '#f2cc68';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(300, 84);
    ctx.lineTo(300, 50);
    ctx.stroke();
    if (isVariant) {
      // Variant: Arrow pointing LEFT + gilded crescent moon finial on top
      ctx.beginPath();
      ctx.moveTo(318, 66);
      ctx.lineTo(280, 66);
      ctx.strokeStyle = '#f5d273';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(276, 66);
      ctx.lineTo(288, 59);
      ctx.lineTo(288, 73);
      ctx.closePath();
      ctx.fillStyle = '#ff6b57';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      // Top star burst
      drawStar(ctx, 300, 51, 5, 7, 3, '#7ce6ff', ink, 0.9);
    } else {
      // Original: Arrow pointing RIGHT + classic gilded brass orb & pennant tail
      ctx.beginPath();
      ctx.moveTo(282, 66);
      ctx.lineTo(320, 66);
      ctx.strokeStyle = '#f5d273';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(324, 66);
      ctx.lineTo(312, 59);
      ctx.lineTo(312, 73);
      ctx.closePath();
      ctx.fillStyle = '#ffd45e';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(300, 52, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd45e';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Clocktower stone shaft
    drawStoneWall(ctx, 254, 132, 92, 224, ['#dfd2bc', '#cfc0a7', '#e8dcc8'], '#6e604e', 501, 10, 4);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(254, 132, 92, 224);
    // Stone archway at base of clocktower
    ctx.beginPath();
    ctx.arc(300, 326, 22, Math.PI, 0, false);
    ctx.lineTo(322, 356);
    ctx.lineTo(278, 356);
    ctx.closePath();
    ctx.fillStyle = '#2a2229';
    ctx.fill();
    ctx.stroke();

    // DIFF #3: Grand Illuminated Town Clock Face at (300, 162), r=34
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 162, 27, 0, Math.PI * 2);
    ctx.fillStyle = '#c4923b';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(300, 162, 22.5, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#d8ecff' : '#fff5d4';
    ctx.fill();
    ctx.strokeStyle = '#6e4e1e';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Hour dots
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(300 + Math.cos(a) * 18, 162 + Math.sin(a) * 18, i % 3 === 0 ? 2 : 1.1, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
    }
    if (isVariant) {
      // Variant: Cobalt lunar sub-dial at bottom + hands at 8:20!
      ctx.beginPath();
      ctx.arc(300, 172, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#2b5ca8';
      ctx.fill();
      ctx.strokeStyle = '#ffd45e';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.strokeStyle = '#1b2436';
      ctx.lineCap = 'round';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(300, 162);
      ctx.lineTo(288, 169);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(300, 162);
      ctx.lineTo(315, 170);
      ctx.stroke();
    } else {
      // Original: Golden sun emblem + hands at 4:05!
      ctx.beginPath();
      ctx.arc(300, 162, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#f2c14e';
      ctx.fill();
      ctx.strokeStyle = '#1b2436';
      ctx.lineCap = 'round';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(300, 162);
      ctx.lineTo(311, 169);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(300, 162);
      ctx.lineTo(308, 146);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Flanking Timber Alpine Chalets (Left x=14..188, Right x=412..588)
    // Left Chalet
    inkRect(ctx, 16, 212, 168, 148, '#e8d7b8', ink, 1.5);
    // Half-timbered dark beams
    ctx.strokeStyle = '#5c3923';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 214, 164, 144);
    ctx.beginPath();
    ctx.moveTo(100, 214);
    ctx.lineTo(100, 356);
    ctx.moveTo(18, 282);
    ctx.lineTo(182, 282);
    ctx.stroke();
    // Snow-laden chalet pitched roof
    ctx.beginPath();
    ctx.moveTo(4, 218);
    ctx.lineTo(100, 152);
    ctx.lineTo(196, 218);
    ctx.closePath();
    ctx.fillStyle = '#8c4435';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = '#faf4ee';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(6, 216);
    ctx.lineTo(100, 152);
    ctx.lineTo(194, 216);
    ctx.stroke();
    // Warm glowing chalet windows on left
    for (const wx of [44, 124]) {
      inkRect(ctx, wx, 234, 30, 34, '#ffda7d', ink, 1.4, 2);
      inkRect(ctx, wx - 8, 234, 8, 34, '#3a6e58', ink, 1);
      inkRect(ctx, wx + 30, 234, 8, 34, '#3a6e58', ink, 1);
    }

    // Right Chalet (x=414..586)
    inkRect(ctx, 416, 210, 168, 150, '#dfcaa4', ink, 1.5);
    ctx.strokeStyle = '#5c3923';
    ctx.lineWidth = 4;
    ctx.strokeRect(418, 212, 164, 146);
    ctx.beginPath();
    ctx.moveTo(418, 280);
    ctx.lineTo(582, 280);
    ctx.stroke();
    // Steep snow-dusted roof on right chalet
    ctx.beginPath();
    ctx.moveTo(402, 214);
    ctx.lineTo(498, 142);
    ctx.lineTo(596, 214);
    ctx.closePath();
    ctx.fillStyle = '#7d3a32';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.strokeStyle = '#faf4ee';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(404, 212);
    ctx.lineTo(498, 142);
    ctx.lineTo(594, 212);
    ctx.stroke();

    // DIFF #4: Right Chalet Attic Dormer Window at (492, 174), r=32
    ctx.save();
    if (isVariant) {
      // Variant: Frosted arctic-blue window glass + burgundy shutters + snow icicle heart
      inkRect(ctx, 478, 160, 28, 32, '#82d8f7', ink, 1.5, 3);
      inkRect(ctx, 467, 160, 11, 32, '#9e2a38', ink, 1.2, 1);
      inkRect(ctx, 506, 160, 11, 32, '#9e2a38', ink, 1.2, 1);
      // Diamond frosted pane leadwork
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(492, 161);
      ctx.lineTo(505, 176);
      ctx.lineTo(492, 191);
      ctx.lineTo(479, 176);
      ctx.closePath();
      ctx.stroke();
    } else {
      // Original: Cozy warm candle-amber glowing window + forest-green shutters + cross mullions
      drawWarmGlow(ctx, 492, 176, 28, 'rgba(255, 216, 118, 0.45)', 'rgba(255, 172, 72, 0.12)');
      inkRect(ctx, 478, 160, 28, 32, '#ffe07a', ink, 1.5, 3);
      inkRect(ctx, 467, 160, 11, 32, '#2e6e53', ink, 1.2, 1);
      inkRect(ctx, 506, 160, 11, 32, '#2e6e53', ink, 1.2, 1);
      ctx.strokeStyle = '#5c3923';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(492, 160);
      ctx.lineTo(492, 192);
      ctx.moveTo(478, 176);
      ctx.lineTo(506, 176);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Overhead Festive Lantern Cables across Plaza
    ctx.strokeStyle = '#241e29';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(156, 216);
    ctx.quadraticCurveTo(204, 246, 256, 224);
    ctx.moveTo(344, 224);
    ctx.quadraticCurveTo(384, 244, 424, 218);
    ctx.stroke();

    // Right string lantern (identical on both)
    drawWarmGlow(ctx, 384, 246, 20, 'rgba(255, 220, 128, 0.48)', 'rgba(255, 170, 68, 0.1)');
    ctx.beginPath();
    ctx.arc(384, 246, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffbf47';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // DIFF #5: Left Plaza String Lantern at (204, 244), r=32
    ctx.save();
    if (isVariant) {
      // Variant: Glowing emerald-turquoise 6-point Moravian star lantern with gold tassel
      drawWarmGlow(ctx, 204, 246, 24, 'rgba(104, 247, 218, 0.5)', 'rgba(62, 200, 180, 0.12)');
      drawStar(ctx, 204, 246, 6, 16, 7.5, '#52f0c8', ink, 1.4);
      ctx.beginPath();
      ctx.arc(204, 246, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff9d9';
      ctx.fill();
    } else {
      // Original: Classic glowing ruby-crimson round paper lantern with gold ribs
      drawWarmGlow(ctx, 204, 246, 24, 'rgba(255, 130, 96, 0.5)', 'rgba(235, 78, 56, 0.12)');
      ctx.beginPath();
      ctx.ellipse(204, 246, 13, 11.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#e83c42';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = '#ffd466';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(204, 246, 5.5, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      inkRect(ctx, 198, 232, 12, 3.5, '#d9a944', ink, 1);
      inkRect(ctx, 198, 257, 12, 3.5, '#d9a944', ink, 1);
    }
    ctx.restore();

    // 6. Snow-Dusted Cobblestone Market Square (y = 352..588)
    verticalGrad(ctx, 0, 352, PLATE_W, 236, [
      [0, '#cfd4e3'],
      [0.45, '#b6bdd1'],
      [1, '#8d96b0'],
    ]);
    // Gentle snow drifts & cobble arcs
    ctx.strokeStyle = 'rgba(72, 82, 112, 0.25)';
    ctx.lineWidth = 1.2;
    for (let cy = 374; cy < 580; cy += 28) {
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(PLATE_W, cy);
      ctx.stroke();
    }
    // Steel tram rails curving on left side
    ctx.strokeStyle = '#4f576e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 386);
    ctx.lineTo(176, 386);
    ctx.moveTo(0, 396);
    ctx.lineTo(176, 396);
    ctx.stroke();

    // DIFF #6: Vintage Mountain Tram on left square at (94, 348), r=36
    ctx.save();
    ctx.translate(94, 348);
    // Tram body shadow
    ctx.fillStyle = 'rgba(26, 30, 48, 0.35)';
    ctx.fillRect(-30, 27, 60, 7);
    // Wheels
    for (const wx of [-17, 17]) {
      ctx.beginPath();
      ctx.arc(wx, 25, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#2d313d';
      ctx.fill();
      ctx.strokeStyle = '#c49642';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    // Tram carriage body: Classic Crimson-Gold vs Alpine Emerald-Cream!
    const bodyCol = isVariant ? '#238262' : '#c9343b';
    const stripeCol = isVariant ? '#f2d98d' : '#f7e6c4';
    inkRect(ctx, -30, -14, 60, 37, bodyCol, ink, 1.5, 5);
    inkRect(ctx, -30, 4, 60, 6, stripeCol, ink, 1);
    // Glowing tram windows
    for (const wx of [-23, -7, 9]) {
      inkRect(ctx, wx, -8, 13, 11, '#ffe48f', ink, 1.1, 2);
    }
    // Snow-topped curved roof & pantograph / brass bell
    inkRect(ctx, -32, -20, 64, 7, '#f5f2eb', ink, 1.3, 3);
    if (isVariant) {
      // Variant: Golden dome bell on roof + bright blue headlight
      ctx.beginPath();
      ctx.arc(0, -24, 6, Math.PI, 0, false);
      ctx.closePath();
      ctx.fillStyle = '#ffd159';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(28, 14, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#73f0ff';
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: Brass diamond pantograph on roof + warm amber headlamp
      ctx.strokeStyle = '#d9ac4c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, -20);
      ctx.lineTo(0, -31);
      ctx.lineTo(8, -20);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(28, 14, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe57a';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();

    // 7. Decorated Festive Spruce Tree on right plaza (x=456..552, y=312..442)
    ctx.save();
    // Trunk
    inkRect(ctx, 496, 414, 16, 26, '#5c3922', ink, 1.3);
    // Lower evergreen tiers (outside diff #7 at 504, 316 r=34)
    const tiers = [
      [504, 344, 36, 34],
      [504, 372, 46, 38],
      [504, 400, 56, 40],
    ];
    for (const [tx, ty, tw, th] of tiers) {
      ctx.beginPath();
      ctx.moveTo(tx, ty - th);
      ctx.lineTo(tx + tw, ty + 14);
      ctx.lineTo(tx - tw, ty + 14);
      ctx.closePath();
      ctx.fillStyle = '#1f5c41';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Frosted snow edge
      ctx.strokeStyle = '#f2f7fa';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(tx - tw + 6, ty + 12);
      ctx.lineTo(tx + tw - 6, ty + 12);
      ctx.stroke();
    }
    // Ornaments on lower tiers (identical)
    for (const [ox, oy, oc] of [
      [488, 368, '#ff595e'], [520, 374, '#ffca3a'], [476, 398, '#ffca3a'],
      [504, 396, '#ff595e'], [530, 402, '#64dfdf'],
    ]) {
      ctx.beginPath();
      ctx.arc(ox, oy, 4, 0, Math.PI * 2);
      ctx.fillStyle = oc;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();

    // DIFF #7: Spruce Tree Crown & Topper at (504, 316), r=34
    ctx.save();
    // Upper tree tip cone
    ctx.beginPath();
    ctx.moveTo(504, 312);
    ctx.lineTo(526, 342);
    ctx.lineTo(482, 342);
    ctx.closePath();
    ctx.fillStyle = '#256e4d';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    if (isVariant) {
      // Variant: Icy cyan crystal snowflake crown + crimson ribbon bow below
      drawStar(ctx, 504, 304, 8, 15, 5, '#82f2ff', ink, 1.2);
      ctx.beginPath();
      ctx.arc(504, 304, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      // Crimson bow on upper tier
      ctx.fillStyle = '#e03642';
      ctx.beginPath();
      ctx.moveTo(504, 330);
      ctx.lineTo(492, 324);
      ctx.lineTo(492, 336);
      ctx.closePath();
      ctx.moveTo(504, 330);
      ctx.lineTo(516, 324);
      ctx.lineTo(516, 336);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      // Original: Radiant 5-point golden Bethlehem star topper + gold bauble pair
      drawStar(ctx, 504, 304, 5, 16, 7, '#ffd447', ink, 1.3);
      for (const bx of [496, 512]) {
        ctx.beginPath();
        ctx.arc(bx, 332, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd447';
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();

    // 8. Market Toy Stall (left-center midground x=166..274, y=358..474)
    drawWoodPlank(ctx, 174, 376, 8, 92, '#7d4d2c', '#4f2f1a', 510, ink);
    drawWoodPlank(ctx, 258, 376, 8, 92, '#7d4d2c', '#4f2f1a', 511, ink);
    drawWoodPlank(ctx, 166, 428, 108, 42, '#945d36', '#633b1f', 512, ink);
    drawFabricAwning(ctx, 162, 344, 116, 30, 6, '#b8353b', '#faf1dc', ink, '#f2cc66');

    // DIFF #8: Toy Stall Center Display & Hanging Pennants at (220, 392), r=34
    ctx.save();
    // Festive pennant garland inside stall opening (y=372..386)
    const flagCols = isVariant ? ['#32b898', '#ffd452', '#32b898', '#ffd452'] : ['#e03c42', '#faf1dc', '#2d68a8'];
    const nFlags = flagCols.length;
    for (let i = 0; i < nFlags; i++) {
      const fx = 194 + (i / nFlags) * 52;
      const fw = 52 / nFlags;
      ctx.beginPath();
      ctx.moveTo(fx, 374);
      ctx.lineTo(fx + fw, 374);
      ctx.lineTo(fx + fw * 0.5, 386);
      ctx.closePath();
      ctx.fillStyle = flagCols[i];
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // Featured wooden toy on counter (y=396..424)
    if (isVariant) {
      // Variant: Painted blue-and-gold toy nutcracker soldier!
      inkRect(ctx, 212, 396, 16, 26, '#285da8', ink, 1.2, 2);
      inkRect(ctx, 213, 388, 14, 9, '#242228', ink, 1.1, 1); // tall shako hat
      ctx.beginPath();
      ctx.arc(220, 401, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fae0c3';
      ctx.fill();
      ctx.stroke();
      // Gold belt & buttons
      inkRect(ctx, 212, 412, 16, 3.5, '#ffd452', ink, 0.9);
    } else {
      // Original: Charming crimson wooden rocking horse facing right!
      ctx.strokeStyle = '#d9a448';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(220, 410, 14, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
      inkRect(ctx, 209, 404, 20, 11, '#d9483b', ink, 1.2, 4);
      // Horse neck & head
      ctx.beginPath();
      ctx.moveTo(226, 405);
      ctx.lineTo(234, 395);
      ctx.lineTo(240, 399);
      ctx.lineTo(231, 412);
      ctx.closePath();
      ctx.fillStyle = '#d9483b';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Cream saddle
      inkRect(ctx, 215, 402, 8, 5, '#ffd466', ink, 1, 1);
    }
    ctx.restore();

    // 9. Snow-Dusted Stone Plaza Fountain (center-foreground x=292..420, y=460..566)
    ctx.save();
    // Octagonal stone basin
    ctx.beginPath();
    ctx.ellipse(356, 534, 62, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#a6aebf';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(356, 526, 52, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#4c8ea8';
    ctx.fill();
    ctx.stroke();
    // Snow rim caps on stone basin
    ctx.strokeStyle = '#f8f8fc';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(356, 526, 58, 19, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
    // Center carved stone column (y=486..530)
    inkRect(ctx, 344, 492, 24, 36, '#c4cad9', ink, 1.4, 3);
    ctx.restore();

    // DIFF #9: Plaza Fountain Top Finial & Robin at (356, 468), r=34
    ctx.save();
    // Stone bowl rim at y=488
    ctx.beginPath();
    ctx.ellipse(356, 488, 22, 7.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#dce2f0';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    if (isVariant) {
      // Variant: Glowing brass miniature lantern perched atop fountain (no robin)
      drawWarmGlow(ctx, 356, 466, 22, 'rgba(255, 226, 134, 0.6)', 'rgba(255, 178, 68, 0.14)');
      inkRect(ctx, 347, 458, 18, 22, '#ffe38a', ink, 1.4, 3);
      ctx.beginPath();
      ctx.moveTo(343, 458);
      ctx.lineTo(356, 446);
      ctx.lineTo(369, 458);
      ctx.closePath();
      ctx.fillStyle = '#334054';
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: Brass alpine pinecone finial + plump winter robin with crimson chest!
      ctx.beginPath();
      ctx.ellipse(349, 470, 9, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#c99342';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Plump winter robin perched beside finial at (366, 474)
      ctx.beginPath();
      ctx.ellipse(366, 474, 10, 8, -0.1, 0, Math.PI * 2);
      ctx.fillStyle = '#634d42';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(363, 476, 6, 5.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#e04238';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(369, 466, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = '#634d42';
      ctx.fill();
      ctx.stroke();
      // Beak
      ctx.beginPath();
      ctx.moveTo(374, 465);
      ctx.lineTo(380, 467);
      ctx.lineTo(374, 469);
      ctx.closePath();
      ctx.fillStyle = '#ffd04d';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 10. Spiced Cider Foreground Stall (bottom-right x=430..582, y=444..574)
    drawWoodPlank(ctx, 434, 454, 10, 114, '#704426', '#472915', 520, ink);
    drawWoodPlank(ctx, 566, 454, 10, 114, '#704426', '#472915', 521, ink);
    drawWoodPlank(ctx, 428, 514, 152, 54, '#8a5532', '#59341d', 522, ink);
    drawFabricAwning(ctx, 424, 424, 160, 32, 8, '#286e56', '#f7edd5', ink, '#ffd466');

    // DIFF #10: Spiced Cider Counter Mugs & Hanging Wreath Sign at (496, 492), r=36
    ctx.save();
    if (isVariant) {
      // Variant: Hanging golden star cookie plaque + 3 sky-blue enamel mugs on counter!
      drawStar(ctx, 496, 474, 6, 13, 6.5, '#f2b84b', ink, 1.3);
      ctx.beginPath();
      ctx.arc(496, 474, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#d63e45';
      ctx.fill();
      for (const mx of [474, 496, 518]) {
        inkRect(ctx, mx - 7, 498, 14, 15, '#3b9cd9', ink, 1.3, 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(mx - 4, 495);
        ctx.lineTo(mx - 3, 490);
        ctx.stroke();
      }
    } else {
      // Original: Hanging braided golden pretzel wreath + 2 tall copper-brass cider tankards!
      ctx.strokeStyle = '#cf8536';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(496, 474, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(489, 468);
      ctx.lineTo(503, 480);
      ctx.moveTo(503, 468);
      ctx.lineTo(489, 480);
      ctx.strokeStyle = '#cf8536';
      ctx.lineWidth = 3;
      ctx.stroke();
      // Two tall brass tankards with crimson ribbon
      for (const mx of [482, 510]) {
        inkRect(ctx, mx - 8, 495, 16, 18, '#e3a844', ink, 1.3, 2);
        inkRect(ctx, mx - 8, 502, 16, 4, '#c7323b', ink, 0.9);
      }
    }
    ctx.restore();

    // Foreground festive lamppost on far bottom-left (identical)
    inkRect(ctx, 36, 456, 8, 118, '#282d3b', ink, 1.3, 2);
    drawWarmGlow(ctx, 40, 444, 30, 'rgba(255, 224, 134, 0.55)', 'rgba(255, 180, 68, 0.14)');
    ctx.beginPath();
    ctx.arc(40, 444, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe58c';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, 'rgba(14, 18, 34, 0.26)');
  },
};
