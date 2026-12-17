// The four difficulty tiers of the archive, each named, each a little meaner
// than the one before: more differences on a plate, smaller slips, and more
// affixes twisting the kinds. A plate's tier comes from its number, so the
// atlas can show a tier band and the codex can print what each tier adds.
// The counts average to the archive's 14 per plate, so the total stays 36,288.
export const TIERS = [
  { name: 'BISQUE', diffs: 11, slip: 1.0, affixes: 0, note: 'a first look at the shelf' },
  { name: 'GLAZE', diffs: 13, slip: 0.9, affixes: 1, note: 'the slips begin to hide' },
  { name: 'CRACKLE', diffs: 15, slip: 0.8, affixes: 2, note: 'the shimmer comes and goes' },
  { name: 'WHITE HEAT', diffs: 17, slip: 0.7, affixes: 3, note: 'every flaw wears a second face' },
];

/** The tier of a plate number. */
export function tierOf(plateIndex) {
  return TIERS[((plateIndex % TIERS.length) + TIERS.length) % TIERS.length];
}

/** The tier's index, 0..3. */
export function tierIndex(plateIndex) {
  return ((plateIndex % TIERS.length) + TIERS.length) % TIERS.length;
}
