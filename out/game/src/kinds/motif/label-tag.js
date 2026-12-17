// A paper label tied to a vessel's neck: present or gone.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const labelTag = defineKind(FAMILY.motif, 'label-tag', 'Label tag', (ctx, rect, stream) => {
  const x = rect.x + rect.w * 0.4;
  const y = rect.y + rect.h * 0.4;
  ctx.strokeStyle = hsl(35, 0.3, 0.5);
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 3, y + 4);
  ctx.stroke();
  ctx.fillStyle = hsl(40, 0.4, 0.82);
  ctx.fillRect(x + 2, y + 3, stream.range(8, 13), stream.range(6, 9));
  ctx.fillStyle = hsl(30, 0.3, 0.3, 0.6);
  for (let i = 0; i < 3; i += 1) ctx.fillRect(x + 4, y + 5 + i * 2, 6, 0.6);
});
