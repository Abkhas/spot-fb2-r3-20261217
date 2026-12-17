// The browser entry's input: the keys and the pointer, sent to the app in the
// app's own 1024 by 640 units.

/** Wire a canvas and a window to the app's key and click. */
export function wireInput(canvas, app, w, h) {
  window.addEventListener('keydown', (event) => {
    app.key(event.code);
  });
  function panelPoint(event) {
    const box = canvas.getBoundingClientRect();
    return { x: ((event.clientX - box.left) / box.width) * w, y: ((event.clientY - box.top) / box.height) * h };
  }
  canvas.addEventListener('pointerdown', (event) => {
    const point = panelPoint(event);
    app.click(point.x, point.y);
  });
}
