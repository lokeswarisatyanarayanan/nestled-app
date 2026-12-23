import React, { useCallback } from 'react';
import { Pressable, Text, View, type GestureResponderEvent } from 'react-native';

import Animated from 'react-native-reanimated';

import { usePressScale, useTheme } from '@library/design/hooks';

import { haptics } from '@/library/haptics';

import { createButtonStyles } from './styles';
import type { NestledButtonProps } from './types';
import { ReelLoader } from '../../ReelLoader';

const LOADER_SIZE = 28;

export const NestledButton = ({
  label,
  onPress,
  variant = 'solid',
  size = 'large',
  loading = false,
  loadingLabel = 'One moment',
  disabled = false,
  fullWidth = false,
  onDark = false,
  leftIcon,
  rightIcon,
  accessibilityLabel,
  accessibilityHint,
  style,
  textStyle,
}: NestledButtonProps) => {
  const theme = useTheme();
  const styles = createButtonStyles(theme, size);
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();
  const isInactive = disabled || loading;

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      if (variant === 'danger') {
        haptics.warning();
      } else {
        haptics.light();
      }
      onPress(event);
    },
    [onPress, variant],
  );

  const containerStyle = [
    styles.base,
    fullWidth && styles.fullWidth,
    variant === 'solid' && styles.solid,
    variant === 'outlined' && (onDark ? styles.outlinedOnDark : styles.outlined),
    variant === 'attention' && styles.attention,
    variant === 'danger' && styles.danger,
    variant === 'light' && styles.light,
    variant === 'link' && styles.link,
    disabled && styles.disabled,
  ];

  const labelStyle = [
    styles.text,
    variant === 'solid' && styles.solidText,
    variant === 'outlined' && (onDark ? styles.outlinedOnDarkText : styles.outlinedText),
    variant === 'attention' && styles.attentionText,
    variant === 'danger' && (onDark ? styles.dangerOnDarkText : styles.dangerText),
    variant === 'light' && styles.lightText,
    variant === 'link' && styles.linkText,
    textStyle,
  ];

  return (
    <Animated.View style={[fullWidth && styles.fullWidth, animatedStyle, style]}>
      <Pressable
        style={containerStyle}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={isInactive}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: isInactive, busy: loading }}
      >
        <View style={styles.content}>
          {loading ? <ReelLoader size={LOADER_SIZE} /> : leftIcon}
          <Text
            style={labelStyle}
            maxFontSizeMultiplier={theme.typography.maxFontSizeMultiplier.title}
          >
            {loading ? loadingLabel : label}
          </Text>
          {loading ? null : rightIcon}
        </View>
      </Pressable>
    </Animated.View>
  );
};
