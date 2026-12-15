// Synchronized 2.4x Dual-Panel Brass Loupe with 3 Optical Spectral Modes (Daylight / Oil-Lamp / 365nm UV Prism)
// plus Shutter-Blink Quick Compare (B key).

import { LEFT_PANEL, PLATE_H, PLATE_W, RIGHT_PANEL, RULES } from '../config.js';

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
    // Lift the glass over a nearby lower pin so its number remains readable.
    const lift = Math.max(0, ...state.chapter.diffs.map(d => {
      if (!state.foundIds.has(d.id) || d.y <= py || py < radius + 96) return 0;
      const clearance = radius + d.r + 26;
      return Math.min(59, (d.y - py) * 1.5, Math.sqrt(Math.max(0, clearance ** 2 - (d.x - px) ** 2)) - (d.y - py));
    }));
    const cy = panel.y + py - lift;

    ctx.save();
    // Mahogany & brass handle angled away from neighboring props
    const handleAng = lift > 0 ? 0.52 : px < 220 ? 1.98 : 0.76;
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
    const above = cy - radius - 22;
    const topPin = state.chapter.diffs.some(d => state.foundIds.has(d.id) &&
      Math.abs(panel.x + d.x - cx) < 76 + d.r && Math.abs(panel.y + d.y - above) < d.r + 20);
    const lateral = topPin && above >= panel.y + 18 ? (px < panel.w / 2 ? 132 : -132) : 0;
    const badgeY = lateral ? cy - 66 : above < panel.y + 18 ? cy + radius + 22 : above;
    const badgeX = Math.max(panel.x + 76, Math.min(panel.x + panel.w - 76, cx + lateral));
    ctx.fillStyle = lens.id === 'uv' ? 'rgba(24,15,48,0.95)' : 'rgba(26,16,10,0.95)';
    ctx.strokeStyle = rg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(badgeX - 69, badgeY - 10, 138, 20, 6);
    ctx.fill();
    ctx.stroke();
    for (const dx of [-61, 61]) {
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(badgeX + dx, badgeY, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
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
