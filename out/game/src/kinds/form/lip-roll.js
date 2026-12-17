// The rolled lip of a bowl curls in or out.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const lipRoll = defineKind(FAMILY.form, 'lip-roll', 'Lip roll', (ctx, rect, stream) => {
  const out = stream.range(-3, 3);
  const y = rect.y + rect.h * 0.3;
  ctx.strokeStyle = hsl(35, 0.35, 0.35, 0.9);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, y);
  ctx.quadraticCurveTo(rect.x + rect.w * 0.5, y - 5 + out, rect.x + rect.w * 0.85, y);
  ctx.stroke();
});
