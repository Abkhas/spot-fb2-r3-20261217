// How one slip is painted into the altered panel: the kind's painter clipped to
// the slip's inner rect, then the affix (if the plate's tier gives this slip
// one) changes what that paint looks like without moving the hit area, then the
// glaze sheen over it. The affix is slip-affix.js, the sheen slip-sheen.js.
import { paintAffixed } from './slip-affix.js';
import { paintSheen } from './slip-sheen.js';

/** Clip to a rect and keep the clip until restore. */
function clipTo(ctx, rect) {
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.w, rect.h);
  ctx.clip();
}

/** Paint one slip at spot.rect in the target context. */
export function paintSlip(target, spot, affix, stream) {
  const r = spot.rect;
  const inner = { x: r.x + 1, y: r.y + 1, w: r.w - 2, h: r.h - 2 };
  target.save();
  clipTo(target, inner);
  paintAffixed(target, spot, affix, stream, inner);
  target.restore();
  target.save();
  clipTo(target, inner);
  paintSheen(target, inner);
  target.restore();
}
