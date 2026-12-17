// A found slip's marker: a gold ring with a numbered badge, drawn on the panel
// over the spot. The ring's diameter stays in the 44-52 range the brief asks,
// and the badge number is the order it was found in.

/** The ring diameter for a spot, from its rect size. */
export function ringDiameter(rect) {
  return Math.round(Math.max(44, Math.min(52, Math.min(rect.w, rect.h) + 14)));
}

/** Draw a found marker at the centre of rect, with badge number. */
export function drawFoundMarker(ctx, rect, number, colour, scale = 1) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const d = ringDiameter(rect) * scale;
  const r = d / 2;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,200,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
  ctx.stroke();
  // The numbered badge.
  const bx = cx + r * 0.72;
  const by = cy - r * 0.72;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(bx, by, 9 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1c12';
  ctx.font = `bold ${Math.round(11 * scale)}px Consolas, monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), bx, by + 0.5);
}

/** Draw a rival-taken marker: a crossed ring in the lost colour. */
export function drawTakenMarker(ctx, rect, colour, scale = 1) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) / 2 + 4 * scale;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.6, cy - r * 0.6);
  ctx.lineTo(cx + r * 0.6, cy + r * 0.6);
  ctx.moveTo(cx + r * 0.6, cy - r * 0.6);
  ctx.lineTo(cx - r * 0.6, cy + r * 0.6);
  ctx.stroke();
}

/** Draw the UV lamp's dashed reveal ring around a spot. */
export function drawLampRing(ctx, rect, colour, scale = 1) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const r = Math.min(rect.w, rect.h) / 2 + 6 * scale;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}
