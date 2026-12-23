import type { CreateSlice } from './createSlice';
import { AppState } from './createSlices';

export interface AppStateSlice {
  onboarded: boolean;
  soundsOn: boolean;
  buzzOn: boolean;
  setOnboarded: (value: boolean) => void;
  setSoundsOn: (value: boolean) => void;
  setBuzzOn: (value: boolean) => void;
}

export const createAppStateSlice: CreateSlice<AppStateSlice, AppState> = set => ({
  onboarded: false,
  soundsOn: true,
  buzzOn: true,

  setOnboarded: value =>
    set(state => {
      state.app.onboarded = value;
    }),

  setSoundsOn: value =>
    set(state => {
      state.app.soundsOn = value;
    }),

  setBuzzOn: value =>
    set(state => {
      state.app.buzzOn = value;
    }),
});
