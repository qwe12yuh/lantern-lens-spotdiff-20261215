// 6-Guild-Forgers Deduction Dossier: live Tell-matching, suspect elimination & Accuse Verdict loop.

const defaultVerdictRules = Object.freeze({
  boldAccusationBonus: 450,
  caseClosedBonus: 300,
  wrongAccusationPenaltySec: 12,
});

const guildForgers = [];

export function registerGuildForgers(forgerList) {
  guildForgers.length = 0;
  for (const f of forgerList) guildForgers.push(f);
  return guildForgers;
}

export function getAllForgers() {
  return guildForgers;
}

export function getForgerById(id) {
  return guildForgers.find((f) => f.id === id) || guildForgers[0] || null;
}

/**
 * Stateful Forensic Deduction Dossier for the active chapter.
 * Tracks spotted Tells, scores each of the 6 Guild Forgers (0/3 to 3/3 Tells matched),
 * automatically eliminates incompatible suspects once decisive evidence emerges,
 * and adjudicates mid-plate or post-plate Accusation verdicts.
 */
export function createForgerDeductionDossier(rules = defaultVerdictRules) {
  const dossier = {
    chapterId: null,
    trueCulpritId: null,
    spottedTellCounts: new Map(),
    spottedEvidence: [],
    accusedForgerId: null,
    verdictStatus: 'open', // 'open' | 'unmasked' | 'wrongAccusation'
    verdictBonus: 0,
    boldAccusation: false,
    wrongAccusations: 0,
    unmaskedChapters: new Set(),
    forgerUnmaskCounts: new Map(),
  };

  function resetForChapter(chapter) {
    dossier.chapterId = chapter.id;
    dossier.trueCulpritId = chapter.culpritId;
    dossier.spottedTellCounts = new Map();
    dossier.spottedEvidence = [];
    dossier.accusedForgerId = null;
    dossier.verdictStatus = 'open';
    dossier.verdictBonus = 0;
    dossier.boldAccusation = false;
    dossier.wrongAccusations = 0;
  }

  function pinEvidence(order, diff) {
    const tellId = diff.tell;
    dossier.spottedTellCounts.set(tellId, (dossier.spottedTellCounts.get(tellId) || 0) + 1);
    dossier.spottedEvidence.push({
      order,
      diffId: diff.id,
      name: diff.name,
      caption: diff.caption || diff.name,
      tell: tellId,
    });
  }

  function unpinLastEvidence() {
    const popped = dossier.spottedEvidence.pop();
    if (!popped) return null;
    const prev = dossier.spottedTellCounts.get(popped.tell) || 1;
    if (prev <= 1) dossier.spottedTellCounts.delete(popped.tell);
    else dossier.spottedTellCounts.set(popped.tell, prev - 1);
    return popped;
  }

  /**
   * Evaluate live standing of all 6 Guild Forgers against spotted forensic Tells.
   * Once 3+ tells are spotted or a suspect reaches 2+/3 matches, suspects with 0 matched tells
   * are flagged as ruled-out ("cleared") to reward true deductive narrowing!
   */
  function evaluateSuspects() {
    const spottedSet = new Set(dossier.spottedTellCounts.keys());
    const rows = guildForgers.map((forger) => {
      const matchedTells = forger.tells.filter((t) => spottedSet.has(t));
      const missingTells = forger.tells.filter((t) => !spottedSet.has(t));
      return {
        forger,
        matchedCount: matchedTells.length,
        totalRequired: forger.tells.length,
        matchedTells,
        missingTells,
        exactSignatureMatch: matchedTells.length === forger.tells.length,
      };
    });

    const maxMatches = Math.max(0, ...rows.map((r) => r.matchedCount));
    const totalEvidence = dossier.spottedEvidence.length;

    return rows.map((r) => {
      const eliminated =
        dossier.verdictStatus === 'unmasked'
          ? r.forger.id !== dossier.trueCulpritId
          : (maxMatches >= 3 && r.matchedCount < 3) ||
            (maxMatches >= 2 && totalEvidence >= 4 && r.matchedCount === 0);
      const primeSuspect = !eliminated && maxMatches > 0 && r.matchedCount === maxMatches;
      return { ...r, eliminated, primeSuspect };
    });
  }

  function accuseForger(forgerId, remainingSlips) {
    if (dossier.verdictStatus === 'unmasked') {
      return { alreadyClosed: true, correct: true, forger: getForgerById(dossier.trueCulpritId), bonus: 0 };
    }
    const target = getForgerById(forgerId);
    if (!target) return { correct: false, bonus: 0 };

    dossier.accusedForgerId = forgerId;
    if (forgerId === dossier.trueCulpritId) {
      dossier.verdictStatus = 'unmasked';
      dossier.boldAccusation = remainingSlips > 0;
      dossier.verdictBonus = remainingSlips > 0 ? rules.boldAccusationBonus : rules.caseClosedBonus;
      dossier.unmaskedChapters.add(dossier.chapterId);
      dossier.forgerUnmaskCounts.set(forgerId, (dossier.forgerUnmaskCounts.get(forgerId) || 0) + 1);
      return { correct: true, bold: dossier.boldAccusation, bonus: dossier.verdictBonus, forger: target };
    }

    dossier.verdictStatus = 'wrongAccusation';
    dossier.wrongAccusations += 1;
    return {
      correct: false,
      penaltySec: rules.wrongAccusationPenaltySec,
      forger: target,
      trueForger: getForgerById(dossier.trueCulpritId),
    };
  }

  return {
    state: dossier,
    resetForChapter,
    pinEvidence,
    unpinLastEvidence,
    evaluateSuspects,
    accuseForger,
    getTrueCulprit: () => getForgerById(dossier.trueCulpritId),
  };
}
