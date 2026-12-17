// A finger smear in fresh glaze: a soft, faint streak.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const fingerSmear = defineKind(FAMILY.mark, 'finger-smear', 'Finger smear', (ctx, rect, stream) => {
  const x = rect.x + rect.w * stream.range(0.2, 0.5);
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const length = stream.range(10, 22);
  const angle = stream.range(-0.5, 0.5);
  ctx.strokeStyle = hsl(40, 0.2, 0.75, 0.4);
  ctx.lineWidth = stream.range(3, 6);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + length / 2, y + Math.sin(angle) * 6, x + length, y + Math.sin(angle) * 10);
  ctx.stroke();
});
