// A count mark: a check tick.

export function markTick(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x + r * 1.4, y - r);
  ctx.stroke();
}
