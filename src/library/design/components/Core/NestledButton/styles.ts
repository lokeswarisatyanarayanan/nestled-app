import { StyleSheet } from 'react-native';

import { layout, type Theme } from '@theme';

import type { ButtonSize } from './types';

export const createButtonStyles = (theme: Theme, size: ButtonSize = 'large') => {
  const { palette } = theme.colors;

  const sizeStyles = {
    small: {
      minHeight: layout.control.small,
      paddingHorizontal: theme.spacing.large - 1,
      fontSize: theme.typography.sizes.medium,
      borderRadius: theme.radius.control,
    },
    medium: {
      minHeight: layout.control.medium,
      paddingHorizontal: theme.spacing.large,
      fontSize: theme.typography.sizes.large,
      borderRadius: theme.radius.medium,
    },
    large: {
      minHeight: layout.control.large,
      paddingHorizontal: theme.spacing.large,
      fontSize: theme.typography.sizes.xlarge,
      borderRadius: theme.radius.medium,
    },
  };

  const currentSize = sizeStyles[size];

  return StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: currentSize.minHeight,
      borderRadius: currentSize.borderRadius,
      borderWidth: layout.border.medium,
      borderColor: palette.transparent,
      paddingVertical: theme.spacing.small,
      paddingHorizontal: currentSize.paddingHorizontal,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.small + theme.spacing.xxsmall,
      flexShrink: 1,
    },
    fullWidth: {
      width: '100%',
    },
    solid: {
      backgroundColor: palette.ink,
      borderColor: palette.ink,
    },
    outlined: {
      backgroundColor: palette.transparent,
      borderColor: palette.ink,
    },
    outlinedOnDark: {
      backgroundColor: palette.transparent,
      borderColor: palette.bone,
    },
    attention: {
      backgroundColor: palette.oxblood,
      borderColor: palette.oxblood,
    },
    danger: {
      backgroundColor: palette.transparent,
    },
    light: {
      backgroundColor: palette.bone,
      borderColor: palette.bone,
    },
    link: {
      backgroundColor: palette.transparent,
      paddingHorizontal: 0,
    },
    text: {
      fontFamily: theme.typography.fonts.primary.semiBold,
      fontSize: currentSize.fontSize,
      textAlign: 'center',
      flexShrink: 1,
    },
    solidText: {
      color: palette.bone,
    },
    outlinedText: {
      color: palette.ink,
    },
    outlinedOnDarkText: {
      color: palette.bone,
    },
    attentionText: {
      color: palette.bone,
    },
    dangerText: {
      color: palette.oxblood,
    },
    dangerOnDarkText: {
      color: palette.blushOnInk,
    },
    lightText: {
      color: palette.ink,
    },
    linkText: {
      color: palette.oxblood,
    },
    disabled: {
      opacity: 0.5,
    },
  });
};
