// Chapter IV: Starlight Observatory Loft — Velvet Midnight Indigo (10 handcrafted differences).

import { drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawBarnOwl } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawStarfield, drawWarmGlow, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, createRng, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBookRow, drawCompassRose } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.observatory;

export const CH04_STARLIGHT_OBSERVATORY = {
  id: 'observatory',
  roman: 'IV',
  title: 'Starlight Observatory Loft',
  subtitle: 'Velvet midnight skylight, brass astrolabes, moonlit charts, and candlelight.',
  culpritId: 'scribe',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 125,
  diffs: [
    { id: 'crescent-moon', name: 'Skylight Crescent Moon', tell: 'mirroredSilhouette', x: 246, y: 90, r: 32, caption: 'The waxing amber moon flipped to a silver waning crescent', hint: 'Check the moon inside the circular skylight.' },
    { id: 'constellation-star', name: 'Star Constellation', tell: 'shiftedConstellation', x: 380, y: 112, r: 32, caption: 'Golden Cassiopeia arc rewrote into a cyan star pentagon', hint: 'Compare the constellation lines on the right skylight.' },
    { id: 'barn-owl', name: 'Perched Barn Owl', tell: 'displacedShadow', x: 110, y: 172, r: 32, caption: 'Snowy owl closed its eyes and donned a crimson scarf', hint: 'Inspect the owl on the left timber beam.' },
    { id: 'hanging-astrolabe', name: 'Brass Astrolabe', tell: 'mechanicalReversal', x: 502, y: 182, r: 30, caption: 'Brass astrolabe pointer rotated above an emerald tassel', hint: 'Check the astrolabe hanging from the right rafter.' },
    { id: 'wall-starchart', name: 'Framed Star Chart', tell: 'alteredInscription', x: 460, y: 238, r: 24, caption: 'Framed hemisphere star chart changed to a crimson nebula star', hint: 'Inspect the framed print hanging above the telescope.' },
    { id: 'almanac-book', name: 'Celestial Almanac', tell: 'counterfeitHue', x: 68, y: 262, r: 32, caption: 'A crimson star almanac turned emerald on the loft shelf', hint: 'Inspect the left wall bookshelf.' },
    { id: 'brass-telescope', name: 'Refractor Telescope', tell: 'mechanicalReversal', x: 474, y: 298, r: 32, caption: 'Burnished brass telescope shifted cobalt without its finder', hint: 'Compare the tripod telescope on the right.' },
    { id: 'planetary-orrery', name: 'Planetary Orrery', tell: 'timepieceSlip', x: 168, y: 330, r: 34, caption: 'Ringed Saturn orbited to the opposite arm of the orrery', hint: 'Examine the planets on the brass desk orrery.' },
    { id: 'compass-rose', name: 'Chart Compass Rose', tell: 'invertedEmblem', x: 312, y: 420, r: 32, caption: 'Crimson compass rose turned into a cobalt mariner star', hint: 'Look closely at the compass rose on the map.' },
    { id: 'triple-candles', name: 'Brass Candelabra', tell: 'snuffedFlame', x: 90, y: 462, r: 34, caption: 'The center candelabra flame snuffed out in silver smoke', hint: 'Count the lit flames on the left candlestick.' },
    { id: 'chart-caravel', name: 'Chart Sailing Caravel', tell: 'mirroredSilhouette', x: 352, y: 486, r: 24, caption: 'Etched sailing caravel on the parchment chart turned westward', hint: 'Look at the tiny ship drawn near the bottom of the map.' },
    { id: 'inkwell-quill', name: 'Inkwell & Feather Quill', tell: 'mirroredSilhouette', x: 488, y: 468, r: 34, caption: 'Ivory quill leaned left in crimson beside an emerald seal', hint: 'Check the quill pen and wax seal on the right desk.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Midnight Timber Loft Walls, Rafters & Draped Velvet Swags
    vGrad(ctx, 0, 0, PLATE_W, PLATE_H, [[0, '#141b30'], [0.45, '#1d243d'], [0.72, '#27202e'], [1, '#1a141c']]);
    wash(ctx, 300, 148, 282, 290, '#617bc486');
    wash(ctx, 325, 322, 193, 55, '#819cff47');
    for (let x = 22; x < PLATE_W; x += 28) {
      const timber = ctx.createLinearGradient(x, 0, x + 28, 0);
      timber.addColorStop(0, '#02041973');
      timber.addColorStop(.15, '#798acc29');
      timber.addColorStop(1, '#34204908');
      ctx.fillStyle = timber;
      ctx.fillRect(x, 0, 28, 362);
    }
    ctx.strokeStyle = 'rgba(8,10,20,0.36)';
    ctx.lineWidth = 1.4;
    for (let px = 22; px < PLATE_W; px += 28) {
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, 362);
      ctx.stroke();
    }
    inkPoly(ctx, [[0, 0], [192, 0], [0, 174]], '#302018', '#5c3c26', 3.5);
    inkPoly(ctx, [[PLATE_W, 0], [408, 0], [PLATE_W, 174]], '#302018', '#5c3c26', 3.5);
    ctx.fillStyle = '#591e2b';
    ctx.strokeStyle = '#d9ac52';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(106, 0);
    ctx.quadraticCurveTo(64, 60, 0, 116);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(PLATE_W, 0);
    ctx.lineTo(PLATE_W - 106, 0);
    ctx.quadraticCurveTo(PLATE_W - 64, 60, PLATE_W, 116);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (const side of [1, -1]) {
      ctx.save();
      if (side === -1) { ctx.translate(600, 0); ctx.scale(-1, 1); }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(106, 0);
      ctx.quadraticCurveTo(64, 60, 0, 116);
      ctx.clip();
      for (let i = 0; i < 5; i++) {
        const x = 18 + i * 23;
        const velvet = ctx.createLinearGradient(x - 14, 0, x + 7, 9);
        velvet.addColorStop(0, '#321125');
        velvet.addColorStop(.28, '#711536');
        velvet.addColorStop(.54, '#bf4053');
        velvet.addColorStop(.77, '#821739');
        velvet.addColorStop(1, '#260d20');
        inkPoly(ctx, [[x-15,0],[x+12,0],[x-45,125],[x-75,125]], velvet, null);
      }
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(99, 0);
      ctx.quadraticCurveTo(57, 60, 0, 108);
      ctx.strokeStyle = '#ffd389';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(115, 0);
      ctx.quadraticCurveTo(67, 70, 0, 127);
      ctx.strokeStyle = '#eeae4e';
      ctx.lineWidth = 5;
      ctx.setLineDash([1.4, 6]);
      ctx.stroke();
      ctx.restore();
    }
    // DIFF #5: Framed celestial hemisphere print on right wall at (460, 238)
    inkRect(ctx, 439, 224, 42, 28, '#6e452a', ink, 1.4, 2);
    inkRect(ctx, 443, 228, 34, 20, isVariant ? '#203259' : '#e6d3ab', ink, 1);
    if (isVariant) {
      drawStar(ctx, 460, 238, 6, 8, 3.5, '#ff6e78', '#ffe17a', 0.9);
    } else {
      inkCircle(ctx, 452, 238, 6.5, null, '#2d4675', 1.2);
      inkCircle(ctx, 468, 238, 6.5, null, '#2d4675', 1.2);
    }

    // 2. Vast Circular Observatory Skylight
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 146, 124, 0, Math.PI * 2);
    const ng = ctx.createRadialGradient(300, 116, 12, 300, 146, 132);
    ng.addColorStop(0, '#243c70');
    ng.addColorStop(0.6, '#14224a');
    ng.addColorStop(1, '#0a1128');
    ctx.fillStyle = ng;
    ctx.fill();
    ctx.clip();

    // Violet gas, cool starlight and a dark dust lane sweep across the oculus.
    const rng = createRng(409);
    for (let i = 0; i < 120; i++) {
      const x = 170 + rng() * 260;
      const y = 168 - (x - 300) * .56 + Math.sin(x / 39) * 14 + (rng() - .5) * 59;
      const pigment = ['#934eff38', '#56d9ff35', '#f99aff26', '#3156fb50'][i % 4];
      wash(ctx, x, y, 14 + rng() * 32, 4 + rng() * 20, pigment, -.48);
    }
    wash(ctx, 298, 174, 138, 15, '#100d3466', -.59);
    for (let i = 0; i < 330; i++) {
      const x = 176 + rng() * 248, y = 22 + rng() * 248;
      if (Math.hypot(x - 246, y - 90) < 37 || Math.hypot(x - 380, y - 112) < 37) continue;
      ctx.fillStyle = i % 3 ? '#e6fbffa1' : '#c6d1ff7e';
      ctx.fillRect(x, y, 1.1, 1.1);
    }
    for (const [x, y] of [[322,65],[280,198],[348,219],[214,153],[319,133]]) {
      wash(ctx, x, y, 16, 16, '#78dfff91');
      drawStar(ctx, x, y, 4, 5.2, 1.2, '#fffbe2', null);
    }
    wash(ctx, 245, 90, 72, 72, '#8cbcff5a');
    drawStarfield(ctx, 176, 22, 248, 248, 65, 401, [
      { x: 246, y: 90, r: 34 },
      { x: 380, y: 112, r: 34 },
    ]);
    ctx.strokeStyle = 'rgba(130,170,255,0.053)';
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.arc(280, 258, 165, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // DIFF #1: Crescent Moon at (246, 90)
    ctx.save();
    ctx.beginPath();
    ctx.arc(246, 90, 31, 0, Math.PI * 2);
    ctx.clip();
    drawWarmGlow(ctx, 246, 90, 28, 'rgba(255,240,184,0.36)', 'rgba(160,200,255,0.12)');
    if (isVariant) {
      inkCircle(ctx, 248, 90, 16.5, '#c8f0ff', null, 0);
      inkCircle(ctx, 256, 88, 14, '#1b3060', null, 0);
      drawStar(ctx, 262, 81, 4, 7.2, 2.4, '#ffd466', ink, 0.8);
    } else {
      inkCircle(ctx, 244, 90, 16.5, '#ffe596', null, 0);
      inkCircle(ctx, 236, 88, 14, '#1b3060', null, 0);
      inkCircle(ctx, 230, 100, 2.4, '#fff5cc', null, 0);
    }
    ctx.restore();

    // DIFF #2: Constellation at (380, 112)
    if (isVariant) {
      const pts = [[360, 116], [372, 94], [390, 96], [400, 118], [380, 130]];
      ctx.strokeStyle = 'rgba(110,240,224,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.stroke();
      for (const [px, py] of pts) drawStar(ctx, px, py, 4, 6, 2.1, '#8ef7eb', '#10223d', 0.7);
    } else {
      const pts = [[356, 102], [368, 120], [381, 104], [392, 122], [404, 100]];
      ctx.strokeStyle = 'rgba(255,214,107,0.88)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      for (const [px, py] of pts) drawStar(ctx, px, py, 5, 5.8, 2.4, '#ffe17a', '#1d2440', 0.7);
    }

    ctx.strokeStyle = '#382a23';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(300, 22);
    ctx.lineTo(300, 270);
    ctx.moveTo(176, 146);
    ctx.lineTo(424, 146);
    ctx.stroke();
    ctx.restore();

    inkCircle(ctx, 300, 146, 125, null, '#4a3121', 11);
    const gilt = ctx.createLinearGradient(186, 38, 418, 255);
    for (const [t,c] of [[0,'#754026'],[.2,'#fff3a0'],[.4,'#bd873f'],[.55,'#734021'],[.68,'#ffea87'],[1,'#b17839']]) gilt.addColorStop(t,c);
    inkCircle(ctx, 300, 146, 125, null, gilt, 4);
    inkCircle(ctx, 300, 146, 130, null, gilt, 1);
    inkCircle(ctx, 300, 146, 120, null, gilt, 1);
    for (let deg = 0; deg < 24; deg++) {
      const a = (deg / 24) * Math.PI * 2;
      ctx.strokeStyle = deg % 2 === 0 ? '#ffe08a' : '#a87d34';
      ctx.lineWidth = deg % 2 === 0 ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(300 + Math.cos(a) * 121, 146 + Math.sin(a) * 121);
      ctx.lineTo(300 + Math.cos(a) * 128, 146 + Math.sin(a) * 128);
      ctx.stroke();
    }

    drawLightShaft(ctx, 244, 128, 353, 427, 54, 134, 'rgba(148,195,255,0.135)');
    drawLightShaft(ctx, 328, 133, 460, 396, 18, 48, 'rgba(119,195,255,0.12)');
    wash(ctx, 168, 327, 65, 59, '#ffb23e43');
    // 3. Attic Crossbeams, Wall Shelf & DIFF #5: Celestial Almanac at (68, 266)
    drawWoodPlank(ctx, 0, 204, 174, 14, '#6e452b', '#472a18', 410, ink);
    drawWoodPlank(ctx, 426, 138, 174, 14, '#6e452b', '#472a18', 411, ink);
    drawWoodPlank(ctx, 14, 294, 112, 10, '#784c30', '#4f301c', 412, ink);
    drawBookRow(ctx, 18, 232, 62, [
      { w: 16, h: 52, color: '#2b476b', highlight: '#436996', shade: '#182b42' },
      { w: 15, h: 48, color: '#a87d32', highlight: '#cc9f4d', shade: '#6e4f1b' },
    ], ink);
    // DIFF #5: Center almanac book strictly inside (68, 266, r:30)
    drawBookRow(ctx, 54, 232, 62, [
      isVariant
        ? { w: 26, h: 58, color: '#1d8a64', highlight: '#3ac292', shade: '#10543c', band: '#ffe17a' }
        : { w: 26, h: 58, color: '#a82638', highlight: '#d44257', shade: '#6b1420', band: '#f5d27a' },
    ], ink);
    drawBookRow(ctx, 88, 232, 62, [
      { w: 16, h: 54, color: '#2a5952', highlight: '#407d74', shade: '#183833' },
      { w: 15, h: 50, color: '#5c3b6b', highlight: '#7d558f', shade: '#3a2245' },
    ], ink);

    // DIFF #3: Perched Snowy Barn Owl at (110, 172)
    drawBarnOwl(ctx, 110, 174, isVariant, ink);

    // DIFF #4: Hanging Brass Astrolabe at (502, 182)
    ctx.strokeStyle = '#d4a952';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(502, 152);
    ctx.lineTo(502, 162);
    ctx.stroke();
    inkCircle(ctx, 502, 178, 17, null, '#e5be64', 3.2);
    inkCircle(ctx, 502, 178, 10.5, null, '#c4933b', 1.8);
    ctx.save();
    ctx.translate(502, 178);
    ctx.rotate(isVariant ? -0.68 : 0.68);
    inkRect(ctx, -18, -2, 36, 4, '#ffd97a', ink, 1, 1);
    ctx.restore();
    inkPoly(ctx, [[502, 195], [494, 210], [510, 210]], isVariant ? '#2bc49a' : '#d63344', ink, 1.2);
    inkCircle(ctx, 502, 197, 3.2, '#f5d273', ink, 1);

    // 4. Mahogany Tripod & DIFF #6: Refractor Telescope at (474, 298)
    ctx.strokeStyle = '#5e3922';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(478, 326);
    ctx.lineTo(442, 410);
    ctx.moveTo(478, 326);
    ctx.lineTo(478, 414);
    ctx.moveTo(478, 326);
    ctx.lineTo(516, 410);
    ctx.stroke();
    ctx.save();
    ctx.translate(474, 298);
    inkCircle(ctx, 4, 15, 7, '#c4933f', ink, 1.3);
    ctx.rotate(-0.44);
    // Polished eyepiece is fixed on both tubes, including its outermost corners.
    inkRect(ctx, 26, -5, 8, 9, gilt, ink, 1.2, 2);
    if (isVariant) {
      inkRect(ctx, -28, -9, 54, 16, '#2b619e', ink, 1.4, 3);
      inkRect(ctx, -31, -11, 10, 20, '#d6e3f0', ink, 1.3, 2);
      inkRect(ctx, 24, -5, 4, 9, '#c6d6eb', ink, 1.1, 1);
      inkRect(ctx, -6, -9.5, 5, 17, '#e2edf7', ink, 1);
      inkRect(ctx, 10, -9.5, 5, 17, '#e2edf7', ink, 1);
    } else {
      inkRect(ctx, -28, -8, 54, 15, '#e0b052', ink, 1.4, 3);
      inkRect(ctx, -31, -10, 9, 19, '#f5d27a', ink, 1.3, 2);
      inkRect(ctx, 24, -5, 4, 9, '#b58333', ink, 1.1, 1);
      inkRect(ctx, -12, -18, 25, 6, '#f5d27a', ink, 1.2, 2);
      inkRect(ctx, -6, -12, 3, 5, '#8c6020', ink, 1);
      inkRect(ctx, 8, -12, 3, 5, '#8c6020', ink, 1);
    }
    ctx.restore();

    // 5. Heavy Oak Cartographer's Desk & DIFF #7: Planetary Orrery at (168, 330)
    drawWoodPlank(ctx, 0, 362, PLATE_W, 22, '#7d4d2e', '#52301b', 420, ink);
    vGrad(ctx, 0, 384, PLATE_W, 194, [[0, '#5e3820'], [0.45, '#4c2c18'], [1, '#361e10']]);
    for (let i = 0; i < 206; i++) {
      const x = rng() * 600, y = 385 + rng() * 180;
      ctx.beginPath();
      ctx.ellipse(x, y, 10 + rng() * 98, 1 + rng() * 3, .012, .2, Math.PI * 1.76);
      ctx.strokeStyle = i % 3 ? '#180c192e' : '#ffc08a23';
      ctx.lineWidth = .8;
      ctx.stroke();
    }
    wash(ctx, 90, 456, 177, 139, '#ff8b1d86');
    wash(ctx, 94, 489, 85, 17, '#ffcb5f91');
    wash(ctx, 290, 460, 226, 121, '#210f25bc');
    wash(ctx, 502, 490, 53, 13, '#170d22b3');
    inkRect(ctx, 376, 352, 76, 13, '#efe0be', ink, 1.2, 5);
    inkRect(ctx, 384, 340, 68, 12, '#e8d5ad', ink, 1.2, 5);
    inkRect(ctx, 414, 340, 8, 25, '#a83238', ink, 1);

    ctx.save();
    ctx.translate(168, 330);
    inkRect(ctx, -20, 24, 40, 8, '#c99742', ink, 1.3, 2);
    inkRect(ctx, -10, 16, 20, 8, '#a6762a', ink, 1.2, 2);
    inkRect(ctx, -2.5, -6, 5, 23, '#e8bf64', ink, 1);
    inkCircle(ctx, 0, -6, 9.5, '#ffd761', ink, 1.3);
    ctx.strokeStyle = '#e5be64';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(0, -4, 27, 10.5, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    if (isVariant) {
      inkCircle(ctx, -19, 4, 8, '#33ba9c', ink, 1.3);
      ctx.beginPath();
      ctx.ellipse(-19, 4, 14, 4, -0.3, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffe58f';
      ctx.lineWidth = 2;
      ctx.stroke();
      inkCircle(ctx, 22, -12, 5.2, '#e04f43', ink, 1.1);
    } else {
      inkCircle(ctx, 19, -11, 8, '#3b73c9', ink, 1.3);
      ctx.beginPath();
      ctx.ellipse(19, -11, 14, 4, 0.25, 0, Math.PI * 2);
      ctx.strokeStyle = '#f5d47a';
      ctx.lineWidth = 2;
      ctx.stroke();
      inkCircle(ctx, -21, 4, 5.2, '#e8e2d3', ink, 1.1);
    }
    ctx.restore();

    // 6. Unrolled Parchment Nautical Chart & DIFF #8: Compass Rose at (312, 420)
    ctx.fillStyle = 'rgba(15,8,5,0.4)';
    ctx.fillRect(172, 388, 274, 158);
    vGrad(ctx, 168, 382, 274, 158, [[0, '#f7e9c8'], [0.5, '#ecd7ad'], [1, '#dec392']]);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(168, 382, 274, 158);
    inkRect(ctx, 156, 378, 16, 166, '#dfca9f', ink, 1.5, 6);
    inkRect(ctx, 438, 378, 16, 166, '#dfca9f', ink, 1.5, 6);
    ctx.strokeStyle = '#6b4d32';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(178, 392, 254, 138);
    ctx.save();
    ctx.beginPath();
    ctx.rect(179, 393, 252, 136);
    ctx.clip();
    ctx.strokeStyle = '#7e481638';
    ctx.lineWidth = .8;
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12;
      ctx.beginPath();
      ctx.moveTo(312, 420);
      ctx.lineTo(312 + Math.cos(a) * 180, 420 + Math.sin(a) * 180);
      ctx.stroke();
    }
    for (let r = 40; r < 160; r += 24) inkCircle(ctx, 312, 420, r, null, '#73402330', .8);
    ctx.restore();
    for (const [ix, iy, rx, ry, rot] of [[216, 440, 24, 14, 0.3], [234, 502, 28, 13, -0.2], [394, 490, 25, 15, 0.2]]) {
      ctx.beginPath();
      for (let i = 0; i < 34; i++) {
        const a = i * Math.PI / 17, scale = .78 + rng() * .38;
        const x = rx * Math.cos(a) * scale, y = ry * Math.sin(a) * scale;
        ctx.lineTo(ix + x * Math.cos(rot) - y * Math.sin(rot), iy + x * Math.sin(rot) + y * Math.cos(rot));
      }
      ctx.closePath();
      ctx.fillStyle = '#9db58d';
      ctx.fill();
      ctx.strokeStyle = '#5c4630';
      ctx.stroke();
    }
    // DIFF #11: Etched Sailing Caravel at (352, 486)
    ctx.save();
    ctx.translate(352, 488);
    if (isVariant) ctx.scale(-1, 1);
    inkPoly(ctx, [[-11, 2], [11, 2], [7, 8], [-7, 8]], isVariant ? '#9c2c38' : '#6b4d32', ink, 1);
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, -16);
    ctx.quadraticCurveTo(12, -9, 0, -2);
    ctx.fillStyle = isVariant ? '#9be0ff' : '#fff5dc';
    ctx.fill();
    ctx.strokeStyle = '#5c422a';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#9c362e';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(208, 494);
    ctx.quadraticCurveTo(304, 528, 396, 484);
    ctx.stroke();
    ctx.setLineDash([]);

    drawCompassRose(ctx, 312, 420, 25, isVariant ? '#265fa8' : '#c43235', isVariant ? '#a8e2ff' : '#e8ba54', isVariant ? Math.PI / 8 : 0, ink);

    // Desk logbook & brass pocket watch
    inkRect(ctx, 22, 518, 94, 42, '#6e2831', ink, 1.5, 3);
    inkRect(ctx, 30, 526, 78, 26, '#85333d', '#e5be66', 1.2, 2);
    drawStar(ctx, 69, 539, 6, 8.5, 3.8, '#f2cf78', ink, 0.9);
    inkCircle(ctx, 536, 540, 14.5, '#d9ab4c', ink, 1.5);
    inkCircle(ctx, 536, 540, 10.5, '#fcf1d6', ink, 1);

    wash(ctx, 94, 443, 96, 86, '#ff94385a');
    wash(ctx, 70, 448, 40, 55, '#ffde667e');
    wash(ctx, 110, 448, 40, 55, '#ffde667e');
    // DIFF #9: Brass Candelabra at (90, 462)
    ctx.save();
    wash(ctx, 90, 492, 34, 7, '#38151dc2');
    const brass = ctx.createLinearGradient(70, 0, 110, 0);
    for (const [t, c] of [[0, '#ab5715'], [.3, '#fff1a0'], [.62, '#ac5716'], [1, '#ffe681']]) brass.addColorStop(t, c);
    inkRect(ctx, 75, 486, 30, 6, brass, ink, 1.2, 2);
    inkRect(ctx, 87, 474, 6, 13, brass, ink, 1.1);
    ctx.strokeStyle = '#542914';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(70, 470);
    ctx.quadraticCurveTo(70, 480, 90, 478);
    ctx.quadraticCurveTo(110, 480, 110, 470);
    ctx.stroke();
    ctx.strokeStyle = brass;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(90, 462, 33, 0, Math.PI * 2);
    ctx.clip();
    for (const c of [{ cx: 70, top: 452, h: 19, lit: true }, { cx: 90, top: 444, h: 30, lit: !isVariant }, { cx: 110, top: 454, h: 17, lit: true }]) {
      inkRect(ctx, c.cx - 4.5, c.top, 9, c.h, isVariant ? '#d4e2f0' : '#f7edd5', ink, 1.1, 1.5);
      if (c.lit) {
        drawWarmGlow(ctx, c.cx, c.top - 7, 13, 'rgba(255,224,128,0.65)', 'rgba(255,160,56,0.14)');
        ctx.beginPath();
        ctx.ellipse(c.cx, c.top - 6, 3.3, 6.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#ff971d';
        ctx.strokeStyle = '#cf5917';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(c.cx, c.top - 5, 1.6, 3.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#fff9d6';
        ctx.fill();
      } else {
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.cx, c.top);
        ctx.lineTo(c.cx, c.top - 4);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(205,224,245,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.cx, c.top - 5);
        ctx.bezierCurveTo(c.cx - 7, c.top - 9, c.cx + 7, c.top - 12, c.cx + 2, c.top - 15);
        ctx.stroke();
      }
    }
    ctx.restore();

    // DIFF #10: Inkwell, Quill & Wax Seal at (488, 468)
    ctx.save();
    ctx.translate(488, 468);
    inkRect(ctx, -18, 4, 24, 20, '#2a3c59', ink, 1.4, 4);
    inkRect(ctx, -12, -3, 12, 8, '#c79744', ink, 1.2, 2);
    ctx.save();
    ctx.translate(-6, -2);
    ctx.rotate(isVariant ? -0.58 : 0.48);
    ctx.strokeStyle = '#fff5dc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(0, -26);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(10, -16, 0, -28);
    ctx.quadraticCurveTo(-8, -16, 0, -4);
    ctx.closePath();
    ctx.fillStyle = isVariant ? '#d63348' : '#faf2de';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
    inkCircle(ctx, 17, 15, 10.5, isVariant ? '#23946c' : '#b8252f', ink, 1.3);
    inkCircle(ctx, 17, 15, 6.5, null, isVariant ? '#a8ffd9' : '#f2999e', 1.2);
    ctx.restore();

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.075, P.vignette);
  },
};
