// Pulsing Brass Hint Compass Beacon mirrored on BOTH panels without spoiling the exact detail.

export function drawHintCompassBeacon(ctx, panel, hint, elapsed, showLabel) {
  const cx = panel.x + hint.x;
  const cy = panel.y + hint.y;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5.2);
  const baseR = hint.r + 12;
  const sonar = (elapsed * 0.9) % 1;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, baseR + sonar * 28, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255,214,102,${((1 - sonar) * 0.72).toFixed(3)})`;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  const grad = ctx.createRadialGradient(cx, cy, baseR * 0.4, cx, cy, baseR + 18);
  grad.addColorStop(0, 'rgba(255,214,96,0.05)');
  grad.addColorStop(0.7, `rgba(255,206,82,${(0.24 + pulse * 0.18).toFixed(3)})`);
  grad.addColorStop(1, 'rgba(255,190,62,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR + 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(elapsed * 0.75);
  ctx.setLineDash([11, 7]);
  ctx.beginPath();
  ctx.arc(0, 0, baseR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(22,12,6,0.85)';
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.strokeStyle = '#ffd562';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.setLineDash([]);

  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    const tip = baseR - 2 - pulse * 4;
    ctx.beginPath();
    ctx.moveTo(tip, 0);
    ctx.lineTo(tip + 11, -5.5);
    ctx.lineTo(tip + 11, 5.5);
    ctx.closePath();
    ctx.fillStyle = '#ffe58c';
    ctx.fill();
    ctx.strokeStyle = '#24140a';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  if (showLabel) {
    const preferBelow = cy + baseR + 28 < panel.y + panel.h - 14;
    const labelY = preferBelow ? cy + baseR + 22 : cy - baseR - 20;
    const clampedX = Math.max(panel.x + 84, Math.min(panel.x + panel.w - 84, cx));
    ctx.fillStyle = 'rgba(30,18,10,0.95)';
    ctx.strokeStyle = '#ffd666';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(clampedX - 76, labelY - 12, 152, 24, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe591';
    ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦ COMPASS HINT PULSE', clampedX, labelY + 0.5);
  }
  ctx.restore();
}
