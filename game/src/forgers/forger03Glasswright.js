// Guild Forger 03: The Glasswright (Lorenzo Vetro) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_GLASSWRIGHT = Object.freeze({
  id: 'glasswright',
  epithet: 'The Glasswright',
  fullName: 'Lorenzo Vetro',
  guildSeal: '✦',
  accent: '#5ce0c8',
  bgTint: '#112a2e',
  tells: Object.freeze(['swappedCrest', 'invertedEmblem', 'snuffedFlame']),
  modusOperandi: 'Substitutes hand-blown medallions and crests from Murano furnaces, often quenching nearby flames.',
  verdictQuote: '“Bravo! Even fired in emerald glass, my swapped crest could not slip past your lens.”',
  portraitSvg: engraving('glasswright', '#30aaa8', '#0f3942', `
    <path fill="#ff8133" opacity=".84" stroke="none" d="M0 77V36L13 56 16 38 39 72 18 94Z"/>
    <path fill="url(#@cloth)" d="M-5 105Q-1 80 33 71L67 65Q91 74 106 100Z"/>
    <path fill="url(#@skin)" d="M32 27L72 33 70 52 74 57 68 59 64 72 50 76 38 69 32 56Q19 56 21 42L28 41Z"/>
    <path fill="#773436" stroke="none" d="M31 42L46 45 43 57 56 64 41 66 29 51Z"/>
    <path d="M30 45L26 44 28 50M55 45L61 54 55 55" fill="none" stroke="#592130"/>
    <path fill="#251621" d="M24 43Q15 35 22 25L65 18 75 31 72 41 60 33Q50 42 45 37Q51 35 51 30L33 36 34 51Z"/>
    <path fill="url(#@cloth)" d="M17 31Q8 21 26 14Q61-6 82 20Q88 26 72 32Q47 25 23 38Z"/>
    <path fill="#142331" d="M19 31Q40 18 75 26L73 33Q45 27 22 39Z"/>
    <path fill="none" stroke="#ffb34b" d="M22 30Q41 20 74 26M22 23L25 18 43 10M18 31Q11 21 28 14"/>
    <path d="M35 37L48 39M62 38L70 36" stroke-width="3"/>
    <path fill="#36202a" d="M34 52Q43 67 49 60Q55 56 59 59L66 58 66 68Q60 78 50 77L37 69Z"/>
    <path fill="#ffddb4" stroke="none" d="M48 63L63 62Q59 68 48 63Z"/>
    <path d="M43 68L45 71M48 70L50 73M55 71L55 73" stroke="#b45938" stroke-width="1"/>
    <path stroke="url(#@gold)" stroke-width="3" fill="none" d="M24 42L36 45M49 45Q55 41 62 45"/>
    <g fill="url(#@glass)" stroke="url(#@gold)" stroke-width="3">
      <rect x="30" y="39" width="22" height="15" rx="6"/>
      <rect x="59" y="39" width="15" height="14" rx="5"/>
    </g>
    <path d="M33 48L40 41M40 46L44 42M62 47L67 41" stroke="#daffff"/>
    <path fill="white" stroke="none" d="M72 32L73 40 81 41 73 42 72 50 71 42 64 41 71 40Z"/>
    <path fill="#a61e31" d="M31 61Q51 83 68 68L72 77 61 87 52 86 36 99 39 85 25 76Z"/>
    <path fill="#ff5935" stroke="none" d="M30 66L48 78 67 74 57 80 45 81 28 72ZM36 79L52 84 43 85Z"/>
    <path d="M-2 101Q7 79 24 76L34 88 33 100M21 41L25 54 34 58" stroke="#ffbf59" stroke-width="3" fill="none"/>
    <path d="M18 83L22 102M76 74L69 105" stroke="#45232a" stroke-width="9"/>
    <circle cx="73" cy="84" r="3" fill="url(#@gold)"/>
  `),
});
