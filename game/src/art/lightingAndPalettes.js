// Twenty-four distinct atmospheric color palettes and volumetric light-beam/glow helpers.

import { createRng } from './paperAndBrushKit.js';

export const CHAPTER_PALETTES = Object.freeze({
  atelier: { name: 'Warm Amber Mahogany', accent: '#f0b857', ink: '#291b14', vignette: 'rgba(26,14,7,0.28)' },
  patisserie: { name: 'Venetian Ochre & Turquoise', accent: '#e57e5e', ink: '#2b1d16', vignette: 'rgba(28,17,10,0.22)' },
  conservatory: { name: 'Emerald Sunlit Glass', accent: '#48c48d', ink: '#182b20', vignette: 'rgba(16,36,25,0.20)' },
  observatory: { name: 'Velvet Midnight Indigo', accent: '#8ca8f5', ink: '#171e30', vignette: 'rgba(8,10,24,0.34)' },
  nightMarket: { name: 'Crimson Lantern Dusk', accent: '#f26252', ink: '#1f1520', vignette: 'rgba(22,8,16,0.32)' },
  harbor: { name: 'Golden Dawn Cobalt', accent: '#f5a962', ink: '#1d2534', vignette: 'rgba(18,24,38,0.24)' },
  alchemist: { name: 'Amethyst Candlelight', accent: '#b77ef2', ink: '#1e1629', vignette: 'rgba(18,9,28,0.34)' },
  clocktower: { name: 'Alpine Rose Twilight', accent: '#e3818b', ink: '#1a2233', vignette: 'rgba(14,18,34,0.26)' },
  clockwork: { name: 'Burnished Copper & Sage', accent: '#d9934c', ink: '#241b14', vignette: 'rgba(24,15,9,0.28)' },
  coralLibrary: { name: 'Abyssal Teal & Pearl', accent: '#4fd9d0', ink: '#112933', vignette: 'rgba(6,24,34,0.32)' },
  teaPavilion: { name: 'Maple Scarlet & Cedar', accent: '#e86843', ink: '#291914', vignette: 'rgba(28,14,10,0.24)' },
  skyship: { name: 'Sunset Cloudsea Gold', accent: '#f7c159', ink: '#221b2b', vignette: 'rgba(24,14,22,0.26)' },
  lighthouseKeep: { name: 'Storm Brass & Seafoam', accent: '#56c7d9', ink: '#172330', vignette: 'rgba(10,18,28,0.30)' },
  glassblower: { name: 'Murano Furnace Crimson', accent: '#ff7a4d', ink: '#261714', vignette: 'rgba(28,12,8,0.28)' },
  astrolabeVault: { name: 'Deep Prussian & Gold', accent: '#62a4f5', ink: '#111b2e', vignette: 'rgba(6,14,30,0.34)' },
  cableFoundry: { name: 'Glacier Slate & Ember', accent: '#e8904a', ink: '#1a202c', vignette: 'rgba(14,18,26,0.28)' },
  clipperCabin: { name: 'Teak Porcelain & Jade', accent: '#59c9a5', ink: '#241811', vignette: 'rgba(22,12,8,0.28)' },
  amberFossil: { name: 'Honey Resin & Moss', accent: '#f0b23c', ink: '#241a10', vignette: 'rgba(26,16,6,0.26)' },
  telegraphPost: { name: 'Verdigris Copper & Spark', accent: '#52e0c4', ink: '#1b2126', vignette: 'rgba(14,18,24,0.30)' },
  cartographerDome: { name: 'Gilded Celestial Vault', accent: '#ffd466', ink: '#181a2c', vignette: 'rgba(10,10,24,0.32)' },
  gildedBelfry: { name: 'Gilded Bronze Belfry', accent: '#f2bf4e', ink: '#241810', vignette: 'rgba(26,15,7,0.30)' },
  ambergrisCellar: { name: 'Ambergris Indigo Cellar', accent: '#a882f5', ink: '#1a162b', vignette: 'rgba(14,10,28,0.34)' },
  origamiBridge: { name: 'Moonlit Paper Indigo', accent: '#f08065', ink: '#181c2e', vignette: 'rgba(12,12,26,0.30)' },
  royalMint: { name: 'Royal Emerald Bullion', accent: '#4fd99f', ink: '#16241d', vignette: 'rgba(10,24,18,0.28)' },
});

export function drawWarmGlow(ctx, x, y, r, inner = 'rgba(255,224,140,0.55)', mid = 'rgba(255,190,85,0.16)') {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(0.46, mid);
  g.addColorStop(1, 'rgba(255,180,70,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Elliptical falloff for a pool of light, a cloud of pigment or a soft contact shadow.
export function wash(ctx, x, y, rx, ry, color, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(rx, ry);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + '00');
  ctx.fillStyle = g;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

// Multiple fine streaks share a vanishing point. Seed motes in beam coordinates.
export function sunDust(ctx, x, y, dx, dy, width, seed) {
  const rng = createRng(seed);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [shift, fraction, alpha] of [[0,1,.2],[-.32,.1,.15],[.08,.31,.18],[.35,.04,.15]]) {
    const offset = width * shift;
    drawLightShaft(ctx, x + offset, y, x + dx + offset * 2, y + dy,
      width * fraction, width * fraction * 2, `rgba(255,205,102,${alpha})`);
  }
  for (let i = 0; i < 65; i++) {
    const t = rng();
    const px = x + dx * t + (rng() - .5) * width * (1 + t);
    const py = y + dy * t;
    ctx.globalAlpha = .25 + rng() * .62;
    ctx.fillStyle = '#ffefac';
    ctx.beginPath();
    ctx.arc(px, py, .35 + rng() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawLightShaft(ctx, x1, y1, x2, y2, w1, w2, rgba = 'rgba(255,236,174,0.17)') {
  ctx.save();
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, 'rgba(255,236,174,0)');
  g.addColorStop(0.12, rgba);
  g.addColorStop(0.54, rgba);
  g.addColorStop(1, 'rgba(255,236,174,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x1 - w1 * 0.5, y1);
  ctx.lineTo(x1 + w1 * 0.5, y1);
  ctx.lineTo(x2 + w2 * 0.5, y2);
  ctx.lineTo(x2 - w2 * 0.5, y2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawStarfield(ctx, x, y, w, h, count, seed, avoidList = []) {
  let a = seed >>> 0;
  const rng = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  ctx.save();
  for (let i = 0; i < count; i++) {
    const sx = x + rng() * w;
    const sy = y + rng() * h;
    if (avoidList.some((d) => Math.hypot(sx - d.x, sy - d.y) < d.r + 6)) continue;
    const sr = 0.7 + rng() * 1.45;
    ctx.fillStyle = i % 3 === 0 ? '#ffe8a6' : i % 5 === 0 ? '#b8e8ff' : '#eef5ff';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
