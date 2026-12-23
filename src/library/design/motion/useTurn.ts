import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useChangeAfterMount } from './useChangeAfterMount';
import { animation } from '../theme/constants';

const TURN_START_DEGREES = -150;

export function useTurn(isSelected: boolean) {
  const reducedMotion = useReducedMotion();
  const rotation = useSharedValue(0);

  useChangeAfterMount(isSelected, isNowSelected => {
    if (!isNowSelected || reducedMotion) return;
    rotation.value = TURN_START_DEGREES;
    rotation.value = withTiming(0, {
      duration: animation.duration.turn,
      easing: Easing.out(Easing.cubic),
    });
  });

  return useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));
}
