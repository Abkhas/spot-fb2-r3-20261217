// The bridge of a teapot handle: its span is wider or narrower.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export const handleBridge = defineKind(FAMILY.motif, 'handle-bridge', 'Handle bridge', (ctx, rect, stream) => {
  const span = rect.w * stream.range(0.4, 0.8);
  ctx.strokeStyle = hsl(25, 0.35, 0.3);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rect.x + rect.w / 2 - span / 2, rect.y + rect.h * 0.6);
  ctx.quadraticCurveTo(rect.x + rect.w / 2, rect.y + rect.h * 0.15, rect.x + rect.w / 2 + span / 2, rect.y + rect.h * 0.6);
  ctx.stroke();
});
