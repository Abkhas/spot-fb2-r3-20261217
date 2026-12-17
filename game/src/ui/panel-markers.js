// The markers drawn over the altered panel: the found rings in their numbered
// order, the Warden's taken rings, the hint ring and the miss x. One function,
// so every screen that shows a panel shows the same marks.
import { drawFoundMarker, drawTakenMarker, drawHintRing, drawMissMark } from './marker.js';
import { THEME } from './theme.js';

/** Offset a plate-space rect into screen space. */
export function offset(rect, dx, dy, scale) {
  return { x: rect.x * scale + dx, y: rect.y * scale + dy, w: rect.w * scale, h: rect.h * scale };
}

/** Draw every marker of the run over the altered panel at (ax, y). */
export function drawRunMarkers(ctx, plate, run, ax, y, scale) {
  let n = 0;
  const order = [...run.found].sort((a, b) => a - b);
  for (const index of order) {
    const spot = plate.spots[index];
    n += 1;
    drawFoundMarker(ctx, offset(spot.rect, ax + 5, y + 5, scale), n, THEME.found, scale);
  }
  for (const index of run.rivalRemoved) {
    const spot = plate.spots[index];
    if (spot) drawTakenMarker(ctx, offset(spot.rect, ax + 5, y + 5, scale), THEME.lost, scale);
  }
  if (run.hintAt >= 0 && !run.found.has(run.hintAt) && !run.rivalRemoved.has(run.hintAt)) {
    drawHintRing(ctx, offset(plate.spots[run.hintAt].rect, ax + 5, y + 5, scale), '#b9d6ff', scale);
  }
  if (run.missedAt) {
    drawMissMark(ctx, run.missedAt.x * scale + ax + 5, run.missedAt.y * scale + y + 5, THEME.lost, scale);
  }
}
