// Plum blossoms dotted on a branch: one dot fewer.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const plumDots = defineKind(FAMILY.count, 'plum-dots', 'Plum dots', countPainter('dot', 335, 7));
