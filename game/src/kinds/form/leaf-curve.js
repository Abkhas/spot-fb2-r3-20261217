// A painted leaf's curve is bent the other way.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const leafCurve = defineKind(FAMILY.form, 'leaf-curve', 'Leaf curve', (ctx, rect, stream) => {
  const bend = stream.range(-1, 1) * rect.h * 0.35;
  const x = rect.x + rect.w * 0.3;
  const y = rect.y + rect.h * 0.5;
  const length = rect.w * 0.4;
  ctx.fillStyle = hsl(100, 0.3, 0.42, 0.8);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + length / 2, y + bend, x + length, y);
  ctx.quadraticCurveTo(x + length / 2, y + bend * 0.2 + 4, x, y);
  ctx.fill();
});
