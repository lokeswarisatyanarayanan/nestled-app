import { create } from 'zustand';

interface JustAddedState {
  names: string[];
  timesAdded: number;
}

export const useJustAddedStore = create<JustAddedState>(() => ({ names: [], timesAdded: 0 }));

export function markJustAdded(names: string[]): void {
  if (names.length === 0) return;
  useJustAddedStore.setState(state => ({ names, timesAdded: state.timesAdded + 1 }));
}

export function clearJustAdded(): void {
  if (useJustAddedStore.getState().names.length === 0) return;
  useJustAddedStore.setState({ names: [] });
}
