// Forensic Tell Family 08: Altered Inscription — rewritten signs, chalkboards, scrolls, bookmarks, or frames.

export const TELL_ALTERED_INSCRIPTION = Object.freeze({
  id: 'alteredInscription',
  code: 'INS',
  label: 'Altered Inscription',
  shortLabel: 'Inscription',
  symbol: '✎',
  color: '#d4b5ff',
  badgeBg: 'rgba(212, 181, 255, 0.18)',
  lensAffinity: 'uv',
  suspectNote: 'Menu chalkboards, herbarium prints, wall scrolls, or folio illuminations bear a forged motif.',
  inspectionTip: 'Inspect framed prints, chalk signs, parchment scrolls, and open pages — 365nm UV makes ink alterations pop.',
  auditHint: 'Check painted signs, framed botanical plates, and open manuscripts for altered ink marks.',
  scoreWeight: 1.15,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
