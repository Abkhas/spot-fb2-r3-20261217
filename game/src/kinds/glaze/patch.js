// Shared painters for the glaze kinds: a glaze patch with a wet highlight, and
// a crackle net of fine lines, both soft-edged like real glaze.
import { hsl } from '../../core/colour.js';

/** A patch of glaze in one hue inside rect, with a wet highlight. */
export function glazePatch(ctx, rect, stream, hue, light = 0.5, alphaValue = 0.5) {
  const x = rect.x + rect.w * stream.range(0.2, 0.8);
  const y = rect.y + rect.h * stream.range(0.2, 0.8);
  const r = Math.min(rect.w, rect.h) * stream.range(0.18, 0.34);
  const gradient = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
  gradient.addColorStop(0, hsl(hue, 0.4, light + 0.18, alphaValue));
  gradient.addColorStop(1, hsl(hue, 0.4, light, 0));
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A net of fine crackle lines over the rect. */
export function crackleNet(ctx, rect, stream, lines) {
  ctx.strokeStyle = hsl(25, 0.2, 0.2, 0.35);
  ctx.lineWidth = 0.5;
  for (let i = 0; i < lines; i += 1) {
    let x = rect.x + stream.range(0, rect.w);
    let y = rect.y + stream.range(0, rect.h);
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 3; s += 1) {
      x += stream.range(-8, 8);
      y += stream.range(-8, 8);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}
