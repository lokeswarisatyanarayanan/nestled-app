import React from 'react';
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
import { sounds } from '@/library/sound/sounds';

import { usePressFeedback } from '../../motion/usePressFeedback';
import { useSurface } from '../../surface/useSurface';
import { colors, surfaceColors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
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
const FILLED_VARIANTS: ButtonVariant[] = ['solid', 'attention', 'light'];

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
  const isInFooter = useIsFooterButton();
  const isInactive = disabled || loading;
  const isPlain = variant === 'link' || variant === 'danger';
  const isDeckKey =
    (isInFooter || isMainButton) && size === 'large' && FILLED_VARIANTS.includes(variant);
  const standsProud = isDeckKey && !disabled;
  const feedback = usePressFeedback(standsProud ? 'deckKey' : isPlain ? 'none' : 'sink');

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
  const buttonColors =
    disabled && !isPlain
      ? {
          background: colors.meaning.fineSoft,
          border: colors.meaning.fineSoft,
          text: surfaceColors.paper.muted,
        }
      : variantColors[variant];

  const handlePressIn = () => {
    feedback.onPressIn();
    if (!standsProud) return;
    haptics.medium();
    sounds.deck();
  };

  const handlePress = (event: GestureResponderEvent) => {
    if (variant === 'danger') haptics.warning();
    else if (!standsProud) haptics.light();
    onPress(event);
  };

  return (
    <View style={[fullWidth && styles.fullWidth, style]}>
      <Pressable
        style={standsProud ? styles.proud : null}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={feedback.onPressOut}
        disabled={isInactive}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: isInactive, busy: loading }}
      >
        {standsProud ? <View style={[styles.lip, styles[size]]} /> : null}
        <Animated.View
          style={[
            styles.face,
            styles[size],
            variant === 'link' && styles.link,
            { backgroundColor: buttonColors.background, borderColor: buttonColors.border },
            disabled && isPlain && styles.disabled,
            isPlain ? feedback.dimStyle : feedback.moveStyle,
          ]}
        >
          <View style={styles.content}>
            {loading ? <ReelLoader size={LOADER_SIZE} /> : leftIcon}
            <NestledText
              variant={isDeckKey ? 'buttonMain' : 'button'}
              color={buttonColors.text}
              align="center"
              style={styles.label}
            >
              {loading ? loadingLabel : label}
            </NestledText>
            {loading ? null : rightIcon}
          </View>
          {isPlain ? null : (
            <Animated.View
              pointerEvents="none"
              style={[StyleSheet.absoluteFill, styles.shade, feedback.shadeStyle]}
            />
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    alignSelf: 'stretch',
  },
  proud: {
    paddingBottom: layout.mainButtonLip,
  },
  lip: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: radius.button,
    backgroundColor: colors.deckLip,
  },
  face: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: layout.touchTarget.minimum,
    borderWidth: layout.border.outlineButton,
    borderRadius: radius.button,
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.large,
    overflow: 'hidden',
  },
  small: {
    minHeight: layout.control.small,
  },
  medium: {
    minHeight: layout.control.medium,
  },
  large: {
    minHeight: layout.control.large,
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
  shade: {
    backgroundColor: colors.pressShade,
  },
  disabled: {
    opacity: 0.5,
  },
});
