// Picking a plate's difference kinds: distinct kinds in seeded order,
// preferring ones the plate has not used yet and ones not seen lately, so a
// plate's slips feel varied and the archive spreads every kind.
import { ALL_KINDS } from '../kinds/catalog.js';

/** Pick `count` distinct kinds, in seeded order, preferring unseen ones. */
export function pickKinds(stream, count, seen) {
  const picked = [];
  const pool = [...ALL_KINDS];
  for (let i = 0; i < count; i += 1) {
    // Prefer a kind this plate has not used yet, and one not seen lately.
    const fresh = pool.filter((kind) => !picked.includes(kind) && !seen.has(kind.id));
    const rest = pool.filter((kind) => !picked.includes(kind));
    const from = fresh.length > 0 ? fresh : rest;
    const kind = from[stream.int(0, from.length - 1)];
    picked.push(kind);
  }
  return picked;
}
