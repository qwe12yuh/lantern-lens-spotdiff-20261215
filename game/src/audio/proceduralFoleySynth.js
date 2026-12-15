// Pure procedural Web Audio foley synthesizer — zero external or bundled sound files.

export function createProceduralAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try {
          ctx = new AC();
        } catch {
          ctx = null;
        }
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = 'sine', peak = 0.13, delay = 0, slideTo = null) {
    const ac = ensure();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    unlock: ensure,
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playFound(streak = 1) {
      const pent = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const base = pent[Math.min(Math.max(0, streak - 1), pent.length - 1)];
      tone(base, 0.34, 'triangle', 0.15, 0);
      tone(base * 1.25, 0.36, 'sine', 0.12, 0.055);
      tone(base * 1.5, 0.45, 'sine', 0.1, 0.11);
      tone(base * 2.0, 0.24, 'sine', 0.05, 0.14);
    },
    playMiss() {
      tone(168, 0.19, 'triangle', 0.15, 0, 110);
      tone(132, 0.16, 'sine', 0.09, 0.04, 96);
    },
    playHint() {
      tone(440, 0.44, 'sine', 0.11, 0, 660);
      tone(659.25, 0.52, 'triangle', 0.09, 0.08, 880);
    },
    playTick(critical = false) {
      tone(critical ? 980 : 760, 0.045, 'triangle', critical ? 0.08 : 0.045, 0, critical ? 620 : 520);
    },
    playLoupeToggle(active) {
      tone(active ? 560 : 400, 0.09, 'triangle', 0.07, 0, active ? 740 : 310);
    },
    playChapterClear() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
        tone(n, 0.62, i % 2 === 0 ? 'triangle' : 'sine', 0.12, i * 0.075);
      });
    },
  };
}
