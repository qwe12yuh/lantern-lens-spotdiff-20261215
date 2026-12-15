// Live Flickering Brass Oil-Lantern Wick Indicator rendered on the central twin-folio spine.

export function drawOilLanternSpineFlame(ctx, state, timed) {
  const wick = state.wick;
  if (!wick) return;
  const cx = 640;
  const cy = 84;
  const ratio = timed ? wick.oilRatio : 1.0;
  const flicker = Math.sin(state.elapsed * 16) * 0.08 + Math.cos(state.elapsed * 23) * 0.05;
  const flameScale = Math.max(0.32, wick.flameHeight + flicker);
  const critical = timed && wick.urgencyLevel > 0;

  ctx.save();
  // Warm ambient oil glow around the miniature brass lamp
  const glowR = (16 + flameScale * 18) * (1 - wick.sootFlash * 0.45);
  const g = ctx.createRadialGradient(cx, cy - 6, 1, cx, cy - 6, glowR);
  g.addColorStop(0, critical ? 'rgba(255,112,72,0.88)' : 'rgba(255,228,136,0.84)');
  g.addColorStop(0.5, critical ? 'rgba(235,64,46,0.34)' : 'rgba(255,180,68,0.28)');
  g.addColorStop(1, 'rgba(255,150,40,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy - 6, glowR, 0, Math.PI * 2);
  ctx.fill();

  // Miniature brass oil reservoir glass
  ctx.fillStyle = '#1b110b';
  ctx.strokeStyle = '#d9aa4e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - 8, cy - 16, 16, 36, 7);
  ctx.fill();
  ctx.stroke();

  // Golden oil fluid level inside lower bulb
  const oilH = Math.max(3, Math.round(14 * ratio));
  ctx.fillStyle = critical ? '#e64c3c' : '#e6a536';
  ctx.beginPath();
  ctx.roundRect(cx - 5.5, cy + 17 - oilH, 11, oilH, 3);
  ctx.fill();

  // Burning braided wick tip & sculpted outer/inner flame
  ctx.fillStyle = '#2b1b12';
  ctx.fillRect(cx - 1.2, cy + 1, 2.4, 5);

  const fh = 11 * flameScale;
  const fw = 4.6 * Math.sqrt(flameScale);
  ctx.beginPath();
  ctx.moveTo(cx, cy - 1 - fh);
  ctx.quadraticCurveTo(cx + fw, cy - 1 - fh * 0.3, cx, cy + 2);
  ctx.quadraticCurveTo(cx - fw, cy - 1 - fh * 0.3, cx, cy - 1 - fh);
  ctx.fillStyle = critical ? '#ff6947' : '#ffb838';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx, cy - fh * 0.6);
  ctx.quadraticCurveTo(cx + fw * 0.45, cy - fh * 0.2, cx, cy + 1);
  ctx.quadraticCurveTo(cx - fw * 0.45, cy - fh * 0.2, cx, cy - fh * 0.6);
  ctx.fillStyle = '#fff9d6';
  ctx.fill();

  // Brass cap & base ferrule
  ctx.fillStyle = '#d9aa4e';
  ctx.fillRect(cx - 7, cy - 19, 14, 3.5);
  ctx.fillRect(cx - 7, cy + 19, 14, 3.5);
  ctx.restore();
}
