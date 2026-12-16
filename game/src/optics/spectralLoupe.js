// Synchronized 2.4x Dual-Panel Brass Loupe with 3 Optical Spectral Modes (Daylight / Oil-Lamp / 365nm UV Prism)
// plus Shutter-Blink Quick Compare (B key).

import { renderUvFluorescencePass } from './uvFluorescenceLayer.js';
import { renderOilRakingLightPass } from './rakingLightFilter.js';

const defaultLoupeLayout = Object.freeze({
  leftPanel: { x: 24, y: 19, w: 600, h: 564 },
  rightPanel: { x: 656, y: 19, w: 600, h: 564 },
  plateW: 600,
  plateH: 564,
  radius: 76,
  zoom: 2.4,
});

export const LENS_SPECTRUMS = Object.freeze({
  daylight: {
    id: 'daylight',
    label: 'Daylight',
    shortLabel: 'DAYLIGHT',
    badgePrefix: '2.4× · DAYLIGHT',
    rimLight: '#fff4c4',
    rimMid: '#dfa94b',
    rimDark: '#7a561d',
    tint: 'rgba(255, 254, 244, 0.05)',
    reticle: 'rgba(255, 232, 152, 0.78)',
    description: 'Crisp natural archival glass at 2.4× optical magnification.',
  },
  oil: {
    id: 'oil',
    label: 'Warm Oil-Lamp',
    shortLabel: 'OIL-LAMP',
    badgePrefix: '2.4× · OIL-LAMP',
    rimLight: '#ffe8a8',
    rimMid: '#e89638',
    rimDark: '#7d4414',
    tint: 'rgba(255, 178, 72, 0.16)',
    reticle: 'rgba(255, 212, 118, 0.88)',
    description: 'Golden raking oil-lamp sheen highlighting warm mineral pigments & glazes.',
  },
  uv: {
    id: 'uv',
    label: '365nm UV Prism',
    shortLabel: '365nm UV',
    badgePrefix: '2.4× · 365nm UV',
    rimLight: '#e0d1ff',
    rimMid: '#8a66e8',
    rimDark: '#36216b',
    tint: '#37229e',
    reticle: 'rgba(156, 245, 255, 0.9)',
    description: '365nm UV fluorescence prism revealing subtle ink watermarks & craft lines.',
  },
});

export const LENS_ORDER = Object.freeze([
  'daylight', 'oil', 'uv',
]);

export function getLensSpectrum(id) {
  return LENS_SPECTRUMS[id] || LENS_SPECTRUMS.daylight;
}

export function nextLensSpectrumId(currentId) {
  const idx = LENS_ORDER.indexOf(currentId);
  return LENS_ORDER[(idx + 1) % LENS_ORDER.length];
}

