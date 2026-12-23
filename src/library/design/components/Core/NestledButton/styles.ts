import { StyleSheet } from 'react-native';

import type { Theme } from '@theme';

import type { ButtonSize } from './types';

export const createButtonStyles = (theme: Theme, size: ButtonSize = 'medium') => {
  const sizeStyles = {
    small: {
      paddingVertical: theme.spacing.small,
      paddingHorizontal: theme.spacing.medium,
      fontSize: theme.typography.sizes.small,
      borderRadius: theme.radius.small,
    },
    medium: {
      paddingVertical: theme.spacing.medium,
      paddingHorizontal: theme.spacing.large,
      fontSize: theme.typography.sizes.medium,
      borderRadius: theme.radius.medium,
    },
    large: {
      paddingVertical: theme.spacing.large,
      paddingHorizontal: theme.spacing.xlarge,
      fontSize: theme.typography.sizes.large,
      borderRadius: theme.radius.large,
    },
  };

  const currentSize = sizeStyles[size];

  return StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: currentSize.borderRadius,
      paddingVertical: currentSize.paddingVertical,
      paddingHorizontal: currentSize.paddingHorizontal,
    },
    fullWidth: {
      width: '100%',
    },
    solid: {
      backgroundColor: theme.colors.button.primary,
      ...theme.shadows.small,
    },
    secondary: {
      backgroundColor: theme.colors.palette.pink100,
      ...theme.shadows.small,
    },
    danger: {
      backgroundColor: theme.colors.palette.red500,
      ...theme.shadows.small,
    },
    success: {
      backgroundColor: theme.colors.palette.green500,
      ...theme.shadows.small,
    },
    outlined: {
      borderWidth: 1.5,
      borderColor: theme.colors.button.primary,
      backgroundColor: 'transparent',
    },
    link: {
      backgroundColor: 'transparent',
      paddingHorizontal: 0,
    },
    text: {
      fontFamily: theme.typography.fonts.primary.bold,
      fontSize: currentSize.fontSize,
    },
    solidText: {
      color: theme.colors.button.text,
    },
    secondaryText: {
      color: theme.colors.button.primary,
    },
    dangerText: {
      color: theme.colors.palette.white,
    },
    successText: {
      color: theme.colors.palette.white,
    },
    outlinedText: {
      color: theme.colors.button.primary,
    },
    linkText: {
      color: theme.colors.button.primary,
    },
    icon: {
      marginHorizontal: theme.spacing.xsmall,
    },
    disabled: {
      opacity: 0.6,
    },
  });
};
