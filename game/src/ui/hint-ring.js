// The hint's dashed ring around a slip: the hint circle, about 150px across,
// in the cool blue the tools use, tagged HINT so it reads as the hint and not
// as a found ring.

/** Draw the hint's dashed ring around a spot. */
export function drawHintRing(ctx, rect, colour, scale = 1) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.max(75 * scale, Math.min(rect.w, rect.h) / 2 + 6 * scale);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  // A small tag on the ring's top so it reads as the hint, not a found ring.
  ctx.fillStyle = colour;
  ctx.font = `bold ${Math.round(9 * scale)}px Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HINT', cx, cy - r);
}
