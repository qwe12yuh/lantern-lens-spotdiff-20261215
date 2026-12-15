// Forensic Tell Family 02: Counterfeit Hue — substituted mineral pigments, glazes, or dyed fabrics.

export const TELL_COUNTERFEIT_HUE = Object.freeze({
  id: 'counterfeitHue',
  code: 'HUE',
  label: 'Counterfeit Hue',
  shortLabel: 'Pigment',
  symbol: '◈',
  color: '#73d4f5',
  badgeBg: 'rgba(115, 212, 245, 0.18)',
  lensAffinity: 'oil',
  suspectNote: 'Forger mixed synthetic cobalt, emerald, or vermilion glaze where archival pigment belongs.',
  inspectionTip: 'Compare book bindings, painted woodwork, flowers, butterflies, and enamels under warm oil-lamp glass.',
  auditHint: 'Scan matching props side-by-side for warm-vs-cool pigment shifts in leather, petals, or paint.',
  scoreWeight: 1.0,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
