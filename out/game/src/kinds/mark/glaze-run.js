// A glaze run down a vessel's side: one long thin drip.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const glazeRun = defineKind(FAMILY.mark, 'glaze-run', 'Glaze run', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * 0.2;
  const length = stream.range(rect.h * 0.2, rect.h * 0.5);
  ctx.strokeStyle = hsl(150, 0.3, 0.45, 0.6);
  ctx.lineWidth = stream.range(1, 2.4);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + stream.range(-3, 3), y + length / 2, x + stream.range(-2, 2), y + length);
  ctx.stroke();
  ctx.fillStyle = hsl(150, 0.3, 0.5, 0.7);
  ctx.beginPath();
  ctx.arc(x, y + length, 1.6, 0, Math.PI * 2);
  ctx.fill();
});
