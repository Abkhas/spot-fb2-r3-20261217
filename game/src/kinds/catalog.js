// The catalog of every difference kind the Glaze Keeper's plates can hold:
// one list per family, in the order the codex shows them. Each kind is a
// frozen record from defineKind; the validator counts this list and fails the
// entry when a family is short of its promised number. The family lists live
// in catalog/, one file each.
import { FAMILY } from './define.js';
import { motifKinds } from './catalog/motif.js';
import { markKinds } from './catalog/mark.js';
import { countKinds } from './catalog/count.js';
import { formKinds } from './catalog/form.js';
import { shadeKinds } from './catalog/shade.js';
import { glazeKinds } from './catalog/glaze.js';

/** Every kind, family by family, in the codex's order. */
export const KINDS_BY_FAMILY = {
  [FAMILY.motif]: motifKinds,
  [FAMILY.mark]: markKinds,
  [FAMILY.count]: countKinds,
  [FAMILY.form]: formKinds,
  [FAMILY.shade]: shadeKinds,
  [FAMILY.glaze]: glazeKinds,
};

/** Every kind, family by family, as one flat list. */
export const ALL_KINDS = Object.values(KINDS_BY_FAMILY).flat();

/** How many kinds each family holds. */
export const KIND_COUNTS = Object.fromEntries(
  Object.entries(KINDS_BY_FAMILY).map(([family, kinds]) => [family, kinds.length]),
);

/** A kind by its id, family/name. */
export const KIND_BY_ID = new Map(ALL_KINDS.map((kind) => [kind.id, kind]));
