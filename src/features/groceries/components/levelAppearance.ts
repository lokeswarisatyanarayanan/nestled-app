import { colors } from '@/library/design/theme/colors';

export type Level = 'plenty' | 'low' | 'out';

export interface LevelAppearance {
  label: string;
  reelRadius: number;
  background: string;
  outline: string;
  reel: string;
}

export const LEVELS: Level[] = ['plenty', 'low', 'out'];

export const LEVEL_APPEARANCE: Record<Level, LevelAppearance> = {
  plenty: {
    label: 'Plenty',
    reelRadius: 19,
    background: colors.meaning.fineSoft,
    outline: colors.meaning.fine,
    reel: colors.meaning.fine,
  },
  low: {
    label: 'Low',
    reelRadius: 13.5,
    background: colors.meaning.needsYouSoft,
    outline: colors.meaning.needsYou,
    reel: colors.meaning.needsYou,
  },
  out: {
    label: 'Out',
    reelRadius: 0,
    background: colors.meaning.needsYou,
    outline: colors.meaning.onNeedsYou,
    reel: colors.meaning.onNeedsYou,
  },
};

export const IDLE_APPEARANCE = {
  background: colors.transparent,
  outline: colors.reel.idleOutline,
  reel: colors.reel.idle,
  opacity: 0.6,
};
