// Forensic Tell Family 04: Missing Relic — pilfered keys, animals, curios, or small shelf treasures.

export const TELL_MISSING_RELIC = Object.freeze({
  id: 'missingRelic',
  code: 'REL',
  label: 'Missing Relic',
  shortLabel: 'Missing',
  symbol: '◌',
  color: '#f2a65a',
  badgeBg: 'rgba(242, 166, 90, 0.18)',
  lensAffinity: 'daylight',
  suspectNote: 'A small cherished creature, skeleton key, blossom, or trinket quietly lifted from Plate B.',
  inspectionTip: 'Check cushions, balcony rails, rooftops, shelves, and perches for a creature or tool left absent.',
  auditHint: 'Compare quiet resting spots — cushions, ledges, and railings — where a relic may have vanished.',
  scoreWeight: 1.05,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
