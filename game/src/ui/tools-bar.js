// The tool pills: the hint with its printed price, the lamp and the loupe with
// their charges and keys, and the blind tap's expected value as a number.
import { HINT_COST } from '../state/run.js';
import { toolPill } from './tool-pill.js';
import { drawBlindTap } from './blind-tap-line.js';

/** Draw the tools row at (x, y), w wide; ev is the blind tap's expected value. */
export function drawTools(ctx, x, y, w, hints, lampCharges, loupeOn, ev) {
  const h = 22;
  const pw = 104;
  toolPill(ctx, x, y, pw, h, 'G', 'Hint', `-${HINT_COST}s · ${hints}`, hints > 0);
  toolPill(ctx, x + pw + 6, y, pw, h, 'H', 'UV lamp', lampCharges > 0 ? `+10s · ${lampCharges}` : 'spent', lampCharges > 0);
  toolPill(ctx, x + (pw + 6) * 2, y, pw, h, 'Z', 'Loupe', loupeOn ? '2.2x on' : '2.2x', loupeOn);
  drawBlindTap(ctx, x + (pw + 6) * 3 + 4, y, ev);
}
