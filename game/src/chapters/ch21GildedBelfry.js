// Chapter XXI: Gilded Clockmaker's Belfry — Gilded Bronze Belfry (12 handcrafted differences).

import { drawStoneWall, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawBarnOwl } from '../art/botanicalAndFaunaKit.js';
import { drawAstrolabeMedallion } from '../art/clockworkAndTelegraphKit.js';
import { drawBelfryBell } from '../art/engravingAndMintKit.js';
import { drawChalkPlaque, drawCountedCandles, drawWaxSealPlaque } from '../art/forensicDetailsKit.js';
import { drawArchTransomBackdrop } from '../art/interiorsAndTextilesKit.js';
import { CHAPTER_PALETTES, drawStarfield, sunDust, wash } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawBrassGear, drawBrassLantern, drawClockDial, drawHourglass, drawSkeletonKey } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.gildedBelfry;

export const CH21_GILDED_BELFRY = {
  id: 'gildedBelfry',
  roman: 'XXI',
  title: "Gilded Clockmaker's Belfry",
  subtitle: 'Sunlit bell-tower beams, swinging bronze chimes, grand escapement cogs, and carillon dials.',
  culpritId: 'clocksmith',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'belfry-rosette', name: 'Belfry Arch Crest', tell: 'invertedEmblem', x: 300, y: 78, r: 30, caption: 'Gilded carillon sunburst crest turned into a cobalt star', hint: 'Check the stained medallion high in the stone arch.' },
    { id: 'west-chime-lamp', name: 'West Belfry Lantern', tell: 'snuffedFlame', x: 108, y: 128, r: 30, caption: 'West bronze bell-beam lantern went dark at dusk', hint: 'Compare the hanging brass lantern on the upper left.' },
    { id: 'east-chime-clock', name: 'Tower Escapement Dial', tell: 'timepieceSlip', x: 492, y: 128, r: 32, caption: 'Carillon escapement dial swung six hours behind', hint: 'Inspect the brass wall clock on the upper right.' },
    { id: 'great-bell', name: 'Great Bronze Bell', tell: 'mechanicalReversal', x: 300, y: 204, r: 36, caption: 'The gilded belfry bell swung opposite in verdigris patina', hint: 'Compare the large hanging bell in the center of the beams.' },
    { id: 'belfry-owl', name: 'Bell-Beam Barn Owl', tell: 'mirroredSilhouette', x: 112, y: 266, r: 32, caption: 'The roosting belfry owl closed its eyes in a crimson scarf', hint: 'Look at the owl perched on the mid-left oak beam.' },
    { id: 'escapement-gear-r', name: 'Carillon Drive Wheel', tell: 'mechanicalReversal', x: 488, y: 266, r: 30, caption: 'Burnished carillon gear turned sea-teal and shifted teeth', hint: 'Check the brass gearwheel on the mid-right stone pier.' },
    { id: 'pendulum-weight', name: 'Carillon Astrolabe Bob', tell: 'swappedCrest', x: 196, y: 366, r: 32, caption: 'Counterweight astrolabe swapped its crimson tassel for jade', hint: 'Inspect the hanging brass astrolabe mid-left.' },
    { id: 'chiming-candles', name: 'Tuner Watch Tapers', tell: 'countForgery', x: 404, y: 366, r: 32, caption: 'Three watchmaker tapers on the beam shelf dropped to two', hint: 'Count the wax tapers sitting on the mid-right shelf.' },
    { id: 'winding-key', name: 'Master Winding Key', tell: 'missingRelic', x: 300, y: 368, r: 28, caption: 'The gilded clock-winding key vanished from the central oak beam', hint: 'Check the velvet rest centered below the great bell.' },
    { id: 'chime-schedule', name: 'Bell-Ringer Slate', tell: 'alteredInscription', x: 114, y: 472, r: 32, caption: 'Chime schedule chalk slate changed its sun mark to a peak', hint: 'Read the chalk board resting on the lower-left bench.' },
    { id: 'tower-hourglass', name: 'Regulator Sandglass', tell: 'counterfeitHue', x: 300, y: 472, r: 30, caption: 'Golden regulator sandglass shifted to electric lagoon cyan', hint: 'Inspect the brass hourglass centered on the stone pedestal.' },
    { id: 'guild-charter', name: 'Clocksmith Wax Seal', tell: 'invertedEmblem', x: 486, y: 472, r: 30, caption: 'Crimson clocksmith seal hung upside down on the gear crate', hint: 'Check the wax seal plaque on the lower-right crate.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Golden Sunset Stone Belfry Archway & Heavy Timber Trusses
    vGrad(ctx, 0, 0, PLATE_W, 250, [[0, '#291c18'], [0.48, '#663f2a'], [1, '#e09a52']]);
    drawStarfield(ctx, 20, 14, PLATE_W - 40, 110, 18, 2101, this.diffs);
    drawStoneWall(ctx, 0, 150, PLATE_W, 250, ['#4d3a2c', '#3d2d22', '#594433', '#36271d'], '#211710', 2102, 7, 9);
    drawArchTransomBackdrop(ctx, 300, 120, 82, [[0, '#ffe89c'], [1, '#c96234']], ['#e6883c', '#f2bd4e', '#469aa6', '#f2bd4e', '#e6883c'], ink);
    sunDust(ctx, 300, 24, -40, 420, 96, 2103);

    // Timber cross-beams
    drawWoodPlank(ctx, 0, 158, PLATE_W, 16, '#6e4424', '#402412', 2104, ink);
    drawWoodPlank(ctx, 0, 298, PLATE_W, 14, '#6e4424', '#402412', 2105, ink);

    // DIFF #1: Belfry Arch Crest at (300, 78)
    inkCircle(ctx, 300, 78, 19, isVariant ? '#2359a8' : '#c98828', '#fff0b3', 2);
    if (isVariant) drawStar(ctx, 300, 78, 6, 13, 5.5, '#8cf5ff', ink, 1);
    else drawStar(ctx, 300, 78, 10, 14, 7.5, '#ffe896', ink, 1);

    // DIFF #2: West Belfry Lantern at (108, 128)
    ctx.save();
    ctx.beginPath();
    ctx.arc(108, 128, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 108, 128, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #3: Tower Escapement Dial at (492, 128)
    drawClockDial(ctx, 492, 128, 23, isVariant ? 2.5 : -0.6, isVariant ? -0.9 : 1.7, '#fff3d4', isVariant, ink);

    // DIFF #4: Great Bronze Bell at (300, 204)
    drawBelfryBell(ctx, 300, 204, isVariant ? '#469e8e' : '#dfa642', '#fff0a8', isVariant, ink);

    // DIFF #5: Bell-Beam Barn Owl at (112, 266)
    drawBarnOwl(ctx, 112, 266, isVariant, ink);

    // DIFF #6: Carillon Drive Wheel at (488, 266)
    drawBrassGear(ctx, 488, 266, 21, isVariant ? '#46c7bd' : '#d99842', 8, isVariant ? 0.35 : 0, ink);

    // Mid oak gallery & velvet key cradle
    drawWoodPlank(ctx, 0, 386, PLATE_W, 18, '#663e22', '#3d2210', 2106, ink);
    inkRect(ctx, 264, 352, 72, 28, '#6e202b', '#e5bd67', 1.4, 4);

    // DIFF #7: Carillon Astrolabe Bob at (196, 366)
    drawAstrolabeMedallion(ctx, 196, 358, 18, isVariant ? -0.75 : 0.72, isVariant ? '#2fb87d' : '#d63344', ink);

    // DIFF #8: Tuner Watch Tapers at (404, 366)
    drawCountedCandles(ctx, 404, 368, isVariant ? 2 : 3, true, ink);

    // DIFF #9: Master Winding Key at (300, 368)
    if (!isVariant) {
      ctx.save();
      ctx.translate(300, 366);
      ctx.rotate(Math.PI * 0.5);
      drawSkeletonKey(ctx, 0, 0, '#ffd466', ink);
      ctx.restore();
    }

    // 2. Belfry Stone Floor & Pedestals
    drawWoodPlank(ctx, 0, 404, PLATE_W, PLATE_H - 404, '#472c1a', '#26160c', 2107, ink);
    inkRect(ctx, 256, 490, 88, 26, '#5c3920', '#e5bd67', 1.5, 4);
    inkRect(ctx, 444, 444, 84, 62, '#5c361d', '#e5bd67', 1.5, 4);

    // DIFF #10: Bell-Ringer Slate at (114, 472)
    drawChalkPlaque(ctx, 114, 472, isVariant ? 'tri' : 'sun', '#ffe17a', ink);

    // DIFF #11: Regulator Sandglass at (300, 472)
    drawHourglass(ctx, 300, 470, isVariant ? '#66f0e4' : '#f2c95e', ink);

    // DIFF #12: Clocksmith Wax Seal at (486, 472)
    drawWaxSealPlaque(ctx, 486, 472, '#b8252f', '#ffe17a', isVariant, ink);

    wash(ctx, 300, 534, 210, 40, '#ffcf7a26');
    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
