// Forensic Tell Family 09: Shifted Constellation — repositioned stars, hourglasses, buoys, or planets.

export const TELL_SHIFTED_CONSTELLATION = Object.freeze({
  id: 'shiftedConstellation',
  code: 'SHF',
  label: 'Shifted Constellation',
  shortLabel: 'Shifted',
  symbol: '⇄',
  color: '#9db8ff',
  badgeBg: 'rgba(157, 184, 255, 0.18)',
  lensAffinity: 'uv',
  suspectNote: 'Star patterns, shelf hourglasses, channel buoys, or orbiting spheres slipped off their original coordinates.',
  inspectionTip: 'Measure spacing along skylights, shelf ledges, tables, and water horizons for laterally shifted objects.',
  auditHint: 'Look for an instrument, star figure, or floating marker sitting subtly left or right of its original spot.',
  scoreWeight: 1.1,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