/** Draw the synchronized 2.4x Dual-Panel Optical Magnifier across BOTH Plate A and Plate B. */
export function drawDualPanelSpectralLoupe(ctx, state, layout = defaultLoupeLayout) {
  const { plates, pointer } = state;
  if (!plates) return;

  const lens = getLensSpectrum(state.lensMode);
  const px = Math.max(10, Math.min(layout.plateW - 10, pointer.plateX));
  const py = Math.max(10, Math.min(layout.plateH - 10, pointer.plateY));
  const radius = layout.radius;
  const zoom = layout.zoom;
  const scale = plates.scale || 2;

  const renderSingleLens = (panel, plateCanvas, sideTag, isVariantPlate) => {
    const margin = radius + 13;
    const cx = panel.x + Math.max(margin, Math.min(panel.w - margin, px));
    // Lift the glass over a nearby lower pin so its number remains readable.
    const lift = Math.max(0, ...state.chapter.diffs.map(d => {
      if (!state.foundIds.has(d.id) || d.y <= py || py < radius + 96) return 0;
      const clearance = radius + d.r + 26;
      return Math.min(59, (d.y - py) * 1.5, Math.sqrt(Math.max(0, clearance ** 2 - (d.x - px) ** 2)) - (d.y - py));
    }));
    const cy = panel.y + Math.max(margin, Math.min(panel.h - margin, py - lift));

    ctx.save();
    // Mahogany & brass handle angled away from neighboring props
    const handleAng = (cy > panel.y + panel.h - radius - 58 ? -1 : 1) *
      (px < 150 ? 2.15 : px > panel.w - 75 ? 2.36 : py < radius + 44 ? .65 : .88);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(handleAng);
    ctx.lineCap = 'round';
    for (const [width, color] of [[18,'#160c07'],[14,'#b66d2c'],[11,'#612614'],[4,'#9e4c23']]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(radius + 6, 0);
      ctx.lineTo(radius + 49, 0);
      ctx.stroke();
    }
    const band = ctx.createLinearGradient(0,-9,0,9);
    for (const [t,c] of [[0,'#823d12'],[.25,'#fff6b3'],[.6,'#d28d2d'],[1,'#623212']]) band.addColorStop(t,c);
    ctx.fillStyle = band;
    for (const dx of [10,16,44,49]) ctx.fillRect(radius+dx,-9,4,18);
    ctx.restore();

    // Soft elevated drop shadow
    ctx.shadowColor = 'rgba(8,4,2,0.74)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = '#291a10';
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Clip optical glass & sample 2x supersampled plate at 2.4x zoom
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#18100a';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    const srcHalf = (radius / zoom) * scale;
    ctx.drawImage(
      plateCanvas,
      px * scale - srcHalf,
      py * scale - srcHalf,
      srcHalf * 2,
      srcHalf * 2,
      cx - radius,
      cy - radius,
      radius * 2,
      radius * 2
    );

    // Spectral optical filter pass inside lens interior (real Oil Raking-Light & 365nm UV Fluorescence!)
    if (lens.id === 'oil') {
      renderOilRakingLightPass(ctx, { cx, cy, radius, elapsed: state.elapsed });
    } else if (lens.id === 'uv') {
      renderUvFluorescencePass(ctx, {
        cx,
        cy,
        radius,
        px,
        py,
        zoom,
        state,
        isVariantPlate,
        tint: lens.tint,
      });
    }

    // Crystal curvature glare & specular arc
    const gl = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.32, radius * 0.08, cx, cy, radius);
    gl.addColorStop(0, lens.id === 'uv' ? '#8576ff08' : '#fffee91e');
    gl.addColorStop(0.55, 'rgba(255,250,232,0.03)');
    gl.addColorStop(1, 'rgba(18,10,6,0.34)');
    ctx.fillStyle = gl;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.beginPath();
    ctx.arc(cx, cy, radius - 5, Math.PI * 1.08, Math.PI * 1.52);
    ctx.quadraticCurveTo(cx - 30, cy - 44, cx - 68, cy - 17);
    ctx.fillStyle = '#efffff42';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,248,0.72)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 9, Math.PI * 1.12, Math.PI * 1.44);
    ctx.stroke();

    // Paired open sights leave the central specimen unobstructed.
    ctx.translate(cx, cy);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      if (i === 0 && lens.id !== 'daylight') continue;
      ctx.moveTo(radius - 17, 0);
      ctx.lineTo(radius - 4, 0);
      ctx.moveTo(radius - 13, -5);
      ctx.lineTo(radius - 13, 5);
    }
    ctx.strokeStyle = '#150b18c9';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = lens.reticle;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Beveled spectral brass bezel
    const rg = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    for (const [t, color] of [[0,'#793811'],[0.12,'#fffab0'],[0.31,'#b4681e'],[0.5,'#ffdc81'],
      [0.63,'#fff5b5'],[0.78,'#985121'],[0.94,'#ffd464'],[1,'#542c17']]) rg.addColorStop(t, color);
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
    ctx.strokeStyle = rg;
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
    ctx.strokeStyle = '#180f08';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, radius + 1, 0, Math.PI * 2);
    ctx.strokeStyle = lens.rimDark;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = lens.rimMid;
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < 96; i++) {
      ctx.rotate(Math.PI / 48);
      ctx.beginPath();
      ctx.moveTo(radius + (i % 4 ? 6.5 : 4), 0);
      ctx.lineTo(radius + 9, 0);
      ctx.strokeStyle = '#38200b';
      ctx.lineWidth = i % 4 ? 0.85 : 1.6;
      ctx.stroke();
    }
    ctx.restore();

    // Engraved top magnification & spectrum badge
    const above = cy - radius - 25;
    const topPin = state.chapter.diffs.some(d => d.y < py &&
      Math.abs(panel.x + d.x - cx) < 76 + d.r && Math.abs(panel.y + d.y - above) < d.r + 20);
    const lateral = topPin && above >= panel.y + 18 ? (px < panel.w / 2 ? 131 : -131) : 0;
    const badgeY = lateral ? cy - 86 : above < panel.y + 18 ? cy + radius + 25 : above;
    const badgeX = Math.max(panel.x + 76, Math.min(panel.x + panel.w - 76, cx + lateral));
    ctx.fillStyle = lens.id === 'uv' ? 'rgba(24,15,48,0.95)' : 'rgba(26,16,10,0.95)';
    ctx.strokeStyle = rg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(badgeX - 75, badgeY - 11, 150, 22, 6);
    ctx.fill();
    ctx.stroke();
    for (const dx of [-68, 68]) {
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(badgeX + dx, badgeY, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = lens.rimLight;
    ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${lens.badgePrefix} · ${sideTag}`, badgeX, badgeY + 0.5);
    ctx.restore();
  };

  renderSingleLens(layout.leftPanel, plates.left, 'A', false);
  renderSingleLens(layout.rightPanel, plates.right, 'B', true);
}
