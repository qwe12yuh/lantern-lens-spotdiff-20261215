// Chapter Loader: registers all 24 illustrated chapters (288 verified fair slips, 4 per Forger) at boot.

import { registerChapterModules } from '../atlas/chapterRegistry.js';
import { CH01_BOOKSHOP_ATELIER } from './ch01BookshopAtelier.js';
import { CH02_CANAL_PATISSERIE } from './ch02CanalPatisserie.js';
import { CH03_EMERALD_CONSERVATORY } from './ch03EmeraldConservatory.js';
import { CH04_STARLIGHT_OBSERVATORY } from './ch04StarlightObservatory.js';
import { CH05_LANTERN_NIGHT_MARKET } from './ch05LanternNightMarket.js';
import { CH06_DAWN_HARBOR_LIGHTHOUSE } from './ch06DawnHarborLighthouse.js';
import { CH07_ALCHEMIST_VAULT } from './ch07AlchemistVault.js';
import { CH08_ALPINE_CLOCKTOWER } from './ch08AlpineClocktower.js';
import { CH09_CLOCKWORK_GREENHOUSE } from './ch09ClockworkGreenhouse.js';
import { CH10_SUNKEN_CORAL_LIBRARY } from './ch10SunkenCoralLibrary.js';
import { CH11_AUTUMN_TEA_PAVILION } from './ch11AutumnTeaPavilion.js';
import { CH12_SKYSHIP_CARTOGRAPHY_DECK } from './ch12SkyshipCartographyDeck.js';
import { CH13_CLOCKWORK_LIGHTHOUSE_KEEP } from './ch13ClockworkLighthouseKeep.js';
import { CH14_VENETIAN_GLASSBLOWER_WHARF } from './ch14VenetianGlassblowerWharf.js';
import { CH15_SUNKEN_ASTROLABE_VAULT } from './ch15SunkenAstrolabeVault.js';
import { CH16_ALPINE_CABLE_CAR_FOUNDRY } from './ch16AlpineCableCarFoundry.js';
import { CH17_PORCELAIN_TEA_CLIPPER_CABIN } from './ch17PorcelainTeaClipperCabin.js';
import { CH18_AMBER_FOSSIL_CONSERVATORY } from './ch18AmberFossilConservatory.js';
import { CH19_COPPER_TELEGRAPH_POST } from './ch19CopperTelegraphPost.js';
import { CH20_GRAND_CARTOGRAPHER_DOME } from './ch20GrandCartographerDome.js';
import { CH21_GILDED_BELFRY } from './ch21GildedBelfry.js';
import { CH22_AMBERGRIS_CELLAR } from './ch22AmbergrisCellar.js';
import { CH23_ORIGAMI_BRIDGE } from './ch23OrigamiBridge.js';
import { CH24_ROYAL_MINT_PRESS } from './ch24RoyalMintPress.js';

export const ALL_CHAPTERS = [
  CH01_BOOKSHOP_ATELIER,
  CH02_CANAL_PATISSERIE,
  CH03_EMERALD_CONSERVATORY,
  CH04_STARLIGHT_OBSERVATORY,
  CH05_LANTERN_NIGHT_MARKET,
  CH06_DAWN_HARBOR_LIGHTHOUSE,
  CH07_ALCHEMIST_VAULT,
  CH08_ALPINE_CLOCKTOWER,
  CH09_CLOCKWORK_GREENHOUSE,
  CH10_SUNKEN_CORAL_LIBRARY,
  CH11_AUTUMN_TEA_PAVILION,
  CH12_SKYSHIP_CARTOGRAPHY_DECK,
  CH13_CLOCKWORK_LIGHTHOUSE_KEEP,
  CH14_VENETIAN_GLASSBLOWER_WHARF,
  CH15_SUNKEN_ASTROLABE_VAULT,
  CH16_ALPINE_CABLE_CAR_FOUNDRY,
  CH17_PORCELAIN_TEA_CLIPPER_CABIN,
  CH18_AMBER_FOSSIL_CONSERVATORY,
  CH19_COPPER_TELEGRAPH_POST,
  CH20_GRAND_CARTOGRAPHER_DOME,
  CH21_GILDED_BELFRY,
  CH22_AMBERGRIS_CELLAR,
  CH23_ORIGAMI_BRIDGE,
  CH24_ROYAL_MINT_PRESS,
];

export function initAllChapters() {
  return registerChapterModules(ALL_CHAPTERS);
}
