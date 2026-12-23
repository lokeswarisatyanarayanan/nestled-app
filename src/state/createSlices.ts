import type { TypedStateCreator } from '@state';

import { type AuthSlice, createAuthSlice } from '@/features/login/state';

import { createAppStateSlice, type AppStateSlice } from './appStateSlice';

export interface AppState {
  app: AppStateSlice;
  auth: AuthSlice;
  resetAppState: () => void;
}

export const createSlices: TypedStateCreator<AppState, AppState> = (set, get, store) => {
  return {
    app: createAppStateSlice(set, get, store),
    auth: createAuthSlice(set, get, store),
    resetAppState: () => {
      set(() => ({
        app: createAppStateSlice(set, get, store),
        auth: createAuthSlice(set, get, store),
      }));
    },
  };
};
