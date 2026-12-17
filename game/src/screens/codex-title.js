// The codex's title and its one-line promise.
import { THEME, titleFont, bodyFont } from '../ui/theme.js';
import { NAMES } from '../records/theme.js';

/** Draw the codex title and subtitle at the left margin. */
export function drawCodexTitle(ctx) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = titleFont(20);
  ctx.fillStyle = THEME.ink;
  ctx.fillText(NAMES.codex, 36, 30);
  ctx.font = bodyFont(10);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText('every named difference · the plates hold them all', 36, 47);
}
