import { colors } from '../../theme';

export type Level = 'plenty' | 'low' | 'out';

export interface LevelAppearance {
  label: string;
  reelRadius: number;
  background: string;
  outline: string;
  reel: string;
}

const { palette } = colors;

export const LEVELS: Level[] = ['plenty', 'low', 'out'];

export const LEVEL_APPEARANCE: Record<Level, LevelAppearance> = {
  plenty: {
    label: 'Plenty',
    reelRadius: 19,
    background: palette.card,
    outline: palette.ink,
    reel: palette.ink,
  },
  low: {
    label: 'Low',
    reelRadius: 13.5,
    background: palette.blush,
    outline: palette.oxblood,
    reel: palette.oxblood,
  },
  out: {
    label: 'Out',
    reelRadius: 0,
    background: palette.oxblood,
    outline: palette.bone,
    reel: palette.bone,
  },
};

export const IDLE_APPEARANCE = {
  background: palette.transparent,
  outline: palette.reelIdleOutline,
  reel: palette.reelIdle,
  opacity: 0.6,
};
