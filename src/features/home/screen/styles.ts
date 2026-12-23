import { StyleSheet } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

export const useStyles = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const cardWidth = layout.card.getWidth(
    layout.sidebar.width,
    layout.grid.columns,
    layout.grid.gap,
  );

  const styles = StyleSheet.create({
    header: {
      paddingTop: insets.top,
    },
    container: {
      flexDirection: 'row',
      flex: 1,
    },
    main: {
      flex: 1,
    },
    searchWrapper: {
      paddingHorizontal: theme.spacing.large,
      marginBottom: theme.spacing.medium,
    },
    searchResultsText: {
      marginBottom: theme.spacing.small,
      marginLeft: theme.spacing.small,
      color: theme.colors.text.muted,
    },
    listContent: {
      paddingBottom: theme.spacing.xlarge,
      paddingHorizontal: theme.spacing.large,
      rowGap: theme.spacing.large,
    },
    columnWrapper: {
      justifyContent: 'space-between',
    },
    card: {
      width: cardWidth,
    },
  });

  return { styles };
};
