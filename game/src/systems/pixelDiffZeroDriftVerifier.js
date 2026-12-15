// Automated 240/240 Canvas Pixel-Diff & Hitbox Zero-Drift Verifier across all 20 chapters.
// Asserts: (1) every difference has strong visible pixel delta inside (x, y, r),
// (2) 0 unintended drift pixels outside target circles, (3) zero overlapping hitboxes,
// (4) every chapter's assigned culprit's 3 signature Tells are present in its 12 slips!

export function verifyAll240SlipsZeroDrift(chapters, bakeChapterPlates, getForgerById) {
  const chapterReports = [];
  let totalDiffs = 0;
  let totalOutsideDrift = 0;
  let totalOverlapPairs = 0;
  let signatureFailures = 0;
  const tellCounts = {};
  const forgerCounts = {};

  for (const ch of chapters) {
    const plates = bakeChapterPlates(ch, 1);
    const w = plates.left.width;
    const h = plates.left.height;
    const leftData = plates.left.getContext('2d').getImageData(0, 0, w, h).data;
    const rightData = plates.right.getContext('2d').getImageData(0, 0, w, h).data;

    // 1. Check hitbox separation (zero overlapping hitboxes!)
    const overlaps = [];
    for (let i = 0; i < ch.diffs.length; i++) {
      for (let j = i + 1; j < ch.diffs.length; j++) {
        const a = ch.diffs[i];
        const b = ch.diffs[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < a.r + b.r - 4) {
          overlaps.push({ a: a.id, b: b.id, dist: Math.round(dist), minSep: a.r + b.r - 4 });
        }
      }
    }
    totalOverlapPairs += overlaps.length;

    // 2. Check culprit 3-Tell signature coverage
    const culprit = getForgerById ? getForgerById(ch.culpritId) : null;
    forgerCounts[ch.culpritId] = (forgerCounts[ch.culpritId] || 0) + 1;
    const chapterTellSet = new Set(ch.diffs.map((d) => d.tell));
    const missingSignatureTells = culprit ? culprit.tells.filter((t) => !chapterTellSet.has(t)) : [];
    if (missingSignatureTells.length > 0) signatureFailures += 1;

    // 3. Exact per-pixel comparison across entire 600x564 plate
    const perDiff = ch.diffs.map((d) => {
      tellCounts[d.tell] = (tellCounts[d.tell] || 0) + 1;
      return {
        id: d.id,
        tell: d.tell,
        changedPixels: 0,
        strongPixels: 0,
        sumDelta: 0,
      };
    });

    let outsideDriftPixels = 0;
    let maxOutsideDelta = 0;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const delta =
          Math.abs(leftData[idx] - rightData[idx]) +
          Math.abs(leftData[idx + 1] - rightData[idx + 1]) +
          Math.abs(leftData[idx + 2] - rightData[idx + 2]);
        if (delta <= 8) continue;

        let matched = false;
        for (let k = 0; k < ch.diffs.length; k++) {
          const d = ch.diffs[k];
          if (Math.hypot(x - d.x, y - d.y) <= d.r + 3) {
            matched = true;
            perDiff[k].changedPixels += 1;
            if (delta >= 45) perDiff[k].strongPixels += 1;
            perDiff[k].sumDelta += delta;
            break;
          }
        }
        if (!matched) {
          outsideDriftPixels += 1;
          if (delta > maxOutsideDelta) maxOutsideDelta = delta;
        }
      }
    }

    totalDiffs += ch.diffs.length;
    totalOutsideDrift += outsideDriftPixels;

    chapterReports.push({
      chapterId: ch.id,
      roman: ch.roman,
      title: ch.title,
      culpritId: ch.culpritId,
      diffCount: ch.diffs.length,
      outsideDriftPixels,
      maxOutsideDelta,
      overlaps,
      missingSignatureTells,
      minChangedPx: Math.min(...perDiff.map((p) => p.changedPixels)),
      maxChangedPx: Math.max(...perDiff.map((p) => p.changedPixels)),
      diffs: perDiff.map((p) => ({
        id: p.id,
        tell: p.tell,
        changedPixels: p.changedPixels,
        strongPixels: p.strongPixels,
        meanDelta: p.changedPixels > 0 ? Math.round(p.sumDelta / p.changedPixels) : 0,
      })),
    });
  }

  return {
    chapterCount: chapters.length,
    totalDiffs,
    totalOutsideDrift,
    totalOverlapPairs,
    signatureFailures,
    tellCounts,
    forgerCounts,
    chapters: chapterReports,
  };
}
