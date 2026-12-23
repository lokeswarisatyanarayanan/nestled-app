import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { haptics } from '@/library/haptics';

import { useChangeAfterMount } from '../../hooks/useChangeAfterMount';
import { animation, colors, layout, spacing, typography } from '../../theme';
import { NestledText } from '../Core/NestledText';

const RING_SIZE = 36;

export interface TickRowProps {
  title: string;
  subtitle?: string;
  checked: boolean;
  onToggle?: () => void;
  size?: keyof typeof layout.row;
  onDark?: boolean;
  strikeWhenChecked?: boolean;
  subtitleNeedsYou?: boolean;
  trailingText?: string;
  accessibilityHint?: string;
}

const TITLE_SIZES: Record<keyof typeof layout.row, number> = {
  compact: typography.sizes.xlarge,
  regular: 19,
  large: typography.sizes.xxlarge,
};

export function TickRow({
  title,
  subtitle,
  checked,
  onToggle,
  size = 'regular',
  onDark = false,
  strikeWhenChecked = false,
  subtitleNeedsYou = false,
  trailingText,
  accessibilityHint,
}: TickRowProps) {
  const reducedMotion = useReducedMotion();
  const pop = useSharedValue(1);

  const foreground = onDark ? colors.onInverse.text : colors.text.primary;
  const tickColor = onDark ? colors.background.inverse : colors.text.inverse;
  const mutedColor = onDark ? colors.onInverse.muted : colors.text.muted;
  const needsYouColor = onDark ? colors.onInverse.needsYou : colors.meaning.needsYou;
  const lineColor = onDark ? colors.onInverse.line : colors.border.default;

  useChangeAfterMount(checked, isChecked => {
    if (!isChecked || reducedMotion) return;
    pop.value = withSequence(
      withTiming(animation.scale.pop, { duration: animation.duration.pop * 0.4 }),
      withTiming(1, { duration: animation.duration.pop * 0.6 }),
    );
  });

  const ringStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));

  const handlePress = useCallback(() => {
    haptics.medium();
    onToggle?.();
  }, [onToggle]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={!onToggle}
      style={[styles.row, { minHeight: layout.row[size], borderBottomColor: lineColor }]}
      accessibilityRole="checkbox"
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ checked, disabled: !onToggle }}
    >
      <Animated.View style={ringStyle}>
        <Svg width={RING_SIZE} height={RING_SIZE} viewBox="0 0 36 36">
          <Circle
            cx={18}
            cy={18}
            r={15.5}
            fill={checked ? foreground : colors.palette.transparent}
            stroke={foreground}
            strokeWidth={2.5}
          />
          {checked ? (
            <Path
              d="M11.5 18.5l4.7 4.7L25 13.5"
              fill="none"
              stroke={tickColor}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
        </Svg>
      </Animated.View>
      <View style={styles.text}>
        <NestledText
          variant="rowTitle"
          color={foreground}
          style={[
            { fontSize: TITLE_SIZES[size], lineHeight: Math.round(TITLE_SIZES[size] * 1.22) },
            strikeWhenChecked && checked && styles.strike,
          ]}
        >
          {title}
        </NestledText>
        {subtitle ? (
          <NestledText variant="caption" color={subtitleNeedsYou ? needsYouColor : mutedColor}>
            {subtitle}
          </NestledText>
        ) : null}
      </View>
      {trailingText ? (
        <NestledText variant="rowTitle" color={foreground}>
          {trailingText}
        </NestledText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.small,
    borderBottomWidth: layout.border.thin,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
});
