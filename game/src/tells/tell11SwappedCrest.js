// Forensic Tell Family 11: Swapped Crest — substituted finials, cakes, specimens, canopies, or centerpiece ornaments.

export const TELL_SWAPPED_CREST = Object.freeze({
  id: 'swappedCrest',
  code: 'SWP',
  label: 'Swapped Crest',
  shortLabel: 'Swapped',
  symbol: '✦',
  color: '#ff9675',
  badgeBg: 'rgba(255, 150, 117, 0.18)',
  lensAffinity: 'daylight',
  suspectNote: 'Forger replaced a signature centerpiece — a dome finial, pastry torte, bell-jar specimen, or rooftop crest.',
  inspectionTip: 'Inspect architectural finials, glass cloches, market showcase items, and fountain ornaments.',
  auditHint: 'Compare prominent decorative crests and showcased collectibles across both plates.',
  scoreWeight: 1.0,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
