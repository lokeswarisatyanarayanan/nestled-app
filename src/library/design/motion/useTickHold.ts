import { useCallback, useEffect, useRef, useState } from 'react';

import { animation } from '../theme/constants';

interface TickHold {
  shownChecked: boolean;
  isWaiting: boolean;
  press: () => void;
}

export function useTickHold(checked: boolean, onToggle?: () => void): TickHold {
  const [isWaiting, setIsWaiting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestOnToggle = useRef(onToggle);

  useEffect(() => {
    latestOnToggle.current = onToggle;
  }, [onToggle]);

  useEffect(
    () => () => {
      if (!timer.current) return;
      clearTimeout(timer.current);
      latestOnToggle.current?.();
    },
    [],
  );

  const press = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
      setIsWaiting(false);
      return;
    }

    setIsWaiting(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setIsWaiting(false);
      latestOnToggle.current?.();
    }, animation.duration.tickHold);
  }, []);

  return { shownChecked: isWaiting ? !checked : checked, isWaiting, press };
}
