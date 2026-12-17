// A salt fleck: a tiny bright dot where a salt crystal spat in the kiln.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const saltFleck = defineKind(FAMILY.mark, 'salt-fleck', 'Salt fleck', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  const r = stream.range(1, 2.6);
  ctx.fillStyle = hsl(45, 0.7, 0.92, 0.85);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hsl(35, 0.4, 0.7, 0.5);
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(x - r * 2, y);
  ctx.lineTo(x + r * 2, y);
  ctx.moveTo(x, y - r * 2);
  ctx.lineTo(x, y + r * 2);
  ctx.stroke();
});
