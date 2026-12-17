// A jar's lid is domed more or flatter: its curve rises higher.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const lidDome = defineKind(FAMILY.form, 'lid-dome', 'Lid dome', (ctx, rect, stream) => {
  const rise = rect.h * stream.range(0.3, 0.7);
  ctx.fillStyle = hsl(150, 0.3, 0.42);
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w * 0.15, rect.y + rect.h * 0.8);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, rect.y + rect.h * 0.8 - rise, rect.x + rect.w * 0.85, rect.y + rect.h * 0.8);
  ctx.closePath();
  ctx.fill();
});
