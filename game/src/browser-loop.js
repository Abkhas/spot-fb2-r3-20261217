// The browser entry's frame loop: tick the app with the time since the last
// frame, and redraw the hunt as it moves.

/** Start the loop; returns nothing, it runs on requestAnimationFrame. */
export function startLoop(app) {
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    app.tick(dt);
    if (app.screen === 'hunt') app.draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
