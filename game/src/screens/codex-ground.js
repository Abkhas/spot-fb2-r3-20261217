// The codex's ground: a paper page with faint ruled lines, like a keeper's
// ledger.
import { THEME } from '../ui/theme.js';

/** Fill the page with paper and faint rules. */
export function drawCodexGround(ctx, w, h) {
  ctx.fillStyle = THEME.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(138,95,29,0.08)';
  for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 1);
}
