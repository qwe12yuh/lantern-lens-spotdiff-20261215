// Guild Forger 06: The Moth Archivist (Beatrice Lume) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_MOTH_ARCHIVIST = Object.freeze({
  id: 'archivist',
  epithet: 'The Moth Archivist',
  fullName: 'Beatrice Lume',
  guildSeal: '❖',
  accent: '#7ee8a8',
  bgTint: '#142b1f',
  tells: Object.freeze(['alteredInscription', 'invertedEmblem', 'missingRelic']),
  modusOperandi: 'Slips botanical luna moths into herbarium plates, inverts guild emblems, and quietly lifts rare curios.',
  verdictQuote: '“Ah, you spotted my gilded luna moth! No plate stays hidden beneath a curator’s lantern.”',
  portraitSvg: engraving('archivist', '#56c186', '#123930', `
    <path fill="url(#@cloth)" d="M-6 105Q0 78 31 71L61 63Q98 74 105 104Z"/>
    <path fill="url(#@silver)" d="M46 28C41 6 58 1 70 7Q88 12 78 32L67 39Z"/>
    <path d="M54 22Q57 7 73 12M65 24Q75 9 78 21" fill="none" stroke="#473443"/>
    <path d="M54 22L79 27M69 25L86 14" stroke="#ffdc76" stroke-width="3"/>
    <circle cx="86" cy="14" r="4" fill="url(#@gold)"/>
    <path fill="url(#@skin)" d="M26 33Q20 49 28 58L39 72 54 68 61 57Q75 57 72 42L60 25Z"/>
    <path fill="url(#@silver)" d="M23 46C10 12 47 10 60 20Q83 26 68 50L65 42 60 48Q58 37 46 29Q29 45 26 37Z"/>
    <path d="M22 35Q21 19 45 17M27 34L43 23M51 24Q60 28 63 37M62 24Q73 30 69 39" fill="none" stroke="#fff1c6"/>
    <path d="M26 43L34 42M45 42Q51 38 57 41" fill="none" stroke="#482138" stroke-width="2.6"/>
    <path fill="#fff5df" d="M25 46L35 47Q30 51 25 46ZM44 47L57 44Q53 51 44 47Z"/>
    <path d="M30 46L31 48M49 46V48M40 47L36 55 41 56" fill="none"/>
    <path d="M35 60L41 59 50 58Q43 67 35 60Z" fill="#992440" stroke-width="1"/>
    <g stroke="url(#@gold)" fill="#6cbfc0" fill-opacity=".22" stroke-width="2.5">
      <ellipse cx="30" cy="51" rx="8" ry="6"/><ellipse cx="51" cy="50" rx="10" ry="7"/>
      <path d="M38 50Q39 47 41 50M61 49Q71 53 64 71" fill="none"/>
    </g>
    <path d="M24 52L28 48M45 52L50 47" stroke="#fff3b3"/>
    <path fill="url(#@cloth)" d="M7 100L23 63 45 77 69 55 91 100Z"/>
    <path fill="none" stroke="url(#@gold)" d="M16 73Q45 95 75 62M14 77Q46 102 78 66"/>
    <path fill="url(#@gold)" d="M48 81Q38 69 25 73L31 84 40 86Q33 90 36 99L48 89 61 99Q64 90 56 86L65 83 71 72Q58 70 48 81Z"/>
    <path stroke="#682c1a" fill="none" d="M43 73L48 82 53 73M48 82V91"/>
    <circle cx="36" cy="79" r="2.6" fill="#116258"/><circle cx="60" cy="79" r="2.6" fill="#116258"/>
    <path d="M65 65L66 73 74 74 66 75 65 82 64 75 56 74 64 73Z" fill="white" stroke="none"/>
  `),
});
