// Salt-glaze pebbling: an orange-peel texture more or less.
import { defineKind, FAMILY } from '../define.js';
import { hsl } from '../../core/colour.js';

export function pebbleSkin(ctx, rect, stream, n) {
  ctx.fillStyle = hsl(35, 0.3, 0.6, 0.25);
  for (let i = 0; i < n; i += 1) {
    ctx.beginPath();
    ctx.arc(rect.x + stream.range(0, rect.w), rect.y + stream.range(0, rect.h), stream.range(0.5, 1.6), 0, Math.PI * 2);
    ctx.fill();
  }
}

export const saltPebble = defineKind(FAMILY.glaze, 'salt-pebble', 'Salt pebble', (ctx, rect, stream) => {
  pebbleSkin(ctx, rect, stream, stream.int(6, 14));
});
