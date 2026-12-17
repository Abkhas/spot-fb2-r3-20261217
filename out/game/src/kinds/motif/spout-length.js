// A teapot spout grows longer or shorter.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const spoutLength = defineKind(FAMILY.motif, 'spout-length', 'Spout length', (ctx, rect, stream) => {
  const length = stream.range(8, 22);
  const x = rect.x + rect.w * 0.3;
  const y = rect.y + rect.h * 0.4;
  ctx.strokeStyle = hsl(30, 0.35, 0.32, 0.9);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + length, y - length * 0.6);
  ctx.stroke();
});
