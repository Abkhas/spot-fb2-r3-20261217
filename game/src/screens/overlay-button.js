// The end overlay's next-plate button and the reset line under it.
import { THEME, bodyFont } from '../ui/theme.js';
import { roundRect } from '../ui/shapes.js';

/** Draw the button; returns its rect. */
export function drawOverlayButton(ctx, w, by, bh) {
  const btn = { x: w / 2 - 90, y: by + 152, w: 180, h: 34 };
  roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 4);
  ctx.fillStyle = THEME.goldDeep;
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = bodyFont(11, 'bold');
  ctx.fillStyle = THEME.paper;
  ctx.fillText('[Enter] next plate', w / 2, btn.y + btn.h / 2);
  ctx.font = bodyFont(9);
  ctx.fillStyle = THEME.inkSoft;
  ctx.fillText('[R] forget the record and start again', w / 2, by + bh - 12);
  return btn;
}
