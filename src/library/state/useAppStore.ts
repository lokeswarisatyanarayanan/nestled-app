import { createSlices, type AppState } from './createSlices';
import { createStore } from './createStore';

export const useAppStore = createStore<AppState>(
  (set, get, store) => createSlices(set, get, store),
  'AppStore',
);
