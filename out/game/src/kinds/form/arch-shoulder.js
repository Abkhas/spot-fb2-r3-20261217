// The shoulder arch of a jar is rounder or flatter.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const archShoulder = defineKind(FAMILY.form, 'arch-shoulder', 'Arch shoulder', (ctx, rect, stream) => {
  const flat = stream.range(0.15, 0.6);
  const x = rect.x + rect.w * 0.15;
  const w = rect.w * 0.7;
  const y = rect.y + rect.h * 0.6;
  ctx.fillStyle = hsl(30, 0.35, 0.4, 0.7);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w / 2, y - rect.h * flat, x + w, y);
  ctx.lineTo(x + w, y + 3);
  ctx.lineTo(x, y + 3);
  ctx.closePath();
  ctx.fill();
});
