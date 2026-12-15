// Guild Forger 04: The Compass Scribe (Capt. Odette Maris) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_COMPASS_SCRIBE = Object.freeze({
  id: 'scribe',
  epithet: 'The Compass Scribe',
  fullName: 'Capt. Odette Maris',
  guildSeal: '⇄',
  accent: '#7db4ff',
  bgTint: '#14233b',
  tells: Object.freeze(['shiftedConstellation', 'alteredInscription', 'mirroredSilhouette']),
  modusOperandi: 'Copies maritime folios by tracing through vellum, shifting stars, rewriting signs, and mirroring silhouettes.',
  verdictQuote: '“Fair winds, archivist! One mirrored silhouette and a shifted star charted my hiding place.”',
  portraitSvg: engraving('scribe', '#669be0', '#102953', `
    <path fill="url(#@silver)" d="M27 29Q10 42 21 56Q12 74 28 74L66 82Q86 67 73 55Q85 37 70 27Z"/>
    <path fill="url(#@skin)" d="M30 31Q25 52 33 60L44 71 51 70 65 58 71 43 63 24Z"/>
    <path fill="#7f4146" stroke="none" d="M52 40L62 48 55 58 60 56 68 41 62 34Z"/>
    <path fill="#ffdeae" d="M30 47L40 48Q34 52 30 47ZM50 48Q56 45 63 46Q57 52 50 48Z"/>
    <path d="M35 47V49M55 47V49M30 42L39 44M50 44L60 41M44 49L41 55 46 56" fill="none"/>
    <path d="M40 61L46 59 53 60 46 63Z" fill="#8d243b" stroke-width="1"/>
    <g fill="#79d9fc" fill-opacity=".16" stroke="url(#@gold)" stroke-width="2.4">
      <circle cx="35" cy="49" r="8"/><circle cx="56" cy="49" r="9"/>
      <path d="M43 48Q45 46 47 48M65 47L71 43"/>
    </g>
    <path d="M26 40L7 15 34 21Q48-1 65 16L92 10 72 40Q53 30 26 40Z" fill="url(#@cloth)"/>
    <path fill="#121b34" stroke="url(#@gold)" stroke-width="2.6" d="M11 18Q38 28 50 13Q62 25 88 14L71 35Q45 28 27 37Z"/>
    <path fill="url(#@gold)" d="M51 17L58 25 51 31 44 25Z"/>
    <path fill="url(#@gold)" d="M66 28Q60 6 95 3L85 10 91 10 78 16 83 17 72 21Z"/>
    <path fill="none" stroke="#fff2bc" d="M67 30Q70 15 89 6M21 43Q16 54 26 59M73 45Q79 54 69 60"/>
    <path fill="#f9db9e" d="M34 65L61 65 53 98Z"/>
    <path fill="url(#@cloth)" d="M-5 106Q-2 81 26 76L16 59 34 64 50 93 63 64 86 55 76 74Q99 79 104 101Z"/>
    <path stroke="url(#@gold)" fill="none" stroke-width="3" d="M19 62L31 67 48 97 66 67 82 59M11 84L31 79M80 78L94 86"/>
    <path fill="url(#@gold)" d="M32 100L48 80 46 75 51 78 56 74 54 81 70 100 51 86Z"/>
    <circle cx="51" cy="81" r="5" fill="url(#@gold)"/>
  `),
});
