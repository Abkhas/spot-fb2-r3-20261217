// The affixes: modifiers a high-tier plate can add to a difference, so the same
// kind reads differently on a CRACKLE plate than on a BISQUE one. An affix is a
// pure change to a spot's rect or to how its painter is called, and the count
// of affixes a plate gets is its tier's.
export const AFFIXES = [
  { id: 'twin', label: 'twin', note: 'the slip appears twice, close together' },
  { id: 'half', label: 'half', note: 'half the slip, hidden at an edge' },
  { id: 'mirror', label: 'mirror', note: 'the slip is mirrored left for right' },
];

/** Pick the affixes for a plate: the first n of the list, rotated by seed. */
export function affixesFor(tier, seed) {
  const n = Math.min(tier.affixes, AFFIXES.length);
  const start = n ? seed % AFFIXES.length : 0;
  return AFFIXES.slice(start, start + n).map((a, i) => AFFIXES[(start + i) % AFFIXES.length]);
}
