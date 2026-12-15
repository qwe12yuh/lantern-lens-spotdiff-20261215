// Harmonic Oil-Lantern Wick Flame Physics & Urgency Pulse Calculators.

export function sampleWickFlameMetrics(wick, elapsed, timed) {
  const ratio = timed ? Math.max(0, Math.min(1, wick.oilRatio)) : 1.0;
  const harmonic = Math.sin(elapsed * 15.5) * 0.075 + Math.cos(elapsed * 22.8) * 0.045;
  const swayX = Math.sin(elapsed * 11.2) * 0.85 * (1 + wick.urgencyLevel * 0.7);
  const flameScale = Math.max(0.32, (wick.flameHeight || 0.72) + harmonic);
  const critical = timed && wick.urgencyLevel > 0;
  const glowRadius = (18 + flameScale * 20) * (1 - (wick.sootFlash || 0) * 0.45);
  return { ratio, swayX, flameScale, critical, glowRadius };
}
