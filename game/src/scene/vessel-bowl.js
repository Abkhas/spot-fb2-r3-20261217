// The bowl silhouette: a wide open curve with a thick lip.

export function bowl(ctx, left, top, w, h) {
  const cx = left + w / 2;
  ctx.moveTo(left, top + h * 0.35);
  ctx.quadraticCurveTo(cx, top + h * 1.15, left + w, top + h * 0.35);
  ctx.lineTo(left + w * 0.86, top + h * 0.2);
  ctx.lineTo(left + w * 0.14, top + h * 0.2);
}
