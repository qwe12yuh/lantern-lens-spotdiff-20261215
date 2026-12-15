// Forensic Deduction Callout Formatter linking each spotted Tell directly to live Guild Forger leads.

export function formatDiscoveryDeductionSub(points, streak, orderNum, tell, suspectEvals) {
  const lead = (suspectEvals || [])
    .filter((r) => !r.eliminated && r.matchedCount > 0)
    .sort((a, b) => b.matchedCount - a.matchedCount)[0];

  const prefix = streak >= 2 ? `+${points} · STREAK ×${streak}` : `+${points} · #${orderNum}`;
  const tellLabel = tell.shortLabel.toUpperCase();

  if (lead) {
    const shortForger = lead.forger.epithet.replace(/^The /, '').toUpperCase();
    return `${prefix} · TELL: ${tellLabel} → ${shortForger} (${lead.matchedCount}/${lead.totalRequired})`;
  }
  return `${prefix} · TELL: ${tellLabel}`;
}
