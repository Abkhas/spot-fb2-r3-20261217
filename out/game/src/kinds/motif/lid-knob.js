// The knob on a jar's lid: its size and shape change.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';
import { INK } from '../../core/palette.js';

export const lidKnob = defineKind(FAMILY.motif, 'lid-knob', 'Lid knob', (ctx, rect, stream) => {
  const r = stream.range(3, 8);
  const x = rect.x + rect.w / 2;
  const y = rect.y + rect.h * 0.22;
  ctx.fillStyle = hsl(20, 0.4, 0.3);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (stream.chance(0.5)) ctx.arc(x, y, r, 0, Math.PI * 2);
  else ctx.ellipse(x, y, r * 1.4, r * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
});
