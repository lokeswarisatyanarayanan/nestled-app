import type { TypedStateCreator } from '@state';

import { createInventorySlice, type InventorySlice } from '@/features/inventory/state';
import { createLettersSlice, type LettersSlice } from '@/features/letters/state';
import { type AuthSlice, createAuthSlice } from '@/features/login/state';

import { createAppStateSlice, type AppStateSlice } from './appStateSlice';
import { createHomeSlice, type HomeSlice } from '../features/home/state/slice';

export interface AppState {
  app: AppStateSlice;
  home: HomeSlice;
  auth: AuthSlice;
  inventory: InventorySlice;
  letters: LettersSlice;
  resetAppState: () => void;
}

export const createSlices: TypedStateCreator<AppState, AppState> = (set, get, store) => {
  return {
    app: createAppStateSlice(set, get, store),
    home: createHomeSlice(set, get, store),
    auth: createAuthSlice(set, get, store),
    inventory: createInventorySlice(set, get, store),
    letters: createLettersSlice(set, get, store),
    resetAppState: () => {
      set(() => ({
        app: createAppStateSlice(set, get, store),
        home: createHomeSlice(set, get, store),
        auth: createAuthSlice(set, get, store),
        inventory: createInventorySlice(set, get, store),
        letters: createLettersSlice(set, get, store),
      }));
    },
  };
};
