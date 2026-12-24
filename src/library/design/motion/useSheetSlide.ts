import { useCallback, useEffect, useMemo, useRef } from 'react';
import { PanResponder, type PanResponderInstance } from 'react-native';

import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { animation, layout } from '../theme/constants';

const START_BELOW = 600;
const DRAG_STARTS_AFTER = 6;

interface SheetSlide {
  slideStyle: ReturnType<typeof useAnimatedStyle>;
  dragHandlers: PanResponderInstance['panHandlers'];
  closeThen: (afterClosing: () => void) => void;
}

export function useSheetSlide(onSwipedDown: () => void): SheetSlide {
  const reducedMotion = useReducedMotion();
  const offset = useSharedValue(reducedMotion ? 0 : START_BELOW);
  const latestOnSwipedDown = useRef(onSwipedDown);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    latestOnSwipedDown.current = onSwipedDown;
  }, [onSwipedDown]);

  useEffect(() => {
    offset.value = withTiming(0, {
      duration: reducedMotion ? 0 : animation.duration.sheetUp,
      easing: Easing.out(Easing.cubic),
    });

    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [offset, reducedMotion]);

  const settle = useCallback(() => {
    offset.value = withTiming(0, { duration: animation.duration.press });
  }, [offset]);

  const dragHandlers = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) =>
          gesture.dy > DRAG_STARTS_AFTER && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_event, gesture) => {
          offset.value = Math.max(0, gesture.dy);
        },
        onPanResponderRelease: (_event, gesture) => {
          settle();
          if (gesture.dy > layout.sheet.closeAfterDrag) latestOnSwipedDown.current();
        },
        onPanResponderTerminate: settle,
      }).panHandlers,
    [offset, settle],
  );

  const closeThen = useCallback(
    (afterClosing: () => void) => {
      if (reducedMotion) {
        afterClosing();
        return;
      }
      offset.value = withTiming(START_BELOW, { duration: animation.duration.sheetDown });
      closeTimer.current = setTimeout(afterClosing, animation.duration.sheetDown);
    },
    [offset, reducedMotion],
  );

  const slideStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));

  return { slideStyle, dragHandlers, closeThen };
}
