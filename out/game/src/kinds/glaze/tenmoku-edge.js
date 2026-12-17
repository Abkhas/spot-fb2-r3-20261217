// The dark tenmoku glaze thins at one edge: a pale margin appears.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const tenmokuEdge = defineKind(FAMILY.glaze, 'tenmoku-edge', 'Tenmoku edge', (ctx, rect, stream) => {
  const w = stream.range(2, 6);
  const top = stream.chance(0.5);
  const y = top ? rect.y + rect.h * 0.2 : rect.y + rect.h * 0.8;
  ctx.fillStyle = hsl(32, 0.5, 0.62, 0.6);
  ctx.fillRect(rect.x + rect.w * 0.15, y, rect.w * 0.7, w);
});
