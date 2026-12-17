// The jar silhouette: a small mouth swelling to a round body.

export function jar(ctx, left, top, w, h) {
  ctx.moveTo(left + w * 0.2, top);
  ctx.quadraticCurveTo(left - w * 0.05, top + h * 0.4, left + w * 0.1, top + h);
  ctx.lineTo(left + w * 0.9, top + h);
  ctx.quadraticCurveTo(left + w * 1.05, top + h * 0.4, left + w * 0.8, top);
  ctx.closePath();
}
