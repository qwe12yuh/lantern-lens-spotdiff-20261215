// Live Narrated Discovery Log: records numbered finds with evocative storybook captions & mutation tags.

import { getMutationMeta } from './eightMutationFamilies.js';

export function createNarratedLog() {
  const entries = [];

  return {
    entries,
    clear() {
      entries.length = 0;
    },
    record(orderNumber, diff, points, streak) {
      const mut = getMutationMeta(diff.mutation);
      const entry = {
        order: orderNumber,
        id: diff.id,
        name: diff.name,
        caption: diff.caption || diff.name,
        mutation: mut.id,
        mutationLabel: mut.label,
        symbol: mut.symbol,
        points,
        streak,
      };
      entries.push(entry);
      return entry;
    },
    recent(limit = 3) {
      return entries.slice(-limit);
    },
    all() {
      return entries.slice();
    },
  };
}
