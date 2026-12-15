// Archivist Procedural Web Audio & Foley Synthesizer — zero external sound assets.
// Synthesizes pentatonic discovery chimes, oil-wick flares, soot puffs, shutter clicks, UV hum & gavel verdicts.

export function createArchivistAudioSynth() {
  let ctx = null;
  let muted = false;
  let waveforms = null;

  const ensure = () => {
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
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  };

  const tone = (freq, dur, type = 'sine', peak = 0.13, delay = 0, slideTo = null) => {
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
    osc.stop(now + dur + 0.025);
  }

  return {
    attachSoundBanks(bank) {
      waveforms = bank;
    },
    unlock: ensure,
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      return muted;
    },
    playFound(streak = 1) {
      const scale = waveforms ? waveforms.pentatonicScale : [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const base = scale[Math.min(Math.max(0, streak - 1), scale.length - 1)];
      tone(base, 0.32, 'triangle', 0.15, 0);
      tone(base * 1.25, 0.36, 'sine', 0.12, 0.055);
      tone(base * 1.5, 0.44, 'sine', 0.1, 0.11);
      tone(base * 2.0, 0.22, 'sine', 0.05, 0.14);
    },
    playMissSoot() {
      tone(162, 0.2, 'triangle', 0.15, 0, 104);
      tone(126, 0.18, 'sine', 0.09, 0.045, 88);
    },
    playHintCompass() {
      tone(440, 0.42, 'sine', 0.11, 0, 660);
      tone(659.25, 0.5, 'triangle', 0.09, 0.08, 880);
    },
    playWickTick(critical = false) {
      tone(critical ? 1020 : 760, 0.042, 'triangle', critical ? 0.085 : 0.045, 0, critical ? 620 : 510);
    },
    playLoupeSpectrum(modeId) {
      const freq = modeId === 'uv' ? 840 : modeId === 'oil' ? 520 : 640;
      tone(freq, 0.11, 'triangle', 0.075, 0, freq * 1.24);
    },
    playShutterBlink() {
      tone(920, 0.04, 'square', 0.05, 0, 320);
      tone(680, 0.05, 'triangle', 0.06, 0.07, 420);
    },
    playVerdictStamp(correct = true) {
      if (correct) {
        [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
          tone(n, 0.56, i % 2 === 0 ? 'triangle' : 'sine', 0.12, i * 0.07);
        });
      } else {
        tone(220, 0.26, 'sawtooth', 0.08, 0, 146);
        tone(174, 0.3, 'triangle', 0.1, 0.12, 118);
      }
    },
    playChapterClear() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
        tone(n, 0.62, i % 2 === 0 ? 'triangle' : 'sine', 0.12, i * 0.075);
      });
    },
  };
}
