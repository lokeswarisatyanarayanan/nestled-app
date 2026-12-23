import type { ViewStyle } from 'react-native';

type BoxShadowPreset = Pick<ViewStyle, 'boxShadow'>;

export const shadows = {
  none: {
    boxShadow: 'none',
  },
  small: {
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
  },
  medium: {
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.08)',
  },
  large: {
    boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.12)',
  },
  card: {
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.08)',
  },
  elevated: {
    boxShadow: '0px -6px 16px rgba(0, 0, 0, 0.08)',
  },
  glow: {
    boxShadow: '0px 4px 16px rgba(232, 109, 146, 0.15)',
  },
} satisfies Record<string, BoxShadowPreset>;

export type ShadowPreset = keyof typeof shadows;
