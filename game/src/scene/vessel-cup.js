// The cup silhouette: a straight rim narrowing to a small foot.

export function cup(ctx, left, top, w, h) {
  const cx = left + w / 2;
  ctx.moveTo(left + w * 0.08, top + h * 0.15);
  ctx.lineTo(left + w * 0.92, top + h * 0.15);
  ctx.quadraticCurveTo(cx, top + h * 1.05, left + w * 0.3, top + h);
  ctx.lineTo(left + w * 0.7, top + h);
}
