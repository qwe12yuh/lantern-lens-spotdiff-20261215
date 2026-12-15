// Chapter IV: Starlight Cartographer's Loft — 9 art-integrated differences.
// Velvet midnight skylight, constellation charts, brass orrery, telescope, snowy owl & candles.

import {
  applyPaperFinish,
  createRng,
  drawBookRow,
  drawStar,
  drawWarmGlow,
  drawWoodPlank,
  inkRect,
  roundedRectPath,
  verticalGrad,
} from '../artKit.js';
import { PALETTE, PLATE_H, PLATE_W } from '../config.js';

export const CARTOGRAPHER_SCENE = {
  id: 'cartographer',
  roman: 'IV',
  title: "Starlight Cartographer's Loft",
  subtitle: 'Brass astrolabes, moonlit constellations, and ancient parchment charts.',
  timeLimit: 130,
  paletteAccent: '#8ea8f2',
  diffs: [
    { id: 'crescent-moon', name: 'Skylight Crescent Moon', x: 248, y: 92, r: 34, hint: 'Check the glowing moon inside the circular skylight.' },
    { id: 'constellation-star', name: 'Star Constellation', x: 382, y: 114, r: 34, hint: 'Compare the golden constellation lines on the right of the skylight.' },
    { id: 'barn-owl', name: 'Perched Barn Owl', x: 112, y: 174, r: 34, hint: 'Look at the snowy owl perched on the left attic beam.' },
    { id: 'hanging-astrolabe', name: 'Brass Astrolabe Tassel', x: 502, y: 184, r: 32, hint: 'Inspect the brass astrolabe hanging from the right beam.' },
    { id: 'brass-telescope', name: 'Refractor Telescope', x: 472, y: 298, r: 36, hint: 'Compare the brass telescope mounted on its tripod.' },
    { id: 'planetary-orrery', name: 'Planetary Orrery', x: 162, y: 332, r: 36, hint: 'Examine the orbiting planets on the brass orrery.' },
    { id: 'compass-rose', name: 'Chart Compass Rose', x: 312, y: 424, r: 36, hint: 'Look closely at the compass rose on the unrolled map.' },
    { id: 'triple-candles', name: 'Brass Candlestick Flames', x: 92, y: 464, r: 36, hint: 'Count the flickering candle flames on the left desk.' },
    { id: 'inkwell-quill', name: 'Inkwell & Feather Quill', x: 486, y: 474, r: 36, hint: 'Check the quill pen and wax seal on the right desk.' },
  ],
  render(ctx, isVariant) {
    const ink = PALETTE.inkSlate;

    // 1. Deep Midnight Attic Wood Paneling & Timber Roof Slopes
    verticalGrad(ctx, 0, 0, PLATE_W, PLATE_H, [
      [0, '#141b30'],
      [0.45, '#1d243d'],
      [0.72, '#27202e'],
      [1, '#1a141c'],
    ]);

    // Vertical dark timber tongue-and-groove attic wall planks
    ctx.strokeStyle = 'rgba(8, 10, 20, 0.36)';
    ctx.lineWidth = 1.4;
    for (let px = 22; px < PLATE_W; px += 28) {
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, 366);
      ctx.stroke();
    }

    // Sloped attic timber rafters + draped velvet observatory curtains
    ctx.save();
    ctx.fillStyle = '#302018';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(192, 0);
    ctx.lineTo(0, 178);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5c3c26';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(PLATE_W, 0);
    ctx.lineTo(408, 0);
    ctx.lineTo(PLATE_W, 178);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draped crimson velvet corner swags framing upper attic loft
    ctx.fillStyle = '#591e2b';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(106, 0);
    ctx.quadraticCurveTo(64, 62, 0, 118);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d9ac52';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(PLATE_W, 0);
    ctx.lineTo(PLATE_W - 106, 0);
    ctx.quadraticCurveTo(PLATE_W - 64, 62, PLATE_W, 118);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hanging antique framed celestial hemisphere map on right wall (outside diff zones)
    inkRect(ctx, 434, 224, 52, 34, '#6e452a', ink, 1.4, 2);
    inkRect(ctx, 439, 229, 42, 24, '#e6d3ab', ink, 1);
    ctx.strokeStyle = '#2d4675';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(451, 241, 8, 0, Math.PI * 2);
    ctx.arc(469, 241, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 2. Vast Circular Observatory Skylight (centered at 300, 148, r=128)
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 148, 126, 0, Math.PI * 2);
    const nightGrad = ctx.createRadialGradient(300, 118, 12, 300, 148, 134);
    nightGrad.addColorStop(0, '#243c70');
    nightGrad.addColorStop(0.6, '#14224a');
    nightGrad.addColorStop(1, '#0a1128');
    ctx.fillStyle = nightGrad;
    ctx.fill();
    ctx.clip();

    // Deterministic distant starfield outside diff circles
    const starRng = createRng(401);
    for (let i = 0; i < 65; i++) {
      const sx = 174 + starRng() * 252;
      const sy = 22 + starRng() * 252;
      // Keep clear of moon & constellation diff zones
      if (Math.hypot(sx - 248, sy - 92) < 35) continue;
      if (Math.hypot(sx - 382, sy - 114) < 35) continue;
      const sr = 0.7 + starRng() * 1.4;
      ctx.fillStyle = i % 3 === 0 ? '#ffe8a8' : '#d6e7ff';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle glowing Milky Way arc
    ctx.strokeStyle = 'rgba(130, 170, 255, 0.14)';
    ctx.lineWidth = 30;
    ctx.beginPath();
    ctx.arc(280, 260, 165, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // DIFF #1: Glowing Crescent Moon at (248, 92), r=34
    ctx.save();
    drawWarmGlow(ctx, 248, 92, 30, 'rgba(255, 240, 184, 0.36)', 'rgba(160, 200, 255, 0.12)');
    ctx.translate(248, 92);
    if (isVariant) {
      // Variant: Waning silver-cyan crescent facing left + golden ringed star beside it
      ctx.beginPath();
      ctx.arc(2, 0, 17, 0, Math.PI * 2);
      ctx.fillStyle = '#c8f0ff';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(10, -2, 14.5, 0, Math.PI * 2);
      ctx.fillStyle = '#1b3060';
      ctx.fill();
      drawStar(ctx, 16, -9, 4, 7.5, 2.5, '#ffd466', ink, 0.8);
    } else {
      // Original: Waxing warm amber-gold crescent facing right
      ctx.beginPath();
      ctx.arc(-2, 0, 17, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe596';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-10, -2, 14.5, 0, Math.PI * 2);
      ctx.fillStyle = '#1b3060';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-16, 10, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff5cc';
      ctx.fill();
    }
    ctx.restore();

    // DIFF #2: Golden Constellation Lines at (382, 114), r=34
    ctx.save();
    if (isVariant) {
      // Variant: Emerald-cyan diamond crown constellation with 5 bright stars
      const pts = [[362, 118], [374, 96], [392, 98], [402, 120], [382, 132]];
      ctx.strokeStyle = 'rgba(110, 240, 224, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.stroke();
      for (const [px, py] of pts) {
        drawStar(ctx, px, py, 4, 6.2, 2.1, '#8ef7eb', '#10223d', 0.7);
      }
    } else {
      // Original: Golden zig-zag Cassiopeia constellation arc
      const pts = [[358, 104], [370, 122], [383, 106], [394, 124], [406, 102]];
      ctx.strokeStyle = 'rgba(255, 214, 107, 0.88)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
      for (const [px, py] of pts) {
        drawStar(ctx, px, py, 5, 5.8, 2.4, '#ffe17a', '#1d2440', 0.7);
      }
    }
    ctx.restore();

    // Skylight wrought-iron circular mullions (crosshair bars)
    ctx.strokeStyle = '#382a23';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(300, 22);
    ctx.lineTo(300, 274);
    ctx.moveTo(174, 148);
    ctx.lineTo(426, 148);
    ctx.stroke();
    ctx.restore();

    // Heavy Brass & Oak Circular Skylight Rim with engraved zodiac degree ticks
    ctx.beginPath();
    ctx.arc(300, 148, 127, 0, Math.PI * 2);
    ctx.strokeStyle = '#4a3121';
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.strokeStyle = '#d4a650';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    for (let deg = 0; deg < 24; deg++) {
      const a = (deg / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(a) * 123, 148 + Math.sin(a) * 123);
      ctx.lineTo(300 + Math.cos(a) * 130, 148 + Math.sin(a) * 130);
      ctx.strokeStyle = deg % 2 === 0 ? '#ffe08a' : '#a87d34';
      ctx.lineWidth = deg % 2 === 0 ? 1.8 : 1;
      ctx.stroke();
    }

    // 3. Exposed Attic Crossbeams & Left/Right Bookshelves
    drawWoodPlank(ctx, 0, 206, 174, 14, '#6e452b', '#472a18', 410, ink);
    drawWoodPlank(ctx, 426, 140, 174, 14, '#6e452b', '#472a18', 411, ink);

    // Rolled map cubby & antique books on far left wall (x=14..118, y=224..346)
    drawWoodPlank(ctx, 14, 294, 106, 10, '#784c30', '#4f301c', 412, ink);
    drawBookRow(ctx, 18, 232, 62, [
      { w: 16, h: 52, color: '#2b476b', highlight: '#436996', shade: '#182b42' },
      { w: 18, h: 58, color: '#7a2c38', highlight: '#a1404f', shade: '#4d1921' },
      { w: 14, h: 48, color: '#a87d32', highlight: '#cc9f4d', shade: '#6e4f1b' },
      { w: 17, h: 55, color: '#2a5952', highlight: '#407d74', shade: '#183833' },
      { w: 15, h: 50, color: '#5c3b6b', highlight: '#7d558f', shade: '#3a2245' },
    ], ink);

    // DIFF #3: Perched Snowy Barn Owl on left beam at (112, 178), r=34
    ctx.save();
    // Perched claws on beam top (y=205)
    ctx.strokeStyle = '#d49a4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(106, 203);
    ctx.lineTo(106, 208);
    ctx.moveTo(118, 203);
    ctx.lineTo(118, 208);
    ctx.stroke();
    // Owl speckled oval body
    ctx.beginPath();
    ctx.ellipse(112, 186, 16, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#d8c2a6' : '#f2eadb';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Folded wing contours
    ctx.beginPath();
    ctx.ellipse(100, 188, 6.5, 14, 0.15, 0, Math.PI * 2);
    ctx.ellipse(124, 188, 6.5, 14, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#8f6b4e' : '#c9b393';
    ctx.fill();
    ctx.stroke();
    // Owl round head
    ctx.beginPath();
    ctx.arc(112, 166, 13.5, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#d8c2a6' : '#faf3e6';
    ctx.fill();
    ctx.stroke();
    // Heart-shaped facial disc
    ctx.beginPath();
    ctx.ellipse(112, 168, 10.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff9ee';
    ctx.fill();

    if (isVariant) {
      // Variant: Horned owl ear tufts + sleepy curved eyes + tiny red neckerchief!
      ctx.beginPath();
      ctx.moveTo(101, 157);
      ctx.lineTo(95, 146);
      ctx.lineTo(107, 154);
      ctx.closePath();
      ctx.moveTo(123, 157);
      ctx.lineTo(129, 146);
      ctx.lineTo(117, 154);
      ctx.closePath();
      ctx.fillStyle = '#8f6b4e';
      ctx.fill();
      ctx.stroke();
      // Sleepy closed eyes
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(107, 167, 3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(117, 167, 3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      // Crimson scarf bow
      inkRect(ctx, 101, 177, 22, 5, '#c7363e', ink, 1, 2);
    } else {
      // Original: Smooth snowy owl head + wide glowing amber eyes open!
      for (const ex of [107, 117]) {
        ctx.beginPath();
        ctx.arc(ex, 166, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = '#ffb833';
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex + 0.6, 166, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#141118';
        ctx.fill();
      }
    }
    // Golden hooked beak
    ctx.beginPath();
    ctx.moveTo(109.5, 169);
    ctx.lineTo(114.5, 169);
    ctx.lineTo(112, 174);
    ctx.closePath();
    ctx.fillStyle = '#e8a83c';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // DIFF #4: Suspended Brass Astrolabe on right beam at (502, 184), r=32
    ctx.save();
    // Suspension chain from beam (y=154..164)
    ctx.strokeStyle = '#d4a952';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(502, 154);
    ctx.lineTo(502, 164);
    ctx.stroke();
    // Outer brass astrolabe ring
    ctx.beginPath();
    ctx.arc(502, 180, 17, 0, Math.PI * 2);
    ctx.strokeStyle = '#e5be64';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    ctx.stroke();
    // Inner celestial ring
    ctx.beginPath();
    ctx.arc(502, 180, 10.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#c4933b';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Diagonal sighting rule pointer (rotates between plates)
    ctx.save();
    ctx.translate(502, 180);
    ctx.rotate(isVariant ? -0.68 : 0.68);
    inkRect(ctx, -18, -2, 36, 4, '#ffd97a', ink, 1, 1);
    ctx.restore();
    // Hanging silk tassel below astrolabe: Crimson vs Emerald-Teal
    ctx.beginPath();
    ctx.moveTo(502, 197);
    ctx.lineTo(494, 212);
    ctx.lineTo(510, 212);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#2bc49a' : '#d63344';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(502, 199, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#f5d273';
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 4. Mahogany Tripod & DIFF #5: Brass Refractor Telescope at (472, 298), r=36
    // Tripod wooden legs (below y=322, outside diff circle)
    ctx.strokeStyle = '#5e3922';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(476, 326);
    ctx.lineTo(440, 412);
    ctx.moveTo(476, 326);
    ctx.lineTo(476, 416);
    ctx.moveTo(476, 326);
    ctx.lineTo(516, 412);
    ctx.stroke();

    ctx.save();
    ctx.translate(472, 298);
    // Brass tripod head pivot
    ctx.beginPath();
    ctx.arc(4, 16, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#c4933f';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillRect(1, 5, 6, 12);

    // Telescope optical tube tilted up-left toward skylight
    ctx.rotate(-0.44);
    if (isVariant) {
      // Variant: Sleek cobalt-enamel & silver telescope barrel + NO top finder scope + brass cap on eyepiece
      inkRect(ctx, -28, -9, 54, 16, '#2b619e', ink, 1.4, 3);
      inkRect(ctx, -32, -11, 10, 20, '#d6e3f0', ink, 1.3, 2);
      inkRect(ctx, 26, -6, 10, 10, '#f0c75e', ink, 1.2, 2);
      // Silver decorative rings
      inkRect(ctx, -6, -9.5, 5, 17, '#e2edf7', ink, 1);
      inkRect(ctx, 10, -9.5, 5, 17, '#e2edf7', ink, 1);
    } else {
      // Original: Burnished antique-gold brass tube WITH mounted top finder-scope tube!
      inkRect(ctx, -28, -8, 54, 15, '#e0b052', ink, 1.4, 3);
      inkRect(ctx, -32, -10, 9, 19, '#f5d27a', ink, 1.3, 2);
      inkRect(ctx, 26, -5, 10, 9, '#b58333', ink, 1.2, 2);
      // Small mounted finder-scope on top
      inkRect(ctx, -12, -18, 26, 6, '#f5d27a', ink, 1.2, 2);
      inkRect(ctx, -6, -12, 3, 5, '#8c6020', ink, 1);
      inkRect(ctx, 8, -12, 3, 5, '#8c6020', ink, 1);
    }
    ctx.restore();

    // 5. Heavy Oak Cartographer's Drafting Desk (y = 354..588)
    drawWoodPlank(ctx, 0, 366, PLATE_W, 22, '#7d4d2e', '#52301b', 420, ink);
    // Perspective oak tabletop surface
    verticalGrad(ctx, 0, 388, PLATE_W, 200, [
      [0, '#5e3820'],
      [0.45, '#4c2c18'],
      [1, '#361e10'],
    ]);
    // Desk plank seams
    ctx.strokeStyle = 'rgba(20, 10, 6, 0.35)';
    ctx.lineWidth = 1.4;
    for (let dy = 428; dy <= 558; dy += 42) {
      ctx.beginPath();
      ctx.moveTo(0, dy);
      ctx.lineTo(PLATE_W, dy);
      ctx.stroke();
    }

    // Rolled parchment scroll tubes stacked at back-right of desk (identical)
    inkRect(ctx, 376, 356, 76, 13, '#efe0be', ink, 1.2, 5);
    inkRect(ctx, 384, 344, 68, 12, '#e8d5ad', ink, 1.2, 5);
    inkRect(ctx, 414, 344, 8, 25, '#a83238', ink, 1);

    // DIFF #6: Mechanical Brass Planetary Orrery on left desk at (162, 332), r=36
    ctx.save();
    ctx.translate(162, 332);
    // Brass tiered base resting on desk edge
    inkRect(ctx, -20, 26, 40, 8, '#c99742', ink, 1.3, 2);
    inkRect(ctx, -10, 18, 20, 8, '#a6762a', ink, 1.2, 2);
    // Central spindle & glowing brass Sun sphere
    inkRect(ctx, -2.5, -6, 5, 25, '#e8bf64', ink, 1);
    ctx.beginPath();
    ctx.arc(0, -6, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd761';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    // Orbiting brass arm
    ctx.strokeStyle = '#e5be64';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, -4, 28, 11, -0.18, 0, Math.PI * 2);
    ctx.stroke();

    if (isVariant) {
      // Variant: Ringed emerald-jade Saturn sphere on LEFT-LOWER arm + crimson moon on RIGHT
      ctx.beginPath();
      ctx.arc(-20, 4, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#33ba9c';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(-20, 4, 15, 4.2, -0.3, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffe58f';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(23, -12, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#e04f43';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else {
      // Original: Ringed cobalt-blue Saturn sphere on RIGHT-UPPER arm + ivory moon on LEFT
      ctx.beginPath();
      ctx.arc(20, -11, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = '#3b73c9';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(20, -11, 15, 4.2, 0.25, 0, Math.PI * 2);
      ctx.strokeStyle = '#f5d47a';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-22, 4, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#e8e2d3';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();

    // 6. Unrolled Antique Celestial & Nautical Parchment Chart (center desk x=166..444, y=384..552)
    ctx.save();
    // Map drop shadow
    ctx.fillStyle = 'rgba(15, 8, 5, 0.4)';
    ctx.fillRect(172, 392, 274, 162);
    // Warm aged parchment sheet
    verticalGrad(ctx, 168, 386, 274, 162, [
      [0, '#f7e9c8'],
      [0.5, '#ecd7ad'],
      [1, '#dec392'],
    ]);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(168, 386, 274, 162);

    // Rolled parchment scroll edges left & right
    inkRect(ctx, 156, 382, 16, 170, '#dfca9f', ink, 1.5, 6);
    inkRect(ctx, 438, 382, 16, 170, '#dfca9f', ink, 1.5, 6);

    // Map border, rhumb lines & painted archipelago islands (outside diff #7 at 312, 424 r=36)
    ctx.strokeStyle = '#6b4d32';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(178, 396, 254, 142);

    // Painted vintage map islands in corners of chart
    ctx.fillStyle = '#9db58d';
    ctx.strokeStyle = '#5c4630';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(216, 444, 24, 15, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(234, 508, 30, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(394, 496, 26, 16, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dotted sea-voyage route line, decorative wave ticks & brass dividers on chart
    ctx.strokeStyle = 'rgba(72, 92, 118, 0.35)';
    ctx.lineWidth = 1;
    for (const [wx, wy] of [[248, 416], [372, 418], [286, 484], [344, 514]]) {
      ctx.beginPath();
      ctx.moveTo(wx - 10, wy);
      ctx.quadraticCurveTo(wx - 5, wy - 3, wx, wy);
      ctx.quadraticCurveTo(wx + 5, wy - 3, wx + 10, wy);
      ctx.stroke();
    }
    // Tiny vintage sailing caravel etched on lower-right sea
    ctx.fillStyle = '#6b4d32';
    ctx.beginPath();
    ctx.moveTo(342, 492);
    ctx.lineTo(360, 492);
    ctx.lineTo(356, 498);
    ctx.lineTo(346, 498);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(351, 492);
    ctx.lineTo(351, 476);
    ctx.quadraticCurveTo(359, 482, 351, 488);
    ctx.fillStyle = '#fff5dc';
    ctx.fill();
    ctx.strokeStyle = '#5c422a';
    ctx.stroke();

    ctx.strokeStyle = '#9c362e';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(208, 498);
    ctx.quadraticCurveTo(304, 534, 396, 488);
    ctx.stroke();
    ctx.setLineDash([]);

    // Brass dividers caliper & pocket compass resting beside chart
    ctx.strokeStyle = '#d9ac4c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(204, 532);
    ctx.lineTo(240, 502);
    ctx.lineTo(254, 534);
    ctx.stroke();

    // Antique leather-bound star logbook resting at far bottom-left of desk
    inkRect(ctx, 22, 526, 94, 44, '#6e2831', ink, 1.5, 3);
    inkRect(ctx, 30, 534, 78, 28, '#85333d', '#e5be66', 1.2, 2);
    drawStar(ctx, 69, 548, 6, 9, 4, '#f2cf78', ink, 0.9);
    // Brass pocket watch & chain resting at bottom-right desk
    ctx.beginPath();
    ctx.arc(536, 548, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#d9ab4c';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(536, 548, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#fcf1d6';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(536, 548);
    ctx.lineTo(536, 541);
    ctx.moveTo(536, 548);
    ctx.lineTo(542, 550);
    ctx.stroke();
    ctx.restore();

    // DIFF #7: Ornate Compass Rose on Parchment Chart at (312, 424), r=36
    ctx.save();
    ctx.translate(312, 424);
    ctx.beginPath();
    ctx.arc(0, 0, 27, 0, Math.PI * 2);
    ctx.fillStyle = '#fcf2d9';
    ctx.fill();
    ctx.strokeStyle = '#6b4a2c';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (isVariant) {
      // Variant: Royal cobalt & silver 8-point mariner's star rotated 22.5 deg + red anchor dot
      drawStar(ctx, 0, 0, 8, 25, 9, '#265fa8', ink, 1.2);
      ctx.rotate(Math.PI / 8);
      drawStar(ctx, 0, 0, 4, 20, 6, '#a8e2ff', ink, 1.1);
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#d93838';
      ctx.fill();
      ctx.stroke();
    } else {
      // Original: Classic crimson & antique-gold 4-point cardinal compass rose
      drawStar(ctx, 0, 0, 4, 26, 7, '#c43235', ink, 1.3);
      ctx.rotate(Math.PI / 4);
      drawStar(ctx, 0, 0, 4, 17, 5, '#e8ba54', ink, 1.1);
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#243a5e';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // DIFF #8: Brass Triple-Candlestick on left desk at (92, 468), r=34
    ctx.save();
    // Brass candelabra base & three branches strictly inside r=34 around (92, 468)
    inkRect(ctx, 76, 494, 32, 6, '#c4923e', ink, 1.2, 2);
    inkRect(ctx, 89, 480, 6, 15, '#d9ab50', ink, 1.1);
    ctx.strokeStyle = '#d9ab50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(72, 476);
    ctx.quadraticCurveTo(72, 486, 92, 484);
    ctx.quadraticCurveTo(112, 486, 112, 476);
    ctx.stroke();

    // Three cream tallow wax candles
    const candles = [
      { cx: 72, top: 458, h: 19, lit: true },
      { cx: 92, top: 450, h: 30, lit: !isVariant }, // Center candle snuffed on Variant!
      { cx: 112, top: 460, h: 17, lit: true },
    ];
    for (const c of candles) {
      inkRect(ctx, c.cx - 4.5, c.top, 9, c.h, isVariant ? '#d4e2f0' : '#f7edd5', ink, 1.1, 1.5);
      if (c.lit) {
        drawWarmGlow(ctx, c.cx, c.top - 7, 13, 'rgba(255, 224, 128, 0.65)', 'rgba(255, 160, 56, 0.14)');
        ctx.beginPath();
        ctx.ellipse(c.cx, c.top - 6, 3.3, 6.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#ffbc42';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(c.cx, c.top - 5, 1.6, 3.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#fff9d6';
        ctx.fill();
      } else {
        // Snuffed dark wick + curling blue-silver smoke wisp!
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.cx, c.top);
        ctx.lineTo(c.cx, c.top - 4);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(205, 224, 245, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.cx, c.top - 5);
        ctx.bezierCurveTo(c.cx - 7, c.top - 10, c.cx + 7, c.top - 14, c.cx + 2, c.top - 20);
        ctx.stroke();
      }
    }
    ctx.restore();

    // DIFF #9: Glass Inkwell, Feather Quill & Wax Seal on right desk at (486, 474), r=36
    ctx.save();
    ctx.translate(486, 474);
    // Faceted inkpot bottle
    inkRect(ctx, -18, 4, 24, 20, '#2a3c59', ink, 1.4, 4);
    inkRect(ctx, -12, -3, 12, 8, '#c79744', ink, 1.2, 2);

    // Feather quill (flips lean + color: Ivory swan feather leaning right vs Crimson plume leaning left!)
    ctx.save();
    ctx.translate(-6, -2);
    ctx.rotate(isVariant ? -0.58 : 0.48);
    // Quill shaft
    ctx.strokeStyle = '#fff5dc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(0, -28);
    ctx.stroke();
    // Feather vane plume
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(10, -16, 0, -30);
    ctx.quadraticCurveTo(-8, -16, 0, -4);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#d63348' : '#faf2de';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Wax Seal Medallion beside inkwell: Crimson wax vs Emerald-gold wax with brass stamp
    ctx.beginPath();
    ctx.arc(17, 15, 11, 0, Math.PI * 2);
    ctx.fillStyle = isVariant ? '#23946c' : '#b8252f';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(17, 15, 7, 0, Math.PI * 2);
    ctx.strokeStyle = isVariant ? '#a8ffd9' : '#f2999e';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Ambient warm desk glow from candlelight (strictly outside diff #8, or wait: keep identical on both!)
    drawWarmGlow(ctx, 300, 440, 145, 'rgba(255, 224, 150, 0.08)', 'rgba(255, 190, 96, 0.03)');

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, 'rgba(8, 10, 22, 0.32)');
  },
};
