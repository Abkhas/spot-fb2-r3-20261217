// A scrape where a shelf was dragged: a straight bright line with a shadow.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const scrapeLine = defineKind(FAMILY.mark, 'scrape-line', 'Scrape line', (ctx, rect, stream) => {
  const x = rect.x + rect.w * 0.15;
  const y = rect.y + rect.h * stream.range(0.3, 0.7);
  const length = rect.w * stream.range(0.3, 0.55);
  ctx.strokeStyle = hsl(38, 0.3, 0.85, 0.7);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + length, y + stream.range(-2, 2));
  ctx.stroke();
  ctx.strokeStyle = hsl(20, 0.3, 0.25, 0.5);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + 1.5);
  ctx.lineTo(x + length, y + 1.5);
  ctx.stroke();
});
