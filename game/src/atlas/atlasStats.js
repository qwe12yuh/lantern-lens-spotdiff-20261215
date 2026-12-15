// Atlas Progress & Guild Symmetry Telemetry for all 24 chapters (288 verified slips).

export function computeAtlasSummary(chapters, atlasFoundByChapter, clearedChapters, unmaskedChapters) {
  let foundSlips = 0;
  let totalSlips = 0;
  const byForger = new Map();

  for (const ch of chapters) {
    totalSlips += ch.diffs.length;
    foundSlips += atlasFoundByChapter.get(ch.id)?.size ?? 0;
    byForger.set(ch.culpritId, (byForger.get(ch.culpritId) || 0) + 1);
  }

  return {
    foundSlips,
    totalSlips,
    clearedCount: clearedChapters.size,
    unmaskedCount: unmaskedChapters.size,
    chapterCount: chapters.length,
    forgerChapterCounts: Object.fromEntries(byForger),
    percent: totalSlips > 0 ? Math.round((foundSlips / totalSlips) * 100) : 0,
  };
}
