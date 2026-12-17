// Colour maths for the glaze palette: everything is an H S L triple (hue in
// degrees, saturation and lightness in 0..1) and only turns into CSS at the end.

/** An HSL colour string with an optional alpha. */
export function hsl(h, s, l, a = 1) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.round(Math.max(0, Math.min(1, s)) * 100);
  const light = Math.round(Math.max(0, Math.min(1, l)) * 100);
  return a >= 1 ? `hsl(${hue.toFixed(1)} ${sat}% ${light}%)` : `hsl(${hue.toFixed(1)} ${sat}% ${light}% / ${a})`;
}

/** The same colour, lighter or darker by dl. */
export function shade(entry, dl, ds = 0) {
  return hsl(entry.h, entry.s + ds, entry.l + dl);
}

/** The same colour at another alpha. */
export function alpha(entry, a) {
  return hsl(entry.h, entry.s, entry.l, a);
}
