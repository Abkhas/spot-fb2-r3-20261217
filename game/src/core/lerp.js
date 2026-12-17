// Linear interpolation from a to b by t.

/** Linear interpolation from a to b by t. */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
