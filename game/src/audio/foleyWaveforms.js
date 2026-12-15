// Musical scales & acoustic envelope profiles for procedural Web Audio foley synthesis.

export const ARCHIVIST_FOLEY_BANK = Object.freeze({
  pentatonicScale: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66],
  verdictChord: [392.0, 523.25, 659.25, 783.99, 1046.5],
  clearFanfare: [523.25, 659.25, 783.99, 1046.5, 1318.5],
  lensPitches: { daylight: 640, oil: 520, uv: 840 },
  sootDecaySec: 0.22,
});
