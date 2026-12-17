// The browser entry's canvas: the fixed 1024 by 640 stage and its context.

export const W = 1024;
export const H = 640;

/** Set up the page's canvas and return its 2D context. */
export function stageContext() {
  const canvas = document.getElementById('stage');
  canvas.width = W;
  canvas.height = H;
  return { canvas, ctx: canvas.getContext('2d') };
}
