// Warm Oil-Lamp Raking-Light Relief Filter for the Synchronized 2.4x Dual-Panel Brass Loupe.
// Casts directional warm raking illumination across canvas impasto and gilded relief edges.

export function renderOilRakingLightPass(ctx, { cx, cy, radius, elapsed = 0 }) {
  ctx.save();
  const flicker = 0.04 * Math.sin(elapsed * 11.5);

  // Directional raking-light soft-light pass from upper-left lantern angle
  ctx.globalCompositeOperation = 'soft-light';
  const raking = ctx.createLinearGradient(cx - radius, cy - radius * 0.8, cx + radius * 0.9, cy + radius);
  raking.addColorStop(0, `rgba(255, 232, 148, ${(0.64 + flicker).toFixed(3)})`);
  raking.addColorStop(0.48, 'rgba(245, 166, 62, 0.24)');
  raking.addColorStop(1, 'rgba(38, 16, 6, 0.34)');
  ctx.fillStyle = raking;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // A broad grazing beam with a bright leading edge and a cool, shaded falloff.
  ctx.globalCompositeOperation = 'screen';
  const beam = ctx.createLinearGradient(cx-radius, cy-radius*.65, cx+radius, cy+radius*.65);
  beam.addColorStop(0, '#fff9bc');
  beam.addColorStop(.22 + flicker, '#ff9416cb');
  beam.addColorStop(.28 + flicker, '#ffdf8599');
  beam.addColorStop(.3 + flicker, '#ff881837');
  beam.addColorStop(.58, '#ff900500');
  beam.addColorStop(.92, '#ff8f173b');
  ctx.fillStyle = beam;
  ctx.fillRect(cx-radius, cy-radius, radius*2, radius*2);
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = '#ffb42c';
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#ff9200';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius-3, 0, 2*Math.PI);
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Micro raking-angle indicator badge along bottom rim
  const tagY = cy + radius - 20;
  ctx.fillStyle = 'rgba(34, 18, 8, 0.8)';
  ctx.strokeStyle = 'rgba(248, 194, 96, 0.65)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(cx - 42, tagY - 7.5, 84, 15, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe6a6';
  ctx.font = '800 10px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OIL · RAKING', cx, tagY + 0.5);
  ctx.restore();
}
