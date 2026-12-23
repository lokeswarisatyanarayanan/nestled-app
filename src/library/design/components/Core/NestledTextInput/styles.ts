import { StyleSheet } from 'react-native';

import { layout, Theme } from '../../../theme';

const FOCUSED_BORDER_WIDTH = 2.5;

export const createTextInputStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
    },
    label: {
      fontFamily: theme.typography.fonts.primary.semiBold,
      fontSize: theme.typography.sizes.medium,
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.xsmall + theme.spacing.xxsmall,
    },
    labelOnDark: {
      color: theme.colors.onInverse.text,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: layout.control.field,
      borderWidth: layout.border.medium,
      borderColor: theme.colors.border.field,
      borderRadius: theme.radius.medium,
      backgroundColor: theme.colors.background.field,
      paddingHorizontal: theme.spacing.medium,
      ...theme.shadows.fieldInset,
    },
    inputWrapperOnDark: {
      borderColor: theme.colors.onInverse.text,
      backgroundColor: theme.colors.onInverse.field,
    },
    inputWrapperFocused: {
      borderColor: theme.colors.border.active,
      borderWidth: FOCUSED_BORDER_WIDTH,
    },
    inputWrapperFocusedOnDark: {
      borderColor: theme.colors.onInverse.text,
      borderWidth: FOCUSED_BORDER_WIDTH,
    },
    inputWrapperError: {
      borderColor: theme.colors.meaning.needsYou,
      borderWidth: FOCUSED_BORDER_WIDTH,
    },
    icon: {
      marginHorizontal: theme.spacing.xsmall,
      minWidth: layout.icon.medium,
      alignItems: 'center',
      justifyContent: 'center',
    },
    input: {
      flex: 1,
      paddingVertical: theme.spacing.medium,
      fontFamily: theme.typography.fonts.primary.medium,
      fontSize: theme.typography.sizes.xlarge,
      color: theme.colors.text.primary,
    },
    inputOnDark: {
      color: theme.colors.onInverse.text,
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.small,
      marginTop: theme.spacing.small + theme.spacing.xxsmall,
    },
    errorBadge: {
      width: layout.icon.medium,
      height: layout.icon.medium,
      borderRadius: layout.icon.medium / 2,
      backgroundColor: theme.colors.meaning.needsYou,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 1,
    },
    errorBadgeText: {
      fontFamily: theme.typography.fonts.primary.bold,
      fontSize: theme.typography.sizes.xsmall,
      lineHeight: layout.icon.medium,
      color: theme.colors.meaning.onNeedsYou,
    },
    errorText: {
      flex: 1,
      fontFamily: theme.typography.fonts.primary.semiBold,
      fontSize: theme.typography.sizes.medium,
      color: theme.colors.meaning.needsYou,
    },
    errorTextOnDark: {
      color: theme.colors.onInverse.needsYou,
    },
  });
