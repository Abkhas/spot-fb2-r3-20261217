// A kind's thumbnail glyph: the shape that tells its family apart at a glance.

export function thumbGlyph(ctx, cx, cy, s, kind) {
  ctx.beginPath();
  if (kind.family === 'count') {
    for (let i = 0; i < 3; i += 1) ctx.arc(cx - 4 + i * 4, cy, 1.3, 0, Math.PI * 2);
  } else if (kind.family === 'shade') {
    ctx.arc(cx, cy, s * 0.28, 0, Math.PI * 2);
  } else if (kind.family === 'glaze') {
    ctx.arc(cx, cy + 1, s * 0.28, Math.PI, Math.PI * 2);
    ctx.closePath();
  } else if (kind.family === 'form') {
    ctx.moveTo(cx, cy - s * 0.3);
    ctx.lineTo(cx + s * 0.28, cy + s * 0.26);
    ctx.lineTo(cx - s * 0.28, cy + s * 0.26);
    ctx.closePath();
  } else if (kind.family === 'mark') {
    ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
  } else {
    ctx.rect(cx - s * 0.26, cy - s * 0.18, s * 0.52, s * 0.36);
  }
  ctx.fill();
}
