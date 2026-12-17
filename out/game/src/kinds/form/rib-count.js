// The ridges around a ribbed vessel: one ridge more or fewer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const ribCount = defineKind(FAMILY.form, 'rib-count', 'Rib count', (ctx, rect, stream) => {
  const ribs = stream.int(4, 8);
  ctx.strokeStyle = hsl(30, 0.3, 0.3, 0.6);
  ctx.lineWidth = 0.8;
  for (let i = 0; i < ribs; i += 1) {
    const x = rect.x + rect.w * (0.2 + (i / ribs) * 0.6);
    ctx.beginPath();
    ctx.moveTo(x, rect.y + rect.h * 0.25);
    ctx.quadraticCurveTo(x + 2, rect.y + rect.h * 0.5, x, rect.y + rect.h * 0.75);
    ctx.stroke();
  }
});
