// Shared painters for the shade kinds: a soft band across the rect, and a
// round patch, both with the blurred edge a shadow has.
import { hsl } from '../../core/colour.js';

/** A horizontal band from y to y + h inside rect, in the given tone. */
export function shadeBand(ctx, rect, y, h, hue, light, alphaValue) {
  const gradient = ctx.createLinearGradient(0, y, 0, y + h);
  gradient.addColorStop(0, hsl(hue, 0.25, light, 0));
  gradient.addColorStop(0.5, hsl(hue, 0.25, light, alphaValue));
  gradient.addColorStop(1, hsl(hue, 0.25, light, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(rect.x, y, rect.w, h);
}

/** A round patch centred at (x, y). */
export function shadePatch(ctx, x, y, r, hue, light, alphaValue) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, hsl(hue, 0.25, light, alphaValue));
  gradient.addColorStop(1, hsl(hue, 0.25, light, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
