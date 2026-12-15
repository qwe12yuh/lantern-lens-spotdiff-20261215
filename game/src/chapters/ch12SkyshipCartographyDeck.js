// Chapter XII: Skyship Cartography Deck — Sunset Cloudsea Gold (10 handcrafted differences).

import { drawCloud, drawWoodPlank } from '../art/architecturePrimitives.js';
import { drawSongbird } from '../art/botanicalAndFaunaKit.js';
import { CHAPTER_PALETTES, drawLightShaft, drawWarmGlow } from '../art/lightingAndPalettes.js';
import { applyPaperFinish, drawStar, inkCircle, inkPoly, inkRect, vGrad } from '../art/paperAndBrushKit.js';
import { drawChalkPlaque } from '../art/forensicDetailsKit.js';
import { drawBrassGear, drawBrassLantern, drawClockDial, drawCompassRose, drawGlobe, drawHourglass } from '../art/propsAndRelicsKit.js';
import { PLATE_H, PLATE_W } from '../config.js';

const P = CHAPTER_PALETTES.skyship;

export const CH12_SKYSHIP_CARTOGRAPHY_DECK = {
  id: 'skyship',
  roman: 'XII',
  title: 'Skyship Cartography Deck',
  subtitle: 'Golden cloudsea horizon, billowing airship rigging, helm wheel, and star charts.',
  culpritId: 'scribe',
  paletteName: P.name,
  paletteAccent: P.accent,
  timeLimit: 135,
  diffs: [
    { id: 'airship-envelope', name: 'Dirigible Crest Emblem', tell: 'invertedEmblem', x: 300, y: 74, r: 30, caption: 'Sunburst dirigible crest swapped to an azure star', hint: 'Check the gilded crest on the upper airship canopy.' },
    { id: 'cloud-bird', name: 'Cloudsea Sky Falcon', tell: 'missingRelic', x: 112, y: 124, r: 30, caption: 'A gilded falcon soared away across the sunset clouds', hint: 'Scan the cloudsea sky on the upper left.' },
    { id: 'shroud-vane', name: 'Port Wind Vane', tell: 'mirroredSilhouette', x: 206, y: 170, r: 26, caption: 'Gilded wind-vane swallow flipped direction on the port shroud', hint: 'Check the small wind vane mid-left against the sunset.' },
    { id: 'mast-pennant', name: 'Starboard Rigging Flag', tell: 'counterfeitHue', x: 492, y: 126, r: 30, caption: 'Scarlet skyship pennant shifted emerald over the clouds', hint: 'Inspect the flag fluttering on the upper-right mast.' },
    { id: 'port-lantern', name: 'Port Rigging Lantern', tell: 'snuffedFlame', x: 102, y: 248, r: 30, caption: 'The port-side brass rigging lamp went dark at dusk', hint: 'Compare the hanging brass lantern on the left shrouds.' },
    { id: 'starboard-gear', name: 'Rigging Winch Gear', tell: 'mechanicalReversal', x: 500, y: 256, r: 30, caption: 'Burnished winch gear turned sea-teal on the starboard rail', hint: 'Look at the mechanical winch gear on the right.' },
    { id: 'helm-dial', name: 'Binnacle Altimeter', tell: 'timepieceSlip', x: 300, y: 274, r: 32, caption: 'Brass altimeter needle swung opposite on the helm binnacle', hint: 'Read the round brass dial centered behind the wheel.' },
    { id: 'deck-globe', name: 'Navigator Cloud Globe', tell: 'timepieceSlip', x: 116, y: 382, r: 34, caption: 'Sky-navigator globe tilted left over jade cloud maps', hint: 'Inspect the brass globe on the left deck rail.' },
    { id: 'deck-hourglass', name: 'Watch Brass Hourglass', tell: 'shiftedConstellation', x: 486, y: 382, r: 30, caption: 'The deck watch hourglass slid inward on the binnacle', hint: 'Check the hourglass on the right deck shelf.' },
    { id: 'helm-wheel', name: 'Captain Compass Wheel', tell: 'swappedCrest', x: 300, y: 454, r: 34, caption: 'Crimson compass wheel center turned sapphire silver', hint: 'Study the compass hub inside the grand helm.' },
    { id: 'chart-bottle', name: 'Deck Signal Lamp', tell: 'counterfeitHue', x: 174, y: 492, r: 30, caption: 'Signal deck lantern shifted from amber gold to ruby red', hint: 'Check the brass lantern resting on the lower-left planks.' },
    { id: 'log-plaque', name: 'Navigator Course Slate', tell: 'alteredInscription', x: 432, y: 492, r: 28, caption: 'Navigator chalk slate changed its solar heading to a delta peak', hint: 'Read the chalk course board on the lower-right deck.' },
  ],
  render(ctx, isVariant) {
    const ink = P.ink;

    // 1. Sunset Cloudsea Gold & Rose Horizon Sky
    vGrad(ctx, 0, 0, PLATE_W, 390, [[0, '#3a3266'], [0.35, '#8c4b75'], [0.7, '#e38462'], [1, '#ffe094']]);
    drawWarmGlow(ctx, 300, 310, 160, 'rgba(255,240,170,0.6)', 'rgba(255,180,96,0.18)');
    drawLightShaft(ctx, 300, 310, 170, 20, 48, 130, 'rgba(255,238,180,0.15)');
    drawLightShaft(ctx, 300, 310, 430, 20, 48, 130, 'rgba(255,238,180,0.15)');

    // Billowing Sunset Cloudsea Bank
    for (const [cx, cy, s] of [[68, 306, 1.3], [190, 326, 1.15], [308, 336, 1.35], [430, 324, 1.2], [540, 308, 1.3]]) {
      drawCloud(ctx, cx, cy, s, '#fff0d6', '#e09a82');
    }

    // 2. Upper Dirigible Canopy & Rigging Lines
    ctx.beginPath();
    ctx.arc(300, 14, 174, 0.14 * Math.PI, 0.86 * Math.PI, false);
    ctx.closePath();
    ctx.fillStyle = '#8c2d3b';
    ctx.fill();
    ctx.strokeStyle = '#f2cc66';
    ctx.lineWidth = 3;
    ctx.stroke();

    // DIFF #1: Dirigible Crest Emblem at (300, 74)
    inkCircle(ctx, 300, 74, 21, isVariant ? '#2359a8' : '#d49a3b', '#f8dc92', 2);
    if (isVariant) drawStar(ctx, 300, 74, 8, 16, 6.5, '#8cf0ff', ink, 1.1);
    else drawStar(ctx, 300, 74, 10, 16, 9, '#fff2b3', ink, 1.1);

    // DIFF #2: Sky Falcon at (112, 124)
    if (!isVariant) drawSongbird(ctx, 112, 124, '#e09a42', '#fff2cc', 1, ink);
    // DIFF #3: Port Shroud Wind Vane at (206, 170)
    drawSongbird(ctx, 206, 170, isVariant ? '#38b8c9' : '#f2c85b', '#fff5dc', isVariant ? -1 : 1, ink);

    // DIFF #3: Starboard Rigging Pennant at (492, 126)
    ctx.strokeStyle = '#3b2820';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(474, 106);
    ctx.lineTo(474, 340);
    ctx.stroke();
    inkPoly(ctx, [[474, 112], [516, 124], [474, 138]], isVariant ? '#29b388' : '#e03642', ink, 1.3);
    drawStar(ctx, 488, 125, 5, 5.5, 2.4, '#ffe58c', ink, 0.8);

    // Left mast & rigging cables
    ctx.strokeStyle = '#3b2820';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(102, 160);
    ctx.lineTo(102, 340);
    ctx.stroke();

    // DIFF #4: Port Rigging Lantern at (102, 248)
    ctx.save();
    ctx.beginPath();
    ctx.arc(102, 248, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 102, 248, 1.05, !isVariant, '#ffe38f', 24, ink);
    ctx.restore();

    // DIFF #5: Starboard Winch Gear at (500, 256)
    drawBrassGear(ctx, 500, 256, 20, isVariant ? '#38b8a8' : '#d99842', 8, isVariant ? 0.35 : 0, ink);

    // 3. Curved Mahogany Skyship Deck & Brass Balustrade
    drawWoodPlank(ctx, 0, 344, PLATE_W, 18, '#8c5834', '#5c361c', 1201, ink);
    for (let x = 24; x < PLATE_W; x += 34) inkRect(ctx, x, 362, 6, 36, '#c99742', ink, 1.1, 1);
    drawWoodPlank(ctx, 0, 396, PLATE_W, 182, '#694025', '#422514', 1202, ink);

    // Central Binnacle Stand & DIFF #6: Altimeter Dial at (300, 274)
    inkRect(ctx, 272, 296, 56, 114, '#59341e', '#d9aa4e', 1.6, 4);
    drawClockDial(ctx, 300, 274, 21, isVariant ? 2.4 : -0.6, isVariant ? -0.4 : -2.3, isVariant ? '#d8f0ff' : '#fff3d1', isVariant, ink);

    // DIFF #7: Navigator Cloud Globe at (116, 382)
    drawGlobe(ctx, 116, 382, isVariant ? -0.42 : 0.42, isVariant, ink);

    // DIFF #8: Watch Hourglass shifted at (486, 382)
    drawHourglass(ctx, isVariant ? 474 : 498, 382, isVariant ? '#73e2dc' : '#f2c95e', ink);

    // DIFF #9: Captain Compass Helm Wheel at (300, 454)
    inkCircle(ctx, 300, 454, 30, null, '#8c542b', 6);
    inkCircle(ctx, 300, 454, 30, null, '#e8be66', 1.6);
    drawCompassRose(ctx, 300, 454, 21, isVariant ? '#2b67b8' : '#c9343b', isVariant ? '#a8e8ff' : '#f2ca5e', isVariant ? 0.4 : 0, ink);

    // DIFF #11: Deck Signal Lantern at (174, 492)
    ctx.save();
    ctx.beginPath();
    ctx.arc(174, 492, 29, 0, Math.PI * 2);
    ctx.clip();
    drawBrassLantern(ctx, 174, 492, 1.05, true, isVariant ? '#ff5964' : '#ffe38f', 22, ink);
    ctx.restore();
    // DIFF #12: Navigator Course Slate at (432, 492)
    drawChalkPlaque(ctx, 432, 492, isVariant ? 'tri' : 'sun', isVariant ? '#7df5e6' : '#ffe17a', ink);

    applyPaperFinish(ctx, PLATE_W, PLATE_H, 0.08, P.vignette);
  },
};
