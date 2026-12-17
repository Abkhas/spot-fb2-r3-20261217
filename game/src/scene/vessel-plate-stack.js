// The plate stack silhouette: four shallow ellipses, each a plate, piled on the
// shelf's base line.

export function plateStack(ctx, left, top, w, h, baseY) {
  const cx = left + w / 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.ellipse(cx, baseY - 5 - i * 6, w / 2, 4, 0, 0, Math.PI);
  }
}
