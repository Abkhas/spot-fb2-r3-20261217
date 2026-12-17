// A painted blossom's petal count changes: five petals become six.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const blossomPetals = defineKind(FAMILY.motif, 'blossom-petals', 'Blossom petals', (ctx, rect, stream) => {
  const petals = stream.pick([4, 5, 6, 7]);
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) * 0.28;
  ctx.fillStyle = hsl(340, 0.4, 0.7, 0.9);
  for (let i = 0; i < petals; i += 1) {
    const a = (i / petals) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, r * 0.6, r * 0.34, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = hsl(45, 0.7, 0.6);
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
});
