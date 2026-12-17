// THE KEEPER'S CODEX OF FLAWS: every named difference kind as a card with its
// thumbnail, in one flowing grid, family by family, under a giant count of the
// whole codex. The count is the number the validator checks, read from the
// catalog itself, and the legend names the six families in their colours. The
// geometry is codex-geometry.js, the ground codex-ground.js, the header
// codex-header.js and the cards codex-grid.js.
import { THEME, bodyFont } from '../ui/theme.js';
import { drawCodexGround } from './codex-ground.js';
import { drawCodexHeader } from './codex-header.js';
import { drawCodexGrid } from './codex-grid.js';

export { CODEX } from './codex-geometry.js';

/** Draw the codex. */
export function drawCodex(ctx, w, h) {
  drawCodexGround(ctx, w, h);
  drawCodexHeader(ctx, w);
  drawCodexGrid(ctx);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.textAlign = 'right';
  ctx.fillText('[Esc] back to the hunt', w - 36, h - 16);
}
