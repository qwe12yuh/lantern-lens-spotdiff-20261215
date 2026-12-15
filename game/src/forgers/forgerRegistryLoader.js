// Registers all 6 Original Guild Forgers & illustrated SVG portraits into the Deduction Dossier.

import { registerGuildForgers } from '../systems/sixForgersDeductionDossier.js';
import { FORGER_BRASS_CLOCKSMITH } from './forger01BrassClocksmith.js';
import { FORGER_INDIGO_ALCHEMIST } from './forger02IndigoAlchemist.js';
import { FORGER_GLASSWRIGHT } from './forger03Glasswright.js';
import { FORGER_COMPASS_SCRIBE } from './forger04CompassScribe.js';
import { FORGER_VELVET_SMUGGLER } from './forger05VelvetSmuggler.js';
import { FORGER_MOTH_ARCHIVIST } from './forger06MothArchivist.js';

export const SIX_GUILD_FORGERS = Object.freeze([
  FORGER_BRASS_CLOCKSMITH,
  FORGER_INDIGO_ALCHEMIST,
  FORGER_GLASSWRIGHT,
  FORGER_COMPASS_SCRIBE,
  FORGER_VELVET_SMUGGLER,
  FORGER_MOTH_ARCHIVIST,
]);

export function initGuildForgers() {
  return registerGuildForgers(SIX_GUILD_FORGERS);
}
