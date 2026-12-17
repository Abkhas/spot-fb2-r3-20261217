// The streak ladder: a run's multiplier climbs through named tiers as finds
// come without a miss, and falls to the first tier when one breaks it. The
// tiers are the only place the numbers live, so the badge, the scoring and the
// win modal all read the same ladder.
export const STREAK_TIERS = [
  { at: 0, mult: 1, name: 'cold shelf' },
  { at: 2, mult: 2, name: 'warm shelf' },
  { at: 4, mult: 3, name: 'hot shelf' },
  { at: 7, mult: 5, name: 'white heat' },
];

/** The multiplier a streak gives: the highest tier it has reached. */
export function streakMultiplier(streak) {
  let mult = 1;
  for (const tier of STREAK_TIERS) if (streak >= tier.at) mult = tier.mult;
  return mult;
}

/** The tier a streak sits in. */
export function streakTier(streak) {
  let tier = STREAK_TIERS[0];
  for (const t of STREAK_TIERS) if (streak >= t.at) tier = t;
  return tier;
}

/** Finds needed for the next tier, or null at the top. */
export function toNextTier(streak) {
  const next = STREAK_TIERS.find((t) => t.at > streak);
  return next ? next.at - streak : null;
}
