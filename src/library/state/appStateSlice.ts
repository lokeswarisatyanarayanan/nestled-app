import type { CreateSlice } from './createSlice';
import { AppState } from './createSlices';

export interface AppStateSlice {
  onboarded: boolean;
  setOnboarded: (value: boolean) => void;
}

export const createAppStateSlice: CreateSlice<AppStateSlice, AppState> = set => ({
  onboarded: false,

  setOnboarded: value =>
    set(state => {
      state.app.onboarded = value;
    }),
});
