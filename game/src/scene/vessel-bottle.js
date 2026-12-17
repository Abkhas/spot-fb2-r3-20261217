// The bottle silhouette: a narrow neck flaring to a full belly.

export function bottle(ctx, left, top, w, h) {
  const cx = left + w / 2;
  ctx.moveTo(cx - w * 0.12, top);
  ctx.lineTo(cx - w * 0.1, top + h * 0.4);
  ctx.quadraticCurveTo(left, top + h * 0.55, left, top + h);
  ctx.lineTo(left + w, top + h);
  ctx.quadraticCurveTo(left + w, top + h * 0.55, cx + w * 0.1, top + h * 0.4);
  ctx.lineTo(cx + w * 0.12, top);
}
