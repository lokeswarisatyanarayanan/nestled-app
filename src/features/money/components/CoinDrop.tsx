import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { animation, layout } from '@/library/design/theme/constants';

const COIN_IMAGE = require('@assets/objects/coin.png');

const COIN = layout.settledCoin;
const DROP_MILLISECONDS = 260;

export function CoinDrop({ dropKey }: { dropKey: number }) {
  const reducedMotion = useReducedMotion();
  const fall = useSharedValue(0);
  const shown = useSharedValue(0);

  useEffect(() => {
    if (dropKey === 0) return;
    fall.value = reducedMotion ? 1 : 0;
    fall.value = withTiming(1, { duration: DROP_MILLISECONDS, easing: Easing.in(Easing.quad) });
    shown.value = withSequence(
      withTiming(1, { duration: reducedMotion ? 0 : DROP_MILLISECONDS / 2 }),
      withDelay(animation.duration.glow, withTiming(0, { duration: DROP_MILLISECONDS })),
    );
  }, [dropKey, fall, reducedMotion, shown]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: shown.value,
    transform: [{ translateY: -animation.distance.coinDrop * (1 - fall.value) }],
  }));

  return (
    <Animated.Image
      testID="coin-drop"
      source={COIN_IMAGE}
      style={[styles.coin, animatedStyle]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}

const styles = StyleSheet.create({
  coin: {
    position: 'absolute',
    top: layout.boxPadding,
    right: layout.boxPadding,
    width: COIN,
    height: COIN,
  },
});
