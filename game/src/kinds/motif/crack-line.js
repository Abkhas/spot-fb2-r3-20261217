// A crack in a vessel's glaze: its direction or length changes.
import { defineKind, FAMILY } from '../define.js';
import { INK } from '../../core/palette.js';

export const crackLine = defineKind(FAMILY.motif, 'crack-line', 'Crack line', (ctx, rect, stream) => {
  const x = rect.x + rect.w * 0.2;
  const y = rect.y + rect.h * 0.2;
  const length = stream.range(rect.h * 0.3, rect.h * 0.7);
  const dir = stream.chance(0.5) ? 1 : -1;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y);
  let cx = x;
  let cy = y;
  while (cy < y + length) {
    cx += stream.range(-4, 4);
    cy += stream.range(4, 9);
    ctx.lineTo(cx, cy);
  }
  ctx.stroke();
  void dir;
});
