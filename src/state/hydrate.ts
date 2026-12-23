import type { AppState } from './createSlices';
import { hydrateAppStateSlice } from './hydrateAppState';

type SetFn = (fn: (state: AppState) => void) => void;

const sliceHydrators = [hydrateAppStateSlice];

export async function hydrateStoreFromSecureStorage(set: SetFn): Promise<void> {
  await Promise.all(sliceHydrators.map(h => h(set)));
}
