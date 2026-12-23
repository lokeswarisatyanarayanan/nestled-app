import { StyleSheet } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

const DOT_SIZE = layout.pagination.dot.size + 2;
const IMAGE_SIZE = layout.screen.width * 0.75;
const TAB_INDICATOR_WIDTH = (layout.screen.width - 64) / 2;

export function useStyles() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return {
    styles: StyleSheet.create({
      container: {
        flex: 1,
      },
      topHeader: {
        paddingTop: insets.top + theme.spacing.medium,
        paddingHorizontal: theme.spacing.xlarge,
        alignItems: 'center',
      },
      heroTitleAccent: {
        color: theme.colors.button.primary,
        fontSize: theme.typography.sizes.display,
        fontFamily: theme.typography.fonts.primary.extraBold,
        lineHeight: theme.typography.lineHeights.display,
      },
      decorativeDots: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: theme.spacing.small,
        gap: theme.spacing.xsmall,
      },
      dotPink100: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: theme.colors.palette.pink100,
        borderWidth: 0.5,
        borderColor: theme.colors.palette.pink200,
      },
      dotPink400: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: theme.colors.palette.pink400,
      },
      dotPinkAccent: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: theme.colors.palette.pinkAccent,
      },
      dotGreen500: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: theme.colors.palette.green500,
      },
      dotGreen700: {
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: theme.colors.palette.green700,
      },
      bottomSheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.palette.white,
        borderTopLeftRadius: theme.radius.xxxlarge,
        borderTopRightRadius: theme.radius.xxxlarge,
        paddingBottom: insets.bottom + theme.spacing.medium,
        ...theme.shadows.elevated,
      },
      sheetHandle: {
        width: 40,
        height: 4,
        backgroundColor: theme.colors.border.default,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: theme.spacing.medium,
        marginBottom: theme.spacing.medium,
      },
      tabBar: {
        flexDirection: 'row',
        marginHorizontal: theme.spacing.xlarge,
        marginBottom: theme.spacing.large,
        position: 'relative',
      },
      tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: theme.spacing.medium,
      },
      tabText: {
        color: theme.colors.text.secondary,
        fontFamily: theme.typography.fonts.primary.semiBold,
        fontSize: theme.typography.sizes.medium,
      },
      tabTextActive: {
        color: theme.colors.button.primary,
        fontFamily: theme.typography.fonts.primary.bold,
      },
      tabIndicator: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: TAB_INDICATOR_WIDTH,
        height: 3,
        backgroundColor: theme.colors.button.primary,
        borderRadius: 2,
      },
      tabContent: {
        width: layout.screen.width,
        paddingHorizontal: theme.spacing.xlarge,
      },
      inputSection: {
        marginBottom: theme.spacing.large,
      },
    }),
    hero: StyleSheet.create({
      container: {
        position: 'absolute',
        top: 60,
        left: 0,
        right: 0,
        zIndex: 10,
        bottom: layout.screen.height * 0.4,
        justifyContent: 'center',
        alignItems: 'center',
      },
      frame: {
        borderRadius: theme.radius.xxlarge,
        padding: theme.spacing.small,
      },
      image: {
        width: IMAGE_SIZE,
        height: IMAGE_SIZE,
        borderRadius: theme.radius.large,
      },
    }),
    IMAGE_SIZE,
    theme,
  };
}
