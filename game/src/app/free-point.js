// A point in the panel that no slip covers: used by the screenshot tool so its
// wrong tap is a real miss and never lands on a hidden slip by accident.

/** A free point in a plate's panel, or a safe fallback. */
export function freePoint(plate) {
  for (let y = 140; y < 420; y += 12) {
    for (let x = 24; x < 430; x += 12) {
      const hit = plate.spots.some((spot) => {
        const r = spot.rect;
        return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
      });
      if (!hit) return { x, y };
    }
  }
  return { x: 40, y: 200 };
}
