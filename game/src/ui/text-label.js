// Draw one line of text with a given font, colour, alignment and baseline.

/** Draw text with the given font and colour. */
export function label(ctx, text, x, y, font, colour, align = 'left', baseline = 'alphabetic') {
  ctx.font = font;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(text, x, y);
}
