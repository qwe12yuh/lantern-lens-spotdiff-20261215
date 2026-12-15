// Forensic Tell Family 10: Displaced Shadow — altered window frost, sleeping eyes, awning trim, or atmospheric detail.

export const TELL_DISPLACED_SHADOW = Object.freeze({
  id: 'displacedShadow',
  code: 'SHD',
  label: 'Displaced Shadow',
  shortLabel: 'Shadow',
  symbol: '◐',
  color: '#91c9c2',
  badgeBg: 'rgba(145, 201, 194, 0.18)',
  lensAffinity: 'oil',
  suspectNote: 'Subtle lighting, shaded faces, frost patterns, or tucked garments betray an inconsistent studio light.',
  inspectionTip: 'Use Warm Oil-Lamp loupe mode to compare shaded interiors, perched birds, shutters, and canopy edges.',
  auditHint: 'Examine darkened recesses, shuttered panes, and subtle resting details for shadowed discrepancies.',
  scoreWeight: 1.2,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
