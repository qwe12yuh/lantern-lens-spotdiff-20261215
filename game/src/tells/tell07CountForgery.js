// Forensic Tell Family 07: Count Forgery — added or removed berries, mugs, rungs, crystal shards, or pendants.

export const TELL_COUNT_FORGERY = Object.freeze({
  id: 'countForgery',
  code: 'CNT',
  label: 'Count Forgery',
  shortLabel: 'Count',
  symbol: '⋮',
  color: '#e6b873',
  badgeBg: 'rgba(230, 184, 115, 0.18)',
  lensAffinity: 'daylight',
  suspectNote: 'Forger miscounted repeated objects — mugs on a counter, candle tapers, flags, or crystal clusters.',
  inspectionTip: 'Count small grouped items carefully: teacups, tankards, candles, pennants, and stacked trinkets.',
  auditHint: 'Compare repeated groupings where two items became three or a trio lost a member.',
  scoreWeight: 1.15,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
