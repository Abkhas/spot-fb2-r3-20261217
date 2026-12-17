// The overlays a hunt can end on: a plate cleared, or the hourglass run out.
// They summarise the run and offer the next plate, so a session never dead-ends.
// The frame is overlay-frame.js, the title overlay-title.js, the summary
// overlay-summary.js and the button overlay-button.js.
import { progress } from '../state/run.js';
import { drawOverlayFrame } from './overlay-frame.js';
import { drawOverlayTitle } from './overlay-title.js';
import { drawOverlaySummary } from './overlay-summary.js';
import { drawOverlayButton } from './overlay-button.js';

/** Draw the end overlay; returns the button rect for "next". */
export function drawOverlay(ctx, w, h, run, plateName) {
  const { by, bh } = drawOverlayFrame(ctx, w, h);
  const cleared = progress(run) >= 1;
  drawOverlayTitle(ctx, w, by, cleared, plateName);
  drawOverlaySummary(ctx, w, by, run);
  return drawOverlayButton(ctx, w, by, bh);
}
