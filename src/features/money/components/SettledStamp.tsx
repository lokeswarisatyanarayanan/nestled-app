import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { animation } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';
import { haptics } from '@/library/haptics/haptics';

const STAMP_BORDER_WIDTH = 3;
const STAMP_RADIUS = 6;
const RESTING_TILT_DEGREES = -11;
const FALLING_TILT_DEGREES = -24;
const FALLING_SCALE = 2.3;
const THUD_AFTER_MILLISECONDS = 220;

interface SettledStampProps {
  text?: string;
  lands?: boolean;
}

export function SettledStamp({ text = 'Settled', lands = false }: SettledStampProps) {
  const reducedMotion = useReducedMotion();
  const falls = lands && !reducedMotion;
  const progress = useSharedValue(falls ? 0 : 1);

  useEffect(() => {
    if (!lands) return undefined;
    const thud = setTimeout(() => haptics.heavy(), falls ? THUD_AFTER_MILLISECONDS : 0);
    if (falls) {
      progress.value = withTiming(1, {
        duration: animation.duration.stamp,
        easing: Easing.out(Easing.cubic),
      });
    }
    return () => clearTimeout(thud);
  }, [lands, falls, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, progress.value * 2),
    transform: [
      { scale: FALLING_SCALE + (1 - FALLING_SCALE) * progress.value },
      {
        rotate: `${FALLING_TILT_DEGREES + (RESTING_TILT_DEGREES - FALLING_TILT_DEGREES) * progress.value}deg`,
      },
    ],
  }));

  return (
    <Animated.View
      style={[styles.stamp, animatedStyle]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={text}
    >
      <NestledText variant="stamp" color={colors.meaning.needsYou}>
        {text}
      </NestledText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stamp: {
    borderWidth: STAMP_BORDER_WIDTH,
    borderColor: colors.meaning.needsYou,
    borderRadius: STAMP_RADIUS,
    paddingTop: spacing.xsmall - 1,
    paddingBottom: spacing.xsmall + 1,
    paddingHorizontal: spacing.medium,
  },
});
