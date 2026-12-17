// The ORIGINAL and ALTERED labels above the panels, aligned to each panel's
// left and right edge.
import { THEME, titleFont } from './theme.js';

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
