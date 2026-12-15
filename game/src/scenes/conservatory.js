// Chapter III: Emerald Conservatory — 8 art-integrated differences.
// Vaulted cream wrought-iron glasshouse, botanical jars, stone fountain, koi pond & butterflies.

import {
  applyPaperFinish,
  drawCeramicPot,
  drawCloud,
  drawFoliageCluster,
  drawStar,
  drawSunbeam,
  drawWaterSurface,
  drawWoodPlank,
  inkRect,
  roundedRectPath,
  verticalGrad,
} from '../artKit.js';
import { PALETTE, PLATE_H, PLATE_W } from '../config.js';

export const CONSERVATORY_SCENE = {
  id: 'conservatory',
  roman: 'III',
  title: 'Emerald Conservatory',
  subtitle: 'Sunlit Victorian glasshouse alive with rare orchids, mosaic tile, and darting koi.',
  timeLimit: 125,
  paletteAccent: '#48bd8a',
  diffs: [
    { id: 'dome-finial', name: 'Glass Dome Finial', x: 300, y: 72, r: 32, hint: 'Inspect the ornate cupola finial atop the dome.' },
    { id: 'hanging-basket', name: 'Hanging Fern Blossoms', x: 132, y: 160, r: 34, hint: 'Compare the flowers in the left hanging planter.' },
    { id: 'morpho-butterfly', name: 'Fluttering Butterfly', x: 468, y: 162, r: 32, hint: 'Look at the butterfly fluttering near the right palms.' },
    { id: 'fountain-bird', name: 'Fountain Songbird', x: 300, y: 268, r: 34, hint: 'Examine the center tier of the stone fountain.' },
    { id: 'specimen-jar', name: 'Botanical Bell Jar', x: 102, y: 344, r: 34, hint: 'Check inside the glass cloche on the potting bench.' },
    { id: 'watering-can', name: 'Brass Watering Can', x: 176, y: 454, r: 36, hint: 'Compare the brass watering can beside the bench.' },
    { id: 'koi-pond', name: 'Koi Fish & Lotus', x: 374, y: 482, r: 36, hint: 'Look closely at the koi and lotus inside the pond.' },
    { id: 'mosaic-medallion', name: 'Mosaic Floor Rosette', x: 504, y: 416, r: 34, hint: 'Check the decorative tile medallion on the right path.' },
  ],
  render(ctx, isVariant) {
    const ink = '#1c2b22';

    // 1. Luminous Botanical Daylight Sky behind Glasshouse Dome
    verticalGrad(ctx, 0, 0, PLATE_W, 380, [
      [0, '#78c5e0'],
      [0.42, '#bfeaf0'],
      [0.85, '#ebf8db'],
      [1, '#cfe8c8'],
    ]);
    drawCloud(ctx, 134, 62, 0.9, '#ffffff', '#dff0f2');
    drawCloud(ctx, 474, 72, 1.0, '#ffffff', '#dff0f2');

    // Soft distant misty botanical park hills & cypress silhouettes outside the glasshouse
    ctx.save();
    ctx.fillStyle = 'rgba(130, 186, 150, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, 360);
    ctx.quadraticCurveTo(150, 268, 300, 312);
    ctx.quadraticCurveTo(450, 258, 600, 344);
    ctx.lineTo(600, 380);
    ctx.lineTo(0, 380);
    ctx.closePath();
    ctx.fill();
    // Faint sunlit cypress trees in outer garden
    ctx.fillStyle = 'rgba(92, 156, 118, 0.34)';
    for (const [tx, th] of [[86, 94], [122, 76], [222, 86], [380, 92], [416, 70], [516, 88]]) {
      ctx.beginPath();
      ctx.ellipse(tx, 340 - th * 0.45, 13, th * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Vaulted Victorian Wrought-Iron & Glass Conservatory Dome
    ctx.save();
    // Main glazed arch background tint
    ctx.beginPath();
    ctx.arc(300, 260, 266, Math.PI, 0, false);
    ctx.lineTo(566, 372);
    ctx.lineTo(34, 372);
    ctx.closePath();
    ctx.fillStyle = 'rgba(232, 250, 240, 0.36)';
    ctx.fill();

    // Concentric iron ribs
    ctx.strokeStyle = '#f2ede0';
    ctx.lineWidth = 4.5;
    for (const r of [266, 206, 146]) {
      ctx.beginPath();
      ctx.arc(300, 260, r, Math.PI, 0, false);
      ctx.stroke();
      ctx.strokeStyle = '#38574c';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.strokeStyle = '#f2ede0';
      ctx.lineWidth = 4.5;
    }

    // Radial mullions
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI + (i / 8) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(ang) * 90, 260 + Math.sin(ang) * 90);
      ctx.lineTo(300 + Math.cos(ang) * 266, 260 + Math.sin(ang) * 266);
      ctx.strokeStyle = '#3a594e';
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = '#f5f0e2';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Vertical tall glass walls below spring line + Victorian wrought-iron arch filigree
    for (let x = 44; x <= 556; x += 64) {
      inkRect(ctx, x - 3, 258, 6, 124, '#f0ead9', '#324d43', 1.2);
      if (x < 556) {
        ctx.beginPath();
        ctx.arc(x + 32, 290, 29, Math.PI, 0, false);
        ctx.strokeStyle = '#3a594e';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.strokeStyle = '#f5f0e2';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    inkRect(ctx, 20, 254, 560, 10, '#ebe3cf', '#324d43', 1.4, 2);
    // Low stone garden dwarf wall along bottom of glass panes
    inkRect(ctx, 0, 342, PLATE_W, 20, '#d8ceb7', '#324d43', 1.3);
    ctx.restore();

    // Sunbeams streaming diagonally down through glasshouse roof
    drawSunbeam(ctx, 240, 96, 175, 440, 62, 165, 'rgba(255, 252, 210, 0.2)');
    drawSunbeam(ctx, 360, 106, 430, 440, 58, 155, 'rgba(255, 252, 210, 0.18)');

    // DIFF #1: Cupola Roof Finial Crest at (300, 72), r=32
    ctx.save();
    // Base iron bracket
    inkRect(ctx, 282, 86, 36, 9, '#ebe2cc', ink, 1.3, 2);
    if (isVariant) {
      // Variant: Emerald crystal crescent spire with twin leaves
      ctx.beginPath();
      ctx.moveTo(300, 46);
      ctx.lineTo(311, 74);
      ctx.lineTo(300, 86);
      ctx.lineTo(289, 74);
      ctx.closePath();
      ctx.fillStyle = '#29b388';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Silver crescent accent
      ctx.beginPath();
      ctx.arc(300, 68, 9, 0.3, Math.PI * 1.6);
      ctx.strokeStyle = '#fff5cc';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    } else {
      // Original: Gilded sunburst weathervane medallion
      ctx.strokeStyle = '#d4a342';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(278, 72);
      ctx.lineTo(322, 72);
      ctx.stroke();
      drawStar(ctx, 300, 68, 10, 18, 10, '#ffd45e', ink, 1.3);
      ctx.beginPath();
      ctx.arc(300, 68, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#e07a38';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();

    // 3. Lush Background Botanical Palms & Feathery Fronds along left & right walls
    const drawPalmFan = (ox, oy, count, len, spread, startAng) => {
      ctx.save();
      for (let i = 0; i < count; i++) {
        const ang = startAng + (i / (count - 1) - 0.5) * spread;
        const ex = ox + Math.cos(ang) * len;
        const ey = oy + Math.sin(ang) * len;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.quadraticCurveTo(ox + Math.cos(ang - 0.22) * len * 0.58, oy + Math.sin(ang - 0.22) * len * 0.58, ex, ey);
        ctx.quadraticCurveTo(ox + Math.cos(ang + 0.22) * len * 0.58, oy + Math.sin(ang + 0.22) * len * 0.58, ox, oy);
        ctx.fillStyle = i % 2 === 0 ? '#2b7d4b' : '#459e5f';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.restore();
    };
    drawPalmFan(42, 326, 7, 118, 1.65, -Math.PI * 0.44);
    drawPalmFan(558, 326, 7, 118, 1.65, -Math.PI * 0.56);
    drawFoliageCluster(ctx, 56, 268, 56, 76, ['#16452c', '#2b7346', '#5cb06c'], 301, ink);
    drawFoliageCluster(ctx, 544, 266, 58, 78, ['#16452c', '#286e43', '#56a866'], 302, ink);
    drawFoliageCluster(ctx, 182, 314, 48, 44, ['#1a4f32', '#31804e', '#65ba72'], 303, ink);
    drawFoliageCluster(ctx, 420, 314, 50, 44, ['#1a4f32', '#31804e', '#65ba72'], 304, ink);
    // Decorative climbing crimson & gold roses tucked in the greenery
    for (const [rx, ry, rc] of [
      [62, 242, '#f07ca0'], [84, 276, '#ffd666'], [196, 304, '#f07ca0'],
      [408, 302, '#ffd666'], [534, 248, '#f07ca0'], [514, 286, '#ffd666'],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fillStyle = rc;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // 4. Hanging Woven Planter Baskets (Left & Right)
    // Right hanging basket (identical on both)
    ctx.strokeStyle = '#5c4632';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(468, 90);
    ctx.lineTo(454, 120);
    ctx.moveTo(468, 90);
    ctx.lineTo(482, 120);
    ctx.stroke();
    // Wait: butterfly is at (468, 162)! Keep right basket high at y=104..124, well clear of butterfly!
    drawCeramicPot(ctx, 468, 126, 30, 16, '#b87c4a', '#d69963', ink);
    drawFoliageCluster(ctx, 468, 106, 22, 11, ['#1d5734', '#378750', '#70bf74'], 306, ink);

    // Left hanging basket chains + DIFF #2: Hanging Fern Basket Blossoms at (132, 160), r=34
    ctx.strokeStyle = '#5c4632';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(132, 92);
    ctx.lineTo(116, 152);
    ctx.moveTo(132, 92);
    ctx.lineTo(148, 152);
    ctx.stroke();
    ctx.save();
    // Woven wicker bowl
    ctx.beginPath();
    ctx.arc(132, 154, 21, 0, Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#b87d44';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    drawFoliageCluster(ctx, 132, 148, 25, 11, ['#1a4f30', '#33804c', '#69ba70'], 308, ink);
    // Blossoms strictly inside r=34 around (132, 160)
    const basketBlooms = [
      [115, 160], [126, 168], [138, 167], [148, 159], [132, 153],
    ];
    for (const [bx, by] of basketBlooms) {
      if (isVariant) {
        // Variant: Bright golden marigold blooms
        drawStar(ctx, bx, by, 7, 6.2, 3.2, '#ffbe33', ink, 0.9);
      } else {
        // Original: Drooping magenta-violet fuchsia bells
        ctx.beginPath();
        ctx.ellipse(bx, by + 3, 4.5, 6.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#c43b8c';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx, by + 8, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#f8e6ff';
        ctx.fill();
      }
    }
    ctx.restore();

    // DIFF #3: Fluttering Butterfly near right palms at (468, 162), r=32
    ctx.save();
    ctx.translate(468, 162);
    ctx.rotate(isVariant ? 0.34 : -0.26);
    const wingOuter = isVariant ? '#2287e6' : '#f28424';
    const wingInner = isVariant ? '#7ce6ff' : '#ffd25a';
    // Upper wings
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(dir * 12, -5, 13, 9, dir * -0.35, 0, Math.PI * 2);
      ctx.fillStyle = wingOuter;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(dir * 11, -5, 7, 4.5, dir * -0.35, 0, Math.PI * 2);
      ctx.fillStyle = wingInner;
      ctx.fill();
      // Lower wings
      ctx.beginPath();
      ctx.ellipse(dir * 9, 7, 8.5, 7, dir * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = wingOuter;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Wing spot
      ctx.beginPath();
      ctx.arc(dir * 10, 8, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    // Body & antennae
    inkRect(ctx, -2, -9, 4, 19, '#241b16', ink, 0.8, 2);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-1, -9);
    ctx.quadraticCurveTo(-6, -16, -9, -15);
    ctx.moveTo(1, -9);
    ctx.quadraticCurveTo(6, -16, 9, -15);
    ctx.stroke();
    ctx.restore();

    // 5. Limestone & Sage-Terracotta Checkered Conservatory Terrace (y = 358..588)
    verticalGrad(ctx, 0, 358, PLATE_W, 230, [
      [0, '#e3d8be'],
      [0.5, '#d1c3a5'],
      [1, '#b5a384'],
    ]);
    // Warm alternating limestone & muted sage-slate checkered perspective floor tiles
    ctx.save();
    for (let row = 0; row < 7; row++) {
      const y0 = 358 + row * 33;
      const y1 = y0 + 33;
      const s0 = 1 + (row / 7) * 0.45;
      const s1 = 1 + ((row + 1) / 7) * 0.45;
      for (let col = -3; col <= 11; col++) {
        if ((row + col) % 2 !== 0) continue;
        const x0a = 300 + (col * 58 - 300) * s0;
        const x0b = 300 + ((col + 1) * 58 - 300) * s0;
        const x1b = 300 + ((col + 1) * 58 - 300) * s1;
        const x1a = 300 + (col * 58 - 300) * s1;
        ctx.beginPath();
        ctx.moveTo(x0a, y0);
        ctx.lineTo(x0b, y0);
        ctx.lineTo(x1b, y1);
        ctx.lineTo(x1a, y1);
        ctx.closePath();
        ctx.fillStyle = 'rgba(130, 148, 126, 0.24)';
        ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(66, 56, 44, 0.25)';
    ctx.lineWidth = 1.1;
    for (let row = 0; row < 7; row++) {
      const ty = 358 + row * 33;
      ctx.beginPath();
      ctx.moveTo(0, ty);
      ctx.lineTo(PLATE_W, ty);
      ctx.stroke();
    }
    for (let col = -3; col <= 11; col++) {
      ctx.beginPath();
      ctx.moveTo(col * 58, 358);
      ctx.lineTo(300 + (col * 58 - 300) * 1.45, PLATE_H);
      ctx.stroke();
    }
    ctx.restore();

    // DIFF #8: Decorative Mosaic Tile Medallion on right floor at (504, 416), r=34
    ctx.save();
    ctx.translate(504, 416);
    ctx.scale(1, 0.68);
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#f2e8d2';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    if (isVariant) {
      // Variant: Cobalt & emerald concentric diamond tile inlay
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(24, 0);
      ctx.lineTo(0, 24);
      ctx.lineTo(-24, 0);
      ctx.closePath();
      ctx.fillStyle = '#2466a8';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(13, 0);
      ctx.lineTo(0, 13);
      ctx.lineTo(-13, 0);
      ctx.closePath();
      ctx.fillStyle = '#3dc28d';
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: Terracotta & amber 8-point botanical sun mosaic
      drawStar(ctx, 0, 0, 8, 25, 11, '#c95c3c', ink, 1.4);
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#f2c85b';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();

    // 6. Central Tiered Stone Fountain (x=236..364, y=236..384)
    ctx.save();
    // Fountain lower stone basin
    ctx.beginPath();
    ctx.ellipse(300, 362, 68, 22, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#b5ab99';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(300, 356, 58, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#47a9b8';
    ctx.fill();
    ctx.stroke();

    // Carved stone pedestal & middle bowl
    inkRect(ctx, 286, 304, 28, 52, '#cfc6b4', ink, 1.4, 3);
    ctx.beginPath();
    ctx.ellipse(300, 304, 42, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#dcd4c3';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(300, 301, 34, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#62c4d1';
    ctx.fill();

    // Shimmering cascading water arcs (identical on both)
    ctx.strokeStyle = 'rgba(225, 252, 255, 0.78)';
    ctx.lineWidth = 2.2;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(300 + dir * 26, 306);
      ctx.quadraticCurveTo(300 + dir * 42, 326, 300 + dir * 44, 354);
      ctx.stroke();
    }
    ctx.restore();

    // DIFF #4: Fountain Upper Crest — Perched Songbird vs Blooming Lotus Finial at (300, 268), r=34
    ctx.save();
    // Upper stone stem (y=276..298)
    inkRect(ctx, 293, 278, 14, 22, '#d9d1c0', ink, 1.3, 2);
    ctx.beginPath();
    ctx.ellipse(300, 278, 20, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#e6dfd0';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    if (isVariant) {
      // Variant: Carved pink-and-gold water lily fountain spout spraying twin jets (no bird)
      for (const ang of [-0.55, 0, 0.55]) {
        ctx.save();
        ctx.translate(300, 272);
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
      // Twin water arc droplets inside r=34
      ctx.strokeStyle = '#9cf0ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(300, 258);
      ctx.quadraticCurveTo(282, 246, 276, 274);
      ctx.moveTo(300, 258);
      ctx.quadraticCurveTo(318, 246, 324, 274);
      ctx.stroke();
    } else {
      // Original: Charming turquoise-blue songbird perched atop the stone rim
      ctx.beginPath();
      ctx.ellipse(298, 266, 12, 8.5, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = '#2ea3b8';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      // Warm orange breast
      ctx.beginPath();
      ctx.ellipse(303, 268, 6.5, 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#f29849';
      ctx.fill();
      // Tail
      ctx.beginPath();
      ctx.moveTo(288, 266);
      ctx.lineTo(276, 260);
      ctx.lineTo(282, 271);
      ctx.closePath();
      ctx.fillStyle = '#1e768a';
      ctx.fill();
      ctx.stroke();
      // Head & golden beak
      ctx.beginPath();
      ctx.arc(309, 258, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#2ea3b8';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(314, 257);
      ctx.lineTo(321, 259);
      ctx.lineTo(314, 261);
      ctx.closePath();
      ctx.fillStyle = '#ffd052';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#141c1a';
      ctx.beginPath();
      ctx.arc(311, 257, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 7. Wooden Botanical Potting Bench (left midground x=24..186, y=360..464)
    drawWoodPlank(ctx, 36, 378, 12, 84, '#6e472b', '#472c1a', 310, ink);
    drawWoodPlank(ctx, 162, 378, 12, 84, '#6e472b', '#472c1a', 311, ink);
    drawWoodPlank(ctx, 26, 368, 158, 13, '#9c6841', '#6e4629', 312, ink);
    drawWoodPlank(ctx, 36, 424, 136, 9, '#825433', '#5c3920', 313, ink);

    // Small terracotta seedling pots on left of bench (identical)
    drawCeramicPot(ctx, 54, 368, 22, 18, '#c76843', '#df855e', ink);
    drawFoliageCluster(ctx, 54, 344, 14, 12, ['#1e5733', '#3a8c52', '#70bf74'], 315, ink);
    drawCeramicPot(ctx, 152, 368, 20, 16, '#487f7c', '#68a39f', ink);
    drawFoliageCluster(ctx, 152, 348, 12, 10, ['#1e5733', '#3a8c52', '#70bf74'], 316, ink);

    // DIFF #5: Glass Botanical Specimen Bell Jar at (102, 344), r=34
    ctx.save();
    // Wooden cloche base
    inkRect(ctx, 82, 362, 40, 6, '#5c381f', ink, 1.2, 2);
    // Specimen inside bell jar: Blooming Pink Orchid vs Spotted Amber Toadstools
    if (isVariant) {
      // Variant: Glowing spotted red-cap mushroom cluster
      for (const [mx, my, mw, mh] of [[95, 350, 9, 12], [108, 346, 11, 16], [102, 355, 7, 7]]) {
        inkRect(ctx, mx - 2.5, my, 5, mh, '#f5ebd6', ink, 1, 1);
        ctx.beginPath();
        ctx.arc(mx, my + 2, mw, Math.PI, 0, false);
        ctx.closePath();
        ctx.fillStyle = '#d93d32';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.fillStyle = '#fff5d6';
        ctx.beginPath();
        ctx.arc(mx - 3, my - 2, 1.6, 0, Math.PI * 2);
        ctx.arc(mx + 3, my - 3, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Original: Tall exotic pink-and-gold orchid stem
      ctx.strokeStyle = '#2d7a45';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(102, 362);
      ctx.quadraticCurveTo(99, 344, 104, 330);
      ctx.stroke();
      for (const [ox, oy] of [[97, 346], [108, 340], [102, 330]]) {
        ctx.beginPath();
        ctx.arc(ox, oy, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = '#f078b4';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ox, oy, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe375';
        ctx.fill();
      }
    }
    // Translucent glass cloche dome & specular gleam
    ctx.beginPath();
    ctx.arc(102, 342, 18, Math.PI, 0, false);
    ctx.lineTo(120, 362);
    ctx.lineTo(84, 362);
    ctx.closePath();
    ctx.fillStyle = 'rgba(220, 250, 255, 0.28)';
    ctx.fill();
    ctx.strokeStyle = '#629299';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(102, 321, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#e0f7fa';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // DIFF #6: Copper-Brass Watering Can beside bench at (176, 454), r=36
    ctx.save();
    ctx.translate(176, 454);
    if (isVariant) {
      ctx.scale(-1, 1);
    }
    // Spout & rose sprinkler head
    ctx.beginPath();
    ctx.moveTo(11, 5);
    ctx.lineTo(27, -12);
    ctx.lineTo(23, -15);
    ctx.lineTo(8, -2);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#389e95' : '#d99643';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(27, -14, 5, 3, -0.7, 0, Math.PI * 2);
    ctx.fillStyle = '#f2cc6e';
    ctx.fill();
    ctx.stroke();
    // Curved rear handle
    ctx.beginPath();
    ctx.arc(-13, 0, 10, Math.PI * 0.45, Math.PI * 1.55, false);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.4;
    ctx.stroke();
    ctx.strokeStyle = isVariant ? '#389e95' : '#c98434';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    // Cylindrical can body
    inkRect(ctx, -13, -12, 25, 28, isVariant ? '#2b8a83' : '#df9d48', ink, 1.5, 4);
    // Decorative brass band across body
    inkRect(ctx, -13, -1, 25, 6, isVariant ? '#f2cf72' : '#9c5b22', ink, 1);
    // Specular highlight
    ctx.fillStyle = 'rgba(255, 248, 224, 0.34)';
    ctx.fillRect(-9, -10, 4.5, 24);
    ctx.restore();

    // 8. Foreground Crystal Koi Pond & Lily Pads (center-right x=230..532, y=444..568)
    ctx.save();
    // Carved stone pond curbing
    ctx.beginPath();
    ctx.ellipse(382, 508, 152, 56, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#c4baa6';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Shimmering pond interior
    ctx.beginPath();
    ctx.ellipse(382, 508, 138, 45, 0, 0, Math.PI * 2);
    ctx.clip();
    drawWaterSurface(ctx, 240, 460, 286, 100, '#2ea1a8', '#166673', 'rgba(218, 252, 255, 0.35)', 325);

    // Static green lily pads (outside diff #7 circle at 374, 482 r=36)
    const drawPad = (px, py, pr, notchAng) => {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.arc(px, py, pr, notchAng + 0.3, notchAng + Math.PI * 2 - 0.3);
      ctx.closePath();
      ctx.fillStyle = '#3c9957';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };
    drawPad(292, 506, 17, 0.4);
    drawPad(458, 514, 19, 2.2);
    drawPad(326, 534, 15, 1.3);
    drawPad(432, 484, 14, 3.8);

    // DIFF #7: Darting Koi Fish & Floating Lotus Bloom at (374, 482), r=36
    ctx.save();
    // Lotus lily pad & bloom at (358, 482)
    drawPad(358, 488, 13, 0.8);
    // Lotus flower: Pink lotus vs Bright Golden-Yellow lotus
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(358 + Math.cos(a) * 5, 483 + Math.sin(a) * 3.5, 4.5, 2.8, a, 0, Math.PI * 2);
      ctx.fillStyle = isVariant ? '#ffe052' : '#f78cb8';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(358, 483, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#d96926' : '#ffe46b';
    ctx.fill();

    // Koi fish at (388, 492) — flips direction & switches orange-white vs gold-cobalt!
    ctx.translate(388, 492);
    if (isVariant) {
      ctx.scale(-1, 1);
    }
    // Tail fin
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(20, -6);
    ctx.lineTo(18, 0);
    ctx.lineTo(20, 6);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#ffd859' : '#ff6f3c';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    ctx.stroke();
    // Koi body
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#fff9e6' : '#f25729';
    ctx.fill();
    ctx.stroke();
    // Calico markings
    ctx.beginPath();
    ctx.arc(-4, -1, 4, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#f2b830' : '#fff6e8';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, 1, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#2b5ea8' : '#261e1a';
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // Foreground corner botanical leaves framing the conservatory edges
    drawFoliageCluster(ctx, 42, 548, 48, 36, ['#143d25', '#286b40', '#58ad68'], 340, ink);
    drawFoliageCluster(ctx, 560, 550, 44, 34, ['#143d25', '#286b40', '#58ad68'], 341, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, 'rgba(18, 36, 26, 0.2)');
  },
};
