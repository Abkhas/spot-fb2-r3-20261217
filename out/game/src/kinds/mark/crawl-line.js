// Glaze crawl: a line where the glaze pulled apart, showing bare clay beneath.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const crawlLine = defineKind(FAMILY.mark, 'crawl-line', 'Crawl line', (ctx, rect, stream) => {
  const x = rect.x + rect.w * 0.15;
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  ctx.fillStyle = hsl(34, 0.25, 0.8, 0.8);
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let i = 1; i <= 8; i += 1) ctx.lineTo(x + i * (rect.w * 0.08), y + stream.range(-1.5, 1.5));
  ctx.lineTo(x + rect.w * 0.68, y + 1.5);
  ctx.lineTo(x, y + 1.5);
  ctx.closePath();
  ctx.fill();
});
