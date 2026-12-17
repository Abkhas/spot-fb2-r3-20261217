// A plate is the same workshop seen twice: the identical base scene on both
// panels, then one slip painted opaque over the base in the altered panel only.
// That is the whole proof of a difference: where the panels differ, the slip
// covers the base exactly, so the two panels cannot match there.
import { composeScene } from './compose.js';
import { pickKinds, placeSpots } from './spots.js';
import { makeCanvas, hasCanvas } from '../core/shim.js';
import { PANEL } from './layout.js';
import { canvasToBitmap } from '../core/shim.js';

/** Build one plate; seen is the set of kind ids shown on earlier plates. */
export function buildPlate(seed, seen = new Set()) {
  const { ctx, things, stream } = composeScene(seed);
  const kinds = pickKinds(stream, 14, seen);
  const spots = placeSpots(stream, kinds, things);
  const { ctx: left } = makeCanvas(PANEL.w, PANEL.h);
  left.drawImage(ctx.canvas, 0, 0);
  const { ctx: right } = makeCanvas(PANEL.w, PANEL.h);
  right.drawImage(ctx.canvas, 0, 0);
  for (const spot of spots) {
    const inner = { x: spot.rect.x + 1, y: spot.rect.y + 1, w: spot.rect.w - 2, h: spot.rect.h - 2 };
    right.save();
    right.beginPath();
    right.rect(inner.x, inner.y, inner.w, inner.h);
    right.clip();
    spot.kind.paint(right, inner, stream);
    right.restore();
    // The slip's own glaze sheen, so the covered patch sits in the scene.
    const sheen = right.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h);
    sheen.addColorStop(0, 'rgba(255,245,220,0.10)');
    sheen.addColorStop(0.5, 'rgba(255,245,220,0)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.08)');
    right.save();
    right.beginPath();
    right.rect(inner.x, inner.y, inner.w, inner.h);
    right.clip();
    right.fillStyle = sheen;
    right.fillRect(inner.x, inner.y, inner.w, inner.h);
    right.restore();
  }
  // In the browser the panels stay live canvases so the screens can draw them;
  // under Node they become plain pixel records for the validator.
  return {
    seed,
    left: hasCanvas() ? left.canvas : canvasToBitmap(left.canvas),
    right: hasCanvas() ? right.canvas : canvasToBitmap(right.canvas),
    spots,
  };
}
