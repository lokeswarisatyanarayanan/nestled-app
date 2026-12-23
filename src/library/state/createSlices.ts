import { createAppStateSlice, type AppStateSlice } from './appStateSlice';
import type { TypedStateCreator } from './types';

export interface AppState {
  app: AppStateSlice;
  resetAppState: () => void;
}

export const createSlices: TypedStateCreator<AppState, AppState> = (set, get, store) => {
  return {
    app: createAppStateSlice(set, get, store),
    resetAppState: () => {
      set(() => ({
        app: createAppStateSlice(set, get, store),
      }));
    },
  };
};
