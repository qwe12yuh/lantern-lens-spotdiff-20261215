// The strip, verdict and six exhibition cards can share a document. Scope every paint server.
export function portraitAt(forger, mount) {
  return forger.portraitSvg.replaceAll('guild-', mount + '-guild-');
}

export function engraving(id, light, dark, drawing) {
  const pigments = {
    gold: ['#8e4920', '#fff4ad', '#d59332', '#fff1a0', '#a25b28'],
    skin: ['#fff0bb', '#ffc089', '#cf7755', '#884249', '#382335'],
    cloth: [light, dark, '#111121'],
    glass: ['#efffff', '#50e4db', '#11647a', '#11203c', '#efa540'],
    silver: ['#ffedc1', '#c6ada0', '#776474', '#312439'],
  };
  const gradients = Object.entries(pigments).map(([name, colors]) =>
    `<linearGradient id="@${name}" x2="95%" y2="35%">${colors.map((c,i) =>
      `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
  ).join('');
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>${gradients}
      <radialGradient id="@halo" cx=".35" cy=".42" r=".72">
        <stop stop-color="#ffdb86"/><stop offset=".42" stop-color="${light}"/>
        <stop offset=".76" stop-color="${dark}"/><stop offset="1" stop-color="#0b0915"/>
      </radialGradient>
      <pattern id="@hatch" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 4L4 0M0 0L4 4" stroke="#ffdfa1" stroke-width=".6" opacity=".42"/>
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#@halo)"/>
    <g fill="none" stroke="#ffe199" opacity=".6">
      <circle cx="50" cy="50" r="45" stroke-width=".7"/>
      <circle cx="50" cy="50" r="42" stroke-dasharray="1 5"/>
      <path d="M4 18V4H18M82 4H96V18M4 82V96H18M82 96H96V82"/>
    </g>
    <path fill="#ffeda4" d="M9 22l1 5 4 1-4 1-1 5-1-5-4-1 4-1ZM89 51l1 6 5 1-5 1-1 6-1-6-5-1 5-1Z"/>
    <g stroke="#1a1120" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9" fill="#1a1120">
      ${drawing}
    </g>
  </svg>`.replaceAll('@', 'guild-' + id + '-');
}
