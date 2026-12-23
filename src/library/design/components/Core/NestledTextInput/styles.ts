import { StyleSheet } from 'react-native';

import { Theme } from '../../../theme';

export const createTextInputStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
    },
    label: {
      fontFamily: theme.typography.fonts.primary.bold,
      fontSize: theme.typography.sizes.small,
      color: theme.colors.text.secondary,
      marginBottom: theme.spacing.small,
      letterSpacing: 0.3,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border.soft,
      borderRadius: theme.radius.large,
      backgroundColor: theme.colors.background.card,
      paddingHorizontal: theme.spacing.medium,
    },
    inputWrapperFocused: {
      borderColor: theme.colors.palette.pinkAccent,
      borderWidth: 2,
    },
    icon: {
      marginHorizontal: theme.spacing.xsmall,
    },
    input: {
      flex: 1,
      paddingVertical: theme.spacing.medium,
      fontFamily: theme.typography.fonts.secondary.regular,
      fontSize: theme.typography.sizes.medium,
      color: theme.colors.text.primary,
    },
  });
