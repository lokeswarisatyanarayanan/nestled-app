import React, { useEffect, useState } from 'react';
import { StyleSheet, View, type DimensionValue, type LayoutChangeEvent } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '../../theme/colors';
import { animation } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';

const SHINE_WIDTH_RATIO = 2.2;

export interface ChromeSkeletonShape {
  width: DimensionValue;
  height: number;
  borderRadius?: number;
}

export function ChromeSkeleton({
  width,
  height,
  borderRadius = radius.medium,
}: ChromeSkeletonShape) {
  const reducedMotion = useReducedMotion();
  const [measuredWidth, setMeasuredWidth] = useState(0);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) {
      cancelAnimation(progress);
      progress.value = 0.5;
      return;
    }

    progress.value = 0;
    progress.value = withRepeat(
      withTiming(1, { duration: animation.duration.shine, easing: Easing.linear }),
      -1,
      false,
    );

    return () => cancelAnimation(progress);
  }, [progress, reducedMotion]);

  const shineStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -progress.value * measuredWidth * (SHINE_WIDTH_RATIO - 1) }],
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    setMeasuredWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={[styles.block, { width, height, borderRadius }]} onLayout={handleLayout}>
      <Animated.View
        style={[styles.shine, { width: measuredWidth * SHINE_WIDTH_RATIO }, shineStyle]}
      >
        <LinearGradient
          colors={colors.chrome.gradient}
          locations={colors.chrome.locations}
          start={{ x: 0, y: 0.4 }}
          end={{ x: 1, y: 0.6 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

interface ChromeSkeletonListProps {
  shapes: ChromeSkeletonShape[];
  accessibilityLabel?: string;
}

export function ChromeSkeletonList({
  shapes,
  accessibilityLabel = 'Loading',
}: ChromeSkeletonListProps) {
  return (
    <View
      style={styles.list}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: true }}
    >
      {shapes.map((shape, index) => (
        <ChromeSkeleton key={index} {...shape} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    overflow: 'hidden',
    backgroundColor: colors.chrome.base,
  },
  shine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
  },
  list: {
    paddingTop: spacing.large,
    gap: spacing.medium + spacing.xxsmall,
  },
});
