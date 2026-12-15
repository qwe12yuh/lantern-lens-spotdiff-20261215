// Forensic Tell Family 01: Inverted Emblem — upside-down, reversed, or polar-flipped guild crests & sigils.

export const TELL_INVERTED_EMBLEM = Object.freeze({
  id: 'invertedEmblem',
  code: 'INV',
  label: 'Inverted Emblem',
  shortLabel: 'Inverted',
  symbol: '❖',
  color: '#f58ca3',
  badgeBg: 'rgba(245, 140, 163, 0.18)',
  lensAffinity: 'uv',
  suspectNote: 'Guild crests, transom stars, or medallions rotated or substituted with mirror-symmetry symbols.',
  inspectionTip: 'Check central medallions, glass rosettes, and carved arch keystones for altered symmetry.',
  auditHint: 'Look for circular crests or decorative medallions whose star points or symmetry shifted.',
  scoreWeight: 1.1,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
