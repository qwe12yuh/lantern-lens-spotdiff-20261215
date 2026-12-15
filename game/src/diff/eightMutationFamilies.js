// Taxonomy of 8 distinct art-integrated visual mutation families across all 120 differences.

export const MUTATION_FAMILIES = Object.freeze({
  vanished: { id: 'vanished', label: 'Vanished Prop', symbol: '◌', tint: '#f2a65a' },
  recolored: { id: 'recolored', label: 'Recolored Pigment', symbol: '◈', tint: '#7fd1f2' },
  shifted: { id: 'shifted', label: 'Shifted Position', symbol: '⇄', tint: '#b59ef5' },
  rotated: { id: 'rotated', label: 'Rotated Dial/Axis', symbol: '↻', tint: '#f5d26b' },
  flipped: { id: 'flipped', label: 'Flipped Silhouette', symbol: '⇋', tint: '#6be6a8' },
  swapped: { id: 'swapped', label: 'Swapped Motif', symbol: '✦', tint: '#f58ca3' },
  glowRemoved: { id: 'glowRemoved', label: 'Dimmed Glow', symbol: '☼', tint: '#ffd670' },
  hiddenDetail: { id: 'hiddenDetail', label: 'Hidden Detail', symbol: '✧', tint: '#8cf0d8' },
});

export const MUTATION_FAMILY_IDS = Object.freeze(Object.keys(MUTATION_FAMILIES));

export function getMutationMeta(familyId) {
  return MUTATION_FAMILIES[familyId] || MUTATION_FAMILIES.swapped;
}
