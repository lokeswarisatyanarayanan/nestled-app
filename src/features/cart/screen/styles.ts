import { StyleSheet } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@library/design/hooks';

export function useStyles() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return {
    styles: StyleSheet.create({
      container: {
        flex: 1,
        paddingHorizontal: theme.spacing.large,
      },
      header: {
        paddingTop: insets.top,
        marginBottom: theme.spacing.small,
        marginHorizontal: -theme.spacing.large,
      },
      subtitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.medium,
      },
      subtitle: {
        color: theme.colors.text.muted,
      },
      subtitleActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.medium,
      },
      selectAllText: {
        color: theme.colors.button.primary,
        fontWeight: '600',
      },
      selectButtonText: {
        color: theme.colors.button.primary,
        fontWeight: '600',
      },
      shareFloatingButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
        backgroundColor: theme.colors.button.primary,
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.xlarge,
        borderRadius: theme.radius.medium,
        shadowColor: theme.colors.button.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
      },
      shareFloatingButtonText: {
        color: theme.colors.palette.white,
        fontWeight: '700',
      },
      bottomSpacer: {
        height: insets.bottom + 100,
      },
      finishButtonContainer: {
        position: 'absolute',
        bottom: insets.bottom,
        left: 0,
        right: 0,
        alignItems: 'center',
      },
      finishButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.small,
        backgroundColor: theme.colors.button.primary,
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.xlarge,
        borderRadius: theme.radius.medium,
        shadowColor: theme.colors.button.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
      },
      finishButtonText: {
        color: theme.colors.palette.white,
        fontWeight: '700',
      },
      emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xlarge * 4,
      },
      emptyTitle: {
        color: theme.colors.text.primary,
        marginTop: theme.spacing.large,
        textAlign: 'center',
      },
      emptySubtitle: {
        color: theme.colors.text.placeholder,
        marginTop: theme.spacing.small,
        textAlign: 'center',
      },
    }),
    theme,
  };
}
