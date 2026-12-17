// A count mark: a wide dash.

export function markDash(ctx, x, y, r) {
  ctx.fillRect(x - r * 1.6, y - r * 0.5, r * 3.2, r);
}
