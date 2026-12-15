// Offline localStorage persistence for Atlas progress, unmasked Forgers, and daily seed preference.

const STORAGE_KEY = 'lantern_lens_v3_atlas_save';

export function loadArchivistSave() {
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function persistArchivistSave(state) {
  try {
    const payload = {
      cleared: [...state.clearedChapters],
      unmasked: [...state.dossier.unmaskedChapters],
      stars: Object.fromEntries(state.chapterStars.entries()),
      bestScore: state.score,
      dailySeed: state.dailySeed,
    };
    window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore restricted/private storage errors silently.
  }
}
