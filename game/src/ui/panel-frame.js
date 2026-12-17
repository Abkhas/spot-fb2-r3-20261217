// The frame around one panel: a double gold rule with corner ornaments, the
// same on the original and the altered side, so the two read as one pair.
import { THEME } from './theme.js';
import { doubleFrame, cornerOrnament } from './shapes.js';

/** Draw one panel's double frame and ornaments. */
export function drawPanelFrame(ctx, x, y, w, h) {
  doubleFrame(ctx, x, y, w, h, THEME.gold, THEME.goldDeep, 4);
  cornerOrnament(ctx, x, y, -1, -1, THEME.goldBright);
  cornerOrnament(ctx, x + w, y, 1, -1, THEME.goldBright);
  cornerOrnament(ctx, x, y + h, -1, 1, THEME.goldBright);
  cornerOrnament(ctx, x + w, y + h, 1, 1, THEME.goldBright);
}
