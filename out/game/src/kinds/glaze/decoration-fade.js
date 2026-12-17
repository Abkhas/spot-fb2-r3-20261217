// An underglaze decoration fades: its painted line is paler.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const decorationFade = defineKind(FAMILY.glaze, 'decoration-fade', 'Decoration fade', (ctx, rect, stream) => {
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.strokeStyle = hsl(215, 0.4, stream.range(0.35, 0.6), stream.range(0.2, 0.5));
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, y);
  ctx.quadraticCurveTo(rect.x + rect.w * 0.5, y + stream.range(-6, 6), rect.x + rect.w * 0.85, y);
  ctx.stroke();
});
