// Guild Forger 02: The Indigo Alchemist (Seraphina Nyx) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_INDIGO_ALCHEMIST = Object.freeze({
  id: 'alchemist',
  epithet: 'The Indigo Alchemist',
  fullName: 'Seraphina Nyx',
  guildSeal: '◈',
  accent: '#9f7bff',
  bgTint: '#201633',
  tells: Object.freeze(['counterfeitHue', 'snuffedFlame', 'displacedShadow']),
  modusOperandi: 'Grinds midnight lapis and bismuth glazes by snuffed taper light, shifting pigments and studio shadows.',
  verdictQuote: '“You traced my lapis glaze through the dim wick — a sharp eye indeed for shadow and tint.”',
  portraitSvg: engraving('alchemist', '#9775ff', '#341b68', `
    <path fill="url(#@cloth)" d="M-4 102L5 79Q19 66 16 49Q15 12 51 4Q77 8 84 40L82 64 101 85V105Z"/>
    <path fill="#100e22" stroke="#daa85a" d="M13 83Q25 68 23 48Q24 27 52 13Q83 34 75 59L87 88 52 97Z"/>
    <path fill="url(#@skin)" d="M37 30L33 49 39 62 48 71 57 70 68 55 69 31Z"/>
    <path fill="#311939" opacity=".76" stroke="none" d="M31 51L31 33 49 19 70 32 69 54 54 45 49 51 39 47Z"/>
    <path fill="#faad7d" stroke="#793b4b" d="M53 46L49 55 54 56"/>
    <path d="M46 60L52 59 58 60 53 64Z" fill="#a12350" stroke-width="1"/>
    <path d="M54 46Q60 42 68 43Q63 51 55 47Z" fill="#e8ffed"/>
    <path d="M60 45V47M55 42Q62 37 66 40" fill="none"/>
    <path d="M27 49Q24 31 52 13Q77 29 73 47L54 30 49 35 50 30Z" fill="#201738"/>
    <path fill="none" stroke="#c5aaff" d="M10 77Q25 59 19 44Q19 18 48 8M27 38Q32 27 51 17M77 36L82 51"/>
    <path stroke="url(#@gold)" fill="none" d="M34 44L22 37M34 52Q29 74 43 83"/>
    <circle cx="41" cy="46" r="10" fill="#123847" stroke="url(#@gold)" stroke-width="3"/>
    <circle cx="41" cy="46" r="7" fill="#19e5c7" stroke="#76ffe9"/>
    <path fill="#fff" stroke="none" d="M41 33L43 44 55 46 43 48 41 57 39 48 23 46 39 44Z"/>
    <path fill="url(#@cloth)" d="M2 98L13 64 51 83 84 59 100 96 87 106H14Z"/>
    <path fill="none" stroke="url(#@gold)" d="M12 67Q36 75 51 87Q73 76 84 61M17 72L48 90 80 70"/>
    <path d="M51 76L61 86 51 97 41 86Z" fill="url(#@gold)"/>
    <path d="M51 81L55 86 51 92 47 86Z" fill="#27edc9"/>
    <g transform="translate(78 83) rotate(16)">
      <path d="M-4-13H4V-4L9 7Q8 12 0 12T-9 7L-4-4Z" fill="#164056" stroke="#aefff6"/>
      <path fill="#52ffe1" stroke="none" d="M-3 0H3L7 8Q0 12-7 8Z"/>
      <path stroke="#ffce73" stroke-width="5" d="M-4-13H4"/>
    </g>
  `),
});
