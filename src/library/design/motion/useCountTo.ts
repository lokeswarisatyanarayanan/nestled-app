import { useEffect, useRef, useState } from 'react';

import { useReducedMotion } from 'react-native-reanimated';

import { animation } from '../theme/constants';

const FRAME_MILLISECONDS = 33;

export function useCountTo(target: number): number {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);

  useEffect(() => {
    const from = shownRef.current;
    if (from === target) return undefined;
    if (reducedMotion) {
      shownRef.current = target;
      setShown(target);
      return undefined;
    }

    const steps = Math.max(1, Math.round(animation.duration.amountCount / FRAME_MILLISECONDS));
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      const next = step >= steps ? target : Math.round(from + ((target - from) * step) / steps);
      shownRef.current = next;
      setShown(next);
      if (step >= steps) clearInterval(timer);
    }, FRAME_MILLISECONDS);

    return () => {
      clearInterval(timer);
      shownRef.current = target;
    };
  }, [reducedMotion, target]);

  return shown;
}
