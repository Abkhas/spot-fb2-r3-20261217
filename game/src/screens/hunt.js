// The hunt screen: the whole 1024 by 640 frame. The ground, the header with THE
// FIRING CLOCK, the two panels with THE CRACK WARDEN's banner inside the altered
// one, and the footer band. Each part is its own file and the geometry is one
// table, so a change to the layout is a change to one place.
import { drawPlatePanels, drawPanelLabels } from '../ui/panels.js';
import { drawRivalPill } from '../ui/rival-pill.js';
import { FRAME } from './frame-geometry.js';
import { drawHuntGround } from './hunt-ground.js';
import { drawHuntHeader } from './hunt-header.js';
import { drawHuntFooter } from './hunt-footer.js';
import { RIVAL_PERIOD } from '../state/run.js';

export { FRAME, FOOT } from './frame-geometry.js';

/** Draw the hunt; returns the panel rect for hit-testing.
 *  options.title false leaves the header's left clear for the cover's title. */
export function drawHunt(ctx, run, plateName, plateIndex = 0, options = {}) {
  const { margin, header, panelW, gutter } = FRAME;
  drawHuntGround(ctx);
  drawHuntHeader(ctx, FRAME.w, margin, run, plateName, plateIndex, options.title !== false);
  // The panels at the brief's x=43 and x=523, full 457 high under the header.
  const panels = drawPlatePanels(ctx, run.plate, margin, header, run, 1, { elapsed: run.elapsed });
  drawPanelLabels(ctx, margin, header - 3, panelW, gutter);
  // THE CRACK WARDEN's banner: 400 by 60 inside the altered panel's top, over
  // wall the differences never use.
  drawRivalPill(ctx, panels.ax + panels.aw / 2 - 200, header + 4, 400, 60, run.rivalNextIn, RIVAL_PERIOD);
  drawHuntFooter(ctx, FRAME.w, run, plateIndex);
  return { panel: { x: panels.ax, y: panels.ay, w: panels.aw, h: panels.ah, scale: 1 } };
}
