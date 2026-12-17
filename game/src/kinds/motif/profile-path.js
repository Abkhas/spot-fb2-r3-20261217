// A vessel profile as one closed path: neck at the top, shoulder, belly, foot.

export function profilePath(ctx, x, y, w, h, body) {
  const cx = x + w / 2;
  const neck = w * body.neck;
  const shoulderY = y + h * 0.28;
  const bellyY = y + h * 0.66;
  ctx.beginPath();
  ctx.moveTo(cx - neck / 2, y);
  ctx.quadraticCurveTo(cx - w * body.shoulder, shoulderY, cx - w * body.belly / 2, bellyY);
  ctx.quadraticCurveTo(cx - w * 0.4, y + h, cx, y + h);
  ctx.quadraticCurveTo(cx + w * 0.4, y + h, cx + w * body.belly / 2, bellyY);
  ctx.quadraticCurveTo(cx + w * body.shoulder, shoulderY, cx + neck / 2, y);
  ctx.closePath();
}
