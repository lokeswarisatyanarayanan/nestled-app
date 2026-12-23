import React, { useCallback } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import Animated from 'react-native-reanimated';

import { haptics } from '@/library/haptics/haptics';

import { usePressScale } from '../../motion/usePressScale';
import { useSurface } from '../../surface/useSurface';
import { colors, surfaceColors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import type { TextVariantName } from '../../theme/typography';
import { ReelLoader } from '../feedback/ReelLoader';
import { useIsFooterButton } from '../foundation/FooterButtons';
import { NestledText } from '../foundation/NestledText';

export type ButtonVariant = 'solid' | 'outlined' | 'attention' | 'danger' | 'light' | 'link';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface NestledButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  isMainButton?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}

const LOADER_SIZE = 28;

const LABEL_VARIANTS: Record<ButtonSize, TextVariantName> = {
  small: 'buttonSmall',
  medium: 'buttonMedium',
  large: 'button',
};

interface ButtonColors {
  background: string;
  border: string;
  text: string;
}

export function NestledButton({
  label,
  onPress,
  variant = 'solid',
  size = 'large',
  loading = false,
  loadingLabel = 'One moment',
  disabled = false,
  fullWidth = false,
  isMainButton = false,
  leftIcon,
  rightIcon,
  accessibilityLabel,
  accessibilityHint,
  style,
}: NestledButtonProps) {
  const surface = useSurface();
  const { animatedStyle, onPressIn, onPressOut } = usePressScale();
  const isInFooter = useIsFooterButton();
  const isInactive = disabled || loading;
  const speaksAsTheApp = (isInFooter || isMainButton) && variant !== 'link';
  const sizeVariant = speaksAsTheApp ? 'buttonMain' : LABEL_VARIANTS[size];

  const variantColors: Record<ButtonVariant, ButtonColors> = {
    solid: { background: surface.text, border: surface.text, text: surface.onText },
    outlined: { background: colors.transparent, border: surface.text, text: surface.text },
    attention: {
      background: colors.meaning.needsYou,
      border: colors.meaning.needsYou,
      text: colors.meaning.onNeedsYou,
    },
    danger: { background: colors.transparent, border: colors.transparent, text: surface.needsYou },
    light: {
      background: colors.light.background,
      border: colors.light.background,
      text: colors.light.text,
    },
    link: { background: colors.transparent, border: colors.transparent, text: surface.text },
  };
  const isPlain = variant === 'link' || variant === 'danger';
  const buttonColors =
    disabled && !isPlain
      ? {
          background: colors.meaning.fineSoft,
          border: colors.meaning.fineSoft,
          text: surfaceColors.paper.muted,
        }
      : variantColors[variant];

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

  return (
    <Animated.View style={[fullWidth && styles.fullWidth, animatedStyle, style]}>
      <Pressable
        style={[
          styles.base,
          styles[size],
          variant === 'link' && styles.link,
          { backgroundColor: buttonColors.background, borderColor: buttonColors.border },
          disabled && isPlain && styles.disabled,
        ]}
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
          <NestledText
            variant={variant === 'link' ? 'link' : sizeVariant}
            color={buttonColors.text}
            align="center"
            style={[styles.label, variant === 'link' && styles.underlined]}
          >
            {loading ? loadingLabel : label}
          </NestledText>
          {loading ? null : rightIcon}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    alignSelf: 'stretch',
  },
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: layout.border.thick,
    borderRadius: radius.medium,
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.large,
  },
  small: {
    minHeight: layout.control.small,
    borderRadius: radius.control,
    paddingHorizontal: spacing.large - 1,
  },
  medium: {
    minHeight: layout.control.medium,
  },
  large: {
    minHeight: layout.control.large,
    borderRadius: radius.medium + 2,
  },
  link: {
    paddingHorizontal: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small + spacing.xxsmall,
    flexShrink: 1,
  },
  label: {
    flexShrink: 1,
  },
  underlined: {
    textDecorationLine: 'underline',
  },
  disabled: {
    opacity: 0.5,
  },
});
