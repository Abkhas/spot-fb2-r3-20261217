// Reed stems by the kiln door: one stem more.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const reedLines = defineKind(FAMILY.count, 'reed-lines', 'Reed lines', countPainter('tick', 90, 5));
