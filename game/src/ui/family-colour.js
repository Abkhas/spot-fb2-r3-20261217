// One colour per difference family, shared by the codex cards, the log and the
// medallions, so a player learns a family's colour once and reads it anywhere.
import { THEME } from './theme.js';
import { FAMILY } from '../kinds/define.js';

export const FAMILY_COLOUR = {
  [FAMILY.motif]: THEME.gold,
  [FAMILY.mark]: THEME.ember,
  [FAMILY.count]: THEME.glaze,
  [FAMILY.form]: THEME.goldBright,
  [FAMILY.shade]: THEME.inkSoft,
  [FAMILY.glaze]: THEME.lost,
};
