import { useCallback } from 'react';

import {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { animation, layout } from '../theme/constants';

export type PressMove = 'sink' | 'deckKey' | 'chip' | 'tab' | 'arrow' | 'none';

const POP_UP_SHARE = 0.4;

const SINK_DISTANCE: Partial<Record<PressMove, number>> = {
  sink: animation.distance.otherButtonSink,
  deckKey: layout.mainButtonLip,
  arrow: animation.distance.rowArrow,
};

const PRESSED_SCALE: Partial<Record<PressMove, number>> = {
  chip: animation.scale.chipPressed,
  tab: animation.scale.tabPressed,
};

export function usePressFeedback(move: PressMove) {
  const reducedMotion = useReducedMotion();
  const pressed = useSharedValue(0);
  const pop = useSharedValue(1);
  const distance = SINK_DISTANCE[move] ?? 0;
  const pressedScale = PRESSED_SCALE[move] ?? 1;
  const moves = !reducedMotion && move !== 'none';

  const onPressIn = useCallback(() => {
    pressed.value = withTiming(1, { duration: animation.duration.buttonSink });
  }, [pressed]);

  const onPressOut = useCallback(() => {
    pressed.value = withTiming(0, { duration: animation.duration.rowPress });
    if (!moves || pressedScale === 1) return;
    pop.value = withSequence(
      withTiming(animation.scale.chipPop, { duration: animation.duration.pop * POP_UP_SHARE }),
      withTiming(1, { duration: animation.duration.pop * (1 - POP_UP_SHARE) }),
    );
  }, [moves, pop, pressed, pressedScale]);

  const moveStyle = useAnimatedStyle(() => {
    if (!moves) return {};
    if (move === 'arrow') return { transform: [{ translateX: pressed.value * distance }] };
    if (pressedScale !== 1) {
      return { transform: [{ scale: (1 - pressed.value * (1 - pressedScale)) * pop.value }] };
    }
    return { transform: [{ translateY: pressed.value * distance }] };
  });

  const shadeStyle = useAnimatedStyle(() => ({ opacity: pressed.value }));
  const dimStyle = useAnimatedStyle(() => ({
    opacity: 1 - pressed.value * (1 - layout.opacity.pressed),
  }));

  return { moveStyle, shadeStyle, dimStyle, onPressIn, onPressOut };
}
