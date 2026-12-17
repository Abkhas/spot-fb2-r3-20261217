// A found slip's marker: a gold ring with a numbered badge, drawn on the panel
// over the spot. The ring's diameter stays in the 44-52 range the brief asks,
// and the badge number is the order it was found in. The badge is
// found-badge.js.
import { drawBadge } from './found-badge.js';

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
  drawBadge(ctx, cx + r * 0.72, cy - r * 0.72, number, colour, scale);
}
