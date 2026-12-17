// A canvas's pixels as a plain record, and the count of pixels where two
// records differ: what the plate builds and the audit compare with.
import { hasCanvas } from './make-canvas.js';

/** A bitmap view of a canvas: its pixels as an ImageData-like record. */
export function canvasToBitmap(canvas) {
  const ctx = canvas.getContext('2d');
  if (hasCanvas()) {
    return { width: canvas.width, height: canvas.height, data: ctx.getImageData(0, 0, canvas.width, canvas.height).data };
  }
  return { width: canvas.width, height: canvas.height, data: new Uint8ClampedArray(canvas.width * canvas.height * 4) };
}

/** Count the pixels where two bitmaps differ. */
export function diffPixels(a, b) {
  let count = 0;
  const n = Math.min(a.data.length, b.data.length);
  for (let i = 0; i < n; i += 4) {
    if (a.data[i] !== b.data[i] || a.data[i + 1] !== b.data[i + 1] || a.data[i + 2] !== b.data[i + 2] || a.data[i + 3] !== b.data[i + 3]) count += 1;
  }
  return count;
}
