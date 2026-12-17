// The vessel silhouettes a shelf can hold, each as one path on (ctx, box): a
// jar, a bowl, a cup, a bottle, a teapot, a plate stack. paintVessel picks one
// per vessel and fills it, so a shape is a path and nothing else. One shape per
// file, gathered here by name.
import { bowl } from './vessel-bowl.js';
import { cup } from './vessel-cup.js';
import { bottle } from './vessel-bottle.js';
import { teapot } from './vessel-teapot.js';
import { plateStack } from './vessel-plate-stack.js';
import { jar } from './vessel-jar.js';

/** The shapes, keyed by name; each draws its outline into ctx. */
export const VESSEL_SHAPES = {
  bowl,
  cup,
  bottle,
  teapot,
  'plate-stack': plateStack,
  jar,
};

/** The shape names, in the order vessels pick them. */
export const SHAPE_NAMES = Object.keys(VESSEL_SHAPES);
