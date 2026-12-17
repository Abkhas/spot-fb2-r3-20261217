// Seeded random: one small generator drives every scene, so a plate seed always
// paints the same workshop, and the validator can rebuild any plate exactly.

/** mulberry32: 32-bit state, good enough for art, fully deterministic. */
export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A 32-bit mix of two integers (the plate seed and a purpose tag). */
export function mixSeed(a, b) {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13) ^ b, 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** The random helpers a scene uses, bound to one seeded stream. */
export function createStream(seed) {
  const random = createRandom(seed);
  const stream = {
    random,
    /** Uniform float in [min, max). */
    range(min, max) {
      return min + random() * (max - min);
    },
    /** Uniform integer in [min, max]. */
    int(min, max) {
      return min + Math.floor(random() * (max - min + 1));
    },
    /** One element of a list. */
    pick(list) {
      return list[Math.floor(random() * list.length)];
    },
    /** True with probability p. */
    chance(p) {
      return random() < p;
    },
    /** Roughly normal, mean 0, kept near +-3. */
    gauss() {
      return (random() + random() + random() - 1.5) * 2;
    },
  };
  return stream;
}
