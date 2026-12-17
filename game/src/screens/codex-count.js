// The codex's giant count of named kinds at the header's right.
import { THEME, titleFont, numberFont } from '../ui/theme.js';
import { ALL_KINDS } from '../kinds/catalog.js';

/** Draw the giant kind count, right-aligned at x. */
export function drawCodexCount(ctx, x) {
  ctx.textAlign = 'right';
  ctx.font = numberFont(44);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fillText(String(ALL_KINDS.length), x, 44);
  ctx.font = titleFont(12);
  ctx.fillStyle = THEME.ink;
  ctx.fillText('NAMED KINDS', x, 60);
}
