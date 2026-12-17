// Crackle cells in a glaze: one cell more.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const crackleCells = defineKind(FAMILY.count, 'crackle-cells', 'Crackle cells', countPainter('ring', 45, 8));
