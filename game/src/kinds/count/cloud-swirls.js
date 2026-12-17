// Cloud swirls painted on a jar: one swirl more.
import { defineKind, FAMILY } from '../define.js';
import { countPainter } from './marks.js';

export const cloudSwirls = defineKind(FAMILY.count, 'cloud-swirls', 'Cloud swirls', countPainter('star', 200, 4));
