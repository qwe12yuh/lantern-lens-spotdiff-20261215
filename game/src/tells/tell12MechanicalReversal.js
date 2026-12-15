// Forensic Tell Family 12: Mechanical Reversal — altered brass gears, astrolabe rules, telescopes, or winches.

export const TELL_MECHANICAL_REVERSAL = Object.freeze({
  id: 'mechanicalReversal',
  code: 'MCH',
  label: 'Mechanical Reversal',
  shortLabel: 'Mechanism',
  symbol: '⚙',
  color: '#e8a85a',
  badgeBg: 'rgba(232, 168, 90, 0.18)',
  lensAffinity: 'oil',
  suspectNote: 'Clockwork gears, astrolabe alidades, orrery arms, or optical scopes assembled in contrary alignment.',
  inspectionTip: 'Examine geared hubs, brass sighting bars, telescope attachments, and rotary fittings.',
  auditHint: 'Inspect mechanical fittings, cogs, pointers, and mounted optics for reversed assemblies.',
  scoreWeight: 1.15,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
