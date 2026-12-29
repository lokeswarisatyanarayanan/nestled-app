import { useEffect } from 'react';

import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { animation } from '../theme/constants';

const HELD_SHARE = 0.35;

export function useGlow(glowKey: string | number | null | undefined) {
  const strength = useSharedValue(0);

  useEffect(() => {
    if (glowKey === null || glowKey === undefined) return;
    const held = animation.duration.glow * HELD_SHARE;
    strength.value = 1;
    strength.value = withDelay(
      held,
      withTiming(0, { duration: animation.duration.glow - held, easing: Easing.out(Easing.quad) }),
    );
  }, [glowKey, strength]);

  return useAnimatedStyle(() => ({ opacity: strength.value }));
}
