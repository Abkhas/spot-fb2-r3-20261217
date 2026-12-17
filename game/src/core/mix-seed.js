// A 32-bit mix of two integers: the plate seed and a purpose tag, so each part
// of a plate draws from its own stream without colliding with another's.

/** A 32-bit mix of two integers (the plate seed and a purpose tag). */
export function mixSeed(a, b) {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13) ^ b, 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}
