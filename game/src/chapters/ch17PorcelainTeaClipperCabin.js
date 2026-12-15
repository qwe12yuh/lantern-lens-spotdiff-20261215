// Chapter XVII: Porcelain Tea Clipper Cabin — Teak Porcelain & Jade (12 handcrafted differences).

import { drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawButterfly, drawTabbyCat } from '../art/botanicalAndFaunaKit.js';
import { drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawFramedMapPrint, drawVelvetSwag, drawWovenCarpet } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft } from '../art/lightingAndPalettes.js';
import { drawBrassAnchor, drawShipPorthole } from '../art/maritimeAndSkyKit.js';
import { applyPaperFinish, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBookRow, drawBrassLantern, drawClockDial, drawGlobe, drawHourglass, drawSkeletonKey, drawTeapot } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.clipperCabin;

export const CH17_PORCELAIN_TEA_CLIPPER_CABIN = {
  id: 'clipperCabin',
  roman: 'XVII',
  title: 'Porcelain Tea Clipper Cabin',
  subtitle: 'Polished teak captain stateroom, brass sea portholes, blue-and-white tea ware, and trade ledgers.',
  culpritId: 'smuggler',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'cabin-lamp', name: 'Gimbal Cabin Lantern', tell: 'snuffedFlame', x: 300, y: 84, r: 30, caption: 'The swinging brass gimbal lantern overhead went dark', hint: 'Check the hanging ship lantern centered near the ceiling beam.' },
    { id: 'port-window', name: 'Port Brass Porthole', tell: 'invertedEmblem', x: 112, y: 128, r: 32, caption: 'A gilded maritime star appeared inside the left sea porthole', hint: 'Compare the round brass porthole on the upper left.' },
    { id: 'starboard-window', name: 'Captain Ship Clock', tell: 'timepieceSlip', x: 488, y: 128, r: 32, caption: 'The ship chronometer bell clock turned five hours ahead', hint: 'Read the brass ship clock on the upper-right bulkhead.' },
    { id: 'framed-chart', name: 'Spice Route Chart', tell: 'swappedCrest', x: 300, y: 196, r: 34, caption: 'Twin trade hemispheres inside the gilded frame swapped to a star', hint: 'Look at the framed parchment map centered on the teak wall.' },
    { id: 'bulkhead-anchor', name: 'Ceremonial Teak Anchor', tell: 'counterfeitHue', x: 108, y: 266, r: 32, caption: 'Polished brass bulkhead anchor shifted to jade verdigris', hint: 'Inspect the wall-mounted anchor on the mid-left paneling.' },
    { id: 'cabin-globe', name: 'Canton Trade Globe', tell: 'mirroredSilhouette', x: 488, y: 268, r: 34, caption: 'The brass trade globe tilted opposite with jade ocean varnish', hint: 'Compare the spinning wooden globe on the right sideboard.' },
    { id: 'porcelain-pot', name: 'Canton Porcelain Teapot', tell: 'mirroredSilhouette', x: 204, y: 346, r: 32, caption: 'Blue-and-white porcelain teapot flipped spout and turned terracotta', hint: 'Look at the teapot set on the left end of the teak table.' },
    { id: 'tea-cups', name: 'Porcelain Tea Cups', tell: 'countForgery', x: 396, y: 346, r: 32, caption: 'Three gilded tea cups on the lacquer tray dropped to two', hint: 'Count the porcelain cups resting on the right side of the table.' },
    { id: 'captain-key', name: 'Cargo Hold Key', tell: 'missingRelic', x: 300, y: 356, r: 28, caption: 'The brass cargo-manifest key vanished from the table runner', hint: 'Check the center of the captain dining table.' },
    { id: 'ship-cat', name: 'Clipper Ginger Cat', tell: 'missingRelic', x: 116, y: 466, r: 36, caption: 'The sleeping cabin cat slipped away, leaving a blue yarn ball', hint: 'Look at the velvet cushion on the lower-left deck.' },
    { id: 'deck-seal', name: 'East-Indies Wax Seal', tell: 'invertedEmblem', x: 300, y: 474, r: 30, caption: 'The crimson harbor seal on the tea chest hung upside down', hint: 'Inspect the red wax seal centered on the Persian rug chest.' },
    { id: 'cabin-hourglass', name: 'Watch Sandglass', tell: 'counterfeitHue', x: 486, y: 472, r: 30, caption: 'Amber cabin hourglass sand turned cool lagoon teal', hint: 'Check the brass hourglass sitting on the lower-right chest.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Rich Teak Stateroom Bulkhead & Ceiling Beams
    vGrad(ctx, 0, 0, PLATE_W, 388, [[0, '#3a2214'], [0.5, '#593620'], [1, '#3d2415']]);
    drawWoodPlank(ctx, 0, 0, PLATE_W, 36, '#2b180e', '#1e1008', 1701, ink);
    for (let x = 24; x < PLATE_W; x += 92) {
      inkRect(ctx, x, 42, 74, 290, '#4d2e1b', '#2b180e', 1.3, 4);
      inkRect(ctx, x + 7, 50, 60, 274, '#593620', '#784c2e', 1.1, 3);
    }
    drawLightShaft(ctx, 112, 128, 178, 420, 32, 110, 'rgba(180,248,238,0.12)');
    drawVelvetSwag(ctx, 16, 34, 88, 64, false, '#1c544b', '#e5be66');
    drawVelvetSwag(ctx, PLATE_W - 16, 34, 88, 64, true, '#1c544b', '#e5be66');

    // DIFF #1: Gimbal Cabin Lantern at (300, 84)
    ctx.strokeStyle = '#c49642';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(300, 36);
    ctx.lineTo(300, 66);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, 84, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 300, 84, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #2: Port Brass Porthole at (112, 128)
    drawShipPorthole(ctx, 112, 128, 22, '#2a7582', '#d9aa4e', isVariant, ink);

    // DIFF #3: Captain Ship Clock at (488, 128)
    drawClockDial(ctx, 488, 128, 23, isVariant ? 2.2 : -0.9, isVariant ? -0.5 : 1.7, '#faf0d7', isVariant, ink);

    // DIFF #4: Framed Spice Route Chart at (300, 196)
    drawFramedMapPrint(ctx, 300, 196, 86, 54, '#c4933f', '#f4e8cc', '#276878', isVariant, ink);

    // Decorative wall shelves with nautical ledgers
    drawWoodPlank(ctx, 176, 298, 248, 10, '#784a2a', '#4a2a14', 1702, ink);
    drawBookRow(ctx, 194, 250, 48, [
      { w: 14, h: 42, color: '#21635a', band: '#f0cb75' },
      { w: 16, h: 46, color: '#9c2c34', band: '#f0cb75' },
      { w: 13, h: 39, color: '#2b5582', band: '#f0cb75' },
      { w: 15, h: 44, color: '#c48a34', band: '#291a10' },
    ], ink);
    drawButterfly(ctx, 386, 266, '#48c4a0', '#b8fff0', -0.2, 0.72, ink);

    // DIFF #5: Ceremonial Teak Anchor at (108, 266)
    drawBrassAnchor(ctx, 108, 266, isVariant ? '#46bd9a' : '#d9aa4e', false, ink);

    // Sideboard & DIFF #6: Canton Trade Globe at (488, 268)
    inkRect(ctx, 444, 298, 92, 14, '#734526', '#d9aa4e', 1.3, 2);
    drawGlobe(ctx, 488, 268, isVariant ? -0.44 : 0.44, isVariant, ink);

    // 2. Teak Cabin Floor & Woven Jade Persian Carpet
    drawWoodPlank(ctx, 0, 384, PLATE_W, PLATE_H - 384, '#59361e', '#361e10', 1703, ink);
    drawWovenCarpet(ctx, 300, 404, 268, 372, 134, '#1b5752', '#e5be66', '#9e2e36', ink);

    // Captain Long Tea Table
    inkRect(ctx, 138, 366, 324, 18, '#7a4a28', '#e5bd67', 1.6, 4);
    inkRect(ctx, 162, 384, 16, 42, '#4a2915', ink, 1.3);
    inkRect(ctx, 422, 384, 16, 42, '#4a2915', ink, 1.3);
    inkRect(ctx, 258, 366, 84, 18, '#1e635c', '#e5be66', 1.2, 2);

    // DIFF #7: Canton Porcelain Teapot at (204, 346)
    drawTeapot(ctx, 204, 348, isVariant, ink);

    // DIFF #8: Porcelain Tea Cups at (396, 346)
    drawCountedMugs(ctx, 396, 352, isVariant ? 2 : 3, '#f2efe6', '#2b6cb0', ink);

    // DIFF #9: Cargo Hold Key at (300, 356)
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 354);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // Lower Cushion, Tea Chest & Side Crate
    inkRect(ctx, 74, 466, 86, 28, '#8a2b36', '#e5be66', 1.4, 8);
    inkRect(ctx, 254, 446, 92, 62, '#693d20', '#e5bd67', 1.6, 5);
    inkRect(ctx, 444, 488, 86, 36, '#693d20', '#d9aa4e', 1.4, 4);

    // DIFF #10: Clipper Ginger Cat at (116, 472)
    drawTabbyCat(ctx, 116, 466, isVariant ? 'vanished' : 'sleeping', ink);

    // DIFF #11: East-Indies Wax Seal at (300, 474)
    drawWaxSealPlaque(ctx, 300, 474, '#b8252f', '#ffe17a', isVariant, ink);

    // DIFF #12: Watch Sandglass at (486, 472)
    drawHourglass(ctx, 486, 472, isVariant ? '#5ae0d4' : '#f2c95e', ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
