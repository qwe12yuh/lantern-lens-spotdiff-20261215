// Guild Forger 04: The Compass Scribe (Capt. Odette Maris) — Profile, 3-Tell Signature & Illustrated Portrait SVG.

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
  portraitSvg: `<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><radialGradient id="fg4" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#224375"/><stop offset="100%" stop-color="#0d1a30"/></radialGradient></defs>
    <rect width="72" height="72" rx="10" fill="url(#fg4)"/>
    <path d="M12 68 C16 50, 56 50, 60 68 Z" fill="#1e3c69" stroke="#0d1626" stroke-width="1.6"/>
    <path d="M23 53 L36 60 L49 53" fill="none" stroke="#f0c869" stroke-width="2.4"/>
    <ellipse cx="36" cy="37" rx="13" ry="14.5" fill="#f0c9a5" stroke="#162133" stroke-width="1.5"/>
    <path d="M14 27 Q36 12 58 27 Q48 22 36 22 Q24 22 14 27 Z" fill="#182b4a" stroke="#f0c869" stroke-width="1.5"/>
    <polygon points="36,15 38,21 34,21" fill="#f5d273"/>
    <circle cx="31" cy="36" r="2.2" fill="#162133"/>
    <circle cx="41" cy="36" r="2.2" fill="#162133"/>
    <path d="M31 44 Q36 46 41 43" fill="none" stroke="#7d4332" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,
});
