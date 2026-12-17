// The three feet of a stilt: one foot is missing or doubled.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const stiltTriangleFeet = defineKind(FAMILY.count, 'stilt-triangle-feet', 'Stilt feet', countPainter('triangle', 20, 3));
