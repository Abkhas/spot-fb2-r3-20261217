// The teapot silhouette: a squat round body between two curves.

export function teapot(ctx, left, top, w, h) {
  ctx.moveTo(left, top + h * 0.6);
  ctx.quadraticCurveTo(left + w * 0.5, top - h * 0.1, left + w, top + h * 0.6);
  ctx.quadraticCurveTo(left + w * 0.5, top + h * 1.2, left, top + h * 0.6);
}
