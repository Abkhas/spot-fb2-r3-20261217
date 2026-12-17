// Brick courses in a kiln arch: one course appears.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const kilnBrickCourses = defineKind(FAMILY.count, 'kiln-brick-courses', 'Brick courses', countPainter('dash', 15, 4));
