// Chapter II: Canal-Side Patisserie — 7 art-integrated differences.
// Sun-washed Venetian ochre facade, striped awning, pastry tiers, arched bridge & gondola.

import {
  applyPaperFinish,
  drawCloud,
  drawFabricAwning,
  drawFoliageCluster,
  drawRoofTiles,
  drawStoneWall,
  drawWarmGlow,
  drawWaterSurface,
  drawWoodPlank,
  inkRect,
  roundedRectPath,
  verticalGrad,
} from '../artKit.js';
import { PALETTE, PLATE_H, PLATE_W } from '../config.js';

export const PATISSERIE_SCENE = {
  id: 'patisserie',
  roman: 'II',
  title: 'Canal-Side Patisserie',
  subtitle: 'Afternoon sunshine over striped awnings, fresh pastries, and turquoise water.',
  timeLimit: 115,
  paletteAccent: '#e28162',
  diffs: [
    { id: 'chimney-pigeon', name: 'Chimney Pigeon', x: 154, y: 74, r: 32, hint: 'Check the terracotta chimney on the upper roof.' },
    { id: 'balcony-flowers', name: 'Balcony Window Box', x: 306, y: 158, r: 34, hint: 'Look at the flowers on the wrought-iron balcony.' },
    { id: 'awning-stripes', name: 'Awning Center Stripes', x: 204, y: 248, r: 42, hint: 'Compare the center stripes of the café awning.' },
    { id: 'tiered-cake', name: 'Window Display Cake', x: 222, y: 348, r: 34, hint: 'Inspect the cake stand inside the patisserie window.' },
    { id: 'chalkboard-sign', name: 'Menu Chalkboard', x: 84, y: 422, r: 34, hint: 'Compare the sidewalk chalkboard menu sign.' },
    { id: 'bridge-lantern', name: 'Canal Bridge Lamp', x: 472, y: 288, r: 34, hint: 'Look at the lamp post atop the arched stone bridge.' },
    { id: 'mooring-pole', name: 'Gondola Mooring Pole', x: 492, y: 494, r: 36, hint: 'Inspect the striped mooring pole by the gondola.' },
  ],
  render(ctx, isVariant) {
    const ink = PALETTE.inkWarm;

    // 1. Mediterranean Golden-Hour Sky & Soft Clouds
    verticalGrad(ctx, 0, 0, PLATE_W, 330, [
      [0, '#6fb1d4'],
      [0.48, '#a8d6e6'],
      [0.85, '#f6dfb8'],
      [1, '#f4c58e'],
    ]);
    drawCloud(ctx, 438, 72, 1.15, '#fff8ea', '#e8d7c0');
    drawCloud(ctx, 536, 118, 0.85, '#fff6e4', '#e4d2bc');

    // Distant sunlit pastel Venetian skyline across the canal (right background)
    inkRect(ctx, 396, 134, 82, 186, '#e6b88e', ink, 1.3);
    drawRoofTiles(ctx, 392, 116, 90, 22, '#c75d42', '#b04d35', 2, 7, ink);
    inkRect(ctx, 476, 112, 124, 208, '#df9e7b', ink, 1.3);
    drawRoofTiles(ctx, 472, 92, 132, 24, '#b8533b', '#9e432e', 2, 8, ink);
    // Distant shuttered windows
    for (let wx of [414, 446, 500, 540]) {
      inkRect(ctx, wx, 158, 20, 32, '#3d586e', ink, 1.1, 2);
      inkRect(ctx, wx - 7, 158, 7, 32, '#497a68', ink, 1);
      inkRect(ctx, wx + 20, 158, 7, 32, '#497a68', ink, 1);
      inkRect(ctx, wx, 210, 20, 30, '#3d586e', ink, 1.1, 2);
    }

    // Turquoise Canal Water behind bridge & extending into foreground canal
    drawWaterSurface(ctx, 0, 316, PLATE_W, 272, '#2d8fa1', '#1a687c', 'rgba(225, 250, 255, 0.34)', 212);
    // Warm sunlit terracotta building reflections shimmering on canal water
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#f2b885';
    ctx.fillRect(402, 322, 74, 56);
    ctx.fillStyle = '#e39671';
    ctx.fillRect(482, 322, 110, 62);
    ctx.restore();

    // 2. Main Patisserie Townhouse Facade (left-center x=18..388, y=104..450)
    // Terracotta Tiled Mansard Roof
    drawRoofTiles(ctx, 10, 86, 386, 48, '#c95c3f', '#b24b31', 4, 15, ink);

    // Chimney Stack on Roof (left x=136..172)
    drawStoneWall(ctx, 138, 76, 32, 34, ['#b86d52', '#a85d44', '#c97c5e'], '#59372a', 201, 4, 3);
    inkRect(ctx, 134, 72, 40, 7, '#d99a74', ink, 1.3, 1);
    // Terracotta chimney pot
    inkRect(ctx, 147, 58, 14, 14, '#c76442', ink, 1.2, 2);

    // DIFF #1: Perched Dove/Pigeon on Chimney Pot vs Curling Chimney Smoke at (154, 84), r=32
    // Wait: center of diff #1 is (154, 84), r=32 covers y=52..116! Let's place the pigeon right on the ledge at y=68..86!
    ctx.save();
    if (isVariant) {
      // Variant: Warm chimney smoke puffs rising + small red terracotta finial cap (no pigeon)
      ctx.fillStyle = 'rgba(255, 250, 240, 0.85)';
      ctx.strokeStyle = 'rgba(130, 118, 108, 0.55)';
      ctx.lineWidth = 1.2;
      for (const [cx, cy, cr] of [[154, 74, 6], [160, 66, 8], [150, 60, 7.5], [164, 58, 6.5]]) {
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      // Small brass weather cap on pot
      ctx.beginPath();
      ctx.moveTo(144, 78);
      ctx.lineTo(154, 70);
      ctx.lineTo(164, 78);
      ctx.closePath();
      ctx.fillStyle = '#d4a348';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      // Original: Charming slate-blue & white town pigeon perched boldly on chimney ledge at (154, 76)
      // Tail feathers
      ctx.beginPath();
      ctx.moveTo(144, 78);
      ctx.lineTo(132, 84);
      ctx.lineTo(136, 74);
      ctx.closePath();
      ctx.fillStyle = '#475c70';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Plump body
      ctx.beginPath();
      ctx.ellipse(154, 76, 13, 8.5, -0.18, 0, Math.PI * 2);
      ctx.fillStyle = '#7c96ad';
      ctx.fill();
      ctx.stroke();
      // Wing bar
      ctx.beginPath();
      ctx.ellipse(151, 77, 8, 4.5, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = '#e8eef2';
      ctx.fill();
      ctx.stroke();
      // Head + beak
      ctx.beginPath();
      ctx.arc(165, 68, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#607a91';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(170, 67);
      ctx.lineTo(176, 69);
      ctx.lineTo(170, 71);
      ctx.closePath();
      ctx.fillStyle = '#f2b84b';
      ctx.fill();
      ctx.stroke();
      // Eye
      ctx.fillStyle = '#fff5cc';
      ctx.beginPath();
      ctx.arc(166.5, 67, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Ochre-Cream Plaster Storefront Wall
    verticalGrad(ctx, 20, 130, 366, 316, [
      [0, '#f3d7a3'],
      [0.55, '#ebc88f'],
      [1, '#d9b174'],
    ]);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(20, 130, 366, 316);

    // Decorative stucco cornice trim
    inkRect(ctx, 16, 128, 374, 10, '#f7e5c4', ink, 1.3, 1);
    inkRect(ctx, 20, 214, 366, 7, '#f2d9b0', ink, 1.1);

    // Left Upper Window with Mint Shutters
    inkRect(ctx, 74, 146, 56, 56, '#395569', ink, 1.5, 2);
    inkRect(ctx, 54, 146, 20, 56, '#5c917e', ink, 1.3, 1);
    inkRect(ctx, 130, 146, 20, 56, '#5c917e', ink, 1.3, 1);
    // Mullions
    ctx.strokeStyle = '#f5e8cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(102, 146);
    ctx.lineTo(102, 202);
    ctx.moveTo(74, 174);
    ctx.lineTo(130, 174);
    ctx.stroke();

    // Center-Right Upper French Balcony Doors (x=270..342)
    inkRect(ctx, 272, 140, 68, 66, '#3a576b', ink, 1.5, 3);
    ctx.strokeStyle = '#f5e8cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(306, 140);
    ctx.lineTo(306, 206);
    ctx.moveTo(272, 172);
    ctx.lineTo(340, 172);
    ctx.stroke();

    // Wrought-iron balcony railing (identical outer frame, flowers inside diff #2)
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

    // DIFF #2: Balcony Window Box Geraniums at (306, 158), r=34
    // Let's place a lush suspended flower box on the window sill right inside (306, 158), r=34!
    ctx.save();
    // Wooden planter box at y=166..180
    inkRect(ctx, 280, 168, 52, 13, '#8f5232', ink, 1.3, 2);
    // Foliage pad
    drawFoliageCluster(ctx, 306, 160, 26, 12, ['#1e5430', '#38854c', '#6ec071'], 209, ink);
    // Vivid blossoms: Coral-crimson geraniums vs Golden-yellow sunflowers + violet bells
    const bloomCoords = [
      [287, 158], [297, 152], [306, 158], [316, 151], [325, 158], [301, 163], [312, 163],
    ];
    for (const [fx, fy] of bloomCoords) {
      ctx.beginPath();
      ctx.arc(fx, fy, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = isVariant ? '#ffd447' : '#e33b49';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(fx, fy, 2, 0, Math.PI * 2);
      ctx.fillStyle = isVariant ? '#5c3318' : '#ffe49e';
      ctx.fill();
    }
    // Hanging flower garlands on variant
    if (isVariant) {
      for (const [fx, fy] of [[292, 174], [306, 177], [320, 174]]) {
        ctx.beginPath();
        ctx.arc(fx, fy, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = '#7e59d4';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Patisserie Storefront Ground Floor (y=222..446)
    // Cream wooden shopfront framing
    inkRect(ctx, 36, 258, 332, 188, '#5e3c28', ink, 1.8, 3);
    // Warm sunlit shop interior behind arched display glass
    verticalGrad(ctx, 124, 274, 224, 154, [
      [0, '#593824'],
      [0.5, '#7a4d30'],
      [1, '#a67248'],
    ]);
    drawWarmGlow(ctx, 236, 326, 92, 'rgba(255, 226, 150, 0.42)', 'rgba(255, 190, 96, 0.1)');

    // Patisserie Doorway on left (x=46..112, y=282..444)
    inkRect(ctx, 48, 282, 64, 162, '#3d695e', ink, 1.6, 2);
    inkRect(ctx, 56, 294, 48, 76, '#f6dfb2', ink, 1.3, 2);
    // Brass door handle & "OPEN" plaque
    inkRect(ctx, 64, 324, 32, 16, '#8c2f32', ink, 1.1, 2);
    ctx.beginPath();
    ctx.arc(104, 386, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#e8c166';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Display window glass shelves & pastries (left & right tiers identical)
    inkRect(ctx, 124, 388, 224, 10, '#e8d7b8', ink, 1.2);
    // Croissants basket on left (x=140..176)
    inkRect(ctx, 136, 372, 42, 16, '#b88246', ink, 1.2, 4);
    for (const cx of [146, 158, 169]) {
      ctx.beginPath();
      ctx.ellipse(cx, 369, 8, 5, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e09a43';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    // Macaron pyramid on right (x=280..332)
    inkRect(ctx, 282, 380, 48, 8, '#f4ecde', ink, 1.1, 2);
    const macColors = ['#f08ca0', '#96d9b3', '#f7d374', '#b49ce8'];
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 3 - row; i++) {
        const mx = 292 + i * 13 + row * 6.5;
        const my = 374 - row * 9;
        inkRect(ctx, mx, my, 11, 7, macColors[(row + i) % 4], ink, 1, 3);
      }
    }

    // DIFF #4: Center Tiered Display Cake at (222, 348), r=34
    ctx.save();
    // Porcelain cake stand base
    inkRect(ctx, 206, 378, 32, 5, '#f2ede4', ink, 1.2, 2);
    inkRect(ctx, 218, 368, 8, 11, '#e6dfd3', ink, 1.1);
    inkRect(ctx, 198, 363, 48, 6, '#fff8ec', ink, 1.2, 2);

    if (isVariant) {
      // Variant: Rich dark-chocolate ganache cake with turquoise pistachio ribbon & gold pennant flag!
      inkRect(ctx, 202, 343, 40, 20, '#4f2818', ink, 1.3, 3);
      inkRect(ctx, 202, 351, 40, 5, '#59c2a6', ink, 1);
      inkRect(ctx, 209, 328, 26, 15, '#5e311d', ink, 1.3, 3);
      // Golden decorative flag on top
      ctx.beginPath();
      ctx.moveTo(222, 328);
      ctx.lineTo(222, 316);
      ctx.lineTo(234, 320);
      ctx.lineTo(222, 324);
      ctx.fillStyle = '#ffd159';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else {
      // Original: Cream & strawberry shortcake tier topped with crimson berries
      inkRect(ctx, 202, 344, 40, 19, '#fff2d9', ink, 1.3, 3);
      inkRect(ctx, 202, 352, 40, 4, '#e8687a', ink, 1);
      inkRect(ctx, 209, 330, 26, 14, '#fff7e8', ink, 1.3, 3);
      // Fresh strawberries atop cake
      for (const [sx, sy] of [[214, 327], [222, 324], [230, 327]]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#d92b3a';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.restore();

    // Window pane frame & subtle diagonal sheen
    ctx.strokeStyle = '#f5e8cc';
    ctx.lineWidth = 3;
    ctx.strokeRect(124, 274, 224, 154);

    // 4. Scalloped Café Awning — Contains DIFF #3 at (204, 244), r=36!
    // Outer stripes (0,1,2 and 7,8,9) identical on both; center 4 stripes (3,4,5,6) inside (204, 244) r=36!
    drawFabricAwning(
      ctx,
      36,
      222,
      336,
      46,
      10,
      (idx) => {
        if (idx >= 4 && idx <= 5) {
          // Strictly spans x = 36 + 4*33.6 = 170.4 to 36 + 6*33.6 = 237.6 (within 34px of x=204!)
          if (isVariant) {
            return idx % 2 === 0 ? '#2b8f84' : '#f7de88';
          }
        }
        return idx % 2 === 0 ? '#c9434b' : '#fbf2de';
      },
      null,
      ink,
      '#e8be66'
    );
    // Small brass sign crest centered on awning at (204, 242)
    ctx.beginPath();
    ctx.ellipse(204, 242, 16, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#1f6e66' : '#8f252c';
    ctx.fill();
    ctx.strokeStyle = '#f7d883';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 5. Cobblestone Quay Promenade along patisserie storefront (x=0..396, y=442..514)
    drawStoneWall(ctx, 0, 442, 396, 46, ['#d6c2a3', '#c7b293', '#dfccb0'], '#695848', 214, 3, 12);
    drawStoneWall(ctx, 0, 488, 396, 26, ['#8c7d6d', '#7a6c5d', '#998977'], '#473c32', 215, 2, 10);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(0, 442, 396, 46);

    // Vintage painted patisserie signboard tucked above window awning
    inkRect(ctx, 98, 204, 152, 16, '#3b2418', '#e8be66', 1.2, 3);
    ctx.fillStyle = '#f8e2a8';
    ctx.font = '700 9.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LA LANTERNE PATISSERIE', 174, 212.5);

    // DIFF #5: Sidewalk Chalkboard Menu Easel at (84, 422), r=34
    ctx.save();
    // Wooden A-frame legs
    drawWoodPlank(ctx, 64, 400, 40, 46, '#875432', '#59351e', 218, ink);
    // Slate chalkboard inset
    inkRect(ctx, 69, 404, 30, 34, '#24302c', '#f0dec0', 1.2, 1.5);
    if (isVariant) {
      // Variant: Steaming cream teacup chalk drawing + mint border accents
      ctx.strokeStyle = '#7de6c3';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(72, 407, 24, 28);
      // Drawn chalk cup
      ctx.fillStyle = '#fff5d9';
      ctx.beginPath();
      ctx.arc(84, 424, 7, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fff5d9';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(91, 425, 3, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();
      // Steam curls
      ctx.beginPath();
      ctx.moveTo(81, 419);
      ctx.lineTo(82, 413);
      ctx.moveTo(86, 419);
      ctx.lineTo(87, 412);
      ctx.stroke();
    } else {
      // Original: Golden croissant chalk illustration + rose-red menu lines
      ctx.fillStyle = '#f5be5b';
      ctx.beginPath();
      ctx.ellipse(84, 418, 9, 5.5, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#24302c';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(81, 413);
      ctx.lineTo(82, 423);
      ctx.moveTo(87, 413);
      ctx.lineTo(88, 423);
      ctx.stroke();
      // Rose chalk menu lines below
      ctx.strokeStyle = '#f28d96';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(74, 429);
      ctx.lineTo(94, 429);
      ctx.moveTo(77, 434);
      ctx.lineTo(91, 434);
      ctx.stroke();
    }
    ctx.restore();

    // Small Bistro Café Table with two chairs outside right of patisserie (x=298..356)
    ctx.beginPath();
    ctx.ellipse(326, 444, 22, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5ead6';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.strokeStyle = '#2b2421';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(326, 450);
    ctx.lineTo(326, 474);
    ctx.moveTo(314, 474);
    ctx.lineTo(338, 474);
    ctx.stroke();

    // 6. Arched Venetian Stone Footbridge (x=378..598, y=318..410)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(378, 396);
    ctx.quadraticCurveTo(486, 304, 600, 396);
    ctx.lineTo(600, 418);
    ctx.quadraticCurveTo(486, 344, 378, 418);
    ctx.closePath();
    ctx.fillStyle = '#d9c5a7';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Bridge balustrade posts
    ctx.beginPath();
    ctx.moveTo(384, 374);
    ctx.quadraticCurveTo(486, 288, 594, 374);
    ctx.strokeStyle = '#c4ab89';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    // DIFF #6: Wrought-Iron Bridge Lamp Post at (472, 288), r=34
    ctx.save();
    // Lamp post stem strictly inside diff circle (from y=318 up to 264)
    ctx.strokeStyle = '#282321';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(472, 319);
    ctx.lineTo(472, 286);
    ctx.stroke();
    if (isVariant) {
      // Variant: Twin-branch turquoise glass globe lamp with brass crescent topper
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(472, 294);
      ctx.quadraticCurveTo(458, 290, 458, 280);
      ctx.moveTo(472, 294);
      ctx.quadraticCurveTo(486, 290, 486, 280);
      ctx.stroke();
      for (const gx of [458, 486]) {
        ctx.beginPath();
        ctx.arc(gx, 276, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#73e2dc';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(472, 270, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#f2c962';
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: Single glowing amber Victorian glass lantern globe with warm halo (kept inside r=34!)
      drawWarmGlow(ctx, 472, 278, 28, 'rgba(255, 224, 130, 0.65)', 'rgba(255, 185, 76, 0.2)');
      ctx.beginPath();
      ctx.moveTo(462, 272);
      ctx.lineTo(482, 272);
      ctx.lineTo(479, 292);
      ctx.lineTo(465, 292);
      ctx.closePath();
      ctx.fillStyle = '#ffe58f';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Pointed lamp hood
      ctx.beginPath();
      ctx.moveTo(459, 272);
      ctx.lineTo(472, 259);
      ctx.lineTo(485, 272);
      ctx.closePath();
      ctx.fillStyle = '#2d2622';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 7. Moored Wooden Gondola in Foreground Canal (x=184..456, y=506..564)
    ctx.save();
    // Water reflection shadow
    ctx.fillStyle = 'rgba(11, 42, 54, 0.42)';
    ctx.beginPath();
    ctx.ellipse(324, 558, 134, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sleek black-lacquer gondola hull with gilded trim
    ctx.beginPath();
    ctx.moveTo(188, 526);
    ctx.quadraticCurveTo(212, 556, 326, 556);
    ctx.quadraticCurveTo(432, 556, 456, 514);
    ctx.lineTo(446, 512);
    ctx.quadraticCurveTo(418, 540, 326, 540);
    ctx.quadraticCurveTo(222, 540, 200, 522);
    ctx.closePath();
    ctx.fillStyle = '#232024';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Crimson velvet seats inside gondola
    inkRect(ctx, 296, 524, 58, 16, '#9c2d37', ink, 1.3, 4);
    inkRect(ctx, 304, 518, 42, 8, '#c74450', ink, 1.1, 3);
    // Golden ferro prow ornament
    ctx.strokeStyle = '#f2ca6b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(452, 516);
    ctx.quadraticCurveTo(460, 498, 448, 496);
    ctx.stroke();
    ctx.restore();

    // DIFF #7: Barber-Striped Gondola Mooring Pole at (492, 494), r=36
    ctx.save();
    ctx.beginPath();
    roundedRectPath(ctx, 483, 466, 18, 58, 4);
    ctx.fillStyle = '#fbf2df';
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Diagonal spiral stripes: Crimson vs Royal Cobalt
    ctx.strokeStyle = isVariant ? '#2359a8' : '#c9333d';
    ctx.lineWidth = 7.5;
    for (let sy = 462; sy <= 532; sy += 15) {
      ctx.beginPath();
      ctx.moveTo(476, sy);
      ctx.lineTo(508, sy + 12);
      ctx.stroke();
    }
    ctx.restore();
    roundedRectPath(ctx, 483, 466, 18, 58, 4);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Brass acorn cap on pole
    ctx.beginPath();
    ctx.arc(492, 465, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#72d4c2' : '#e8bd5e';
    ctx.fill();
    ctx.stroke();

    // Coiled mooring rope knot: present on Original, replaced with brass ring + red ribbon on Variant
    if (isVariant) {
      ctx.beginPath();
      ctx.arc(492, 502, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#f2ca6b';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    } else {
      for (let r = 0; r < 3; r++) {
        inkRect(ctx, 479, 494 + r * 5, 26, 4.5, '#d4a66a', ink, 1.1, 2);
      }
      // Trailing rope loop
      ctx.beginPath();
      ctx.moveTo(482, 506);
      ctx.quadraticCurveTo(466, 514, 464, 502);
      ctx.strokeStyle = '#c49358';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();

    // Lush foreground planter on far left corner
    drawFoliageCluster(ctx, 32, 536, 36, 30, ['#1b4d32', '#347d4e', '#6cb872'], 226, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, 'rgba(28, 17, 10, 0.22)');
  },
};
