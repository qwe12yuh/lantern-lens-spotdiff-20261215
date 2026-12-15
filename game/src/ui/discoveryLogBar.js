// Live Narrated Discovery Log & 12-Chapter quick-switcher ribbon beneath the twin plates.

export function createDiscoveryLogBar(engine, audio, onSelectChapter) {
  const atlasProgEl = document.getElementById('hud-atlas-progress');
  const logStripEl = document.getElementById('hud-log-strip');
  const tabsEl = document.getElementById('chapter-tabs');

  let lastLogSig = '';

  function buildTabs() {
    tabsEl.innerHTML = '';
    engine.chapters.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-tab';
      btn.dataset.idx = String(idx);
      btn.textContent = ch.roman;
      btn.title = `${ch.roman}. ${ch.title} (${ch.diffs.length} diffs · ${ch.paletteName})`;
      btn.addEventListener('click', () => {
        audio.unlock();
        onSelectChapter(idx);
      });
      tabsEl.appendChild(btn);
    });
  }

  function sync() {
    const { state } = engine;
    atlasProgEl.textContent = `ATLAS: ${engine.getAtlasFoundCount()} / ${engine.totalAtlasDiffs} WONDERS`;

    const recent = state.discoveryLog.recent(3);
    const sig = recent.map((e) => `${e.order}:${e.id}`).join('|') + `@${state.chapter.id}`;
    if (sig !== lastLogSig) {
      lastLogSig = sig;
      logStripEl.innerHTML = '';
      if (recent.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'log-placeholder';
        empty.textContent = `Narrated Discovery Log — study both plates to uncover 10 hidden variations in ${state.chapter.title}.`;
        logStripEl.appendChild(empty);
      } else {
        for (const item of recent) {
          const chip = document.createElement('span');
          chip.className = 'log-chip';
          chip.innerHTML = `<b class="log-num">#${item.order}</b> <span class="log-cap">“${item.caption}”</span>`;
          logStripEl.appendChild(chip);
        }
      }
    }

    for (const tab of tabsEl.children) {
      const idx = Number(tab.dataset.idx);
      const ch = engine.chapters[idx];
      tab.classList.toggle('current', idx === state.chapterIndex);
      tab.classList.toggle('cleared', state.clearedChapters.has(ch.id));
    }
  }

  buildTabs();
  sync();
  return { sync };
}
