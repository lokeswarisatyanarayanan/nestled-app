import { getItem } from '@/library/storage/secureStore';

import type { AppState } from './createSlices';

type SetFn = (fn: (state: AppState) => void) => void;

export async function hydrateAppStateSlice(set: SetFn): Promise<void> {
  const onboarded = await getItem<string>('onboarded');

  set(state => {
    state.app.onboarded = onboarded === 'true';
  });
}
