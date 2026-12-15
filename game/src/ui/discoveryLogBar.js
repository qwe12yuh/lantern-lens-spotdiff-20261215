// Live Narrated Forensic Evidence Log rendered in the bottom museum dossier bar.

function escapeHtml(str) {
  return String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function createDiscoveryLogBar(engine) {
  const feedEl = document.getElementById('discovery-log-feed');
  let lastKey = '';

  function update() {
    if (!feedEl) return;
    const entries = engine.state.discoveryLog.recent(2);
    const key = `${engine.state.chapter.id}|${entries.map((e) => `${e.order}:${e.id}`).join(',')}`;
    if (key === lastKey) return;
    lastKey = key;

    if (entries.length === 0) {
      feedEl.innerHTML = `<span class="log-placeholder">Spot subtle craft slips across Plate A &amp; B to pin forensic Tells and unmask the Guild Forger.</span>`;
      return;
    }

    feedEl.innerHTML = entries
      .slice()
      .reverse()
      .map(
        (e) =>
          `<span class="log-chip" style="--tell-c:${e.color}">
            <span class="log-num">#${e.order}</span>
            <span class="log-sym">${escapeHtml(e.symbol)}</span>
            <span class="log-text">${escapeHtml(e.caption)}</span>
          </span>`
      )
      .join('');
  }

  return { update };
}
