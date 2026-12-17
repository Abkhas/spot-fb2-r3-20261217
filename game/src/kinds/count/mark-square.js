// A count mark: a solid square.

export function markSquare(ctx, x, y, r) {
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
