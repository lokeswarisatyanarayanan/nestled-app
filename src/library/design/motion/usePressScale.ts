import { useCallback } from 'react';

import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { animation } from '../theme/constants';

const PRESSED_OFFSET = 2;

export function usePressScale() {
  const reducedMotion = useReducedMotion();
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: pressed.value * PRESSED_OFFSET },
      { scale: 1 - pressed.value * (1 - animation.scale.pressed) },
    ],
  }));

  const onPressIn = useCallback(() => {
    if (reducedMotion) return;
    pressed.value = withTiming(1, { duration: animation.duration.press });
  }, [pressed, reducedMotion]);

  const onPressOut = useCallback(() => {
    pressed.value = withTiming(0, { duration: animation.duration.press });
  }, [pressed]);

  return { animatedStyle, onPressIn, onPressOut };
}
