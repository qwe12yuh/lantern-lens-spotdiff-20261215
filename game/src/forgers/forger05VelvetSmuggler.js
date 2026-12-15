// Guild Forger 05: The Velvet Smuggler (Julian Sable) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_VELVET_SMUGGLER = Object.freeze({
  id: 'smuggler',
  epithet: 'The Velvet Smuggler',
  fullName: 'Julian Sable',
  guildSeal: '◌',
  accent: '#f26d6d',
  bgTint: '#331419',
  tells: Object.freeze(['missingRelic', 'mirroredSilhouette', 'countForgery']),
  modusOperandi: 'Pockets small keys, pets, and market wares in crimson velvet sleeves, leaving mirrored decoys and short counts.',
  verdictQuote: '“Empty pockets? Almost — you caught the missing relic before I cleared the harbor!”',
  portraitSvg: engraving('smuggler', '#de4256', '#470d29', `
    <path fill="url(#@cloth)" d="M-5 106L24 77 5 39 46 59 94 34 78 78 107 95V105Z"/>
    <path d="M10 46L43 62 76 50 87 43 66 82 39 88Z"/>
    <path fill="url(#@skin)" d="M25 33L30 50 37 65 53 76 63 72 70 56 69 29 47 20Z"/>
    <path d="M23 46Q13 40 19 28L12 28Q21 14 36 15L29 8Q49 5 61 14L72 10 70 16Q85 24 69 38L63 28Q55 38 42 35L50 28Q40 34 29 33L30 50Z"/>
    <path d="M20 36Q20 21 42 20L37 15Q55 14 58 20M56 23Q62 28 47 34" stroke="#aa4850" fill="none"/>
    <path fill="#831436" d="M22 33Q36 34 54 41Q64 34 76 32L70 52 59 51 54 56 48 51Q27 57 22 33Z"/>
    <path d="M26 37L53 43 71 36 68 47 54 50 33 50Z" fill="#310f28"/>
    <path d="M33 41Q39 40 49 46Q40 50 33 41ZM58 45L68 40Q67 48 58 45Z" fill="#fffabb" stroke-width=".7"/>
    <path d="M42 43L41 46M63 42V45M54 50L58 56 54 57" fill="none"/>
    <path d="M42 62Q50 65 64 58Q57 69 45 64" fill="#fff2ca" stroke-width="1.5"/>
    <path d="M35 58L51 71 59 69 56 75 50 75 36 66Z" fill="#351629"/>
    <path fill="url(#@cloth)" d="M1 102L10 58 44 83 87 57 106 95 97 104Z"/>
    <path d="M4 42L26 78 46 90 88 61M68 34L74 32 71 45M18 24Q33 12 48 18" fill="none" stroke="#ff9b66"/>
    <path fill="#352134" d="M27 104L28 82 46 68Q53 65 56 69L43 78 56 75Q62 76 58 81L48 87 50 91 37 104Z"/>
    <path d="M30 82L48 68M43 78L33 87M52 85L42 92" stroke="#b76464" fill="none"/>
    <path d="M32 85L43 95" stroke="#ffc149" stroke-width="6"/>
    <circle cx="38" cy="88" r="8" fill="url(#@gold)"/>
    <path d="M38 83L43 88 38 93 33 88Z" fill="#ae0b31"/>
    <path d="M43 76L44 82 50 83 44 84 43 90 42 84 36 83 42 82Z" fill="white" stroke="none"/>
  `),
});
