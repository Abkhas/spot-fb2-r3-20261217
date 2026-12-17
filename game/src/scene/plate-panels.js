// A plate's two panels: the identical base scene copied twice, then one slip
// painted opaque over the base in the altered panel only. That is the whole
// proof of a difference: where the panels differ, the slip covers the base
// exactly, so the two panels cannot match there.
import { makeCanvas, hasCanvas, canvasToBitmap } from '../core/shim.js';
import { PANEL } from './layout.js';
import { paintSlip } from './slip-paint.js';

/** Copy the base scene into both panels and paint the slips on the right. */
export function paintPanels(base, spots, affixes, stream) {
  const { ctx: left } = makeCanvas(PANEL.w, PANEL.h);
  left.drawImage(base, 0, 0);
  const { ctx: right } = makeCanvas(PANEL.w, PANEL.h);
  right.drawImage(base, 0, 0);
  spots.forEach((spot, i) => {
    paintSlip(right, spot, i < affixes.length ? affixes[i] : null, stream);
  });
  // In the browser the panels stay live canvases so the screens can draw them;
  // under Node they become plain pixel records for the validator.
  return {
    left: hasCanvas() ? left.canvas : canvasToBitmap(left.canvas),
    right: hasCanvas() ? right.canvas : canvasToBitmap(right.canvas),
  };
}
