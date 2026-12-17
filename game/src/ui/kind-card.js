// One difference kind as a codex card: its thumbnail, its number and its name,
// cut to fit. The same card is used by the codex grid and any other screen
// that lists kinds.
import { bodyFont, THEME } from './theme.js';
import { roundRect } from './shapes.js';
import { drawThumb } from './kind-thumb.js';

/** Draw a kind's card at (x, y), w by h, number n. */
export function drawKindCard(ctx, x, y, w, h, kind, n) {
  roundRect(ctx, x, y, w, h, 3);
  ctx.fillStyle = 'rgba(242,228,200,0.75)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(138,95,29,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  const s = h - 8;
  drawThumb(ctx, x + 4, y + 4, s, kind);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(8, 'bold');
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText(String(n), x + s + 8, y + h / 2);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.ink;
  const tx = x + s + 8 + 13;
  const maxW = x + w - 4 - tx;
  let cut = kind.label;
  while (cut.length > 1 && ctx.measureText(cut).width > maxW) cut = cut.slice(0, -1);
  ctx.fillText(cut === kind.label ? kind.label : `${cut}…`, tx, y + h / 2);
}
