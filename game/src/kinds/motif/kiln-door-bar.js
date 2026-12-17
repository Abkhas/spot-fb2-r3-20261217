// A kiln door's cross bar: one bar more or fewer across the mouth.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnDoorBar = defineKind(FAMILY.motif, 'kiln-door-bar', 'Kiln door bar', (ctx, rect, stream) => {
  const bars = stream.int(1, 3);
  ctx.fillStyle = hsl(20, 0.3, 0.25);
  for (let i = 0; i < bars; i += 1) {
    ctx.fillRect(rect.x + 3, rect.y + 4 + i * 6, rect.w - 6, 2.2);
  }
});
