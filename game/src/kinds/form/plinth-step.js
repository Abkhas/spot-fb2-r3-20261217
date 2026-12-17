// A display plinth has one step more or its step is wider.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const plinthStep = defineKind(FAMILY.form, 'plinth-step', 'Plinth step', (ctx, rect, stream) => {
  const steps = stream.int(1, 3);
  const w = rect.w * 0.7;
  const x = rect.x + rect.w * 0.15;
  const y = rect.y + rect.h * 0.7;
  ctx.fillStyle = hsl(28, 0.25, 0.35);
  for (let i = 0; i < steps; i += 1) ctx.fillRect(x + i * 4, y - i * 4, w - i * 8, 4);
});
