import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useChangeAfterMount } from './useChangeAfterMount';
import { animation } from '../theme/constants';

export function usePop(isOn: boolean) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  useChangeAfterMount(isOn, isNowOn => {
    if (!isNowOn || reducedMotion) return;
    scale.value = withSequence(
      withTiming(animation.scale.pop, { duration: animation.duration.pop * 0.4 }),
      withTiming(1, { duration: animation.duration.pop * 0.6 }),
    );
  });

  return useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
}
