// Guild Forger 01: The Brass Clocksmith (Aurelius Vane) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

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
  portraitSvg: `<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><radialGradient id="fg1" cx="50%" cy="38%" r="65%"><stop offset="0%" stop-color="#5c3d1e"/><stop offset="100%" stop-color="#1d1209"/></radialGradient></defs>
    <rect width="72" height="72" rx="10" fill="url(#fg1)"/>
    <circle cx="57" cy="16" r="10" fill="none" stroke="#c9953c" stroke-width="2" stroke-dasharray="3 2" opacity="0.65"/>
    <path d="M14 68 C16 51, 56 51, 58 68 Z" fill="#4f331c" stroke="#1a1008" stroke-width="1.6"/>
    <path d="M29 53 L36 62 L43 53" fill="#e6be67" stroke="#1a1008" stroke-width="1.2"/>
    <ellipse cx="36" cy="34" rx="14" ry="16" fill="#efc69c" stroke="#24150c" stroke-width="1.6"/>
    <path d="M21 30 C21 15, 51 15, 51 30 C46 24, 26 24, 21 30 Z" fill="#3a2920" stroke="#1a1008" stroke-width="1.4"/>
    <rect x="20" y="21" width="32" height="5" rx="2" fill="#8f5d2b" stroke="#1a1008" stroke-width="1.2"/>
    <circle cx="30" cy="34" r="3" fill="#24150c"/>
    <circle cx="42" cy="34" r="5.5" fill="#78d4df" fill-opacity="0.45" stroke="#f2cc66" stroke-width="2"/>
    <circle cx="42" cy="34" r="2.2" fill="#1c2733"/>
    <path d="M28 43 Q36 47 44 43" fill="none" stroke="#5c3a22" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
});
