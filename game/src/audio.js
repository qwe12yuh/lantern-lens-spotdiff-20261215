// Pure procedural Web Audio synthesizer for Lantern & Lens.
// Zero audio files required — warm acoustic chimes, clockwork ticks, and compass sweeps.

export function createAudioEngine() {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          ctx = new AudioCtx();
        } catch {
          ctx = null;
        }
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.14, delay = 0, slideTo = null) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    unlock() {
      ensureContext();
    },
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playFound(streak = 1) {
      // Escalating warm celesta pentatonic chime
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const base = scale[Math.min(Math.max(0, streak - 1), scale.length - 1)];
      playTone(base, 0.34, 'triangle', 0.16, 0);
      playTone(base * 1.25, 0.38, 'sine', 0.13, 0.055);
      playTone(base * 1.5, 0.48, 'sine', 0.11, 0.11);
      playTone(base * 2.0, 0.25, 'sine', 0.05, 0.14);
    },
    playMiss() {
      playTone(170, 0.18, 'triangle', 0.15, 0, 112);
      playTone(135, 0.15, 'sine', 0.09, 0.04, 98);
    },
    playHint() {
      playTone(440, 0.45, 'sine', 0.11, 0, 660);
      playTone(659.25, 0.55, 'triangle', 0.09, 0.08, 880);
      playTone(1318.5, 0.4, 'sine', 0.05, 0.16);
    },
    playTick(critical = false) {
      playTone(critical ? 980 : 760, 0.045, 'triangle', critical ? 0.08 : 0.045, 0, critical ? 620 : 520);
    },
    playLoupeToggle(active) {
      playTone(active ? 540 : 410, 0.09, 'triangle', 0.07, 0, active ? 720 : 320);
    },
    playChapterClear() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.65, idx % 2 === 0 ? 'triangle' : 'sine', 0.12, idx * 0.08);
      });
    },
  };
}
