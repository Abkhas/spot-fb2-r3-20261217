// The detail on a glazed vessel after its body: a soft highlight, a darker
// band at the belly, and a few firing crackles. Fixed per vessel, drawn from
// the same seeded stream as the body, so both panels match.
import { hsl } from '../core/colour.js';

/** Paint the highlight, band and crackles on a vessel. */
export function paintVesselDetail(ctx, stream, left, top, w, h, glaze) {
  ctx.fillStyle = hsl(glaze.h, glaze.s, glaze.l + 0.28, 0.35);
  ctx.beginPath();
  ctx.ellipse(left + w * 0.34, top + h * 0.45, w * 0.1, h * 0.22, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hsl(glaze.h, glaze.s, glaze.l - 0.2, 0.5);
  ctx.fillRect(left + w * 0.06, top + h * 0.68, w * 0.88, 2);
  ctx.strokeStyle = hsl(30, 0.4, 0.28, 0.5);
  ctx.lineWidth = 0.6;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(left + w * stream.range(0.2, 0.8), top + h * stream.range(0.3, 0.8), stream.range(1, 3), 0, Math.PI * 2);
    ctx.stroke();
  }
}
