// Forensic Tell Family 06: Mirrored Silhouette — horizontally flipped vessels, wildlife, flags, or quills.

export const TELL_MIRRORED_SILHOUETTE = Object.freeze({
  id: 'mirroredSilhouette',
  code: 'MIR',
  label: 'Mirrored Silhouette',
  shortLabel: 'Mirrored',
  symbol: '⇋',
  color: '#6be6a8',
  badgeBg: 'rgba(107, 230, 168, 0.18)',
  lensAffinity: 'daylight',
  suspectNote: 'Forger traced the plate through transfer paper, reversing spouts, pennants, koi, or feathered quills.',
  inspectionTip: 'Watch facing directions on teapots, watering cans, fish, birds, weathervanes, and crescent moons.',
  auditHint: 'Check directional silhouettes — spouts, beaks, flags, and tails — that point opposite across the spine.',
  scoreWeight: 1.1,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
