// The one shape of a difference kind. A kind is a record with a family, a name
// and a painter: paint(ctx, rect, stream) draws the difference inside rect, on
// the altered panel only, over the matching content of the reference panel.
//
// The count family is different: its painter takes (ctx, rect, stream, count)
// and draws a small row of countable marks, and the alter step changes how many.

export const FAMILY = {
  motif: 'motif',
  mark: 'mark',
  count: 'count',
  form: 'form',
  shade: 'shade',
  glaze: 'glaze',
};

/** Build one kind record; the id is family/name. */
export function defineKind(family, name, label, paint) {
  return Object.freeze({ id: `${family}/${name}`, family, name, label, paint });
}

/** Countable marks a count kind can draw, most of them small shapes. */
export const COUNT_MARKS = ['dot', 'ring', 'square', 'dash', 'star', 'petal', 'tick', 'triangle'];
