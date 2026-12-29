import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useChangeAfterMount } from './useChangeAfterMount';
import { animation } from '../theme/constants';

const SHAKE_DISTANCE = 6;
const SHAKE_STEPS = 5;

export function useShake(isShaking: boolean) {
  const reducedMotion = useReducedMotion();
  const offset = useSharedValue(0);

  useChangeAfterMount(isShaking, isNowShaking => {
    if (!isNowShaking || reducedMotion) return;
    const stepDuration = animation.duration.shake / SHAKE_STEPS;
    offset.value = withSequence(
      withTiming(-SHAKE_DISTANCE, { duration: stepDuration }),
      withTiming(SHAKE_DISTANCE, { duration: stepDuration }),
      withTiming(-SHAKE_DISTANCE, { duration: stepDuration }),
      withTiming(SHAKE_DISTANCE, { duration: stepDuration }),
      withTiming(0, { duration: stepDuration }),
    );
  });

  return useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));
}
