// The glow in a kiln mouth: brighter or dimmer as the fire draws.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnMouthGlow = defineKind(FAMILY.shade, 'kiln-mouth-glow', 'Kiln mouth glow', (ctx, rect, stream) => {
  const x = rect.x + rect.w / 2;
  const y = rect.y + rect.h * 0.7;
  const r = Math.min(rect.w, rect.h) * stream.range(0.4, 0.7);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, hsl(25, 0.9, 0.6, stream.range(0.35, 0.65)));
  gradient.addColorStop(1, hsl(15, 0.9, 0.4, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
});
