// Adaptive clockwork escapement tick scheduler synced to remaining oil-wick pressure.

import { RULES } from '../config.js';

export function createAdaptiveWickTicker(audio) {
  let lastSecond = 999;

  return {
    reset(startSec) {
      lastSecond = Math.ceil(startSec);
    },
    update(timeLeft, timed) {
      if (!timed) return;
      const whole = Math.ceil(timeLeft);
      if (whole < lastSecond) {
        lastSecond = whole;
        if (whole > 0 && whole <= RULES.urgencyThresholdSec) {
          audio?.playWickTick(whole <= 10);
        }
      }
    },
  };
}
