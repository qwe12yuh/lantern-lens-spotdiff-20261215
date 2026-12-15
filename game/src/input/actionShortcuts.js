// Keyboard Action Shortcuts: Space/Enter spot, L Loupe, V Spectral Lens, B Shutter-Blink, H Hint, Z Undo, P Pause.

export function createActionShortcuts(engine, audio) {
  function handleKeyDown(e) {
    const { state } = engine;
    if (e.code === 'Space' || e.code === 'Enter') {
      if (state.phase === 'playing' && !state.atlasOpen) {
        e.preventDefault();
        audio.unlock();
        const x = state.keyboardCursor.active ? state.keyboardCursor.x : state.pointer.plateX;
        const y = state.keyboardCursor.active ? state.keyboardCursor.y : state.pointer.plateY;
        engine.inspectPlatePoint(x, y, state.pointer.panel || 'left');
        return true;
      }
      return false;
    }

    if (e.code === 'KeyL') {
      e.preventDefault();
      audio.unlock();
      engine.toggleLoupe();
      return true;
    }
    if (e.code === 'KeyV') {
      e.preventDefault();
      audio.unlock();
      engine.cycleLensMode();
      return true;
    }
    if (e.code === 'KeyB') {
      e.preventDefault();
      audio.unlock();
      engine.triggerShutterBlink();
      return true;
    }
    if (e.code === 'KeyH') {
      e.preventDefault();
      audio.unlock();
      engine.triggerHint();
      return true;
    }
    if (e.code === 'KeyZ') {
      e.preventDefault();
      engine.undoLastFind();
      return true;
    }
    if (e.code === 'KeyP') {
      e.preventDefault();
      engine.togglePause();
      return true;
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      audio.toggleMute();
      return true;
    }
    if (e.code === 'KeyR') {
      e.preventDefault();
      engine.loadChapter(state.chapterIndex, { preserveScore: true });
      return true;
    }
    if (e.code === 'Tab' || e.code === 'Escape') {
      e.preventDefault();
      engine.toggleAtlas();
      return true;
    }
    return false;
  }

  return { handleKeyDown };
}
