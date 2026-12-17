// A firing cone leans further as it softens: its tip bends more.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const coneLean = defineKind(FAMILY.form, 'cone-lean', 'Cone lean', (ctx, rect, stream) => {
  const lean = stream.range(-0.5, 0.5);
  const x = rect.x + rect.w / 2;
  const base = rect.y + rect.h * 0.8;
  const h = rect.h * 0.4;
  ctx.fillStyle = hsl(42, 0.5, 0.72, 0.9);
  ctx.beginPath();
  ctx.moveTo(x - 4, base);
  ctx.quadraticCurveTo(x + lean * 8, base - h * 0.6, x + lean * 16, base - h);
  ctx.quadraticCurveTo(x + lean * 6, base - h * 0.5, x + 4, base);
  ctx.closePath();
  ctx.fill();
});
