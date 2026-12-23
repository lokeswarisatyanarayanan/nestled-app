import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { animation, layout } from '../../theme/constants';

const REEL_STRIP = require('@assets/objects/reels.png');
const FRAME_COUNT = layout.reelStrip.frames;

interface ReelLoaderProps {
  size?: number;
  spinning?: boolean;
  accessibilityLabel?: string;
}

export function ReelLoader({ size = 28, spinning = true, accessibilityLabel }: ReelLoaderProps) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(0);
  const shouldSpin = spinning && !reducedMotion;

  useEffect(() => {
    if (!shouldSpin) {
      cancelAnimation(progress);
      progress.value = 0;
      return;
    }

    progress.value = 0;
    progress.value = withRepeat(
      withTiming(1, { duration: animation.duration.reel, easing: Easing.linear }),
      -1,
      false,
    );

    return () => cancelAnimation(progress);
  }, [progress, shouldSpin]);

  const stripStyle = useAnimatedStyle(() => {
    const frame = Math.floor(progress.value * FRAME_COUNT) % FRAME_COUNT;
    return { transform: [{ translateX: -frame * size }] };
  });

  return (
    <View
      style={[styles.window, { width: size, height: size, borderRadius: size / 2 }]}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'progressbar' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityLabel ? { busy: spinning } : undefined}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    >
      <Animated.View style={stripStyle}>
        <Image source={REEL_STRIP} style={{ width: size * FRAME_COUNT, height: size }} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  window: {
    overflow: 'hidden',
  },
});
