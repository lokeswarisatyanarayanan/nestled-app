import { useCallback, useEffect, useState } from 'react';

export const TOO_LONG_MILLISECONDS = 10000;

export function useTakesTooLong(isWaiting: boolean): [boolean, () => void] {
  const [takesTooLong, setTakesTooLong] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setTakesTooLong(false);
    if (!isWaiting) return undefined;
    const timer = setTimeout(() => setTakesTooLong(true), TOO_LONG_MILLISECONDS);
    return () => clearTimeout(timer);
  }, [isWaiting, attempt]);

  const waitAgain = useCallback(() => setAttempt(current => current + 1), []);

  return [isWaiting && takesTooLong, waitAgain];
}
