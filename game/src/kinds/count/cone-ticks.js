// Tick marks on a firing cone: one tick more or less.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const coneTicks = defineKind(FAMILY.count, 'cone-ticks', 'Cone ticks', countPainter('tick', 30, 4));
