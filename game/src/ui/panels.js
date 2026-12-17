// The two framed panels of a plate: ORIGINAL on the left, ALTERED on the right,
// each in a double gold frame with corner ornaments, a gutter between them, the
// heat shimmer over the altered side, and the run's markers on top. The panels
// draw at any scale, so a screen can shrink the plate to make room for its HUD.
import { drawPanelFrame } from './panel-frame.js';
import { drawPanelLabels } from './panel-labels.js';
import { drawRunMarkers } from './panel-markers.js';
import { drawShimmer } from '../scene/shimmer.js';

export { drawPanelLabels, drawPanelFrame };

/**
 * Draw both panels of a plate, with its markers, at scale (1 = full size).
 * options.elapsed turns the heat shimmer on over the altered panel.
 * options.clipH shows a shorter frame than the plate's own height.
 * Returns where the altered panel sits, in screen units.
 */
export function drawPlatePanels(ctx, plate, x, y, run, scale = 1, options = {}) {
  const pw = (plate.left.width ?? 458) * scale;
  const ph = (options.clipH ?? plate.left.height ?? 457) * scale;
  const gutter = 22 * scale;
  // The original.
  drawPanelFrame(ctx, x, y, pw, ph);
  ctx.drawImage(bitmapCanvas(plate.left), x + 5, y + 5, pw - 10, ph - 10);
  // The altered.
  const ax = x + pw + gutter;
  drawPanelFrame(ctx, ax, y, pw, ph);
  ctx.drawImage(bitmapCanvas(plate.right), ax + 5, y + 5, pw - 10, ph - 10);
  if (options.elapsed !== undefined) {
    // The shimmer is the twist: it sweeps the altered shelf and hides the
    // slips under it. Drawn after the plate, before the markers.
    ctx.save();
    ctx.beginPath();
    ctx.rect(ax + 5, y + 5, pw - 10, ph - 10);
    ctx.clip();
    ctx.translate(ax + 5, y + 5);
    ctx.scale(scale, scale);
    drawShimmer(ctx, plate.left.width ?? 458, plate.left.height ?? 457, options.elapsed);
    ctx.restore();
  }
  if (run) drawRunMarkers(ctx, plate, run, ax, y, scale);
  return { ax, ay: y, aw: pw, ah: ph };
}

// Plate panels are plain pixel records under Node; in the browser they are
// canvases already, so this returns the bitmap unchanged when it can draw.
function bitmapCanvas(bitmap) {
  if (bitmap && typeof bitmap.getContext === 'function') return bitmap;
  return bitmap.canvas ?? bitmap;
}
