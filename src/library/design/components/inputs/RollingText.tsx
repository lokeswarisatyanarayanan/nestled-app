import React, { useEffect, useRef } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { animation } from '../../theme/constants';
import type { TextVariantName } from '../../theme/typography';
import { NestledText } from '../foundation/NestledText';

interface RollingTextProps {
  text: string;
  order: number;
  variant: TextVariantName;
  style?: StyleProp<ViewStyle>;
}

export function RollingText({ text, order, variant, style }: RollingTextProps) {
  const reducedMotion = useReducedMotion();
  const lastOrder = useRef(order);
  const offset = useSharedValue(0);

  useEffect(() => {
    if (order === lastOrder.current) return;
    const rollsUp = order > lastOrder.current;
    lastOrder.current = order;
    if (reducedMotion) return;
    offset.value = rollsUp ? animation.distance.numberRoll : -animation.distance.numberRoll;
    offset.value = withTiming(0, { duration: animation.duration.numberRoll });
  }, [offset, order, reducedMotion]);

  const rollStyle = useAnimatedStyle(() => ({
    opacity: 1 - Math.abs(offset.value) / animation.distance.numberRoll,
    transform: [{ translateY: offset.value }],
  }));

  return (
    <Animated.View style={[styles.window, style, rollStyle]}>
      <NestledText variant={variant} align="center" accessibilityLiveRegion="polite">
        {text}
      </NestledText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  window: {
    overflow: 'hidden',
  },
});
