import { reportError } from '@/library/error/reportError';
import { getItem } from '@/library/storage/secureStore';

import type { AppState } from './createSlices';

type SetFn = (fn: (state: AppState) => void) => void;

function readFlag(key: string): Promise<string | null> {
  return getItem<string>(key).catch(error => {
    reportError(`read ${key}`, error);
    return null;
  });
}

export async function hydrateAppStateSlice(set: SetFn): Promise<void> {
  const [onboarded, soundsOn, buzzOn] = await Promise.all([
    readFlag('onboarded'),
    readFlag('soundsOn'),
    readFlag('buzzOn'),
  ]);

  set(state => {
    state.app.onboarded = onboarded === 'true';
    state.app.soundsOn = soundsOn !== 'false';
    state.app.buzzOn = buzzOn !== 'false';
  });
}
