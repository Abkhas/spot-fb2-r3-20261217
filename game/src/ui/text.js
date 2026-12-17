// Text drawing shared by every screen, with a fitting helper so no label is
// ever cut off: it shrinks the size until the string fits its width. The pieces
// are text-label.js, text-fit.js, text-wrap.js and text-paragraph.js.
export { label } from './text-label.js';
export { fitLabel } from './text-fit.js';
export { wrapLines } from './text-wrap.js';
export { paragraph } from './text-paragraph.js';
