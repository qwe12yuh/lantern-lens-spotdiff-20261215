// Sculpted carriage lantern and the matching low-oil cartouche flame.
export function drawOilFlame(ctx, x, base, height, critical = false, sway = 0) {
  ctx.save();
  ctx.translate(x, base);
  ctx.scale(Math.sqrt(height / 20), height / 20);
  const fire = ctx.createLinearGradient(0, -20, 0, 0);
  fire.addColorStop(0, critical ? '#ff2515' : '#ff8b13');
  fire.addColorStop(0.7, critical ? '#ff851a' : '#ffda41');
  fire.addColorStop(1, '#ffffba');
  ctx.shadowColor = critical ? '#ff2b06' : '#ffae00';
  ctx.shadowBlur = 6;
  ctx.fillStyle = fire;
  ctx.beginPath();
  ctx.moveTo(sway, -20);
  ctx.bezierCurveTo(sway + 1, -14, 11, -3, 0, 0);
  ctx.bezierCurveTo(-9, -1, -4, -11, sway, -20);
  ctx.fill();
  ctx.fillStyle = '#ffffe3';
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.bezierCurveTo(1, -7, 5, -2, 0, -0.5);
  ctx.bezierCurveTo(-5, -2, -2, -7, 0, -11);
  ctx.fill();
  ctx.restore();
}

export function drawOilLanternSpineFlame(ctx, state, timed) {
  const wick = state.wick;
  if (!wick) return;
  const ratio = timed ? wick.oilRatio : 1;
  const flicker = Math.sin(state.elapsed * 16) * 0.08 + Math.cos(state.elapsed * 23) * 0.05;
  const flameScale = Math.max(0.32, wick.flameHeight + flicker);
  const critical = timed && wick.urgencyLevel > 0;

  ctx.save();
  ctx.translate(640, 108);
  const glowR = (42 + flameScale * 18) * (1 - wick.sootFlash * 0.25);
  const g = ctx.createRadialGradient(0, 0, 3, 0, 0, glowR);
  g.addColorStop(0, critical ? '#ff4633fa' : '#ffdd6ced');
  g.addColorStop(0.45, critical ? '#ff371571' : '#ffac375a');
  g.addColorStop(1, '#ff962800');
  ctx.fillStyle = g;
  ctx.fillRect(-glowR, -glowR, glowR * 2, glowR * 2);

  const brass = ctx.createLinearGradient(-13, 0, 13, 0);
  for (const [t, c] of [[0,'#703415'],[0.16,'#e69536'],[0.32,'#fff3a8'],[0.55,'#c16716'],[0.8,'#ffe081'],[1,'#623217']]) {
    brass.addColorStop(t, c);
  }
  const glass = ctx.createRadialGradient(0, 0, 1, 0, 0, 17);
  glass.addColorStop(0, critical ? '#f53809' : '#fab721');
  glass.addColorStop(0.58, critical ? '#83150e' : '#984013');
  glass.addColorStop(1, '#271413');
  const casting = (d, fill = brass) => {
    const p = new Path2D(d);
    ctx.fillStyle = fill;
    ctx.fill(p);
    ctx.strokeStyle = '#291303';
    ctx.lineWidth = 1.3;
    ctx.stroke(p);
  };
  ctx.beginPath();
  ctx.arc(0, -30, 5, 0, Math.PI * 2);
  ctx.strokeStyle = '#452614';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.strokeStyle = brass;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  casting('M-12-14H12L10 15H-10Z', glass);
  casting('M-14-14L-8-21H-5V-26H5V-21H8L14-14V-12H-14Z');
  casting('M-13-12H-10L-8 15H-11ZM10-12H13L11 15H8Z');
  casting('M-12 14H12V18L9 21V27H-9V21L-12 18Z');
  casting('M-11 27H11V30L3 32L0 35L-3 32L-11 30Z');
  ctx.fillStyle = '#33140e';
  ctx.fillRect(-7, 20, 14, 6);
  ctx.fillStyle = critical ? '#ff6741' : '#ffca44';
  ctx.fillRect(-7, 26 - 6 * ratio, 14, 6 * ratio);
  ctx.fillStyle = '#311510';
  ctx.fillRect(-1.5, 7, 3, 5);
  casting('M-6 14L-4 10H4L6 14Z');
  ctx.fillStyle = '#ffedac';
  ctx.fillRect(-12, -15, 24, 1.3);
  ctx.fillRect(-11, 15, 22, 1.1);
  ctx.fillRect(-8, -9, 1, 12);
  ctx.fillRect(7, -4, 1, 10);
  drawOilFlame(ctx, 0, 9, Math.min(21, 9 + 13 * flameScale), critical, flicker * 16);
  ctx.restore();
}
