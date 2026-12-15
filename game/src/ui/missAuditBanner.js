// Prescriptive Miss-Audit Toast Controller: displays WHY a click matched + directional warm compass bearing.

export function createMissAuditBanner(engine) {
  const banner = document.getElementById('miss-audit-banner');
  const titleEl = document.getElementById('miss-audit-title');
  const adviceEl = document.getElementById('miss-audit-advice');
  const rose = banner?.querySelector('.miss-audit-bearing svg');
  const bearingEl = document.getElementById('miss-audit-bearing');

  function update() {
    if (!banner) return;
    const audit = engine.state.activeMissAudit;
    const show = Boolean(audit && engine.state.phase === 'playing' && !engine.state.atlasOpen);
    banner.classList.toggle('hidden', !show);
    if (!show) return;

    titleEl.textContent = audit.headline;
    adviceEl.textContent = audit.advice;
    if (rose) rose.style.transform = `rotate(${audit.bearingAngle + Math.PI / 2}rad)`;
    bearingEl.textContent = audit.bearingCardinal;
  }

  return { update };
}
