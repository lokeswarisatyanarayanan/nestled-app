import { StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

export function useComponentStyles() {
  const theme = useTheme();

  return {
    illustration: StyleSheet.create({
      card: {
        backgroundColor: theme.colors.palette.white,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: layout.border.thick,
        borderColor: theme.colors.palette.pink200,
        ...theme.shadows.large,
      },
    }),
    LAYOUT: layout.illustration,
    theme,
  };
}
