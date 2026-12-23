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
        marginHorizontal: -theme.spacing.large,
      },
      searchWrapper: {
        marginBottom: theme.spacing.large,
      },
      searchResultsText: {
        marginBottom: theme.spacing.medium,
        color: theme.colors.text.placeholder,
        fontSize: 12,
      },
      // 2-column grid for room cards
      roomsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
      },
      resultsContainer: {
        backgroundColor: theme.colors.background.card,
        borderRadius: theme.radius.xlarge,
        padding: theme.spacing.medium,
        // Softer shadow
        shadowColor: theme.colors.palette.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
      },
      emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xlarge * 3,
      },
      emptyText: {
        color: theme.colors.text.placeholder,
        marginTop: theme.spacing.medium,
        textAlign: 'center',
        fontSize: 14,
      },
      bottomSpacer: {
        height: insets.bottom + 100,
      },
    }),
  };
}
