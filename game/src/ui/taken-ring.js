// A rival-taken slip's marker: a dashed ring with a cross, in the lost colour,
// so a stolen difference reads differently from a found one at a glance.

/** Draw a rival-taken marker: a crossed ring in the lost colour. */
export function drawTakenMarker(ctx, rect, colour, scale = 1) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) / 2 + 4 * scale;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.6, cy - r * 0.6);
  ctx.lineTo(cx + r * 0.6, cy + r * 0.6);
  ctx.moveTo(cx + r * 0.6, cy - r * 0.6);
  ctx.lineTo(cx - r * 0.6, cy + r * 0.6);
  ctx.stroke();
}
