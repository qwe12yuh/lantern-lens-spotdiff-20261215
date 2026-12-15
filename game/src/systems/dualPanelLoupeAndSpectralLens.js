// Synchronized 2.4x Dual-Panel Brass Loupe with 3 Optical Spectral Modes (Daylight / Oil-Lamp / 365nm UV Prism)
// plus Shutter-Blink Quick Compare (B key).

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from '../config.js';

export const LENS_SPECTRUMS = Object.freeze({
  daylight: {
    id: 'daylight',
    label: 'Daylight',
    shortLabel: 'DAYLIGHT',
    badgePrefix: '◎ 2.4× DAY',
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
    badgePrefix: '☼ 2.4× OIL',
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
    badgePrefix: '✦ 2.4× UV',
    rimLight: '#e0d1ff',
    rimMid: '#8a66e8',
    rimDark: '#36216b',
    tint: 'rgba(116, 78, 235, 0.22)',
    reticle: 'rgba(156, 245, 255, 0.9)',
    description: '365nm UV fluorescence prism revealing subtle ink watermarks & craft lines.',
  },
});

export const LENS_ORDER = Object.freeze(['daylight', 'oil', 'uv']);

export function getLensSpectrum(id) {
  return LENS_SPECTRUMS[id] || LENS_SPECTRUMS.daylight;
}

export function nextLensSpectrumId(currentId) {
  const idx = LENS_ORDER.indexOf(currentId);
  return LENS_ORDER[(idx + 1) % LENS_ORDER.length];
}

/** Draw the synchronized 2.4x Dual-Panel Optical Magnifier across BOTH Plate A and Plate B. */
export function drawDualPanelSpectralLoupe(ctx, state) {
  const { plates, pointer } = state;
  if (!plates) return;

  const lens = getLensSpectrum(state.lensMode);
  const px = Math.max(10, Math.min(PLATE_W - 10, pointer.plateX));
  const py = Math.max(10, Math.min(PLATE_H - 10, pointer.plateY));
  const radius = RULES.loupeRadius;
  const zoom = RULES.loupeZoom;
  const scale = plates.scale || 2;

  const renderSingleLens = (panel, plateCanvas, sideTag, isVariantPlate) => {
    const cx = panel.x + px;
    const cy = panel.y + py;

    ctx.save();
    // Mahogany & brass handle angled away from neighboring props
    const handleAng = px < 220 ? 1.98 : 0.76;
    const hx1 = cx + Math.cos(handleAng) * (radius + 4);
    const hy1 = cy + Math.sin(handleAng) * (radius + 4);
    const hx2 = cx + Math.cos(handleAng) * (radius + 35);
    const hy2 = cy + Math.sin(handleAng) * (radius + 35);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#160d08';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(hx1, hy1);
    ctx.lineTo(hx2, hy2);
    ctx.stroke();
    ctx.strokeStyle = '#6c3f20';
    ctx.lineWidth = 9.5;
    ctx.stroke();
    ctx.strokeStyle = lens.rimMid;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(hx1, hy1);
    ctx.lineTo(cx + Math.cos(handleAng) * (radius + 14), cy + Math.sin(handleAng) * (radius + 14));
    ctx.stroke();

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

    // Spectral optical filter pass inside lens interior
    if (lens.id === 'oil') {
      ctx.globalCompositeOperation = 'soft-light';
      const oilG = ctx.createRadialGradient(cx - 18, cy - 20, 6, cx, cy, radius);
      oilG.addColorStop(0, 'rgba(255, 224, 128, 0.58)');
      oilG.addColorStop(0.65, 'rgba(242, 148, 52, 0.24)');
      oilG.addColorStop(1, 'rgba(42, 18, 6, 0.25)');
      ctx.fillStyle = oilG;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.globalCompositeOperation = 'source-over';
    } else if (lens.id === 'uv') {
      ctx.fillStyle = lens.tint;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      // Subtle 365nm UV spectral ring & fluorescent craft crosshair inside UV prism
      ctx.strokeStyle = 'rgba(130, 245, 255, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      if (isVariantPlate) {
        // Subtle spectral watermark sheen if hovering directly over an unfound anomaly
        const nearUnfound = state.chapter.diffs.some(
          (d) => !state.foundIds.has(d.id) && Math.hypot(px - d.x, py - d.y) <= d.r + 6
        );
        if (nearUnfound) {
          const uvGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 0.72);
          uvGlow.addColorStop(0, 'rgba(110, 255, 232, 0.24)');
          uvGlow.addColorStop(1, 'rgba(140, 100, 255, 0)');
          ctx.fillStyle = uvGlow;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
        }
      }
    }

    // Crystal curvature glare & specular arc
    const gl = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.32, radius * 0.08, cx, cy, radius);
    gl.addColorStop(0, 'rgba(255,254,242,0.26)');
    gl.addColorStop(0.55, 'rgba(255,250,232,0.03)');
    gl.addColorStop(1, 'rgba(18,10,6,0.34)');
    ctx.fillStyle = gl;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.strokeStyle = 'rgba(255,255,248,0.44)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 9, Math.PI * 1.12, Math.PI * 1.44);
    ctx.stroke();

    // Precision sighting reticle
    ctx.strokeStyle = lens.reticle;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy);
    ctx.lineTo(cx - 4, cy);
    ctx.moveTo(cx + 4, cy);
    ctx.lineTo(cx + 14, cy);
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx, cy - 4);
    ctx.moveTo(cx, cy + 4);
    ctx.lineTo(cx, cy + 14);
    ctx.stroke();
    ctx.restore();

    // Beveled spectral brass bezel
    const rg = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    rg.addColorStop(0, lens.rimLight);
    rg.addColorStop(0.35, lens.rimMid);
    rg.addColorStop(0.7, lens.rimDark);
    rg.addColorStop(1, lens.rimLight);
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = rg;
    ctx.lineWidth = 6.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#180f08';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Engraved top magnification & spectrum badge
    const badgeY = cy - radius - 18 < panel.y + 18 ? cy + radius + 18 : cy - radius - 18;
    const badgeX = Math.max(panel.x + 62, Math.min(panel.x + panel.w - 62, cx));
    ctx.fillStyle = lens.id === 'uv' ? 'rgba(24,15,48,0.95)' : 'rgba(26,16,10,0.95)';
    ctx.strokeStyle = lens.rimMid;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(badgeX - 58, badgeY - 10, 116, 20, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = lens.rimLight;
    ctx.font = '800 10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${lens.badgePrefix} · ${sideTag}`, badgeX, badgeY + 0.5);
    ctx.restore();
  };

  renderSingleLens(LEFT_PANEL, plates.left, 'A', false);
  renderSingleLens(RIGHT_PANEL, plates.right, 'B', true);
}
