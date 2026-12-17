// The two framed panels of a plate: ORIGINAL on the left, ALTERED on the right,
// each in a double gold frame with corner ornaments, a gutter between them, and
// the markers of found slips drawn over the altered panel. The panels draw at
// any scale, so a screen can shrink the plate to make room for its HUD.
import { THEME, titleFont } from './theme.js';
import { doubleFrame, cornerOrnament } from './shapes.js';
import { drawFoundMarker, drawTakenMarker, drawLampRing } from './marker.js';

/** Draw a plate's labels above the panels. */
export function drawPanelLabels(ctx, margin, y, panelW, gutter) {
  ctx.textBaseline = 'alphabetic';
  ctx.font = titleFont(11);
  ctx.textAlign = 'left';
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillText('ORIGINAL', margin, y);
  ctx.textAlign = 'right';
  ctx.fillText('ALTERED', margin + panelW * 2 + gutter, y);
}

/** Draw one panel's double frame and ornaments. */
export function drawPanelFrame(ctx, x, y, w, h) {
  doubleFrame(ctx, x, y, w, h, THEME.gold, THEME.goldDeep, 4);
  cornerOrnament(ctx, x, y, -1, -1, THEME.goldBright);
  cornerOrnament(ctx, x + w, y, 1, -1, THEME.goldBright);
  cornerOrnament(ctx, x, y + h, -1, 1, THEME.goldBright);
  cornerOrnament(ctx, x + w, y + h, 1, 1, THEME.goldBright);
}

/**
 * Draw both panels of a plate, with its markers, at scale (1 = full size).
 * Returns where the altered panel sits, in screen units.
 */
export function drawPlatePanels(ctx, plate, x, y, run, lampReveal = -1, scale = 1) {
  const pw = (plate.left.width ?? 458) * scale;
  const ph = (plate.left.height ?? 457) * scale;
  const gutter = 22 * scale;
  // The original.
  drawPanelFrame(ctx, x, y, pw, ph);
  ctx.drawImage(bitmapCanvas(plate.left), x + 5, y + 5, pw - 10, ph - 10);
  // The altered.
  const ax = x + pw + gutter;
  drawPanelFrame(ctx, ax, y, pw, ph);
  ctx.drawImage(bitmapCanvas(plate.right), ax + 5, y + 5, pw - 10, ph - 10);
  if (run) {
    let n = 0;
    const order = [...run.found].sort((a, b) => a - b);
    for (const index of order) {
      const spot = plate.spots[index];
      n += 1;
      drawFoundMarker(ctx, offset(spot.rect, ax + 5, y + 5, scale), n, THEME.found, scale);
    }
    for (const index of run.rivalRemoved) {
      drawTakenMarker(ctx, offset(plate.spots[index].rect, ax + 5, y + 5, scale), THEME.lost, scale);
    }
    if (lampReveal >= 0) {
      drawLampRing(ctx, offset(plate.spots[lampReveal].rect, ax + 5, y + 5, scale), '#b9d6ff', scale);
    }
  }
  return { ax, ay: y, aw: pw, ah: ph };
}

function offset(rect, dx, dy, scale) {
  return { x: rect.x * scale + dx, y: rect.y * scale + dy, w: rect.w * scale, h: rect.h * scale };
}

// Plate panels are plain pixel records under Node; in the browser they are
// canvases already, so this returns the bitmap unchanged when it can draw.
function bitmapCanvas(bitmap) {
  if (bitmap && typeof bitmap.getContext === 'function') return bitmap;
  return bitmap.canvas ?? bitmap;
}
