// A plate's identity for the audit's duplicate check: the kinds it holds and
// where each one sits, sorted so two plates with the same slips collide.

/** The signature string of one plate. */
export function plateSignature(plate) {
  return plate.spots
    .map((spot) => `${spot.kind.id}@${spot.rect.x},${spot.rect.y},${spot.rect.w},${spot.rect.h}`)
    .sort()
    .join('|');
}
