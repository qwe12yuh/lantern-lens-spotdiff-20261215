// 12 Forensic Tell Families Registry & Narrated Discovery Log Formatter.

const tellRegistry = new Map();
const tellOrder = [];

export function registerTellFamilies(tellList) {
  tellRegistry.clear();
  tellOrder.length = 0;
  for (const t of tellList) {
    tellRegistry.set(t.id, t);
    tellOrder.push(t.id);
  }
  return tellOrder;
}

export function getTellFamily(tellId) {
  return tellRegistry.get(tellId) || tellRegistry.values().next().value || {
    id: tellId || 'swappedCrest',
    code: 'SWP',
    label: 'Swapped Crest',
    shortLabel: 'Swapped',
    symbol: '✦',
    color: '#ff9675',
    badgeBg: 'rgba(255,150,117,0.18)',
    lensAffinity: 'daylight',
    auditHint: 'Compare closely across both plates.',
    scoreWeight: 1.0,
  };
}

export function getAllTellFamilies() {
  return tellOrder.map((id) => tellRegistry.get(id));
}

export function getTellCount() {
  return tellOrder.length;
}

/** Live Narrated Forensic Discovery Log tracking numbered evidence slips & Tell tags. */
export function createNarratedEvidenceLog() {
  const entries = [];

  return {
    entries,
    clear() {
      entries.length = 0;
    },
    record(orderNumber, diff, points, streak) {
      const tell = getTellFamily(diff.tell);
      const entry = {
        order: orderNumber,
        id: diff.id,
        name: diff.name,
        caption: diff.caption || diff.name,
        tellId: tell.id,
        tellCode: tell.code,
        tellLabel: tell.label,
        tellShort: tell.shortLabel,
        symbol: tell.symbol,
        color: tell.color,
        points,
        streak,
      };
      entries.push(entry);
      return entry;
    },
    popLast() {
      return entries.pop() || null;
    },
    recent(limit = 3) {
      return entries.slice(-limit);
    },
    all() {
      return entries.slice();
    },
  };
}
