// The helpers a scene draws through, bound to one seeded random: range, int,
// pick, chance and a rough gauss.

/** The random helpers a scene uses, bound to one random function. */
export function streamHelpers(random) {
  return {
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
}
