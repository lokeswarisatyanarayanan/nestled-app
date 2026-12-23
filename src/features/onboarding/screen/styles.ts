import { StyleSheet } from 'react-native';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

const ILLUSTRATION_SIZE = layout.screen.width * layout.illustration.sizeRatio;
const ILLUSTRATION_OVERLAP = layout.illustration.overlapOffset;

export function useStyles() {
  const theme = useTheme();

  return {
    styles: StyleSheet.create({
      container: {
        flex: 1,
      },
      header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: theme.spacing.xlarge,
        paddingTop: theme.spacing.medium,
      },
      skipText: {
        color: theme.colors.text.secondary,
      },
      galleryContainer: {
        flex: 1,
        justifyContent: 'center',
      },
      slide: {
        width: layout.screen.width,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
      },
      illustrationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: layout.screen.width,
      },
      textContainer: {
        alignItems: 'center',
        paddingHorizontal: theme.spacing.xlarge,
        marginTop: theme.spacing.xlarge,
      },
      title: {
        textAlign: 'center',
        marginBottom: theme.spacing.medium,
        color: theme.colors.text.primary,
        fontSize: theme.typography.sizes.xxlarge,
        lineHeight: theme.typography.sizes.xxlarge * theme.typography.lineHeights.tight,
      },
      subtitle: {
        textAlign: 'center',
        color: theme.colors.text.secondary,
        fontSize: theme.typography.sizes.medium,
        lineHeight: theme.typography.sizes.medium * theme.typography.lineHeights.loose,
      },
      footer: {
        paddingHorizontal: theme.spacing.xlarge,
        paddingBottom: theme.spacing.xxlarge,
      },
      pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.xlarge,
      },
      dot: {
        width: layout.pagination.dot.size,
        height: layout.pagination.dot.size,
        borderRadius: layout.pagination.dot.size / 2,
        backgroundColor: theme.colors.border.default,
        marginHorizontal: theme.spacing.xsmall,
      },
      dotActive: {
        width: layout.pagination.dot.activeWidth,
        backgroundColor: theme.colors.button.primary,
      },
      sideIllustration: {
        zIndex: 0,
      },
      centerIllustration: {
        zIndex: 2,
      },
      buttonRow: {
        flexDirection: 'row',
        gap: theme.spacing.medium,
      },
      backButton: {
        flex: 1,
      },
      nextButton: {
        flex: 2,
      },
      fullWidthButton: {
        flex: 1,
      },
    }),
    ILLUSTRATION_SIZE,
    ILLUSTRATION_OVERLAP,
    theme,
  };
}
