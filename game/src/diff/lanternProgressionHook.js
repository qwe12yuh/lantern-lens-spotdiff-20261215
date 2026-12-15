// Signature Interactive Lantern Hook: relights brass lanterns on each find, warms the frame,
// awards Keen-Eye streak titles, and briefly dims the flame on a mistap.

export function createLanternHook() {
  const lantern = {
    litCount: 0,
    maxCount: 10,
    warmth: 0.15,
    targetWarmth: 0.15,
    dimFlash: 0,
    bloomFlash: 0,
    comboToast: null,
  };

  function getStreakTitle(streak) {
    if (streak >= 7) return `×${streak} MASTER ARCHIVIST!`;
    if (streak >= 5) return `×${streak} EAGLE LENS!`;
    if (streak >= 3) return `×${streak} KEEN EYE!`;
    return `×${streak} SHARP SPOT!`;
  }

  return {
    state: lantern,
    reset(maxCount = 10) {
      lantern.litCount = 0;
      lantern.maxCount = maxCount;
      lantern.warmth = 0.14;
      lantern.targetWarmth = 0.14;
      lantern.dimFlash = 0;
      lantern.bloomFlash = 0;
      lantern.comboToast = null;
    },
    onFind(litCount, streak) {
      lantern.litCount = litCount;
      lantern.targetWarmth = Math.min(1, 0.14 + (litCount / Math.max(1, lantern.maxCount)) * 0.86);
      lantern.bloomFlash = 0.9;
      lantern.dimFlash = 0;
      if (streak >= 2) {
        lantern.comboToast = {
          text: getStreakTitle(streak),
          streak,
          age: 0,
          life: 2.8,
        };
      }
    },
    onMiss() {
      lantern.dimFlash = 0.85;
      lantern.comboToast = null;
    },
    step(dt) {
      lantern.warmth += (lantern.targetWarmth - lantern.warmth) * Math.min(1, dt * 5);
      if (lantern.dimFlash > 0) lantern.dimFlash = Math.max(0, lantern.dimFlash - dt * 1.4);
      if (lantern.bloomFlash > 0) lantern.bloomFlash = Math.max(0, lantern.bloomFlash - dt * 1.6);
      if (lantern.comboToast) {
        lantern.comboToast.age += dt;
        if (lantern.comboToast.age >= lantern.comboToast.life) {
          lantern.comboToast = null;
        }
      }
    },
  };
}
