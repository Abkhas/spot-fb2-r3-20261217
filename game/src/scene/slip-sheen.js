// The slip's own glaze sheen, so the covered patch sits in the scene lit like
// the shelf around it: a pale top, a clear middle, a darker foot.

/** Paint the sheen over inner. */
export function paintSheen(target, inner) {
  const sheen = target.createLinearGradient(inner.x, inner.y, inner.x, inner.y + inner.h);
  sheen.addColorStop(0, 'rgba(255,245,220,0.10)');
  sheen.addColorStop(0.5, 'rgba(255,245,220,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.08)');
  target.fillStyle = sheen;
  target.fillRect(inner.x, inner.y, inner.w, inner.h);
}
