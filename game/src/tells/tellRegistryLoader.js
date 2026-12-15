// Registers all 12 Forensic Tell Families into the Tell Registry at boot.

import { registerTellFamilies } from '../systems/twelveForgeryTellFamilies.js';
import { TELL_INVERTED_EMBLEM } from './tell01InvertedEmblem.js';
import { TELL_COUNTERFEIT_HUE } from './tell02CounterfeitHue.js';
import { TELL_TIMEPIECE_SLIP } from './tell03TimepieceSlip.js';
import { TELL_MISSING_RELIC } from './tell04MissingRelic.js';
import { TELL_SNUFFED_FLAME } from './tell05SnuffedFlame.js';
import { TELL_MIRRORED_SILHOUETTE } from './tell06MirroredSilhouette.js';
import { TELL_COUNT_FORGERY } from './tell07CountForgery.js';
import { TELL_ALTERED_INSCRIPTION } from './tell08AlteredInscription.js';
import { TELL_SHIFTED_CONSTELLATION } from './tell09ShiftedConstellation.js';
import { TELL_DISPLACED_SHADOW } from './tell10DisplacedShadow.js';
import { TELL_SWAPPED_CREST } from './tell11SwappedCrest.js';
import { TELL_MECHANICAL_REVERSAL } from './tell12MechanicalReversal.js';

export const TWELVE_TELL_FAMILIES = Object.freeze([
  TELL_INVERTED_EMBLEM,
  TELL_COUNTERFEIT_HUE,
  TELL_TIMEPIECE_SLIP,
  TELL_MISSING_RELIC,
  TELL_SNUFFED_FLAME,
  TELL_MIRRORED_SILHOUETTE,
  TELL_COUNT_FORGERY,
  TELL_ALTERED_INSCRIPTION,
  TELL_SHIFTED_CONSTELLATION,
  TELL_DISPLACED_SHADOW,
  TELL_SWAPPED_CREST,
  TELL_MECHANICAL_REVERSAL,
]);

export function initTellFamilies() {
  return registerTellFamilies(TWELVE_TELL_FAMILIES);
}
