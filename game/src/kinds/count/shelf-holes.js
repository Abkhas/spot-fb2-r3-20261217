// Holes in a perforated shelf: one hole more.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const shelfHoles = defineKind(FAMILY.count, 'shelf-holes', 'Shelf holes', countPainter('ring', 210, 8));
