// A count mark: a slanted petal.

export function markPetal(ctx, x, y, r) {
  ctx.beginPath();
  ctx.ellipse(x, y, r * 1.2, r * 0.6, 0.5, 0, Math.PI * 2);
  ctx.fill();
}
