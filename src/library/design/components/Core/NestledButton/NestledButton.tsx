import React from 'react';
import { Text, TouchableOpacity, ActivityIndicator, View } from 'react-native';

import { useTheme } from '@library/design/hooks';

import { createButtonStyles } from './styles';
import type { NestledButtonProps } from './types';

export const NestledButton = ({
  label,
  onPress,
  variant = 'solid',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
}: NestledButtonProps) => {
  const theme = useTheme();
  const styles = createButtonStyles(theme, size);

  const containerStyle = [
    styles.base,
    fullWidth && styles.fullWidth,
    variant === 'solid' && styles.solid,
    variant === 'secondary' && styles.secondary,
    variant === 'danger' && styles.danger,
    variant === 'success' && styles.success,
    variant === 'outlined' && styles.outlined,
    variant === 'link' && styles.link,
    disabled && styles.disabled,
    style,
  ];

  const labelStyle = [
    styles.text,
    variant === 'solid' && styles.solidText,
    variant === 'secondary' && styles.secondaryText,
    variant === 'danger' && styles.dangerText,
    variant === 'success' && styles.successText,
    variant === 'outlined' && styles.outlinedText,
    variant === 'link' && styles.linkText,
    textStyle,
  ];

  const getLoaderColor = () => {
    if (variant === 'outlined' || variant === 'link' || variant === 'secondary') {
      return theme.colors.button.primary;
    }
    return theme.colors.button.text;
  };

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={getLoaderColor()} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
          <Text style={labelStyle}>{label}</Text>
          {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
        </View>
      )}
    </TouchableOpacity>
  );
};
