import type { ViewStyle } from 'react-native';

type BoxShadowPreset = Pick<ViewStyle, 'boxShadow'>;

export const shadows = {
  none: {
    boxShadow: 'none',
  },
  small: {
    boxShadow: '0px 3px 2px rgba(31, 43, 49, 0.18)',
  },
  medium: {
    boxShadow: '0px 4px 3px rgba(31, 43, 49, 0.24)',
  },
  large: {
    boxShadow: '0px 7px 7px rgba(31, 43, 49, 0.3)',
  },
  card: {
    boxShadow: '0px 4px 3px rgba(31, 43, 49, 0.18)',
  },
  elevated: {
    boxShadow: '0px -4px 8px rgba(31, 43, 49, 0.16)',
  },
  glow: {
    boxShadow: '0px 7px 7px rgba(31, 43, 49, 0.3)',
  },
  fieldInset: {
    boxShadow: 'inset 0px 2px 3px rgba(31, 43, 49, 0.16)',
  },
} satisfies Record<string, BoxShadowPreset>;

export type ShadowPreset = keyof typeof shadows;
