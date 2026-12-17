// The crest of a painted wave is sharper or rounder.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const waveCrest = defineKind(FAMILY.form, 'wave-crest', 'Wave crest', (ctx, rect, stream) => {
  const sharp = stream.range(0.2, 0.9);
  const x = rect.x + rect.w * 0.2;
  const y = rect.y + rect.h * 0.6;
  const w = rect.w * 0.5;
  ctx.strokeStyle = hsl(205, 0.35, 0.38, 0.85);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w * 0.5, y - rect.h * sharp, x + w, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + 3);
  ctx.quadraticCurveTo(x + w * 0.5, y - rect.h * sharp * 0.6, x + w, y + 3);
  ctx.stroke();
});
