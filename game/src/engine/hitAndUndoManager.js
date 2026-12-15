// Hitbox collision testing, sparkle burst spawning, and forensic evidence Undo stack.

import { LEFT_PANEL, RIGHT_PANEL } from '../config.js';

export function mapStagePointToPlate(stageX, stageY) {
  if (
    stageX >= LEFT_PANEL.x &&
    stageX <= LEFT_PANEL.x + LEFT_PANEL.w &&
    stageY >= LEFT_PANEL.y &&
    stageY <= LEFT_PANEL.y + LEFT_PANEL.h
  ) {
    const px = stageX - LEFT_PANEL.x;
    const py = stageY - LEFT_PANEL.y;
    return { panel: 'left', x: px, y: py, plateX: px, plateY: py };
  }
  if (
    stageX >= RIGHT_PANEL.x &&
    stageX <= RIGHT_PANEL.x + RIGHT_PANEL.w &&
    stageY >= RIGHT_PANEL.y &&
    stageY <= RIGHT_PANEL.y + RIGHT_PANEL.h
  ) {
    const px = stageX - RIGHT_PANEL.x;
    const py = stageY - RIGHT_PANEL.y;
    return { panel: 'right', x: px, y: py, plateX: px, plateY: py };
  }
  return null;
}

export function findMatchingUnfoundSlip(chapter, foundIds, plateX, plateY, forgivenessPx = 6) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of chapter.diffs) {
    if (foundIds.has(diff.id)) continue;
    const dist = Math.hypot(plateX - diff.x, plateY - diff.y);
    if (dist <= diff.r + forgivenessPx && dist < bestDist) {
      bestDist = dist;
      best = diff;
    }
  }
  return best;
}

export function isInsideAlreadyFoundSlip(chapter, foundIds, plateX, plateY) {
  for (const diff of chapter.diffs) {
    if (!foundIds.has(diff.id)) continue;
    if (Math.hypot(plateX - diff.x, plateY - diff.y) <= diff.r + 4) return diff;
  }
  return null;
}

export function emitDiscoverySparkles(sparklesList, plateX, plateY, radius = 32, count = 18) {
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (i % 3) * 0.14;
    const startR = radius + 7 + (i % 3) * 1.5;
    const spd = 28 + (i % 4) * 16;
    sparklesList.push({
      x: plateX + Math.cos(ang) * startR,
      y: plateY + Math.sin(ang) * startR,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 8,
      size: 0.65 + (i % 3) * 0.32,
      color: i % 3 === 0 ? '#6ef2b8' : i % 2 === 0 ? '#ffe17a' : '#fff8df',
      age: 0,
      life: 0.78 + (i % 4) * 0.12,
    });
  }
}

export function createUndoEvidenceHistory() {
  const stack = [];
  return {
    clear() {
      stack.length = 0;
    },
    push(snapshot) {
      stack.push(snapshot);
      if (stack.length > 12) stack.shift();
    },
    pop() {
      return stack.pop() || null;
    },
    canUndo() {
      return stack.length > 0;
    },
  };
}
