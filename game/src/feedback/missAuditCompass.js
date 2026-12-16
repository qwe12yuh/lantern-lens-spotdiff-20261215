// Prescriptive Miss-Audit Feedback & Directional Warm Compass Pull toward nearest unfound anomaly.

import { getTellFamily } from '../deduction/forensicTells.js';

const compassPoints = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];

const computeCompassBearing = (fromX, fromY, toX, toY) => {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dist = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);
  const octant = ((Math.round((angle / (Math.PI * 2)) * 8) % 8) + 8) % 8;
  return {
    dx,
    dy,
    dist: Math.round(dist),
    angle,
    cardinal: compassPoints[octant],
  };
};

const describeQuadrant = (x, y, plateW = 600, plateH = 564) => {
  const vert = y < plateH * 0.36 ? 'upper' : y > plateH * 0.66 ? 'lower' : 'mid';
  const horiz = x < plateW * 0.34 ? 'left' : x > plateW * 0.66 ? 'right' : 'center';
  return `${vert}-${horiz}`;
};

/**
 * Generate a fair, helpful Prescriptive Miss-Audit when the player clicks a false spot:
 * explains WHY the spot matched across both plates + provides a subtle directional compass bearing
 * toward the nearest unfound slip without giving away the exact object!
 */
export function buildPrescriptiveMissAudit(
  clickX, clickY, panel, chapter, foundIds, penaltySec,
  plateW = 600, plateH = 564
) {
  const unfound = chapter.diffs.filter((d) => !foundIds.has(d.id));
  if (unfound.length === 0) return null;

  let nearest = unfound[0];
  let bestDist = Infinity;
  for (const d of unfound) {
    const dist = Math.hypot(d.x - clickX, d.y - clickY);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = d;
    }
  }

  const bearing = computeCompassBearing(clickX, clickY, nearest.x, nearest.y);
  const targetQuad = describeQuadrant(nearest.x, nearest.y, plateW, plateH);
  const clickQuad = describeQuadrant(clickX, clickY, plateW, plateH);
  const tell = getTellFamily(nearest.tell);

  const proximityNote =
    bestDist < 72
      ? `Very warm (${bearing.dist}px ${bearing.cardinal}) — look right beside that prop!`
      : bestDist < 145
      ? `Warm lead ${bearing.cardinal} toward the ${targetQuad} sector.`
      : `Identical brushwork at ${clickQuad} — sweep ${bearing.cardinal} toward ${targetQuad}.`;

  return {
    x: clickX,
    y: clickY,
    panel,
    penalty: penaltySec > 0 ? `-${penaltySec}s OIL` : 'SOOT MISS',
    headline: penaltySec > 0 ? `-${penaltySec}s Wick Soot · No Forgery Here` : 'Clean Ink Match · Keep Searching',
    advice: `${proximityNote} Watch for a ${tell.label}.`,
    bearingAngle: bearing.angle,
    bearingCardinal: bearing.cardinal,
    distancePx: bearing.dist,
    age: 0,
    life: 3.4,
  };
}
