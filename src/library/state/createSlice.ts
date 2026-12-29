import type { StateCreator } from 'zustand/vanilla';

export type CreateSlice<T, S = T> = StateCreator<S, [['zustand/immer', never]], [], T>;
