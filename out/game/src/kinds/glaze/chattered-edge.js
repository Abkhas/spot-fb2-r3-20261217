// The edge of a glaze break is chattered: ragged or smooth.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const chatteredEdge = defineKind(FAMILY.glaze, 'chattered-edge', 'Chattered edge', (ctx, rect, stream) => {
  const y = rect.y + rect.h * 0.55;
  ctx.fillStyle = hsl(34, 0.3, 0.78, 0.6);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.2, y);
  const rough = stream.chance(0.6);
  for (let i = 1; i <= 8; i += 1) {
    ctx.lineTo(rect.x + rect.w * (0.2 + i * 0.07), y + (rough ? stream.range(-2.5, 2.5) : 0));
  }
  ctx.lineTo(rect.x + rect.w * 0.76, y + 5);
  ctx.lineTo(rect.x + rect.w * 0.2, y + 5);
  ctx.closePath();
  ctx.fill();
});
