// A wavy rim has one wave more or fewer.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const rimWave = defineKind(FAMILY.form, 'rim-wave', 'Rim wave', (ctx, rect, stream) => {
  const waves = stream.int(3, 6);
  const y = rect.y + rect.h * 0.3;
  ctx.strokeStyle = hsl(195, 0.3, 0.35, 0.85);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= rect.w * 0.7; i += 2) {
    const x = rect.x + rect.w * 0.15 + i;
    const yy = y + Math.sin((i / (rect.w * 0.7)) * Math.PI * 2 * waves) * 2.2;
    if (i === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.stroke();
});
