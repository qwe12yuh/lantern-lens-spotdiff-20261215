// Guild Forger 01: The Brass Clocksmith (Aurelius Vane) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

import { engraving } from './portraitEngraving.js';

export const FORGER_BRASS_CLOCKSMITH = Object.freeze({
  id: 'clocksmith',
  epithet: 'The Brass Clocksmith',
  fullName: 'Aurelius Vane',
  guildSeal: '⚙',
  accent: '#f0b84f',
  bgTint: '#2e2012',
  tells: Object.freeze(['timepieceSlip', 'mechanicalReversal', 'countForgery']),
  modusOperandi: 'Never trusts a watchmaker’s balance; always reverses clockwork gears, alters dials, and miscounts counted rows.',
  verdictQuote: '“Caught by the escapement! Every wheel turned true — only my hands betrayed the hour.”',
  portraitSvg: engraving('clocksmith', '#dc8734', '#51251b', `
    <g fill="none" stroke="url(#@gold)" transform="translate(83 27)">
      <circle r="11" stroke-width="5" stroke-dasharray="4 3"/><circle r="8.7" stroke-width="3"/>
      <circle r="3"/><path d="M0-8V8M-8 0H8"/>
    </g>
    <path fill="url(#@cloth)" d="M-4 105Q0 78 32 74L60 66Q92 73 103 104Z"/>
    <path fill="url(#@silver)" d="M26 70L41 99 68 68 55 60Z"/>
    <path d="M37 79L44 78 49 84 43 91 45 102H36L40 90Z"/>
    <path fill="#613725" stroke="#f5b965" d="M12 80L26 69 39 104 17 91 22 85ZM66 65L80 78 67 81 72 87 46 102Z"/>
    <path fill="url(#@skin)" d="M23 30L24 50 20 56 26 57 30 70 46 76 63 65 71 50Q83 34 68 41L63 25Z"/>
    <path fill="#6c302a" stroke="none" d="M26 46L37 43 44 49 37 52 41 56 31 57 35 48Z"/>
    <path fill="#fff1be" d="M25 46Q31 42 37 47Q31 51 25 46Z"/>
    <path d="M31 45V48M25 41L36 43M36 48L31 55 38 56" fill="none"/>
    <path fill="url(#@silver)" d="M20 31Q12 46 23 50L25 36 60 34 62 51 68 41 75 37 70 24Z"/>
    <path fill="url(#@cloth)" d="M16 34Q10 16 39 10Q67-1 76 26L69 36Q40 29 16 34Z"/>
    <path fill="url(#@hatch)" d="M16 34Q10 16 39 10Q67-1 76 26L69 36Q40 29 16 34Z"/>
    <path d="M17 31Q27 14 48 9Q61 12 63 29Q46 24 17 31L7 39Q26 42 60 32" fill="#371e1e" fill-opacity=".36"/>
    <path d="M10 38Q31 28 63 30M17 25Q22 16 38 12" fill="none" stroke="#ffce7b"/>
    <path fill="url(#@silver)" d="M26 62Q29 74 39 70L49 62 62 49 60 67Q55 78 38 82L40 78Q25 76 26 62Z"/>
    <path fill="url(#@silver)" d="M36 57C24 55 24 68 16 61Q19 73 36 63Q53 73 58 58Q51 66 36 57Z"/>
    <path d="M26 62L34 59M41 60L48 63M41 73L47 70" stroke="#ffecc3" fill="none" stroke-width="1.3"/>
    <path stroke="#f4bc4e" stroke-width="5" d="M52 43L69 32"/>
    <circle cx="68" cy="33" r="4" fill="url(#@gold)"/>
    <circle cx="52" cy="46" r="13" fill="url(#@gold)"/>
    <circle cx="52" cy="46" r="9" fill="url(#@glass)"/>
    <path stroke="white" fill="none" d="M46 46Q46 41 52 40M56 51L57 50"/>
    <path d="M62 53Q84 81 64 99" stroke="#ffd570" stroke-dasharray="2 2" fill="none"/>
    <circle cx="64" cy="95" r="3" fill="url(#@gold)"/>
  `),
});
