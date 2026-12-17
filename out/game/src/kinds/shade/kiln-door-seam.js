// The light in a kiln door seam is brighter or dimmer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const kilnDoorSeam = defineKind(FAMILY.shade, 'kiln-door-seam', 'Door seam', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.strokeStyle = hsl(28, 0.7, stream.range(0.45, 0.7), 0.8);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.1, y);
  ctx.lineTo(rect.x + rect.w * 0.9, y + stream.range(-2, 2));
  ctx.stroke();
});
