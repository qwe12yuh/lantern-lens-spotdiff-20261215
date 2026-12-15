// Active Oil-Lantern Wick & Flame Tension System: live oil level, wick flare, soot puffs & urgency glow.

const defaultWickRules = Object.freeze({
  urgencyThresholdSec: 25,
  streakOilRefillSec: 3,
});

export function createOilLanternWickSystem(rules = defaultWickRules) {
  const wick = {
    litCount: 0,
    maxCount: 12,
    oilRatio: 1.0,
    flameHeight: 0.72,
    warmth: 0.2,
    targetWarmth: 0.2,
    sootFlash: 0,
    flareFlash: 0,
    urgencyLevel: 0,
    wickTrimBonusCount: 0,
    comboToast: null,
    sootPuffs: [],
  };

  const getStreakTitle = (streak) => {
    if (streak >= 8) return `×${streak} GRAND ARCHIVIST · +3s OIL!`;
    if (streak >= 5) return `×${streak} EAGLE LENS · WICK BRIGHT!`;
    if (streak >= 3) return `×${streak} KEEN EYE · +3s OIL!`;
    return `×${streak} SHARP SPOT!`;
  }

  const reset = (maxCount = 12) => {
    wick.litCount = 0;
    wick.maxCount = maxCount;
    wick.oilRatio = 1.0;
    wick.flameHeight = 0.75;
    wick.warmth = 0.18;
    wick.targetWarmth = 0.18;
    wick.sootFlash = 0;
    wick.flareFlash = 0;
    wick.urgencyLevel = 0;
    wick.wickTrimBonusCount = 0;
    wick.comboToast = null;
    wick.sootPuffs = [];
  };

  /** Relight a brass lantern pip, brighten flame warmth, and restore wick oil on 3-streak milestones. */
  const onSlipFound = (litCount, streak, timedMode) => {
    wick.litCount = litCount;
    wick.targetWarmth = Math.min(1, 0.18 + (litCount / Math.max(1, wick.maxCount)) * 0.82);
    wick.flareFlash = 1.0;
    wick.sootFlash = 0;

    let restoredOilSec = 0;
    if (timedMode && streak > 0 && streak % 3 === 0) {
      restoredOilSec = rules.streakOilRefillSec;
      wick.wickTrimBonusCount += 1;
    }

    if (streak >= 2) {
      wick.comboToast = {
        text: getStreakTitle(streak),
        streak,
        age: 0,
        life: 2.9,
      };
    }
    return restoredOilSec;
  }

  /** Misclick dims the lantern flame briefly and puffs dark soot smoke across the wick. */
  const onSootMisclick = (plateX, plateY, panel) => {
    wick.sootFlash = 0.95;
    wick.comboToast = null;
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + 0.2;
      const spd = 18 + (i % 4) * 12;
      wick.sootPuffs.push({
        x: plateX,
        y: plateY,
        panel,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        r: 4 + (i % 3) * 2.4,
        age: 0,
        life: 0.78 + (i % 3) * 0.14,
      });
    }
  }

  const step = (dt, timeLeft, timeLimit, timed) => {
    wick.oilRatio = timed ? Math.max(0, Math.min(1, timeLeft / Math.max(1, timeLimit))) : 1.0;
    wick.urgencyLevel =
      timed && timeLeft <= rules.urgencyThresholdSec
        ? Math.min(1, (rules.urgencyThresholdSec - timeLeft) / rules.urgencyThresholdSec + 0.25)
        : 0;

    const targetFlame = timed ? Math.max(0.22, 0.35 + wick.oilRatio * 0.65 - wick.sootFlash * 0.3 + wick.flareFlash * 0.22) : 0.92;
    wick.flameHeight += (targetFlame - wick.flameHeight) * Math.min(1, dt * 7);
    wick.warmth += (wick.targetWarmth - wick.warmth) * Math.min(1, dt * 5);

    if (wick.sootFlash > 0) wick.sootFlash = Math.max(0, wick.sootFlash - dt * 1.45);
    if (wick.flareFlash > 0) wick.flareFlash = Math.max(0, wick.flareFlash - dt * 1.65);

    if (wick.comboToast) {
      wick.comboToast.age += dt;
      if (wick.comboToast.age >= wick.comboToast.life) wick.comboToast = null;
    }

    for (let i = wick.sootPuffs.length - 1; i >= 0; i--) {
      const p = wick.sootPuffs[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 9 * dt;
      if (p.age >= p.life) wick.sootPuffs.splice(i, 1);
    }
  }

  return {
    state: wick,
    reset,
    onSlipFound,
    onSootMisclick,
    step,
  };
}
