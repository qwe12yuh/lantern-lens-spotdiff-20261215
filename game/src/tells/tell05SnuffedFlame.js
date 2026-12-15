// Forensic Tell Family 05: Snuffed Flame — dimmed lantern globes, snuffed candles, or muted glowing phials.

export const TELL_SNUFFED_FLAME = Object.freeze({
  id: 'snuffedFlame',
  code: 'FLM',
  label: 'Snuffed Flame',
  shortLabel: 'Snuffed',
  symbol: '☼',
  color: '#ffba52',
  badgeBg: 'rgba(255, 186, 82, 0.18)',
  lensAffinity: 'oil',
  suspectNote: 'Warm candlelight, glowing elixir luminescence, or streetlamp fire extinguished into cool shadow.',
  inspectionTip: 'Check every candle wick, lantern pane, lighthouse lamp, and glowing alchemical bottle.',
  auditHint: 'Trace the warm light sources in Plate A and check whether one went cold or dark in Plate B.',
  scoreWeight: 1.1,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
