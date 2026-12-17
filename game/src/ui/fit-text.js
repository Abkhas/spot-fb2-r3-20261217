// Cut text with an ellipsis until it fits a width at the current font.

/** Cut text with an ellipsis until it fits maxW at the current font. */
export function fitText(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxW) cut = cut.slice(0, -1);
  return `${cut}…`;
}
