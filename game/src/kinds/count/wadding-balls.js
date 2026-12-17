// Wadding balls under a pot: one more or one fewer.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const waddingBalls = defineKind(FAMILY.count, 'wadding-balls', 'Wadding balls', countPainter('ring', 35, 5));
