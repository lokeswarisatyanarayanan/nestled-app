import { useEffect, useRef } from 'react';

export function useChangeAfterMount<Value>(value: Value, onChange: (value: Value) => void): void {
  const previousValue = useRef(value);
  const latestOnChange = useRef(onChange);

  useEffect(() => {
    latestOnChange.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (Object.is(previousValue.current, value)) return;
    previousValue.current = value;
    latestOnChange.current(value);
  }, [value]);
}
