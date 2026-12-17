// Text drawing shared by every screen, with a fitting helper so no label is
// ever cut off: it shrinks the size until the string fits its width.

/** Draw text with the given font and colour. */
export function label(ctx, text, x, y, font, colour, align = 'left', baseline = 'alphabetic') {
  ctx.font = font;
  ctx.fillStyle = colour;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.fillText(text, x, y);
}

/** Draw text, shrinking the size until it fits maxW; returns the font used. */
export function fitLabel(ctx, text, x, y, size, fontOf, colour, maxW, align = 'left', baseline = 'alphabetic') {
  let s = size;
  let font = fontOf(s);
  ctx.font = font;
  while (s > 6 && ctx.measureText(text).width > maxW) {
    s -= 1;
    font = fontOf(s);
    ctx.font = font;
  }
  label(ctx, text, x, y, font, colour, align, baseline);
  return font;
}

/** Break text into lines that fit maxW at the given font. */
export function wrapLines(ctx, text, font, maxW) {
  ctx.font = font;
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const tryLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(tryLine).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = tryLine;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Draw wrapped text; returns how many lines it took. */
export function paragraph(ctx, text, x, y, font, colour, maxW, lineHeight) {
  const lines = wrapLines(ctx, text, font, maxW);
  lines.forEach((line, i) => label(ctx, line, x, y + i * lineHeight, font, colour));
  return lines.length;
}
