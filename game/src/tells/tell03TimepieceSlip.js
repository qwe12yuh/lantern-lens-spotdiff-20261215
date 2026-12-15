// Forensic Tell Family 03: Timepiece Slip — altered clock hands, pressure gauges, or tilted globes.

export const TELL_TIMEPIECE_SLIP = Object.freeze({
  id: 'timepieceSlip',
  code: 'CLK',
  label: 'Timepiece Slip',
  shortLabel: 'Timepiece',
  symbol: '↻',
  color: '#f7d469',
  badgeBg: 'rgba(247, 212, 105, 0.18)',
  lensAffinity: 'daylight',
  suspectNote: 'Clock faces, barometers, altimeters, or meridian dials set to a telltale contrary hour.',
  inspectionTip: 'Read every clock face, dial needle, and meridian axis carefully — hands often reverse across the dial.',
  auditHint: 'Inspect round brass instruments, mantle clocks, or gauges for rotated needles or tilted axes.',
  scoreWeight: 1.15,
  formatEvidence(diff) {
    return `${this.symbol} [${this.label}] ${diff.caption || diff.name}`;
  },
  matchesRegion(diff) {
    return diff.tell === this.id;
  },
});
