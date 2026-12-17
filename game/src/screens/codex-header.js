// The codex's header: its title, the family legend in the families' colours,
// and the giant count of named kinds at the right. The title is codex-title.js,
// the legend codex-legend.js and the count codex-count.js.
import { drawCodexTitle } from './codex-title.js';
import { drawCodexLegend } from './codex-legend.js';
import { drawCodexCount } from './codex-count.js';

/** Draw the codex's header across w. */
export function drawCodexHeader(ctx, w) {
  drawCodexTitle(ctx);
  drawCodexLegend(ctx, 36, 62);
  drawCodexCount(ctx, w - 36);
}
