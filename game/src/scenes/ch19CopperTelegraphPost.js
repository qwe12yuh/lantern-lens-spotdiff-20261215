// Chapter XIX: Copper Telegraph Post — Verdigris Copper & Spark (12 handcrafted differences).

import { drawStoneWall, drawWindowWithShutters, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawCopperCoil, drawTelegraphKey, drawVacuumBulb } from '../art/clockworkAndTelegraphKit.js';
import { drawChalkPlaque, drawCountedMugs, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawFramedMapPrint } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawStarfield } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawClockDial, drawHourglass, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.telegraphPost;

export const CH19_COPPER_TELEGRAPH_POST = {
  id: 'telegraphPost',
  roman: 'XIX',
  title: 'Copper Telegraph Post',
  subtitle: 'High-altitude dispatch bureau, induction coils, Morse brass keys, vacuum bulbs, and verdigris relays.',
  culpritId: 'glasswright',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'dispatch-crest', name: 'Telegraph Guild Crest', tell: 'swappedCrest', x: 300, y: 74, r: 30, caption: 'Verdigris lightning sun badge swapped to a ruby five-point star', hint: 'Inspect the circular brass crest centered near the ceiling.' },
    { id: 'relay-bulb-l', name: 'West Line Indicator Bulb', tell: 'snuffedFlame', x: 108, y: 126, r: 30, caption: 'Left vacuum relay bulb went dark over the switchboard', hint: 'Compare the glowing glass bulb on the upper left.' },
    { id: 'relay-bulb-r', name: 'East Line Indicator Bulb', tell: 'counterfeitHue', x: 492, y: 126, r: 30, caption: 'Right vacuum line bulb shifted from amber gold to electric cyan', hint: 'Check the vacuum indicator lamp on the upper right.' },
    { id: 'station-clock', name: 'Master Dispatch Clock', tell: 'timepieceSlip', x: 300, y: 186, r: 32, caption: 'The master telegraph sync clock jumped five hours backward', hint: 'Read the large brass station clock in the upper center.' },
    { id: 'west-coil', name: 'West Induction Coil', tell: 'snuffedFlame', x: 112, y: 264, r: 32, caption: 'Left copper induction coil lost its crackling cyan spark arcs', hint: 'Inspect the wound copper coil on the mid-left wall shelf.' },
    { id: 'east-gear', name: 'Tape Feed Drive Gear', tell: 'mechanicalReversal', x: 488, y: 264, r: 30, caption: 'Brass ticker-tape drive wheel shifted patina teal and rotated', hint: 'Check the toothed brass gear on the mid-right wall.' },
    { id: 'route-map', name: 'Alpine Cable Map', tell: 'swappedCrest', x: 300, y: 288, r: 34, caption: 'Framed cable line map replaced its twin relay rings with a star', hint: 'Look at the framed route chart centered above the operator desk.' },
    { id: 'morse-key-l', name: 'West Morse Key', tell: 'mirroredSilhouette', x: 182, y: 376, r: 32, caption: 'The left brass Morse telegraph key flipped handle direction', hint: 'Compare the brass telegraph tapper on the left desk.' },
    { id: 'morse-key-r', name: 'East Dispatch Slate', tell: 'alteredInscription', x: 418, y: 376, r: 30, caption: 'Operator Morse chalk slate changed its sun signal to a cup icon', hint: 'Read the small chalk plaque on the right operator desk.' },
    { id: 'cipher-key', name: 'Cipher Cabinet Key', tell: 'missingRelic', x: 300, y: 382, r: 28, caption: 'The gilded cipher-box key vanished from the central blotter', hint: 'Look at the green blotter in the center of the desk.' },
    { id: 'clerk-mugs', name: 'Night-Shift Tin Mugs', tell: 'countForgery', x: 114, y: 472, r: 32, caption: 'Three brass coffee mugs on the lower shelf dropped to two', hint: 'Count the mugs lined up on the lower-left shelf.' },
    { id: 'dispatch-seal', name: 'Postmaster Wax Seal', tell: 'invertedEmblem', x: 486, y: 472, r: 30, caption: 'Crimson postmaster seal hung upside down on the cable trunk', hint: 'Check the red wax seal on the lower-right trunk.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Verdigris Copper & Slate Alpine Telegraph Office Interior
    vGrad(ctx, 0, 0, PLATE_W, 386, [[0, '#18242b'], [0.5, '#243a42'], [1, '#1b2c33']]);
    drawStoneWall(ctx, 0, 120, PLATE_W, 266, ['#273e47', '#21353d', '#2d4650', '#1c2f36'], '#111d24', 1901, 7, 9);
    drawLightShaft(ctx, 108, 126, 174, 420, 30, 108, 'rgba(130,240,224,0.1)');
    drawLightShaft(ctx, 492, 126, 426, 420, 30, 108, 'rgba(130,240,224,0.1)');

    // Overhead copper bus-bars & insulator wires
    inkRect(ctx, 0, 0, PLATE_W, 34, '#36271d', '#d99e4e', 1.4);
    ctx.strokeStyle = '#d48244';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(20, 52);
    ctx.lineTo(PLATE_W - 20, 52);
    ctx.moveTo(20, 62);
    ctx.lineTo(PLATE_W - 20, 62);
    ctx.stroke();

    // Night mountain skylight windows flanking clock
    drawWindowWithShutters(ctx, 184, 146, 52, 74, '#13243b', '#385c5e', '#d9aa4e', ink);
    drawWindowWithShutters(ctx, 364, 146, 52, 74, '#13243b', '#385c5e', '#d9aa4e', ink);
    drawStarfield(ctx, 188, 150, 44, 66, 8, 1902, this.diffs);
    drawStarfield(ctx, 368, 150, 44, 66, 8, 1903, this.diffs);

    // DIFF #1: Telegraph Guild Crest at (300, 74)
    inkCircle(ctx, 300, 74, 20, isVariant ? '#9c2530' : '#2c7a75', '#f2cf78', 2);
    if (isVariant) drawStar(ctx, 300, 74, 5, 13, 5.5, '#ffe38c', ink, 1);
    else drawStar(ctx, 300, 74, 10, 14, 7.5, '#8cf5e8', ink, 1);

    // DIFF #2 & #3: Twin Vacuum Relay Bulbs at (108, 126) and (492, 126)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 108, 126, !isVariant, '#ffe38c', ink);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(492, 126, 29, 0, Math.PI * 2);
    ctx.clip();
    drawVacuumBulb(ctx, 492, 126, true, isVariant ? '#73f5ff' : '#ffe38c', ink);
    ctx.restore();

    // DIFF #4: Master Dispatch Clock at (300, 186)
    drawClockDial(ctx, 300, 186, 23, isVariant ? 2.5 : -0.6, isVariant ? -0.9 : 1.7, '#faf2dc', isVariant, ink);

    // Wall relay brackets
    inkRect(ctx, 64, 286, 96, 12, '#6e4526', '#d9aa4e', 1.3, 2);
    inkRect(ctx, 440, 286, 96, 12, '#6e4526', '#d9aa4e', 1.3, 2);

    // DIFF #5: West Induction Coil at (112, 264)
    drawCopperCoil(ctx, 112, 266, '#d47e42', !isVariant, ink);

    // DIFF #6: Tape Feed Drive Gear at (488, 264)
    drawBrassGear(ctx, 488, 264, 21, isVariant ? '#46c7bd' : '#d99842', 8, isVariant ? 0.35 : 0, ink);

    // DIFF #7: Alpine Cable Map at (300, 288)
    drawFramedMapPrint(ctx, 300, 288, 92, 54, '#c48f3f', '#f4ead2', '#266c75', isVariant, ink);

    // 2. Heavy Mahogany Telegraph Operator Desk & Timber Floor
    drawWoodPlank(ctx, 0, 392, PLATE_W, PLATE_H - 392, '#4d301d', '#2b190e', 1904, ink);
    inkRect(ctx, 92, 368, 416, 28, '#6e4324', '#e5bd67', 1.6, 4);
    inkRect(ctx, 258, 372, 84, 20, '#225954', '#d9aa4e', 1.2, 2);

    // DIFF #8: West Morse Key at (182, 376)
    drawTelegraphKey(ctx, 182, 374, isVariant, '#e8bc5c', ink);

    // DIFF #9: East Dispatch Slate at (418, 376)
    drawChalkPlaque(ctx, 418, 374, isVariant ? 'cup' : 'sun', '#ffe17a', ink);

    // DIFF #10: Cipher Cabinet Key at (300, 382)
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 382);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // Lower storage shelf, central decorative hourglass & dispatch trunk
    inkRect(ctx, 56, 486, 116, 14, '#734625', '#d9aa4e', 1.4, 2);
    drawHourglass(ctx, 300, 474, '#f2c95e', ink);
    inkRect(ctx, 444, 444, 84, 62, '#5c361d', '#e5bd67', 1.6, 4);

    // DIFF #11: Night-Shift Tin Mugs at (114, 472)
    drawCountedMugs(ctx, 114, 470, isVariant ? 2 : 3, '#d99842', '#2c7d78', ink);

    // DIFF #12: Postmaster Wax Seal at (486, 472)
    drawWaxSealPlaque(ctx, 486, 472, '#b8252f', '#ffe17a', isVariant, ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
