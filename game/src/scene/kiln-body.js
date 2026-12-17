// The kiln bodies, left and right: the domed brick masses with their courses
// and chimneys. Fixed scenery, so a difference never hides in them by accident.
import { paintKilnMass } from './kiln-mass.js';
import { paintKilnCourses } from './kiln-courses.js';
import { paintKilnChimney } from './kiln-chimney.js';

/** Paint the kiln bodies. */
export function paintKilns(ctx, kilns, stream) {
  for (const kiln of kilns) {
    paintKilnMass(ctx, kiln);
    paintKilnCourses(ctx, kiln, stream);
    paintKilnChimney(ctx, kiln);
  }
}
